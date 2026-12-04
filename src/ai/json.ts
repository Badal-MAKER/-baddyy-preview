/** Extract and repair JSON from LLM output (code fences, prose around it, trailing commas, smart quotes). */
export function extractJson(text: string): unknown {
  const tryParse = (s: string): unknown => {
    try { return JSON.parse(s); } catch { return undefined; }
  };
  const direct = tryParse(text.trim());
  if (direct !== undefined) return direct;
  const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  const candidates: string[] = [];
  if (fence?.[1]) candidates.push(fence[1]);
  const first = Math.min(...['{', '['].map((c) => text.indexOf(c)).filter((i) => i >= 0));
  if (Number.isFinite(first)) {
    const open = text[first]!;
    const close = open === '{' ? '}' : ']';
    const last = text.lastIndexOf(close);
    if (last > first) candidates.push(text.slice(first, last + 1));
  }
  for (const c of candidates) {
    const parsed = tryParse(c) ?? tryParse(repair(c));
    if (parsed !== undefined) return parsed;
  }
  throw new Error('No valid JSON found in the model response');
}

function repair(s: string): string {
  return s
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/,\s*([}\]])/g, '$1')
    .replace(/\/\/[^\n"]*$/gm, '');
}
