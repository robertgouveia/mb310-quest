// Act 7 - Subscriptions Wing (MB-310 objectives 2.3.1-2.3.6, Configure and manage subscription billing)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const AR = 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable';
const TR = 'https://learn.microsoft.com/en-us/training/modules';

const U = {
  generateInvoice: `${AR}/sb-generate-invoice`,
  billingSchedules: `${AR}/sb-billing-schedules`,
  parameters: `${AR}/sb-recur-bill-parameters`,
  periodicTasks: `${AR}/sb-periodic-tasks`,
  terminate: `${AR}/terminate-billing-schedule`,
  milestone: `${AR}/sb-milestonebilling`,
  deferrals: `${AR}/sb-deferrals`,
  deferralTransactions: `${AR}/sb-deferral-transactions`,
  deferralSchedules: `${AR}/sb-deferrals-schedules`,
  trEnable: `${TR}/get-started-subscription-billing-finance/enable-subscription-billing`,
  trCreateSchedules: `${TR}/get-started-subscription-billing-finance/create-billing-schedules`,
  trMilestone: `${TR}/get-started-subscription-billing-finance/milestone-billing`,
  trDeferrals: `${TR}/get-started-subscription-billing-finance/revenue-expense-deferrals`,
};

const pack: ContentPack = {
  actId: 'a7',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a7m1
    {
      missionId: 'a7m1',
      story:
        "Marta Vogel, revenue controller: \"We sold 200 machine maintenance contracts this year: some billed monthly, some quarterly, one big refit billed by milestone. Today a clerk keys every invoice by hand from a spreadsheet, so some customers are billed twice and others not at all. When a customer pauses or cancels, nobody knows what to credit. I want D365 to hold the billing schedules and generate the invoices.\"",
      concepts: [
        {
          heading: 'Accounting basics: recurring billing',
          body:
            "A subscription or service contract promises the customer something over time, for example 12 months of maintenance for GBP 12,000. Billing is WHEN you send invoices (monthly, quarterly, up front). Revenue recognition is WHEN you record the income as earned. They are separate decisions: you can bill a year up front but earn the revenue month by month.\n\nIn Dynamics 365 Finance, Subscription billing covers both:\n- **Recurring contract billing**: billing schedules that generate invoices\n- **Revenue and expense deferrals**: deferral schedules that recognise revenue or expense over time\n- **Multiple element revenue allocation**: splitting a contract price across performance obligations",
        },
        {
          heading: 'Turning it on and the building blocks',
          body:
            "In Feature management, the Revenue recognition feature (deprecated in January 2024) must be disabled. Enable **Subscription billing** first, then at least one of Recurring contract billing, Revenue and expense deferrals, or Multiple element revenue allocation. Billing schedules with projects also needs Recurring contract billing (version 10.0.32 and later).\n\nSetup lives under Subscription billing > Recurring contract billing > Setup:\n- **Recurring contract billing parameters**: company defaults (default billing schedule group, termination type, proration, invoice options, hold user group)\n- **Billing schedule group**: defaults for new schedules\n- **Item group setup**: proration, renewal alignment, top billing\n- **Milestone templates** and **Items** (item setup)",
        },
        {
          heading: 'Billing schedule groups and item types',
          body:
            "A billing schedule group supplies default values that you can change on each schedule:\n- **Billing frequency**: One-time, Daily, Monthly, Quarterly, Semiannually, Annually\n- **Billing interval**: for example Monthly with interval 2 bills every other month\n- **Pricing method**: Standard (released product price), Flat, Tier (each bracket filled in turn), Flat Tier (extended price of the bracket the quantity falls in)\n- **Item type**: Standard (static quantity), Usage (meter readings), Milestone (with a milestone template), Consumption (enter the quantity consumed)\n- **Invoice separately**, **Renew automatically** with **Lines to add per renewal**, **Escalation** (price increases)\n\nAssign one group as the default on the parameters page.",
        },
        {
          heading: 'Billing schedules and generating invoices',
          body:
            "Create a schedule at Subscription billing > Recurring contract billing > Billing schedules > All billing schedules > New: choose the billing schedule group, customer, start date and number of periods. Then add lines (item, item type, pricing method, dates). The billing frequency can't be changed after the first invoice.\n\n**Generate invoice** (from the schedule, or Periodic tasks for many schedules) creates normal sales orders or free text invoices. **Posting option**:\n- Create sales order\n- Show Posting invoice or Create invoice proposal page\n- Create free text invoice (when the invoice transaction type is free text)\n- Post invoice automatically\n\n**Consolidation**: Consolidate all periods, by customer, by item, and Split by item group (top billing). Generate invoice batch processing runs it as a recurring batch.",
        },
        {
          heading: 'Hold, price update and termination',
          body:
            "- **Place hold** (or Mass hold): with **Adjust schedule** = Yes, billing lines after the hold date are removed and the period is prorated; with No, only the status changes to On hold. Removing a hold needs a user group set in **Remove hold user group override**.\n- **Price update** utility: change prices by percentage or amount (Flat) or refresh from the item price (Standard). Already billed periods are not affected. Not for usage, escalation, milestone or revenue split lines.\n- **Terminate**: the schedule or line must be Active, not On hold. **Termination type**: Adjust schedule, Bill remaining, No adjustment. **Credit option**: Issue credit, Credit adjustment, No credit (only with No adjustment).\n- **Milestone billing**: invoice each milestone once its end (completion) date is set.",
        },
      ],
      example: {
        heading: 'Worked example: a maintenance contract through its life',
        body:
          "Customer Brightwater Foods signs a two-year maintenance contract for GBP 300 a month. Marta uses billing schedule group MAINT-M (Monthly, interval 1, Flat pricing, Standard item type) and creates the schedule from 1 April with 24 periods.\n\n- **April**: Generate invoice with Posting option = Post invoice automatically creates and posts a sales order for GBP 300.\n- **Pause**: the plant closes for refurbishment. Marta places a hold with Adjust schedule = Yes and Hold date 11 April on next year's April line: the period becomes 1 to 10 April, prorated to 10/30 x 300 = GBP 100, and later lines are removed.\n- **Resume**: Remove hold with Remove date 11 April restores 11 to 30 April at GBP 200 and the remaining periods.\n- **Price rise**: the Price update utility adds 5% to Flat lines; periods already invoiced stay at GBP 300, unbilled ones become GBP 315.\n- **Cancellation**: terminating with Adjust schedule cuts billing at the termination date and adjusts the linked deferral schedule.",
      },
      learnLinks: [
        { title: 'Training: Enable subscription billing', url: U.trEnable },
        { title: 'Training: Create billing schedules', url: U.trCreateSchedules },
        { title: 'Recurring contract billing parameters', url: U.parameters },
        { title: 'Create billing schedules', url: U.billingSchedules },
        { title: 'Generate invoices from billing schedules', url: U.generateInvoice },
        { title: 'Periodic tasks in Recurring contract billing', url: U.periodicTasks },
        { title: 'Terminate billing schedules', url: U.terminate },
        { title: 'Milestone billing', url: U.milestone },
        { title: 'Training: Milestone billing', url: U.trMilestone },
      ],
    },
    // ------------------------------------------------------------ a7m2
    {
      missionId: 'a7m2',
      story:
        "Marta Vogel: \"The billing is fixed, but the auditors have flagged the real problem: when we invoice a year's maintenance in January, the whole GBP 12,000 hits revenue in January. Same story on the cost side: our annual software support from the vendor is expensed the day the invoice arrives. Revenue and expenses must follow the months the service is delivered.\"",
      concepts: [
        {
          heading: 'Accounting basics: deferral and recognition',
          body:
            "Under accrual accounting (and standards such as IFRS 15 and ASC 606), revenue is recognised when it is earned, not when it is invoiced.\n\n- **Deferred revenue** (unearned revenue) is a LIABILITY: the customer has paid or been billed, but you still owe the service. Each month you move a slice from the liability to revenue.\n- **Prepaid expense** (deferred expense) is an ASSET: you have paid for something you will use up over time. Each month you move a slice from the asset to expense.\n\nExample: GBP 12,000 billed on 1 January for 12 months. At invoice: debit receivable, credit deferred revenue 12,000. Each month: debit deferred revenue, credit revenue 1,000.",
        },
        {
          heading: 'How deferrals are set up',
          body:
            "Pages under Subscription billing > Revenue and expense deferrals > Setup:\n- **Revenue and expense deferral parameters**: company rules (Schedule, Recognition and Number sequences tabs)\n- **Deferral templates**: straight-line templates (Daily, Monthly or Fiscal periods; lines of type Recognized or Skipped)\n- **Event based deferral templates**: recognise on events (Variable amount, Equal amount, Percentage, Percentage of completion, Variable quantity)\n- **Deferral defaults**: deferral and recognition accounts and templates by transaction type (Sales order, Purchasing, General journal, Free text invoice, Invoice journal)\n- **Items deferred by default**: which items, item groups or categories are deferred (Sales order and Purchasing tabs)\n- **Deferral charges**: which charge codes are deferred\n\nDeferral schedules can't be created on their own; they are created from posted transactions or billing schedules.",
        },
        {
          heading: 'Key deferral parameters',
          body:
            "- **Equal per period**: Yes = same amount each period (partial periods prorated); No = by number of days.\n- **Default deferral start date**: Transaction date, Beginning of current month, Beginning of next month, or Rule of 15 (1st to 15th = this month; 16th or later = next month).\n- **Sales / Purchasing discount deferral option**: separate schedule for the discount, or merge it.\n- **Consolidate prior periods**: combine back-dated periods onto one line.\n- **Short-term deferral method**: None, Rolling periods (12 months) or Fixed year.\n- **Deferral posting method**: Balance sheet or Profit and loss (extra initial recognition and offset entries).\n- **Automatically post general journals** and **Summarize recognition journal** (Recognition tab).\n\nOn the recurring contract billing parameters, **Align deferral to billing** makes deferral dates match billing dates.",
        },
        {
          heading: 'Revenue vs expense deferrals: exam gotchas',
          body:
            "- An item is deferred automatically only if it is in **Items deferred by default** AND has accounts and a template on **Deferral defaults**. Without the defaults, lines aren't deferred.\n- On a sales order line, use **Deferrals** to open the Transaction deferral page. Lines created from a billing schedule are read-only there; use Modify schedule instead.\n- Deferred charges: sales orders only, at line level. To defer a header charge, add it as a deferred item line.\n- **Expense deferrals**: you can't add deferrals on a purchase order. Post the invoice from **Pending vendor invoices** and set deferrals per distribution (Financials > Distribute amounts > Deferrals).\n- Non-recoverable tax on a deferred line is included in the schedule amount; price and cost variance distributions post to the deferral account.\n- **Defer by account**: on journals, using a configured deferral account marks the line as deferred automatically.",
        },
        {
          heading: 'Managing recognition schedules',
          body:
            "Review schedules on **All deferral schedules** or **Active deferral schedules**.\n\n- **Recognition processing** (Periodic tasks): Recognition action = Create recognition journal; includes lines whose end date is on or before the **Cutoff date**; can summarise and run in batch. Use Reverse recognition journal to unrecognise.\n- **Accounting > Modify schedule**: with recognised lines, choose **Catch up** (recalculate the rest) or **Reversal** (reverse lines after the recalculation date, then recalculate).\n- **Accounting > Modify account**: change deferral, short-term or recognition account, optionally with adjustment entries.\n- **Hold > Place hold / Remove hold**: optionally transfer the balance to an on hold account. Held schedules don't appear on the Deferral balance report.\n- **Cancel > Unrecognized amounts** or **Complete schedule**.\n- **Credit adjustments**: Apply or Unapply credit notes.",
        },
      ],
      example: {
        heading: 'Worked example: deferring both sides',
        body:
          "**Revenue.** Halcyon invoices Brightwater Foods GBP 12,000 on 18 January for a year of maintenance (item MAINT-ANNUAL, in Items deferred by default, with deferred revenue account 250600, recognition account 401500 and a 12-month straight-line template). Default deferral start date = Rule of 15, so the 18th pushes the start to 1 February. With Equal per period = Yes:\n- Invoice: debit receivable 12,000, credit deferred revenue 12,000\n- Each month from February to January: debit deferred revenue 1,000, credit maintenance revenue 1,000, when Recognition processing runs with that month's cutoff date\n\n**Expense.** A vendor invoices GBP 6,000 for 12 months of software support. On Pending vendor invoices, the distribution is deferred to prepaid expenses (asset). Recognition processing then moves GBP 500 a month to software expense.",
      },
      learnLinks: [
        { title: 'Revenue and expense deferrals in Subscription billing', url: U.deferrals },
        { title: 'Deferral default transactions', url: U.deferralTransactions },
        { title: 'Deferral schedules', url: U.deferralSchedules },
        { title: 'Training: Set up revenue and expense deferrals', url: U.trDeferrals },
        { title: 'Recurring contract billing parameters', url: U.parameters },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 2.3.1 Generate sales documents from billing schedules
    {
      id: 'a7-001',
      kind: 'mcq',
      objectiveId: '2.3.1',
      tier: 1,
      prompt: 'On the Generate invoice page, which Posting option creates the sales order and posts the invoice without any further user step?',
      options: [
        'Post invoice automatically',
        'Create sales order',
        'Show Posting invoice or Create invoice proposal page',
        'Create free text invoice',
      ],
      answer: [0],
      explanation:
        'Post invoice automatically creates the sales order and posts the invoice (or creates and posts a project invoice proposal when a project is used). Create sales order stops at the order, the Show Posting invoice option opens a page for manual review, and Create free text invoice is only for the free text invoice transaction type.',
      source: U.generateInvoice,
    },
    {
      id: 'a7-002',
      kind: 'form',
      objectiveId: '2.3.1',
      tier: 2,
      prompt:
        'A customer billed GBP 100 a month wants January to March on a single invoice line: quantity 3, GBP 300. Which option on the Generate invoice page do you set to Yes?',
      form: {
        navPath: 'Subscription billing > Recurring contract billing > Billing schedules > All billing schedules > Generate invoice',
        title: 'Generate invoice',
        actions: [],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'sub_bill_invoice_parm_update_from_date', label: 'From date', type: 'date' },
              { id: 'sub_bill_invoice_parm_update_to_date', label: 'To date', type: 'date' },
              { id: 'sub_bill_invoice_parm_update_sub_bill_exclude_zero_qty', label: 'Exclude zero consumption', type: 'toggle' },
            ],
          },
          {
            name: 'Invoice processing',
            fields: [
              { id: 'sub_bill_invoice_parm_update_sub_bill_inv_trans_type', label: 'Invoice transaction type', type: 'lookup' },
              { id: 'sub_bill_invoice_parm_update_sub_bill_post_sales_order_option', label: 'Posting option', type: 'lookup' },
              { id: 'sub_bill_invoice_parm_update_invoice_date', label: 'Invoice date', type: 'date' },
            ],
          },
          {
            name: 'Consolidation',
            fields: [
              { id: 'sub_bill_invoice_parm_update_sub_bill_consolidate_all_periods', label: 'Consolidate all periods', type: 'toggle' },
              { id: 'sub_bill_invoice_parm_update_sub_bill_consolidate_by_customer', label: 'Consolidate by customer', type: 'toggle' },
              { id: 'sub_bill_invoice_parm_update_sub_bill_consolidate_by_item', label: 'Consolidate by item', type: 'toggle' },
              { id: 'sub_bill_invoice_parm_update_sub_bill_split_by_item_group', label: 'Split by item group', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['sub_bill_invoice_parm_update_sub_bill_consolidate_all_periods'],
      explanation:
        'Consolidate all periods combines several billing periods of the same line item into one sales order line (quantity 3, GBP 300); otherwise there would be one line per period. Consolidate by customer merges whole billing schedules, and Consolidate by item merges lines with the same item and project.',
      source: U.generateInvoice,
    },
    {
      id: 'a7-003',
      kind: 'form',
      objectiveId: '2.3.1',
      tier: 2,
      prompt:
        'Marta wants each generated sales order to open on a page where she can review the invoice and post it manually. Which field do you change?',
      form: {
        navPath: 'Subscription billing > Recurring contract billing > Billing schedules > All billing schedules > Generate invoice',
        title: 'Generate invoice',
        actions: [],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'sub_bill_invoice_parm_update_from_date', label: 'From date', type: 'date' },
              { id: 'sub_bill_invoice_parm_update_to_date', label: 'To date', type: 'date' },
            ],
          },
          {
            name: 'Invoice processing',
            fields: [
              { id: 'sub_bill_invoice_parm_update_sub_bill_inv_trans_type', label: 'Invoice transaction type', type: 'lookup' },
              { id: 'sub_bill_invoice_parm_update_sub_bill_post_sales_order_option', label: 'Posting option', type: 'lookup' },
              { id: 'sub_bill_invoice_parm_update_invoice_date', label: 'Invoice date', type: 'date' },
            ],
          },
          {
            name: 'Consolidation',
            fields: [
              { id: 'sub_bill_invoice_parm_update_sub_bill_consolidate_by_customer', label: 'Consolidate by customer', type: 'toggle' },
              { id: 'sub_bill_invoice_parm_update_sub_bill_split_by_item_group', label: 'Split by item group', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['sub_bill_invoice_parm_update_sub_bill_post_sales_order_option'],
      explanation:
        'Set Posting option to Show Posting invoice or Create invoice proposal page. Invoice transaction type (Sales order or Free text invoice) defaults from the billing schedule header, and Invoice date is not editable when the posting option is Create sales order. Leaving From date blank simply selects all lines up to the To date.',
      source: U.generateInvoice,
    },
    {
      id: 'a7-004',
      kind: 'sequence',
      objectiveId: '2.3.1',
      tier: 2,
      prompt: 'Put the steps to invoice one billing schedule in the correct order.',
      steps: [
        'Open the billing schedule and select Billing schedule > Generate invoice.',
        'On the General FastTab, set the From date and To date filter.',
        'On the Invoice processing FastTab, choose the Posting option.',
        'Set the Consolidation options.',
        'Select View billing schedules and remove any lines you don\'t want to invoice now.',
        'Select Generate all.',
      ],
      explanation:
        'You open Generate invoice, filter by date, choose how far the process goes, decide consolidation and then review the lines. Remaining lines are billed when you select Generate all; Batch can be used instead to process later.',
      source: U.generateInvoice,
    },
    {
      id: 'a7-005',
      kind: 'mcq',
      objectiveId: '2.3.1',
      tier: 3,
      prompt:
        'Halcyon sells support renewals in item groups SERVICE and SOFTWARE. Finance wants a separate invoice for each item group when renewal schedules are invoiced. Which two settings are required? (Choose two.)',
      options: [
        'Unique schedule type = Customer on Recurring contract billing parameters.',
        'Split by item group = Yes when generating the invoices.',
        'Consolidate by item = Yes when generating the invoices.',
        'Invoice separately = No on the billing schedule group.',
        'Number of top lines = 0 for both item groups.',
      ],
      answer: [0, 1],
      explanation:
        'Separate invoices per item group need items assigned to item groups, Unique schedule type set to Customer, and Split by item group = Yes on the Sales order or Generate invoice page. Consolidate by item merges lines rather than splitting, Invoice separately = No produces one consolidated invoice, and Number of top lines controls top billing.',
      source: U.generateInvoice,
    },
    {
      id: 'a7-006',
      kind: 'match',
      objectiveId: '2.3.1',
      tier: 1,
      prompt: 'Match each invoicing option to its effect.',
      pairs: [
        { left: 'Exclude zero consumption', right: 'Leaves usage lines with a net amount of 0.00 off the sales order' },
        { left: 'Don\'t print child items', right: 'Shows only the parent item of a revenue split on the invoice' },
        { left: 'Consolidate by customer', right: 'Combines billing schedules with the same customer, currency and payment terms' },
        { left: 'Split by item group', right: 'Turns on the top billing feature and splits orders by item group' },
        { left: 'Generate invoice batch processing', right: 'Creates recurring invoices through a recurring batch job' },
        { left: 'Generate quotation', right: 'Prints a Sales quotation report for one or more billing schedules' },
      ],
      explanation:
        'These options live on the Generate invoice page and its periodic task variants. Consolidate by customer also requires matching document ID, customer reference, project and payment method and schedule.',
      source: U.generateInvoice,
    },
    {
      id: 'a7-007',
      kind: 'mcq',
      objectiveId: '2.3.1',
      tier: 3,
      prompt:
        'Halcyon sets Number of top lines = 3 for item group SPARES so only the three most expensive spare-parts lines are charged on each invoice. Which features become unavailable as a result? (Choose two.)',
      options: [
        'Revenue splitting in multiple element revenue allocation',
        'The unbilled revenue feature',
        'Consolidate by customer',
        'Monthly billing frequency',
        'Post invoice automatically',
      ],
      answer: [0, 1],
      explanation:
        'When any item group uses top billing, revenue splitting, the Revenue allocation button and unbilled revenue cannot be used, and Consolidate by item cannot be combined with Split by item group. Consolidate by customer, billing frequencies and posting options are unaffected.',
      source: U.generateInvoice,
    },

    // ================================================= 2.3.2 Manage billing schedules (price update, hold, termination)
    {
      id: 'a7-008',
      kind: 'bucket',
      objectiveId: '2.3.2',
      tier: 2,
      prompt: 'Sort each billing schedule line into whether the Price update utility can change its price.',
      buckets: ['Price update can be used', 'Price update cannot be used'],
      cards: [
        { text: 'Active line using the Flat pricing method', bucket: 'Price update can be used' },
        { text: 'Active line using Standard pricing after the item price changed', bucket: 'Price update can be used' },
        { text: 'On hold line where Adjust schedule was No when the hold was placed', bucket: 'Price update can be used' },
        { text: 'Usage item line', bucket: 'Price update cannot be used' },
        { text: 'Line that uses escalation', bucket: 'Price update cannot be used' },
        { text: 'Milestone billing line', bucket: 'Price update cannot be used' },
        { text: 'Line that uses revenue splitting', bucket: 'Price update cannot be used' },
      ],
      explanation:
        'The utility works on Active or On hold lines (for held lines, place the hold with Adjust schedule = No), using a percentage or amount for Flat pricing or the item price for Standard pricing. Usage, escalation, milestone and revenue split lines are excluded.',
      source: U.periodicTasks,
    },
    {
      id: 'a7-009',
      kind: 'mcq',
      objectiveId: '2.3.2',
      tier: 2,
      prompt:
        'A renewal line is priced at GBP 750 a year. The 2027 period has already been invoiced through Generate invoice. Marta then runs the Price update utility to raise the price to GBP 800. What happens?',
      options: [
        'The 2027 order stays at GBP 750; the unbilled 2028 line and detail become GBP 800.',
        'A GBP 50 debit adjustment is added to the 2027 invoice.',
        'Both 2027 and 2028 are repriced to GBP 800 and the 2027 invoice is reversed.',
        'Nothing changes until the billing schedule is terminated and recreated.',
      ],
      answer: [0],
      explanation:
        'The utility does not affect periods whose sales order is already created; it updates only unbilled lines and line details. No adjustments or reversals are created for billed periods.',
      source: U.periodicTasks,
    },
    {
      id: 'a7-010',
      kind: 'mcq',
      objectiveId: '2.3.2',
      tier: 2,
      prompt:
        'A billing line covers 1 to 30 April for GBP 300 (daily proration). Marta places a hold with Adjust schedule = Yes and Hold date = 11 April. What is billed for April?',
      options: ['GBP 100 for 1 to 10 April', 'GBP 110 for 1 to 11 April', 'GBP 300 for the full month', 'GBP 0, because the line is on hold'],
      answer: [0],
      explanation:
        'With Adjust schedule = Yes, the period is cut to exclude the hold date and later dates, so it runs 1 to 10 April: 10/30 x 300 = 100. Lines on or after the hold date are removed. If the hold is later removed with Remove date 11 April, a new period 11 to 30 April for GBP 200 is created.',
      source: U.periodicTasks,
    },
    {
      id: 'a7-011',
      kind: 'form',
      objectiveId: '2.3.2',
      tier: 2,
      prompt:
        'A customer cancels a maintenance line part-way through a prepaid period and Halcyon must send a credit note for the unused part. In the Terminate dialog, which field makes the system create a credit note?',
      form: {
        navPath: 'Subscription billing > Recurring contract billing > Billing schedules > All billing schedules > Terminate',
        title: 'Terminate schedule lines',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'termination_date', label: 'Termination date', type: 'date' },
              { id: 'termination_type', label: 'Termination type', type: 'lookup' },
              { id: 'credit_option_enum', label: 'Credit option', type: 'lookup' },
              { id: 'prorate_daily', label: 'Prorate daily', type: 'toggle' },
              { id: 'sub_bill_term_reason_code', label: 'Reason code', type: 'text' },
              { id: 'sub_bill_term_notes', label: 'Termination notes', type: 'text' },
              { id: 'button_terminate', label: 'Terminate', type: 'button' },
            ],
          },
        ],
      },
      answer: ['credit_option_enum'],
      explanation:
        'Credit option = Issue credit creates a credit note; Credit adjustment instead reduces future invoices, and No credit is only available with No adjustment. Termination type decides how the billing periods are cut, and Prorate daily decides whether the refund is calculated by day or in whole billing periods.',
      source: U.terminate,
    },
    {
      id: 'a7-012',
      kind: 'match',
      objectiveId: '2.3.2',
      tier: 1,
      prompt: 'Match each termination setting to its effect.',
      pairs: [
        { left: 'Adjust schedule', right: 'Cuts billing at the termination date and reverses deferral amounts no longer earned' },
        { left: 'Bill remaining', right: 'Adds the remaining amount to the termination period; status Last billing' },
        { left: 'No adjustment', right: 'Stops billing at the termination date without adjusting anything' },
        { left: 'Issue credit', right: 'Creates a credit note' },
        { left: 'Credit adjustment', right: 'Reduces the invoices of future billing periods until the credit is used' },
        { left: 'No credit', right: 'No credit at all; only allowed with No adjustment' },
      ],
      explanation:
        'Termination type controls the billing periods and linked deferral schedule; Credit option controls how money is returned. With Bill remaining the schedule stays Active until the last invoice, while Adjust schedule sets it to Terminated immediately.',
      source: U.terminate,
    },
    {
      id: 'a7-013',
      kind: 'sequence',
      objectiveId: '2.3.2',
      tier: 2,
      prompt: 'Thirty customers of a closed site must stop being billed from 1 July. Put the Mass hold steps in the correct order.',
      steps: [
        'On Mass hold, set Process option to Apply hold.',
        'Select a Reason code.',
        'Set Adjust schedule to Yes and enter the Hold date.',
        'On Records to include, use Filter to select the billing schedules.',
        'Select View preview and Remove any lines you don\'t want to process.',
        'Select OK.',
      ],
      explanation:
        'Mass hold applies the same hold options to many schedules at once. With Adjust schedule = Yes, lines after the hold date are removed; with No, only the status changes to On hold. The schedules then show status On hold.',
      source: U.periodicTasks,
    },
    {
      id: 'a7-014',
      kind: 'mcq',
      objectiveId: '2.3.2',
      tier: 3,
      prompt:
        'A billing schedule is On hold because the customer disputed an invoice. The customer now cancels the contract, and the Terminate button gives an error. A clerk also cannot remove the hold. What is the most likely explanation?',
      options: [
        'Only Active schedules can be terminated, and removing the hold requires membership of the user group set in Remove hold user group override.',
        'On hold schedules must be archived before they can be terminated.',
        'Termination is only possible from the Mass termination page for schedules on hold.',
        'The Termination type on the parameters must be changed to No adjustment first.',
      ],
      answer: [0],
      explanation:
        'A billing schedule or line must have status Active to be terminated, not On hold. To remove a hold, the user must belong to a user group with Allow remove hold, set up through Remove hold user group override on the parameters. Archiving applies only to terminated schedules.',
      source: U.terminate,
    },

    // ================================================= 2.3.3 Contract billing configuration
    {
      id: 'a7-015',
      kind: 'mcq',
      objectiveId: '2.3.3',
      tier: 1,
      prompt: 'Which statements about enabling Subscription billing in Feature management are true? (Choose two.)',
      options: [
        'The Revenue recognition feature must be disabled first.',
        'Subscription billing must be enabled before Recurring contract billing, Revenue and expense deferrals or Multiple element revenue allocation.',
        'Recurring contract billing is enabled automatically with Revenue recognition.',
        'Billing schedules with projects can be used without Recurring contract billing.',
        'All three subscription modules must always be enabled together.',
      ],
      answer: [0, 1],
      explanation:
        'Subscription billing cannot be enabled while the deprecated Revenue recognition feature is on, and it must be enabled before the other three modules. You need at least one module, not all three, and Billing schedules with projects requires Recurring contract billing.',
      source: U.trEnable,
    },
    {
      id: 'a7-016',
      kind: 'form',
      objectiveId: '2.3.3',
      tier: 2,
      prompt:
        'Halcyon wants a billing schedule group for inspection contracts that bill every other month. Billing frequency is already Monthly. Which field do you set to achieve every other month?',
      form: {
        navPath: 'Subscription billing > Recurring contract billing > Setup > Billing schedule group',
        title: 'Billing schedule group',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: 'Setup',
            fields: [
              { id: 'sub_bill_schedule_groups_sub_bill_schedule_group', label: 'Billing schedule group', type: 'text', value: 'INSPECT' },
              { id: 'sub_bill_schedule_groups_description', label: 'Description', type: 'text' },
              { id: 'sub_bill_schedule_groups_sub_bill_frequency', label: 'Billing frequency', type: 'lookup', value: 'Monthly' },
              { id: 'sub_bill_schedule_groups_sub_bill_interval', label: 'Billing interval', type: 'number' },
              { id: 'sub_bill_schedule_groups_sub_bill_pricing_method', label: 'Pricing method', type: 'lookup' },
              { id: 'sub_bill_schedule_groups_sub_bill_item_type', label: 'Item type', type: 'lookup' },
              { id: 'sub_bill_schedule_groups_sub_bill_milestone_id', label: 'Milestone template', type: 'text' },
              { id: 'sub_bill_schedule_groups_sub_bill_invoice_separately', label: 'Invoice separately', type: 'toggle' },
              { id: 'sub_bill_schedule_groups_sub_bill_auto_renew', label: 'Renew automatically', type: 'toggle' },
              { id: 'sub_bill_schedule_groups_sub_bill_renewal_lines', label: 'Lines to add per renewal', type: 'number' },
              { id: 'sub_bill_schedule_groups_sub_bill_escalation', label: 'Escalation', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['sub_bill_schedule_groups_sub_bill_interval'],
      explanation:
        'Billing frequency Monthly with Billing interval 2 bills every other month. Changing the frequency to Quarterly would bill every three months, and Lines to add per renewal relates to automatic renewal, not cadence.',
      source: U.parameters,
    },
    {
      id: 'a7-017',
      kind: 'match',
      objectiveId: '2.3.3',
      tier: 1,
      prompt: 'Match each billing schedule group value to its meaning.',
      pairs: [
        { left: 'Item type: Standard', right: 'The quantity is static' },
        { left: 'Item type: Usage', right: 'A meter reading is entered and consumption calculated from the previous period' },
        { left: 'Item type: Milestone', right: 'Billing follows the events of a milestone template' },
        { left: 'Item type: Consumption', right: 'The quantity consumed in the period is entered directly' },
        { left: 'Pricing method: Tier', right: 'Each pricing bracket must be filled before moving to the next' },
        { left: 'Pricing method: Flat Tier', right: 'Uses the extended price of the bracket where the billing quantity falls' },
      ],
      explanation:
        'Item type describes how quantity is determined; pricing method describes how the unit price is calculated (Standard uses the released product price and Flat uses a price entered on the line).',
      source: U.parameters,
    },
    {
      id: 'a7-018',
      kind: 'sequence',
      objectiveId: '2.3.3',
      tier: 2,
      prompt: 'A factory refit is billed 30% at design, 50% at installation and 20% at sign-off. Put the milestone billing steps in the correct order.',
      steps: [
        'Create a milestone template with Allocation method Percentage and three lines totalling 100%.',
        'Create a billing schedule group with Item type Milestone and select the template.',
        'On Item setup, select the item relation and the milestone template.',
        'Create the billing schedule and add a line with Item type Milestone.',
        'When a milestone is completed, update its end date (or use Update completion date process).',
        'Run Generate invoice to bill the completed milestone.',
      ],
      explanation:
        'Templates, billing schedule groups and item setup must exist before the billing schedule. Milestone lines have blank end dates, and a milestone can only be invoiced after its end date is updated.',
      source: U.milestone,
    },
    {
      id: 'a7-019',
      kind: 'form',
      objectiveId: '2.3.3',
      tier: 2,
      prompt:
        'For the refit template, Marta wants to type a percentage on each milestone line, and the total must reach 100. Which field controls this?',
      form: {
        navPath: 'Subscription billing > Recurring contract billing > Setup > Milestone templates',
        title: 'Milestone template',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'sub_bill_milestone_template_header_milestone_template_id1', label: 'Milestone template', type: 'text', value: 'REFIT' },
              { id: 'sub_bill_milestone_template_header_description1', label: 'Description', type: 'text' },
              { id: 'sub_bill_milestone_template_header_allocation_method', label: 'Allocation method', type: 'lookup' },
              { id: 'sub_bill_total_fixed_milestone_amount', label: 'Total amount', type: 'number' },
            ],
          },
          {
            name: 'Lines',
            fields: [
              { id: 'sub_bill_milestone_template_line_item_id', label: 'Item number', type: 'text' },
              { id: 'sub_bill_milestone_template_line_percentage', label: 'Percentage', type: 'number' },
              { id: 'sub_bill_milestone_template_line_sub_bill_template_line_amount', label: 'Amount', type: 'number' },
              { id: 'total_percent_display', label: 'Total percentage', type: 'number' },
            ],
          },
        ],
      },
      answer: ['sub_bill_milestone_template_header_allocation_method'],
      explanation:
        'Allocation method = Percentage lets you enter a percentage per line, and Total percentage must equal 100. Variable amount uses the Amount field, and Equal amount fills percentages and amounts automatically. Total amount is optional.',
      source: U.milestone,
    },
    {
      id: 'a7-020',
      kind: 'form',
      objectiveId: '2.3.3',
      tier: 2,
      prompt:
        'For item group CONSUMABLES, Halcyon wants each invoice to charge only the four most expensive lines. Where do you set this?',
      form: {
        navPath: 'Subscription billing > Recurring contract billing > Setup > Item group setup',
        title: 'Item group setup',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'sub_bill_top_billing_setup_item_group_id', label: 'Item group', type: 'text', value: 'CONSUMABLES' },
              { id: 'sub_bill_proration', label: 'Prorate support and renewal', type: 'toggle' },
              { id: 'sub_bill_alignment', label: 'Adjust renewal dates', type: 'toggle' },
              { id: 'sub_bill_top_billing_setup_sub_bill_number_top_lines', label: 'Number of top lines', type: 'number' },
            ],
          },
        ],
      },
      answer: ['sub_bill_top_billing_setup_sub_bill_number_top_lines'],
      explanation:
        'Number of top lines defines how many of the most expensive items (by net amount) are charged for the item group; 0 means top billing is not used. Split by item group must also be Yes when invoices are generated. The other two settings control support and renewal proration and alignment.',
      source: U.parameters,
    },
    {
      id: 'a7-021',
      kind: 'mcq',
      objectiveId: '2.3.3',
      tier: 3,
      prompt:
        'Marta wants every new billing schedule to start out billing quarterly with Flat pricing, but staff must still be able to change an individual schedule. What should you configure?',
      options: [
        'A billing schedule group with Quarterly frequency and Flat pricing, selected as the default billing schedule group on Recurring contract billing parameters.',
        'Quarterly frequency on the customer record for every customer.',
        'A billing schedule group with Quarterly frequency, then lock the frequency on each billing schedule line.',
        'Item group setup with a Quarterly frequency for every item group.',
      ],
      answer: [0],
      explanation:
        'Values on the billing schedule group become defaults for new schedules and can be changed per schedule; one group is set as the default on the parameters page. Customers and item group setup do not hold billing frequency, and the frequency is only locked after the first invoice is created.',
      source: U.parameters,
    },
    {
      id: 'a7-022',
      kind: 'bucket',
      objectiveId: '2.3.3',
      tier: 2,
      prompt: 'Sort each setting onto the setup page where it is configured.',
      buckets: ['Billing schedule group', 'Item group setup', 'Recurring contract billing parameters'],
      cards: [
        { text: 'Billing interval', bucket: 'Billing schedule group' },
        { text: 'Escalation', bucket: 'Billing schedule group' },
        { text: 'Number of top lines', bucket: 'Item group setup' },
        { text: 'Prorate support and renewal', bucket: 'Item group setup' },
        { text: 'Termination type', bucket: 'Recurring contract billing parameters' },
        { text: 'Unique schedule type', bucket: 'Recurring contract billing parameters' },
        { text: 'Align deferral to billing', bucket: 'Recurring contract billing parameters' },
        { text: 'Remove hold user group override', bucket: 'Recurring contract billing parameters' },
      ],
      explanation:
        'Billing schedule groups hold per-contract-type defaults, Item group setup holds renewal proration, alignment and top billing, and the parameters hold company-wide rules such as termination, unique schedules, deferral alignment and who may remove holds.',
      source: U.parameters,
    },

    // ================================================= 2.3.4 Revenue deferrals and recognition
    {
      id: 'a7-023',
      kind: 'bucket',
      objectiveId: '2.3.4',
      tier: 1,
      prompt: 'Accounting basics: sort each balance into where it appears in the financial statements.',
      buckets: ['Balance sheet: asset', 'Balance sheet: liability', 'Profit and loss'],
      cards: [
        { text: 'Deferred revenue for maintenance billed in advance', bucket: 'Balance sheet: liability' },
        { text: 'Prepaid software support paid in advance', bucket: 'Balance sheet: asset' },
        { text: 'Customer receivable for an unpaid invoice', bucket: 'Balance sheet: asset' },
        { text: 'Maintenance revenue recognised this month', bucket: 'Profit and loss' },
        { text: 'Software support expense recognised this month', bucket: 'Profit and loss' },
        { text: 'Unearned revenue from annual memberships', bucket: 'Balance sheet: liability' },
      ],
      explanation:
        'Deferred (unearned) revenue is a liability because the service is still owed; prepaid expenses are assets because the benefit is still to come. Recognition moves amounts month by month into revenue or expense on the profit and loss statement.',
      source: U.trDeferrals,
    },
    {
      id: 'a7-024',
      kind: 'mcq',
      objectiveId: '2.3.4',
      tier: 2,
      prompt:
        'Halcyon wants every sales order line for item MAINT-ANNUAL to be deferred automatically. Which two setups are required? (Choose two.)',
      options: [
        'Add the item on the Sales order tab of Items deferred by default.',
        'Set deferral and recognition accounts and a template for the item on the Sales order tab of Deferral defaults.',
        'Create a deferral schedule for the item on All deferral schedules before the order is invoiced.',
        'Assign the item to a billing schedule group with Item type Milestone.',
        'Set Deferral posting method to Profit and loss.',
      ],
      answer: [0, 1],
      explanation:
        'Items deferred by default marks the item as deferrable, but lines are only deferred if accounts and a template exist on Deferral defaults. Deferral schedules cannot be created manually; they come from posted transactions. Milestone items and the posting method are unrelated to automatic deferral.',
      source: U.deferrals,
    },
    {
      id: 'a7-025',
      kind: 'form',
      objectiveId: '2.3.4',
      tier: 2,
      prompt:
        'On Deferral defaults, Marta has entered the item and deferral accounts for MAINT-ANNUAL on the Sales order tab. Which field makes the schedule spread revenue evenly over 12 monthly periods?',
      form: {
        navPath: 'Subscription billing > Revenue and expense deferrals > Setup > Deferral defaults',
        title: 'Deferral defaults',
        actions: [],
        tabs: [
          {
            name: 'Sales order',
            fields: [
              { id: 'sales_item_account_item_code', label: 'Item code', type: 'lookup', value: 'Table' },
              { id: 'sales_item_account_item_relation', label: 'Item relation', type: 'text', value: 'MAINT-ANNUAL' },
              { id: 'sales_item_account_ledger_dimension', label: 'Main account', type: 'lookup' },
              { id: 'sales_default_account_sub_bill_deferral_short_term_account', label: 'Short-term deferral account', type: 'lookup' },
              { id: 'sub_bill_deferral_default_template_item_code', label: 'Item code', type: 'lookup', value: 'Table' },
              { id: 'sub_bill_deferral_default_template_item_relation', label: 'Item relation', type: 'text', value: 'MAINT-ANNUAL' },
              { id: 'sub_bill_deferral_default_template_sub_bill_deferral_template_id', label: 'Straight-line template', type: 'text' },
              { id: 'sales_default_template_sub_bill_deferral_event_template_id', label: 'Event-based template', type: 'text' },
            ],
          },
        ],
      },
      answer: ['sub_bill_deferral_default_template_sub_bill_deferral_template_id'],
      explanation:
        'Select a straight-line deferral template (for example Monthly frequency, one Recognized line of 12 periods). A line can have a straight-line template or an event-based template, never both. The short-term deferral account is only needed with the Rolling periods or Fixed year short-term method.',
      source: U.deferrals,
    },
    {
      id: 'a7-026',
      kind: 'sequence',
      objectiveId: '2.3.4',
      tier: 2,
      prompt: 'Put the revenue deferral setup in the correct order, from enabling the module to seeing a schedule.',
      steps: [
        'Enable Subscription billing and then Revenue and expense deferrals in Feature management.',
        'Set company rules on Revenue and expense deferral parameters.',
        'Create the deferral templates (straight-line or event-based).',
        'Set accounts and templates on Deferral defaults.',
        'Add the items on Items deferred by default.',
        'Post the sales order invoice and review the schedule on All deferral schedules.',
      ],
      explanation:
        'Templates must exist before Deferral defaults can reference them, and items are only deferred automatically once both defaults and the deferred-by-default list are in place. Deferral schedules are created when the transaction is posted.',
      source: U.trDeferrals,
    },
    {
      id: 'a7-027',
      kind: 'mcq',
      objectiveId: '2.3.4',
      tier: 3,
      prompt:
        'Halcyon charges a one-off GBP 500 onboarding charge on the sales order header for each new maintenance customer and wants it deferred over the contract. What should you advise?',
      options: [
        'Deferrable charges work only at line level, so add the onboarding charge as a separate deferred item line on the sales order.',
        'Set up the header charge code on Deferral charges; header charges are deferred automatically.',
        'Defer it on the Free text invoice tab of Deferral defaults, because charges can only be deferred on free text invoices.',
        'Charges can never be deferred, so post a manual general journal each month.',
      ],
      answer: [0],
      explanation:
        'Deferrable charges are currently available for sales orders only and only at line level; for a header-level charge, set it up as a deferred item on a separate line. For a free text invoice, enter the charge as a separate deferred invoice line. Manual journals are unnecessary.',
      source: U.deferrals,
    },
    {
      id: 'a7-028',
      kind: 'match',
      objectiveId: '2.3.4',
      tier: 1,
      prompt: 'Match each Revenue and expense deferral parameter to its effect.',
      pairs: [
        { left: 'Equal per period = Yes', right: 'Same amount each period regardless of days; partial periods prorated' },
        { left: 'Default deferral start date: Rule of 15', right: 'Starts this month for the 1st to 15th, next month from the 16th' },
        { left: 'Sales discount deferral option: Separate schedule', right: 'Discount and revenue go to different deferral schedules' },
        { left: 'Consolidate prior periods', right: 'Back-dated periods are combined onto one schedule line' },
        { left: 'Short-term deferral method: Rolling periods', right: 'Splits short-term deferrals using a rolling 12 months' },
        { left: 'Deferral posting method: Profit and loss', right: 'Adds initial recognition and recognition offset entries on the invoice' },
      ],
      explanation:
        'These parameters set company defaults; several, such as Equal per period, Consolidate prior periods and the start date rule, can be overridden at transaction level. Fixed year is the other short-term option and uses the remaining fiscal year.',
      source: U.deferrals,
    },
    {
      id: 'a7-029',
      kind: 'mcq',
      objectiveId: '2.3.4',
      tier: 2,
      prompt:
        'Default deferral start date is Rule of 15. Halcyon invoices two annual contracts: one dated 9 January and one dated 18 January. When do their deferral schedules start?',
      options: [
        '1 January and 1 February',
        '9 January and 18 January',
        '1 February for both',
        '1 January for both',
      ],
      answer: [0],
      explanation:
        'With Rule of 15, transaction dates from the 1st to the 15th start on the first of the current month, and dates on the 16th or later start on the first of the next month. Transaction date would give 9 and 18 January, and Beginning of next month would give 1 February for both.',
      source: U.deferrals,
    },

    // ================================================= 2.3.5 Expense deferrals and recognition
    {
      id: 'a7-030',
      kind: 'mcq',
      objectiveId: '2.3.5',
      tier: 1,
      prompt:
        'Halcyon pays a vendor GBP 6,000 for 12 months of software support and defers it. Which entry reflects one month of recognition?',
      options: [
        'Debit software support expense GBP 500, credit prepaid expense (deferral account) GBP 500.',
        'Debit prepaid expense GBP 500, credit software support expense GBP 500.',
        'Debit deferred revenue GBP 500, credit revenue GBP 500.',
        'Debit vendor GBP 500, credit bank GBP 500.',
      ],
      answer: [0],
      explanation:
        'An expense deferral parks the cost in an asset (prepaid) account and each recognition moves a slice to expense: 6,000 / 12 = 500. The reverse entry would increase the prepaid asset, the deferred revenue entry is the sales-side pattern, and paying the vendor is unrelated to recognition.',
      source: U.trDeferrals,
    },
    {
      id: 'a7-031',
      kind: 'mcq',
      objectiveId: '2.3.5',
      tier: 2,
      prompt: 'An AP clerk wants to mark a purchase order line for annual software support as deferred before the vendor invoice arrives. What should you tell her?',
      options: [
        'Deferrals can\'t be added on a purchase order; add or edit them on the vendor invoice in Pending vendor invoices, per distribution.',
        'Select the purchase order line and choose Deferrals, exactly as on a sales order line.',
        'Set the purchase order header to Deferred = Yes.',
        'Create the deferral schedule on All deferral schedules first and link it to the purchase order.',
      ],
      answer: [0],
      explanation:
        'For purchases, you generate the invoice first and edit or add deferrals on the Pending vendor invoices page at distribution level. You can\'t edit or add deferrals directly on a purchase order, and deferral schedules can\'t be created separately.',
      source: U.deferralTransactions,
    },
    {
      id: 'a7-032',
      kind: 'sequence',
      objectiveId: '2.3.5',
      tier: 2,
      prompt: 'Put the steps to defer the cost on a vendor invoice in the correct order.',
      steps: [
        'Enter the vendor invoice on the Pending vendor invoices page.',
        'Let the deferral default from Deferral defaults for the item or procurement category.',
        'On the invoice line, select Financials > Distribute amounts.',
        'For each distribution, select Deferrals and review or change the deferral options.',
        'Post the invoice; a deferral schedule is created for each deferred distribution.',
      ],
      explanation:
        'Expense deferrals work at the distribution level of a pending vendor invoice. Defaults apply automatically based on the item or procurement category, and posting creates one schedule per deferred distribution.',
      source: U.deferralTransactions,
    },
    {
      id: 'a7-033',
      kind: 'form',
      objectiveId: '2.3.5',
      tier: 2,
      prompt:
        'Every item in item group IT-SUBS (software subscriptions) must be deferred when Halcyon buys it. Item code is already set to Group on the correct tab. Which field do you complete?',
      form: {
        navPath: 'Subscription billing > Revenue and expense deferrals > Setup > Items deferred by default',
        title: 'Items deferred by default',
        actions: [],
        tabs: [
          {
            name: 'Sales order',
            fields: [
              { id: 'deferrable_items_sales_item_code', label: 'Item code', type: 'lookup' },
              { id: 'deferrable_items_sales_item_relation', label: 'Item relation', type: 'text' },
              { id: 'deferrable_items_sales_category_relation', label: 'Category relation', type: 'lookup' },
            ],
          },
          {
            name: 'Purchasing',
            fields: [
              { id: 'deferrable_items_purch_item_code', label: 'Item code', type: 'lookup', value: 'Group' },
              { id: 'deferrable_items_purch_item_relation', label: 'Item relation', type: 'text' },
              { id: 'deferrable_items_purch_category_relation', label: 'Category relation', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['deferrable_items_purch_item_relation'],
      explanation:
        'Expense deferrals for purchases are set on the Purchasing tab; with Item code = Group, the item group goes in Item relation. Category relation is used with Item code = Category, and the Sales order tab controls revenue deferrals. Remember that Deferral defaults must also hold the accounts and template.',
      source: U.deferrals,
    },
    {
      id: 'a7-034',
      kind: 'mcq',
      objectiveId: '2.3.5',
      tier: 3,
      prompt:
        'Halcyon\'s accountants post annual insurance premiums through a general journal to main account 132500 Prepaid insurance. They want these lines deferred automatically without anyone ticking a box. What should you configure?',
      options: [
        'On the General journal tab of Deferral defaults, set 132500 as the deferral account with a recognition account and template (defer by account).',
        'Add the insurance vendor on the Purchasing tab of Items deferred by default.',
        'Set Automatically post general journals to Yes on the deferral parameters.',
        'Create an event-based template and assign it to the journal name.',
      ],
      answer: [0],
      explanation:
        'Journals have no items, so you defer by account: when a configured deferral account is used on a journal line, the line is marked deferred and gets the template and recognition account. Items deferred by default needs items, and Automatically post general journals controls posting of recognition journals, not which lines are deferred.',
      source: U.deferrals,
    },
    {
      id: 'a7-035',
      kind: 'bucket',
      objectiveId: '2.3.5',
      tier: 2,
      prompt: 'Sort each feature into the type of deferral it belongs to.',
      buckets: ['Revenue deferral', 'Expense deferral'],
      cards: [
        { text: 'Sales discount deferral option', bucket: 'Revenue deferral' },
        { text: 'Deferral charges for sales order lines', bucket: 'Revenue deferral' },
        { text: 'Consumption (COGS) deferral schedule for a stocked item sold', bucket: 'Revenue deferral' },
        { text: 'Align deferral to billing on billing schedules', bucket: 'Revenue deferral' },
        { text: 'Purchasing discount deferral option', bucket: 'Expense deferral' },
        { text: 'Deferrals per distribution on Pending vendor invoices', bucket: 'Expense deferral' },
        { text: 'Price variance and cost variance distributions posted to the deferral account', bucket: 'Expense deferral' },
      ],
      explanation:
        'Sales-side features include discount handling, deferred charges, the consumption schedule created alongside the revenue schedule for standard products, and alignment with customer billing schedules. Purchase-side features work on vendor invoice distributions, including variance distributions on deferred lines.',
      source: U.deferralTransactions,
    },
    {
      id: 'a7-036',
      kind: 'match',
      objectiveId: '2.3.5',
      tier: 2,
      prompt: 'Match each expense deferral situation to the system behaviour.',
      pairs: [
        { left: 'Deferred vendor invoice line with non-recoverable tax', right: 'The non-recoverable tax is included in the deferral schedule amount' },
        { left: 'Invoice price differs from the purchase order on a deferred line', right: 'Price and cost variance distributions post to the deferral account' },
        { left: 'Purchasing discount deferral option = Separate schedule for discount', right: 'Two schedules: one for the expense and one for the discount' },
        { left: 'Journal line uses a defer-by-account deferral account', right: 'The line is automatically marked as deferred' },
        { left: 'User wants deferrals on the purchase order itself', right: 'Not possible; set them on the pending vendor invoice' },
      ],
      explanation:
        'These rules come from the deferral transaction and parameter documentation. They make sure the full cost that belongs to future periods, including non-recoverable tax and variances, is deferred rather than expensed immediately.',
      source: U.deferralTransactions,
    },

    // ================================================= 2.3.6 Process and manage recognition schedules
    {
      id: 'a7-037',
      kind: 'mcq',
      objectiveId: '2.3.6',
      tier: 1,
      prompt: 'Marta runs Recognition processing with a Cutoff date of 31 March. Which deferral schedule lines are included?',
      options: [
        'Unrecognised lines whose end date is on or before 31 March.',
        'All lines that start on or after 31 March.',
        'Only lines whose start date is exactly 31 March.',
        'Every line on every active schedule, regardless of date.',
      ],
      answer: [0],
      explanation:
        'Recognition processing includes only lines where the end date is earlier than or the same as the cutoff date. You can then filter, preview and remove lines before processing.',
      source: U.deferralSchedules,
    },
    {
      id: 'a7-038',
      kind: 'form',
      objectiveId: '2.3.6',
      tier: 2,
      prompt:
        'March maintenance revenue was recognised for the wrong customers and must be unrecognised. On the Recognition processing page, which field do you change first?',
      form: {
        navPath: 'Subscription billing > Revenue and expense deferrals > Periodic tasks > Recognition processing',
        title: 'Recognition processing',
        actions: [],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'sub_bill_deferral_recognition_parm_update_sub_bill_deferral_recognition_action', label: 'Recognition action', type: 'lookup', group: 'Recognition' },
              { id: 'sub_bill_deferral_recognition_parm_update_sub_bill_deferral_cutoff_date', label: 'Cutoff date', type: 'date', group: 'Recognition' },
              { id: 'sub_bill_deferral_recognition_parm_update_journal_num', label: 'Name', type: 'text', group: 'Journal' },
              { id: 'sub_bill_deferral_recognition_parm_update_sub_bill_deferral_summarize_rec_journal', label: 'Summarize recognition journal', type: 'toggle', group: 'Journal' },
              { id: 'sub_bill_deferral_recognition_parm_update_sub_bill_deferral_override_transaction_date', label: 'Override transaction date', type: 'toggle', group: 'Transaction date' },
              { id: 'sub_bill_deferral_recognition_parm_update_trans_date', label: 'Transaction date', type: 'date', group: 'Transaction date' },
            ],
          },
        ],
      },
      answer: ['sub_bill_deferral_recognition_parm_update_sub_bill_deferral_recognition_action'],
      explanation:
        'Set Recognition action to Reverse recognition journal to unrecognise lines; Create recognition journal recognises them. The cutoff date limits which lines appear, and the transaction date override lets you post into a specific (even closed) period.',
      source: U.deferralSchedules,
    },
    {
      id: 'a7-039',
      kind: 'sequence',
      objectiveId: '2.3.6',
      tier: 2,
      prompt: 'Put the month-end revenue recognition steps in the correct order.',
      steps: [
        'Open Recognition processing and set Recognition action to Create recognition journal.',
        'Enter the Cutoff date, such as the last day of the month.',
        'Use Filter to limit the records, then select View preview.',
        'Remove any lines you don\'t want to process.',
        'Choose whether to summarise the journal and, if needed, override the transaction date.',
        'Select Process, or Batch to run it later.',
      ],
      explanation:
        'You choose the action and cutoff, preview and prune the lines, then set journal options before processing. Processing creates recognition journals that move amounts from deferral to recognition accounts.',
      source: U.deferralSchedules,
    },
    {
      id: 'a7-040',
      kind: 'match',
      objectiveId: '2.3.6',
      tier: 1,
      prompt: 'Match each All deferral schedules action to what it does.',
      pairs: [
        { left: 'Accounting > Modify schedule', right: 'Changes dates or amounts, using Catch up or Reversal after recognised lines' },
        { left: 'Accounting > Modify account', right: 'Changes the deferral, short-term or recognition account' },
        { left: 'Hold > Place hold', right: 'Suspends recognition, optionally moving the balance to an on hold account' },
        { left: 'Cancel > Unrecognized amounts', right: 'Cancels only lines not yet recognised or externally posted' },
        { left: 'Cancel > Complete schedule', right: 'Reverses recognised amounts and stops all further recognition' },
        { left: 'Reverse', right: 'Unrecognises selected lines through Recognition processing' },
      ],
      explanation:
        'Each action can create journal entries, such as adjustments, hold transfers or cancellation entries, using a journal name and transaction date that you specify.',
      source: U.deferralSchedules,
    },
    {
      id: 'a7-041',
      kind: 'mcq',
      objectiveId: '2.3.6',
      tier: 3,
      prompt:
        'A 12-month straight-line schedule has three months recognised. The contract is extended, so Marta modifies the schedule. She wants the past months left alone and only the unrecognised months recalculated. Which Start of schedule option fits?',
      options: [
        'Catch up',
        'Reversal',
        'Cancel unrecognized amounts, then create a new schedule manually',
        'Place hold, then remove the hold',
      ],
      answer: [0],
      explanation:
        'Catch up recalculates the amount after all recognised lines. Reversal instead reverses lines after the recalculation date with a journal and then recalculates. Deferral schedules cannot be created manually, and a hold does not change the schedule length.',
      source: U.deferralSchedules,
    },
    {
      id: 'a7-042',
      kind: 'form',
      objectiveId: '2.3.6',
      tier: 2,
      prompt:
        'A customer\'s service is suspended during a dispute and Marta wants to stop recognising its deferred revenue, moving the balance to an on hold account. Which action do you use on the schedule?',
      form: {
        navPath: 'Subscription billing > Revenue and expense deferrals > All deferral schedules',
        title: 'All deferral schedules',
        actions: ['New', 'Delete', 'Modify schedule', 'Modify account', 'Place hold', 'Remove hold', 'Unrecognized amounts', 'Complete schedule'],
        tabs: [
          {
            name: 'Schedule header',
            fields: [
              { id: 'sub_bill_deferral_schedule_sub_bill_deferral_schedule_number', label: 'Deferral schedule number', type: 'text', group: 'Schedule' },
              { id: 'sub_bill_deferral_schedule_table_sub_bill_deferral_schedule_type', label: 'Schedule type', type: 'lookup', group: 'Schedule' },
              { id: 'sub_bill_deferral_schedule_table_sub_bill_deferral_event_allocation_type', label: 'Allocation type', type: 'lookup', group: 'Schedule' },
              { id: 'sub_bill_deferral_schedule_sub_bill_deferral_account', label: 'Deferral account', type: 'lookup', group: 'Account' },
              { id: 'sub_bill_deferral_schedule_sub_bill_deferral_recognition_account', label: 'Recognition account', type: 'lookup', group: 'Account' },
              { id: 'sub_bill_deferral_schedule_sub_bill_deferral_recognition_balance', label: 'Recognition type', type: 'lookup', group: 'Account' },
            ],
          },
        ],
      },
      answer: ['action:Place hold'],
      explanation:
        'Hold > Place hold suspends the schedule and can transfer the balance to an on hold account with a journal. Modify account changes accounts permanently, and Cancel > Unrecognized amounts ends recognition instead of pausing it. Note that schedules on hold do not appear on the Deferral balance report.',
      source: U.deferralSchedules,
    },
    {
      id: 'a7-043',
      kind: 'mcq',
      objectiveId: '2.3.6',
      tier: 3,
      prompt:
        'Halcyon sells prepaid training vouchers. Revenue should be recognised when each session is attended, and any session not used within 12 months should go to a breakage account. Which statements describe the right event-based setup? (Choose two.)',
      options: [
        'Set Months to expiration to 12 on the event lines and select an Expiration account; expired lines are recognised to that account.',
        'Leave Recognize when posted cleared so each session is recognised when it is actually delivered.',
        'Enter both a Deferral end date and an Expiration date on every event line.',
        'Use a straight-line deferral template with 12 Skipped periods.',
        'Select Recognize when posted on all lines so revenue is recognised at invoice.',
      ],
      answer: [0, 1],
      explanation:
        'Event-based templates support Months to expiration and an Expiration account, so expired events are recognised to the expiration account. With Recognize when posted cleared, revenue is recognised manually when the event happens. An event line can have an end date or an expiration date, not both, and straight-line skipped periods recognise nothing.',
      source: U.deferralTransactions,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Subscription billing', definition: 'Finance module family for recurring billing and deferrals: Recurring contract billing, Revenue and expense deferrals, and Multiple element revenue allocation. Replaces the deprecated Revenue recognition feature.', objectiveId: '2.3.3', url: U.trEnable },
    { term: 'Billing schedule', definition: 'A customer contract record with lines that define what is billed, how often and at what price. Invoices are generated from it as sales orders or free text invoices.', objectiveId: '2.3.1', url: U.billingSchedules },
    { term: 'Generate invoice', definition: 'Process that turns due billing schedule lines into sales orders or free text invoices, with posting and consolidation options.', objectiveId: '2.3.1', url: U.generateInvoice },
    { term: 'Top billing', definition: 'Item group feature that charges only the N most expensive lines on an invoice (Number of top lines), used with Split by item group.', objectiveId: '2.3.1', url: U.generateInvoice },
    { term: 'Consolidate all periods', definition: 'Generate invoice option that merges several billing periods of the same line item into one sales order line.', objectiveId: '2.3.1', url: U.generateInvoice },
    { term: 'Billing schedule group', definition: 'Template of default values for new billing schedules: frequency, interval, pricing method, item type, renewal and escalation.', objectiveId: '2.3.3', url: U.parameters },
    { term: 'Billing interval', definition: 'Multiplier on billing frequency; Monthly with interval 2 bills every other month.', objectiveId: '2.3.3', url: U.parameters },
    { term: 'Milestone template', definition: 'Defines milestone events and how the contract amount is allocated (Percentage, Variable amount, Equal amount) for milestone billing.', objectiveId: '2.3.3', url: U.milestone },
    { term: 'Item group setup', definition: 'Recurring contract billing page per item group for support and renewal proration, renewal date alignment and number of top lines.', objectiveId: '2.3.3', url: U.parameters },
    { term: 'Price update utility', definition: 'Periodic task that updates prices of unbilled billing schedule lines by percentage, amount or item price. Not for usage, escalation, milestone or revenue split lines.', objectiveId: '2.3.2', url: U.periodicTasks },
    { term: 'Termination type', definition: 'How a terminated schedule is finalised: Adjust schedule, Bill remaining or No adjustment.', objectiveId: '2.3.2', url: U.terminate },
    { term: 'Credit option', definition: 'How credit is given on termination: Issue credit (credit note), Credit adjustment (reduces future invoices) or No credit.', objectiveId: '2.3.2', url: U.terminate },
    { term: 'Deferred revenue', definition: 'A liability for revenue billed or received before it is earned, released to revenue as the service is delivered.', objectiveId: '2.3.4', url: U.trDeferrals },
    { term: 'Prepaid expense', definition: 'An asset for costs paid in advance, released to expense over the periods that benefit. Created in D365 by expense deferrals.', objectiveId: '2.3.5', url: U.trDeferrals },
    { term: 'Deferral template', definition: 'Straight-line template with a period frequency and Recognized or Skipped lines, used to calculate deferral schedules automatically.', objectiveId: '2.3.4', url: U.deferrals },
    { term: 'Event based deferral template', definition: 'Template that recognises amounts on events, with allocation types, expiration months, expiration account and Recognize when posted.', objectiveId: '2.3.6', url: U.deferrals },
    { term: 'Deferral defaults', definition: 'Page that sets deferral and recognition accounts and templates by transaction type, item or account.', objectiveId: '2.3.4', url: U.deferrals },
    { term: 'Items deferred by default', definition: 'Page listing items, item groups or categories that are deferred automatically on sales orders or purchasing.', objectiveId: '2.3.4', url: U.deferrals },
    { term: 'Rule of 15', definition: 'Deferral start date rule: transactions on the 1st to 15th start this month; the 16th or later start next month.', objectiveId: '2.3.4', url: U.deferrals },
    { term: 'Defer by account', definition: 'Deferral defaults for transactions without items, such as journals: using the configured deferral account marks the line as deferred.', objectiveId: '2.3.5', url: U.deferrals },
    { term: 'Deferral schedule', definition: 'Schedule created from a posted transaction or billing schedule that spreads an amount over periods. Cannot be created separately.', objectiveId: '2.3.6', url: U.deferralSchedules },
    { term: 'Recognition processing', definition: 'Periodic task that creates (or reverses) recognition journals for deferral lines whose end date is on or before the cutoff date.', objectiveId: '2.3.6', url: U.deferralSchedules },
    { term: 'Catch up and Reversal', definition: 'Options when modifying a partly recognised schedule: Catch up recalculates the remaining amount; Reversal reverses lines after the recalculation date and then recalculates.', objectiveId: '2.3.6', url: U.deferralSchedules },
  ],
};

export default pack;
