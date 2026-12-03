import { useEffect, useMemo, useState } from 'react';
import { Play20Regular, ArrowLeft20Regular, Stop20Regular, Target20Regular, ArrowCounterclockwise20Regular, Timer20Regular } from '@fluentui/react-icons';
import { registry } from '../data/content';
import { domains, objectiveById } from '../data/syllabus';
import { pickExam } from '../engine/mastery';
import { useStore } from '../store';
import { Puzzle } from '../components/Puzzle';
import { ActionPane, Caption, Section, MessageBar } from '../components/Fo';
import { sfx } from '../engine/sound';
import type { Item } from '../types';
import type { Nav } from '../App';

const MINUTES = 100;

export function Exam({ nav }: { nav: Nav }) {
  const store = useStore();
  const [phase, setPhase] = useState<'intro' | 'run' | 'done'>('intro');
  const [seed, setSeed] = useState(0);
  const [size, setSize] = useState(50);
  const items = useMemo<Item[]>(() => {
    const s = useStore.getState();
    return pickExam({ itemsByObjective: registry.itemsByObjective, mastery: s.mastery, itemStats: s.itemStats }, size);
  }, [seed, size]);
  const [idx, setIdx] = useState(0);
  const [res, setRes] = useState<boolean[]>([]);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  useEffect(() => { if (phase !== 'run') return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, [phase]);
  const left = Math.max(0, MINUTES * 60 - Math.floor((now - startedAt) / 1000));

  const finish = (r: boolean[]) => {
    const byDomain: Record<string, [number, number]> = {};
    items.forEach((it, i) => {
      const d = it.objectiveId.split('.')[0];
      const cur = byDomain[d] ?? [0, 0];
      byDomain[d] = [cur[0] + (r[i] ? 1 : 0), cur[1] + 1];
    });
    const score = Math.round((r.filter(Boolean).length / items.length) * 1000);
    store.recordExam(score, byDomain);
    (score >= 700 ? sfx.pass : sfx.fail)();
    setPhase('done');
  };
  useEffect(() => { if (phase === 'run' && left === 0) finish(res); }, [left]); // eslint-disable-line react-hooks/exhaustive-deps

  const answer = (correct: boolean) => {
    store.recordAnswer(items[idx], correct);
    const r = [...res, correct]; setRes(r);
    if (idx + 1 < items.length) setIdx(idx + 1); else finish(r);
  };
  const begin = () => { setStartedAt(Date.now()); setNow(Date.now()); setPhase('run'); };

  if (phase === 'intro') {
    return (
      <div className="page">
        <ActionPane actions={[
          { label: 'Face the Board', icon: <Play20Regular />, disabled: items.length === 0, onClick: begin },
          { label: 'Back', icon: <ArrowLeft20Regular />, onClick: () => nav({ name: 'hq' }) },
        ]} />
        <Caption view="Final boss" title="The Board" sub="Halcyon's board wants proof you can run Finance. They'll test you across every area, weighted the way MB-310 is." />
        {registry.items.length < 300 && <MessageBar type="info">The question bank has {registry.items.length} items so far. Domains without a content pack are skipped, so early runs only test part of the exam.</MessageBar>}
        <Section title="Exam setup" summary={`${items.length} questions · ${MINUTES} minutes`}>
          <table className="grid" style={{ maxWidth: 560 }}><thead><tr><th>Domain</th><th className="num">Weight</th></tr></thead>
            <tbody>{domains.map(d => <tr key={d.id}><td>{d.title}</td><td className="num">{d.weightMin}–{d.weightMax}%</td></tr>)}</tbody></table>
          <ul className="obj-list" style={{ margin: '12px 0' }}>
            <li>{MINUTES}-minute timer, and no feedback until the end, like the real exam.</li>
            <li>Scored out of 1000. 700 passes.</li>
            <li>Every answer still updates your mastery and review queue.</li>
          </ul>
          <label className="field">Questions<select value={size} onChange={e => setSize(+e.target.value)}>{[20, 35, 50].map(n => <option key={n} value={n}>{n}</option>)}</select></label>
          <button className="btn primary" disabled={items.length === 0} onClick={begin}>Face the Board ({items.length} questions)</button>
        </Section>
      </div>
    );
  }

  if (phase === 'done') {
    const last = store.examHistory[store.examHistory.length - 1];
    const missed = items.filter((_, i) => !res[i]);
    const pass = last.score >= 700;
    return (
      <div className="page">
        <ActionPane actions={[
          { label: 'See weak spots', icon: <Target20Regular />, onClick: () => nav({ name: 'dashboard' }) },
          { label: 'New exam', icon: <ArrowCounterclockwise20Regular />, onClick: () => { setSeed(s => s + 1); setIdx(0); setRes([]); setPhase('intro'); } },
        ]} />
        <Caption view="Final boss" title="The Board" />
        <MessageBar type={pass ? 'success' : 'warning'}><b>{pass ? 'The Board approves.' : 'The Board wants another look.'}</b> You scored {last.score} out of 1000 (700 passes).</MessageBar>
        <Section title="Result by domain" summary={`${last.score} / 1000`}>
          <div className="score">{last.score}<span> / 1000 · pass 700</span></div>
          <table className="grid"><thead><tr><th>Domain</th><th className="num">Score</th></tr></thead><tbody>
            {domains.map(d => { const v = last.byDomain[d.id]; return v ? <tr key={d.id}><td>{d.title}</td><td className={`num ${v[0] / v[1] >= 0.7 ? 'ok' : 'bad'}`}>{v[0]}/{v[1]} ({Math.round((v[0] / v[1]) * 100)}%)</td></tr> : null; })}
          </tbody></table>
        </Section>
        {missed.length > 0 && (
          <Section title="Questions you missed" summary={`${missed.length}`} defaultOpen={false}>
            {missed.map(it => <div key={it.id} className="exam-miss"><b><span className="obj-id">{it.objectiveId}</span>{objectiveById.get(it.objectiveId)?.title}</b><p>{it.prompt}</p><p className="muted">{it.explanation}</p><a href={it.source} target="_blank" rel="noreferrer">Microsoft Learn</a></div>)}
          </Section>
        )}
      </div>
    );
  }

  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  return (
    <div className="page">
      <ActionPane actions={[{ label: 'End exam', icon: <Stop20Regular />, onClick: () => { if (confirm('End the exam now? Unanswered questions count as wrong.')) finish([...res, ...items.slice(res.length).map(() => false)]); } }]}>
        <span className={`timer ${left < 600 ? 'over' : ''}`}><Timer20Regular /> {mm}:{ss}</span>
      </ActionPane>
      <Caption view="The Board" title={`Question ${idx + 1} of ${items.length}`} />
      <div className="steps">{items.map((_, i) => <span key={i} className={`step ${i < idx ? 'right' : i === idx ? 'cur' : ''}`} style={i < idx ? { background: 'var(--fo-label)' } : undefined} />)}</div>
      <div className="panel"><Puzzle key={`${seed}-${idx}`} item={items[idx]} onDone={answer} exam /></div>
    </div>
  );
}
