import type { h, raw, RenderCtx, Section, VNode } from '../../../core';
import type { B2BSpec } from './types';

export function makeB2BRenderer(
  element: typeof h,
  trusted: typeof raw,
  css: string,
  script: string,
  spec: B2BSpec,
  rate: number,
): (section: Section, context: RenderCtx) => VNode;
