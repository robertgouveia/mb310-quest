// Re-checks every D365 screen question against the real form/dialog metadata, via its spec in scripts/form-specs.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildForm } from './form-apply';
const root = join(import.meta.dirname, '..');
let ok = 0, bad = 0, forms = 0;
for (const f of readdirSync(join(root, 'scripts/form-specs'))) {
  const pack = f.replace('.json', '');
  const specs = JSON.parse(readFileSync(join(root, 'scripts/form-specs', f), 'utf8'));
  const p = (await import(pathToFileURL(join(root, 'src/data/content', pack + '.ts')).href)).default;
  for (const it of p.items) {
    if (it.kind !== 'form') continue;
    forms++;
    const s = specs[it.id];
    if (!s) { console.log('NO SPEC', it.id); bad++; continue; }
    const b = buildForm(s, it.form.navPath);
    const same = JSON.stringify(b.form.tabs) === JSON.stringify(it.form.tabs) && JSON.stringify(b.answer) === JSON.stringify(it.answer);
    same ? ok++ : (bad++, console.log('DIFF', it.id));
  }
}
console.log(`screen questions: ${forms}, match real metadata: ${ok}, problems: ${bad}`);
