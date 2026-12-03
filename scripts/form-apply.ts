// Rebuilds D365 screen questions from real form designs.
// Specs live in scripts/form-specs/<pack>.json:
//   { "a1-006": { "form": "DimensionDetails", "show": ["EntityList", ...], "answer": ["EntityList"],
//                 "values": { "DimensionAttribute_Name": "Department" }, "actions": ["DimensionAttributeActivate"], "multi": false } }
// - show:    AOT control names to display (fields or buttons inside the form body), in any order; real order is used.
// - answer:  control names that answer the question (fields, or action-pane buttons).
// - actions: optional action-pane button control names to show (default: the first real buttons, always including answers).
// npx tsx scripts/form-apply.ts [--dry] [pack ...]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { formDesign, runBaseDialog, contractDialog, type Ctl } from './fo-meta';

// form: an AOT form name, or "runbase:<Class>" (fields from its dialog() code) or "contract:<Class>" (SysOperation data contract).
interface Spec { form: string; show: string[]; answer: string[]; values?: Record<string, string>; actions?: string[]; multi?: boolean; title?: string; system?: string[]; prompt?: string; explanation?: string }
type FieldType = 'text' | 'toggle' | 'lookup' | 'number' | 'date' | 'button';

const BUTTONS = new Set(['MenuItemButton', 'MenuFunctionButton', 'CommandButton', 'Button', 'DropDialogButton', 'MenuButton']);
const typeOf = (c: Ctl): FieldType =>
  c.type === 'CheckBox' ? 'toggle'
  : c.type === 'ComboBox' || c.type === 'ReferenceGroup' || c.type === 'SegmentedEntry' ? 'lookup'
  : c.type === 'Integer' || c.type === 'Real' || c.type === 'Int64' ? 'number'
  : c.type === 'Date' || c.type === 'DateTime' ? 'date'
  : BUTTONS.has(c.type) ? 'button' : 'text';
const snake = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase();

export function buildForm(spec: Spec, navPath: string) {
  const [kind, cls] = spec.form.includes(':') ? spec.form.split(':') : ['form', spec.form];
  const d = kind === 'runbase' ? { caption: spec.title, tree: runBaseDialog(cls) }
    : kind === 'contract' ? { caption: spec.title, tree: contractDialog(cls) }
    : formDesign(spec.form);
  if (!d || !d.tree.length) throw new Error(`form ${spec.form} not found`);
  const want = new Set(spec.show.map(s => s.toLowerCase()));
  const answers = new Set(spec.answer.map(s => s.toLowerCase()));
  const found = new Set<string>();

  // Action pane buttons, in real order.
  const pane: Ctl[] = [];
  // Country-specific controls (suffix _BR, _RU, LTM..., etc.) are skipped unless a spec names them.
  const LOCAL = /(_(BR|RU|IN|MX|CN|W|IT|JP|SA|ES|PL|CZ|HU|FR|BE|NL|DE|NO|SE|DK|FI|AT|CH|TH|MY|SG|PSN)\d*$)|^LTM/i;
  const collectPane = (c: Ctl) => { if (BUTTONS.has(c.type) && c.label && !c.hidden && (!LOCAL.test(c.name) || spec.actions?.some(a => a.toLowerCase() === c.name.toLowerCase()))) pane.push(c); if (!LOCAL.test(c.name)) c.children.forEach(collectPane); };
  d.tree.filter(c => c.type === 'ActionPane').forEach(collectPane);
  const paneWanted = spec.actions?.map(a => a.toLowerCase());
  const shownPane = pane.filter((b, i) =>
    answers.has(b.name.toLowerCase()) || (paneWanted ? paneWanted.includes(b.name.toLowerCase()) : i < 6));
  shownPane.forEach(b => found.add(b.name.toLowerCase()));
  // Framework buttons (New, Delete) are not in the form XML but appear on editable pages; spec.system overrides.
  const actions = [...new Set([...(spec.system ?? ['New', 'Delete']), ...shownPane.map(b => b.label!)])];

  // Body controls grouped under their nearest FastTab (TabPage) or captioned group.
  const tabs: { name: string; fields: { id: string; label: string; type: FieldType; value?: string; group?: string }[] }[] = [];
  const tabFor = (name: string) => { let t = tabs.find(x => x.name === name); if (!t) { t = { name, fields: [] }; tabs.push(t); } return t; };
  // Only the page-level action pane is skipped: toolbars inside FastTabs hold real buttons that can be shown as fields.
  const walk = (c: Ctl, section: string, inTab = false, top = false, group?: string) => {
    if (c.type === 'ActionPane' && top) return;
    const tabPage = c.type === 'TabPage' && !!c.label;
    // In the header (outside FastTabs) a captioned group shows its caption; inside a FastTab the FastTab name is kept
    // and captioned groups become field-group headings within it.
    const headerGroup = !inTab && c.type === 'Group' && !!c.label && !c.field?.includes('[');
    const sec = tabPage ? c.label! : headerGroup ? c.label! : section;
    const grp = tabPage ? undefined : inTab && c.type === 'Group' && c.label && c.label !== sec ? c.label : group;
    if (want.has(c.name.toLowerCase())) {
      found.add(c.name.toLowerCase());
      const f: any = { id: snake(c.name), label: c.label ?? c.name, type: typeOf(c) };
      const v = spec.values?.[c.name]; if (v !== undefined) f.value = v;
      if (grp) f.group = grp;
      tabFor(sec).fields.push(f);
    }
    c.children.forEach(k => walk(k, sec, inTab || tabPage, false, grp));
  };
  // Fields outside any FastTab sit in the page header, which has no caption in F&O (rendered without a title).
  d.tree.forEach(c => walk(c, '', false, true));

  // "system:<label>" answers are framework buttons (not in the form XML), and must be listed in the system buttons.
  const missing = [...want, ...answers].filter(n => !found.has(n) && !n.startsWith('system:'));
  if (missing.length) throw new Error(`${spec.form}: controls not found or unlabelled: ${missing.join(', ')}`);
  for (const a of spec.answer) if (a.startsWith('system:') && !actions.includes(a.slice(7))) throw new Error(`${a} is not in system buttons`);

  const answer = spec.answer.map(a => {
    if (a.startsWith('system:')) return `action:${a.slice(7)}`;
    const b = shownPane.find(x => x.name.toLowerCase() === a.toLowerCase());
    return b ? `action:${b.label}` : snake(a);
  });
  return { form: { navPath, title: spec.title ?? d.caption ?? spec.form, actions, tabs }, answer, multi: spec.multi };
}

