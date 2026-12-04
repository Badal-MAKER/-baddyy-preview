// Renders resources/icon.svg and resources/splash.svg to every icon / splash size the stores need.
// PWA (public/icons), Android (mipmaps + splash), iOS (AppIcon 1024 + Splash 2732). Windows icons: `npx tauri icon`.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const icon = readFileSync('resources/icon.svg', 'utf8');
const splash = readFileSync('resources/splash.svg', 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage();

async function render(svg, size, out, { round = false, pad = 0, bg = null } = {}) {
  await page.setViewportSize({ width: size, height: size });
  const inner = size - pad * 2;
  await page.setContent(`<html><body style="margin:0;background:${bg ?? 'transparent'}"><div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;${round ? 'border-radius:50%;overflow:hidden;' : ''}"><div style="width:${inner}px;height:${inner}px">${svg.replace('<svg ', `<svg width="${inner}" height="${inner}" `)}</div></div></body></html>`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, await page.screenshot({ omitBackground: !bg, type: 'png' }));
}

await render(icon, 1024, 'resources/icon-1024.png');
await render(icon, 192, 'public/icons/icon-192.png');
await render(icon, 512, 'public/icons/icon-512.png');
await render(icon, 512, 'public/icons/icon-512-maskable.png', { pad: 52, bg: '#4F46E5' });
await render(icon, 180, 'public/icons/apple-touch-icon.png');

if (existsSync('android/app/src/main/res')) {
  const dens = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [d, s] of Object.entries(dens)) {
    await render(icon, s, `android/app/src/main/res/mipmap-${d}/ic_launcher.png`);
    await render(icon, s, `android/app/src/main/res/mipmap-${d}/ic_launcher_round.png`, { round: true });
    await render(icon, Math.round(s * 2.25), `android/app/src/main/res/mipmap-${d}/ic_launcher_foreground.png`, { pad: Math.round(s * 0.375) });
  }
  for (const d of ['drawable', 'drawable-port-xxxhdpi', 'drawable-land-xxxhdpi']) if (existsSync(`android/app/src/main/res/${d}`)) await render(splash, 2732, `android/app/src/main/res/${d}/splash.png`, { bg: '#0B0B1A' });
}
if (existsSync('ios/App/App/Assets.xcassets')) {
  await render(icon, 1024, 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png', { bg: '#4F46E5' }); // App Store icons must be opaque
  for (const f of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) await render(splash, 2732, `ios/App/App/Assets.xcassets/Splash.imageset/${f}`, { bg: '#0B0B1A' });
}
await browser.close();
// Windows / macOS / Linux icons for Tauri (ico, icns, png set)
execFileSync(process.execPath, ['node_modules/@tauri-apps/cli/tauri.js', 'icon', 'resources/icon-1024.png', '-o', 'src-tauri/icons'], { stdio: 'inherit' });
console.log('icons generated');
