// D365 Finance & Operations UI building blocks (action pane, form caption, FastTab sections, message bars).
import { useState, type ReactNode } from 'react';
import {
  ChevronDown20Regular, ChevronUp20Regular, Info20Filled, Warning20Filled, CheckmarkCircle20Filled, DismissCircle20Filled,
  BuildingBank20Regular, Book20Regular, Receipt20Regular, BuildingFactory20Regular, People20Regular,
  ArrowRepeatAll20Regular, Box20Regular, DataBarVertical20Regular, VehicleTruck20Regular, CalendarDate20Regular,
  Building20Regular, Trophy20Regular,
} from '@fluentui/react-icons';

export interface ActionDef { label: string; icon?: ReactNode; onClick?: () => void; disabled?: boolean }

/** Action pane: white bar, 8px radius, shadow4, 40px tall, accent-coloured icons. */
export function ActionPane({ actions, children }: { actions: ActionDef[]; children?: ReactNode }) {
  return (
    <div className="appBar" role="toolbar">
      {actions.map(a => (
        <button key={a.label} className="appBar-btn" disabled={a.disabled} onClick={a.onClick}>
          {a.icon && <span className="appBar-icon">{a.icon}</span>}<span>{a.label}</span>
        </button>
      ))}
      {children && <div className="appBar-right">{children}</div>}
    </div>
  );
}

/** "Standard view ⌄" + 24px/600 form caption. */
export function Caption({ view = 'Standard view', title, sub }: { view?: string; title: ReactNode; sub?: ReactNode }) {
  return (
    <div className="formHeader">
      <div className="viewSelector">{view} <ChevronDown20Regular /></div>
      <div className="formCaption">{title}</div>
      {sub && <div className="formSub">{sub}</div>}
    </div>
  );
}

/** FastTab section page: white card, 44px 16px/600 header with collapse chevron and optional summary. */
export function Section({ title, summary, children, collapsible = true, defaultOpen = true, className = '' }:
  { title: ReactNode; summary?: ReactNode; children: ReactNode; collapsible?: boolean; defaultOpen?: boolean; className?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className={`section-page ${className}`}>
      <div className="section-page-header">
        <button className="section-page-caption" onClick={() => collapsible && setOpen(o => !o)} aria-expanded={open}>
          <span>{title}</span>
          {summary && <span className="section-page-summary">{summary}</span>}
        </button>
        {collapsible && <button className="section-page-arrow" onClick={() => setOpen(o => !o)} aria-label={open ? 'Collapse' : 'Expand'}>
          {open ? <ChevronUp20Regular /> : <ChevronDown20Regular />}</button>}
      </div>
      {open && <div className="section-page-body">{children}</div>}
    </section>
  );
}

/** F&O message bar (info / warning / error / success). */
export function MessageBar({ type = 'info', children }: { type?: 'info' | 'warning' | 'error' | 'success'; children: ReactNode }) {
  const icon = { info: <Info20Filled />, warning: <Warning20Filled />, error: <DismissCircle20Filled />, success: <CheckmarkCircle20Filled /> }[type];
  return <div className={`messageBar messageBar-${type}`}><span className="messageBar-icon">{icon}</span><div>{children}</div></div>;
}

/** Fluent icon per act (stands in for the proprietary DynamicsSymbol font). */
export const ACT_ICON: Record<string, ReactNode> = {
  a1: <Building20Regular />, a2: <Book20Regular />, a3: <BuildingBank20Regular />, a4: <Receipt20Regular />,
  a5: <BuildingFactory20Regular />, a6: <People20Regular />, a7: <ArrowRepeatAll20Regular />, a8: <Box20Regular />,
  a9: <DataBarVertical20Regular />, a10: <VehicleTruck20Regular />, a11: <CalendarDate20Regular />, boss: <Trophy20Regular />,
};
