// Reads real D365 F&O form designs from the local metadata (PackagesLocalDirectory) and resolves labels.
// Used to rebuild the "D365 screen" questions so every tab, field and button matches the real form.
//
//   npx tsx scripts/fo-meta.ts outline <FormName>        -> indented outline of the form design
//   npx tsx scripts/fo-meta.ts find "<menu item label>"  -> forms whose menu items carry that label
//
// Set FO_PACKAGES to override the packages folder.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';

export const PACKAGES = process.env.FO_PACKAGES
  ?? 'C:/Users/RobGouveia/AppData/Local/Microsoft/Dynamics365/10.0.2645.169/PackagesLocalDirectory';

// ---------------------------------------------------------------- minimal XML
export interface XNode { tag: string; type?: string; children: XNode[]; text: string }
export function parseXml(src: string): XNode {
  const root: XNode = { tag: '#root', children: [], text: '' };
  const stack = [root];
  const re = /<!\[CDATA\[([\s\S]*?)\]\]>|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<(\/?)([\w:.-]+)([^>]*?)(\/?)>|([^<]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    const top = stack[stack.length - 1];
    if (m[1] !== undefined) { top.text += m[1]; continue; }
    if (m[3]) {
      if (m[2] === '/') { stack.pop(); continue; }
      const t = /i:type="([^"]+)"/.exec(m[4]);
      const n: XNode = { tag: m[3], type: t?.[1], children: [], text: '' };
      top.children.push(n);
      if (!m[5]) stack.push(n);
      continue;
    }
    if (m[6] && m[6].trim()) top.text += m[6].trim();
  }
  return root;
}
const kid = (n: XNode | undefined, tag: string) => n?.children.find(c => c.tag === tag);
const val = (n: XNode | undefined, tag: string) => kid(n, tag)?.text.trim() || undefined;
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");

// ---------------------------------------------------------------- object index
const KINDS = ['AxForm', 'AxTable', 'AxEdt', 'AxEnum', 'AxMenuItemDisplay', 'AxMenuItemAction', 'AxMenuItemOutput', 'AxView', 'AxTableExtension', 'AxFormExtension'];
let index: Map<string, Map<string, string[]>> | undefined;
function getIndex() {
  if (index) return index;
  index = new Map(KINDS.map(k => [k, new Map<string, string[]>()]));
  for (const pkg of readdirSync(PACKAGES)) {
    const pdir = join(PACKAGES, pkg);
    if (!statSync(pdir).isDirectory()) continue;
    for (const model of safeDir(pdir)) {
      for (const k of KINDS) {
        const d = join(pdir, model, k);
        if (!existsSync(d)) continue;
        for (const f of safeDir(d)) if (f.endsWith('.xml')) {
          const name = f.slice(0, -4).toLowerCase();
          const m = index.get(k)!;
          m.set(name, [...(m.get(name) ?? []), join(d, f)]);
        }
      }
    }
  }
  return index;
}
function safeDir(d: string) { try { return readdirSync(d); } catch { return []; } }
const cache = new Map<string, XNode | undefined>();
export function load(kind: string, name: string): XNode | undefined {
  const key = kind + ':' + name.toLowerCase();
  if (cache.has(key)) return cache.get(key);
  const p = getIndex().get(kind)?.get(name.toLowerCase())?.[0];
  const n = p ? parseXml(readFileSync(p, 'utf8')).children.find(c => c.tag !== '#text') : undefined;
  cache.set(key, n);
  return n;
}

// ---------------------------------------------------------------- labels
let labels: Map<string, string> | undefined;
function getLabels() {
  if (labels) return labels;
  labels = new Map();
  for (const pkg of readdirSync(PACKAGES)) for (const model of safeDir(join(PACKAGES, pkg))) {
    const d = join(PACKAGES, pkg, model, 'AxLabelFile', 'LabelResources', 'en-US');
    if (!existsSync(d)) continue;
    for (const f of safeDir(d)) {
      if (!f.endsWith('.label.txt')) continue;
      const file = basename(f).replace(/\.en-US\.label\.txt$/i, '');
      for (const line of readFileSync(join(d, f), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)) {
        const eq = line.indexOf('=');
        if (eq < 1 || line.startsWith(' ')) continue;
        const k = line.slice(0, eq), v = line.slice(eq + 1);
        if (k.startsWith('@')) labels.set(k.toUpperCase(), v);          // legacy: @SYS123=Text
        else labels.set(`@${file}:${k}`.toUpperCase(), v);              // modern: Key=Text in File
      }
    }
  }
  return labels;
}
export function label(ref: string | undefined): string | undefined {
  if (!ref) return undefined;
  const r = decode(ref.trim());
  if (!r.startsWith('@')) return r;
  return getLabels().get(r.toUpperCase()) ?? r;
}

