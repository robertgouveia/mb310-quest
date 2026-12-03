// ---------- Syllabus ----------
export interface Objective {
  id: string;          // e.g. "1.1.3"
  title: string;       // exact wording from the MB-310 study guide
  sectionId: string;   // e.g. "1.1"
}
export interface Section {
  id: string;          // e.g. "1.1"
  domainId: string;    // e.g. "1"
  title: string;
}
export interface Domain {
  id: string;          // "1".."5"
  title: string;
  weightMin: number;   // exam weight %
  weightMax: number;
}

// ---------- Story / structure ----------
export interface Act {
  id: string;          // "a1".."a11"
  number: number;
  department: string;  // story name, e.g. "Finance HQ"
  title: string;       // exam-facing title
  icon: string;        // emoji used on the HQ map
  story: string;       // act intro narrative
  missionIds: string[];
}

export interface Concept {
  heading: string;
  body: string;        // plain text; blank lines = paragraphs; lines starting "- " = bullets
}

/** Teaching content for a mission (the mission plan itself lives in data/acts.ts). */
export interface MissionBriefing {
  missionId: string;   // "a1m1"
  story: string;       // short narrative hook from Halcyon staff
  concepts: Concept[]; // teach-from-scratch briefing cards
  example?: Concept;   // a worked example
  learnLinks: { title: string; url: string }[];
}

// ---------- Items (puzzles) ----------
export type Tier = 1 | 2 | 3;

interface ItemBase {
  id: string;            // unique, e.g. "a1-001"
  objectiveId: string;
  tier: Tier;            // 1 = recall, 2 = apply, 3 = scenario / tricky
  prompt: string;
  explanation: string;   // shown after answering, right or wrong
  source: string;        // Microsoft Learn URL backing the answer
}

/** Exam-style multiple choice. answer = indexes of correct options (1+ = multi-select). */
export interface McqItem extends ItemBase {
  kind: 'mcq';
  options: string[];
  answer: number[];
}

/** Put steps in the correct order. steps are given in the CORRECT order; UI shuffles. */
export interface SequenceItem extends ItemBase {
  kind: 'sequence';
  steps: string[];
}

/** Match each left term to its right partner. pairs given correct; UI shuffles right side. */
export interface MatchItem extends ItemBase {
  kind: 'match';
  pairs: { left: string; right: string }[];
}

/** Sort cards into buckets (e.g. build an account structure, classify accounts). */
export interface BucketItem extends ItemBase {
  kind: 'bucket';
  buckets: string[];
  cards: { text: string; bucket: string }[];
}

/** Simulated D365 F&O form: click the field / button the prompt asks for. */
export interface FormField {
  id: string;
  label: string;
  type?: 'text' | 'toggle' | 'lookup' | 'number' | 'date' | 'button';
  value?: string;
  group?: string;      // caption of the field group inside the FastTab, as F&O shows it
}
export interface FormItem extends ItemBase {
  kind: 'form';
  form: {
    navPath: string;                 // e.g. "General ledger > Chart of accounts > Accounts > Main accounts"
    title: string;                   // form caption
    actions?: string[];              // action pane buttons (can be targets too: id = "action:<label>")
    tabs: { name: string; fields: FormField[] }[]; // FastTabs
  };
  answer: string[];                  // field ids (or "action:<label>") that are correct; any one is accepted unless multi=true
  multi?: boolean;                   // all answer ids must be selected
}

export type Item = McqItem | SequenceItem | MatchItem | BucketItem | FormItem;

export interface CodexEntry {
  term: string;
  definition: string;
  objectiveId: string;
  url: string;
}

export interface ContentPack {
  actId: string;
  briefings: MissionBriefing[];
  items: Item[];
  codex: CodexEntry[];
}
