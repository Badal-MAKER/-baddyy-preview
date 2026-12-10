import type { h, raw, RenderCtx, Section, VNode } from '../../core';
export function makeAuraRenderer(element: typeof h, trusted: typeof raw, css: string, script: string, spec: unknown, rate: number, avgCheck: number, minClients: number): (section: Section, context: RenderCtx) => VNode;