// ---------------------------------------------------------------- label resolution chains
function edtLabel(edt: string | undefined, depth = 0): string | undefined {
  if (!edt || depth > 12) return undefined;
  const n = load('AxEdt', edt);
  return label(val(n, 'Label')) ?? edtLabel(val(n, 'Extends'), depth + 1);
}
function enumLabel(e: string | undefined) { return e ? label(val(load('AxEnum', e), 'Label')) : undefined; }
function tableField(table: string, field: string): XNode | undefined {
  const t = load('AxTable', table) ?? load('AxView', table);
  const f = kid(t, 'Fields')?.children.find(c => val(c, 'Name')?.toLowerCase() === field.toLowerCase());
  if (f) return f;
  // table extensions: <Table>.<Model>Extension
  for (const [name] of getIndex().get('AxTableExtension')!) if (name.startsWith(table.toLowerCase() + '.')) {
    const x = load('AxTableExtension', name);
    const ef = kid(x, 'Fields')?.children.find(c => val(c, 'Name')?.toLowerCase() === field.toLowerCase());
    if (ef) return ef;
  }
  return undefined;
}
export function fieldLabel(table: string, field: string): string | undefined {
  const f = tableField(table, field);
  if (!f) return undefined;
  return label(val(f, 'Label')) ?? edtLabel(val(f, 'ExtendedDataType')) ?? enumLabel(val(f, 'EnumType'));
}
function fieldGroupLabel(table: string, group: string): string | undefined {
  const t = load('AxTable', table);
  const g = kid(t, 'FieldGroups')?.children.find(c => val(c, 'Name')?.toLowerCase() === group.toLowerCase());
  return label(val(g, 'Label'));
}
/** display/edit method on a table: label of its return EDT (or enum). */
function methodLabel(table: string, method: string): string | undefined {
  const t = load('AxTable', table) ?? load('AxView', table);
  const m = kid(t, 'Methods')?.children.find(c => val(c, 'Name')?.toLowerCase() === method.toLowerCase());
  const src = kid(m, 'Source')?.text ?? '';
  const sig = new RegExp(`(?:display|edit)\\s+(?:[\\w]+\\s+)*?(\\w+)\\s+${method}\\s*\\(`, 'i').exec(src);
  const ret = sig?.[1];
  return ret ? edtLabel(ret) ?? enumLabel(ret) : undefined;
}
function menuItemLabel(name: string | undefined, type?: string): string | undefined {
  if (!name) return undefined;
  const order = type === 'Action' ? ['AxMenuItemAction', 'AxMenuItemDisplay', 'AxMenuItemOutput']
    : type === 'Output' ? ['AxMenuItemOutput', 'AxMenuItemDisplay', 'AxMenuItemAction'] : ['AxMenuItemDisplay', 'AxMenuItemAction', 'AxMenuItemOutput'];
  for (const k of order) { const n = load(k, name); if (n) return label(val(n, 'Label')); }
  return undefined;
}

// ---------------------------------------------------------------- form outline
export interface Ctl { name: string; type: string; label?: string; field?: string; hidden?: boolean; children: Ctl[] }
const COMMAND: Record<string, string> = { New: 'New', DeleteRecord: 'Delete', Edit: 'Edit', SaveRecord: 'Save' };

