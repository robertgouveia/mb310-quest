// The Halcyon Rescue — story structure. Every one of the 108 study-guide objectives is
// assigned to exactly one mission here (checked by `npm run coverage` and the Coverage view).
import type { Act } from '../types';

export interface MissionPlan {
  id: string;
  actId: string;
  title: string;
  objectiveIds: string[];
}

export const acts: Act[] = [
  { id: 'a1', number: 1, department: 'Finance HQ', icon: '🏛️', title: 'Chart of accounts, ledgers & currencies',
    story: 'Halcyon\'s go-live collapsed because nobody can tell which department spent what. The CFO, Priya Okafor, hands you the keys to Finance HQ: rebuild the chart of accounts, the financial dimensions and the currency setup that everything else depends on.',
    missionIds: [] },
  { id: 'a2', number: 2, department: 'Journals Desk', icon: '📒', title: 'Journals, approvals & intercompany',
    story: 'The Journals Desk is drowning: duplicate vouchers, unapproved postings and intercompany entries that never balance. Senior accountant Tomás Reyes needs order restored before month end.',
    missionIds: [] },
  { id: 'a3', number: 3, department: 'Treasury', icon: '🏦', title: 'Cash & bank management',
    story: 'Treasurer Mei Lin can\'t reconcile a single bank account, and nobody knows how much cash Halcyon will have next week. Fix banks, payment formats, reconciliation and forecasting.',
    missionIds: [] },
  { id: 'a4', number: 4, department: 'Tax Office', icon: '🧾', title: 'Sales tax & withholding tax',
    story: 'The tax authority has sent a stern letter. Tax lead Grace Mensah needs sales tax and withholding tax set up properly — and the overdue settlement filed.',
    missionIds: [] },
  { id: 'a5', number: 5, department: 'Costing Floor', icon: '🏭', title: 'Cost management',
    story: 'Halcyon makes things, but nobody trusts the product costs. Plant controller Dev Patel needs costing methods, costing versions and the inventory close working.',
    missionIds: [] },
  { id: 'a6', number: 6, department: 'Sales & Collections', icon: '🤝', title: 'Accounts receivable, credit & collections',
    story: 'Customers are paying late, some aren\'t being invoiced at all, and credit limits are ignored. Credit manager Sam Okoro needs the whole order-to-cash cycle rebuilt.',
    missionIds: [] },
  { id: 'a7', number: 7, department: 'Subscriptions Wing', icon: '🔁', title: 'Subscription billing & deferrals',
    story: 'Halcyon has launched maintenance contracts, but revenue is being recognised all at once. Fix billing schedules and deferrals before the auditors arrive.',
    missionIds: [] },
  { id: 'a8', number: 8, department: 'Purchasing & Expenses', icon: '📦', title: 'Accounts payable & expense management',
    story: 'Suppliers are threatening to stop deliveries and staff expense claims sit in a shoebox. AP lead Hannah Novak needs vendors, invoice matching, payments and expenses sorted.',
    missionIds: [] },
  { id: 'a9', number: 9, department: 'Budget Office', icon: '📊', title: 'Budgeting & budget control',
    story: 'Departments overspend because budgets live in a spreadsheet. The board wants budgets in D365 with hard stops when funds run out.',
    missionIds: [] },
  { id: 'a10', number: 10, department: 'Asset Yard', icon: '🚜', title: 'Fixed assets',
    story: 'Machines, vans and buildings worth millions — and no fixed asset register. Build the asset setup and process the backlog of acquisitions, depreciation and disposals.',
    missionIds: [] },
  { id: 'a11', number: 11, department: 'Year-End War Room', icon: '🗓️', title: 'Periodic processes, reporting & consolidation',
    story: 'Everything comes together: close the year, revalue, settle, report and consolidate Halcyon\'s group of companies. Then face the Board.',
    missionIds: [] },
];

