/** VNode (shared webstudio Baddyy renderer) → React elements. */
import { createElement, Fragment, type ReactNode } from 'react';
import { isElement, isRaw, type VNode } from './core/render/vnode';

const ATTR: Record<string, string> = {
  playsinline: "playsInline",
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', maxlength: 'maxLength', minlength: 'minLength', autocomplete: 'autoComplete',
  fetchpriority: 'fetchPriority', datetime: 'dateTime', hreflang: 'hrefLang', novalidate: 'noValidate', readonly: 'readOnly',
  'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin', viewbox: 'viewBox', srcset: 'srcSet', crossorigin: 'crossOrigin', colspan: 'colSpan', rowspan: 'rowSpan',
};
const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link', 'source']);

export function toReact(node: VNode, key?: number | string): ReactNode {
  if (node === null || node === undefined || node === false) return null;
  if (typeof node === 'string' || typeof node === 'number') return node;
  if (Array.isArray(node)) return createElement(Fragment, { key }, ...node.map((n, i) => toReact(n, i)));
  if (isRaw(node) || !isElement(node)) return null; // raw markup only exists inside <script> (JSON-LD), handled below
  const props: Record<string, unknown> = { key };
  for (const [k, v] of Object.entries(node.a)) {
    if (v === null || v === undefined || v === false || /^on/i.test(k)) continue;
    const name = ATTR[k] ?? k;
    props[name] = isRaw(v) ? v.raw : v === true ? (k.startsWith('data-') || k.startsWith('aria-') ? 'true' : true) : v;
  }
  if (node.t === 'script') {
    const raw = node.c.find(isRaw);
    return createElement('script', { ...props, dangerouslySetInnerHTML: { __html: raw ? raw.raw : '' } });
  }
  if ((node.t === 'input' || node.t === 'textarea') && 'value' in props) {
    props.defaultValue = props.value;
    delete props.value;
  }
  // A pre-checked radio/checkbox must stay user-changeable: React treats `checked` without onChange as
  // controlled and snaps it back (hero tabs did not switch in the Next export, 30.11.2026).
  if (node.t === 'input' && 'checked' in props) {
    props.defaultChecked = props.checked;
    delete props.checked;
  }
  if (VOID.has(node.t)) return createElement(node.t, props);
  return createElement(node.t, props, ...node.c.map((c, i) => toReact(c, i)));
}
