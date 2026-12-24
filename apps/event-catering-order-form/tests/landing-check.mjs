import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const appDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(appDir, rel), 'utf8');
const task = Number(process.argv[2] ?? 1);

if (task >= 1) {
  const css = read('src/index.css');

  assert.match(css, /--background:\s*40 33% 96%;/, 'theme --background must stay');
  assert.match(css, /--foreground:\s*176 30% 16%;/, 'theme --foreground must stay');
  assert.match(css, /--primary:\s*175 35% 25%;/, 'theme --primary must stay');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/, 'reduced-motion override must exist');
  assert.match(css, /scroll-behavior:\s*smooth/, 'smooth scrolling must remain for standard motion');
  assert.match(css, /@keyframes/, 'minimal entry keyframes must exist');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\[data-entry-reveal\][\s\S]*opacity: 1 !important/, 'reduced-motion CSS guard must force entry wrappers visible');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*clip-path: none !important/, 'reduced-motion CSS guard must clear clip-path');
  console.log('Task 1 CSS checks: PASS');
}

if (task >= 2) {
  const motion = read('src/components/EntryMotion.tsx');

  assert.match(motion, /export const entryVariants/, 'entryVariants must be exported');
  assert.match(motion, /export const entryStagger/, 'entryStagger must be exported');
  assert.match(motion, /export function EntryReveal/, 'EntryReveal must be exported');
  assert.match(motion, /viewport=\{\{ once: true/, 'scroll reveal must run once');
  assert.equal((motion.match(/data-entry-reveal/g) ?? []).length, 2, 'both EntryGroup and EntryReveal must mark wrappers for CSS reduced-motion guard');
  assert.ok(!motion.includes('useReducedMotion'), 'element type must not switch between SSR and client');
  console.log('Task 2 entry motion checks: PASS');
}

if (task >= 3) {
  const page = read('src/routes/index.tsx');

  assert.match(page, /from '\.\.\/components\/EntryMotion'/, 'route must consume shared entry motion');
  assert.match(page, /EntryReveal/, 'route must use EntryReveal');
  assert.match(page, /EntryGroup/, 'route must use EntryGroup');
  assert.ok(!page.includes('reduceMotion ? false'), 'hero must not diverge between SSR and client');
  assert.match(page, /initial=\{\{/, 'hero must have staged entry animation');
  assert.match(page, /data-entry-reveal/, 'hero animations must be covered by reduced-motion CSS guard');
  assert.match(page, /data\.length === 0/, 'menu empty state must be handled');
  assert.match(page, /show \? 'pointer-events-auto' : 'pointer-events-none'/, 'hidden mobile sticky CTA must not capture taps');

  for (const forbidden of ['shadow-', 'rounded-3xl', 'blur-2xl', 'h-13', 'animate={{ y: [']) {
    assert.ok(!page.includes(forbidden), `minimal page must not contain ${forbidden}`);
  }
  for (const anchor of ['trust', 'why', 'menu', 'how', 'faq']) {
    assert.match(page, new RegExp(`id="${anchor}"[^>]*scroll-mt-24|scroll-mt-24[^>]*id="${anchor}"`), `${anchor} must clear fixed nav with scroll-mt-24`);
  }
  for (const image of ['m5pseMFiWhvqiUfRyeEMVZ', '8QYExEbGRXTHpyaxAtKXPH', 'trGpo1R9EE4yYF7oFv8Aq9', '5Qh1cXqZfMjKK3Tb9ZBsXB']) {
    assert.ok(page.includes(image), `original gallery image ${image} must be preserved`);
  }

  const orderLinks = page.match(/to="\/order"/g) ?? [];
  assert.ok(orderLinks.length >= 4, `expected at least 4 /order links, got ${orderLinks.length}`);

  const sectionOrder = ['Hero', 'TrustStrip', 'Occasions', 'WhyDelixius', 'Menu', 'Steps', 'Faq', 'Reviews', 'ContactBand', 'SiteFooter', 'MobileStickyCta'];
  let lastIndex = -1;
  for (const name of sectionOrder) {
    const idx = page.indexOf(`<${name} />`);
    assert.ok(idx > lastIndex, `${name} must be rendered in spec order`);
    lastIndex = idx;
  }

  console.log('Task 3 minimal route checks: PASS');
}
