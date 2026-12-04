/**
 * Пакеты шаблонов встраивают свои браузерные скрипты и код для Next.js-экспорта через `fn.toString()`
 * (например, `'(' + runCommerce.toString() + ')();'`). В опубликованной сборке файлы пакетов отдаются как есть,
 * и toString() возвращает исходный текст функции. В сборке исходников Vite преобразует и сжимает код, и
 * экспортированные сайты получили бы другой (сжатый) текст скриптов.
 *
 * Плагин сохраняет исходный текст: для каждой функции верхнего уровня в src/catalogue, у которой где-либо в
 * каталоге вызывается `<имя>.toString()`, в конец модуля добавляется собственный toString с текстом объявления,
 * взятым из файла до любых преобразований — ровно то, что вернул бы Function.prototype.toString без сборки.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { parseAst } from 'rollup/parseAst';
import type { Plugin } from 'vite';

type Node = { type: string; start: number; end: number; [k: string]: unknown };

/** Модули каталога (.js и .ts): `toString()` вызывается и из пакетов, и из index.ts новых шаблонов. */
function listModules(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? listModules(p) : /\.(js|ts)$/.test(e.name) && !e.name.endsWith('.d.ts') ? [p] : [];
  });
}

export function preserveFunctionSource(catalogueDir: string): Plugin {
  const root = catalogueDir.endsWith(sep) ? catalogueDir : catalogueDir + sep;
  let targets: Set<string> | null = null;
  const collect = () => {
    targets = new Set();
    for (const f of listModules(catalogueDir)) for (const m of readFileSync(f, 'utf8').matchAll(/([A-Za-z_$][\w$]*)\.toString\(\)/g)) targets.add(m[1]!);
    return targets;
  };
  return {
    name: 'wb-preserve-function-source',
    enforce: 'pre',
    buildStart() { collect(); },
    transform(code, id) {
      const file = id.split('?')[0]!;
      if (!file.startsWith(root) || !file.endsWith('.js') || !code.includes('function')) return null;
      const names = targets ?? collect();
      const ast = parseAst(code) as unknown as { body: Node[] };
      const found: [string, string][] = [];
      for (let st of ast.body) {
        if (st.type === 'ExportNamedDeclaration' && st.declaration) st = st.declaration as Node;
        if (st.type === 'FunctionDeclaration') {
          const name = (st.id as { name: string } | null)?.name;
          if (name && names.has(name)) found.push([name, code.slice(st.start, st.end)]);
        } else if (st.type === 'VariableDeclaration') {
          for (const d of st.declarations as Node[]) {
            const name = (d.id as { type: string; name?: string }).name;
            const init = d.init as Node | null;
            if (name && names.has(name) && init && (init.type === 'FunctionExpression' || init.type === 'ArrowFunctionExpression')) found.push([name, code.slice(init.start, init.end)]);
          }
        }
      }
      if (!found.length) return null;
      const tail = found.map(([n, text]) => `Object.defineProperty(${n}, 'toString', { value: () => ${JSON.stringify(text)}, configurable: true });`).join('\n');
      return { code: `${code}\n${tail}\n`, map: null };
    },
  };
}
