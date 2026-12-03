# Content brief: MB-310 Quest content packs

You are writing study content for **MB-310 Quest**, an exam-prep game for *MB-310: Dynamics 365 Finance Functional Consultant*. It's a React/TS project in this folder. The learner is **mostly new to finance**, so every briefing teaches the accounting concept from scratch first, then the D365 setup. **Accuracy matters most.** Every fact must be backed by Microsoft Learn; do not answer from memory.

## Read first
- `src/types.ts`: exact types (`ContentPack`, `MissionBriefing`, `McqItem`, `SequenceItem`, `MatchItem`, `BucketItem`, `FormItem`, `CodexEntry`).
- `src/data/acts.ts`: your act's story and your missions (ids, titles, objective ids).
- `src/data/syllabus.ts`: the exact wording of each objective.
- `src/data/content/act1.ts`: **the finished Act 1 pack. Match its style, depth and quality.**

## Story world
Halcyon Manufacturing Ltd is a fictional manufacturer: UK HQ (GBP), with subsidiaries in the US (USD) and Germany (EUR). Legal entity code shown as "HAL". Use the act's character from `acts.ts` and invent others where needed. Do not use real company names other than Microsoft.

## Research
Load the Microsoft Learn tools with ToolSearch query `select:mcp__plugin_rob-ai_microsoft-learn__microsoft_docs_search,mcp__plugin_rob-ai_microsoft-learn__microsoft_docs_fetch`. Search, then **fetch** the key pages: the `learn.microsoft.com/en-us/dynamics365/finance/...` docs (and `.../supply-chain/cost-management/...` where relevant), plus the MB-310 Learn training modules. Use real menu paths and real field, parameter and FastTab names from those pages.

## Deliverable: one file per assignment
`src/data/content/<file>.ts`:
```ts
import type { ContentPack } from '../../types';
const pack: ContentPack = { actId: 'aN', briefings: [...], items: [...], codex: [...] };
export default pack;
```
Do NOT edit any other file.

### briefings: one per mission you are assigned
- `missionId`: the id from `acts.ts`.
- `story`: 2–4 sentences from a Halcyon character, presenting the business problem.
- `concepts`: 4–6 cards, each under ~130 words. Accounting basics first where needed, then the D365 setup: key fields, menu paths and the **exam gotchas**. Body is plain text: a blank line starts a new paragraph, lines starting `- ` are bullets, and `**bold**` is allowed.
- `example`: one worked Halcyon example, with numbers where it helps (e.g. a revaluation, a depreciation calculation, a settlement).
- `learnLinks`: the Learn pages you used.

### items: at least 6 per objective
- **Tiers:** spread over 1 (recall), 2 (apply) and 3 (scenario). Tier 3 is exam-style, with a realistic client requirement and plausible distractors.
- **Kind mix across your file:** roughly 35% `mcq` (some multi-answer, with "(Choose two.)" in the prompt), 20% `sequence` (4–6 steps in the correct order), 15% `match` (4–6 pairs), 10% `bucket` (2–4 buckets, 5–8 cards), 20% `form`.
- **Every objective** needs at least one non-mcq item.
- **`form` items** simulate an F&O form:
  - Use the real `navPath`, real form caption, and real FastTab names and field labels from the docs: 6–14 fields over 2–4 tabs.
  - Each field has a unique snake_case `id`.
  - Field `type` is `text`, `toggle` (value "Yes"/"No"), `lookup`, `number`, `date` or `button`.
  - Put action-pane buttons in `actions` and reference them as `"action:<label>"`.
  - `answer` holds the correct id(s); set `multi: true` if all of them must be selected.
  - If you cannot confirm a FastTab name from Learn, use the closest documented grouping and say so in your report.
- **`explanation`:** why the right answer is right AND why the tempting wrong ones are wrong (2–4 sentences).
- **`source`:** the specific `https://learn.microsoft.com/...` URL that backs the item (validation rejects anything else).
- **ids:** use YOUR prefix, numbered: e.g. `a2-001`, `a2-002`, ... Every id must be unique.
- Write in your own words. Don't copy Learn text beyond short terms.
- Note version-dependent features (e.g. "from version 10.0.xx") in the prompt where it matters.

### codex: 12–25 glossary entries
`{ term, definition (≤40 words), objectiveId, url }`

## Done means
1. `npx tsc --noEmit` shows zero errors in your file. Other files may be in progress in parallel; ignore errors in them.
2. `npm run coverage` shows your objectives as `OK` and no validation errors for your item ids.
3. Report back briefly:
   - a table of item counts per objective (by kind)
   - the Learn URLs you used
   - anything ambiguous, unconfirmed or version-dependent
