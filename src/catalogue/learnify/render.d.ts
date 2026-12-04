import type { h, raw, RenderCtx, Section, VNode } from '../../core';

export function createLearnifyRenderer(
  node: typeof h, rawNode: typeof raw, css: string, script: string,
): (section: Section, context: RenderCtx) => VNode;
