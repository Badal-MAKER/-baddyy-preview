import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import type { RenderCtx } from '../src/core/render/context';
import { previewPhotos } from '../src/catalogue/preview-photos';

describe('static shop photos in previews and offline exports', () => {
  it('resolves the original image and protects lookup keys from export substitution', () => {
    const path = '/assets/img/vibe-cart-sneaker-neon-front.webp';
    const image = 'data:image/webp;base64,AAAA';
    const ctx = { asset: (value: string) => value === path ? image : value } as unknown as RenderCtx;
    const result = previewPhotos('vibe-cart', ['sneaker-neon-front'], ctx);
    expect(result.resolve('<img src="' + path + '">')).toBe('<img src="' + image + '">');
    expect(result.script).not.toContain('"' + path + '"');
    expect(result.script).toContain('\\u002fassets\\u002fimg\\u002f');
    expect(result.script).toContain('window.location.hash=href');
    let observer: (changes: unknown[]) => void = () => {};
    runInNewContext(result.script, {
      window: { addEventListener() {} },
      document: { documentElement: {} },
      MutationObserver: class {
        constructor(callback: (changes: unknown[]) => void) { observer = callback; }
        observe() {}
      },
    });
    let src = path;
    const element = { getAttribute: () => src, setAttribute: (_: string, value: string) => { src = value; } };
    for (let render = 0; render < 3; render++) {
      src = path;
      observer([{ type: 'attributes', target: element }]);
      expect(src).toBe(image);
    }
  });

  it('leaves real export paths and scripts unchanged when assets already resolve to files', () => {
    const ctx = { asset: (path: string) => path } as unknown as RenderCtx;
    const path = '/assets/img/neo-labs-espresso-front.webp';
    const result = previewPhotos('neo-labs', ['espresso-front'], ctx);
    expect(result.resolve(path)).toBe(path);
    expect(result.script).toBe('');
  });

  it('does not change the navigation of other static templates', () => {
    const ctx = { asset: () => 'data:image/webp;base64,AAAA' } as unknown as RenderCtx;
    expect(previewPhotos('archive-objects', ['sample'], ctx).script).not.toContain('window.location.hash=href');
  });
});
