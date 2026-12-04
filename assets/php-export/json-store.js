export const jsonStorePHP = String.raw`final class WbJsonStore implements WbStore {
  public function __construct(private string $path) {}
  public function file(): string { return $this->path; }
  private function decode(string $raw): array {
    $data = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    if (!is_array($data)) throw new RuntimeException('Invalid JSON store');
    $data += ['kv' => [], 'items' => [], 'leads' => [], 'hits' => []];
    foreach (['kv', 'items', 'leads', 'hits'] as $key) {
      if (!is_array($data[$key])) throw new RuntimeException('Invalid JSON store section');
    }
    return $data;
  }
  private function read(): array {
    clearstatcache(true, $this->path);
    if (!is_file($this->path)) return $this->decode('{}');
    $raw = file_get_contents($this->path);
    if ($raw === false) throw new RuntimeException('Could not read JSON store');
    return $this->decode($raw);
  }
  private function change(callable $operation) {
    // The sidecar inode is stable while successful writes replace the data inode.
    $lock = fopen($this->path . '.lock', 'c');
    if ($lock === false) throw new RuntimeException('Could not open JSON store lock');
    $tmp = false;
    try {
      if (!flock($lock, LOCK_EX)) throw new RuntimeException('Could not lock JSON store');
      $data = $this->read();
      $result = $operation($data);
      $json = json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
      $tmp = tempnam(dirname($this->path), '.store-');
      if ($tmp === false || file_put_contents($tmp, $json) !== strlen($json) || !rename($tmp, $this->path)) {
        throw new RuntimeException('Could not commit JSON store');
      }
      return $result;
    } finally {
      if ($tmp !== false && is_file($tmp)) unlink($tmp);
      fclose($lock);
    }
  }
  public function replaceFromBackup(string $path): void {
    $raw = file_get_contents($path);
    if ($raw === false) throw new RuntimeException('Could not read JSON backup');
    $snapshot = $this->decode($raw);
    $this->change(function (array &$data) use ($snapshot) { $data = $snapshot; });
  }
  public function seed(array $items): void {
    $this->change(function (array &$data) use ($items) {
      if (!empty($data['seeded'])) return;
      foreach ($items as $item) {
        $key = $item['collection'] . ':' . $item['id'];
        $data['items'][$key] ??= $item;
      }
      $data['seeded'] = true;
    });
  }
  public function get(string $key): ?string { return $this->read()['kv'][$key] ?? null; }
  public function updateKey(string $key, callable $replace): void {
    $this->change(function (array &$d) use ($key, $replace) {
      $value = $replace($d['kv'][$key] ?? null);
      if ($value === null) unset($d['kv'][$key]); else $d['kv'][$key] = $value;
    });
  }
  public function set(string $key, ?string $value): void { $this->updateKey($key, fn() => $value); }
  public function overrides(): array { return $this->read()['kv']; }
  public function items(string $collection): array {
    $list = array_values(array_filter($this->read()['items'], fn($i) => $i['collection'] === $collection));
    usort($list, fn($a, $b) => strcmp((string)($b['publishedAt'] ?? ''), (string)($a['publishedAt'] ?? '')));
    return $list;
  }
  public function saveItem(array $it): void {
    $this->change(function (array &$d) use ($it) { $d['items'][$it['collection'] . ':' . $it['id']] = $it; });
  }
  public function deleteItem(string $collection, string $id): void {
    $this->change(function (array &$d) use ($collection, $id) { unset($d['items'][$collection . ':' . $id]); });
  }
  public function addLead(string $form, array $data): void {
    $this->change(function (array &$d) use ($form, $data) {
      array_unshift($d['leads'], ['id' => bin2hex(random_bytes(8)), 'form' => $form, 'data' => $data, 'createdAt' => gmdate('c'), 'status' => 'new']);
    });
  }
  public function setLeadStatus(string $id, string $status): void {
    $this->change(function (array &$d) use ($id, $status) {
      foreach ($d['leads'] as &$lead) if ($lead['id'] === $id) $lead['status'] = $status;
    });
  }
  public function leads(): array { return $this->read()['leads']; }
  public function deleteLead(string $id): void {
    $this->change(function (array &$d) use ($id) {
      $d['leads'] = array_values(array_filter($d['leads'], fn($lead) => $lead['id'] !== $id));
    });
  }
  public function hit(string $bucket, int $windowSec, int $max): bool {
    return $this->change(function (array &$d) use ($bucket, $windowSec, $max) {
      $now = time();
      $d['hits'] = array_values(array_filter($d['hits'], fn($h) => $h['at'] >= $now - 86400));
      $count = count(array_filter($d['hits'], fn($h) => $h['bucket'] === $bucket && $h['at'] >= $now - $windowSec));
      if ($count >= $max) return false;
      $d['hits'][] = ['bucket' => $bucket, 'at' => $now];
      return true;
    });
  }
}`;
