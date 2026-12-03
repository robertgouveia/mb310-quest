import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft20Regular, ArrowRight20Regular, Play20Regular, Dismiss20Regular, ArrowCounterclockwise20Regular, Timer20Regular } from '@fluentui/react-icons';
import type { Item } from '../types';
import { registry } from '../data/content';
import { missionPlanById, missionOfObjective, actById, missionOrder } from '../data/acts';
import { objectiveById } from '../data/syllabus';
import { pickMissionItems, pickRemediation, pickReview, PASS_MARK } from '../engine/mastery';
import { useStore, isUnlocked } from '../store';
import { Puzzle } from '../components/Puzzle';
import { Rich } from '../components/Rich';
import { ActionPane, Caption, Section, MessageBar } from '../components/Fo';
import { sfx } from '../engine/sound';
import type { Nav } from '../App';

export type RunSpec =
  | { mode: 'mission'; missionId: string }
  | { mode: 'remediation'; objectiveId: string; fromMissionId?: string }
  | { mode: 'review' };

interface QueueEntry { item: Item; echo: boolean }

export function Runner({ spec, nav }: { spec: RunSpec; nav: Nav }) {
  const store = useStore();
  const [runKey, setRunKey] = useState(0);
  const missionId = spec.mode === 'mission' ? spec.missionId : spec.mode === 'remediation' ? missionOfObjective.get(spec.objectiveId) : undefined;
  const plan = missionId ? missionPlanById.get(missionId) : undefined;
  const briefing = missionId ? registry.briefingByMission.get(missionId) : undefined;
  const act = plan ? actById.get(plan.actId) : undefined;
  const leave = () => nav(act ? { name: 'act', actId: act.id } : { name: 'today' });

  // Build the queue once per run (re-shuffled on retry).
  const queue = useMemo<QueueEntry[]>(() => {
    const s = useStore.getState();
    const ctx = { itemsByObjective: registry.itemsByObjective, mastery: s.mastery, itemStats: s.itemStats };
    if (spec.mode === 'mission') {
      const seenObjs = Object.keys(s.mastery).filter(o => s.mastery[o].seen > 0);
      const { core, echoes } = pickMissionItems(plan!.objectiveIds, ctx, seenObjs);
      const q: QueueEntry[] = core.map(item => ({ item, echo: false }));
      echoes.forEach((item, i) => q.splice(Math.round((q.length * (i + 1)) / (echoes.length + 1)), 0, { item, echo: true }));
      return q;
    }
    if (spec.mode === 'remediation') return pickRemediation(spec.objectiveId, ctx, new Set()).map(item => ({ item, echo: false }));
    return pickReview(Object.keys(s.mastery), ctx, 10).map(item => ({ item, echo: false }));
  }, [runKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const [phase, setPhase] = useState<'brief' | 'play' | 'done'>(spec.mode === 'review' ? 'play' : 'brief');
  const [card, setCard] = useState(0);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<{ entry: QueueEntry; correct: boolean }[]>([]);
  const [outcome, setOutcome] = useState<{ passed: boolean; xp: number; score: number } | null>(null);

  const restart = () => { setRunKey(k => k + 1); setIdx(0); setAnswers([]); setOutcome(null); setPhase('play'); };
  const startPlay = () => { if (missionId) store.markBriefing(missionId); setPhase('play'); };

  const answer = (correct: boolean) => {
    const entry = queue[idx];
    store.recordAnswer(entry.item, correct);
    const next = [...answers, { entry, correct }];
    setAnswers(next);
    if (idx + 1 < queue.length) { setIdx(idx + 1); return; }
    const core = next.filter(a => !a.entry.echo);
    const score = core.length ? core.filter(a => a.correct).length / core.length : 0;
    if (spec.mode === 'mission') {
      const r = store.completeMission(spec.missionId, score);
      setOutcome({ ...r, score });
      (r.passed ? sfx.pass : sfx.fail)();
    } else {
      if (spec.mode === 'remediation') store.completeRemediation(); else store.completeReview();
      setOutcome({ passed: score >= PASS_MARK, xp: spec.mode === 'review' ? 30 : 20, score });
      sfx.pass();
    }
    setPhase('done');
  };

  const title = spec.mode === 'mission' ? plan!.title
    : spec.mode === 'remediation' ? `Side-quest: ${objectiveById.get(spec.objectiveId)?.title}` : 'Daily review';
  const viewLabel = spec.mode === 'mission' ? `Act ${act?.number} · ${act?.department}` : spec.mode === 'remediation' ? 'Remediation side-quest' : 'Spaced repetition';

  if (queue.length === 0) {
    return (
      <div className="page">
        <ActionPane actions={[{ label: 'Back', icon: <ArrowLeft20Regular />, onClick: leave }]} />
        <Caption view={viewLabel} title={title} />
        <MessageBar type="info">{spec.mode === 'review' ? 'Nothing is due for review right now. Play a mission first, then come back tomorrow.' : 'The content pack for this mission is not installed yet.'}</MessageBar>
      </div>
    );
  }

  // ---------- Briefing ----------
  if (phase === 'brief') {
    const isRemed = spec.mode === 'remediation';
    const cards = [...(briefing?.concepts ?? []), ...(briefing?.example ? [{ ...briefing.example, heading: `Worked example: ${briefing.example.heading}` }] : [])];
    const last = card >= cards.length - 1;
    return (
      <div className="page">
        <ActionPane actions={[
          { label: 'Leave', icon: <Dismiss20Regular />, onClick: leave },
          { label: 'Previous card', icon: <ArrowLeft20Regular />, disabled: card === 0, onClick: () => setCard(c => c - 1) },
          { label: 'Next card', icon: <ArrowRight20Regular />, disabled: last, onClick: () => setCard(c => c + 1) },
          { label: `Start puzzles (${queue.length})`, icon: <Play20Regular />, onClick: startPlay },
        ]} />
        <Caption view={isRemed ? 'Remediation side-quest' : `${viewLabel} · Mission briefing`} title={title} />
        {briefing && <div className="story"><Rich text={isRemed ? "Let's go back over this before you try again. Read the refresher, then answer 3 fresh questions." : briefing.story} /></div>}
        {cards.length > 0 && (
          <Section title={cards[card].heading} summary={`Card ${card + 1} of ${cards.length}`} collapsible={false}>
            <div className="concept" key={card}><Rich text={cards[card].body} /></div>
            <div className="brief-nav">
              <button className="btn" disabled={card === 0} onClick={() => setCard(c => c - 1)}>Previous</button>
              {!last ? <button className="btn primary" onClick={() => setCard(c => c + 1)}>Next card</button>
                : <button className="btn primary" onClick={startPlay}>Start the puzzles</button>}
              {!last && <button className="link" onClick={startPlay}>Skip to puzzles</button>}
            </div>
          </Section>
        )}
        <Section title="Exam objectives covered" summary={(isRemed ? [spec.objectiveId] : plan!.objectiveIds).join(', ')} defaultOpen={false}>
          <ul className="obj-list">{(isRemed ? [spec.objectiveId] : plan!.objectiveIds).map(o => <li key={o}><span className="obj-id">{o}</span>{objectiveById.get(o)?.title}</li>)}</ul>
        </Section>
        {briefing && briefing.learnLinks.length > 0 && (
          <Section title="Microsoft Learn reading" summary={`${briefing.learnLinks.length} pages`} defaultOpen={false}>
            <ul className="obj-list">{briefing.learnLinks.map(l => <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{l.title}</a></li>)}</ul>
          </Section>
        )}
      </div>
    );
  }

  // ---------- Results ----------
  if (phase === 'done' && outcome) {
    const core = answers.filter(a => !a.entry.echo);
    const missedObjs = [...new Set(core.filter(a => !a.correct).map(a => a.entry.item.objectiveId))];
    const missedEcho = answers.filter(a => a.entry.echo && !a.correct);
    const nextId = missionId ? missionOrder[missionOrder.indexOf(missionId) + 1] : undefined;
    const canNext = outcome.passed && nextId && isUnlocked(nextId, useStore.getState().missions) && registry.briefingByMission.has(nextId);
    const pct = Math.round(outcome.score * 100);
    const heading = spec.mode === 'mission' ? (outcome.passed ? 'Mission passed' : 'Not yet — the gate stays closed') : spec.mode === 'review' ? 'Review complete' : 'Side-quest complete';
    return (
      <div className="page">
        <ActionPane actions={[
          ...(spec.mode === 'mission' ? [{ label: 'Retry with fresh questions', icon: <ArrowCounterclockwise20Regular />, onClick: restart }] : []),
          ...(spec.mode === 'remediation' && spec.fromMissionId ? [{ label: 'Retry the mission', icon: <ArrowCounterclockwise20Regular />, onClick: () => nav({ name: 'run', spec: { mode: 'mission', missionId: spec.fromMissionId! } }) }] : []),
          ...(canNext ? [{ label: 'Next mission', icon: <ArrowRight20Regular />, onClick: () => nav({ name: 'run', spec: { mode: 'mission', missionId: nextId! } }) }] : []),
          { label: 'Back', icon: <ArrowLeft20Regular />, onClick: leave },
        ]} />
        <Caption view={viewLabel} title={title} />
        <MessageBar type={outcome.passed ? 'success' : 'warning'}>
          <b>{heading}.</b> {spec.mode === 'mission' && !outcome.passed ? `You need ${PASS_MARK * 100}% to unlock the next mission. Clear the side-quests below, then retry with fresh questions.` : `+${outcome.xp} XP`}
        </MessageBar>
        <Section title="Score" summary={`${pct}% · pass mark ${PASS_MARK * 100}%`}>
          <div className="score">{pct}%<span> · {core.filter(a => a.correct).length} of {core.length} correct · +{outcome.xp} XP</span></div>
          <div className="steps" style={{ margin: '8px 0 0' }}>{answers.map((a, i) => <span key={i} className={`step ${a.correct ? 'right' : 'wrong'}`} />)}</div>
        </Section>
        {missedObjs.length > 0 && (
          <Section title="Remediation side-quests" summary={`${missedObjs.length} topic${missedObjs.length === 1 ? '' : 's'}`}>
            <p className="muted">These topics also come back in later missions and in your daily review until they stick.</p>
            <table className="grid"><tbody>{missedObjs.map(o => (
              <tr key={o}><td><span className="obj-id">{o}</span>{objectiveById.get(o)?.title}</td>
                <td style={{ width: 140, textAlign: 'right' }}><button className="btn" onClick={() => nav({ name: 'run', spec: { mode: 'remediation', objectiveId: o, fromMissionId: missionId } })}>Start side-quest</button></td></tr>
            ))}</tbody></table>
          </Section>
        )}
        {missedEcho.length > 0 && <MessageBar type="info">You also missed {missedEcho.length} echo question{missedEcho.length === 1 ? '' : 's'} from earlier topics. They've moved up your review queue.</MessageBar>}
      </div>
    );
  }

  // ---------- Play ----------
  const entry = queue[idx];
  const echoAct = entry.echo ? actById.get(missionPlanById.get(missionOfObjective.get(entry.item.objectiveId)!)!.actId) : undefined;
  return (
    <div className="page">
      <ActionPane actions={[{ label: 'Leave', icon: <Dismiss20Regular />, onClick: leave }]}>
        <FocusTimer minutes={store.focusMinutes} />
      </ActionPane>
      <Caption view={viewLabel} title={title} sub={`Question ${idx + 1} of ${queue.length}`} />
      <div className="steps">{queue.map((_, i) => (
        <span key={i} className={`step ${i < answers.length ? (answers[i].correct ? 'right' : 'wrong') : i === idx ? 'cur' : ''}`} />
      ))}</div>
      <div className="panel">
        <Puzzle key={`${runKey}-${idx}`} item={entry.item} onDone={answer} tag={echoAct ? `Echo from ${echoAct.department}` : undefined} />
      </div>
    </div>
  );
}

function FocusTimer({ minutes }: { minutes: number }) {
  const start = useRef(Date.now());
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, minutes * 60 - Math.floor((now - start.current) / 1000));
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  return left > 0
    ? <span className="timer" title="Focus block"><Timer20Regular /> {mm}:{ss}</span>
    : <span className="timer over" title="Focus block finished"><Timer20Regular /> Take a break after this one</span>;
}
