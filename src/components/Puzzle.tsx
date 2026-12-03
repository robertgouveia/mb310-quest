import { useState } from 'react';
import type { Item } from '../types';
import { objectiveById } from '../data/syllabus';
import { Mcq } from './puzzles/Mcq';
import { Sequence } from './puzzles/Sequence';
import { Match } from './puzzles/Match';
import { Bucket } from './puzzles/Bucket';
import { FormSim } from './puzzles/FormSim';
import { sfx } from '../engine/sound';
import { MessageBar } from './Fo';

const KIND_LABEL: Record<Item['kind'], string> = {
  mcq: 'Scenario', sequence: 'Sequence', match: 'Match', bucket: 'Build & sort', form: 'D365 screen',
};
const TIER_LABEL = ['', 'Recall', 'Apply', 'Scenario'];

/** Renders any item, handles feedback, then shows Continue. In exam mode feedback is hidden. */
export function Puzzle({ item, onDone, exam = false, tag }: { item: Item; onDone: (correct: boolean) => void; exam?: boolean; tag?: string }) {
  const [result, setResult] = useState<{ correct: boolean; detail: string } | null>(null);
  const submit = (correct: boolean, detail: string) => {
    setResult({ correct, detail });
    if (!exam) (correct ? sfx.correct : sfx.wrong)();
    if (exam) onDone(correct);
  };
  const props = { submitted: !!result && !exam, onSubmit: submit };
  const obj = objectiveById.get(item.objectiveId);

  return (
    <div className="puzzle">
      <div className="puzzle-meta">
        <span className="chip">{KIND_LABEL[item.kind]}</span>
        {!exam && <span className="chip tier">Level {item.tier} · {TIER_LABEL[item.tier]}</span>}
        {tag && <span className="chip echo">{tag}</span>}
        {!exam && <span className="obj" title={obj?.title}>{item.objectiveId} · {obj?.title}</span>}
      </div>
      <p className="prompt">{item.prompt}</p>
      {item.kind === 'mcq' && <Mcq key={item.id} item={item} {...props} />}
      {item.kind === 'sequence' && <Sequence key={item.id} item={item} {...props} />}
      {item.kind === 'match' && <Match key={item.id} item={item} {...props} />}
      {item.kind === 'bucket' && <Bucket key={item.id} item={item} {...props} />}
      {item.kind === 'form' && <FormSim key={item.id} item={item} {...props} />}

      {result && !exam && (
        <div className="feedback">
          <MessageBar type={result.correct ? 'success' : 'error'}>
            <div className="feedback-head">{result.correct ? 'Correct' : 'Not quite'} <span>{result.detail}</span></div>
            <p>{item.explanation}</p>
            <a href={item.source} target="_blank" rel="noreferrer">Read more on Microsoft Learn</a>
          </MessageBar>
          <button className="btn primary" autoFocus onClick={() => onDone(result.correct)}>Continue</button>
        </div>
      )}
    </div>
  );
}
