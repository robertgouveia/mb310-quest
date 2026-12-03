import { ArrowCounterclockwise20Regular, Trophy20Regular } from '@fluentui/react-icons';
import { sections, objectives, domains } from '../data/syllabus';
import { registry } from '../data/content';
import { coverage } from '../data/registry';
import { useStore } from '../store';
import { domainMastery, MASTERED_BOX } from '../engine/mastery';
import { ActionPane, Caption, Section } from '../components/Fo';
import type { Nav } from '../App';

export function Dashboard({ nav }: { nav: Nav }) {
  const { mastery, badges, examHistory } = useStore();
  const dm = domainMastery(mastery);
  const weak = objectives
    .map(o => ({ o, m: mastery[o.id] }))
    .filter(x => x.m && x.m.seen > 0 && x.m.box < MASTERED_BOX)
    .sort((a, b) => a.m.box - b.m.box || (a.m.correct / a.m.seen) - (b.m.correct / b.m.seen))
    .slice(0, 8);
  const cov = coverage(registry);
  const covered = cov.filter(r => r.items >= 3 && r.hasBriefing).length;

  return (
    <div className="page">
      <ActionPane actions={[
        { label: 'Train weakest topic', icon: <ArrowCounterclockwise20Regular />, disabled: !weak.length, onClick: () => weak[0] && nav({ name: 'run', spec: { mode: 'remediation', objectiveId: weak[0].o.id } }) },
        { label: 'The Board', icon: <Trophy20Regular />, onClick: () => nav({ name: 'exam' }) },
      ]} />
      <Caption title="Weak-spot dashboard" />

      <Section title="Mastery by exam domain" summary={`${dm.reduce((s, d) => s + d.mastered, 0)} of ${objectives.length} objectives mastered`}>
        {dm.map(d => (
          <div key={d.domain.id} className="dm-row">
            <div>{d.domain.title} <span className="muted">({d.domain.weightMin}–{d.domain.weightMax}%)</span></div>
            <div className="bar big"><i style={{ width: `${d.pct}%` }} /></div>
            <div className="dm-val">{d.pct}% · {d.mastered}/{d.total} mastered</div>
          </div>
        ))}
      </Section>

      <Section title="Heat map" summary={`All ${objectives.length} study-guide objectives`}>
        <div className="legend">
          {[0, 1, 2, 3, 4, 5].map(b => <span key={b}><i className={`cell b${b}`} /> {['Struggling', 'Shaky', 'Learning', 'Solid', 'Strong', 'Mastered'][b]}</span>)}
          <span><i className="cell bx" /> Not attempted</span>
        </div>
        {sections.map(s => (
          <div key={s.id} className="heat-sec">
            <div className="heat-title"><span className="obj-id">{s.id}</span>{s.title}</div>
            <div className="heat-cells">
              {objectives.filter(o => o.sectionId === s.id).map(o => {
                const m = mastery[o.id];
                return (
                  <button key={o.id} className={`cell big b${m?.seen ? m.box : 'x'}`} title={`${o.id} ${o.title}\n${m ? `${m.correct}/${m.seen} correct · level ${m.box}/5` : 'Not attempted'}`}
                    onClick={() => m?.seen && nav({ name: 'run', spec: { mode: 'remediation', objectiveId: o.id } })}>{o.id.split('.')[2]}</button>
                );
              })}
            </div>
          </div>
        ))}
        <p className="muted">Select an attempted cell to run a side-quest on that objective.</p>
      </Section>

      <Section title="Top weak spots" summary={weak.length ? `${weak.length} topics` : 'None yet'}>
        {weak.length === 0 ? <p className="muted">No weak spots yet. Play some missions.</p> : (
          <table className="grid"><thead><tr><th>Objective</th><th className="num">Right</th><th className="num">Level</th><th /></tr></thead>
            <tbody>{weak.map(({ o, m }) => (
              <tr key={o.id}><td><span className="obj-id">{o.id}</span>{o.title}</td><td className="num">{m.correct}/{m.seen}</td><td className="num">{m.box}/5</td>
                <td style={{ width: 90 }}><button className="btn" onClick={() => nav({ name: 'run', spec: { mode: 'remediation', objectiveId: o.id } })}>Train</button></td></tr>
            ))}</tbody></table>
        )}
      </Section>

      {examHistory.length > 0 && (
        <Section title="Mock exam history" summary={`${examHistory.length} attempt${examHistory.length === 1 ? '' : 's'}`}>
          <table className="grid"><thead><tr><th>Date</th><th className="num">Score</th>{domains.map(d => <th key={d.id} className="num" title={d.title}>Domain {d.id}</th>)}</tr></thead>
            <tbody>{examHistory.map((e, i) => (
              <tr key={i}><td>{e.date}</td><td className={`num ${e.score >= 700 ? 'ok' : 'bad'}`}>{e.score}</td>
                {domains.map(d => { const v = e.byDomain[d.id]; return <td key={d.id} className="num">{v ? `${v[0]}/${v[1]}` : ''}</td>; })}</tr>
            ))}</tbody></table>
        </Section>
      )}

      <Section title="Badges" summary={`${badges.length} earned`}>
        <div className="badges">{badges.length === 0 ? <span className="muted">None yet.</span> : badges.map(b => (
          <div key={b.id} className="badge" title={b.desc}><span>{b.icon}</span><b>{b.title}</b><small>{b.date}</small></div>
        ))}</div>
      </Section>

      <Section title="Content coverage" summary={`${covered} of ${objectives.length} objectives fully covered`} defaultOpen={false}>
        <p className="muted">Proof that nothing in the study guide is skipped: every objective, its mission and how many puzzles cover it.</p>
        <table className="grid"><thead><tr><th>Objective</th><th>Mission</th><th className="num">Items</th><th className="num">Levels 1/2/3</th></tr></thead>
          <tbody>{cov.map(r => (
            <tr key={r.objectiveId} className={r.items >= 3 && r.hasBriefing ? '' : 'pending'}>
              <td><span className="obj-id">{r.objectiveId}</span>{r.title}</td><td>{r.missionId}</td><td className="num">{r.items}</td><td className="num">{r.tiers.join('/')}</td>
            </tr>))}</tbody></table>
      </Section>
    </div>
  );
}
