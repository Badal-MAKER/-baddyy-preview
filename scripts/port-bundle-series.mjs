#!/usr/bin/env node
// Перенос серий шаблонов из опубликованной сборки (ветка main, assets/index-BIh05mbW.js) в читаемые модули
// src/catalogue/<серия>/. Скрипт воспроизводим: он берёт из сборки только объявления, которые нужны серии
// (замыкание по зависимостям), заменяет сжатые помощники движка на функции из src/core/templates и
// печатает код без сжатия. Фотографии (data:-строки) выносятся в photos.js рядом.
//
//   node scripts/port-bundle-series.mjs <путь к index-BIh05mbW.js>
//
// Соответствие помощников сверено по коду сборки (тело функции в сборке = тело функции в src/core/templates)
// и подтверждается тестом tests/catalogue-golden.test.ts (sha256 site.json каждого шаблона = эталон).
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { parse } = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const bundlePath = process.argv[2];
if (!bundlePath) throw new Error('Укажите путь к assets/index-BIh05mbW.js из ветки main');
const src = readFileSync(bundlePath, 'utf8');

/** Сжатое имя в сборке → [модуль ядра, функция]. Каждая пара сверена по телу функции. */
const ENGINE = {
  se: ['build', 'buildTemplate'],
  Qe: ['build', 'contactForm'],
  ol: ['build', 'postFields'],
  me: ['helpers', 'img'],
  P: ['helpers', 'link'],
  F: ['helpers', 'pageHero'],
  C: ['helpers', 'page'],
  _: ['helpers', 'item'],
  ee: ['helpers', 'service'],
  V: ['helpers', 'qa'],
  de: ['helpers', 'stat'],
  Y: ['helpers', 'step'],
  Fe: ['helpers', 'post'],
  qe: ['helpers', 'formOf'],
  Aa: ['helpers', 'postsCol'],
  k: ['helpers', 'field'],
};

/**
 * Серии: папка, корневые объявления (массивы TemplateInfo) и их имена в модуле.
 * Состав каждой серии сверен с массивами каталога в сборке: hn = [...I0, ...Z0, ...Y0, ...J0, ...Q0, ...$0, ...eA, ...U0]
 * (U0 — слоты catalogue-five-*, их заменяет catalogue-2026/edition.js).
 */
const SERIES = [
  { dir: 'industrial', roots: { I0: 'INDUSTRIAL_TEMPLATES' } },
  { dir: 'market', roots: { Z0: 'MARKET_TEMPLATES' } },
  { dir: 'studio', roots: { Y0: 'STUDIO_TEMPLATES' } },
  { dir: 'booking', roots: { J0: 'BOOKING_TEMPLATES' } },
  { dir: 'edition', roots: { Q0: 'EDITION_TEMPLATES' } },
  { dir: 'collection', roots: { $0: 'COLLECTION_TEMPLATES', eA: 'NEXT_WAVE_TEMPLATES' } },
];

// ---------- граф верхнеуровневых объявлений сборки ----------
const ast = parse(src, { sourceType: 'module' });
let progScope;
traverse(ast, { Program(p) { progScope = p.scope; p.stop(); } });
const decls = new Map();
for (const [name, b] of Object.entries(progScope.bindings)) {
  const node = b.path.node;
  const kind = b.path.isVariableDeclarator() ? b.path.parent.kind : 'function';
  decls.set(name, { name, node, kind, s: node.start, e: node.end, deps: new Set() });
}
const sorted = [...decls.values()].sort((a, b) => a.s - b.s);
const ownerAt = (pos) => {
  let lo = 0, hi = sorted.length - 1, ans = -1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (sorted[m].s <= pos) { ans = m; lo = m + 1; } else hi = m - 1; }
  return ans >= 0 && pos < sorted[ans].e ? sorted[ans] : null;
};
traverse(ast, {
  ReferencedIdentifier(p) {
    const b = p.scope.getBinding(p.node.name);
    if (!b || b.scope !== progScope) return;
    const o = ownerAt(p.node.start);
    if (o && o.name !== p.node.name) o.deps.add(p.node.name);
  },
});

const usedEngine = new Set();
function closure(roots) {
  const seen = new Set();
  const stack = [...roots];
  while (stack.length) {
    const n = stack.pop();
    if (seen.has(n)) continue;
    seen.add(n);
    for (const d of decls.get(n).deps) {
      if (d in ENGINE) { usedEngine.add(d); continue; }
      stack.push(d);
    }
  }
  return [...seen].map((n) => decls.get(n)).sort((a, b) => a.s - b.s);
}

