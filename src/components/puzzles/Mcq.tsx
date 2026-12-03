import { useMemo, useState } from 'react';
import type { McqItem } from '../../types';
import { shuffle } from '../../engine/mastery';
import type { PuzzleProps } from './types';

export function Mcq({ item, submitted, onSubmit }: PuzzleProps<McqItem>) {
  const order = useMemo(() => shuffle(item.options.map((_, i) => i)), [item.id]);
  const multi = item.answer.length > 1;
  const [sel, setSel] = useState<number[]>([]);

  const toggle = (i: number) => {
    if (submitted) return;
    setSel(s => (multi ? (s.includes(i) ? s.filter(x => x !== i) : [...s, i]) : [i]));
  };
  const check = () => {
    const ok = sel.length === item.answer.length && sel.every(s => item.answer.includes(s));
    onSubmit(ok, ok ? 'Correct' : `${sel.filter(s => item.answer.includes(s)).length} of ${item.answer.length} correct choices`);
  };

  return (
    <div>
      {multi && <div className="hint">Select {item.answer.length} answers.</div>}
      <div className="mcq">
        {order.map((i, n) => {
          const isSel = sel.includes(i), isAns = item.answer.includes(i);
          const cls = ['mcq-opt', isSel && 'sel', submitted && isAns && 'right', submitted && isSel && !isAns && 'wrong'].filter(Boolean).join(' ');
          return (
            <button key={i} className={cls} onClick={() => toggle(i)} disabled={submitted} aria-pressed={isSel}>
              <span className={`mcq-key ${multi ? 'multi' : ''}`} aria-hidden data-n={n} />
              <span>{item.options[i]}</span>
            </button>
          );
        })}
      </div>
      {!submitted && <button className="btn primary" disabled={sel.length === 0} onClick={check}>Check answer</button>}
    </div>
  );
}
