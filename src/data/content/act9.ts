// Act 9 - Budget Office (MB-310 objectives 4.1.1-4.1.3 and 4.2.1-4.2.2)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const BU = 'https://learn.microsoft.com/en-us/dynamics365/finance/budgeting';
const TB = 'https://learn.microsoft.com/en-us/training/modules/setup-use-basic-budgeting-finance';
const TC = 'https://learn.microsoft.com/en-us/training/modules/setup-use-budget-control-finance';

const U = {
  overview: `${BU}/basic-budgeting-overview-configuration`,
  register: `${BU}/budget-register-entries`,
  control: `${BU}/budget-control-overview-configuration`,
  funds: `${BU}/budget-funds-available`,
  calendars: `${BU}/fiscal-calendars-fiscal-years-periods`,
  trSetup: `${TB}/set-up-basic-budgeting`,
  trRegister: `${TB}/create-manage-budget-register-entries`,
  trWorkspace: `${TB}/use-workspace-inquiry-pages`,
  trInquiries: `${TB}/use-inquiries-reports`,
  trParams: `${TC}/parameters`,
  trFunds: `${TC}/funds-available`,
  trGroups: `${TC}/groups`,
  trActivate: `${TC}/activate-budget-control`,
  frGetStarted: 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-reporting-getting-started',
};

