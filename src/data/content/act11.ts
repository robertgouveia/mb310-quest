// Act 11 - Year-End War Room (MB-310 objectives 1.5.1-1.5.9)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const GL = 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger';
const BU = 'https://learn.microsoft.com/en-us/dynamics365/finance/budgeting';
const FR = 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/analytics';
const TP = 'https://learn.microsoft.com/en-us/training/modules/configure-periodic-processes-dyn365-finance';
const TF = 'https://learn.microsoft.com/en-us/training/modules/create-fiscal-calendars-years-periods-dyn365-finance';

const U = {
  fiscalCalendars: `${BU}/fiscal-calendars-fiscal-years-periods`,
  massClose: `${GL}/tasks/mass-financial-period-close`,
  closePeriodEnd: `${GL}/close-general-ledger-at-period-end`,
  trPeriods: `${TF}/6-periods`,
  periodCloseWs: `${GL}/financial-period-close-workspace`,
  glReval: `${GL}/foreign-currency-revaluation-general-ledger`,
  ledgerSettle: `${GL}/ledger-settlements`,
  yearEnd: `${GL}/year-end-close`,
  trYearEnd: `${TP}/05-end-year-close`,
  frGetStarted: `${GL}/financial-reporting-getting-started`,
  frComponents: 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/financial-report-components',
  frColumns: `${FR}/column-definitions-financial-reports`,
  frRowCells: `${FR}/modify-row-definition-cells-financial-reporting`,
  frTrees: `${FR}/financial-reporting-tree-definitions`,
  frAdvanced: `${FR}/advanced-formatting-options-financial-reporting`,
  consolStatements: `${GL}/generating-consolidated-financial-statements`,
  consolOverview: `${GL}/financial-consolidations-currency-translation`,
  consolElimOverview: `${BU}/consolidation-elimination-overview`,
  prepareLe: `${GL}/prepare-company-for-consolidation`,
  consolOnline: `${GL}/consolidate-online`,
  consolTemplates: `${GL}/consolidation-templates`,
  elimRules: `${GL}/elimination-rules`,
  trConsol: `${TP}/06-consolidations`,
};

