// Prints, per screen question in a pack: prompt, answer labels and the fit lines (for writing specs).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { ContentPack, FormItem } from '../src/types';
const [pack, fitDir] = process.argv.slice(2);
const p: ContentPack = (await import(pathToFileURL(join(import.meta.dirname, '../src/data/content', pack + '.ts')).href)).default;
const fit = readFileSync(join(fitDir, 'fit-report.txt'), 'utf8').split('\n## ');
for (const raw of p.items) {
  if (raw.kind !== 'form') continue;
  const it = raw as FormItem;
  const labels = it.answer.map(a => a.startsWith('action:') ? a : it.form.tabs.flatMap(t => t.fields).find(f => f.id === a)?.label ?? a);
  console.log(`\n#### ${it.id}  ${it.form.title}\nQ: ${it.prompt}\nANSWER: ${labels.join(' + ')}${it.multi ? ' (multi)' : ''}`);
  const blk = fit.find(b => b.includes(` ${it.id}  `));
  if (blk) console.log(blk.split('\n').slice(1).join('\n'));
}
