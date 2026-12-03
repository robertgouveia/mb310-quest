// Adaptive engine: Leitner-box mastery per objective, tiered difficulty, remediation, spaced review.
import type { Item, Tier } from '../types';
import { objectives, domains, domainOf } from '../data/syllabus';

export interface ObjMastery {
  box: number;        // 0 (new/struggling) .. 5 (mastered)
  seen: number;
  correct: number;
  due: string;        // ISO date when it should come back for review
  lastWrong?: string; // ISO date of last miss
}
export interface ItemStat { seen: number; correct: number; last: string }

export const MAX_BOX = 5;
export const MASTERED_BOX = 3;
export const PASS_MARK = 0.8;
const INTERVAL_DAYS = [0, 1, 2, 4, 7, 14];

export const todayISO = (d = new Date()) => d.toISOString().slice(0, 10);
export const addDays = (iso: string, n: number) => {
  const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return todayISO(d);
};
export const daysBetween = (a: string, b: string) =>
  Math.round((new Date(b + 'T00:00:00Z').getTime() - new Date(a + 'T00:00:00Z').getTime()) / 86400000);

export const emptyMastery = (): ObjMastery => ({ box: 0, seen: 0, correct: 0, due: todayISO() });

/** Spaced repetition: right → up a box (longer gap); wrong → drop two boxes, due today. */
export function applyResult(m: ObjMastery, correct: boolean, today = todayISO()): ObjMastery {
  if (correct) {
    const box = Math.min(MAX_BOX, m.box + 1);
    return { ...m, box, seen: m.seen + 1, correct: m.correct + 1, due: addDays(today, INTERVAL_DAYS[box]) };
  }
  return { ...m, box: Math.max(0, m.box - 2), seen: m.seen + 1, due: today, lastWrong: today };
}

/** Difficulty scaling: weak objectives get recall items, strong ones get scenarios. */
export const tierFor = (box: number): Tier => (box <= 1 ? 1 : box <= 3 ? 2 : 3);

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
export { shuffle };

/** D365 screen (form) items are preferred: worth about one tier step plus familiarity, so they come first where they exist. */
const FORM_BONUS = 2.5;

/** Rank items for an objective: D365 screens first, then preferred tier, unseen/often-missed first, random tie-break. */
function rankItems(pool: Item[], target: Tier, stats: Record<string, ItemStat>, exclude: Set<string>) {
  return shuffle(pool.filter(i => !exclude.has(i.id)))
    .map(i => {
      const s = stats[i.id];
      const tierGap = Math.abs(i.tier - target);
      const familiarity = s ? s.correct / Math.max(1, s.seen) + (s.seen > 0 ? 0.5 : 0) : 0;
      return { i, score: tierGap * 2 + familiarity - (i.kind === 'form' ? FORM_BONUS : 0) };
    })
    .sort((a, b) => a.score - b.score)
    .map(x => x.i);
}

export interface PickContext {
  itemsByObjective: Map<string, Item[]>;
  mastery: Record<string, ObjMastery>;
  itemStats: Record<string, ItemStat>;
}

/**
 * Build a mission run: items for each of the mission's objectives (covering every objective),
 * tiers scaled to mastery, plus up to 2 "echo" review items from weak objectives elsewhere.
 * Items are mixed so tier 1 builds up to tier 3.
 */
export function pickMissionItems(objectiveIds: string[], ctx: PickContext, reviewPool: string[] = []) {
  const per = Math.max(3, Math.min(5, Math.ceil(9 / objectiveIds.length)));
  const picked: Item[] = [];
  const used = new Set<string>();
  for (const oid of objectiveIds) {
    const m = ctx.mastery[oid] ?? emptyMastery();
    const base = tierFor(m.box);
    const ranked = rankItems(ctx.itemsByObjective.get(oid) ?? [], base, ctx.itemStats, used);
    // ensure a ramp: at least one item a tier above the base where possible
    const harder = ranked.find(i => i.tier > base);
    const chosen = ranked.slice(0, per);
    if (harder && !chosen.includes(harder) && chosen.length) chosen[chosen.length - 1] = harder;
    chosen.forEach(i => used.add(i.id));
    picked.push(...chosen);
  }
  picked.sort((a, b) => a.tier - b.tier);
  const echoes = pickReview(reviewPool.filter(o => !objectiveIds.includes(o)), ctx, 2, used);
  return { core: picked, echoes };
}

