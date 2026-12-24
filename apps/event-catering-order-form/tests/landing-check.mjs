import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const appDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(appDir, rel), 'utf8');
const task = Number(process.argv[2] ?? 1);

if (task === 1) {
  const css = read('src/index.css');

  assert.match(css, /--background:\s*40 33% 96%;/, 'theme --background must stay');
  assert.match(css, /--foreground:\s*176 30% 16%;/, 'theme --foreground must stay');
  assert.match(css, /--primary:\s*175 35% 25%;/, 'theme --primary must stay');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/, 'reduced-motion override must exist');
  assert.match(css, /scroll-behavior:\s*smooth/, 'smooth scrolling must remain for standard motion');
  assert.match(css, /@keyframes/, 'minimal entry keyframes must exist');
  console.log('Task 1 CSS checks: PASS');
}