export function formDesign(formName: string): { caption?: string; tree: Ctl[] } | undefined {
  const form = load('AxForm', formName);
  if (!form) return undefined;
  const dsTable = new Map<string, string>();
  for (const ds of kid(form, 'DataSources')?.children ?? []) {
    const n = val(ds, 'Name'), t = val(ds, 'Table');
    if (n && t) dsTable.set(n, t);
  }
  const design = kid(form, 'Design');
  const designDs = val(design, 'DataSource');
  // display/edit methods declared on the form's data sources (form/table methods are tried after).
  const dsMethodLabel = (ds: string, method: string) => {
    const code = kid(form, 'SourceCode');
    const dsNode = (kid(code, 'DataSources')?.children ?? []).find(d => val(d, 'Name') === ds);
    const sources = [...(kid(dsNode, 'Methods')?.children ?? []), ...(kid(code, 'Methods')?.children ?? [])];
    const m = sources.find(c => val(c, 'Name')?.toLowerCase() === method.toLowerCase());
    const sig = new RegExp(`(?:display|edit)\\s+(\\w+)\\s+${method}\\s*\\(`, 'i').exec(kid(m, 'Source')?.text ?? '');
    return sig ? edtLabel(sig[1]) ?? enumLabel(sig[1]) : undefined;
  };
  const walk = (n: XNode, inheritedDs?: string): Ctl => {
    const type = val(n, 'Type') ?? n.type?.replace(/^AxForm|Control$/g, '') ?? '?';
    const ds = val(n, 'DataSource') ?? inheritedDs;
    const df = val(n, 'DataField') ?? val(n, 'ReferenceField') ?? val(n, 'DataFieldName'), dm = val(n, 'DataMethod'), dg = val(n, 'DataGroup');
    const table = ds ? dsTable.get(ds) : undefined;
    let lbl = label(val(n, 'Label')) ?? label(val(n, 'Caption')) ?? label(val(n, 'Text'));
    if (!lbl && df && table) lbl = fieldLabel(table, df);
    // Controls bound through a form-part/datasource we can't resolve still often name the table field: Table_Field.
    if (!lbl && df && !table && ds) lbl = fieldLabel(ds, df);
    if (!lbl && dg && table) lbl = fieldGroupLabel(table, dg);
    if (!lbl && dm) lbl = dsMethodLabel(ds ?? '', dm) ?? (table ? methodLabel(table, dm) : undefined);
    if (!lbl && val(n, 'MenuItemName')) lbl = menuItemLabel(val(n, 'MenuItemName'), val(n, 'MenuItemType'));
    if (!lbl && val(n, 'Command')) lbl = COMMAND[val(n, 'Command')!] ?? val(n, 'Command');
    if (!lbl && val(n, 'ExtendedDataType')) lbl = edtLabel(val(n, 'ExtendedDataType'));
    if (!lbl && val(n, 'EnumType')) lbl = enumLabel(val(n, 'EnumType'));
    const kids = kid(n, 'Controls')?.children.filter(c => c.tag === 'AxFormControl') ?? [];
    return {
      name: val(n, 'Name') ?? '?', type, label: lbl,
      field: df ? `${ds}.${df}` : dm ? `${ds}.${dm}()` : dg ? `${ds}[${dg}]` : undefined,
      hidden: val(n, 'Visible') === 'No' || undefined,
      children: kids.map(c => walk(c, ds)),
    };
  };
  const top = kid(design, 'Controls')?.children.filter(c => c.tag === 'AxFormControl') ?? [];
  const tree = top.map(c => walk(c, designDs));
  // Graft controls added by form extensions (<Form>.<Model>Extension) under their parent control.
  const byName = (list: Ctl[], name: string): Ctl | undefined => {
    for (const c of list) { if (c.name.toLowerCase() === name.toLowerCase()) return c; const k = byName(c.children, name); if (k) return k; }
    return undefined;
  };
  for (const [xname] of getIndex().get('AxFormExtension')!) {
    if (!xname.startsWith(formName.toLowerCase() + '.')) continue;
    const x = load('AxFormExtension', xname);
    for (const ds of kid(x, 'DataSources')?.children ?? []) {
      const n = val(ds, 'Name'), t = val(ds, 'Table');
      if (n && t) dsTable.set(n, t);
    }
    for (const ec of kid(x, 'Controls')?.children ?? []) {
      const fc = kid(ec, 'FormControl'); const parentName = val(ec, 'Parent');
      if (!fc || !parentName) continue;
      const parent = byName(tree, parentName);
      if (!parent) continue;
      const ctl = walk(fc, val(fc, 'DataSource') ?? designDs);
      const prev = val(ec, 'PreviousSibling');
      const i = prev ? parent.children.findIndex(c => c.name.toLowerCase() === prev.toLowerCase()) : -1;
      if (i >= 0) parent.children.splice(i + 1, 0, ctl); else parent.children.push(ctl);
    }
  }
  return { caption: label(val(design, 'Caption')), tree };
}

