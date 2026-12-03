import { useMemo, useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, useDraggable, useDroppable, type DragEndEvent } from '@dnd-kit/core';
import type { BucketItem } from '../../types';
import { shuffle } from '../../engine/mastery';
import type { PuzzleProps } from './types';

const POOL = '__pool__';

function Card({ id, text, selected, state, onClick, disabled }: { id: string; text: string; selected: boolean; state?: string; onClick: () => void; disabled: boolean }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id, disabled });
  return (
    <button ref={setNodeRef} {...listeners} {...attributes} onClick={e => { e.stopPropagation(); onClick(); }}
      className={`bucket-card ${selected ? 'active' : ''} ${isDragging ? 'dragging' : ''} ${state ?? ''}`}
      style={transform ? { transform: `translate(${transform.x}px, ${transform.y}px)`, zIndex: 10 } : undefined}>
      {text}
    </button>
  );
}

function Zone({ id, title, children, onClick }: { id: string; title?: string; children: React.ReactNode; onClick: () => void }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div ref={setNodeRef} className={`bucket-zone ${id === POOL ? 'pool' : ''} ${isOver ? 'over' : ''}`} onClick={onClick}>
      {title && <div className="bucket-title">{title}</div>}
      <div className="bucket-cards">{children}</div>
    </div>
  );
}

export function Bucket({ item, submitted, onSubmit }: PuzzleProps<BucketItem>) {
  const cardOrder = useMemo(() => shuffle(item.cards.map((_, i) => String(i))), [item.id]);
  const [place, setPlace] = useState<Record<string, string>>({}); // card -> bucket
  const [sel, setSel] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const put = (card: string, zone: string) => {
    setPlace(p => { const n = { ...p }; if (zone === POOL) delete n[card]; else n[card] = zone; return n; });
    setSel(null);
  };
  const onDragEnd = (e: DragEndEvent) => { if (e.over) put(String(e.active.id), String(e.over.id)); };
  const zoneClick = (zone: string) => { if (sel && !submitted) put(sel, zone); };
  const check = () => {
    const right = item.cards.filter((c, i) => place[String(i)] === c.bucket).length;
    onSubmit(right === item.cards.length, `${right} of ${item.cards.length} cards in the right place`);
  };

  const cardsIn = (zone: string) => cardOrder.filter(c => (place[c] ?? POOL) === zone);
  const renderCard = (c: string) => (
    <Card key={c} id={c} text={item.cards[+c].text} selected={sel === c} disabled={submitted}
      state={submitted ? (place[c] === item.cards[+c].bucket ? 'right' : 'wrong') : undefined}
      onClick={() => { if (!submitted) setSel(s => (s === c ? null : c)); }} />
  );

  return (
    <div>
      <div className="hint">Drag each card into the right box, or click a card and then click a box.</div>
      <DndContext sensors={sensors} onDragEnd={onDragEnd}>
        {cardsIn(POOL).length > 0 && <Zone id={POOL} onClick={() => zoneClick(POOL)}>{cardsIn(POOL).map(renderCard)}</Zone>}
        <div className="bucket-grid" style={{ gridTemplateColumns: `repeat(${Math.min(item.buckets.length, 4)}, minmax(0, 1fr))` }}>
          {item.buckets.map(b => (
            <Zone key={b} id={b} title={b} onClick={() => zoneClick(b)}>{cardsIn(b).map(renderCard)}</Zone>
          ))}
        </div>
      </DndContext>
      {submitted && item.cards.some((c, i) => place[String(i)] !== c.bucket) && (
        <div className="solution"><b>Correct sorting:</b><ul>{item.buckets.map(b => (
          <li key={b}><b>{b}:</b> {item.cards.filter(c => c.bucket === b).map(c => c.text).join(' · ')}</li>))}</ul></div>
      )}
      {!submitted && <button className="btn primary" disabled={Object.keys(place).length < item.cards.length} onClick={check}>Check sorting</button>}
    </div>
  );
}
