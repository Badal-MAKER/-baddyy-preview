import type { h, raw, RenderCtx, Section, VNode } from '../../core';
export function makeProjectRenderer(element: typeof h, trusted: typeof raw, css: string, script: string): (section: Section, context: RenderCtx) => VNode;