export function outline(formName: string): string {
  const d = formDesign(formName);
  if (!d) return `Form ${formName} not found`;
  const lines = [`FORM ${formName}  caption="${d.caption ?? ''}"`];
  const skip = new Set(['QuickFilter']);
  const rec = (c: Ctl, depth: number) => {
    if (skip.has(c.name)) return;
    const tag = c.type === 'Group' || c.type === 'ButtonGroup' || c.type === 'Grid' ? c.type : c.type;
    lines.push(`${'  '.repeat(depth)}${tag} ${c.name}${c.label ? ` "${c.label}"` : ''}${c.field ? `  <${c.field}>` : ''}${c.hidden ? '  [hidden]' : ''}`);
    c.children.forEach(k => rec(k, depth + 1));
  };
  d.tree.forEach(c => rec(c, 1));
  return lines.join('\n');
}

/** Forms opened by display menu items whose label matches the text. */
export function findForms(text: string) {
  const want = text.trim().toLowerCase();
  const out: { menuItem: string; form: string; label: string }[] = [];
  for (const [name] of getIndex().get('AxMenuItemDisplay')!) {
    const n = load('AxMenuItemDisplay', name)!;
    const l = label(val(n, 'Label'));
    if (l && l.toLowerCase() === want && val(n, 'ObjectType') !== 'Class') out.push({ menuItem: val(n, 'Name')!, form: val(n, 'Object') ?? val(n, 'Name')!, label: l });
  }
  return out;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('fo-meta.ts')) {
  const [cmd, arg] = process.argv.slice(2);
  if (cmd === 'outline') console.log(outline(arg));
  else if (cmd === 'find') console.log(JSON.stringify(findForms(arg), null, 1));
}

// ---------------------------------------------------------------- class-built dialogs
// RunBase dialogs (dialog.addGroup / addField / addFieldValue in dialog()) and SysOperation data contracts
// ([DataMemberAttribute] parm methods with SysOperationLabelAttribute / SysOperationGroupMember(?:Attribute)?).
const classCache = new Map<string, string | undefined>();
export function classSource(name: string): string | undefined {
  if (classCache.has(name)) return classCache.get(name);
  let src: string | undefined;
  for (const pkg of readdirSync(PACKAGES)) {
    for (const model of safeDir(join(PACKAGES, pkg))) {
      const f = join(PACKAGES, pkg, model, 'AxClass', name + '.xml');
      if (existsSync(f)) { src = readFileSync(f, 'utf8'); break; }
    }
    if (src) break;
  }
  classCache.set(name, src);
  return src;
}
const typeLabel = (t: string) => edtLabel(t) ?? enumLabel(t);
const strArg = (s: string | undefined) => { const m = s && /["']([^"']*)["']/.exec(s); return m ? m[1] : undefined; };

/** RunBase dialog(): groups and fields in source order, following "extends" to the parent class's dialog(). */
export function runBaseDialog(className: string, depth = 0): Ctl[] {
  const src = classSource(className);
  if (!src || depth > 4) return [];
  const parent = /class\s+\w+\s+extends\s+(\w+)/i.exec(src)?.[1];
  const out: Ctl[] = parent && /super\(\)/.test(src) ? runBaseDialog(parent, depth + 1) : [];
  let group: Ctl | undefined;
  const re = /(\w+)\s*=\s*\w+\.add(Field|FieldValue)\s*\(\s*(extendedTypeStr|enumStr|identifierStr|typeStr)\s*\(\s*(\w+)\s*\)([^;]*);|\.addGroup\s*\(([^)]*)\)|\.add(Field|FieldValue)\s*\(\s*(extendedTypeStr|enumStr)\s*\(\s*(\w+)\s*\)([^;]*);/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    if (m[6] !== undefined) {
      const l = label(strArg(m[6]));
      group = { name: `Group${out.length}`, type: 'Group', label: l || undefined, children: [] };
      out.push(group);
      continue;
    }
    const varName = m[1] ?? `field${out.length}`;
    const type = m[4] ?? m[9];
    const rest = m[5] ?? m[10] ?? '';
    // addField(type, label, help) vs addFieldValue(type, value, label, help): pick the label argument by position.
    const isValue = (m[2] ?? m[7] ?? '').toLowerCase() === 'fieldvalue';
    const parts = rest.replace(/\)\s*$/, '').split(',').map(s => s.trim());
    const labelArg = parts[isValue ? 2 : 1];
    const literal = labelArg && /^["'](.*)["']$/.exec(labelArg)?.[1];
    const lbl = (literal ? label(literal) : undefined) || typeLabel(type);
    const ctlType = dialogCtlType(type);
    const ctl: Ctl = { name: varName, type: ctlType, label: lbl, children: [] };
    // The same dialog field can be defined in alternative branches (if/else): keep the last definition only.
    for (const g of out) g.children = g.children.filter(c => c.name !== varName);
    (group ?? (out.push(group = { name: 'Group0', type: 'Group', children: [] }), group)).children.push(ctl);
  }
  return out;
}

