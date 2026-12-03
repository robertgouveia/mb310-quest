// Persistent progress (browser localStorage via zustand/persist).
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Item } from './types';
import { applyResult, emptyMastery, todayISO, addDays, type ObjMastery, type ItemStat } from './engine/mastery';
import { missionOrder, missionPlanById, acts } from './data/acts';

export interface MissionRecord { attempts: number; bestScore: number; passed: boolean; failedBefore: boolean }

export interface Badge { id: string; title: string; icon: string; desc: string; date: string }

export const BADGES: Record<string, Omit<Badge, 'id' | 'date'>> = {
  first_mission: { title: 'First Day on the Job', icon: '🎫', desc: 'Passed your first mission' },
  perfect: { title: 'Clean Audit', icon: '💯', desc: 'Scored 100% on a mission' },
  comeback: { title: 'Comeback Kid', icon: '🔄', desc: 'Passed a mission you had failed before' },
  remediation: { title: 'Root Cause Fixer', icon: '🩹', desc: 'Finished a remediation side-quest' },
  review5: { title: 'Spaced Out', icon: '🧠', desc: 'Completed 5 daily reviews' },
  streak3: { title: 'Three-Day Streak', icon: '🔥', desc: 'Studied 3 days in a row' },
  streak7: { title: 'Week of Focus', icon: '⚡', desc: 'Studied 7 days in a row' },
  exam_pass: { title: 'The Board Approves', icon: '🏆', desc: 'Scored 700+ on the mock exam' },
  ...Object.fromEntries(acts.map(a => [`act_${a.id}`, { title: `${a.department} restored`, icon: a.icon, desc: `Passed every mission in Act ${a.number}` }])),
};

interface State {
  name: string;
  examDate: string;            // ISO
  onboarded: boolean;
  xp: number;
  mastery: Record<string, ObjMastery>;
  itemStats: Record<string, ItemStat>;
  missions: Record<string, MissionRecord>;
  badges: Badge[];
  studyDays: string[];         // ISO dates with any activity
  reviewsDone: number;
  briefingsRead: string[];     // mission ids (unlocks codex entries)
  examHistory: { date: string; score: number; byDomain: Record<string, [number, number]> }[];
  sound: boolean;
  dark: boolean;
  focusMinutes: number;
  lastBadge?: Badge;

  onboard: (name: string, examDate: string) => void;
  recordAnswer: (item: Item, correct: boolean) => number; // returns XP gained
  completeMission: (missionId: string, score: number) => { passed: boolean; xp: number };
  markBriefing: (missionId: string) => void;
  completeReview: () => void;
  completeRemediation: () => void;
  recordExam: (score: number, byDomain: Record<string, [number, number]>) => void;
  setSettings: (s: Partial<Pick<State, 'sound' | 'dark' | 'examDate' | 'name' | 'focusMinutes'>>) => void;
  clearLastBadge: () => void;
  reset: () => void;
}

const initial = {
  name: '', examDate: addDays(todayISO(), 30), onboarded: false, xp: 0,
  mastery: {}, itemStats: {}, missions: {}, badges: [], studyDays: [], reviewsDone: 0,
  briefingsRead: [], examHistory: [], sound: true, dark: false, focusMinutes: 12,
};

export function streak(days: string[], today = todayISO()) {
  const set = new Set(days);
  let n = 0, d = set.has(today) ? today : addDays(today, -1);
  while (set.has(d)) { n++; d = addDays(d, -1); }
  return n;
}

export const useStore = create<State>()(persist((set, get) => {
  const award = (id: string) => {
    if (get().badges.some(b => b.id === id) || !BADGES[id]) return;
    const b: Badge = { id, ...BADGES[id], date: todayISO() };
    set(s => ({ badges: [...s.badges, b], lastBadge: b, xp: s.xp + 100 }));
  };
  const touchDay = () => {
    const t = todayISO();
    if (!get().studyDays.includes(t)) set(s => ({ studyDays: [...s.studyDays, t] }));
    const st = streak(get().studyDays);
    if (st >= 3) award('streak3');
    if (st >= 7) award('streak7');
  };

  return {
    ...initial,
    onboard: (name, examDate) => set({ name, examDate, onboarded: true }),

    recordAnswer: (item, correct) => {
      touchDay();
      const gain = correct ? 10 * item.tier : 2; // small XP for trying
      set(s => {
        const st = s.itemStats[item.id] ?? { seen: 0, correct: 0, last: '' };
        return {
          xp: s.xp + gain,
          mastery: { ...s.mastery, [item.objectiveId]: applyResult(s.mastery[item.objectiveId] ?? emptyMastery(), correct) },
          itemStats: { ...s.itemStats, [item.id]: { seen: st.seen + 1, correct: st.correct + (correct ? 1 : 0), last: todayISO() } },
        };
      });
      return gain;
    },

    completeMission: (missionId, score) => {
      const prev = get().missions[missionId] ?? { attempts: 0, bestScore: 0, passed: false, failedBefore: false };
      const passed = score >= 0.8;
      const firstPass = passed && !prev.passed;
      const xp = firstPass ? 50 + Math.round(score * 50) : passed ? 10 : 0;
      set(s => ({
        xp: s.xp + xp,
        missions: { ...s.missions, [missionId]: {
          attempts: prev.attempts + 1, bestScore: Math.max(prev.bestScore, score),
          passed: prev.passed || passed, failedBefore: prev.failedBefore || !passed,
        } },
      }));
      if (passed) {
        award('first_mission');
        if (score === 1) award('perfect');
        if (prev.failedBefore && firstPass) award('comeback');
        const actId = missionPlanById.get(missionId)!.actId;
        const act = acts.find(a => a.id === actId)!;
        if (act.missionIds.every(m => get().missions[m]?.passed)) award(`act_${actId}`);
      }
      return { passed, xp };
    },

    markBriefing: id => { if (!get().briefingsRead.includes(id)) set(s => ({ briefingsRead: [...s.briefingsRead, id] })); },
    completeReview: () => { set(s => ({ reviewsDone: s.reviewsDone + 1, xp: s.xp + 30 })); if (get().reviewsDone >= 5) award('review5'); },
    completeRemediation: () => { set(s => ({ xp: s.xp + 20 })); award('remediation'); },
    recordExam: (score, byDomain) => {
      set(s => ({ examHistory: [...s.examHistory, { date: todayISO(), score, byDomain }], xp: s.xp + Math.round(score / 10) }));
      if (score >= 700) award('exam_pass');
    },
    setSettings: s => set(s),
    clearLastBadge: () => set({ lastBadge: undefined }),
    reset: () => set({ ...initial, mastery: {}, itemStats: {}, missions: {}, badges: [], studyDays: [], briefingsRead: [], examHistory: [] }),
  };
}, { name: 'mb310-quest-progress', version: 1 }));

/** A mission unlocks when the previous mission in story order has been passed. */
export function isUnlocked(missionId: string, missions: Record<string, MissionRecord>) {
  const i = missionOrder.indexOf(missionId);
  return i <= 0 || !!missions[missionOrder[i - 1]]?.passed;
}
