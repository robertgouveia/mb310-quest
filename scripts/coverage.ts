// npm run coverage — proves every MB-310 objective has a mission, a briefing and enough items.
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildRegistry, coverage, validate } from '../src/data/registry';
import type { ContentPack } from '../src/types';

const MIN_ITEMS = 3;
const dir = join(import.meta.dirname, '../src/data/content');
const packs: ContentPack[] = [];
for (const f of readdirSync(dir).filter(f => /^act\d+[a-z]?\.ts$/.test(f))) {
  packs.push((await import(pathToFileURL(join(dir, f)).href)).default);
}
const reg = buildRegistry(packs);
const rows = coverage(reg);
const errs = validate(reg);

let ok = 0;
for (const r of rows) {
  const good = r.items >= MIN_ITEMS && r.hasBriefing;
  if (good) ok++;
  const flag = good ? 'OK  ' : r.items === 0 ? '----' : 'LOW ';
  console.log(`${flag} ${r.objectiveId.padEnd(7)} ${String(r.items).padStart(3)} items  T${r.tiers.join('/')}  ${r.missionId}  ${r.title.slice(0, 70)}`);
}
console.log(`\n${reg.items.length} items in ${packs.length} pack(s); ${ok}/${rows.length} objectives fully covered (>= ${MIN_ITEMS} items + briefing).`);
if (errs.length) { console.log('\nValidation errors:'); errs.forEach(e => console.log('  ' + e)); process.exitCode = 1; }
else console.log('No validation errors.');
