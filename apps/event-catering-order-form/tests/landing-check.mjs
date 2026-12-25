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
  assert.match(css, /@keyframes scroll-cue/, 'scroll cue keyframes must exist');
  assert.match(css, /@keyframes bokeh-drift/, 'bokeh keyframes must exist');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\[data-entry-reveal\][\s\S]*opacity: 1 !important/, 'reduced-motion CSS guard must force entry wrappers visible');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.entry-sequence\s*\{[\s\S]*height:\s*auto !important/, 'reduced motion must collapse the scroll sequence');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.entry-layer\s*\{[\s\S]*display:\s*none !important/, 'reduced motion must hide decorative entry layers');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.entry-final\s*\{[\s\S]*visibility:\s*visible !important/, 'reduced motion must show the final hero');
  console.log('Task 1 CSS checks: PASS');
}

if (task >= 2) {
  const motion = read('src/components/EntryMotion.tsx');

  assert.match(motion, /export const entryVariants/, 'entryVariants must be exported');
  assert.match(motion, /export const entryStagger/, 'entryStagger must be exported');
  assert.match(motion, /export function EntryReveal/, 'EntryReveal must be exported');
  assert.match(motion, /export function EntryGroup/, 'EntryGroup must be exported');
  assert.match(motion, /viewport=\{\{ once: true/, 'scroll reveal must run once');
  assert.equal((motion.match(/data-entry-reveal/g) ?? []).length, 2, 'both EntryGroup and EntryReveal must mark wrappers for CSS reduced-motion guard');
  assert.ok(!motion.includes('useReducedMotion'), 'element type must not switch between SSR and client');
  console.log('Task 2 entry motion checks: PASS');
}

if (task >= 3) {
  const page = read('src/routes/index.tsx');
  const sequence = read('src/components/EntrySequence.tsx');
  const media = read('src/lib/media.ts');

  // Shared motion + scroll entry
  assert.match(page, /from '\.\.\/components\/EntryMotion'/, 'route must consume shared entry motion');
  assert.match(page, /from '\.\.\/components\/EntrySequence'/, 'route must render the scroll entry sequence');
  assert.match(page, /EntryReveal/, 'route must use EntryReveal');
  assert.match(page, /EntryGroup/, 'route must use EntryGroup');
  assert.ok(!page.includes('useReducedMotion'), 'page must not branch markup on reduced motion');
  assert.ok(!sequence.includes('useReducedMotion'), 'sequence must not branch markup on reduced motion');
  assert.ok(!page.includes('reduceMotion ? false'), 'page must not diverge between SSR and client');

  assert.match(sequence, /useScroll\(\{[\s\S]*offset: \['start start', 'end end'\]/, 'entry must be a pinned scroll-driven sequence');
  assert.match(sequence, /entry-sequence/, 'entry wrapper class must be present');
  assert.match(sequence, /sticky top-0/, 'entry must pin to the viewport while scrolling');
  assert.match(sequence, /entry-final/, 'entry must include the settled final hero');
  assert.match(sequence, /entry-layer/, 'decorative entry layers must be marked for reduced-motion CSS');
  assert.match(sequence, /HERO_IMG/, 'entry must use the original hero image');
  assert.match(sequence, /PLATED_IMG/, 'entry foreground dish must use the original plated image');
  assert.match(sequence, /GALLERY_IMAGES/, 'entry foreground cards must use the original gallery images');
  assert.match(sequence, /Link to="\/order"/, 'final hero must link to /order');
  assert.match(sequence, /href="#catering-preview"/, 'final hero must link to the catering photo preview');
  assert.match(sequence, /href="#trust"/, 'entry must offer a skip-intro link');
  assert.match(sequence, /scrollYProgress\.on\('change'/, 'final hero interactivity must track scroll progress');
  assert.match(sequence, /pointerEvents: atTable \? 'auto' : 'none'/, 'hidden final CTA must not capture taps');
  assert.match(sequence, /atTable \? 'visible' : 'invisible'/, 'final hero must be hidden from focus until the table is reached');

  // Catering photo preview + ordering flow
  assert.match(page, /function CateringPreview\(\)/, 'landing page must show the catering photo preview');
  assert.match(page, /CATERING_PHOTOS\.map/, 'preview must render the shared catering photos');
  assert.ok(!page.includes('function Menu()'), 'product menu section must be removed');
  assert.ok(!page.includes('listMenu'), 'landing page must no longer load the product catalogue');
  assert.match(page, /from '\.\.\/components\/Reviews'/, 'existing Reviews carousel must be kept');
  assert.match(page, /show \? 'pointer-events-auto[^']*' : 'pointer-events-none[^']*'/, 'hidden mobile sticky CTA must not capture taps');

  for (const anchor of ['trust', 'occasions', 'why', 'catering-preview', 'how', 'faq']) {
    assert.match(page, new RegExp(`id="${anchor}"[^>]*scroll-mt-24|scroll-mt-24[^>]*id="${anchor}"`), `${anchor} must clear the floating nav with scroll-mt-24`);
  }
  assert.match(read('src/components/Reviews.tsx'), /id="reviews"/, 'Reviews anchor must stay available for footer links');

  // Brand assets are preserved in one shared module and consumed by the page/entry.
  for (const image of ['gbFPAAU5DyDCGPAS9ogDRh', 'aQ4U5YJgVsz5WY2jqWSAum', 'm5pseMFiWhvqiUfRyeEMVZ', '8QYExEbGRXTHpyaxAtKXPH', 'trGpo1R9EE4yYF7oFv8Aq9', '5Qh1cXqZfMjKK3Tb9ZBsXB']) {
    assert.ok(media.includes(image), `original image ${image} must be preserved in media.ts`);
  }
  assert.match(page, /from '\.\.\/lib\/media'/, 'page must use shared media constants');
  assert.match(page, /src=\{OCCASION_IMAGES\[1\]\.src\}/, 'crafted feature must use the food photo');
  assert.match(page, /title: 'Corporate & private',[\s\S]*?img: CRAFTED_IMAGE\.src/, 'Corporate & private must use the former crafted photo');
  assert.match(page, /GALLERY_IMAGES/, 'page must use the gallery image constants');
  assert.match(page, /EVENT_GALLERY_IMAGES\.map/, 'three-photo strip must use the new event photos');
  assert.match(page, /CRAFTED_IMAGE\.src/, 'crafted feature must use the new featured photo');
  assert.match(page, /OCCASION_IMAGES\[0\]\.src/, 'occasion cards must use the new category photos');
  assert.ok(!page.includes("title: 'Birthdays'"), 'birthday occasion card must be removed');
  assert.ok(!page.includes("'Birthdays'"), 'birthday footer item must be removed');
  for (const image of ['9zxgDJUibNSdovZZ9kc4bG', 'dSxLNGQsoNCxCZzdyM95eq', 'qKzDB8kRssVRrVWzNhRBaD']) {
    assert.ok(media.includes(image), `new event image ${image} must be preserved in media.ts`);
  }

  const orderLinks = page.match(/to="\/order"/g) ?? [];
  assert.ok(orderLinks.length >= 5, `expected at least 5 /order links in page, got ${orderLinks.length}`);

  const sectionOrder = ['SiteNav', 'EntrySequence', 'TrustStrip', 'Occasions', 'WhyDelixius', 'CateringPreview', 'Steps', 'Faq', 'Reviews', 'ContactBand', 'SiteFooter', 'MobileStickyCta'];
  let lastIndex = -1;
  for (const name of sectionOrder) {
    const idx = page.indexOf(`<${name} />`);
    assert.ok(idx > lastIndex, `${name} must be rendered in spec order`);
    lastIndex = idx;
  }

  assert.ok(!page.includes('h-13'), 'invalid spacing utility h-13 must not be used');
  console.log('Task 3 landing page checks: PASS');
}
