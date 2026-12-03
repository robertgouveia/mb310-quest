// Pure registry over content packs (usable from the app and from Node scripts).
import type { CodexEntry, ContentPack, Item, MissionBriefing } from '../types';
import { objectives } from './syllabus';
import { missionPlans } from './acts';

export interface Registry {
  items: Item[];
  itemById: Map<string, Item>;
  itemsByObjective: Map<string, Item[]>;
  briefingByMission: Map<string, MissionBriefing>;
  codex: CodexEntry[];
  packs: ContentPack[];
}

export function buildRegistry(packs: ContentPack[]): Registry {
  const items = packs.flatMap(p => p.items);
  const itemsByObjective = new Map<string, Item[]>(objectives.map(o => [o.id, []]));
  for (const it of items) itemsByObjective.get(it.objectiveId)?.push(it);
  return {
    items,
    itemById: new Map(items.map(i => [i.id, i])),
    itemsByObjective,
    briefingByMission: new Map(packs.flatMap(p => p.briefings).map(b => [b.missionId, b])),
    codex: packs.flatMap(p => p.codex).sort((a, b) => a.term.localeCompare(b.term)),
    packs,
  };
}

export interface CoverageRow {
  objectiveId: string;
  title: string;
  missionId: string | undefined;
  items: number;
  tiers: [number, number, number];
  kinds: Record<string, number>;
  hasBriefing: boolean;
}

/** One row per study-guide objective, so gaps are visible. */
export function coverage(reg: Registry): CoverageRow[] {
  return objectives.map(o => {
    const its = reg.itemsByObjective.get(o.id) ?? [];
    const mission = missionPlans.find(m => m.objectiveIds.includes(o.id));
    const kinds: Record<string, number> = {};
    const tiers: [number, number, number] = [0, 0, 0];
    for (const i of its) { kinds[i.kind] = (kinds[i.kind] ?? 0) + 1; tiers[i.tier - 1]++; }
    return {
      objectiveId: o.id, title: o.title, missionId: mission?.id, items: its.length, tiers, kinds,
      hasBriefing: !!(mission && reg.briefingByMission.has(mission.id)),
    };
  });
}

/** Problems that would let content be skipped or break the game. */
export function validate(reg: Registry): string[] {
  const errs: string[] = [];
  const objIds = new Set(objectives.map(o => o.id));
  const seen = new Set<string>();
  for (const o of objectives) {
    const n = missionPlans.filter(m => m.objectiveIds.includes(o.id)).length;
    if (n !== 1) errs.push(`Objective ${o.id} is in ${n} missions (must be exactly 1)`);
  }
  for (const it of reg.items) {
    if (seen.has(it.id)) errs.push(`Duplicate item id ${it.id}`);
    seen.add(it.id);
    if (!objIds.has(it.objectiveId)) errs.push(`${it.id}: unknown objective ${it.objectiveId}`);
    if (!it.source?.startsWith('https://learn.microsoft.com')) errs.push(`${it.id}: source is not a Microsoft Learn URL`);
    if (it.kind === 'mcq' && (it.answer.length === 0 || it.answer.some(a => a < 0 || a >= it.options.length)))
      errs.push(`${it.id}: mcq answer out of range`);
    if (it.kind === 'bucket' && it.cards.some(c => !it.buckets.includes(c.bucket)))
      errs.push(`${it.id}: card in unknown bucket`);
    if (it.kind === 'form') {
      const ids = new Set([...it.form.tabs.flatMap(t => t.fields.map(f => f.id)), ...(it.form.actions ?? []).map(a => `action:${a}`)]);
      for (const a of it.answer) if (!ids.has(a)) errs.push(`${it.id}: form answer "${a}" not on the form`);
    }
  }
  return errs;
}