export const missionPlans: MissionPlan[] = [
  // Act 1 — 1.1 + 1.2
  { id: 'a1m1', actId: 'a1', title: 'Dimensions of the business', objectiveIds: ['1.1.1', '1.1.6'] },
  { id: 'a1m2', actId: 'a1', title: 'Building the chart', objectiveIds: ['1.1.2', '1.1.3', '1.1.4'] },
  { id: 'a1m3', actId: 'a1', title: 'Structures & advanced rules', objectiveIds: ['1.1.5'] },
  { id: 'a1m4', actId: 'a1', title: 'Money talks: currencies', objectiveIds: ['1.2.1', '1.2.2', '1.2.3'] },
  // Act 2 — 1.3
  { id: 'a2m1', actId: 'a2', title: 'Journal names, vouchers & descriptions', objectiveIds: ['1.3.1', '1.3.8'] },
  { id: 'a2m2', actId: 'a2', title: 'Controls, restrictions & approvals', objectiveIds: ['1.3.2', '1.3.3'] },
  { id: 'a2m3', actId: 'a2', title: 'Entries, Excel & batch', objectiveIds: ['1.3.9', '1.3.6', '1.3.10'] },
  { id: 'a2m4', actId: 'a2', title: 'Periodic, reversals & intercompany', objectiveIds: ['1.3.4', '1.3.7', '1.3.5'] },
  // Act 3 — 1.4
  { id: 'a3m1', actId: 'a3', title: 'Banks & payment formats', objectiveIds: ['1.4.1', '1.4.2', '1.4.7'] },
  { id: 'a3m2', actId: 'a3', title: 'Bank reconciliation', objectiveIds: ['1.4.3', '1.4.6'] },
  { id: 'a3m3', actId: 'a3', title: 'Forecasts, revaluation & netting', objectiveIds: ['1.4.4', '1.4.5', '1.4.8'] },
  // Act 4 — 1.6
  { id: 'a4m1', actId: 'a4', title: 'The sales tax framework', objectiveIds: ['1.6.1', '1.6.2'] },
  { id: 'a4m2', actId: 'a4', title: 'Calculate, settle & withhold', objectiveIds: ['1.6.5', '1.6.3', '1.6.4'] },
  // Act 5 — 1.7
  { id: 'a5m1', actId: 'a5', title: 'Item model groups & costing methods', objectiveIds: ['1.7.4', '1.7.3'] },
  { id: 'a5m2', actId: 'a5', title: 'Item groups, posting profiles & cost groups', objectiveIds: ['1.7.5', '1.7.1'] },
  { id: 'a5m3', actId: 'a5', title: 'Costing versions & inventory close', objectiveIds: ['1.7.2', '1.7.6'] },
  // Act 6 — 2.1 + 2.2
  { id: 'a6m1', actId: 'a6', title: 'Customers & posting profiles', objectiveIds: ['2.1.1', '2.1.9', '2.1.13', '2.1.7'] },
  { id: 'a6m2', actId: 'a6', title: 'Invoicing', objectiveIds: ['2.1.2', '2.1.3', '2.1.12', '2.1.11'] },
  { id: 'a6m3', actId: 'a6', title: 'Payments & charges', objectiveIds: ['2.1.4', '2.1.8', '2.1.5'] },
  { id: 'a6m4', actId: 'a6', title: 'Holds & AR revaluation', objectiveIds: ['2.1.6', '2.1.10'] },
  { id: 'a6m5', actId: 'a6', title: 'Credit management', objectiveIds: ['2.2.1', '2.2.7'] },
  { id: 'a6m6', actId: 'a6', title: 'Collections & aging', objectiveIds: ['2.2.2', '2.2.3', '2.2.6'] },
  { id: 'a6m7', actId: 'a6', title: 'Statements, letters, interest & write-offs', objectiveIds: ['2.2.4', '2.2.5', '2.2.9', '2.2.8'] },
  // Act 7 — 2.3
  { id: 'a7m1', actId: 'a7', title: 'Billing schedules & contract billing', objectiveIds: ['2.3.1', '2.3.2', '2.3.3'] },
  { id: 'a7m2', actId: 'a7', title: 'Revenue & expense deferrals', objectiveIds: ['2.3.4', '2.3.5', '2.3.6'] },
  // Act 8 — 3.1 + 3.2
  { id: 'a8m1', actId: 'a8', title: 'Vendors & approvals', objectiveIds: ['3.1.2', '3.1.6', '3.1.7'] },
  { id: 'a8m2', actId: 'a8', title: 'Invoices, matching & automation', objectiveIds: ['3.1.1', '3.1.3', '3.1.9'] },
  { id: 'a8m3', actId: 'a8', title: 'Invoice journals, charges & recurring invoices', objectiveIds: ['3.1.10', '3.1.5', '3.1.11'] },
  { id: 'a8m4', actId: 'a8', title: 'Payments & AP revaluation', objectiveIds: ['3.1.4', '3.1.12', '3.1.8'] },
  { id: 'a8m5', actId: 'a8', title: 'Expense management', objectiveIds: ['3.2.1', '3.2.2'] },
  // Act 9 — 4.1 + 4.2
  { id: 'a9m1', actId: 'a9', title: 'Basic budgeting', objectiveIds: ['4.1.1', '4.1.2', '4.1.3'] },
  { id: 'a9m2', actId: 'a9', title: 'Budget control', objectiveIds: ['4.2.1', '4.2.2'] },
  // Act 10 — 5.1 + 5.2
  { id: 'a10m1', actId: 'a10', title: 'Asset groups, attributes & parameters', objectiveIds: ['5.1.1', '5.1.3', '5.1.6'] },
  { id: 'a10m2', actId: 'a10', title: 'Books, posting & depreciation profiles', objectiveIds: ['5.1.4', '5.1.2', '5.1.5', '5.1.7'] },
  { id: 'a10m3', actId: 'a10', title: 'Acquisitions & asset budgets', objectiveIds: ['5.2.2', '5.2.3'] },
  { id: 'a10m4', actId: 'a10', title: 'Depreciation & derived books', objectiveIds: ['5.2.4', '5.2.7'] },
  { id: 'a10m5', actId: 'a10', title: 'Disposals, splits & transfers', objectiveIds: ['5.2.1', '5.2.5', '5.2.6'] },
  // Act 11 — 1.5
  { id: 'a11m1', actId: 'a11', title: 'Ledger calendar & closing workspace', objectiveIds: ['1.5.9', '1.5.4'] },
  { id: 'a11m2', actId: 'a11', title: 'Revaluation, settlement & year end', objectiveIds: ['1.5.8', '1.5.7', '1.5.1'] },
  { id: 'a11m3', actId: 'a11', title: 'Financial reports', objectiveIds: ['1.5.3', '1.5.6'] },
  { id: 'a11m4', actId: 'a11', title: 'Consolidation online', objectiveIds: ['1.5.5', '1.5.2'] },
];

for (const a of acts) a.missionIds = missionPlans.filter(m => m.actId === a.id).map(m => m.id);

export const actById = new Map(acts.map(a => [a.id, a]));
export const missionPlanById = new Map(missionPlans.map(m => [m.id, m]));
export const missionOfObjective = new Map(missionPlans.flatMap(m => m.objectiveIds.map(o => [o, m.id] as const)));

/** Global mission order (used for unlocking). */
export const missionOrder = missionPlans.map(m => m.id);
