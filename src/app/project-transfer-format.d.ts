import type { Site } from '../core';

type Kind = 'main' | 'offline' | 'legacy';
type Projection = {
  name: string;
  color: string;
  language: 'en' | 'ru';
  blocks: { title: string; body: string; kind: string }[];
};
type Transfer = {
  format: string;
  version: 1;
  source: Kind;
  content: Projection;
  snapshots: Partial<Record<Kind, { data: unknown; projection: Projection | null; revision: string }>>;
  originals: Partial<Record<Kind, unknown>>;
};

export const format: 'webstudio-baddyy/project';
export const maxBytes: number;
export function parse(raw: unknown): Transfer;
export function pack(source: 'main', data: Site, content: Projection, inherited?: Transfer): Transfer;
export function sameContent(left: Projection | null, right: Projection): boolean;
export function fromSite(site: Site, inherited?: Transfer): Projection;
