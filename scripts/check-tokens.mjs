// Fails the build when a component or page uses a typed colour or size instead of a token.
// Run by `npm run build` (and on its own with `npm run check:tokens`).
// A value with no token can stay only with a `raw-ok: reason` comment on the same line.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dirs = ['src'];
const exts = ['.css', '.tsx', '.ts'];

const checks = [
  { name: 'hex colour', re: /#[0-9a-fA-F]{3,8}\b/g },
  { name: 'rgb/hsl colour', re: /\b(?:rgba?|hsla?)\(/g },
  { name: 'typed size', re: /(?<![\w-])\d*\.?\d+(?:px|rem|em)\b/g },
];

function files(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return files(p);
    return exts.some((e) => p.endsWith(e)) ? [p] : [];
  });
}

const found = [];
for (const dir of dirs) {
  for (const file of files(join(root, dir))) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      if (line.includes('raw-ok:')) return;
      // ignore SVG path data: drawing coordinates, not design values
      const text = line.replace(/'M[\d .LHVCZMlhvcz-]+'/g, '');
      for (const c of checks) {
        for (const m of text.matchAll(c.re)) {
          found.push(`${relative(root, file)}:${i + 1}  ${c.name}: ${line.trim()}`);
          break;
        }
      }
    });
  }
}

if (found.length) {
  console.error('Raw values found. Use a token (a CSS variable) instead:');
  for (const f of found) console.error('  ' + f);
  process.exit(1);
}
console.log('Token check passed: no typed colours or sizes in src/.');