/** Items for objectives that are due (spaced repetition) or weak, weakest first. */
export function pickReview(objectiveIds: string[], ctx: PickContext, max: number, exclude = new Set<string>(), today = todayISO()) {
  const due = objectiveIds
    .map(o => ({ o, m: ctx.mastery[o] }))
    .filter(x => x.m && x.m.seen > 0 && (x.m.due <= today || x.m.box < MASTERED_BOX))
    .sort((a, b) => a.m.box - b.m.box || a.m.due.localeCompare(b.m.due));
  const out: Item[] = [];
  for (const { o, m } of due) {
    if (out.length >= max) break;
    const it = rankItems(ctx.itemsByObjective.get(o) ?? [], tierFor(m.box), ctx.itemStats, exclude)[0];
    if (it) { out.push(it); exclude.add(it.id); }
  }
  return out;
}

/** Remediation side-quest: 3 fresh items on one objective, gentlest first. */
export function pickRemediation(objectiveId: string, ctx: PickContext, justSeen: Set<string>) {
  const pool = ctx.itemsByObjective.get(objectiveId) ?? [];
  const fresh = rankItems(pool, 1, ctx.itemStats, justSeen);
  const fallback = rankItems(pool, 1, ctx.itemStats, new Set());
  return (fresh.length >= 3 ? fresh : [...fresh, ...fallback.filter(i => !fresh.includes(i))]).slice(0, 3).sort((a, b) => a.tier - b.tier);
}

/** Mock exam weighted by the official domain percentages (midpoints). */
export function pickExam(ctx: PickContext, total = 50) {
  const all = [...ctx.itemsByObjective.values()].flat();
  const out: Item[] = [];
  for (const d of domains) {
    const share = Math.round(total * ((d.weightMin + d.weightMax) / 2) / 100);
    const pool = shuffle(all.filter(i => i.objectiveId.startsWith(d.id + '.')));
    // spread across objectives: round-robin by objective
    const byObj = new Map<string, Item[]>();
    for (const i of pool) byObj.set(i.objectiveId, [...(byObj.get(i.objectiveId) ?? []), i]);
    const queues = shuffle([...byObj.values()]);
    let taken = 0;
    while (taken < share && queues.some(q => q.length)) {
      for (const q of queues) { const i = q.shift(); if (i && taken < share) { out.push(i); taken++; } }
    }
  }
  return shuffle(out);
}

/** Company health = mastery weighted by exam domain weight. */
export function companyHealth(mastery: Record<string, ObjMastery>) {
  let total = 0, got = 0;
  for (const d of domains) {
    const objs = objectives.filter(o => o.id.startsWith(d.id + '.'));
    const w = (d.weightMin + d.weightMax) / 2 / objs.length;
    for (const o of objs) { total += w; got += w * Math.min(1, (mastery[o.id]?.box ?? 0) / MAX_BOX); }
  }
  return Math.round((got / total) * 100);
}

export function domainMastery(mastery: Record<string, ObjMastery>) {
  return domains.map(d => {
    const objs = objectives.filter(o => domainOf(o.id).id === d.id);
    const avg = objs.reduce((s, o) => s + Math.min(1, (mastery[o.id]?.box ?? 0) / MAX_BOX), 0) / objs.length;
    return { domain: d, pct: Math.round(avg * 100), mastered: objs.filter(o => (mastery[o.id]?.box ?? 0) >= MASTERED_BOX).length, total: objs.length };
  });
}

export const RANKS = [
  { xp: 0, title: 'Junior Consultant' },
  { xp: 600, title: 'Consultant' },
  { xp: 1800, title: 'Senior Consultant' },
  { xp: 3600, title: 'Lead Consultant' },
  { xp: 6000, title: 'Solution Architect' },
];
export function rankFor(xp: number) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].xp) i++;
  const next = RANKS[i + 1];
  return { title: RANKS[i].title, level: i + 1, next, progress: next ? (xp - RANKS[i].xp) / (next.xp - RANKS[i].xp) : 1 };
}
