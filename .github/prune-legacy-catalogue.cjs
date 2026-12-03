const assert = require('node:assert/strict');
const fs = require('node:fs');
const acorn = require('acorn');
const eslintScope = require('eslint-scope');

const file = 'assets/index-BIh05mbW.js';
const source = fs.readFileSync(file, 'utf8');
const ast = acorn.parse(source, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
const scopes = eslintScope.analyze(ast, { ecmaVersion: 2024, sourceType: 'module' });
const top = scopes.scopes.find(scope => scope.type === 'module');
const legacyGroups = new Set(['W6', 'aT', 'gT', 'YT', '$T']);
const legacyOriginals = new Set(['b2b-commodities', 'saas', 'ecommerce', 'realestate', 'agency', 'restaurant', 'clinic']);
const catalogue = top.set.get('hn').defs[0].node.init;
assert.equal(catalogue.type, 'ArrayExpression');

const removedEntries = new Set(catalogue.elements.filter(entry => {
  if (entry.type === 'SpreadElement') return legacyGroups.has(entry.argument.name);
  return legacyOriginals.has(entry.properties.find(property => property.key.name === 'id')?.value.value);
}));
assert.equal(removedEntries.size, 12);

const definitions = new Set();
const removedNodes = [...removedEntries];
const contains = (outer, inner) => outer.start <= inner.start && outer.end >= inner.end;

for (let round = 0; ; round++) {
  let changed = false;
  for (const variable of top.variables) {
    const [definition] = variable.defs;
    if (variable.defs.length !== 1 || !['Variable', 'FunctionName'].includes(definition.type)) continue;
    const node = definition.node;
    if (definitions.has(node)) continue;
    const reads = variable.references.filter(ref => ref.isRead());
    if (!reads.length || !reads.every(ref => removedNodes.some(range => contains(range, ref.identifier) && range !== node))) continue;
    const writes = variable.references.filter(ref => ref.isWrite() && !ref.init);
    if (writes.some(ref => !removedNodes.some(range => contains(range, ref.identifier)))) continue;
    if (node.type === 'VariableDeclarator' && node.id.type !== 'Identifier') continue;
    // Avoid removing unrelated side effects. Legacy-only eager values are arrays,
    // objects, constants, or calls whose only consumer was a retired template.
    if (node.type === 'VariableDeclarator' && node.init?.type === 'CallExpression') continue;
    definitions.add(node);
    removedNodes.push(node);
    changed = true;
  }
  if (!changed) break;
  assert.ok(round < 30, 'Dependency cleanup should converge');
}

const edits = [];
function removeMembers(members, removed) {
  const survivors = members.filter(member => !removed.has(member));
  assert.ok(survivors.length);
  let index = 0;
  while (index < members.length) {
    if (!removed.has(members[index])) {
      index++;
      continue;
    }
    const start = index;
    while (index < members.length && removed.has(members[index])) index++;
    if (index < members.length) edits.push([members[start].start, members[index].start]);
    else edits.push([members[start - 1].end, members.at(-1).end]);
  }
}
removeMembers(catalogue.elements, removedEntries);
for (const line of ast.body) {
  if (definitions.has(line)) edits.push([line.start, line.end]);
  if (line.type !== 'VariableDeclaration') continue;
  if (line.declarations.every(node => definitions.has(node))) edits.push([line.start, line.end]);
  else if (line.declarations.some(node => definitions.has(node))) removeMembers(line.declarations, definitions);
}

let result = source;
let previous = source.length + 1;
for (const [start, end] of edits.sort((a, b) => b[0] - a[0])) {
  assert.ok(end <= previous && end > start, 'Catalogue edits must be disjoint');
  result = result.slice(0, start) + result.slice(end);
  previous = start;
}
acorn.parse(result, { ecmaVersion: 'latest', sourceType: 'module' });
for (const template of legacyOriginals) {
  assert.ok(!result.includes('id:"' + template + '",name:'), 'Retired definition remains: ' + template);
}
fs.writeFileSync(file, result);
console.log('Removed', definitions.size, 'retired-only definitions and', source.length - result.length, 'characters');

const retired = JSON.parse(fs.readFileSync('.github/prune-inventory.json', 'utf8'));
assert.equal(new Set(retired).size, 73);
const metaFile = 'assets/catalogue-2026/preview-metadata.js';
const prefix = 'export const previewMetadata = ';
const meta = JSON.parse(fs.readFileSync(metaFile,'utf8').trim().slice(prefix.length, -1));
for (const id of retired) {
  assert.ok(Object.hasOwn(meta, id));
  delete meta[id];
  fs.unlinkSync(`assets/catalogue-2026/thumbnails/${id}.webp`);
}
assert.equal(Object.keys(meta).length,224);
fs.writeFileSync(metaFile, prefix + JSON.stringify(meta) + ';\n');
