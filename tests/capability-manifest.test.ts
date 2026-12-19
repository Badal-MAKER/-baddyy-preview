import { writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TEMPLATES } from '../src/core';
import '../src/catalogue';
import {
  buildCapabilityManifest, CAPABILITIES, describeTemplate, ENGINES, validateTemplateCapabilities, verifyCapabilities,
} from '../src/catalogue/capabilities/manifest';
import { kitFor } from '../src/catalogue/estates/kit';
import { MAIN_PORT_IDS } from '../src/catalogue/main-port/specs';
// @ts-expect-error -- plain ESM build script without type declarations
import { catalogueCount, HIDDEN_TEMPLATES } from '../scripts/stage-site.mjs';

// Stage 3.1: the Capability Manifest of every visible catalogue template, built from the code and the rendered output.
// CAPABILITY_MANIFEST_OUT=<file> writes the manifest JSON (like EXPORT_DUMP in catalogue-export.test.ts).
const visible = TEMPLATES.filter((t) => !(HIDDEN_TEMPLATES as string[]).includes(t.id));
const { manifest, failures } = buildCapabilityManifest(visible);
if (process.env.CAPABILITY_MANIFEST_OUT) writeFileSync(process.env.CAPABILITY_MANIFEST_OUT, JSON.stringify(manifest, null, 1));
const byId = new Map(manifest.templates.map((t) => [t.templateId, t]));

describe('capability manifest', () => {
  it('covers every visible template exactly once', () => {
    expect(manifest.templates).toHaveLength(catalogueCount());
    expect(byId.size).toBe(manifest.templates.length);
  });

  it('is structurally valid for every template', () => {
    expect(manifest.templates.flatMap(validateTemplateCapabilities)).toEqual([]);
  });

  it('proves every implemented text, photo, theme and form capability end to end', () => {
    expect(failures).toEqual([]);
    const unverified = manifest.templates.flatMap((t) => (['texts', 'photos', 'theme', 'forms'] as const)
      .filter((c) => t.editing[c].status === 'implemented').map((c) => `${t.templateId}:${c}`));
    expect(unverified).toEqual([]);
  });

  it('marks forms that are defined but never rendered as declared, with a warning', () => {
    const declared = manifest.templates.filter((t) => t.editing.forms.status === 'declared');
    for (const t of declared) expect(t.warnings.join(' '), t.templateId).toMatch(/Forms defined but not rendered/);
    for (const t of manifest.templates) {
      for (const c of ['texts', 'photos', 'theme'] as const) expect(t.editing[c].status, `${t.templateId}:${c}`).not.toBe('declared');
    }
    // Known honest gaps today (site.forms without a <form> on any page); a fix moves them to verified.
    expect(declared.map((t) => t.templateId).sort()).toEqual(['botanical-alchemy', 'orbit-pulse-explorer', 'priboy-restaurant']);
  });

  it('assigns one of the four Stage 3 engines to every template', () => {
    const engines = new Set(manifest.templates.map((t) => t.engine));
    for (const engine of engines) expect(ENGINES).toContain(engine);
    for (const engine of ENGINES) expect(engines.has(engine), engine).toBe(true);
  });

  it('marks the main-port static copies (Stage 2.1 gap) and nothing else as static ports', () => {
    const ports = manifest.templates.filter((t) => t.staticPort).map((t) => t.templateId).sort();
    // A main-port template with a TemplateAdapter (Stage 3.2, Kit manifest) is no longer a static copy.
    expect(ports).toEqual([...MAIN_PORT_IDS].filter((id) => id !== 'soiree-atelier' && !kitFor(id)).sort());
    for (const id of ports) {
      const t = byId.get(id)!;
      expect(t.engine).toBe('legacy-theme');
      expect(t.editing.texts.status).toBe('none');
      expect(t.warnings.join(' ')).toMatch(/Static copy/);
    }
    expect(byId.get('soiree-atelier')!.engine).toBe('wb-field');
    expect(byId.get('soiree-atelier')!.editing.texts.status).toBe('verified');
  });

  it('confirms every main-port template with a TemplateAdapter (Stage 3.2) end to end', () => {
    const adapted = [...MAIN_PORT_IDS].filter((id) => kitFor(id));
    expect(adapted.length).toBeGreaterThan(0);
    for (const id of adapted) {
      const t = byId.get(id)!;
      expect(t.engine, id).toBe('kit');
      expect(t.staticPort, id).toBe(false);
      expect(t.editing.texts.status, id).toBe('verified');
      expect(t.editing.texts.count, id).toBe(kitFor(id)!.manifest.texts.length);
      expect(t.editing.stableIds.count, id).toBe(t.editing.texts.count);
      expect(t.editing.theme.status, id).toBe('verified');
      expect(t.editing.photos.status, id).toBe(kitFor(id)!.manifest.photos.length ? 'verified' : 'none');
    }
  });

  it('is deterministic', () => {
    const sample = visible.filter((_, i) => i % 37 === 0);
    for (const t of sample) {
      const a = describeTemplate(t);
      const b = describeTemplate(t);
      expect(b).toEqual(a);
    }
  });

  it('lists every capability with a status for every template', () => {
    for (const t of manifest.templates) expect(Object.keys(t.editing).sort()).toEqual([...CAPABILITIES].sort());
  });

  it('catches a broken edit: a capability the renderer cannot back is downgraded to declared', () => {
    // Any template without photo slots (Stage 3.2e adapted the last static main-port copies, so they no longer qualify).
    const template = visible.find((t) => byId.get(t.id)!.editing.photos.status === 'none')!;
    expect(template).toBeDefined();
    const entry = describeTemplate(template);
    expect(entry.editing.photos.status).toBe('none');
    const lying = { ...entry, editing: { ...entry.editing, photos: { status: 'implemented' as const, count: 1 } } };
    const result = verifyCapabilities(template, lying);
    expect(result.entry.editing.photos.status).toBe('declared');
    expect(result.failures.join(' ')).toMatch(/photos edit does not reach the export/);
  });
});
