import { useState } from 'react';
import { Search16Regular, LockClosed16Regular } from '@fluentui/react-icons';
import { registry } from '../data/content';
import { missionOfObjective } from '../data/acts';
import { useStore } from '../store';
import { ActionPane, Caption } from '../components/Fo';

export function Codex() {
  const { briefingsRead, mastery } = useStore();
  const [q, setQ] = useState('');
  const unlocked = (objId: string) => briefingsRead.includes(missionOfObjective.get(objId) ?? '') || (mastery[objId]?.seen ?? 0) > 0;
  const list = registry.codex.filter(c => !q || `${c.term} ${c.definition}`.toLowerCase().includes(q.toLowerCase()));
  const open = registry.codex.filter(c => unlocked(c.objectiveId)).length;

  return (
    <div className="page">
      <ActionPane actions={[]}>
        <label className="filterBox"><Search16Regular /><input placeholder="Filter" value={q} onChange={e => setQ(e.target.value)} /></label>
      </ActionPane>
      <Caption title="Codex" sub={`${open} of ${registry.codex.length} entries unlocked. Entries unlock when you read a mission's briefing.`} />
      <div className="codex">
        {list.map(c => unlocked(c.objectiveId) ? (
          <div key={c.term + c.objectiveId} className="codex-entry">
            <div className="codex-term">{c.term} <span className="obj-id">{c.objectiveId}</span></div>
            <p>{c.definition}</p>
            <a href={c.url} target="_blank" rel="noreferrer">Microsoft Learn</a>
          </div>
        ) : (
          <div key={c.term + c.objectiveId} className="codex-entry locked">
            <div className="codex-term"><LockClosed16Regular /> {c.term.replace(/[A-Za-z]/g, '•')}</div>
            <p>Unlocks with objective {c.objectiveId}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
