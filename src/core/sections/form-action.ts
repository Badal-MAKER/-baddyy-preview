import type { RenderCtx } from '../render/context';

/** Where a form posts in each export target (all go through the secured lead pipeline). */
export function formAction(ctx: RenderCtx, endpoint: string): string {
  switch (ctx.target) {
    case 'php': return '/api/form.php';
    case 'next': return '/api/lead';
    case 'preview': return '#';
    default: return endpoint || '#';
  }
}
