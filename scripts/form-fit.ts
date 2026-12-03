// Checks every D365 screen question against the real form design and writes a per-item fit report + outlines.
// npx tsx scripts/form-fit.ts <outDir>
import { readdirSync, writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { formDesign, outline, type Ctl } from './fo-meta';
import type { ContentPack, FormItem } from '../src/types';

const out = process.argv[2]; mkdirSync(join(out, 'outlines'), { recursive: true });
const map: Record<string, string> = JSON.parse(readFileSync(join(import.meta.dirname, 'form-map.json'), 'utf8'));
export function formFor(it: FormItem): string | undefined {
  const t = it.form.title, mod = it.form.navPath.split('>')[0].trim();
  return map[`${t}|${mod}`] ?? map[t];
}
const SYSTEM = new Set(['New', 'Delete', 'Edit', 'Save', 'Options', 'Refresh']);
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const dir = join(import.meta.dirname, '../src/data/content');
const report: string[] = [];
const outlinesDone = new Set<string>();
let ok = 0, miss = 0, noForm = 0;
for (const f of readdirSync(dir).filter(f => /^act\d+[a-z]?\.ts$/.test(f)).sort()) {
  const p: ContentPack = (await import(pathToFileURL(join(dir, f)).href)).default;
  for (const raw of p.items) {
    if (raw.kind !== 'form') continue;
    const it = raw as FormItem;
    const form = formFor(it);
    const d = form ? formDesign(form) : undefined;
    if (!d) { noForm++; report.push(`\n## ${f} ${it.id}  "${it.form.title}"  -> NO FORM (${form ?? 'unmapped'})`); continue; }
    if (!outlinesDone.has(form!)) { writeFileSync(join(out, 'outlines', form + '.txt'), outline(form!)); outlinesDone.add(form!); }
    // label -> paths in the real form
    const where = new Map<string, string[]>();
    const walk = (c: Ctl, path: string[]) => {
      const here = c.type === 'TabPage' || (c.type === 'Group' && c.label) || c.type === 'ButtonGroup' || c.type === 'ActionPaneTab' ? [...path, c.label ?? c.name] : path;
      if (c.label && !['Tab', 'TabPage', 'Group'].includes(c.type)) {
        const k = norm(c.label); where.set(k, [...(where.get(k) ?? []), `${path.join(' > ') || '(top)'} :: ${c.type}${c.hidden ? ' [hidden]' : ''}`]);
      }
      c.children.forEach(k => walk(k, here));
    };
    d.tree.forEach(c => walk(c, []));
    report.push(`\n## ${f} ${it.id}  "${it.form.title}" -> ${form}  (caption "${d.caption ?? ''}")  answer=${it.answer.join(',')}`);
    for (const a of it.form.actions ?? []) {
      const w = SYSTEM.has(a) ? ['(system button)'] : where.get(norm(a)); report.push(`  ${w ? 'OK  ' : 'MISS'} action "${a}"${w ? '  @ ' + w[0] : ''}`); w ? ok++ : miss++;
    }
    for (const t of it.form.tabs) for (const fl of t.fields) {
      const w = where.get(norm(fl.label));
      report.push(`  ${w ? 'OK  ' : 'MISS'} [${t.name}] "${fl.label}" (${fl.id})${w ? '  @ ' + w.slice(0, 2).join(' | ') : ''}`); w ? ok++ : miss++;
    }
  }
}
writeFileSync(join(out, 'fit-report.txt'), report.join('\n'));
console.log(`controls OK ${ok}, MISS ${miss}, items without form ${noForm}, forms ${outlinesDone.size}`);
