import { useMemo } from 'react';
import { listOwnTexts } from '../catalogue/own-texts';
import { findSection, isObj, setText, updateSection, type Section, type Site } from '../core';
import { pick, type UiLang } from './i18n';
import { getState, update } from './store';
import { Button, Field, Section as Group, Input, Textarea } from './ui';

/** Texts the template keeps in its own code (block headings, notes, figures): every one can be changed here or on the canvas. */
export function OwnTexts({ site, pageId, section, locale, lang }: { site: Site; pageId: string; section: Section; locale: string; lang: UiLang }) {
  const list = useMemo(() => listOwnTexts(site, pageId, section, locale), [site, pageId, section, locale]);
  if (!list.length) return null;
  const T = (ru: string, en: string) => pick(lang, ru, en);
  const own = (section.props.ownTexts ?? {}) as Record<string, Record<string, string> | undefined>;
  const save = (key: string, text: string) => update(setText(getState().site!, section.id, `ownTexts.${key}`, locale, text));
  const reset = (key: string) => {
    const cur = getState().site!;
    const props = findSection(cur, section.id)?.section.props;
    if (!props || !isObj(props.ownTexts)) return;
    const { [locale]: _dropped, ...rest } = (props.ownTexts as Record<string, Record<string, string>>)[key] ?? {};
    const { [key]: _all, ...others } = props.ownTexts as Record<string, Record<string, string>>;
    const ownTexts = Object.keys(rest).length ? { ...others, [key]: rest } : others;
    const { ownTexts: _old, ...clean } = props;
    update(updateSection(cur, section.id, { props: Object.keys(ownTexts).length ? { ...clean, ownTexts } : clean }));
  };
  return (
    <Group title={T('Остальные тексты блока', 'Other texts of the block')}>
      <p className="mb-3 text-[11px] text-slate-400">{T('Одинаковые тексты на странице меняются вместе.', 'Identical texts on the page change together.')}</p>
      <details>
        <summary className="mb-3 cursor-pointer text-xs font-semibold text-slate-300">{T('Показать все', 'Show all')} · {list.length}</summary>
        {list.map(({ key, text }) => {
          const mine = own[key]?.[locale];
          const value = mine ?? text;
          const Control = text.length > 60 ? Textarea : Input;
          return (
            <Field key={key} label={text.length > 48 ? `${text.slice(0, 48)}…` : text} path={`ownTexts.${key}`}>{(id) => (
              <div className="flex items-start gap-1">
                <Control id={id} key={value} defaultValue={value} onBlur={(e: { target: { value: string } }) => { if (e.target.value !== value) save(key, e.target.value); }} />
                {mine !== undefined && mine !== text ? <Button size="sm" variant="ghost" title={T('Вернуть текст шаблона', 'Back to the template text')} aria-label={T('Вернуть текст шаблона', 'Back to the template text')} onClick={() => reset(key)}>↺</Button> : null}
              </div>
            )}</Field>
          );
        })}
      </details>
    </Group>
  );
}