const pack: ContentPack = {
  actId: 'a9',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a9m1
    {
      missionId: 'a9m1',
      story:
        "Hannah Lindqvist, Head of FP&A: \"Every department keeps its budget in its own spreadsheet, and half of them were edited after the board signed them off. I want the approved budget inside D365, with a record of every change: who moved money from Marketing to Production, and why. Then I want to see budget against actual without exporting anything.\"",
      concepts: [
        {
          heading: 'Accounting basics: what a budget is',
          body:
            "A budget is the amount a company plans to spend (expense budget) or earn (revenue budget) for each account and department over a period, usually a fiscal year split into months.\n\nDuring the year, the actual amounts are posted to the general ledger. Comparing budget with actual shows a variance: spending above budget is an unfavourable variance, revenue above budget is favourable.\n\nBudgets change during the year. A **transfer** moves budget from one line to another without changing the total. A **revision** changes the total, for example when the board approves extra funds.",
        },
        {
          heading: 'Basic budgeting setup',
          body:
            "Start at Budgeting > Setup > Basic budgeting > Budgeting parameters: number sequence for budget register entries, Use rules for budget transfers, Default account structure and the budget journal (only when budget appropriation is on in General ledger parameters).\n\n- Dimensions for budgeting: pick all or a subset of the chart-of-accounts dimensions. Main account doesn't have to be one of them.\n- Budget models: one model for all budgets, or several (by type or region). A model can have submodels, for example one per department. A submodel can't have its own submodels.\n- Budget codes: identify the budget type of each entry and can carry a workflow.",
        },
        {
          heading: 'Budget codes, transfer rules and allocation terms',
          body:
            "Budget types on a budget code: **Original budget, Transfer, Revision, Encumbrance, Preencumbrance, Carry-forward budget**. Codes give an audit trail of every approved change. If a workflow is attached to a code, every entry using that code must finish the workflow before it can reach Completed.\n\nBudget transfer rules say which transfers are allowed without approval, for example within one department. Turn on **Use rules for budget transfers** first. A Transfer-type entry that breaks the rules doesn't update budget balances unless a workflow approves it.\n\nBudget allocation terms split an amount across dimension values by percentage. Period allocation keys spread it across periods.",
        },
        {
          heading: 'Budget register entries',
          body:
            "Go to Budgeting > Budget register entry. The header holds the budget model, budget code and optional reason code. The lines (budget account entries) hold date, account structure, dimension values, amount, amount type and currency.\n\n- Select **Update budget balances** to complete the entry. Status changes from Draft to Completed.\n- A Completed entry can't be reopened. To correct it, create a new entry.\n- Transfer: negative line on the source, positive line on the destination, same total.\n- Allocate across periods or Allocate to dimensions creates a reversal of the original line plus the new lines.\n- Bulk loads: Open in Excel, or the Budget Account Entries data entity with Set based processing.",
        },
        {
          heading: 'Budget vs actual',
          body:
            "- **Ledger budgets and forecasts** workspace: the Expense over budget and Revenue under budget tabs show dimension combinations missing or nearing their targets. Configure my workspace sets the threshold % and dimension sets. Unit managers shows who is responsible, based on the Department manager field on the operating unit.\n- **Actual vs budget** inquiry: select a line, then Period balances to see amounts per fiscal period. Drill to Budget account entries or General journal entries.\n- The budget amount there is the sum of expense and revenue budget for the dimension value; the actual is the sum of posted debits and credits.\n- Financial reporting includes an **Actual vs Budget - Default** report.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon FY budget',
        body:
          "Halcyon UK creates budget model HAL-FY and budget codes ORIG (Original budget), XFER (Transfer, workflow attached) and REV (Revision).\n\nHannah enters an ORIG register entry: 618100 Travel, Department = SALES, GBP 120,000, amount type Expense, dated 1 January. She selects Allocate across periods with a monthly key: the GBP 120,000 line is reversed and 12 lines of GBP 10,000 are created. Update budget balances sets the entry to Completed.\n\nIn June, Sales needs GBP 5,000 more travel and Marketing has spare. An XFER entry is created: Travel / MKTG -5,000 and Travel / SALES +5,000. Because XFER has a workflow, the entry goes to Hannah for approval before balances change.\n\nActual vs budget for SALES travel to June: budget 65,000, actual 61,200, so 3,800 is still available.",
      },
      learnLinks: [
        { title: 'Budgeting overview', url: U.overview },
        { title: 'Create budget register entries', url: U.register },
        { title: 'Training: Set up basic budgeting', url: U.trSetup },
        { title: 'Training: Create and manage budget register entries', url: U.trRegister },
        { title: 'Training: Use workspace and inquiry pages to track budget vs. actuals', url: U.trWorkspace },
        { title: 'Training: Use inquiries and reports for budget analysis', url: U.trInquiries },
        { title: 'Get started with financial reporting (default reports)', url: U.frGetStarted },
      ],
    },
    // ------------------------------------------------------------ a9m2
    {
      missionId: 'a9m2',
      story:
        "Hannah Lindqvist: \"Seeing the overspend after the fact isn't enough. The board wants a hard stop: when Production's maintenance budget is gone, nobody can confirm another purchase order. Except me, in an emergency, and I want every override visible. Oh, and this must start cleanly on 1 January.\"",
      concepts: [
        {
          heading: 'Accounting basics: commitments',
          body:
            "Money is committed before it's spent. A purchase requisition is an early intention to spend; this reservation is a **pre-encumbrance**. An approved purchase order is a firm commitment, an **encumbrance**. The vendor invoice is the **actual expenditure**.\n\nBudget control checks each document against **budget funds available**: roughly, the budget minus actuals minus whatever commitments you choose to count. Counting requisitions and purchase orders stops two people spending the same pound.",
        },
        {
          heading: 'Budget cycle and parameters',
          body:
            "1. Define a **budget cycle time span** (start and end periods). It can span fiscal years.\n2. Open Budgeting > Setup > Budget control > Budget control configuration.\n3. **Define parameters**: the budget control dimensions (all or a subset of the budgeting dimensions), the default interval (Fiscal year, Fiscal year to date, Fiscal period, Quarterly), a default budget manager and a budget threshold %. These defaults are copied to new rules and groups, which can override them.\n4. **Assign budget models** to the time span. Only one model per time span, and a model with submodels can't be used.",
        },
        {
          heading: 'Funds available, documents and rules',
          body:
            "- **Budget funds available**: the formula. With the Only track amounts in the budget funds available calculation feature, selections must align: pre-encumbrances need encumbrances and actual expenditures; encumbrances need actual expenditures. Leave Unposted actual expenditures cleared for performance.\n- **Documents and journals**: which documents are checked, per line or per document. Purchase orders need Budget reservations for encumbrances; requisitions need pre-encumbrances.\n- **Define budget control rules**: dimension ranges to control, such as Department = Sales, Cost center = *. A rule with empty criteria controls every combination. Rules can't overlap.\n- **Select main accounts**: used when Main account isn't a control dimension.",
        },
        {
          heading: 'Over-budget permissions and budget groups',
          body:
            "Over-budget options per user group:\n- **Allow over budget processing**: members get a warning and continue; non-members get an error and are blocked.\n- **Prevent processing at over budget threshold**: allowed up to the budget threshold %, then blocked.\n- **Prevent over budget processing**: blocked as soon as funds run out; no tolerance.\n\n**Budget groups** pool budgets for a second check. A combination found in a rule and a group is checked twice, but only if the rule's over-budget option is set to Perform budget group check when budget funds are not available. **Define message levels** suppresses warnings (not errors) for chosen user groups.",
        },
        {
          heading: 'Activating budget control',
          body:
            "On the **Activate budget control** tab you turn budget control on and activate the draft. Two separate things:\n- **Active** configuration: its rules are the ones that apply.\n- **Turn on / Turn off**: whether checks actually run. Turned off means no checks, even with an Active configuration, and Perform budget check validates nothing.\n\nExam gotchas:\n- Turn on at the **start of a budget cycle**. Entries posted before turning on are ignored by budget control, so update the opening budget balances after you turn it on.\n- Don't turn it off mid-year: activity isn't recorded and relieving amounts go wrong.\n- Allocation terms aren't supported with budget control.\n- Changing the funds formula mid-cycle doesn't affect documents that already passed.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon maintenance budget',
        body:
          "Budget cycle FY2027 (January-December). Control dimensions: Department and Main account. Interval: Fiscal year to date. Rule: Department = PROD, Main account = 6* with budget threshold 100%.\n\nFunds available = Original budget + Transfers + Revisions - Actual expenditures - Encumbrances - Pre-encumbrances.\n\nPROD maintenance year-to-date: budget GBP 50,000, invoices 38,000, open POs 9,000, requisitions 2,000. Funds available = 50,000 - 38,000 - 9,000 - 2,000 = 1,000.\n\nA buyer enters a GBP 1,500 PO. The rule uses Prevent over budget processing for the Buyers group, so the PO is blocked. Hannah's group has Allow over budget processing: she confirms it with a warning, then posts a Transfer of GBP 500 from MKTG to fix the shortfall. Budget control was turned on and activated on 1 January, before the original budget entry was updated.",
      },
      learnLinks: [
        { title: 'Budget control overview', url: U.control },
        { title: 'Budget funds available', url: U.funds },
        { title: 'Fiscal calendars, fiscal years, and periods (budget cycle time spans)', url: U.calendars },
        { title: 'Training: Set up budget control parameters', url: U.trParams },
        { title: 'Training: Budget funds available', url: U.trFunds },
        { title: 'Training: Budget groups', url: U.trGroups },
        { title: 'Training: Activate budget control', url: U.trActivate },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 4.1.1 Budgeting components
    {
      id: 'a9-001',
      kind: 'mcq',
      objectiveId: '4.1.1',
      tier: 1,
      prompt: 'Which budget type do you select on a budget code used to move budget from one department to another without changing the total budget?',
      options: ['Original budget', 'Transfer', 'Revision', 'Carry-forward budget'],
      answer: [1],
      explanation:
        'A Transfer budget code decreases some dimension values and increases others by the same amount. Original budget records the first approved budget, Revision changes the total, and Carry-forward budget brings amounts into a new cycle.',
      source: U.overview,
    },
    {
      id: 'a9-002',
      kind: 'mcq',
      objectiveId: '4.1.1',
      tier: 3,
      prompt:
        'Halcyon wants transfers between main accounts inside the Sales department to update budget balances immediately, but transfers into or out of Sales must be approved by Hannah. What should you configure? (Choose two.)',
      options: [
        'Select Use rules for budget transfers on the Budgeting parameters page and define budget transfer rules that allow transfers within Sales.',
        'Attach a budgeting workflow to the Transfer budget code so rule violations can be approved.',
        'Create a budget allocation term that splits transfers between Sales and other departments.',
        'Create a separate budget model for Sales with a submodel per main account.',
        'Set the Budget journal field on Budgeting parameters.',
      ],
      answer: [0, 1],
      explanation:
        'Transfer rules only apply when Use rules for budget transfers is on; a Transfer entry that breaks the rules does not update balances unless workflow approval is granted, so a workflow on the Transfer code gives Hannah the approval step. Allocation terms split amounts by percentage, submodels classify budgets, and the budget journal relates to budget appropriation, none of which control transfers.',
      source: U.trSetup,
    },
    {
      id: 'a9-003',
      kind: 'mcq',
      objectiveId: '4.1.1',
      tier: 2,
      prompt: 'Which statements about budget models are true? (Choose two.)',
      options: [
        'A budget model used as a submodel cannot contain its own submodels.',
        'If you use budget control, you cannot use a budget model that has submodels.',
        'Each budget register entry can reference several budget models.',
        'A legal entity can have only one budget model.',
        'Submodels are attached on the Budget codes page.',
      ],
      answer: [0, 1],
      explanation:
        'Submodels are one level deep, and budget control does not support models that have submodels. You can have as many models as you need, a budget register entry header selects one model, and submodels are attached on the Submodel FastTab of the Budget models page, not on budget codes.',
      source: U.trSetup,
    },
    {
      id: 'a9-004',
      kind: 'sequence',
      objectiveId: '4.1.1',
      tier: 2,
      prompt: 'Put the basic budgeting setup steps for Halcyon UK in a sensible order before the first budget register entry is created.',
      steps: [
        'On Budgeting parameters, set the budget register entry number sequence and the transfer rule option.',
        'On Dimensions for budgeting, select the financial dimensions that hold budget amounts.',
        'Create the budget model HAL-FY.',
        'Create budgeting workflows for transfers and revisions.',
        'Create budget codes for each budget type and attach the workflows.',
        'Define budget transfer rules for transfers that need no approval.',
      ],
      explanation:
        'Microsoft starts budgeting setup on the Budgeting parameters page, then dimensions, models and codes. Workflows must exist before they can be attached to budget codes, and transfer rules only work once Use rules for budget transfers is selected on the parameters page.',
      source: U.overview,
    },
    {
      id: 'a9-005',
      kind: 'match',
      objectiveId: '4.1.1',
      tier: 1,
      prompt: 'Match each budgeting component to its purpose.',
      pairs: [
        { left: 'Budget model', right: 'Classifies budgets, for example one per year or region, and can hold submodels' },
        { left: 'Budget code', right: 'Identifies the budget type of an entry and any workflow it must pass' },
        { left: 'Budget allocation term', right: 'Splits an amount across financial dimension values by percentage' },
        { left: 'Period allocation key', right: 'Spreads an amount across fiscal periods' },
        { left: 'Budget transfer rule', right: 'Defines which transfers can update balances without approval' },
      ],
      explanation:
        'Models classify budgets, codes record the type of change and drive workflow, allocation terms work across dimension values and period allocation keys across periods. Transfer rules control which Transfer-type entries can complete without workflow approval.',
      source: U.register,
    },
    {
      id: 'a9-006',
      kind: 'bucket',
      objectiveId: '4.1.1',
      tier: 2,
      prompt: 'Sort each setting to the page where you configure it.',
      buckets: ['Budgeting parameters', 'Budget codes', 'Budget models'],
      cards: [
        { text: 'Use rules for budget transfers', bucket: 'Budgeting parameters' },
        { text: 'Default account structure', bucket: 'Budgeting parameters' },
        { text: 'Number sequence for budget register entries', bucket: 'Budgeting parameters' },
        { text: 'Budget type, such as Revision', bucket: 'Budget codes' },
        { text: 'Workflow that entries must complete', bucket: 'Budget codes' },
        { text: 'Submodel FastTab', bucket: 'Budget models' },
      ],
      explanation:
        'Budgeting parameters hold module-wide settings such as the transfer rule switch, account structure defaulting and number sequences. Budget codes carry the budget type and workflow, while the Submodel FastTab belongs to the Budget models page.',
      source: U.trSetup,
    },
    {
      id: 'a9-007',
      kind: 'form',
      objectiveId: '4.1.1',
      tier: 2,
      prompt:
        'Halcyon defined budget transfer rules, but transfers that break them still update budget balances. Which setting has been missed?',
      form: {
        navPath: 'Budgeting > Setup > Basic budgeting > Budgeting parameters',
        title: 'Budgeting parameters',
        actions: [],
        tabs: [
          {
            name: 'Budget',
            fields: [
              { id: 'budget_cash_flow_forecast_period_allocation_key', label: 'Allocation key', type: 'text' },
              { id: 'budget_is_allow_transfer_rule_enabled', label: 'Use rules for budget transfers', type: 'toggle' },
              { id: 'budget_group_display_legacy_budget_analysis', label: 'Display legacy budget analysis inquiry', type: 'toggle' },
              { id: 'budget_group_derive_account_structure_from_combination', label: 'Default account structure', type: 'toggle' },
              { id: 'budget_parameters_ledger_journal_name', label: 'Budget journal', type: 'text' },
            ],
          },
        ],
      },
      answer: ['budget_is_allow_transfer_rule_enabled'],
      explanation:
        'Transfer rules are ignored unless Use rules for budget transfers is selected. Allocation key affects how budget amounts flow to cash flow forecasts, Default account structure only fills the structure on lines, and Budget journal relates to budget appropriation.',
      source: U.overview,
    },
    {
      id: 'a9-008',
      kind: 'form',
      objectiveId: '4.1.1',
      tier: 1,
      prompt: 'You are creating budget code XFER for budget transfers that need Hannah\'s approval. Which field makes this code a transfer code?',
      form: {
        navPath: 'Budgeting > Setup > Basic budgeting > Budget codes',
        title: 'Budget codes',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'code_grid_name', label: 'Budget code', type: 'text', value: 'XFER' },
              { id: 'code_grid_description', label: 'Description', type: 'text' },
              { id: 'code_grid_budget_transaction_type', label: 'Budget type', type: 'lookup' },
              { id: 'code_grid_is_default', label: 'Set as default code', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['code_grid_budget_transaction_type'],
      explanation:
        'The Budget type (Original budget, Transfer, Revision and so on) determines how entries using the code behave, including whether transfer rules apply. Set as default code only makes it the default for new entries, and the code and description are just identifiers.',
      source: U.trSetup,
    },

    // ================================================= 4.1.2 Budget register entries
    {
      id: 'a9-009',
      kind: 'mcq',
      objectiveId: '4.1.2',
      tier: 1,
      prompt: 'A budget register entry has status Completed and contains a wrong amount. How do you correct it?',
      options: [
        'Reopen the entry and edit the line.',
        'Create a new budget register entry for the adjustment.',
        'Delete the entry from the Completed entries list.',
        'Reverse the entry from the Voucher transactions page.',
      ],
      answer: [1],
      explanation:
        'Updating budget balances sets the entry to Completed and it cannot be reopened, so adjustments are made with a new entry. Completed entries cannot be edited or deleted, and budget register entries are not general ledger vouchers.',
      source: U.overview,
    },
    {
      id: 'a9-010',
      kind: 'mcq',
      objectiveId: '4.1.2',
      tier: 3,
      prompt:
        'Halcyon\'s FP&A tool produces 40,000 budget lines a year in a third-party system. Hannah wants the fastest supported way to load them into D365. What do you recommend?',
      options: [
        'Use the Budget Account Entries data entity in Data management with Set based processing turned on.',
        'Type each line on the Budget register entries page.',
        'Use the Generate budget register entry periodic process.',
        'Post the lines as a general journal with a Budget posting layer.',
      ],
      answer: [0],
      explanation:
        'Microsoft recommends the Budget Account Entries data entity with Set based processing for large imports. Manual entry does not scale, Generate budget register entry only works from Budget planning data, and budgets are not posted through general journals.',
      source: U.overview,
    },
    {
      id: 'a9-011',
      kind: 'sequence',
      objectiveId: '4.1.2',
      tier: 2,
      prompt: 'Hannah moves GBP 5,000 of travel budget from Marketing to Sales. Put the steps of the budget transfer in order.',
      steps: [
        'Go to Budgeting > Budget register entry and create an entry.',
        'Select the budget model and a budget code of the Transfer budget type.',
        'Add a line for Travel / Marketing with an amount of -5,000.',
        'Add a line for Travel / Sales with an amount of +5,000.',
        'Select Update budget balances.',
        'If the Transfer code has a workflow, the entry is submitted for approval; otherwise select OK.',
      ],
      explanation:
        'A transfer uses a Transfer-type budget code, a negative line on the source and a positive line of the same total on the destination. The system does not create the offset for you. Update budget balances either completes the entry or, with a workflow on the code, sends it for approval.',
      source: U.register,
    },
    {
      id: 'a9-012',
      kind: 'sequence',
      objectiveId: '4.1.2',
      tier: 1,
      prompt: 'Put the steps to create an original budget register entry in the correct order.',
      steps: [
        'Go to Budgeting > Budget register entry and create an entry.',
        'On the Budget register entry FastTab, select the budget model and budget code.',
        'In Budget account entries, select Add line and enter the date.',
        'Select the account structure and enter the financial dimension values.',
        'Enter the amount, amount type and currency.',
        'Select Update budget balances and then OK.',
      ],
      explanation:
        'The header (model and code) comes first because a workflow on the code may apply. Each line needs a date, which decides the period, then the account structure, dimensions, amount, amount type and currency. Update budget balances completes the entry.',
      source: U.register,
    },
    {
      id: 'a9-013',
      kind: 'sequence',
      objectiveId: '4.1.2',
      tier: 2,
      prompt: 'Halcyon budgets GBP 90,000 for IT support and wants it split by department using a predefined percentage. Order the steps.',
      steps: [
        'Create a budget register entry and select the budget model and budget code.',
        'Add a line with the date, account structure, dimension values, amount and amount type.',
        'Save the line.',
        'Select Allocate to dimensions, choose the budget allocation term and select Allocate.',
        'Verify the reversal line and the new allocated lines in Budget account entries.',
        'Select Update budget balances.',
      ],
      explanation:
        'The line must be saved before it can be allocated. Allocate to dimensions uses a budget allocation term and creates a reversal of the original line plus new lines per dimension value. Balances are updated only after you check the result.',
      source: U.register,
    },
    {
      id: 'a9-014',
      kind: 'match',
      objectiveId: '4.1.2',
      tier: 2,
      prompt: 'Match each requirement to the way you would create the budget register entries.',
      pairs: [
        { left: 'A few manual adjustments mid-year', right: 'Enter them on the Budget register entries page' },
        { left: 'Finance staff want to key the budget in a spreadsheet', right: 'Open in Excel on the Budget register entries page' },
        { left: 'Bulk load from a third-party system', right: 'Budget Account Entries data entity with Set based processing' },
        { left: 'Budget prepared in Budget planning', right: 'Generate budget register entry periodic process' },
      ],
      explanation:
        'Microsoft lists these four routes. The data entity with set-based processing suits large volumes, the Excel template suits spreadsheet users, and Generate budget register entry converts budget plans into register entries.',
      source: U.overview,
    },
    {
      id: 'a9-015',
      kind: 'form',
      objectiveId: '4.1.2',
      tier: 2,
      prompt:
        'Hannah entered a single annual rent budget line of GBP 240,000 and wants it spread over the twelve periods using a period allocation key. Which button does she select?',
      form: {
        navPath: 'Budgeting > Budget register entry',
        title: 'Budget register entry',
        actions: ['New', 'Delete', 'Open in Excel', 'Workflow', 'Update budget balances', 'Transfer balances', 'Set up', 'Budget models'],
        tabs: [
          {
            name: 'Budget register entry',
            fields: [
              { id: 'select_budget_transaction_code', label: 'Budget code', type: 'lookup', group: 'Select' },
            ],
          },
          {
            name: 'Budget account entries',
            fields: [
              { id: 'allocate_by_period_button_lines_actions', label: 'Allocate across periods', type: 'button' },
              { id: 'allocate_by_term_button_lines_actions', label: 'Allocate to dimensions', type: 'button' },
              { id: 'budget_line_grid_date', label: 'Date', type: 'date' },
              { id: 'budget_line_grid_account_structure', label: 'Account structure', type: 'text' },
              { id: 'budget_line_grid_budget_segmented_entry', label: 'Dimension values', type: 'lookup' },
              { id: 'budget_line_grid_amount', label: 'Amount', type: 'number', value: '240,000.00' },
              { id: 'budget_line_grid_currency', label: 'Currency', type: 'text', value: 'GBP' },
            ],
          },
        ],
      },
      answer: ['allocate_by_period_button_lines_actions'],
      explanation:
        'Allocate across periods uses a period allocation key to spread the line over fiscal periods. Allocate to dimensions uses a budget allocation term to split by dimension values, and Update budget balances would complete the entry with the single annual line.',
      source: U.register,
    },
    {
      id: 'a9-016',
      kind: 'match',
      objectiveId: '4.1.2',
      tier: 2,
      prompt:
        'The Budget register entries defaulting of amount type feature is on. Match each main account type on a new budget line to the amount type that defaults.',
      pairs: [
        { left: 'Expense main account', right: 'Expense' },
        { left: 'Revenue main account', right: 'Revenue' },
        { left: 'Asset main account', right: 'Expense (all other types)' },
        { left: 'Liability main account', right: 'Expense (as for any non-revenue type)' },
      ],
      explanation:
        'With the feature on, lines default to Revenue only for Revenue main accounts and to Expense for Expense accounts and every other account type. Without the feature, Expense was always the default.',
      source: U.overview,
    },

    // ================================================= 4.1.3 Budget vs actual
    {
      id: 'a9-017',
      kind: 'mcq',
      objectiveId: '4.1.3',
      tier: 1,
      prompt: 'In the Ledger budgets and forecasts workspace, which tabs give a quick view of dimension combinations that are missing their targets?',
      options: [
        'Expense over budget and Revenue under budget',
        'Budget control errors and Budget control warnings',
        'Draft entries and Completed entries',
        'Budget plans and Budget forecasts',
      ],
      answer: [0],
      explanation:
        'Expense over budget and Revenue under budget show combinations that are over, or approaching, the threshold. Budget control errors and warnings is a separate page, Draft and Completed are register entry lists, and forecasts are for Budget planning users.',
      source: U.trWorkspace,
    },
    {
      id: 'a9-018',
      kind: 'mcq',
      objectiveId: '4.1.3',
      tier: 3,
      prompt:
        'Hannah selects Unit managers in the workspace for the over-budget Operations department, but no manager appears. Where should you fix this?',
      options: [
        'The Department manager field on the Organization units page for Operations.',
        'The Budget manager field on the budget control parameters.',
        'The Owner field on the main account legal entity override.',
        'The workflow on the Original budget code.',
      ],
      answer: [0],
      explanation:
        'Unit managers is driven by the Department manager field on the operating unit. The default budget manager in budget control is a different setting used for rules and groups, and main account owners or budget code workflows do not feed this view.',
      source: U.trWorkspace,
    },
    {
      id: 'a9-019',
      kind: 'mcq',
      objectiveId: '4.1.3',
      tier: 2,
      prompt:
        'On the Actual vs budget inquiry, Hannah wants to see the Sales travel budget and actuals for each fiscal period, then the ledger transactions behind the actual. Which options does she use? (Choose two.)',
      options: [
        'Period balances',
        'General journal entries',
        'Update budget balances',
        'Allocate across periods',
        'Budget control statistics by period',
      ],
      answer: [0, 1],
      explanation:
        'Period balances spreads budget and actual across fiscal periods, and General journal entries opens the ledger transactions in the actual amount. Update budget balances and Allocate across periods belong to register entries, and the budget control statistics page is a budget control inquiry.',
      source: U.trWorkspace,
    },
    {
      id: 'a9-020',
      kind: 'match',
      objectiveId: '4.1.3',
      tier: 2,
      prompt: 'Match each budget analysis tool to what it shows.',
      pairs: [
        { left: 'Actual vs budget inquiry', right: 'Budget amounts against posted debits and credits for selected dimension values' },
        { left: 'Configure my workspace', right: 'Personal threshold percentage and dimension sets for the workspace tabs' },
        { left: 'Budget control statistics', right: 'Budget balances for a budget cycle and budget model' },
        { left: 'Budget register entries list pages', right: 'Draft and Completed entries, including entries submitted to workflow' },
      ],
      explanation:
        'The inquiry compares budget and actual for dimension values, Configure my workspace personalises the workspace tabs, and Budget control statistics shows balances by cycle and model. The register entry list pages are split into Draft and Completed and show workflow status.',
      source: U.trInquiries,
    },
    {
      id: 'a9-021',
      kind: 'bucket',
      objectiveId: '4.1.3',
      tier: 2,
      prompt: 'Sort each feature into where you find it.',
      buckets: ['Ledger budgets and forecasts workspace', 'Actual vs budget inquiry'],
      cards: [
        { text: 'Expense over budget tab', bucket: 'Ledger budgets and forecasts workspace' },
        { text: 'Unit managers', bucket: 'Ledger budgets and forecasts workspace' },
        { text: 'Configure my workspace', bucket: 'Ledger budgets and forecasts workspace' },
        { text: 'Queue of unconfirmed purchase orders with budget check errors', bucket: 'Ledger budgets and forecasts workspace' },
        { text: 'Period balances', bucket: 'Actual vs budget inquiry' },
        { text: 'Drill-through to Budget account entries', bucket: 'Actual vs budget inquiry' },
        { text: 'Drill-through to General journal entries', bucket: 'Actual vs budget inquiry' },
      ],
      explanation:
        'The workspace gives the overview: exception tabs, unit managers, personal configuration and, with budget control on purchase orders, the queue of unconfirmed POs. The Actual vs budget inquiry is where you drill into period balances, budget account entries and journal entries.',
      source: U.trWorkspace,
    },
    {
      id: 'a9-022',
      kind: 'form',
      objectiveId: '4.1.3',
      tier: 1,
      prompt: 'On the Actual vs. budget inquiry, which button shows the budget and actual amounts spread across fiscal periods for the selected line?',
      form: {
        navPath: 'Budgeting > Inquiries and reports > Actual vs budget',
        title: 'Actual vs. budget',
        actions: ['Apply parameters', 'Period balances', 'Budget account entries', 'General journal entries'],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'dimension_focus', label: 'Financial dimension set', type: 'text' },
              { id: 'budget_model_id', label: 'Budget model', type: 'text' },
              { id: 'budget_transaction_status', label: 'Budget register entry status', type: 'lookup' },
              { id: 'start_date', label: 'Start date', type: 'date' },
              { id: 'end_date', label: 'End date', type: 'date' },
            ],
          },
          {
            name: 'Results',
            fields: [
              { id: 'budget_tmp_balances_actuals_dimension_focus', label: 'Dimension values', type: 'text' },
              { id: 'budget_tmp_balances_actuals_revised_amount', label: 'Revised budget', type: 'number' },
              { id: 'budget_tmp_balances_actuals_ledger_amount', label: 'Actual amount', type: 'number' },
              { id: 'budget_tmp_balances_actuals_variance', label: 'Variance amount', type: 'number' },
            ],
          },
        ],
      },
      answer: ['action:Period balances'],
      explanation:
        'Period balances spreads budget and actual across fiscal periods. Budget account entries drills into the register entry lines behind the budget, and General journal entries opens the ledger transactions behind the actual.',
      source: U.trWorkspace,
    },

    // ================================================= 4.2.1 Budget control configuration
    {
      id: 'a9-023',
      kind: 'mcq',
      objectiveId: '4.2.1',
      tier: 2,
      prompt:
        'A budget control rule uses Prevent processing at over budget threshold with a budget threshold of 110%. The budget is GBP 100,000. Which spending totals are allowed? (Choose two.)',
      options: ['GBP 105,000', 'GBP 109,000', 'GBP 111,000', 'GBP 120,000'],
      answer: [0, 1],
      explanation:
        'This option tolerates spending up to the threshold, here GBP 110,000, and blocks once it is exceeded. So 105,000 and 109,000 pass while 111,000 and 120,000 are blocked. Prevent over budget processing would have blocked anything above 100,000.',
      source: U.control,
    },
    {
      id: 'a9-024',
      kind: 'mcq',
      objectiveId: '4.2.1',
      tier: 3,
      prompt:
        'The Only track amounts in the budget funds available calculation feature is on. Halcyon selects Budget reservations for preencumbrances in Budget funds available. Which options must also be selected before the configuration can be activated? (Choose two.)',
      options: [
        'Budget reservations for encumbrances',
        'Actual expenditures',
        'Unposted actual expenditures',
        'Budget reservations for unconfirmed preencumbrances',
        'Preliminary budget',
      ],
      answer: [0, 1],
      explanation:
        'With this feature on, pre-encumbrances require encumbrances and actual expenditures, otherwise activation fails. Unposted actual expenditures is not required, and Microsoft recommends leaving it cleared because it is slow; unconfirmed pre-encumbrances and preliminary budget are optional.',
      source: U.funds,
    },
    {
      id: 'a9-025',
      kind: 'mcq',
      objectiveId: '4.2.1',
      tier: 3,
      prompt:
        'Halcyon only wants budget control on the Production department, but after activation every department\'s purchase orders are budget checked. What is the most likely cause?',
      options: [
        'The Define budget control rules tab contains a rule with empty criteria.',
        'The default interval is Fiscal year instead of Fiscal period.',
        'Define message levels has no user groups.',
        'The budget threshold is 100%.',
      ],
      answer: [0],
      explanation:
        'A rule with empty criteria turns on budget control for all dimension combinations with controllable main account types. The interval, message levels and threshold change how checks behave or are reported, but not which combinations are checked.',
      source: U.control,
    },
    {
      id: 'a9-026',
      kind: 'mcq',
      objectiveId: '4.2.1',
      tier: 2,
      prompt:
        'Halcyon defines a budget group that pools all Production cost centres for a secondary budget check. Rule checks run, but the group check never happens. What must be set?',
      options: [
        'Set the rule\'s over-budget option to Perform budget group check when budget funds are not available.',
        'Add the budget group to the Assign budget models tab.',
        'Select Budget groups on the Documents and journals tab.',
        'Clear Main account from the budget control dimensions.',
      ],
      answer: [0],
      explanation:
        'The secondary group check only runs when the over-budget setting on the rule is Perform budget group check when budget funds are not available; Prevent budget group check skips it. Budget models, documents and main accounts are unrelated to whether group checks run.',
      source: U.trGroups,
    },
    {
      id: 'a9-027',
      kind: 'mcq',
      objectiveId: '4.2.1',
      tier: 3,
      prompt:
        'Halcyon uses budget control and wants to distribute shared IT costs to departments automatically on purchase orders by percentage. What should you tell them?',
      options: [
        'Allocation terms are not supported when budget control is enabled.',
        'Attach a budget allocation term to the budget control rule.',
        'Use budget groups to allocate the cost.',
        'Select the allocation term on the Documents and journals tab.',
      ],
      answer: [0],
      explanation:
        'Budget control needs to know every accounting distribution before posting, so allocation terms are not supported with it. Budget groups pool budget for a second check; they do not allocate costs, and allocation terms cannot be attached to rules or documents.',
      source: U.control,
    },
    {
      id: 'a9-028',
      kind: 'sequence',
      objectiveId: '4.2.1',
      tier: 2,
      prompt: 'Put the budget control setup steps in order.',
      steps: [
        'Define the budget cycle time span.',
        'On Budget control configuration, define parameters: control dimensions, interval and threshold.',
        'Set over-budget permissions and the budget funds available formula.',
        'Select the documents and journals to check.',
        'Assign the budget model to the budget cycle time span.',
        'Define budget control rules and, optionally, budget groups.',
      ],
      explanation:
        'The budget cycle time span comes first because models are assigned to it. Parameters set the dimensions and defaults that rules and groups inherit, then you decide permissions, funds formula and documents, assign the model and define rules and groups before activation.',
      source: U.control,
    },
    {
      id: 'a9-029',
      kind: 'match',
      objectiveId: '4.2.1',
      tier: 2,
      prompt: 'Match each requirement to the over-budget permission option.',
      pairs: [
        { left: 'Strict enforcement: block as soon as funds run out', right: 'Prevent over budget processing' },
        { left: 'Only budget managers may exceed, with a warning', right: 'Allow over budget processing' },
        { left: 'Allow up to 5% tolerance, then block', right: 'Prevent processing at over budget threshold' },
        { left: 'Hide warning messages for a user group but keep errors', right: 'Define message levels' },
      ],
      explanation:
        'These are the three over-budget options from Microsoft\'s decision table. Define message levels is a separate setting that suppresses warnings for chosen user groups while errors still follow their over-budget permissions.',
      source: U.trParams,
    },
    {
      id: 'a9-030',
      kind: 'bucket',
      objectiveId: '4.2.1',
      tier: 3,
      prompt: 'For each document type checked on Documents and journals, which Budget funds available option must be selected?',
      buckets: ['Budget reservations for encumbrances', 'Budget reservations for preencumbrances'],
      cards: [
        { text: 'Purchase order (header or line entry)', bucket: 'Budget reservations for encumbrances' },
        { text: 'General budget reservation (header or line entry)', bucket: 'Budget reservations for encumbrances' },
        { text: 'Purchase requisition (header or line entry)', bucket: 'Budget reservations for preencumbrances' },
      ],
      explanation:
        'Purchase orders and general budget reservations are encumbrances, so they need Budget reservations for encumbrances. Purchase requisitions are pre-encumbrances and need Budget reservations for preencumbrances. Microsoft requires these pairings regardless of the tracking feature.',
      source: U.funds,
    },
    {
      id: 'a9-031',
      kind: 'form',
      objectiveId: '4.2.1',
      tier: 2,
      prompt:
        'Hannah wants every new budget control rule and budget group to default to a 90% threshold and to check funds on a fiscal-year-to-date basis. Which field sets the interval default?',
      form: {
        navPath: 'Budgeting > Setup > Budget control > Budget control configuration',
        title: 'Budget control configuration',
        actions: ['Create draft', 'Restore active version', 'Unlock'],
        tabs: [
          {
            name: 'Define parameters',
            fields: [
              { id: 'account_structure', label: 'Account structure', type: 'lookup', group: 'Define financial dimensions for budget control' },
              { id: 'default_interval', label: 'Budget control interval', type: 'lookup', group: 'Define default budget control parameters' },
              { id: 'default_budget_cycle_time_span', label: 'Budget cycle time span', type: 'lookup', group: 'Define default budget control parameters' },
              { id: 'default_responsible_user', label: 'Budget manager', type: 'text', group: 'Define default budget control parameters' },
              { id: 'default_threshold_percent', label: 'Budget threshold', type: 'number', value: '90', group: 'Define default budget control parameters' },
              { id: 'warn_on_over_budget_threshold', label: 'Display a message when exceeding budget threshold', type: 'toggle', group: 'Define default budget control parameters' },
            ],
          },
          {
            name: 'Budget funds available',
            fields: [
              { id: 'subtract_amounts_subtract_actual_expenditures', label: 'Actual expenditures', type: 'toggle', group: 'Amounts to subtract' },
              { id: 'subtract_amounts_subtract_unposted_actual_expenditures', label: 'Unposted actual expenditures', type: 'toggle', group: 'Amounts to subtract' },
              { id: 'subtract_amounts_subtract_encumbrances', label: 'Budget reservations for encumbrances', type: 'toggle', group: 'Amounts to subtract' },
            ],
          },
        ],
      },
      answer: ['default_interval'],
      explanation:
        'On Define parameters the Budget control interval (Fiscal year, Fiscal year to date, Fiscal period, Quarterly) and the budget threshold are copied to new rules and groups. The account structure decides what is controlled, and the Amounts to subtract toggles decide what reduces the available budget.',
      source: U.trParams,
    },
    {
      id: 'a9-032',
      kind: 'form',
      objectiveId: '4.2.1',
      tier: 3,
      prompt:
        'Budget control dimensions are Business unit and Department only. Halcyon wants every expense account checked except freight account 600120, which buyers use through the FREIGHT procurement category. With the 600120 row selected, which control do you change?',
      form: {
        navPath: 'Budgeting > Setup > Budget control > Budget control configuration',
        title: 'Budget control configuration',
        actions: ['Create draft', 'Restore active version', 'Unlock'],
        tabs: [
          {
            name: 'Define parameters',
            fields: [
              { id: 'account_structure', label: 'Account structure', type: 'lookup', group: 'Define financial dimensions for budget control' },
              { id: 'default_interval', label: 'Budget control interval', type: 'lookup', group: 'Define default budget control parameters' },
            ],
          },
          {
            name: 'Select main accounts',
            fields: [
              { id: 'main_accounts_select_all_button', label: 'Select all', type: 'button' },
              { id: 'main_accounts_clear_all_button', label: 'Clear all', type: 'button' },
              { id: 'select_main_account', label: 'Select main account', type: 'toggle', value: 'Yes' },
              { id: 'main_account_main_account_id', label: 'Main account', type: 'text', value: '600120' },
              { id: 'main_account_name', label: 'Name', type: 'text', value: 'Freight' },
            ],
          },
          {
            name: 'Define message levels',
            fields: [
              { id: 'select_user_group', label: 'Select user group', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['select_main_account'],
      explanation:
        'When Main account is not a budget control dimension, the Select main accounts tab decides which accounts are checked, so you clear Select main account on 600120 and leave the others selected. Clear all would deselect every account, and the message levels tab only suppresses warnings.',
      source: U.control,
    },

    // ================================================= 4.2.2 Activate / deactivate
    {
      id: 'a9-033',
      kind: 'mcq',
      objectiveId: '4.2.2',
      tier: 2,
      prompt:
        'Halcyon\'s budget control configuration shows status Active, yet purchase orders exceeding budget are confirmed with no warning. What is the most likely reason?',
      options: [
        'Budget control is turned off on the Activate budget control tab.',
        'The configuration must be activated twice.',
        'Active configurations only check journals, not purchase orders.',
        'The budget threshold is set to 0%.',
      ],
      answer: [0],
      explanation:
        'Active only means the configuration\'s rules are the ones that will apply; the Turn on/Turn off setting decides whether checks run. When it is off, no checks happen and Perform budget check validates nothing. There is no double activation, and Active configurations are not limited to journals.',
      source: U.trActivate,
    },
    {
      id: 'a9-034',
      kind: 'mcq',
      objectiveId: '4.2.2',
      tier: 3,
      prompt:
        'In August the controller wants to turn budget control off for two weeks during a system migration and turn it back on afterwards. What is the risk?',
      options: [
        'Activity is not recorded while it is off, so relieving amounts and budget control statistics for posted documents might be wrong.',
        'All completed budget register entries are reset to Draft.',
        'The budget cycle time span is deleted and must be recreated.',
        'No risk; turning budget control off and on is recommended at month end.',
      ],
      answer: [0],
      explanation:
        'Microsoft advises not to turn budget control off mid-year because the system stops recording budget control activity, so relieving amounts and balances in budget control inquiries can become incorrect. Register entries and time spans are not changed by turning it off.',
      source: U.control,
    },
    {
      id: 'a9-035',
      kind: 'sequence',
      objectiveId: '4.2.2',
      tier: 3,
      prompt: 'Halcyon starts budget control for the FY2027 cycle. Put the steps in the order Microsoft recommends.',
      steps: [
        'Finish the budget control configuration in draft.',
        'At the start of the new budget cycle, turn on budget control and activate the configuration.',
        'Update budget balances for the original budget register entries.',
        'Users create purchase orders, which are checked against funds available.',
      ],
      explanation:
        'Entries posted before budget control is turned on are not considered, so the opening budget must be updated after it is on. Turning on at the start of a cycle avoids a half-tracked year, and documents are checked once both the configuration and the budget exist.',
      source: U.trActivate,
    },
    {
      id: 'a9-036',
      kind: 'bucket',
      objectiveId: '4.2.2',
      tier: 2,
      prompt: 'Sort each statement by the setting it describes.',
      buckets: ['Configuration status Active', 'Budget control turned on'],
      cards: [
        { text: 'Makes a draft configuration\'s rules the ones that apply', bucket: 'Configuration status Active' },
        { text: 'Required after you change rules, before the change takes effect', bucket: 'Configuration status Active' },
        { text: 'Decides whether budget checks are enforced during processing', bucket: 'Budget control turned on' },
        { text: 'When off, Perform budget check validates nothing', bucket: 'Budget control turned on' },
        { text: 'Should not be switched off mid-year after posting', bucket: 'Budget control turned on' },
      ],
      explanation:
        'Activating a draft makes its configuration effective; it does not enforce checks by itself. The Turn on/Turn off switch is what enforces checks, and turning it off mid-year stops budget control from recording activity.',
      source: U.control,
    },
    {
      id: 'a9-037',
      kind: 'form',
      objectiveId: '4.2.2',
      tier: 2,
      prompt:
        'Hannah has finished a new draft configuration that adds a rule for the Logistics department. On the Activate budget control tab, which button makes the draft effective?',
      form: {
        navPath: 'Budgeting > Setup > Budget control > Budget control configuration',
        title: 'Budget control configuration',
        actions: ['Create draft', 'Restore active version', 'Unlock'],
        tabs: [
          {
            name: 'Budget control properties',
            fields: [
              { id: 'budget_control_rule_interval', label: 'Budget control interval', type: 'lookup' },
              { id: 'budget_control_rule_threshold_percent', label: 'Budget threshold', type: 'number' },
            ],
          },
          {
            name: 'Activate budget control',
            fields: [
              { id: 'activate_configuration_button', label: 'Activate', type: 'button', group: 'Activate budget control configuration' },
              { id: 'last_activated_date', label: 'Date when last activated', type: 'date', group: 'Activate budget control configuration' },
              { id: 'last_activated_by', label: 'Activated by', type: 'text', group: 'Activate budget control configuration' },
              { id: 'enable_budget_control_button', label: 'Turn on', type: 'button', group: 'Turn on or turn off budget control' },
              { id: 'disable_budget_control_button', label: 'Turn off', type: 'button', group: 'Turn on or turn off budget control' },
            ],
          },
        ],
      },
      answer: ['activate_configuration_button'],
      explanation:
        'Activating the draft makes it the effective configuration. Budget control is already turned on, so turning it off would stop all checks, and Create draft starts another draft rather than applying this one.',
      source: U.control,
    },
    {
      id: 'a9-038',
      kind: 'mcq',
      objectiveId: '4.2.2',
      tier: 1,
      prompt: 'Halcyon posted original budget register entries in December, then turned on budget control on 1 January. How does budget control treat those December entries?',
      options: [
        'They are not considered for budget control.',
        'They are automatically included as opening budget.',
        'They are converted to Revision entries.',
        'They are deleted.',
      ],
      answer: [0],
      explanation:
        'Transactions, including budget register entries, posted before budget control is turned on are not considered. That is why Microsoft says to update beginning budget balances only after turning budget control on. Nothing is converted or deleted automatically.',
      source: U.control,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Budget model', definition: 'A classification for budgets, such as a year or region. Can contain one level of submodels, but models with submodels cannot be used with budget control.', objectiveId: '4.1.1', url: U.trSetup },
    { term: 'Budget code', definition: 'Identifies the budget type of a register entry (Original budget, Transfer, Revision and so on) and any workflow it must complete.', objectiveId: '4.1.1', url: U.overview },
    { term: 'Budget transfer rule', definition: 'Defines which budget transfers can update balances without approval. Requires Use rules for budget transfers on Budgeting parameters.', objectiveId: '4.1.1', url: U.trSetup },
    { term: 'Budget allocation term', definition: 'A predefined percentage split of a budget amount across financial dimension values, used with Allocate to dimensions.', objectiveId: '4.1.1', url: U.register },
    { term: 'Period allocation key', definition: 'Defines the percentage of a budget amount allocated to each fiscal period, used with Allocate across periods.', objectiveId: '4.1.2', url: U.register },
    { term: 'Dimensions for budgeting', definition: 'The subset of chart-of-accounts dimensions that can hold budget amounts. Main account need not be included.', objectiveId: '4.1.1', url: U.trSetup },
    { term: 'Budget register entry', definition: 'The document holding approved budget amounts. Becomes Completed when budget balances are updated and cannot then be reopened.', objectiveId: '4.1.2', url: U.overview },
    { term: 'Budget account entry', definition: 'A line of a budget register entry: date, account structure, dimension values, amount, amount type and currency.', objectiveId: '4.1.2', url: U.overview },
    { term: 'Ledger budgets and forecasts workspace', definition: 'Budget manager workspace with Expense over budget and Revenue under budget tabs, unit managers and, with budget control, the PO exception queue.', objectiveId: '4.1.3', url: U.trWorkspace },
    { term: 'Actual vs budget inquiry', definition: 'Compares budget amounts with posted actuals for dimension values, with drill-down to period balances, budget account entries and journal entries.', objectiveId: '4.1.3', url: U.trWorkspace },
    { term: 'Budget cycle time span', definition: 'The start and end periods for budgeting and budget control. Can span fiscal years; one budget model is assigned per time span.', objectiveId: '4.2.1', url: U.control },
    { term: 'Encumbrance', definition: 'A firm commitment to spend, such as a confirmed purchase order, reserved against budget funds available.', objectiveId: '4.2.1', url: U.control },
    { term: 'Pre-encumbrance', definition: 'An early reservation of budget for intended spending, such as a purchase requisition.', objectiveId: '4.2.1', url: U.control },
    { term: 'Budget funds available', definition: 'The configurable formula of budget minus selected actuals and reservations that documents are checked against.', objectiveId: '4.2.1', url: U.funds },
    { term: 'Budget control rule', definition: 'Dimension criteria that switch budget control on for matching combinations. Empty criteria control all combinations; rules cannot overlap.', objectiveId: '4.2.1', url: U.trParams },
    { term: 'Budget group', definition: 'A pool of dimension combinations whose budgets are summed for a secondary budget check after the rule check.', objectiveId: '4.2.1', url: U.trGroups },
    { term: 'Over-budget permissions', definition: 'Per user group: Allow over budget processing, Prevent processing at over budget threshold, or Prevent over budget processing.', objectiveId: '4.2.1', url: U.trParams },
    { term: 'Budget threshold', definition: 'Percentage of budget used to warn users and, with Prevent processing at over budget threshold, the tolerance before blocking.', objectiveId: '4.2.1', url: U.control },
    { term: 'Define message levels', definition: 'Budget control setting that suppresses budget warnings for selected user groups. Errors still follow over-budget permissions.', objectiveId: '4.2.1', url: U.trGroups },
    { term: 'Activate budget control', definition: 'Tab where budget control is turned on and the draft configuration is made Active. Active alone does not enforce checks.', objectiveId: '4.2.2', url: U.trActivate },
  ],
};

export default pack;
