import { useMemo, useState } from 'react';
import { DndContext, closestCenter, PointerSensor, KeyboardSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove, verticalListSortingStrategy, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ReOrderDotsVertical16Regular, ArrowUp16Regular, ArrowDown16Regular } from '@fluentui/react-icons';
import type { SequenceItem } from '../../types';
import { shuffle } from '../../engine/mastery';
import type { PuzzleProps } from './types';

function Row({ id, text, idx, state, onMove, disabled }: { id: string; text: string; idx: number; state?: 'right' | 'wrong'; onMove: (d: -1 | 1) => void; disabled: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled });
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`seq-row ${isDragging ? 'dragging' : ''} ${state ?? ''}`}>
      <span className="seq-num">{idx + 1}</span>
      <span className="seq-grip" {...attributes} {...listeners} aria-label="Drag to reorder"><ReOrderDotsVertical16Regular /></span>
      <span className="seq-text">{text}</span>
      {!disabled && <span className="seq-arrows">
        <button onClick={() => onMove(-1)} aria-label="Move up"><ArrowUp16Regular /></button>
        <button onClick={() => onMove(1)} aria-label="Move down"><ArrowDown16Regular /></button>
      </span>}
    </div>
  );
}

export function Sequence({ item, submitted, onSubmit }: PuzzleProps<SequenceItem>) {
  const initial = useMemo(() => {
    let s = shuffle(item.steps.map((_, i) => String(i)));
    if (s.every((v, i) => v === String(i))) s = [...s.slice(1), s[0]]; // never start solved
    return s;
  }, [item.id]);
  const [order, setOrder] = useState(initial);
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  const onDragEnd = (e: DragEndEvent) => {
    if (!e.over || e.active.id === e.over.id) return;
    setOrder(o => arrayMove(o, o.indexOf(String(e.active.id)), o.indexOf(String(e.over!.id))));
  };
  const move = (i: number, d: -1 | 1) => setOrder(o => (i + d < 0 || i + d >= o.length ? o : arrayMove(o, i, i + d)));
  const check = () => {
    const right = order.filter((v, i) => v === String(i)).length;
    onSubmit(right === order.length, `${right} of ${order.length} steps in the right place`);
  };

  return (
    <div>
      <div className="hint">Drag the steps (or use the arrows) into the correct order, first step at the top.</div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <div className="seq">
            {order.map((id, i) => (
              <Row key={id} id={id} idx={i} text={item.steps[+id]} disabled={submitted}
                state={submitted ? (id === String(i) ? 'right' : 'wrong') : undefined} onMove={d => move(i, d)} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {submitted && order.some((v, i) => v !== String(i)) && (
        <div className="solution"><b>Correct order:</b><ol>{item.steps.map((s, i) => <li key={i}>{s}</li>)}</ol></div>
      )}
      {!submitted && <button className="btn primary" onClick={check}>Check order</button>}
    </div>
  );
}
