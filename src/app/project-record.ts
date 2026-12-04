import { parseSite } from '../core';

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function readProjectRecord(json: string, id?: string) {
  const record: unknown = JSON.parse(json);
  if (!isRecord(record)) throw new Error('Expected a project object');
  if (!Object.hasOwn(record, 'projectStateVersion')) return parseSite(id ? { ...record, id } : record);
  if (record.projectStateVersion !== 1) throw new Error('Unsupported project state version');
  const state = record.projectState;
  if (!isRecord(state) || !isRecord(state.contentData) || !isRecord(state.layoutOverrides)) {
    throw new Error('Invalid split project record');
  }
  const { contentData, layoutOverrides, templateId } = state;
  if (!isRecord(contentData.meta) || contentData.meta.templateId !== templateId ||
      !isRecord(layoutOverrides.theme) || (layoutOverrides.sections !== undefined && !isRecord(layoutOverrides.sections))) {
    throw new Error('Invalid project content or layout');
  }
  const sections = layoutOverrides.sections;
  const seen = new Set<string>();
  function restore(section: unknown) {
    if (!isRecord(section) || typeof section.id !== 'string' || !section.id.trim() || seen.has(section.id)) {
      throw new Error('Invalid or duplicate section ID');
    }
    seen.add(section.id);
    if (!sections || !Object.hasOwn(sections, section.id)) return;
    const override = sections[section.id];
    if (!isRecord(override)) throw new Error('Invalid section layout');
    if (override.style !== undefined) section.style = override.style;
    if (override.attrs !== undefined) section.attrs = override.attrs;
  }
  if (!Array.isArray(contentData.pages)) throw new Error('Invalid project pages');
  for (const page of contentData.pages) {
    if (!isRecord(page) || !Array.isArray(page.sections)) throw new Error('Invalid page sections');
    page.sections.forEach(restore);
  }
  if (isRecord(contentData.layout)) {
    for (const key of ['header', 'footer']) {
      if (contentData.layout[key] != null) restore(contentData.layout[key]);
    }
  }
  return parseSite({ ...contentData, id: id ?? contentData.id, theme: layoutOverrides.theme });
}
