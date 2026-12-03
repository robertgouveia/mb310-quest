import { Fragment, useState } from 'react';
import { Alert20Regular, Settings20Regular, QuestionCircle20Regular, Apps20Regular, ChevronRight12Regular, ChevronDown20Regular, CalendarLtr20Regular, Edit20Regular, Add20Regular, Delete20Regular, Save20Regular } from '@fluentui/react-icons';
import type { FormItem, FormField } from '../../types';
import { Section } from '../Fo';
import type { PuzzleProps } from './types';

const ACTION_ICON: Record<string, JSX.Element> = { Edit: <Edit20Regular />, New: <Add20Regular />, Delete: <Delete20Regular />, Save: <Save20Regular /> };

/** A simulated D365 F&O form built from the same shell parts as the app. Click the control the task asks for. */
export function FormSim({ item, submitted, onSubmit }: PuzzleProps<FormItem>) {
  const [sel, setSel] = useState<string[]>([]);
  const need = item.multi ? item.answer.length : 1;
  const crumbs = item.form.navPath.split('>').map(s => s.trim());

  const pick = (id: string) => {
    if (submitted) return;
    setSel(s => (s.includes(id) ? s.filter(x => x !== id) : item.multi ? [...s, id] : [id]));
  };
  const check = () => {
    const ok = item.multi
      ? sel.length === item.answer.length && sel.every(s => item.answer.includes(s))
      : sel.length === 1 && item.answer.includes(sel[0]);
    onSubmit(ok, ok ? 'Correct control' : 'Not the right control');
  };
  const state = (id: string) =>
    submitted ? (item.answer.includes(id) ? 'right' : sel.includes(id) ? 'wrong' : '') : sel.includes(id) ? 'sel' : '';

  const control = (f: FormField) => {
    switch (f.type) {
      case 'toggle': return <span className={`fo-toggle ${f.value === 'Yes' ? 'on' : ''}`}><i />{f.value ?? 'No'}</span>;
      case 'lookup': return <span className="fo-input">{f.value ?? ''}<span className="fo-caret"><ChevronDown20Regular /></span></span>;
      case 'date': return <span className="fo-input">{f.value ?? ''}<span className="fo-caret"><CalendarLtr20Regular /></span></span>;
      case 'button': return <span className="fo-btn">{f.label}</span>;
      default: return <span className="fo-input">{f.value ?? ''}</span>;
    }
  };

  return (
    <div>
      <div className="hint">Click the {item.multi ? `${need} controls` : 'control'} on the form that answer{item.multi ? '' : 's'} the task, then select Check.</div>
      <div className="fo">
        <div className="navigationBar">
          <span className="nb-waffle"><Apps20Regular /></span>
          <span className="nb-title">Finance and Operations</span>
          <span className="nb-crumbs">{crumbs.map((c, i) => <span key={i} style={{ display: 'inline-flex', alignItems: 'center' }}>{i > 0 && <ChevronRight12Regular />}<span style={{ padding: '0 4px' }}>{c}</span></span>)}</span>
          <span className="nb-right">
            <span className="nb-company">HAL</span>
            <span className="nb-icon"><Alert20Regular /></span>
            <span className="nb-icon"><Settings20Regular /></span>
            <span className="nb-icon"><QuestionCircle20Regular /></span>
            <span className="nb-avatar">GM</span>
          </span>
        </div>
        <div className="appBar">
          {(item.form.actions ?? ['Edit', 'New', 'Delete']).map(a => {
            const id = `action:${a}`;
            return <button key={a} className={`appBar-btn pick ${state(id)}`} onClick={() => pick(id)}>
              {ACTION_ICON[a] && <span className="appBar-icon">{ACTION_ICON[a]}</span>}<span>{a}</span></button>;
          })}
        </div>
        <div className="formHeader">
          <div className="viewSelector">Standard view <ChevronDown20Regular /></div>
          <div className="formCaption">{item.form.title}</div>
        </div>
        {item.form.tabs.map(t => {
          const fields = (
            <div className="fo-fields">
              {t.fields.map((f, i) => (
                <Fragment key={f.id}>
                  {f.group && f.group !== t.fields[i - 1]?.group && <div className="fo-group-caption">{f.group}</div>}
                  <button className={`fo-field ${state(f.id)}`} onClick={() => pick(f.id)}>
                    {f.type !== 'button' && <span className="fo-label">{f.label}</span>}
                    {control(f)}
                  </button>
                </Fragment>
              ))}
            </div>
          );
          // A tab without a name is the page header: plain fields under the caption, no FastTab frame.
          return t.name ? <Section key={t.name} title={t.name}>{fields}</Section> : <div key="header" className="fo-header">{fields}</div>;
        })}
      </div>
      {!submitted && <button className="btn primary" disabled={sel.length < need} onClick={check}>Check</button>}
    </div>
  );
}
