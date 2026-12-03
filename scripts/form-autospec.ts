// Drafts form-apply specs for a pack: maps each existing field/button label to the best real control.
// Unmatched labels are listed under "_missing" for manual follow-up. Review the output before applying.
// npx tsx scripts/form-autospec.ts <pack> [id ...] > draft.json
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { formDesign, type Ctl } from './fo-meta';
import type { ContentPack, FormItem } from '../src/types';

const map: Record<string, string> = JSON.parse(readFileSync(join(import.meta.dirname, 'form-map.json'), 'utf8'));
const LOCAL = /(_(BR|RU|IN|MX|CN|W|IT|JP|SA|ES|PL|CZ|HU|FR|BE|NL|DE|NO|SE|DK|FI|AT|CH|TH|MY|SG|PSN)\d*$)|^LTM/i;
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const [pack, ...ids] = process.argv.slice(2);
const p: ContentPack = (await import(pathToFileURL(join(import.meta.dirname, '../src/data/content', pack + '.ts')).href)).default;
const out: Record<string, any> = {};
for (const raw of p.items) {
  if (raw.kind !== 'form' || (ids.length && !ids.includes(raw.id))) continue;
  const it = raw as FormItem;
  const mod = it.form.navPath.split('>')[0].trim();
  const form = map[`${it.form.title}|${mod}`] ?? map[it.form.title];
  const d = form ? formDesign(form) : undefined;
  if (!d) { out[it.id] = { form: form ?? null, _missing: ['NO FORM'] }; continue; }
  // candidates by label with their path (TabPage captions) and flags
  const cands: { c: Ctl; path: string[]; inPane: boolean }[] = [];
  const walk = (c: Ctl, path: string[], inPane: boolean) => {
    const here = c.type === 'TabPage' && c.label ? [...path, c.label] : path;
    const pane = inPane || (c.type === 'ActionPane' && path.length === 0);
    if (c.label && !c.hidden && !['Tab', 'TabPage', 'Group', 'ButtonGroup', 'ActionPaneTab', 'ActionPane', 'Grid', 'StaticText'].includes(c.type)) cands.push({ c, path: here, inPane: pane });
    c.children.forEach(k => walk(k, here, pane));
  };
  d.tree.forEach(c => walk(c, [], false));
  const pick = (label: string, tab?: string, wantButton = false) => {
    const m = cands.filter(x => norm(x.c.label!) === norm(label));
    if (!m.length) return undefined;
    const score = (x: typeof m[0]) =>
      (LOCAL.test(x.c.name) ? 100 : 0) + (/grid|readonly|list/i.test(x.c.name) ? 5 : 0) +
      (tab && x.path.some(t => norm(t) === norm(tab)) ? -10 : 0) + (wantButton && !x.inPane ? 3 : 0) + (!wantButton && x.inPane ? 50 : 0);
    return m.sort((a, b) => score(a) - score(b))[0];
  };
  const show: string[] = [], actions: string[] = [], answer: string[] = [], missing: string[] = [], values: Record<string, string> = {};
  const idToCtl = new Map<string, string>();
  for (const t of it.form.tabs) for (const f of t.fields) {
    const m = pick(f.label, t.name);
    if (!m) { missing.push(`[${t.name}] ${f.label} (${f.id})`); continue; }
    if (m.inPane) actions.push(m.c.name); else show.push(m.c.name);
    idToCtl.set(f.id, m.c.name);
    if (f.value) values[m.c.name] = f.value;
  }
  for (const a of it.form.actions ?? []) {
    if (['New', 'Delete', 'Edit', 'Save'].includes(a)) continue;
    const label = a.includes('>') ? a.split('>').pop()!.trim() : a;
    const m = pick(label, undefined, true);
    if (!m) { missing.push(`action ${a}`); continue; }
    (m.inPane ? actions : show).push(m.c.name);
    idToCtl.set(`action:${a}`, m.c.name);
  }
  for (const a of it.answer) { const c = idToCtl.get(a); if (c) answer.push(c); else missing.push(`ANSWER ${a}`); }
  out[it.id] = { form, actions: [...new Set(actions)], show: [...new Set(show)], answer, ...(it.multi ? { multi: true } : {}), ...(Object.keys(values).length ? { values } : {}), ...(missing.length ? { _missing: missing } : {}) };
}
console.log(JSON.stringify(out, null, 2));
