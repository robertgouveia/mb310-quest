import { useRef, useState } from 'react';
import { Save20Regular, ArrowDownload20Regular, ArrowUpload20Regular, Delete20Regular } from '@fluentui/react-icons';
import { useStore } from '../store';
import { addDays, todayISO } from '../engine/mastery';
import { ActionPane, Caption, Section, MessageBar } from '../components/Fo';

const KEY = 'mb310-quest-progress';

export function Settings() {
  const s = useStore();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');

  const exportProgress = () => {
    let data = '{}';
    try { data = localStorage.getItem(KEY) ?? '{}'; } catch { /* storage blocked */ }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    a.download = `mb310-progress-${todayISO()}.json`; a.click();
  };
  const importProgress = async (f: File) => {
    try { const txt = await f.text(); JSON.parse(txt); localStorage.setItem(KEY, txt); location.reload(); }
    catch { setMsg('That file is not a valid progress export.'); }
  };
  const reset = () => { if (confirm('Erase all progress, XP and badges? This cannot be undone.')) s.reset(); };

  return (
    <div className="page">
      <ActionPane actions={[
        { label: 'Export progress', icon: <ArrowDownload20Regular />, onClick: exportProgress },
        { label: 'Import progress', icon: <ArrowUpload20Regular />, onClick: () => file.current?.click() },
        { label: 'Reset everything', icon: <Delete20Regular />, onClick: reset },
      ]} />
      <input ref={file} type="file" accept="application/json" hidden onChange={e => e.target.files?.[0] && importProgress(e.target.files[0])} />
      <Caption title="Settings" />
      {msg && <MessageBar type="error">{msg}</MessageBar>}
      <Section title="General" summary={`${s.name || 'No name'} · exam ${s.examDate}`}>
        <div className="group_title">Learner</div>
        <label className="field">Name<input value={s.name} onChange={e => s.setSettings({ name: e.target.value })} /></label>
        <label className="field">Exam date<input type="date" value={s.examDate} onChange={e => s.setSettings({ examDate: e.target.value })} /></label>
        <div className="group_title">Focus</div>
        <label className="field">Focus block (minutes)<input type="number" min={5} max={45} value={s.focusMinutes} onChange={e => s.setSettings({ focusMinutes: Math.max(5, Math.min(45, +e.target.value || 12)) })} /></label>
        <label className="field check"><input type="checkbox" checked={s.sound} onChange={e => s.setSettings({ sound: e.target.checked })} /> Sound effects</label>
        <label className="field check"><input type="checkbox" checked={s.dark} onChange={e => s.setSettings({ dark: e.target.checked })} /> Dark theme</label>
      </Section>
      <Section title="Progress" summary="Saved in this browser">
        <p>Progress is saved in this browser. Export it to back it up or move it to another machine.</p>
      </Section>
    </div>
  );
}

export function Onboarding() {
  const onboard = useStore(s => s.onboard);
  const [name, setName] = useState('');
  const [date, setDate] = useState(addDays(todayISO(), 30));
  return (
    <div className="page">
      <ActionPane actions={[{ label: 'Accept the engagement', icon: <Save20Regular />, onClick: () => onboard(name.trim(), date) }]} />
      <Caption view="MB-310 · Dynamics 365 Finance Functional Consultant" title="New engagement: The Halcyon Rescue" />
      <MessageBar type="info">Halcyon Manufacturing Ltd went live on Dynamics 365 Finance last month. It did not go well. Ledgers don't balance, suppliers are unpaid, the tax authority is writing letters, and the board has hired you.</MessageBar>
      <Section title="Consultant" summary={name || 'New consultant'}>
        <div className="fo-fields" style={{ padding: 0 }}>
          <label className="field">Name<input value={name} onChange={e => setName(e.target.value)} placeholder="First name" /></label>
          <label className="field">Exam date<input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
        </div>
        <button className="btn primary" style={{ marginTop: 4 }} onClick={() => onboard(name.trim(), date)}>Accept the engagement</button>
      </Section>
      <Section title="Engagement scope" summary="11 acts · 108 study-guide skills">
        <div className="group_title">What you'll do</div>
        <ul className="obj-list" style={{ fontSize: 'var(--fs-300)', lineHeight: 'var(--lh-300)' }}>
          <li>Restore 11 Halcyon departments, covering every skill in the MB-310 study guide.</li>
          <li>Work in short focus missions: a briefing, then puzzles on simulated D365 screens.</li>
          <li>Wrong answers open side-quests and come back in spaced reviews until they stick.</li>
          <li>Finish against The Board: a timed mock exam weighted like the real one.</li>
        </ul>
      </Section>
    </div>
  );
}
