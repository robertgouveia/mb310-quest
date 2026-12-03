import { useMemo, useState } from 'react';
import type { MatchItem } from '../../types';
import { shuffle } from '../../engine/mastery';
import type { PuzzleProps } from './types';

const COLORS = ['#0f6cbd', '#8764b8', '#c239b3', '#ca5010', '#498205', '#038387', '#986f0b', '#4f6bed'];

export function Match({ item, submitted, onSubmit }: PuzzleProps<MatchItem>) {
  const rightOrder = useMemo(() => shuffle(item.pairs.map((_, i) => i)), [item.id]);
  const [links, setLinks] = useState<Record<number, number>>({}); // left idx -> right idx
  // Nothing is pre-selected and the selection never moves by itself:
  // pick a term on either side, then its partner on the other side.
  const [selLeft, setSelLeft] = useState<number | null>(null);
  const [selRight, setSelRight] = useState<number | null>(null);

  const leftOf = (r: number) => {
    const e = Object.entries(links).find(([, v]) => v === r);
    return e ? +e[0] : undefined;
  };
  const clearSel = () => { setSelLeft(null); setSelRight(null); };
  const link = (l: number, r: number) => {
    setLinks(prev => {
      const n = { ...prev };
      for (const k of Object.keys(n)) if (n[+k] === r) delete n[+k];
      n[l] = r;
      return n;
    });
    clearSel();
  };
  const unlink = (l: number) => { setLinks(prev => { const n = { ...prev }; delete n[l]; return n; }); clearSel(); };

  const clickLeft = (l: number) => {
    if (submitted) return;
    if (links[l] !== undefined) return unlink(l);
    if (selRight !== null) return link(l, selRight);
    setSelLeft(s => (s === l ? null : l));
  };
  const clickRight = (r: number) => {
    if (submitted) return;
    const owner = leftOf(r);
    if (owner !== undefined) return unlink(owner);
    if (selLeft !== null) return link(selLeft, r);
    setSelRight(s => (s === r ? null : r));
  };
  const check = () => {
    const right = item.pairs.filter((_, i) => links[i] === i).length;
    onSubmit(right === item.pairs.length, `${right} of ${item.pairs.length} pairs matched`);
  };
  const done = Object.keys(links).length === item.pairs.length;

  // The badge slot is always rendered, so linking never re-wraps text or shifts the rows below.
  const badge = (n: number | undefined) => (
    <span className="tag" style={n !== undefined ? { background: COLORS[n % COLORS.length] } : undefined}>{n !== undefined ? n + 1 : ''}</span>
  );

  return (
    <div>
      <div className="hint">Click a term on either side, then its partner on the other side. Click a linked item to undo.</div>
      <div className="match">
        <div className="match-col">
          {item.pairs.map((p, l) => {
            const linked = links[l] !== undefined;
            const st = submitted ? (links[l] === l ? 'right' : 'wrong') : '';
            return (
              <button key={l} className={`match-card ${selLeft === l ? 'active' : ''} ${linked ? 'linked' : ''} ${st}`} onClick={() => clickLeft(l)}>
                {badge(linked ? l : undefined)}<span>{p.left}</span>
              </button>
            );
          })}
        </div>
        <div className="match-col">
          {rightOrder.map(r => {
            const owner = leftOf(r);
            return (
              <button key={r} className={`match-card ${selRight === r ? 'active' : ''} ${owner !== undefined ? 'linked' : ''}`} onClick={() => clickRight(r)}>
                {badge(owner)}<span>{item.pairs[r].right}</span>
              </button>
            );
          })}
        </div>
      </div>
      {submitted && item.pairs.some((_, i) => links[i] !== i) && (
        <div className="solution"><b>Correct pairs:</b><ul>{item.pairs.map((p, i) => <li key={i}><b>{p.left}</b> → {p.right}</li>)}</ul></div>
      )}
      {!submitted && <button className="btn primary" disabled={!done} onClick={check}>Check matches</button>}
    </div>
  );
}
