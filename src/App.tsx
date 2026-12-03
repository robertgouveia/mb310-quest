import { useEffect, useState, type ReactNode } from 'react';
import {
  Apps20Regular, Navigation20Regular, Home20Regular, Building20Regular, Target20Regular, BookOpen20Regular,
  Trophy20Regular, Settings20Regular, ChevronRight12Regular, HeartPulse20Regular, Flash20Regular, CalendarLtr20Regular,
} from '@fluentui/react-icons';
import { useStore, streak } from './store';
import { companyHealth, rankFor, daysBetween, todayISO } from './engine/mastery';
import { sfx } from './engine/sound';
import { actById, missionPlanById, missionOfObjective } from './data/acts';
import { Hq, ActView } from './screens/Hq';
import { Runner, type RunSpec } from './screens/Runner';
import { Today } from './screens/Today';
import { Dashboard } from './screens/Dashboard';
import { Codex } from './screens/Codex';
import { Exam } from './screens/Exam';
import { Settings, Onboarding } from './screens/Settings';

export type View =
  | { name: 'today' } | { name: 'hq' } | { name: 'act'; actId: string } | { name: 'run'; spec: RunSpec }
  | { name: 'dashboard' } | { name: 'codex' } | { name: 'exam' } | { name: 'settings' };
export type Nav = (v: View) => void;

const NAV: { name: View['name']; label: string; icon: ReactNode }[] = [
  { name: 'today', label: 'Today', icon: <Home20Regular /> },
  { name: 'hq', label: 'Halcyon HQ', icon: <Building20Regular /> },
  { name: 'dashboard', label: 'Weak spots', icon: <Target20Regular /> },
  { name: 'codex', label: 'Codex', icon: <BookOpen20Regular /> },
  { name: 'exam', label: 'The Board', icon: <Trophy20Regular /> },
  { name: 'settings', label: 'Settings', icon: <Settings20Regular /> },
];

function crumbs(v: View, nav: Nav): { label: string; go?: () => void }[] {
  const hq = { label: 'Halcyon HQ', go: () => nav({ name: 'hq' }) };
  const actCrumb = (actId: string) => { const a = actById.get(actId)!; return { label: `Act ${a.number}: ${a.department}`, go: () => nav({ name: 'act', actId }) }; };
  switch (v.name) {
    case 'today': return [{ label: 'Today' }];
    case 'hq': return [{ label: 'Halcyon HQ' }];
    case 'act': return [hq, { label: actCrumb(v.actId).label }];
    case 'run': {
      const mid = v.spec.mode === 'mission' ? v.spec.missionId : v.spec.mode === 'remediation' ? missionOfObjective.get(v.spec.objectiveId) : undefined;
      if (!mid) return [{ label: 'Today', go: () => nav({ name: 'today' }) }, { label: 'Daily review' }];
      const p = missionPlanById.get(mid)!;
      return [hq, actCrumb(p.actId), { label: v.spec.mode === 'remediation' ? 'Side-quest' : p.title }];
    }
    case 'dashboard': return [{ label: 'Weak spots' }];
    case 'codex': return [{ label: 'Codex' }];
    case 'exam': return [{ label: 'The Board' }];
    case 'settings': return [{ label: 'Settings' }];
  }
}

