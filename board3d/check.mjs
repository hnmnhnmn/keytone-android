import { readFileSync } from 'node:fs';
import { boards } from './src/boards.js';
import { layouts } from './src/layouts.js';
const catalog = JSON.parse(readFileSync(new URL('../core/data/src/main/assets/catalog.json', import.meta.url)));
const missing = catalog.boards.map((b) => b.picture ?? b.id).filter((id) => !boards[id]);
const problems = missing.map((id) => `no design: ${id}`);
for (const [size, layout] of Object.entries(layouts)) {
  const keys = layout();
  const codes = new Set(keys.map((k) => k.code));
  if (codes.size !== keys.length) problems.push(`${size}: repeated key`);
  if (keys.length + 6 > 128) problems.push(`${size}: too many keys`);
  for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') if (!codes.has(`Key${c}`)) problems.push(`${size}: no ${c}`);
  for (const c of ['Space', 'Enter', 'Backspace', 'ShiftLeft', 'Slash', 'Digit1']) if (!codes.has(c)) problems.push(`${size}: no ${c}`);
  keys.forEach((a, i) => keys.slice(i + 1).forEach((b) => {
    if (a.x < b.x + b.w - 0.01 && b.x < a.x + a.w - 0.01 && a.z < b.z + b.d - 0.01 && b.z < a.z + a.d - 0.01) problems.push(`${size}: ${a.code} over ${b.code}`);
  }));
}
console.log(problems.length ? problems.join('\n') + '\nFAIL' : 'PASS');
process.exit(problems.length ? 1 : 0);