// Каждая серия должна опираться только на свои объявления и на ENGINE: никакого другого кода движка.
const ENGINE_END = decls.get('k').e; // field — последний помощник ядра в сборке
const all = new Map();
for (const s of SERIES) {
  s.decls = closure(Object.keys(s.roots));
  for (const d of s.decls) {
    if (d.s < ENGINE_END) throw new Error(`${s.dir}: зависит от кода движка ${d.name}, которого нет в ENGINE`);
    if (all.has(d.name)) throw new Error(`${d.name} общий для ${all.get(d.name)} и ${s.dir}`);
    all.set(d.name, s.dir);
  }
}

// ---------- печать модулей ----------
const isPhoto = (d) => d.kind !== 'function' && t.isStringLiteral(d.node.init) && d.node.init.value.startsWith('data:');

function statementOf(d) {
  if (d.kind === 'function') return t.cloneNode(d.node, true);
  return t.variableDeclaration(d.kind, [t.cloneNode(d.node, true)]);
}

/** Имя фотографии: из таблицы путей "./photos/<файл>.webp": X или из словаря { ключ: X } серии. */
function photoNames(series) {
  const names = new Map();
  for (const d of series.decls) {
    if (isPhoto(d)) continue;
    traverse(t.file(t.program([statementOf(d)])), {
      ObjectProperty(p) {
        const v = p.node.value;
        if (!t.isIdentifier(v) || !decls.has(v.name) || !isPhoto(decls.get(v.name))) return;
        const key = t.isStringLiteral(p.node.key) ? p.node.key.value : t.isIdentifier(p.node.key) ? p.node.key.name : null;
        if (!key) return;
        // Видео { name: 'x', source: data } получают имя по полю name.
        const sibling = p.parent.properties.find((q) => t.isObjectProperty(q) && t.isIdentifier(q.key, { name: 'name' }) && t.isStringLiteral(q.value));
        const base = key === 'source' && sibling ? `video_${sibling.value.value}` : 'photo_' + key.replace(/^\.\/photos\//, '').replace(/\.webp$/, '');
        if (names.has(v.name)) return;
        let name = base.replace(/[^a-zA-Z0-9]+/g, '_');
        for (let i = 2; [...names.values()].includes(name); i++) name = `${base.replace(/[^a-zA-Z0-9]+/g, '_')}_${i}`;
        names.set(v.name, name);
      },
    }, undefined, {});
  }
  return names;
}

const GEN = { jsescOption: { minimal: true, quotes: 'single' }, comments: true };

function tidy(file) {
  traverse(file, {
    UnaryExpression(p) {
      const { operator, argument } = p.node;
      if (operator === '!' && t.isNumericLiteral(argument) && (argument.value === 0 || argument.value === 1)) p.replaceWith(t.booleanLiteral(argument.value === 0));
      else if (operator === 'void' && t.isNumericLiteral(argument) && argument.value === 0) p.replaceWith(t.identifier('undefined'));
    },
    NumericLiteral(p) { delete p.node.extra; },
    // Сжатые операторы-выражения → обычные операторы (то же поведение, читаемее, без no-unused-expressions).
    ExpressionStatement: {
      exit(p) {
        const e = p.node.expression;
        const inBlock = p.parentPath.isBlockStatement() || p.parentPath.isProgram();
        if (t.isSequenceExpression(e) && inBlock) p.replaceWithMultiple(e.expressions.map((x) => t.expressionStatement(x)));
        else if (t.isLogicalExpression(e) && (e.operator === '&&' || e.operator === '||')) {
          const test = e.operator === '&&' ? e.left : t.unaryExpression('!', e.left);
          p.replaceWith(t.ifStatement(test, t.blockStatement([t.expressionStatement(e.right)])));
        } else if (t.isConditionalExpression(e)) {
          p.replaceWith(t.ifStatement(e.test, t.blockStatement([t.expressionStatement(e.consequent)]), t.blockStatement([t.expressionStatement(e.alternate)])));
        }
      },
    },
    StringLiteral(p) { delete p.node.extra; },
  });
}

/** Переименование без захвата: если новое имя уже где-то связано, внутреннее связывание получает другое имя. */
function renameAll(file, pairs) {
  traverse(file, {
    Program(p) {
      const bound = new Set();
      p.traverse({ Scopable(q) { for (const n of Object.keys(q.scope.bindings)) bound.add(n); } });
      for (const [from, to] of pairs) {
        if (from === to) continue;
        if (bound.has(to)) {
          p.traverse({ Scopable(q) { if (q.scope.bindings[to] && q.scope !== p.scope) q.scope.rename(to, q.scope.generateUid(to)); } });
        }
        p.scope.rename(from, to);
      }
      p.stop();
    },
  });
}

/** Первый параметр-переводчик (вызывается как e('en', 'ru') или e(...pair)) получает имя L. */
function nameTranslator(file) {
  traverse(file, {
    Function(p) {
      const first = p.node.params[0];
      if (!t.isIdentifier(first) || first.name === 'L') return;
      const b = p.scope.getBinding(first.name);
      if (!b || !b.referencePaths.length) return;
      const asCall = b.referencePaths.filter((r) => r.parentPath.isCallExpression() && r.parentPath.node.callee === r.node);
      const translator = asCall.length > 0 && asCall.every((r) => r.parentPath.node.arguments.every((a) => t.isStringLiteral(a) || t.isTemplateLiteral(a) || t.isSpreadElement(a) || t.isIdentifier(a) || t.isMemberExpression(a)));
      if (!translator) return;
      let clash = false;
      p.traverse({ Scopable(q) { if (q.scope.bindings.L) clash = true; } });
      if (clash || p.scope.hasBinding('L', true) && p.scope.getBinding('L')?.scope !== p.scope) return;
      p.scope.rename(first.name, 'L');
    },
  });
}

const HEADER = (s) => `// Серия «${s.dir}» каталога 2026. Перенесена из опубликованной сборки (ветка main, assets/index-BIh05mbW.js)
// скриптом scripts/port-bundle-series.mjs; помощники движка заменены функциями src/core/templates.
// Совпадение с опубликованной версией проверяет tests/catalogue-golden.test.ts.
`;

const report = [];
for (const s of SERIES) {
  const out = join(ROOT, 'src/catalogue', s.dir);
  mkdirSync(out, { recursive: true });
  const photos = s.decls.filter(isPhoto);
  const code = s.decls.filter((d) => !isPhoto(d));
  const pNames = photoNames(s);
  photos.forEach((d, i) => { if (!pNames.has(d.name)) pNames.set(d.name, `photo_${i}`); });

  // photos.js
  if (photos.length) {
    const body = photos.map((d) => t.exportNamedDeclaration(t.variableDeclaration('const', [t.variableDeclarator(t.identifier(pNames.get(d.name)), t.stringLiteral(d.node.init.value))])));
    writeFileSync(join(out, 'photos.js'), `// Фотографии серии «${s.dir}» (WebP, base64) из опубликованной сборки, без изменений.\n` + generate(t.file(t.program(body)), GEN).code + '\n');
  }

  // template.js
  const engineHere = [...usedEngine].filter((m) => code.some((d) => d.deps.has(m)));
  const imports = [];
  for (const mod of ['build', 'helpers']) {
    const spec = engineHere.filter((m) => ENGINE[m][0] === mod).map((m) => t.importSpecifier(t.identifier(m), t.identifier(ENGINE[m][1])));
    if (spec.length) imports.push(t.importDeclaration(spec, t.stringLiteral(`../../core/templates/${mod}`)));
  }
  const photoSpec = photos.filter((d) => code.some((c) => c.deps.has(d.name))).map((d) => t.importSpecifier(t.identifier(d.name), t.identifier(pNames.get(d.name))));
  if (photoSpec.length) imports.push(t.importDeclaration(photoSpec, t.stringLiteral('./photos.js')));
  const body = code.map(statementOf);
  const file = t.file(t.program([...imports, ...body]));
  const reparsed = parse(generate(file).code, { sourceType: 'module' });
  renameAll(reparsed, [
    ...engineHere.map((m) => [m, ENGINE[m][1]]),
    ...photos.map((d) => [d.name, pNames.get(d.name)]),
    ...Object.entries(s.roots),
  ]);
  nameTranslator(reparsed);
  tidy(reparsed);
  reparsed.program.body.push(t.exportNamedDeclaration(null, Object.values(s.roots).map((n) => t.exportSpecifier(t.identifier(n), t.identifier(n)))));
  writeFileSync(join(out, 'template.js'), HEADER(s) + generate(reparsed, GEN).code + '\n');
  writeFileSync(join(out, 'template.d.ts'), `import type { TemplateInfo } from '../../core';\n\n${Object.values(s.roots).map((n) => `export declare const ${n}: TemplateInfo[];`).join('\n')}\n`);
  report.push({ series: s.dir, templatesRoots: Object.values(s.roots), declarations: code.length, photos: photos.length, engine: engineHere.map((m) => `${m}→${ENGINE[m][1]}`) });
}
console.log(JSON.stringify(report, null, 1));