/** SysOperation data contract: parm methods with DataMemberAttribute, grouped by SysOperationGroupMember(?:Attribute)?. */
export function contractDialog(contractName: string): Ctl[] {
  const src = classSource(contractName);
  if (!src) return [];
  const groups = new Map<string, Ctl>();
  for (const g of src.matchAll(/SysOperationGroup(?:Attribute)?\s*\(\s*['"](\w+)['"]\s*,\s*([^,)]+)(?:,\s*['"](\d+)['"])?/g))
    groups.set(g[1], { name: g[1], type: 'Group', label: label(strArg(g[2]) ?? g[2]), children: [] });
  const fields: { order: number; group?: string; ctl: Ctl }[] = [];
  // Attributes may be written in short form ([DataMember], SysOperationLabel(...)) and split over several [...] blocks.
  for (const mm of src.matchAll(/((?:\[[^\]]*\]\s*)+)(?:public|internal|protected)\s+(\w+)\s+(parm\w+)\s*\(/g)) {
    const attrs = mm[1], type = mm[2], method = mm[3];
    if (!/\bDataMember(Attribute)?\b/.test(attrs)) continue;
    if (/SysOperationControlVisibility(?:Attribute)?\s*\(\s*false/i.test(attrs)) continue;
    const lbl = label(strArg(/SysOperationLabel(?:Attribute)?\s*\(([^)]*\)?)\)/.exec(attrs)?.[1])) ?? typeLabel(type) ?? method.replace(/^parm/, '');
    const order = Number(/SysOperationDisplayOrder(?:Attribute)?\s*\(\s*['"](\d+)/.exec(attrs)?.[1] ?? 999);
    const group = /SysOperationGroupMember(?:Attribute)?\s*\(\s*['"](\w+)/.exec(attrs)?.[1];
    const ctlType = dialogCtlType(type);
    fields.push({ order, group, ctl: { name: method, type: ctlType, label: lbl, children: [] } });
  }
  fields.sort((a, b) => a.order - b.order);
  const loose: Ctl = { name: 'Parameters', type: 'Group', children: [] };
  for (const f of fields) (f.group && groups.get(f.group) ? groups.get(f.group)! : loose).children.push(f.ctl);
  return [...(loose.children.length ? [loose] : []), ...groups.values()].filter(g => g.children.length);
}

/** Control type for a dialog field from its EDT/enum: NoYes-based types are check boxes, enums are combo boxes. */
function dialogCtlType(type: string): string {
  if (/^(boolean|NoYes|NoYesId)$/i.test(type)) return 'CheckBox';
  let t: string | undefined = type;
  for (let i = 0; t && i < 12; i++) {
    const e = load('AxEdt', t);
    if (!e) break;
    const en = val(e, 'EnumType');
    if (en && /^NoYes$/i.test(en)) return 'CheckBox';
    if (en) return 'ComboBox';
    if (/^(NoYes|NoYesId)$/i.test(val(e, 'Extends') ?? '')) return 'CheckBox';
    if (e.type?.includes('Date') || /AxEdtDate/.test(e.type ?? '')) return 'Date';
    t = val(e, 'Extends');
  }
  if (load('AxEnum', type)) return /^NoYes$/i.test(type) ? 'CheckBox' : 'ComboBox';
  return /Date/i.test(type) ? 'Date' : /Real|Amount|Percent/i.test(type) ? 'Real' : 'String';
}