const pack: ContentPack = {
  actId: 'a11',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a11m1
    {
      missionId: 'a11m1',
      story:
        "Priya Okafor, CFO: \"Last year-end was chaos. Someone posted to March after we'd sent the numbers to the auditors, and nobody knew who was supposed to run which job, or when. This year I want the periods locked down properly and every closing task scheduled, assigned and ticked off where I can see it.\"",
      concepts: [
        {
          heading: 'Accounting basics: closing a period',
          body:
            "Accountants report results per period, usually a month. Closing a period means making sure every transaction for that month is posted and checked, then stopping further posting so the reported numbers don't change.\n\nA fiscal year is divided into periods. Besides normal (operating) periods, many companies use an **opening** period for brought-forward balances and a **closing** period (often called period 13) for year-end and audit adjustments, so those entries can be shown or hidden in reports.",
        },
        {
          heading: 'Fiscal calendar vs ledger calendar',
          body:
            "A **fiscal calendar** (fiscal years and periods) is shared: many legal entities, fixed asset books and budget cycles can use it. You select it for each legal entity on the Ledger page.\n\nThe **ledger calendar** (General ledger > Calendars > Ledger calendars) is where period status is controlled **per legal entity**, because companies sharing a calendar aren't all ready to close at the same time.\n\nPeriod types: **Opening**, **Operating**, **Closing**. You can create several closing periods, for example separate internal and external audit adjustments. A closing period copies the dates of the Open period you create it from.",
        },
        {
          heading: 'Period status and module access',
          body:
            "- **Open**: users can post, if they have module access.\n- **On hold**: no posting, but the period can be reopened.\n- **Permanently closed**: can never be reopened, so no adjustments. Don't use it until all adjustments and audits are complete.\n\nModule access per period and legal entity: **All**, **None**, or a **user group**. Example: only the GL team can still post to last month while AP works in the new month.\n\nMass close: select Edit, the period and several legal entities, then Update module access or Update period status.\n\nAfter changing periods, run **Recalculate ledger periods** (from the Ledger page) in every legal entity using the calendar, in batch.",
        },
        {
          heading: 'Financial period close workspace',
          body:
            "Configure at General ledger > Period close > Financial period close configuration:\n- **Resources**: employees and their view, Only assigned tasks or All tasks and status. Assigned-only users can't add, edit or remove tasks.\n- **Task areas**: groupings such as AP, AR, GL.\n- **Calendars**: working days; tasks are scheduled only on days with Control = Open.\n- **Templates**: tasks with a relative due date (days before or after period end), due time, companies, task link and dependencies.\n- **Closing schedules**: one template + a Period end date + calendar + companies. Tasks are generated with real due dates.",
        },
        {
          heading: 'Using the workspace',
          body:
            "Select a closing schedule at the top. Summary tiles show past due, due today, blocked and remaining tasks. Tasks and status shows progress by company, area and person.\n\n- Exclamation icon: past due (due date in red).\n- Padlock icon: blocked by an incomplete dependency; it can't be marked complete.\n- Task name is a hyperlink to the page or URL set in **Task link**.\n- **Attachments** hold notes, journal numbers or reports.\n- Marking **Task complete** stamps the completed date.\n- Mark the schedule **Closed** when done: it leaves the workspace and can't be edited. History stays on All financial period close tasks.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon month-end',
        body:
          "Fiscal calendar HAL-CAL (January-December, 12 operating periods plus a closing period) is shared by HAL-UK, HAL-US and HAL-DE.\n\nOn 3 February, Ledger calendars, January 2027: HAL-UK Accounts payable access = None, General ledger access = user group GL-CLOSE. HAL-US and HAL-DE stay Open while they finish.\n\nTemplate MONTH-END has a task \"Run GL foreign currency revaluation\", area GL, relative due date +2, due 17:00, task link Foreign currency revaluation, dependency on \"Post all AP invoices\" (+1). Closing schedule JAN-27 uses MONTH-END, Period end date 31 January, calendar HAL-UK-WORKDAYS. The revaluation task is due 2 February and shows a padlock until AP is done.\n\nAfter sign-off, January is set to On hold for all three companies, never Permanently closed.",
      },
      learnLinks: [
        { title: 'Fiscal calendars, fiscal years, and periods', url: U.fiscalCalendars },
        { title: 'Training: Maintain periods for your organization', url: U.trPeriods },
        { title: 'Mass financial period close', url: U.massClose },
        { title: 'Close the general ledger at period end', url: U.closePeriodEnd },
        { title: 'Financial period close workspace', url: U.periodCloseWs },
      ],
    },
    // ------------------------------------------------------------ a11m2
    {
      missionId: 'a11m2',
      story:
        "Priya Okafor: \"The euro and dollar balances on our books are still at the rates we booked them at, so the balance sheet is wrong. Our suspense and clearing accounts are full of items that cancel each other out, but nobody can tell which. And the auditors want opening balances for next year with retained earnings by department, not one lump.\"",
      concepts: [
        {
          heading: 'Accounting basics: revaluation, settlement, year end',
          body:
            "- **Revaluation**: a balance in a foreign currency is restated at the current rate. The difference is an **unrealized** gain or loss because nothing has been paid yet.\n- **Ledger settlement**: on clearing accounts, matching debits and credits are paired off so only the open items explain the balance.\n- **Year-end close**: profit and loss accounts measure one year only. At year end their net result moves into **retained earnings** (equity), while balance sheet accounts carry their balances into the new year as opening balances.",
        },
        {
          heading: 'GL foreign currency revaluation',
          body:
            "Setup:\n- Main account: select **Foreign currency revaluation** and an **Exchange rate type** (else the Ledger page type is used). Exclude bank, AR and AP accounts that their own modules revalue.\n- Ledger page: unrealized gain/loss accounts; optional per-currency accounts on Currency revaluation accounts.\n\nRun from the Foreign currency revaluation page: From date, To date, **Date of rate**, which main accounts (All, Balance sheet, Profit and loss), legal entities and currencies.\n\n- Balance sheet: From date ignored; balance from start of fiscal year to the To date.\n- Profit and loss: transactions in the date range.\n- **Preview before posting** can be posted directly, but not with batch.\n- GL doesn't reverse the previous revaluation; it posts the difference. Reverse transaction keeps history.",
        },
        {
          heading: 'Ledger settlements',
          body:
            "Select the accounts on General ledger parameters (Ledger settlements tab, by chart of accounts) or via Ledger settlement accounts on General ledger > Periodic tasks > Ledger settlements.\n\nSettle: set dates, posting layer and dimension set, Display transactions, select lines, Mark selected, and when the marked amount is 0 select **Settle marked transactions**. Every marked transaction in the legal entity is settled, even ones hidden by a filter.\n\n- Advanced ledger settlement is always on from 10.0.21.\n- With the awareness between ledger settlement and year-end close (a GL parameter from 10.0.40), settle within one fiscal year and one main account.\n- Reversing reverses every line with the same settlement ID.\n- Run GL revaluation after ledger settlement.",
        },
        {
          heading: 'Year-end close setup',
          body:
            "- Main account type decides carry-forward (balance sheet) or close to retained earnings (P&L). **Opening account** moves a balance to a new account.\n- General ledger parameters, Fiscal year close: **Delete existing year-end entries when re-closing the year**, **Create closing transactions during transfer**, **Set fiscal year status to permanently closed** (best practice No).\n- The next fiscal year must exist.\n- **Year-end close template setup** (General ledger > Ledger setup): group name, fiscal calendar, legal entities with the same calendar, retained earnings account per entity, **Transfer balance sheet dimensions** (best practice Yes), and per P&L dimension **Close all** (default) or **Close single**.",
        },
        {
          heading: 'Running the year-end close',
          body:
            "General ledger > Period close > Year-end close > Run year-end close: choose the legal entities, fiscal year, closing period (if several) and a **voucher number** typed manually, shared by all selected entities. It runs in batch.\n\n- The **Opening** transaction is always created; the **Closing** transaction only if Create closing transactions during transfer = Yes.\n- Rerun after adjustments as often as needed.\n- The process doesn't follow account structures; to drop a dimension from retained earnings, use Close single with a blank value.\n- Reverse year-end close deletes its vouchers; use Show reversed to see the record.\n- Validate year-end close (10.0.41) checks for problems first.",
        },
      ],
      example: {
        heading: 'Worked example: revaluing a EUR balance',
        body:
          "HAL-UK holds a EUR 10,000 security deposit (main account 145100, marked for revaluation, exchange rate type Default). It was booked at GBP 8,600.\n\n31 January, rate 0.85 GBP per EUR: new value 10,000 x 0.85 = 8,500. Unrealized loss 8,600 - 8,500 = 100. Debit Unrealized loss 100, credit 145100 100.\n\n28 February, rate 0.88: new value 8,800. The GL doesn't reverse January; it compares with the current book value 8,500 and posts a gain of 300. Debit 145100 300, credit Unrealized gain 300.\n\nYear end: Halcyon's template uses Close all for Department, so retained earnings opening balances are created per department, and Close single with a blank value for CostCentre, so cost centre is dropped.",
      },
      learnLinks: [
        { title: 'Foreign currency revaluation for General ledger', url: U.glReval },
        { title: 'Ledger settlements', url: U.ledgerSettle },
        { title: 'Year-end close', url: U.yearEnd },
        { title: 'Training: Process end of year close', url: U.trYearEnd },
        { title: 'Close the general ledger at period end', url: U.closePeriodEnd },
      ],
    },
    // ------------------------------------------------------------ a11m3
    {
      missionId: 'a11m3',
      story:
        "Priya Okafor: \"The board pack is still built by copying trial balances into a spreadsheet. I want proper financial statements straight from D365: income statement by month, budget against actual, and a group view of UK, US and Germany side by side with the intercompany sales taken out. And Germany is only 80% ours.\"",
      concepts: [
        {
          heading: 'Accounting basics: statements and consolidation',
          body:
            "The **income statement** (P&L) shows revenue minus expenses for a period. The **balance sheet** shows assets, liabilities and equity at a date.\n\nA group with several companies also produces **consolidated** statements, as if the group were one company. Two adjustments matter:\n- **Eliminations**: sales, payables and receivables between group companies are removed, because the group can't profit by trading with itself.\n- **Minority (non-controlling) interest**: if the parent owns only part of a subsidiary, only its share belongs to the group's owners.",
        },
        {
          heading: 'Financial reporting building blocks',
          body:
            "Find it under General ledger > Inquiries and reports > Financial reports (also Budgeting and Consolidations). It ships 22 default reports, such as Balance Sheet - Default and Actual vs Budget - Default. Selecting New opens Report designer.\n\n- **Row definition**: the lines (Sales, Salaries), their formatting and the accounts in **Link to Financial Dimensions**.\n- **Column definition**: periods, book codes (actual, budget) and calculations.\n- **Reporting tree definition** (optional): the organisation hierarchy of reporting units.\n- **Report definition**: links one row, one column and at most one tree, plus settings and output options.\n\nBlocks are reusable and can be locked with a password.",
        },
        {
          heading: 'Rows and columns: the codes to know',
          body:
            "Row **Format code**: blank = data row; **TOT** total (+, -, ranges with :); **CAL** calculation (*, /, IF/THEN/ELSE, use @ before row codes); **DES** heading; --- and === underlines; PAGE break. **Normal balance C** reverses the sign for credit-balance rows.\n\nColumn **types**: **FD** financial data, **CALC**, **DESC** description, ROW, ACCT, ATTR. Each column definition needs a DESC and an amount column (FD, WKS or CALC).\n\nFD defaults: Book code ACTUAL, Fiscal year BASE, Period BASE, Periods covered PERIODIC, width 14. Periods covered: PERIODIC, PERIODIC/BB, YTD, YTD/BB. Print control **NP** hides a column; **XCR** flips sign so unfavourable variances are negative.",
        },
        {
          heading: 'Reporting trees',
          body:
            "A tree is like an org chart. **Detail units** pull from financial data (they have a value in **Dimensions**); **summary units** add up their children and usually leave Dimensions blank, otherwise amounts can double.\n\nKey columns: Company (@ANY at summary level), Unit name, Unit description, Dimensions, Row definitions, Financial dimensions link, Page options, **Rollup %**, Unit security.\n\nRollup %: enter 80 for 80%. Entering .8 means 0.8% unless you think in decimals with Allow rollup less than 1% (Report settings, Additional options). A unit can't have two parents.\n\nA report definition links to only one tree, but you can build unlimited trees from the same rows and columns.",
        },
        {
          heading: 'Consolidating with financial reports',
          body:
            "Financial reporting consolidates at report time, with drill-down to every company, and no consolidation company is needed.\n\n- Same chart: row definition + column definition + a tree with one unit per company.\n- Side by side: an FD column per company, each restricted with **Reporting Unit**, plus a total column.\n- Different charts: several Link to Financial Dimensions columns in the row definition; the tree picks the link per company.\n- Eliminations: non-printing (NP) columns filtered to intercompany accounts, subtracted in a CALC column.\n- Minority interest: Rollup % in the tree, or a separate row with IF/THEN/ELSE.\n- Different fiscal calendars: map periods in the column (BASE-6) or consolidate by period end date.\n- Currency translation: Financial reporting exchange rate type and Currency translation type (Weighted average, Average, Current, Transaction date) on each main account.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon group income statement',
        body:
          "Tree HAL-GROUP: summary unit GROUP (Company @ANY, no Dimensions) with children HAL-UK, HAL-US and HAL-DE. HAL-DE has Rollup % = 80.\n\nColumn definition: A = DESC; B, C, D = FD, Periods covered YTD, Reporting Unit HAL-UK, HAL-US, HAL-DE; E, F = NP columns filtered to intercompany sales and purchases accounts; G = CALC B+C+D-E-F.\n\nHAL-DE sales are GBP 1,000,000 on its own unit report. At GROUP level only 800,000 rolls up. If HAL-UK sold GBP 150,000 of parts to HAL-US, columns E and F pick up the intercompany sale and cost, and column G shows the group total without them.",
      },
      learnLinks: [
        { title: 'Get started with financial reporting', url: U.frGetStarted },
        { title: 'Financial report components', url: U.frComponents },
        { title: 'Modify row definition cells', url: U.frRowCells },
        { title: 'Column definitions in financial reports', url: U.frColumns },
        { title: 'Reporting tree definitions in financial reports', url: U.frTrees },
        { title: 'Advanced formatting options in financial reporting', url: U.frAdvanced },
        { title: 'Generate consolidated financial statements', url: U.consolStatements },
      ],
    },
    // ------------------------------------------------------------ a11m4
    {
      missionId: 'a11m4',
      story:
        "Priya Okafor: \"Financial reports are great for the board, but the auditors want an actual consolidated ledger: a company called HAL-GRP with group balances in pounds, and the intercompany sales eliminated by rules we can show them. Set it up in Consolidations, and make it something we can rerun every month without retyping the settings.\"",
      concepts: [
        {
          heading: 'Consolidation options in D365',
          body:
            "- **Consolidate online**: balances by date for the selected accounts and dimensions are stored in a consolidation company in the same database.\n- **Financial reporting**: consolidates at report time (previous mission).\n- **Consolidate with import / Export company balances**: move balances between instances with files.\n\nWith Consolidate online you must rerun the consolidation whenever source companies change. You can combine it with Financial reporting; the choice depends on the company and its auditors.\n\nNote: Learn currently marks the Online financial consolidations article as including **preview** functionality.",
        },
        {
          heading: 'Setting up the consolidation legal entity',
          body:
            "1. Organization administration > Organizations > Legal entities: create the company and select **Use for financial consolidation process** and/or **Use for financial elimination process**.\n2. Ledger page: chart of accounts, fiscal calendar, accounting currency, optional reporting currency, exchange rate type.\n3. Currency exchange rates for the subsidiaries' currencies.\n4. Accounts for automatic transactions: **Profit and loss account for consolidation differences** or **Balance account for consolidation differences**.\n\nGotchas: no daily journals in a consolidation company (adjust only via **Closing period adjustments**), but you can post them in an elimination company. Consolidation translates straight from source to consolidation currency, so a two-step translation (MXN to USD to EUR) needs two consolidation companies.",
        },
        {
          heading: 'Mapping accounts',
          body:
            "Three ways to map subsidiary main accounts:\n- Use the source accounts as they are (Use consolidation account = No). Missing accounts are created automatically.\n- **Consolidation account** on each main account (General FastTab of Main accounts).\n- **Consolidation account groups** with **Additional consolidation accounts**, useful when the same accounts roll up differently for different consolidations, such as a statutory chart.\n\nOnly operating balances are consolidated, so run a year-end close in the consolidation company to get opening balances. All posting layers are consolidated.",
        },
        {
          heading: 'Consolidation online templates',
          body:
            "Turn on **Consolidate online using templates** in Feature management, then Consolidations > Setup > Consolidation online template setup. The period isn't stored in the template.\n\n- **General**: main account range, Use consolidation account, Include actual amounts.\n- **Financial dimensions**: dimensions and segment order (Main account is always first).\n- **Legal entities**: companies, **ownership %**, Account type for conversion differences.\n- **Elimination**: elimination rule with Proposal only or Post only.\n- **Currency translation**: Select consolidation amount from (Accounting or Reporting currency) and Apply exchange rate from: Consolidation date, Transaction date (historical) or User defined rate.\n- **Budget**: Include budget amounts, budget model range, budget rate type.",
        },
        {
          heading: 'Running and eliminating',
          body:
            "Consolidate online > **Perform consolidation**: From, To, Template, **Rebuild balances during consolidation process**, Description, Batch process. The Consolidation history tab lists each legal entity processed.\n\n- **Reviewed** locks the Notes; **Rerun consolidation** repeats the same template, dates and entity; **Reverse transaction** removes the consolidated amounts (Show reversed to see them).\n\nElimination rules (Consolidations setup): destination company with Use for financial elimination process, Active = Yes, a journal name of type **Elimination**, and lines using **Net change** or **Fixed**. Source accounts accept wildcards such as 1*. Or run **Elimination proposal** from an elimination journal. Elimination journals post only to the Current layer. Many companies use a Trading partner dimension to identify intercompany amounts.",
        },
      ],
      example: {
        heading: 'Worked example: HAL-GRP monthly consolidation',
        body:
          "HAL-GRP: Use for financial consolidation process and Use for financial elimination process both selected, accounting currency GBP.\n\nTemplate HAL-MONTHLY: Main account blank (all), Use consolidation account = Yes from consolidation account group IFRS. Legal entities HAL-UK 100%, HAL-US 100%, HAL-DE 80%. Currency translation: balance sheet accounts at Consolidation date (spot), P&L accounts at a User defined rate of 0.79 GBP per USD (the month average); fixed assets at Transaction date. Elimination rule IC-SALES with Post only.\n\nHAL-US sold USD 100,000 of goods to HAL-UK. At 0.79 that is GBP 79,000 of intercompany revenue and cost. The rule eliminates the net change on the Trading partner = HAL-UK lines, so group revenue excludes the 79,000.",
      },
      learnLinks: [
        { title: 'Consolidation and elimination overview', url: U.consolElimOverview },
        { title: 'Financial consolidations and currency translation overview', url: U.consolOverview },
        { title: 'Prepare a legal entity for the consolidation process', url: U.prepareLe },
        { title: 'Online financial consolidations (preview)', url: U.consolOnline },
        { title: 'Consolidate online templates', url: U.consolTemplates },
        { title: 'Elimination rules', url: U.elimRules },
        { title: 'Training: Perform financial consolidations', url: U.trConsol },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 1.5.9 Ledger calendar
    {
      id: 'a11-001',
      kind: 'mcq',
      objectiveId: '1.5.9',
      tier: 1,
      prompt: 'Halcyon has finished January but the auditors may still request adjustments. Which period status stops posting but lets the period be reopened later?',
      options: ['Open', 'On hold', 'Permanently closed', 'Closing'],
      answer: [1],
      explanation:
        'On hold blocks posting but can be reversed. Permanently closed can never be reopened, so adjustments become impossible. Open allows posting, and Closing is a period type, not a status.',
      source: U.massClose,
    },
    {
      id: 'a11-002',
      kind: 'mcq',
      objectiveId: '1.5.9',
      tier: 3,
      prompt:
        'HAL-UK, HAL-US and HAL-DE share fiscal calendar HAL-CAL. HAL-UK has finished March, but HAL-DE is still posting. Priya also wants only the GL close team to post to March in HAL-UK. What do you do? (Choose two.)',
      options: [
        'On Ledger calendars, set March to On hold for HAL-UK only.',
        'Set the March module access for General ledger in HAL-UK to the GL close user group.',
        'Set the March period status on the Fiscal calendars page so it applies to all three companies.',
        'Create a separate fiscal calendar for HAL-DE.',
        'Set March to Permanently closed for HAL-UK.',
      ],
      answer: [0, 1],
      explanation:
        'Period status and module access are set per legal entity on the Ledger calendar, so HAL-UK can be put on hold, or restricted to a user group, while HAL-DE stays open. The fiscal calendar has no status control, a new calendar is unnecessary, and Permanently closed would prevent any further adjustment.',
      source: U.trPeriods,
    },
    {
      id: 'a11-003',
      kind: 'match',
      objectiveId: '1.5.9',
      tier: 1,
      prompt: 'Match each period type or term to its use.',
      pairs: [
        { left: 'Opening period', right: 'Records opening balances brought forward' },
        { left: 'Operating period', right: 'Records normal accounting transactions' },
        { left: 'Closing period', right: 'Records year-end and audit adjustments, kept apart for reporting' },
        { left: 'Recalculate ledger periods', right: 'Reassigns posted transactions to periods after the calendar changes' },
      ],
      explanation:
        'A new fiscal year gets an Opening period, operating periods and a Closing period; you can add more closing periods for different adjustments. After changing periods, Recalculate ledger periods must run in every legal entity using the calendar, or balances can land in the wrong period.',
      source: U.trPeriods,
    },
    {
      id: 'a11-004',
      kind: 'sequence',
      objectiveId: '1.5.9',
      tier: 2,
      prompt: 'Put on hold April for all three Halcyon companies in one go, after restricting AP posting. Order the steps.',
      steps: [
        'Go to General ledger > Calendars > Ledger calendars and select the fiscal calendar.',
        'Select Edit.',
        'Select the April period.',
        'Select the legal entities to update.',
        'Select Update module access, choose Accounts payable and the access level, then Update.',
        'Select Update period status, choose On hold, then Update.',
      ],
      explanation:
        'Only legal entities using the selected fiscal calendar appear. In edit mode you select the period and the legal entities, then use the mass-update buttons for module access and period status.',
      source: U.massClose,
    },
    {
      id: 'a11-005',
      kind: 'bucket',
      objectiveId: '1.5.9',
      tier: 2,
      prompt: 'Sort each statement to the page it describes.',
      buckets: ['Fiscal calendars', 'Ledger calendars'],
      cards: [
        { text: 'Create fiscal years and divide periods', bucket: 'Fiscal calendars' },
        { text: 'Create a closing period copied from an Open period', bucket: 'Fiscal calendars' },
        { text: 'Shared by legal entities, fixed asset books and budget cycles', bucket: 'Fiscal calendars' },
        { text: 'Set period status per legal entity', bucket: 'Ledger calendars' },
        { text: 'Restrict posting to a user group per module', bucket: 'Ledger calendars' },
        { text: 'Mass update On hold for several legal entities', bucket: 'Ledger calendars' },
      ],
      explanation:
        'The Fiscal calendars page defines the shared structure of years and periods, including closing periods. Status and module access live on the Ledger calendar because each legal entity closes at its own pace.',
      source: U.fiscalCalendars,
    },
    {
      id: 'a11-006',
      kind: 'form',
      objectiveId: '1.5.9',
      tier: 2,
      prompt:
        'For May, Halcyon wants Accounts payable in HAL-UK and HAL-US to post only by the AP-SENIOR user group while General ledger stays open to all. HAL-UK and HAL-US are selected. Which button do you use?',
      form: {
        navPath: 'General ledger > Calendars > Ledger calendars',
        title: 'Ledger calendars',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'year_filter', label: 'Fiscal year', type: 'text', value: '2027' },
              { id: 'fiscal_calendar_period_name1', label: 'Period name', type: 'text', value: 'Period 5' },
            ],
          },
          {
            name: 'Legal entities',
            fields: [
              { id: 'update_multi_period_status', label: 'Update period status', type: 'button' },
              { id: 'update_multi_module_access', label: 'Update module access', type: 'button' },
              { id: 'ledger_fiscal_calendar_period_ledger', label: 'Legal entity', type: 'lookup', value: 'HAL-UK' },
              { id: 'ledger_fiscal_calendar_period_status', label: 'Period status', type: 'lookup', value: 'Open' },
            ],
          },
        ],
      },
      answer: ['update_multi_module_access'],
      explanation:
        'Update module access sets the access level (All, None or a user group) for a module across the selected legal entities. Update period status would change Open/On hold/Permanently closed for every module, and editing one row only changes one legal entity at a time.',
      source: U.massClose,
    },

    // ================================================= 1.5.4 Financial period close workspace
    {
      id: 'a11-007',
      kind: 'mcq',
      objectiveId: '1.5.4',
      tier: 1,
      prompt: 'In the Financial period close workspace, what does a padlock icon on a task mean?',
      options: [
        'The task depends on other tasks that are not complete, so it cannot be marked complete.',
        'The task is past due.',
        'The closing schedule has been marked Closed.',
        'The ledger period is On hold.',
      ],
      answer: [0],
      explanation:
        'The padlock shows a task blocked by incomplete dependencies. Past-due tasks use an exclamation icon with the date in red, closed schedules disappear from the workspace, and ledger period status is not shown by this icon.',
      source: U.periodCloseWs,
    },
    {
      id: 'a11-008',
      kind: 'mcq',
      objectiveId: '1.5.4',
      tier: 3,
      prompt:
        'Halcyon wants AP clerks to see and complete only their own closing tasks, while the controller sees all tasks and can add or change them. How should you configure Resources? (Choose two.)',
      options: [
        'Set the AP clerks\' view to Only assigned tasks.',
        'Set the controller\'s view to All tasks and status.',
        'Create a separate closing schedule for each clerk.',
        'Remove the AP clerks from the template so they cannot edit tasks.',
        'Set the AP clerks\' view to All tasks and status, and lock the template.',
      ],
      answer: [0, 1],
      explanation:
        'Only assigned tasks shows users their own tasks and stops them adding, editing or removing tasks; All tasks and status gives the full picture. Separate schedules per person are unnecessary, and clerks must stay on tasks to be assigned work.',
      source: U.periodCloseWs,
    },
    {
      id: 'a11-009',
      kind: 'sequence',
      objectiveId: '1.5.4',
      tier: 2,
      prompt: 'Put the Financial period close configuration steps in order so that January\'s tasks appear in the workspace.',
      steps: [
        'On Resources, add the employees and set their workspace view.',
        'On Task areas, create areas such as AP, AR and GL.',
        'On Calendars, create a working-day calendar and close holidays.',
        'On Templates, create the month-end tasks with relative due dates, areas, resources and dependencies.',
        'On Closing schedules, create JAN-27 with the template, period end date, calendar and companies.',
      ],
      explanation:
        'Templates reference resources and areas, and closing schedules reference a template and a calendar, so those must exist first. The closing schedule is what generates the tasks with real due dates in the workspace.',
      source: U.periodCloseWs,
    },
    {
      id: 'a11-010',
      kind: 'match',
      objectiveId: '1.5.4',
      tier: 2,
      prompt: 'Match each closing task feature to what it does.',
      pairs: [
        { left: 'Relative due date', right: 'Days before or after the period end date when the task is due' },
        { left: 'Task link', right: 'Opens the page or URL where the work is done' },
        { left: 'Set dependency', right: 'Prevents completion until prerequisite tasks are done' },
        { left: 'Attachments', right: 'Stores notes, journal numbers or printed reports for the task' },
        { left: 'All financial period close tasks', right: 'Historical list of due dates, completion dates and who completed tasks' },
      ],
      explanation:
        'These features turn a template into a trackable close. The All financial period close tasks list keeps history even after a schedule is closed, which is useful for audits and can be exported to Excel.',
      source: U.periodCloseWs,
    },
    {
      id: 'a11-011',
      kind: 'form',
      objectiveId: '1.5.4',
      tier: 2,
      prompt:
        'Halcyon\'s template MONTH-END says revaluation is due 2 working days after period end. On the closing schedule for February, which field decides the actual due dates of the generated tasks?',
      form: {
        navPath: 'General ledger > Period close > Financial period close configuration',
        title: 'Financial period close configuration',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: 'Closing schedules',
            fields: [
              { id: 'ledger_period_close_project_name', label: 'Closing schedule', type: 'text', value: 'FEB-27' },
              { id: 'ledger_period_close_project_end_date', label: 'Period end date', type: 'date', value: '2/28/2027' },
              { id: 'ledger_period_close_project_source_template', label: 'Template', type: 'text', value: 'MONTH-END' },
              { id: 'ledger_period_close_project_calendar', label: 'Calendar', type: 'lookup', value: 'HAL-UK-WORKDAYS' },
            ],
          },
          {
            name: 'Templates',
            fields: [
              { id: 'period_close_template_name', label: 'Template', type: 'text', value: 'MONTH-END' },
              { id: 'ledger_period_close_template_task_due_time', label: 'Due time', type: 'text', value: '17:00' },
            ],
          },
        ],
      },
      answer: ['ledger_period_close_project_end_date'],
      explanation:
        'The closing schedule\'s Period end date, combined with each task\'s relative due date (and the calendar\'s working days), sets the real due dates. The relative due date alone is a template offset, and Closed only removes a finished schedule from the workspace.',
      source: U.periodCloseWs,
    },
    {
      id: 'a11-012',
      kind: 'bucket',
      objectiveId: '1.5.4',
      tier: 3,
      prompt: 'Sort each statement into what happens when a closing schedule is marked Closed.',
      buckets: ['True after marking Closed', 'Not true'],
      cards: [
        { text: 'The schedule is removed from the workspace', bucket: 'True after marking Closed' },
        { text: 'Task history stays on All financial period close tasks', bucket: 'True after marking Closed' },
        { text: 'Tasks can no longer be added, edited or removed', bucket: 'True after marking Closed' },
        { text: 'The ledger period is automatically set to On hold', bucket: 'Not true' },
        { text: 'The template is deleted', bucket: 'Not true' },
      ],
      explanation:
        'Closing a schedule only affects the schedule: it leaves the workspace, is locked, and its history remains. It does not change ledger period status, which is managed on Ledger calendars, and the template remains for future schedules.',
      source: U.periodCloseWs,
    },

    // ================================================= 1.5.8 GL foreign currency revaluation
    {
      id: 'a11-013',
      kind: 'mcq',
      objectiveId: '1.5.8',
      tier: 2,
      prompt:
        'Halcyon runs GL foreign currency revaluation for balance sheet accounts with From date 1 March and To date 31 March. Which balance is revalued?',
      options: [
        'The balance from the start of the fiscal year to 31 March; the From date is ignored.',
        'Only transactions dated 1-31 March.',
        'Only transactions posted since the last revaluation.',
        'The opening balance of the fiscal year only.',
      ],
      answer: [0],
      explanation:
        'For balance sheet accounts the From date is ignored and the balance runs from the start of the fiscal year to the To date. The date range only limits profit and loss accounts, whose transactions within the interval are revalued.',
      source: U.glReval,
    },
    {
      id: 'a11-014',
      kind: 'mcq',
      objectiveId: '1.5.8',
      tier: 3,
      prompt:
        'Halcyon revalues open customer and vendor invoices and bank accounts in their own modules. Which main accounts should have Foreign currency revaluation cleared on the Main account page so they are not revalued twice? (Choose two.)',
      options: [
        'The accounts receivable and accounts payable summary accounts.',
        'The bank main accounts.',
        'The EUR security deposit account.',
        'The intercompany loan account in USD.',
        'The unrealized gain account.',
      ],
      answer: [0, 1],
      explanation:
        'Bank, AR and AP revaluation already post unrealized gains and losses to the GL, so their main accounts should be excluded from GL revaluation. Other foreign-currency balance sheet accounts such as deposits or loans should be revalued in the GL, and the gain account is a result account, not a foreign currency balance.',
      source: U.glReval,
    },
    {
      id: 'a11-015',
      kind: 'mcq',
      objectiveId: '1.5.8',
      tier: 3,
      prompt:
        'Main account 145100 holds EUR 10,000 booked at GBP 8,600. January revaluation at 0.85 posted a loss of 100. In February the rate is 0.88 and no new transactions were posted. What does February GL revaluation post?',
      options: [
        'A gain of GBP 300.',
        'A gain of GBP 200.',
        'A reversal of the January loss of 100, then a gain of 200.',
        'Nothing, because the account was already revalued.',
      ],
      answer: [0],
      explanation:
        'GL revaluation does not reverse the previous run; it compares the current book value (8,500 after January) with the new value (10,000 x 0.88 = 8,800) and posts the 300 difference. Reversing first is how AR and AP revaluation work, not the GL.',
      source: U.glReval,
    },
    {
      id: 'a11-016',
      kind: 'sequence',
      objectiveId: '1.5.8',
      tier: 2,
      prompt: 'Put the steps to set up and run GL foreign currency revaluation in order.',
      steps: [
        'On each foreign-currency main account, select Foreign currency revaluation and an exchange rate type.',
        'On the Ledger page, set the default exchange rate type and the unrealized gain and loss accounts.',
        'Open the Foreign currency revaluation page and select Foreign currency revaluation.',
        'Enter From date, To date, Date of rate, which main accounts, legal entities and currencies.',
        'Set Preview before posting to Yes and review the results.',
        'Post from the preview, for all or selected legal entities.',
      ],
      explanation:
        'Accounts must be marked and the Ledger page set up before running. Preview before posting gives a postable preview, so you do not need to rerun the process; you can post all legal entities or only a subset.',
      source: U.glReval,
    },
    {
      id: 'a11-017',
      kind: 'match',
      objectiveId: '1.5.8',
      tier: 2,
      prompt: 'Match each GL revaluation setting to its effect.',
      pairs: [
        { left: 'Date of rate', right: 'Date used to look up the exchange rate' },
        { left: 'Preview before posting', right: 'Shows a postable preview; cannot be combined with batch' },
        { left: 'Exclude reporting currency adjustments', right: 'Leaves out entries from the Reporting currency adjustments journal' },
        { left: 'Records to include', right: 'Restricts the run to a range of main accounts' },
        { left: 'Reverse transaction', right: 'Undoes a revaluation and keeps a history record' },
      ],
      explanation:
        'Date of rate can differ from the To date, for example revaluing January balances at the 1 February rate. Preview can be posted directly, reporting currency adjustments are included unless excluded, and reversals keep the audit trail.',
      source: U.glReval,
    },
    {
      id: 'a11-018',
      kind: 'form',
      objectiveId: '1.5.8',
      tier: 2,
      prompt:
        'Halcyon revalues balances up to 31 January but wants the exchange rate published for 1 February. Which field do you set?',
      form: {
        navPath: 'General ledger > Currencies > Foreign currency revaluation',
        title: 'Foreign currency revaluation',
        actions: [],
        tabs: [
          {
            name: 'Revaluation information',
            fields: [
              { id: 'dialog_from_date', label: 'From date', type: 'date' },
              { id: 'dialog_to_date', label: 'To date', type: 'date' },
              { id: 'dialog_exchange_rate_date', label: 'Date of rate', type: 'date' },
            ],
          },
          {
            name: '',
            fields: [
              { id: 'account_selection', label: 'Main accounts to revalue', type: 'lookup' },
              { id: 'dialog_show_all_currencies', label: 'Show all currencies', type: 'toggle' },
              { id: 'dialog_preview_before_post', label: 'Preview before posting', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['dialog_exchange_rate_date'],
      explanation:
        'Date of rate controls which exchange rate is used, independently of the From date and To date that decide the balance. Changing To date would change the balance being revalued, and Main accounts to revalue only limits which accounts are processed.',
      source: U.glReval,
    },
    {
      id: 'a11-019',
      kind: 'form',
      objectiveId: '1.5.8',
      tier: 3,
      prompt:
        'Halcyon\'s fixed asset clearing account in USD must be revalued in the GL at historical rates, using a different exchange rate type from the one financial reporting uses for it. On the main account, which field controls the rate type for GL revaluation?',
      form: {
        navPath: 'General ledger > Chart of accounts > Accounts > Main accounts',
        title: 'Main accounts',
        actions: ['New', 'Delete', 'New from template', 'Transactions', 'Accounting source explorer', 'Name Translations', 'Account statement', 'Total accounts'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'detail_account_num', label: 'Main account', type: 'text', value: '182000', group: 'Identification' },
              { id: 'ledger_type', label: 'Main account type', type: 'lookup', value: 'Balance sheet', group: 'Ledger' },
              { id: 'currency_exchange_adjusted', label: 'Foreign currency revaluation', type: 'toggle', value: 'Yes', group: 'Currency' },
              { id: 'currency_exchange_adjustment_rate_type', label: 'Exchange rate type', type: 'lookup', value: 'Default', group: 'Currency' },
            ],
          },
          {
            name: 'Financial reporting',
            fields: [
              { id: 'financial_reporting_currency_translation_financial_reporting_exchange_rate_type', label: 'Financial reporting exchange rate type', type: 'lookup', value: 'Default', group: 'Currency translation' },
              { id: 'financial_reporting_translation_type', label: 'Currency translation type', type: 'lookup', value: 'Transaction date', group: 'Currency translation' },
            ],
          },
        ],
      },
      answer: ['currency_exchange_adjustment_rate_type'],
      explanation:
        'The Exchange rate type next to Foreign currency revaluation is used for GL revaluation of the account. Financial reporting exchange rate type and Currency translation type only affect financial reports, and the two rate type fields are not kept in sync.',
      source: U.glReval,
    },

    // ================================================= 1.5.7 Ledger settlements
    {
      id: 'a11-020',
      kind: 'mcq',
      objectiveId: '1.5.7',
      tier: 1,
      prompt: 'Where do you select the main accounts that are available for ledger settlement?',
      options: [
        'On the Ledger settlements tab of General ledger parameters, or with Ledger settlement accounts on the Ledger settlements page.',
        'On the Ledger page, Accounts for currency revaluation FastTab.',
        'On each main account, by selecting Do not allow manual entry.',
        'On the Year-end close template setup page.',
      ],
      answer: [0],
      explanation:
        'Accounts are selected per chart of accounts on General ledger parameters, and the Ledger settlement accounts dialog is a shortcut to the same list. The Ledger page, manual-entry setting and year-end template do not control ledger settlement.',
      source: U.ledgerSettle,
    },
    {
      id: 'a11-021',
      kind: 'mcq',
      objectiveId: '1.5.7',
      tier: 3,
      prompt:
        'Halcyon (version 10.0.40 or later) has Enable advanced awareness options turned on in General ledger parameters. A clerk tries to settle a December 2026 debit against a January 2027 credit on suspense account 199900. What happens?',
      options: [
        'It is not allowed; settlement must be within one fiscal year and one main account.',
        'It is allowed if both lines are in the same posting layer.',
        'It is allowed, and the year-end close moves the settlement into 2027.',
        'It is allowed only if the clerk selects a financial dimension set.',
      ],
      answer: [0],
      explanation:
        'With awareness between ledger settlement and year-end close, settlements must stay within a fiscal year and a single main account. Posting layer and dimension sets are other filters; matching them does not permit a cross-year settlement.',
      source: U.ledgerSettle,
    },
    {
      id: 'a11-022',
      kind: 'sequence',
      objectiveId: '1.5.7',
      tier: 2,
      prompt: 'Put the steps to settle matching entries on Halcyon\'s clearing account in order.',
      steps: [
        'Go to General ledger > Periodic tasks > Ledger settlements.',
        'Set the date range, posting layer, main account and financial dimension set.',
        'Select Display transactions.',
        'Select the lines that offset each other.',
        'Select Mark selected and check that the marked amount is 0.',
        'Select Settle marked transactions.',
      ],
      explanation:
        'Filters must be set, and Display transactions selected again whenever they change. You select and mark lines, settlement is possible when the marked amount nets to zero, and the status of the marked lines changes to Settled.',
      source: U.ledgerSettle,
    },
    {
      id: 'a11-023',
      kind: 'match',
      objectiveId: '1.5.7',
      tier: 2,
      prompt: 'Match each ledger settlement action to what it does.',
      pairs: [
        { left: 'Reverse marked transactions', right: 'Unsettles every line that shares the settlement ID' },
        { left: 'Unmark for selected users', right: 'Releases lines a user marked so someone else can settle them' },
        { left: 'Unmark all transactions', right: 'Unmarks all users\' marks in all legal entities (Administrator)' },
        { left: 'Review cross-year settlements', right: 'Finds and unsettles transactions settled across fiscal years' },
        { left: 'Sort by absolute amount', right: 'Groups debits and credits of the same size together' },
      ],
      explanation:
        'Reversal always affects the whole settlement ID, even unmarked lines. Unmark options help when a user left marks behind, cross-year review (from 10.0.29) supports year-end cleanup, and absolute sorting makes matching pairs easy to spot.',
      source: U.ledgerSettle,
    },
    {
      id: 'a11-024',
      kind: 'bucket',
      objectiveId: '1.5.7',
      tier: 3,
      prompt: 'With the Post foreign currency realized gains and losses for ledger settlements option, sort each account by the recommended Calculate realized gains and losses setting.',
      buckets: ['Leave set to No', 'Can be set to Yes'],
      cards: [
        { text: 'Accounts receivable summary account', bucket: 'Leave set to No' },
        { text: 'Accounts payable summary account', bucket: 'Leave set to No' },
        { text: 'USD clearing account settled only in the GL', bucket: 'Can be set to Yes' },
        { text: 'EUR intercompany suspense account settled in the GL', bucket: 'Can be set to Yes' },
      ],
      explanation:
        'Microsoft recommends No for AR and AP summary accounts because realized gains and losses are normally created in the subledgers (and cash accounts may be revalued in Cash and bank management). Pure GL clearing accounts are where ledger settlement should calculate realized differences.',
      source: U.ledgerSettle,
    },
    {
      id: 'a11-025',
      kind: 'form',
      objectiveId: '1.5.7',
      tier: 1,
      prompt: 'Four lines are marked on account 199900 and the Marked total shows 0.00. Which button completes the settlement?',
      form: {
        navPath: 'General ledger > Periodic tasks > Ledger settlements',
        title: 'Ledger settlements',
        actions: ['Settle marked transactions', 'Reverse marked transactions', 'Ledger settlement accounts', 'Unmark for selected users', 'Review cross-year settlements'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'from_date', label: 'From date', type: 'date' },
              { id: 'to_date', label: 'To date', type: 'date' },
              { id: 'date_interval', label: 'Date interval code', type: 'text' },
              { id: 'dimension_set_name', label: 'Financial dimension set', type: 'text' },
              { id: 'display_transactions', label: 'Display transactions', type: 'button' },
              { id: 'mark_selected', label: 'Mark selected', type: 'button' },
              { id: 'selected_amount_accounting_currency', label: 'Selected', type: 'number' },
              { id: 'balance_amount_accounting_currency', label: 'Marked', type: 'number', value: '0.00' },
              { id: 'marked', label: 'Marked', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['action:Settle marked transactions'],
      explanation:
        'When the marked total is zero, Settle marked transactions changes the status to Settled. Mark selected has already been done, Display transactions only refreshes the grid, and Ledger settlement accounts maintains which accounts can be settled.',
      source: U.ledgerSettle,
    },

    // ================================================= 1.5.1 Year-end close
    {
      id: 'a11-026',
      kind: 'mcq',
      objectiveId: '1.5.1',
      tier: 2,
      prompt:
        'Halcyon ran the year-end close for 2026, then posted audit adjustments. They rerun it and want one clean opening transaction based on current balances. Which General ledger parameter must be Yes?',
      options: [
        'Delete existing year-end entries when re-closing the year',
        'Create closing transactions during transfer',
        'Set fiscal year status to permanently closed',
        'Check journalizing',
      ],
      answer: [0],
      explanation:
        'With Delete existing year-end entries set to Yes, the earlier opening (and closing) transactions are deleted and recreated from current balances; with No, an additional opening transaction is added for the adjustments. The other options control closing transactions, permanent closure and journalizing checks.',
      source: U.yearEnd,
    },
    {
      id: 'a11-027',
      kind: 'mcq',
      objectiveId: '1.5.1',
      tier: 3,
      prompt:
        'All P&L transactions carry Department. In the year-end template, Department is set to Close single with value 100. Departments 200, 300 and 400 earned a net GBP 100,000. What opening entry is created for retained earnings?',
      options: [
        'One retained earnings balance of 100,000 for department 100.',
        'Three retained earnings balances for departments 200, 300 and 400.',
        'One retained earnings balance of 100,000 with a blank department.',
        'No entry, because department 100 had no transactions.',
      ],
      answer: [0],
      explanation:
        'Close single summarises all P&L amounts into one retained earnings balance with the value entered, here 100. Close all would keep separate balances per department, and Close single with a blank value would post with a blank department.',
      source: U.yearEnd,
    },
    {
      id: 'a11-028',
      kind: 'sequence',
      objectiveId: '1.5.1',
      tier: 2,
      prompt: 'Put Halcyon\'s 2026 year-end close steps in order.',
      steps: [
        'Check main account types and any Opening account mappings.',
        'Set the Fiscal year close options on General ledger parameters.',
        'Make sure fiscal year 2027 exists in the fiscal calendar.',
        'Define the year-end close template: legal entities, retained earnings accounts and dimension rules.',
        'On Year-end close, select the template and Run year-end close.',
        'Select legal entities and fiscal year 2026, enter the voucher number and run in batch.',
      ],
      explanation:
        'Main accounts and parameters drive what gets carried forward or closed, and the next fiscal year must exist for the opening period. The template is defined once, then the run asks for entities, year and a manually entered voucher shared by all selected entities.',
      source: U.trYearEnd,
    },
    {
      id: 'a11-029',
      kind: 'bucket',
      objectiveId: '1.5.1',
      tier: 2,
      prompt: 'Sort each year-end setting to where it is configured.',
      buckets: ['General ledger parameters', 'Year-end close template setup', 'Main accounts'],
      cards: [
        { text: 'Create closing transactions during transfer', bucket: 'General ledger parameters' },
        { text: 'Delete existing year-end entries when re-closing the year', bucket: 'General ledger parameters' },
        { text: 'Retained earnings main account per legal entity', bucket: 'Year-end close template setup' },
        { text: 'Transfer balance sheet dimensions', bucket: 'Year-end close template setup' },
        { text: 'Close all / Close single per dimension', bucket: 'Year-end close template setup' },
        { text: 'Opening account', bucket: 'Main accounts' },
      ],
      explanation:
        'Fiscal year close options live on General ledger parameters, dimension handling and retained earnings accounts on the template, and the Opening account that redirects a balance to a new account is set on the main account.',
      source: U.yearEnd,
    },
    {
      id: 'a11-030',
      kind: 'form',
      objectiveId: '1.5.1',
      tier: 3,
      prompt:
        'Halcyon\'s auditors want P&L accounts to show zero at the end of 2026 in the closing period, not just opening balances in 2027. Which parameter do you set to Yes?',
      form: {
        navPath: 'General ledger > Ledger setup > General ledger parameters',
        title: 'General ledger parameters',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: 'Fiscal year close',
            fields: [
              { id: 'year_ending_period_closing_posting', label: 'Create closing transactions during transfer', type: 'toggle', value: 'No' },
              { id: 'year_ending_year_closed', label: 'Set fiscal year status to permanently closed', type: 'toggle', value: 'No' },
            ],
          },
          {
            name: 'Ledger settlements',
            fields: [
              { id: 'ledger_parameters_enable_adv_awareness_option', label: 'Enable advanced awareness options', type: 'toggle', value: 'Yes', group: 'Advanced awareness options parameters' },
            ],
          },
        ],
      },
      answer: ['year_ending_period_closing_posting'],
      explanation:
        'Create closing transactions during transfer posts a Closing transaction in the year being closed that brings balances to zero, in addition to the Opening transaction. Permanently closing the year would block adjustments and is not best practice, and the delete option only matters on reruns.',
      source: U.yearEnd,
    },
    {
      id: 'a11-031',
      kind: 'form',
      objectiveId: '1.5.1',
      tier: 2,
      prompt:
        'HAL-UK, HAL-US and HAL-DE use the same fiscal calendar. Halcyon wants balance sheet opening balances to keep their dimensions. Which template field do you set?',
      form: {
        navPath: 'General ledger > Ledger setup > Year-end close template setup',
        title: 'Year end close',
        actions: ['New', 'Delete', 'Run fiscal close'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'ledger_fiscal_close_group_name', label: 'Group name', type: 'text', value: 'HAL-GROUP' },
              { id: 'ledger_fiscal_close_group_fiscal_calendar1', label: 'Fiscal calendar', type: 'lookup', value: 'HAL-CAL' },
            ],
          },
          {
            name: 'Legal entities',
            fields: [
              { id: 'ledger_name', label: 'Legal entity', type: 'text', value: 'HAL-UK' },
            ],
          },
          {
            name: 'Balance sheet financial dimensions',
            fields: [
              { id: 'transfer_balance_sheet_dimensions', label: 'Transfer balance sheet dimensions', type: 'toggle', value: 'No' },
            ],
          },
        ],
      },
      answer: ['transfer_balance_sheet_dimensions'],
      explanation:
        'Transfer balance sheet dimensions decides whether balance sheet dimensions are kept on the opening transaction; Microsoft recommends Yes. The Close all / Close single settings apply only to P&L dimensions moving to retained earnings, and the retained earnings account is set per legal entity.',
      source: U.yearEnd,
    },
    {
      id: 'a11-032',
      kind: 'match',
      objectiveId: '1.5.1',
      tier: 1,
      prompt: 'Match each year-end term to its meaning.',
      pairs: [
        { left: 'Opening transaction', right: 'Always created; brings balances into the new year and P&L results into retained earnings' },
        { left: 'Closing transaction', right: 'Optional; brings P&L balances to zero in the year being closed' },
        { left: 'Close all', right: 'Keeps a retained earnings balance per dimension value combination' },
        { left: 'Reverse year-end close', right: 'Deletes the opening and closing vouchers and marks the record Reversed' },
      ],
      explanation:
        'The opening transaction is always generated while the closing transaction depends on a parameter. Close all is the default dimension handling. Reversal runs in batch, and Show reversed reveals reversed records.',
      source: U.yearEnd,
    },

    // ================================================= 1.5.3 Financial reports
    {
      id: 'a11-033',
      kind: 'mcq',
      objectiveId: '1.5.3',
      tier: 1,
      prompt: 'Which building block of a financial report defines the periods, book codes and calculations shown across the report?',
      options: ['Column definition', 'Row definition', 'Reporting tree definition', 'Dimension value set'],
      answer: [0],
      explanation:
        'The column definition sets the periods, book codes (actual or budget) and column calculations. Rows define the line items and accounts, trees define the organisational hierarchy, and dimension value sets are reusable filters.',
      source: U.frComponents,
    },
    {
      id: 'a11-034',
      kind: 'mcq',
      objectiveId: '1.5.3',
      tier: 2,
      prompt: 'Priya wants a column showing year-to-date activity including the opening balance for the year. Which Periods covered value do you use on the FD column?',
      options: ['YTD', 'PERIODIC', 'PERIODIC/BB', 'YTD/BB'],
      answer: [0],
      explanation:
        'YTD shows year-to-date activity including the beginning balance. PERIODIC shows activity for the period range, PERIODIC/BB the beginning balance for that range, and YTD/BB only the beginning balance for the year.',
      source: U.frColumns,
    },
    {
      id: 'a11-035',
      kind: 'mcq',
      objectiveId: '1.5.3',
      tier: 3,
      prompt:
        'On Halcyon\'s income statement, Sales appear as negative numbers and the budget variance column shows revenue shortfalls as positive. What fixes both? (Choose two.)',
      options: [
        'Enter C in the Normal balance cell of the revenue rows.',
        'Apply the XCR print control to the variance CALC column.',
        'Change the Sales row format code to DES.',
        'Set the revenue column type to ACCT.',
        'Apply the NP print control to the revenue rows.',
      ],
      answer: [0, 1],
      explanation:
        'C in Normal balance reverses the sign of credit-balance rows such as revenue, and XCR on a CALC column flips the sign for rows marked C so unfavourable variances are negative. DES makes a row a heading with no amounts, ACCT prints account codes, and NP suppresses printing.',
      source: U.frRowCells,
    },
    {
      id: 'a11-036',
      kind: 'match',
      objectiveId: '1.5.3',
      tier: 2,
      prompt: 'Match each column type code to what it displays.',
      pairs: [
        { left: 'FD', right: 'Financial data from the row\'s Link to Financial Dimensions' },
        { left: 'CALC', right: 'Result of a formula over other columns' },
        { left: 'DESC', right: 'Row descriptions from the row definition' },
        { left: 'ACCT', right: 'The account or dimension values for each row' },
        { left: 'ROW', right: 'The row codes from the row definition' },
      ],
      explanation:
        'Every column definition needs at least one DESC column and one amount column (FD, WKS or CALC). ACCT and ROW are helper columns that print account values and row codes.',
      source: U.frColumns,
    },
    {
      id: 'a11-037',
      kind: 'match',
      objectiveId: '1.5.3',
      tier: 2,
      prompt: 'Match each row definition format code to its action.',
      pairs: [
        { left: 'TOT', right: 'Totals rows with + and - or a range such as 100:330' },
        { left: 'CAL', right: 'Calculation with *, /, IF/THEN/ELSE; row codes need @' },
        { left: 'DES', right: 'Heading or blank line' },
        { left: '===', right: 'Double underline under amount columns' },
        { left: '(blank)', right: 'Financial data detail row' },
      ],
      explanation:
        'A blank format code means the row pulls financial data. TOT handles simple totals, CAL complex formulas where @ marks a row code (otherwise a number is treated as an amount), DES is for headings, and --- or === draw underlines.',
      source: U.frRowCells,
    },
    {
      id: 'a11-038',
      kind: 'sequence',
      objectiveId: '1.5.3',
      tier: 2,
      prompt: 'Put the steps to build a new departmental income statement in order.',
      steps: [
        'On General ledger > Inquiries and reports > Financial reports, select New to open Report designer.',
        'Create the row definition with line items and Link to Financial Dimensions.',
        'Create the column definition with DESC, FD and CALC columns.',
        'Create a reporting tree definition with a unit per department.',
        'Create the report definition linking the row, column and tree definitions.',
        'Generate the report and review it.',
      ],
      explanation:
        'Report designer opens from the Financial reports list. Rows, columns and the optional tree are the building blocks, the report definition combines them (with at most one tree), and generation produces the report.',
      source: U.frComponents,
    },
    {
      id: 'a11-039',
      kind: 'bucket',
      objectiveId: '1.5.3',
      tier: 2,
      prompt: 'Sort each element to the building block where you set it.',
      buckets: ['Row definition', 'Column definition', 'Reporting tree definition'],
      cards: [
        { text: 'Normal balance', bucket: 'Row definition' },
        { text: 'Link to Financial Dimensions', bucket: 'Row definition' },
        { text: 'Book code/Attribute category', bucket: 'Column definition' },
        { text: 'Periods covered', bucket: 'Column definition' },
        { text: 'Rollup %', bucket: 'Reporting tree definition' },
        { text: 'Unit security', bucket: 'Reporting tree definition' },
      ],
      explanation:
        'Rows hold sign handling and the account links, columns hold book codes and periods, and trees hold reporting units with rollup percentages and unit-level security.',
      source: U.frComponents,
    },

    // ================================================= 1.5.6 Consolidation using financial reports
    {
      id: 'a11-040',
      kind: 'mcq',
      objectiveId: '1.5.6',
      tier: 2,
      prompt: 'Halcyon owns 80% of HAL-DE. In the reporting tree, what do you enter in Rollup % for the HAL-DE unit so only 80% reaches the group total?',
      options: ['80', '.8, with Allow rollup less than 1% cleared', '0.008', '20'],
      answer: [0],
      explanation:
        'Enter whole percentages such as 80. A decimal like .8 is read as 0.8 percent, unless you are deliberately working below 1%, and 20 would roll up the minority share instead. The HAL-DE unit report itself still shows 100%.',
      source: U.frTrees,
    },
    {
      id: 'a11-041',
      kind: 'mcq',
      objectiveId: '1.5.6',
      tier: 3,
      prompt:
        'HAL-US uses chart US-COA while HAL-UK and HAL-DE use HAL-COA. Priya wants one consolidated income statement from Financial reporting, without a consolidation company. What do you do?',
      options: [
        'Add a second Link to Financial Dimensions column to the row definition for US-COA accounts, and select the right link per company in the reporting tree.',
        'Create a consolidation company and run Consolidate online first.',
        'Map US-COA to HAL-COA with consolidation account groups.',
        'Create separate row definitions and add the results in Excel.',
      ],
      answer: [0],
      explanation:
        'Financial reporting supports multiple charts of accounts with several Link to Financial Dimensions columns in one row definition; the tree chooses which link each company uses. A consolidation company or consolidation account groups belong to Consolidate online, and Excel would lose drill-down.',
      source: U.consolStatements,
    },
    {
      id: 'a11-042',
      kind: 'mcq',
      objectiveId: '1.5.6',
      tier: 3,
      prompt:
        'Priya wants intercompany sales removed from the group income statement in Financial reporting, but the elimination columns must not print. Which design matches Microsoft\'s approach?',
      options: [
        'Non-printing FD columns filtered with a dimension filter to the intercompany accounts, subtracted in a CALC column for the consolidated total.',
        'A DESC column with the intercompany account numbers.',
        'A reporting tree unit with a negative Rollup %.',
        'Posting the eliminations to the Budget posting layer.',
      ],
      answer: [0],
      explanation:
        'Microsoft\'s example uses columns restricted to the intercompany accounts that do not print, totals them and excludes them from the consolidated column. DESC columns show text only, Rollup % allocates ownership rather than eliminating, and posting layers are unrelated to report-time elimination.',
      source: U.consolStatements,
    },
    {
      id: 'a11-043',
      kind: 'sequence',
      objectiveId: '1.5.6',
      tier: 2,
      prompt: 'Put the steps to show HAL-UK, HAL-US and HAL-DE side by side with a group total in order.',
      steps: [
        'Create a row definition that includes all accounts needed in all companies.',
        'Create a reporting tree with a reporting unit for each company.',
        'In the column definition, add an FD column for each company.',
        'Set the Reporting Unit cell of each FD column to that company\'s unit.',
        'Add a total column and headers, and link everything in the report definition.',
      ],
      explanation:
        'The tree must exist before columns can be restricted to its units. Each FD column is limited to one company with the Reporting Unit field; a column without a unit shows consolidated data for all companies.',
      source: U.consolStatements,
    },
    {
      id: 'a11-044',
      kind: 'match',
      objectiveId: '1.5.6',
      tier: 2,
      prompt: 'Match each currency translation type in Financial reporting to its typical use.',
      pairs: [
        { left: 'Weighted average', right: 'Profit and loss accounts (most common)' },
        { left: 'Average', right: 'Alternative for profit and loss accounts' },
        { left: 'Current', right: 'Balance sheet accounts, at the rate on or before the report date' },
        { left: 'Transaction date', right: 'Fixed asset accounts, at the acquisition date rate' },
      ],
      explanation:
        'The Currency translation type is set on each main account with the Financial reporting exchange rate type. Weighted average weights rates by days in effect, Average divides the sum of rates by their count, Current uses the spot rate, and Transaction date is the historical rate.',
      source: U.consolStatements,
    },
    {
      id: 'a11-045',
      kind: 'bucket',
      objectiveId: '1.5.6',
      tier: 3,
      prompt: 'Sort each consolidation scenario by the tool Microsoft lists as supporting it.',
      buckets: ['Financial reporting only', 'Both Financial reporting and Consolidate online'],
      cards: [
        { text: 'Multilevel consolidations across an organization hierarchy', bucket: 'Financial reporting only' },
        { text: 'Business unit consolidations', bucket: 'Financial reporting only' },
        { text: 'Consolidating draft budgets', bucket: 'Financial reporting only' },
        { text: 'Multiple charts of accounts across legal entities', bucket: 'Both Financial reporting and Consolidate online' },
        { text: 'Different fiscal calendars across legal entities', bucket: 'Both Financial reporting and Consolidate online' },
        { text: 'Consolidations that involve eliminations', bucket: 'Both Financial reporting and Consolidate online' },
      ],
      explanation:
        'Consolidate online supports single-level consolidations, eliminations, multiple charts, different calendars and multiple reporting currencies. Multilevel and business unit consolidations use reporting trees, and draft budgets cannot be processed in a consolidation company, so those need Financial reporting.',
      source: U.consolOverview,
    },

    // ================================================= 1.5.5 Legal entity for consolidation
    {
      id: 'a11-046',
      kind: 'mcq',
      objectiveId: '1.5.5',
      tier: 2,
      prompt:
        'Halcyon wants to post manual elimination journals each month and also hold the consolidated balances. Why might they create a separate elimination company rather than one company for both?',
      options: [
        'Daily journals cannot be posted in a consolidation company, but they can be posted in an elimination company.',
        'An elimination company cannot have a chart of accounts.',
        'Consolidation companies cannot use elimination rules.',
        'A company can only have one of the two checkboxes selected.',
      ],
      answer: [0],
      explanation:
        'A consolidation company does not accept daily journals; balances there are adjusted only through Closing period adjustments, while an elimination company accepts them. A company can be used for both processes, and both kinds of company have a full ledger setup.',
      source: U.consolOverview,
    },
    {
      id: 'a11-047',
      kind: 'mcq',
      objectiveId: '1.5.5',
      tier: 3,
      prompt:
        'Halcyon plans to buy a Mexican company that would report through HAL-US. The board wants MXN translated to USD first, then to GBP. What is the minimum consolidation setup?',
      options: [
        'Two consolidation companies: a USD sub-consolidation, then the GBP group company.',
        'One GBP consolidation company with the MXN company set to Transaction date rates.',
        'One GBP consolidation company with HAL-US as the elimination company.',
        'One consolidation company with reporting currency USD.',
      ],
      answer: [0],
      explanation:
        'Consolidation always translates from the source company\'s currency directly to the consolidation company\'s currency, so a single GBP company would translate MXN straight to GBP. A two-step translation requires an intermediate USD consolidation company.',
      source: U.consolOverview,
    },
    {
      id: 'a11-048',
      kind: 'sequence',
      objectiveId: '1.5.5',
      tier: 2,
      prompt: 'Put the steps to prepare HAL-GRP as the consolidated legal entity in order.',
      steps: [
        'Organization administration > Organizations > Legal entities: create HAL-GRP and select Use for financial consolidation process.',
        'Switch to HAL-GRP and, on the Ledger page, select chart of accounts, fiscal calendar, accounting currency and exchange rate type.',
        'Set up currency exchange rates for USD and EUR in the relevant periods.',
        'On Accounts for automatic transactions, set the account for consolidation differences.',
        'Select the main accounts used for foreign currency revaluation adjustments.',
        'Run Consolidations > Consolidate online.',
      ],
      explanation:
        'The legal entity must exist with the consolidation option before its ledger can be configured. Exchange rates and consolidation difference accounts are needed when subsidiaries use foreign currencies, and only then is the consolidation run.',
      source: U.prepareLe,
    },
    {
      id: 'a11-049',
      kind: 'form',
      objectiveId: '1.5.5',
      tier: 1,
      prompt: 'You are creating HAL-ELIM, a company used only to post elimination entries. Which field do you select?',
      form: {
        navPath: 'Organization administration > Organizations > Legal entities',
        title: 'Legal entities',
        actions: ['New', 'Delete', 'View in hierarchy', 'Registration IDs', 'Registration ID search', 'Electronic document properties'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'omlegal_entity_data_area', label: 'Company', type: 'text', value: 'HAL-ELIM' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'company_info_is_consolidation_company', label: 'Use for financial consolidation process', type: 'toggle', value: 'No' },
              { id: 'company_info_is_elimination_company', label: 'Use for financial elimination process', type: 'toggle', value: 'No' },
            ],
          },
          {
            name: 'Registration numbers',
            fields: [
              { id: 'foreign_organization_ru_ralien_corp_country', label: 'Country/region', type: 'text', value: 'GBR', group: 'Foreign organization' },
            ],
          },
        ],
      },
      answer: ['company_info_is_elimination_company'],
      explanation:
        'Elimination rules can only post to a company with Use for financial elimination process selected. Use for financial consolidation process marks the company that receives consolidated balances; a company can have one or both.',
      source: U.elimRules,
    },
    {
      id: 'a11-050',
      kind: 'bucket',
      objectiveId: '1.5.5',
      tier: 2,
      prompt: 'Sort each statement by the type of company it applies to.',
      buckets: ['Consolidation company', 'Elimination company'],
      cards: [
        { text: 'Cannot post daily journals', bucket: 'Consolidation company' },
        { text: 'Balances adjusted only through Closing period adjustments', bucket: 'Consolidation company' },
        { text: 'Needs a year-end close run to get opening balances', bucket: 'Consolidation company' },
        { text: 'Destination of elimination rules', bucket: 'Elimination company' },
        { text: 'Can post daily journals', bucket: 'Elimination company' },
      ],
      explanation:
        'Only operating balances are consolidated, so a consolidation company needs its own year-end close, and it is adjusted via Closing period adjustments, not journals. An elimination company is the target of elimination rules and accepts daily journals.',
      source: U.consolOverview,
    },
    {
      id: 'a11-051',
      kind: 'match',
      objectiveId: '1.5.5',
      tier: 2,
      prompt: 'Match each account-mapping option for consolidation to its use.',
      pairs: [
        { left: 'Use consolidation account = No', right: 'Balances go to the same account number; missing accounts are created' },
        { left: 'Consolidation account on the main account', right: 'One fixed target account per subsidiary account' },
        { left: 'Consolidation account groups', right: 'Different roll-ups for different consolidations, such as a statutory chart' },
        { left: 'Additional consolidation accounts', right: 'Maps each main account to its account within a group' },
      ],
      explanation:
        'You can consolidate on the source accounts, map each main account through its Consolidation account field, or define consolidation account groups and map accounts per group on Additional consolidation accounts.',
      source: U.trConsol,
    },

    // ================================================= 1.5.2 Consolidation online
    {
      id: 'a11-052',
      kind: 'mcq',
      objectiveId: '1.5.2',
      tier: 1,
      prompt: 'What must be enabled before you can create templates on the Consolidation online templates page?',
      options: [
        'The Consolidate online using templates feature in Feature management.',
        'Use for financial elimination process on every subsidiary.',
        'The Performance enhancement for large consolidations feature.',
        'Budget control.',
      ],
      answer: [0],
      explanation:
        'Templates require the Consolidate online using templates feature. The elimination flag belongs on the elimination company only, the performance feature splits processing into parallel tasks, and budget control is unrelated.',
      source: U.consolTemplates,
    },
    {
      id: 'a11-053',
      kind: 'mcq',
      objectiveId: '1.5.2',
      tier: 3,
      prompt:
        'Priya wants intercompany sales eliminated in the same run as the monthly consolidation, but the controller must review the elimination journal before it posts. What do you set on the template\'s Elimination FastTab?',
      options: [
        'Select the elimination rule with Proposal options = Proposal only.',
        'Select the elimination rule with Proposal options = Post only.',
        'Leave the rule blank and set Include actual amounts to No.',
        'Set the HAL-US ownership to 0%.',
      ],
      answer: [0],
      explanation:
        'Proposal only processes the elimination during consolidation but leaves the journal to be posted later; Post only posts in one step. Clearing actual amounts or ownership would remove the data instead of eliminating intercompany amounts.',
      source: U.consolTemplates,
    },
    {
      id: 'a11-054',
      kind: 'mcq',
      objectiveId: '1.5.2',
      tier: 2,
      prompt:
        'On the Currency translation FastTab, which Apply exchange rate from option should Halcyon use for fixed asset accounts that must stay at historical rates?',
      options: ['Transaction date', 'Consolidation date', 'User defined rate', 'Reporting currency'],
      answer: [0],
      explanation:
        'Transaction date uses each transaction\'s date, the historical rate often used for fixed assets. Consolidation date is the spot or month-end rate, User defined rate suits averages or fixed rates, and Reporting currency is a Select consolidation amount from option, not a rate source.',
      source: U.consolTemplates,
    },
    {
      id: 'a11-055',
      kind: 'sequence',
      objectiveId: '1.5.2',
      tier: 2,
      prompt: 'Put the steps to run March\'s consolidation with template HAL-MONTHLY in order.',
      steps: [
        'Open Consolidate online in HAL-GRP and select Perform consolidation.',
        'Enter the From and To dates for March.',
        'Select the template HAL-MONTHLY.',
        'Set Rebuild balances during consolidation process to Yes.',
        'Set Batch process if required and select OK.',
        'Review the transactions on the Consolidation history tab and select Reviewed.',
      ],
      explanation:
        'The period is entered at run time because templates do not store it. Rebuilding balances keeps the trial balance accurate for the consolidated dates. Marking the history record Reviewed locks its notes.',
      source: U.consolOnline,
    },
    {
      id: 'a11-056',
      kind: 'sequence',
      objectiveId: '1.5.2',
      tier: 3,
      prompt: 'Halcyon runs eliminations separately from consolidation. Put the elimination proposal steps in order.',
      steps: [
        'In the elimination company, open the Elimination journal in Consolidations and select a journal name.',
        'Select Lines.',
        'Select Proposals > Elimination proposal.',
        'Select the source company and the elimination rule.',
        'Enter the start and end dates and the GL posting date.',
        'Review the amounts and post the journal.',
      ],
      explanation:
        'Elimination proposals run from journal lines in a company flagged for elimination. You pick the source company and rule, the date range to search, and the GL posting date, then review (amounts show in the original transaction currency) and post.',
      source: U.elimRules,
    },
    {
      id: 'a11-057',
      kind: 'form',
      objectiveId: '1.5.2',
      tier: 2,
      prompt:
        'Halcyon owns 80% of HAL-DE, and Priya wants only that share consolidated into HAL-GRP. On the template, which field do you change?',
      form: {
        navPath: 'Consolidations > Setup > Consolidation online template setup',
        title: 'Consolidation online templates',
        actions: ['New', 'Delete', 'Copy'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'header_pane_name', label: 'Name', type: 'text', value: 'HAL-GRP' },
              { id: 'header_pane_description', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'Legal entities',
            fields: [
              { id: 'legal_entity_company', label: 'Source legal entity', type: 'text', value: 'HAL-DE' },
              { id: 'legal_entity_proportion', label: 'Share', type: 'number', value: '100' },
              { id: 'legal_entity_profit_loss_balance', label: 'Account type of conversion differences', type: 'lookup' },
            ],
          },
          {
            name: 'Elimination',
            fields: [
              { id: 'elimination_rule', label: 'Rule', type: 'text' },
            ],
          },
          {
            name: 'Currency translation',
            fields: [
              { id: 'currency_translation_consolidate_amount_source', label: 'Select consolidation amount from', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['legal_entity_proportion'],
      explanation:
        'On the Legal entities FastTab, a Share below 100% rolls up only that percentage of the source legal entity to the consolidation company. Account type of conversion differences handles translation differences, and the elimination and currency translation settings do not apply ownership.',
      source: U.consolTemplates,
    },
    {
      id: 'a11-058',
      kind: 'form',
      objectiveId: '1.5.2',
      tier: 3,
      prompt:
        'After consolidating March, HAL-DE posted a late correction. Priya wants the March consolidation for HAL-DE processed again with exactly the same template and dates. Which button on the Consolidate online page do you use?',
      form: {
        navPath: 'Consolidations > Consolidate online',
        title: 'Consolidate online',
        actions: ['Consolidation online template setup', 'Perform consolidation', 'Reviewed'],
        tabs: [
          {
            name: 'Consolidation history',
            fields: [
              { id: 'rerun_consolidation', label: 'Rerun consolidation', type: 'button' },
              { id: 'ledger_consolidate_hist_delete', label: 'Reverse transaction', type: 'button' },
              { id: 'ledger_consolidate_timeline_dialog', label: 'View consolidation timeline', type: 'button' },
              { id: 'show_reversed', label: 'Show reversed', type: 'toggle' },
              { id: 'grid_process_date_time', label: 'Process date/time', type: 'date' },
              { id: 'grid_company_id', label: 'Company accounts', type: 'text', value: 'HAL-DE' },
              { id: 'grid_from_date', label: 'From date', type: 'date', value: '3/1/2027' },
              { id: 'grid_to_date', label: 'To date', type: 'date', value: '3/31/2027' },
              { id: 'grid_consolidate_template', label: 'Ledger consolidation template', type: 'lookup' },
              { id: 'grid_notes', label: 'Notes', type: 'text' },
            ],
          },
        ],
      },
      answer: ['rerun_consolidation'],
      explanation:
        'Rerun consolidation reprocesses the same template, dates and legal entity, removing the old transactions from the existing record and creating a new one. Reverse transaction only removes amounts, Perform consolidation starts a fresh run where you re-enter dates, and Reviewed locks the notes.',
      source: U.consolOnline,
    },
    {
      id: 'a11-059',
      kind: 'match',
      objectiveId: '1.5.2',
      tier: 2,
      prompt: 'Match each Consolidate online fact to its detail.',
      pairs: [
        { left: 'Posting layers consolidated', right: 'All posting layers' },
        { left: 'Posting layer for elimination journals', right: 'Current layer only' },
        { left: 'Balances that are consolidated', right: 'Operating balances only' },
        { left: 'Exchange rate changes after consolidating', right: 'Run foreign currency revaluation in the consolidation company' },
        { left: 'Main account segment order in the consolidation company', right: 'Always first, whatever the dimension order' },
      ],
      explanation:
        'Microsoft lists these related facts for Consolidate online: all layers are consolidated, eliminations post only to Current, opening balances need a year-end close in the consolidation company, revaluation keeps translated balances current, and Main account is always the first segment.',
      source: U.consolOverview,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Ledger calendar', definition: 'Page where period status (Open, On hold, Permanently closed) and module access are set per legal entity for a shared fiscal calendar.', objectiveId: '1.5.9', url: U.trPeriods },
    { term: 'On hold', definition: 'Period status that blocks posting but can be reopened, unlike Permanently closed.', objectiveId: '1.5.9', url: U.massClose },
    { term: 'Closing period', definition: 'A period with the same dates as an Open period, used to keep year-end and audit adjustments separate for reporting.', objectiveId: '1.5.9', url: U.fiscalCalendars },
    { term: 'Recalculate ledger periods', definition: 'Process run from the Ledger page in every legal entity after fiscal periods change, so posted transactions fall in the right periods.', objectiveId: '1.5.9', url: U.trPeriods },
    { term: 'Financial period close workspace', definition: 'Workspace that tracks closing tasks for a closing schedule by company, area and person, with dependencies and due dates.', objectiveId: '1.5.4', url: U.periodCloseWs },
    { term: 'Closing schedule', definition: 'Assigns one financial close template to a period end date, calendar and companies, generating dated tasks in the workspace.', objectiveId: '1.5.4', url: U.periodCloseWs },
    { term: 'Relative due date', definition: 'Number of days before or after the period end date when a template task is due.', objectiveId: '1.5.4', url: U.periodCloseWs },
    { term: 'Date of rate', definition: 'In GL foreign currency revaluation, the date whose exchange rate is used, independent of the balance date range.', objectiveId: '1.5.8', url: U.glReval },
    { term: 'Unrealized gain or loss (GL)', definition: 'Difference posted by GL revaluation between an account\'s current book value and its value at the new rate. Previous runs are not reversed.', objectiveId: '1.5.8', url: U.glReval },
    { term: 'Ledger settlement', definition: 'Matching offsetting debits and credits on selected GL accounts so open items explain the balance. Marked amount must be zero.', objectiveId: '1.5.7', url: U.ledgerSettle },
    { term: 'Settlement ID', definition: 'Identifier shared by lines settled together. Reversing any line reverses every line with that ID.', objectiveId: '1.5.7', url: U.ledgerSettle },
    { term: 'Year-end close template', definition: 'Defines legal entities sharing a fiscal calendar, their retained earnings accounts and how dimensions are carried to opening balances.', objectiveId: '1.5.1', url: U.yearEnd },
    { term: 'Close all / Close single', definition: 'Year-end dimension options: Close all keeps retained earnings per dimension value; Close single summarises into one entered (or blank) value.', objectiveId: '1.5.1', url: U.yearEnd },
    { term: 'Opening transaction', definition: 'Always created by the year-end close: carries balance sheet balances forward and moves the P&L result to retained earnings.', objectiveId: '1.5.1', url: U.yearEnd },
    { term: 'Row definition', definition: 'Financial report building block listing line items, format codes, normal balance and the accounts linked to each row.', objectiveId: '1.5.3', url: U.frComponents },
    { term: 'Column definition', definition: 'Financial report building block defining periods, book codes, calculations and formatting for each column.', objectiveId: '1.5.3', url: U.frColumns },
    { term: 'Reporting tree definition', definition: 'Optional organisation hierarchy of detail and summary reporting units. A report definition links to one tree at a time.', objectiveId: '1.5.3', url: U.frTrees },
    { term: 'Rollup %', definition: 'Reporting tree column giving the percentage of a unit rolled up to its parent, used for minority interest.', objectiveId: '1.5.6', url: U.frTrees },
    { term: 'Reporting Unit (column)', definition: 'Column definition cell that restricts an FD column to one unit of the reporting tree, used for side-by-side company reports.', objectiveId: '1.5.6', url: U.consolStatements },
    { term: 'Consolidation company', definition: 'Legal entity with Use for financial consolidation process selected that receives consolidated balances. Daily journals cannot be posted there.', objectiveId: '1.5.5', url: U.consolOverview },
    { term: 'Elimination company', definition: 'Legal entity with Use for financial elimination process selected; the destination for elimination rules and able to post daily journals.', objectiveId: '1.5.5', url: U.elimRules },
    { term: 'Consolidation account group', definition: 'A set of consolidation accounts, mapped on Additional consolidation accounts, letting the same chart roll up in different ways.', objectiveId: '1.5.5', url: U.consolOverview },
    { term: 'Consolidate online', definition: 'Consolidations process that stores balances by date from same-database legal entities in a consolidation company, now driven by templates.', objectiveId: '1.5.2', url: U.consolOnline },
    { term: 'Consolidation online template', definition: 'Reusable settings for Consolidate online: accounts, dimensions, legal entities and ownership, elimination, currency translation and budget.', objectiveId: '1.5.2', url: U.consolTemplates },
    { term: 'Elimination rule', definition: 'Rule that creates elimination entries in the elimination company using Net change or Fixed lines and a journal of type Elimination.', objectiveId: '1.5.2', url: U.elimRules },
  ],
};

export default pack;
