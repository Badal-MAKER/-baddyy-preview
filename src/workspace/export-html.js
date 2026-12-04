export const maxHTMLBytes = 24 * 1024 * 1024;
const utf8Encoder = new TextEncoder();

export function utf8Size(value) {
  let size = 0;
  for (let start = 0; start < value.length;) {
    let end = Math.min(start + 16384, value.length);
    if (end < value.length && /[\uD800-\uDBFF]/.test(value[end - 1])) end++;
    size += utf8Encoder.encode(value.slice(start, end)).length;
    start = end;
  }
  return size;
}

export function validateHTMLParts(parts) {
  if (!parts.length || !/^<!doctype html>/i.test(parts[0]) ||
      !/<\/body>\s*<\/html>\s*$/i.test(parts.at(-1))) throw new Error('Incomplete HTML export');
  let size = 0;
  for (const part of parts) {
    size += utf8Size(part);
    if (size > maxHTMLBytes) throw new Error('HTML export exceeds 24 MiB');
  }
  return size;
}

export function checkedHTML(parts) {
  const size = validateHTMLParts(parts);
  const blob = new Blob(parts, {type:'text/html;charset=utf-8'});
  if (!size || blob.size !== size) throw new Error('Invalid HTML export size');
  return blob;
}
