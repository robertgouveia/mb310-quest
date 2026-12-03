import { Play20Regular, Target20Regular, Trophy20Regular, ArrowLeft20Regular, CheckmarkCircle20Filled, LockClosed16Regular } from '@fluentui/react-icons';
import { acts, missionPlanById, missionOrder } from '../data/acts';
import { registry } from '../data/content';
import { objectiveById, objectives } from '../data/syllabus';
import { useStore, isUnlocked } from '../store';
import { companyHealth, MASTERED_BOX } from '../engine/mastery';
import { ActionPane, Caption, Section, MessageBar, ACT_ICON } from '../components/Fo';
import type { Nav } from '../App';

export function Hq({ nav }: { nav: Nav }) {
  const { missions, mastery } = useStore();
  const health = companyHealth(mastery);
  const passed = missionOrder.filter(m => missions[m]?.passed).length;
  const mastered = objectives.filter(o => (mastery[o.id]?.box ?? 0) >= MASTERED_BOX).length;
  const next = missionOrder.find(m => !missions[m]?.passed && isUnlocked(m, missions) && registry.briefingByMission.has(m));
  return (
    <div className="page">
      <ActionPane actions={[
        { label: 'Continue', icon: <Play20Regular />, disabled: !next, onClick: () => next && nav({ name: 'run', spec: { mode: 'mission', missionId: next } }) },
        { label: 'Weak spots', icon: <Target20Regular />, onClick: () => nav({ name: 'dashboard' }) },
        { label: 'The Board', icon: <Trophy20Regular />, onClick: () => nav({ name: 'exam' }) },
      ]} />
      <Caption view="The Halcyon Rescue" title="Halcyon Manufacturing HQ"
        sub="The D365 Finance go-live failed and every department is broken. Each mission teaches part of the MB-310 syllabus; the company recovers as your mastery grows." />
      <Section title="Company status" summary={`${health}% health · ${passed}/${missionOrder.length} missions`}>
        <div className="kpis" style={{ alignItems: 'center' }}>
          <div className="health-ring" style={{ ['--p' as string]: health }}><span>{health}%</span></div>
          <div className="kpi"><b>{passed}/{missionOrder.length}</b><span>Missions passed</span></div>
          <div className="kpi"><b>{mastered}/{objectives.length}</b><span>Objectives mastered</span></div>
          <div className="kpi"><b>{acts.filter(a => a.missionIds.every(m => missions[m]?.passed)).length}/{acts.length}</b><span>Departments restored</span></div>
        </div>
      </Section>
      <div className="group_title" style={{ margin: '16px 20px 8px' }}>Workspaces</div>
      <div className="tile-grid">
        {acts.map(a => {
          const done = a.missionIds.filter(m => missions[m]?.passed).length;
          const unlocked = isUnlocked(a.missionIds[0], missions);
          const hasContent = a.missionIds.some(m => registry.briefingByMission.has(m));
          const complete = done === a.missionIds.length;
          return (
            <button key={a.id} className={`tile ${unlocked ? '' : 'locked'} ${complete ? 'done' : ''}`} onClick={() => nav({ name: 'act', actId: a.id })}>
              <span className="tile-icon">{ACT_ICON[a.id]}</span>
              <span className="tile-num">Act {a.number}</span>
              <span className="tile-name">{a.department}</span>
              <span className="tile-title">{a.title}</span>
              <span className="bar"><i style={{ width: `${(done / a.missionIds.length) * 100}%` }} /></span>
              <span className="tile-foot">{complete ? 'Restored' : `${done}/${a.missionIds.length} missions`}{!unlocked && ' · locked'}{!hasContent && ' · content pending'}</span>
            </button>
          );
        })}
        <button className="tile" onClick={() => nav({ name: 'exam' })}>
          <span className="tile-icon">{ACT_ICON.boss}</span>
          <span className="tile-num">Final boss</span>
          <span className="tile-name">The Board</span>
          <span className="tile-title">Timed mock exam weighted like MB-310</span>
        </button>
      </div>
    </div>
  );
}

export function ActView({ actId, nav }: { actId: string; nav: Nav }) {
  const { missions, mastery } = useStore();
  const act = acts.find(a => a.id === actId)!;
  const next = act.missionIds.find(m => !missions[m]?.passed && isUnlocked(m, missions) && registry.briefingByMission.has(m));
  return (
    <div className="page">
      <ActionPane actions={[
        { label: 'Back', icon: <ArrowLeft20Regular />, onClick: () => nav({ name: 'hq' }) },
        { label: 'Start next mission', icon: <Play20Regular />, disabled: !next, onClick: () => next && nav({ name: 'run', spec: { mode: 'mission', missionId: next } }) },
      ]} />
      <Caption view={`Act ${act.number}`} title={act.department} sub={act.title} />
      <div className="story"><p>{act.story}</p></div>
      <Section title="Missions" summary={`${act.missionIds.filter(m => missions[m]?.passed).length} of ${act.missionIds.length} passed`}>
        <table className="grid">
          <thead><tr><th style={{ width: 30 }}>#</th><th>Mission</th><th>Mastery by objective</th><th className="num">Best</th><th>Status</th><th /></tr></thead>
          <tbody>
            {act.missionIds.map((mid, i) => {
              const plan = missionPlanById.get(mid)!;
              const rec = missions[mid];
              const unlocked = isUnlocked(mid, missions);
              const ready = registry.briefingByMission.has(mid);
              return (
                <tr key={mid} className={unlocked ? '' : 'locked'}>
                  <td>{i + 1}</td>
                  <td><b>{plan.title}</b></td>
                  <td><ul className="obj-list">{plan.objectiveIds.map(o => (
                    <li key={o}><span className={`dot b${mastery[o]?.seen ? mastery[o].box : 'x'}`} title={`Mastery ${mastery[o]?.box ?? 0}/5`} /><span className="obj-id">{o}</span>{objectiveById.get(o)?.title}</li>))}</ul></td>
                  <td className="num">{rec ? `${Math.round(rec.bestScore * 100)}%` : ''}</td>
                  <td>{rec?.passed ? <span className="status ok"><CheckmarkCircle20Filled /> Passed</span>
                    : !unlocked ? <span className="status lock"><LockClosed16Regular /> Locked</span>
                    : !ready ? <span className="status lock">Content pending</span>
                    : <span className="status todo">{rec ? `${rec.attempts} attempt${rec.attempts === 1 ? '' : 's'}` : 'Not started'}</span>}</td>
                  <td>{ready && <button className={`btn ${rec?.passed ? '' : 'primary'}`} disabled={!unlocked} onClick={() => nav({ name: 'run', spec: { mode: 'mission', missionId: mid } })}>
                    {rec?.passed ? 'Replay' : rec ? 'Retry' : 'Start'}</button>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Section>
      {!act.missionIds.some(m => registry.briefingByMission.has(m)) && <MessageBar type="info">The content pack for this act hasn't been written yet.</MessageBar>}
    </div>
  );
}