export default function App() {
  const s = useStore();
  const [view, setView] = useState<View>({ name: 'today' });
  const [navKey, setNavKey] = useState(0);
  const [paneOpen, setPaneOpen] = useState(false);
  const nav: Nav = v => { setView(v); setNavKey(k => k + 1); setPaneOpen(false); window.scrollTo(0, 0); };

  useEffect(() => { if (s.lastBadge) { sfx.badge(); const t = setTimeout(s.clearLastBadge, 4500); return () => clearTimeout(t); } }, [s.lastBadge]); // eslint-disable-line react-hooks/exhaustive-deps

  const rank = rankFor(s.xp);
  const health = companyHealth(s.mastery);
  const days = Math.max(0, daysBetween(todayISO(), s.examDate));
  const initials = (s.name || 'You').slice(0, 2).toUpperCase();

  const navBar = (
    <header className="navigationBar">
      <button className="nb-waffle" aria-label="App launcher" onClick={() => s.onboarded && nav({ name: 'hq' })}><Apps20Regular /></button>
      <div className="nb-title">Finance and Operations</div>
      {s.onboarded && (
        <nav className="nb-crumbs" aria-label="Breadcrumb">
          <button onClick={() => nav({ name: 'today' })}>MB-310 Quest</button>
          {crumbs(view, nav).map((c, i) => (
            <span key={i} style={{ display: 'inline-flex', alignItems: 'center' }}><ChevronRight12Regular />
              {c.go ? <button onClick={c.go}>{c.label}</button> : <span style={{ padding: '0 4px' }}>{c.label}</span>}</span>
          ))}
        </nav>
      )}
      {s.onboarded && (
        <div className="nb-right">
          <span className="nb-stat" title="Company health (exam-weighted mastery)"><HeartPulse20Regular /> {health}%</span>
          <span className="nb-stat" title="Study streak (days)"><Flash20Regular /> {streak(s.studyDays)}</span>
          <span className="nb-stat" title="Days to exam"><CalendarLtr20Regular /> {days}d</span>
          <button className="nb-company" title="Legal entity: Halcyon Manufacturing Ltd">HAL</button>
          <span className="nb-rank" title={rank.next ? `${rank.next.xp - s.xp} XP to ${rank.next.title}` : 'Top rank'}>
            <span>{rank.title} · {s.xp} XP</span>
            <span className="nb-rank-bar"><i style={{ width: `${rank.progress * 100}%` }} /></span>
          </span>
          <span className="nb-avatar">{initials}</span>
        </div>
      )}
    </header>
  );

  return (
    <div className={`app ${s.dark ? 'dark' : ''}`}>
      {navBar}
      {!s.onboarded ? (
        <div className="layout">
          <nav className="navPane" aria-label="Navigation pane">
            <button className="np-toggle" disabled aria-label="Navigation pane"><Navigation20Regular /></button>
            {NAV.map(n => <button key={n.name} title={n.label} disabled>{n.icon}<span>{n.label}</span></button>)}
          </nav>
          <main><Onboarding /></main>
        </div>
      ) : (
        <>
          <div className="layout">
            <nav className={`navPane ${paneOpen ? 'open' : ''}`} aria-label="Navigation pane">
              <button className="np-toggle" onClick={() => setPaneOpen(o => !o)} aria-label="Expand the navigation pane"><Navigation20Regular /></button>
              {NAV.map(n => (
                <button key={n.name} title={n.label}
                  className={view.name === n.name || (n.name === 'hq' && (view.name === 'act' || view.name === 'run')) ? 'on' : ''}
                  onClick={() => nav({ name: n.name } as View)}>{n.icon}<span>{n.label}</span></button>
              ))}
            </nav>
            <main key={navKey}>
              {view.name === 'today' && <Today nav={nav} />}
              {view.name === 'hq' && <Hq nav={nav} />}
              {view.name === 'act' && <ActView actId={view.actId} nav={nav} />}
              {view.name === 'run' && <Runner spec={view.spec} nav={nav} />}
              {view.name === 'dashboard' && <Dashboard nav={nav} />}
              {view.name === 'codex' && <Codex />}
              {view.name === 'exam' && <Exam nav={nav} />}
              {view.name === 'settings' && <Settings />}
            </main>
          </div>
          {s.lastBadge && (
            <div className="toast" onClick={s.clearLastBadge} role="status">
              <span className="toast-icon">{s.lastBadge.icon}</span>
              <div><b>Badge unlocked: {s.lastBadge.title}</b><div className="muted">{s.lastBadge.desc} · +100 XP</div></div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
