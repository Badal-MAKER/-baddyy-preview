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
  // eslint-disable-next-line no-control-regex -- ZIP member names cannot contain control characters.
  return name.length > 0 && !/[\\:\x00-\x1f\x7f]/.test(name)
    && name.split('/').every(part => part && part !== '.' && part !== '..');
}
const crcTable = Uint32Array.from({length:256}, (_, byte) => {
  for (let bit = 0; bit < 8; bit++) byte = (byte >>> 1) ^ (-(byte & 1) & 0xedb88320);
  return byte;
});
function checksum(bytes) {
  let value = -1;
  for (const byte of bytes) value = (value >>> 8) ^ crcTable[(value ^ byte) & 255];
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

function openArchive(bytes) {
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
  const entries = [];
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
    entries.push({
      name, flags: u16(cursor + 8), method: u16(cursor + 10), crc: u32(cursor + 16),
      packed: u32(cursor + 20), size: u32(cursor + 24), offset: u32(cursor + 42)
    });
    cursor = next;
  }
  if (cursor !== end) reject();
  return {entries,start,packedData,read};

  function packedData(entry) {
    const {name, flags, method, packed, offset} = entry;
    if (flags & 0x2041 || ![0,8].includes(method) || offset + 30 > start || u32(offset) !== 0x04034b50) reject();
    const localNameEnd = offset + 30 + u16(offset + 26);
    const dataStart = localNameEnd + u16(offset + 28);
    if (dataStart + packed > start || u16(offset + 6) !== flags || u16(offset + 8) !== method ||
        text(bytes.subarray(offset + 30, localNameEnd)) !== name) reject();
    if (!(flags & 8) && (u32(offset + 14) !== entry.crc || u32(offset + 18) !== packed ||
        u32(offset + 22) !== entry.size)) reject();
    return bytes.subarray(dataStart,dataStart+packed);
  }
  async function read(entry) {
    const data = packedData(entry);
    const content = entry.method === 0 ? data : await inflate(data, entry.size);
    if (content.length !== entry.size || checksum(content) !== entry.crc) reject();
    return content;
  }
}

export async function readProjectArchive(bytes) {
  const archive = openArchive(bytes);
  const entries = archive.entries.filter(({name}) =>
    projectPaths.has(name) || projectPaths.has(name.slice(name.indexOf('/') + 1)));
  if (!entries.length) reject('missing');
  if (entries.length !== 1) reject('ambiguous');
  if (entries[0].size > maxProject) reject('size');
  return text(await archive.read(entries[0]));
}

export async function verifyProjectExport(bytes, {target, update}) {
  if (bytes.length > maxArchive) throw new Error('ZIP exceeds the 64 MiB project import limit');
  const archive = openArchive(bytes);
  const files = new Map();
  const root = archive.entries[0].name.split('/')[0] + '/';
  let total = 0;
  let offset = 0;
  for (const entry of [...archive.entries].sort((a,b)=>a.offset-b.offset)) {
    if (!entry.name.startsWith(root) || entry.offset !== offset || entry.flags & 8) reject();
    const data = archive.packedData(entry);
    offset = data.byteOffset - bytes.byteOffset + data.byteLength;
    total += entry.size;
    if (total > 128 * MiB) throw new Error('Unpacked ZIP exceeds 128 MiB');
    const name = entry.name.slice(root.length);
    if (entry.name.endsWith('/')) {
      if (entry.size || entry.packed || entry.crc) reject();
    } else files.set(name, entry);
  }
  if (offset !== archive.start) reject();
  const reportEntry = files.get('export-report.json');
  if (!reportEntry || reportEntry.size > maxProject) reject();
  const report = JSON.parse(text(await archive.read(reportEntry)));
  const project = {html:'src/site.json',php:'data/site.json',next:'content/site.json'}[target];
  if (report.schemaVersion !== 1 || report.target !== target ||
      report.archiveType !== (update ? 'update' : 'full') || report.projectFile !== project ||
      !Array.isArray(report.files) || report.files.length !== files.size ||
      new Set(report.files).size !== files.size || report.files.some(name => !files.has(name)) ||
      !files.get(project)?.size) reject();
  if (files.get(project).size > maxProject) throw new Error('site.json exceeds the 8 MiB project import limit');
  if (update && [...files.keys()].some(name =>
    /^data\/(?:config[.]php$|site[.]sqlite(?:$|-)|store[.]json(?:$|[.-])|backups\/)/.test(name))) reject();
  for (const [name, entry] of files) {
    if (entry === reportEntry) continue;
    const content = await archive.read(entry);
    if (name === project) checkSiteJSON(text(content));
  }
}

export function checkSiteJSON(json) {
  if (new Blob([json]).size > maxProject) throw new Error('site.json exceeds the 8 MiB project import limit');
  const project = JSON.parse(json);
  if (!project?.meta || !Array.isArray(project.pages) || !project.pages.length) reject();
}
