const MiB = 1024 * 1024;
const maxArchive = 64 * MiB;
const maxProject = 8 * MiB;
const maxEntries = 10000;
const projectPaths = new Set(['src/site.json', 'data/site.json', 'content/site.json', 'site.json']);
const utf8 = new TextDecoder('utf-8', { fatal: true });

export class ProjectArchiveError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}
function reject(code = 'invalid') {
  throw new ProjectArchiveError(code);
}
function safePath(path) {
  const name = path.endsWith('/') ? path.slice(0, -1) : path;
  return name.length > 0 && !/[\\:\x00-\x1f\x7f]/.test(name)
    && name.split('/').every(part => part && part !== '.' && part !== '..');
}
function checksum(bytes) {
  let value = -1;
  for (const byte of bytes) {
    value ^= byte;
    for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ (-(value & 1) & 0xedb88320);
  }
  return (value ^ -1) >>> 0;
}
function text(bytes) {
  try { return utf8.decode(bytes); } catch { reject(); }
}
async function inflate(bytes, size) {
  let stream;
  try {
    stream = new DecompressionStream('deflate-raw');
  } catch {
    reject('browser');
  }
  const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
  const out = new Uint8Array(size);
  let written = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (written + value.length > size) {
        await reader.cancel();
        reject();
      }
      out.set(value, written);
      written += value.length;
    }
  } catch {
    reject();
  } finally {
    reader.releaseLock();
  }
  if (written !== size) reject();
  return out;
}

export async function readProjectArchive(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.length < 22) reject();
  if (bytes.length > maxArchive) reject('size');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const u16 = offset => view.getUint16(offset, true);
  const u32 = offset => view.getUint32(offset, true);

  let end = bytes.length - 22;
  const firstEnd = Math.max(0, end - 65535);
  while (end >= firstEnd && (u32(end) !== 0x06054b50 || end + 22 + u16(end + 20) !== bytes.length)) end--;
  if (end < firstEnd || u16(end + 4) || u16(end + 6)) reject();
  const count = u16(end + 10);
  const start = u32(end + 16);
  if (!count || count > maxEntries || u16(end + 8) !== count || start + u32(end + 12) !== end) reject();

  const names = new Set();
  let entry;
  let cursor = start;
  for (let i = 0; i < count; i++) {
    if (cursor + 46 > end || u32(cursor) !== 0x02014b50) reject();
    const nameStart = cursor + 46;
    const nameEnd = nameStart + u16(cursor + 28);
    const next = nameEnd + u16(cursor + 30) + u16(cursor + 32);
    if (next > end || u16(cursor + 34)) reject();
    const name = text(bytes.subarray(nameStart, nameEnd));
    if (!safePath(name) || names.has(name)) reject();
    names.add(name);
    const withoutWrapper = name.slice(name.indexOf('/') + 1);
    if (projectPaths.has(name) || projectPaths.has(withoutWrapper)) {
      const current = {
        name, flags: u16(cursor + 8), method: u16(cursor + 10), crc: u32(cursor + 16),
        packed: u32(cursor + 20), size: u32(cursor + 24), offset: u32(cursor + 42)
      };
      if (entry) reject('ambiguous');
      entry = current;
    }
    cursor = next;
  }
  if (cursor !== end) reject();
  if (!entry) reject('missing');
  const { name, flags, method, crc, packed, size, offset } = entry;
  if (size > maxProject) reject('size');
  if (flags & 0x2041 || ![0, 8].includes(method) || offset + 30 > start || u32(offset) !== 0x04034b50) reject();
  const localNameEnd = offset + 30 + u16(offset + 26);
  const dataStart = localNameEnd + u16(offset + 28);
  if (dataStart + packed > start || u16(offset + 6) !== flags || u16(offset + 8) !== method
      || text(bytes.subarray(offset + 30, localNameEnd)) !== name) reject();
  const data = bytes.subarray(dataStart, dataStart + packed);
  const json = method === 0 ? data : await inflate(data, size);
  if (json.length !== size || checksum(json) !== crc) reject();
  return text(json);
}