// ---------------------------------------------------------------- rewrite the TS source of one item
const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
function render(form: ReturnType<typeof buildForm>['form'], ind: string) {
  const i2 = ind + '  ', i3 = i2 + '  ', i4 = i3 + '  ', i5 = i4 + '  ';
  const fields = (fs: any[]) => fs.map(f =>
    `${i5}{ id: ${q(f.id)}, label: ${q(f.label)}, type: ${q(f.type)}${f.value !== undefined ? `, value: ${q(f.value)}` : ''}${f.group ? `, group: ${q(f.group)}` : ''} },`).join('\n');
  return `form: {\n${i2}navPath: ${q(form.navPath)},\n${i2}title: ${q(form.title)},\n${i2}actions: [${form.actions.map(q).join(', ')}],\n${i2}tabs: [\n` +
    form.tabs.map(t => `${i3}{\n${i4}name: ${q(t.name)},\n${i4}fields: [\n${fields(t.fields)}\n${i4}],\n${i3}},`).join('\n') + `\n${i2}],\n${ind}}`;
}
function matchBrace(src: string, open: number) {
  let depth = 0, inStr: string | null = null;
  for (let i = open; i < src.length; i++) {
    const ch = src[i];
    if (inStr) { if (ch === '\\') { i++; continue; } if (ch === inStr) inStr = null; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { inStr = ch; continue; }
    if (ch === '{' || ch === '[') depth++;
    else if (ch === '}' || ch === ']') { depth--; if (depth === 0) return i; }
  }
  throw new Error('unbalanced');
}
export function applyToSource(src: string, id: string, spec: Spec): string {
  const at = src.indexOf(`id: '${id}'`);
  if (at < 0) throw new Error(`${id} not found`);
  const itemStart = src.lastIndexOf('{', at);
  const itemEnd = matchBrace(src, itemStart);
  let item = src.slice(itemStart, itemEnd + 1);
  const navM = /navPath:\s*'((?:[^'\\]|\\.)*)'/.exec(item);
  const built = buildForm(spec, navM ? navM[1].replace(/\\'/g, "'") : '');
  const fAt = item.indexOf('form: {');
  const ind = /\n([ \t]*)form: \{/.exec(item)?.[1] ?? '      ';
  item = item.slice(0, fAt) + render(built.form, ind) + item.slice(matchBrace(item, fAt + 6) + 1);
  const aAt = item.indexOf('answer: [');
  item = item.slice(0, aAt) + `answer: [${built.answer.map(q).join(', ')}]` + item.slice(matchBrace(item, aAt + 8) + 1);
  // Optional text overrides, for when the real labels differ from the ones the old text mentioned.
  for (const key of ['prompt', 'explanation'] as const) {
    const v = spec[key]; if (v === undefined) continue;
    const kAt = item.indexOf(`${key}:`);
    if (kAt < 0) throw new Error(`${id}: ${key} not found`);
    let s = kAt + key.length + 1; while (/\s/.test(item[s])) s++;
    const quote = item[s]; let e = s + 1;
    for (; e < item.length; e++) { if (item[e] === '\\') { e++; continue; } if (item[e] === quote) break; }
    item = item.slice(0, s) + q(v) + item.slice(e + 1);
  }
  item = item.replace(/\n[ \t]*multi: (true|false),/, '');
  if (built.multi) item = item.replace(/(answer: \[[^\]]*\],)/, `$1\n${ind}multi: true,`);
  return src.slice(0, itemStart) + item + src.slice(itemEnd + 1);
}

if (process.argv[1]?.endsWith('form-apply.ts')) {
  const args = process.argv.slice(2); const dry = args.includes('--dry');
  const packs = args.filter(a => !a.startsWith('--'));
  const specDir = join(import.meta.dirname, 'form-specs'), contentDir = join(import.meta.dirname, '../src/data/content');
  let n = 0, errs = 0;
  for (const f of readdirSync(specDir).filter(f => f.endsWith('.json'))) {
    const pack = f.replace(/\.json$/, '');
    if (packs.length && !packs.includes(pack)) continue;
    const specs: Record<string, Spec> = JSON.parse(readFileSync(join(specDir, f), 'utf8'));
    const file = join(contentDir, pack + '.ts');
    if (!existsSync(file)) { console.log(`skip ${pack}: no content file`); continue; }
    let src = readFileSync(file, 'utf8');
    for (const [id, spec] of Object.entries(specs)) {
      try { src = applyToSource(src, id, spec); n++; } catch (e: any) { errs++; console.log(`ERR ${id}: ${e.message}`); }
    }
    if (!dry) writeFileSync(file, src);
  }
  console.log(`${dry ? '[dry] ' : ''}${n} items rebuilt, ${errs} errors`);
}
