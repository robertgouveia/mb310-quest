// Lists every D365 screen (form) item: id, title, nav path, tabs and answer.
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { ContentPack, FormItem } from '../src/types';
const dir = join(import.meta.dirname, '../src/data/content');
const out: any[] = [];
for (const f of readdirSync(dir).filter(f => /^act\d+[a-z]?\.ts$/.test(f))) {
  const p: ContentPack = (await import(pathToFileURL(join(dir, f)).href)).default;
  for (const i of p.items) if (i.kind === 'form') {
    const it = i as FormItem;
    out.push({ file: f, id: it.id, title: it.form.title, nav: it.form.navPath, tabs: it.form.tabs.map(t => t.name), answer: it.answer });
  }
}
console.log(JSON.stringify(out));
