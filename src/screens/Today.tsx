import { ArrowCounterclockwise20Regular, Play20Regular, Trophy20Regular } from '@fluentui/react-icons';
import { missionOrder, missionPlanById, actById } from '../data/acts';
import { registry } from '../data/content';
import { useStore, isUnlocked, streak } from '../store';
import { daysBetween, todayISO, MASTERED_BOX } from '../engine/mastery';
import { ActionPane, Caption, Section, MessageBar, ACT_ICON } from '../components/Fo';
import type { Nav } from '../App';

const REVIEW_BUFFER_DAYS = 3; // last days before the exam are kept for mock exams + review

export function Today({ nav }: { nav: Nav }) {
  const { examDate, missions, mastery, studyDays, name, examHistory } = useStore();
  const today = todayISO();
  const daysLeft = Math.max(0, daysBetween(today, examDate));
  const remaining = missionOrder.filter(m => !missions[m]?.passed);
  const perDay = Math.ceil(remaining.length / Math.max(1, daysLeft - REVIEW_BUFFER_DAYS));
  const todays = remaining.slice(0, perDay);
  const dueReview = Object.values(mastery).filter(m => m.seen > 0 && (m.due <= today || m.box < MASTERED_BOX)).length;
  const inBuffer = daysLeft <= REVIEW_BUFFER_DAYS;
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstPlayable = todays.find(m => isUnlocked(m, missions) && registry.briefingByMission.has(m));
  const last = examHistory[examHistory.length - 1];

  return (
    <div className="page">
      <ActionPane actions={[
        { label: 'Start review', icon: <ArrowCounterclockwise20Regular />, disabled: dueReview === 0, onClick: () => nav({ name: 'run', spec: { mode: 'review' } }) },
        { label: 'Start next mission', icon: <Play20Regular />, disabled: !firstPlayable, onClick: () => firstPlayable && nav({ name: 'run', spec: { mode: 'mission', missionId: firstPlayable } }) },
        { label: 'The Board', icon: <Trophy20Regular />, onClick: () => nav({ name: 'exam' }) },
      ]} />
      <Caption view={new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
        title={name ? `${greet}, ${name}` : "Today's plan"} />
      {inBuffer
        ? <MessageBar type="warning">Final stretch — {daysLeft} day{daysLeft === 1 ? '' : 's'} to go. Focus on mock exams and reviews.</MessageBar>
        : <MessageBar type="info">{remaining.length} of {missionOrder.length} missions left. About <b>{perDay} mission{perDay === 1 ? '' : 's'} a day</b> keeps you on track, with the last {REVIEW_BUFFER_DAYS} days kept for mock exams.</MessageBar>}

      <Section title="Summary" summary={`${daysLeft} days to exam`}>
        <div className="kpis">
          <div className="kpi"><b>{daysLeft}</b><span>Days to exam · {new Date(examDate).toLocaleDateString()}</span></div>
          <div className="kpi"><b>{streak(studyDays)}</b><span>Day streak</span></div>
          <div className="kpi"><b>{dueReview}</b><span>Topics due for review</span></div>
          <div className="kpi"><b>{last ? last.score : '—'}</b><span>Last mock exam (pass 700)</span></div>
        </div>
      </Section>

      <Section title="1. Warm up: spaced review" summary={dueReview ? `${dueReview} topics due` : 'Nothing due'}>
        <div className="panel row" style={{ boxShadow: 'none', margin: 0, padding: 0 }}>
          <span>{dueReview > 0 ? `${dueReview} topic${dueReview === 1 ? ' is' : 's are'} due or still weak. A 10-question review brings them back before they fade.` : 'Topics appear here after you play missions.'}</span>
          <button className="btn primary" disabled={dueReview === 0} onClick={() => nav({ name: 'run', spec: { mode: 'review' } })}>Start review</button>
        </div>
      </Section>

      <Section title="2. Today's missions" summary={`${todays.length} planned · ~12 min each`}>
        {todays.length === 0 ? <p>All missions passed. Keep running reviews and face The Board.</p> : (
          <table className="grid">
            <thead><tr><th style={{ width: 30 }} /><th>Act</th><th>Mission</th><th>Objectives</th><th /></tr></thead>
            <tbody>{todays.map(mid => {
              const p = missionPlanById.get(mid)!; const a = actById.get(p.actId)!;
              const unlocked = isUnlocked(mid, missions); const ready = registry.briefingByMission.has(mid);
              return (
                <tr key={mid} className={unlocked && ready ? '' : 'locked'}>
                  <td style={{ color: 'var(--fo-accent)' }}>{ACT_ICON[a.id]}</td>
                  <td>Act {a.number} · {a.department}</td>
                  <td><b>{p.title}</b></td>
                  <td>{p.objectiveIds.join(', ')}</td>
                  <td>{!ready ? <span className="status lock">Content pending</span>
                    : !unlocked ? <span className="status lock">Pass the previous mission</span>
                    : <button className="btn primary" onClick={() => nav({ name: 'run', spec: { mode: 'mission', missionId: mid } })}>Start</button>}</td>
                </tr>
              );
            })}</tbody>
          </table>
        )}
      </Section>

      <Section title="3. Boss check" summary={last ? `Last score ${last.score}/1000` : 'Not attempted'}>
        <div className="panel row" style={{ boxShadow: 'none', margin: 0, padding: 0 }}>
          <span>Take a mock exam once a week to see where you stand. Weak domains feed your review queue.</span>
          <button className="btn" onClick={() => nav({ name: 'exam' })}>Go to The Board</button>
        </div>
      </Section>
    </div>
  );
}
