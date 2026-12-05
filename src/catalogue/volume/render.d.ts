import type { h, raw, RenderCtx, Section, VNode } from '../../core';
export function createVolumeRenderer(node: typeof h, trusted: typeof raw, styles: string, script: string): (section: Section, context: RenderCtx) => VNode;
