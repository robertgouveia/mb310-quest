// Act 6 part B - Sales & Collections: credit and collections (MB-310 objectives 2.2.1-2.2.9)
// Missions a6m5, a6m6, a6m7. Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const AR = 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable';
const TR = 'https://learn.microsoft.com/en-us/training/modules';

const U = {
  cmParams: `${AR}/cm-credit-mgmt-setup`,
  cmSetup: `${AR}/cm-setup-information`,
  cmHolds: `${AR}/cm-sales-order-credit-holds`,
  cmCustomer: `${AR}/cm-add-credit-mgmt-information-customer`,
  holdFaq: `${AR}/credit-hold-faq`,
  setupColl: `${AR}/set-up-collections`,
  collConcepts: `${AR}/cm-collections-concepts`,
  reviewColl: `${AR}/tasks/review-collections-information`,
  agingInfo: `${AR}/tasks/set-up-accounts-receivable-aging-information`,
  agingSnap: `${AR}/customer-aging-snapshot`,
  custAging: `${AR}/customer-aging`,
  cpa: `${AR}/collections-process-automate`,
  cpaFaq: `${AR}/coll-process-auto-faq`,
  collWs: `${AR}/collectionsworkspace`,
  letterSeq: `${AR}/tasks/create-collection-letter-sequence`,
  procLetters: `${AR}/tasks/process-collection-letters`,
  writeOff: `${AR}/tasks/create-write-off-journal-customer`,
  interestRates: `${AR}/set-up-interest-rates-interest-code`,
  interestRange: `${AR}/tasks/create-interest-code-range`,
  procInterest: `${AR}/tasks/process-interest`,
  postingProfiles: `${AR}/customer-posting-profiles`,
  creditLimitsScm: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/credit-limits-customers',
  trArCredit: `${TR}/configure-credit-collections-dyn365-finance/2-ar-credit`,
  trComp: `${TR}/configure-credit-collections-dyn365-finance/3-credit-comp`,
  trInterest: `${TR}/configure-credit-collections-dyn365-finance/4-interest-rates`,
  trWaive: `${TR}/configure-credit-collections-dyn365-finance/5-waive-reinstate`,
  trLetters: `${TR}/configure-credit-collections-dyn365-finance/6-collect-letters`,
  trStatement: `${TR}/process-credit-collections-dyn365-finance/2-cust-acc-statement`,
  trWorkspace: `${TR}/process-credit-collections-dyn365-finance/3-collections`,
  trCollections: `${TR}/process-credit-collections-dyn365-finance/4-credit-collections`,
  trCreditMgmt: `${TR}/process-credit-collections-dyn365-finance/4-2-credit-management`,
};

const pack: ContentPack = {
  actId: 'a6',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a6m5
    {
      missionId: 'a6m5',
      story:
        "Sam Okoro, Credit Manager: \"Last quarter we shipped GBP 180,000 of pumps to a distributor that was already 90 days behind on its bills. Nobody stopped the order because the credit limit was just a number on the customer card. I want D365 to check credit automatically, park risky orders on hold, and let my team release them only after a proper review.\"",
      concepts: [
        {
          heading: 'Credit basics: why limit credit at all?',
          body:
            "When Halcyon ships goods before the customer pays, it is lending the customer money. That unpaid amount sits in accounts receivable (AR) as an asset, but it only turns into cash if the customer pays.\n\nA **credit limit** caps how much a customer may owe at once. Credit managers also watch **overdue** invoices (past their due date), because a customer who pays late today is the most likely bad debt tomorrow.\n\n**Credit management** in D365 Finance turns this into rules: the system checks each sales order against blocking rules and, if a rule fails, puts the order on a **credit hold** instead of letting it ship.",
        },
        {
          heading: 'Turning it on and the parameters',
          body:
            "From version 10.0.43, Credit management is a parameter on the **Credit management** tab of Accounts receivable parameters (default Yes), not a Feature management switch.\n\nThe rest lives at **Credit and collections > Setup > Credit and collections parameters**, Credit tab, in four FastTabs:\n- **Credit holds**: release reasons, re-checking rules after release, ranking checks for payment terms and settlement discounts.\n- **Credit management checkpoint**: which posting steps (confirmation, picking list, packing slip, invoice) run the rules, plus grace days.\n- **Credit management statistics**: months used for DSO and average balance figures.\n- **Credit limits**: exchange rate type, Allow manual editing of credit limits, Message when exceeding credit limit.",
        },
        {
          heading: 'Building blocks of the setup',
          body:
            "Under **Credit and collections > Setup > Credit management setup**:\n- **Credit management reasons**: Hold, Release and Status reason types.\n- **Credit management groups**: ID up to 10 characters; used to target blocking rules at a set of customers.\n- **Account statuses**: describe credit standing; the Invoicing and Delivery on Hold fields decide what is stopped.\n- **Risk > Scoring groups** and **Risk classification**: score customers and place them in a risk group.\n- **Risk > Automatic credit limits**: suggested limits per risk group and currency.\n- **Rank payment terms / Rank settlement discounts**: hold an order when it uses more generous terms than the customer default.\n\nOn the customer, the **Credit and collections** FastTab holds the credit limit, credit management group, account status and exclusion flags.",
        },
        {
          heading: 'Credit limits and adjustments',
          body:
            "- With Credit management on, a credit limit of 0 means **no credit**. Use **Unlimited credit limit** = Yes for unlimited credit.\n- Set **Allow manual editing of credit limits** to No to force every change through a **credit limit adjustment** journal, which keeps history and can use approval workflow.\n- Adjustments are either **Credit limit** (permanent, optional expiry) or **Temporary credit limit** (new-from date and expiry).\n- **Customer credit groups** share one credit limit. With Check customer credit groups credit limit = Yes, the group limit is checked first, then the customer.\n- Run **Update risk scores** periodically to recalculate risk scores.",
        },
        {
          heading: 'Exam gotchas',
          body:
            "- From 10.0.35, credit checks on sales orders need **both** blocking rules and checkpoints. No blocking rule means no hold.\n- Credit management works for **sales orders** only. Free text invoices use temporary limits and insurance but not blocking rules; project invoices aren't supported.\n- **Exclude customer from credit management** (customer) and **Exclude from credit management** (sales order header) bypass the rules.\n- Grace days apply after an order is released, not on the first check. If one posting checkpoint has grace days, all posting checkpoints need them.\n- With Credit management on, **Message when exceeding credit limit** only affects free text invoices.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon credit setup',
        body:
          "Sam creates credit management group DISTRIB for distributors, and account status STOP with Invoicing and Delivery on Hold set to hold all processing.\n\nNorthgate Pumps (customer HAL-C0042) has a credit limit of GBP 50,000 and owes GBP 42,000. Allow manual editing of credit limits is No, so when Sam agrees a seasonal increase she posts a **Temporary credit limit** adjustment of GBP 20,000 from 1 March to 31 May, approved by workflow.\n\nTotal credit limit in March: 50,000 + 20,000 = GBP 70,000. A new GBP 25,000 order would take exposure to 67,000, which is 96% of the limit. A Credit limit used blocking rule with Threshold remaining 90% puts it on hold for review.",
      },
      learnLinks: [
        { title: 'Credit management parameters setup', url: U.cmParams },
        { title: 'Credit management setup', url: U.cmSetup },
        { title: 'Add credit management information for customers', url: U.cmCustomer },
        { title: 'Credit limit holds FAQ', url: U.holdFaq },
        { title: 'Credit holds for sales orders', url: U.cmHolds },
        { title: 'Training: Credit management', url: U.trCreditMgmt },
      ],
    },
    // ------------------------------------------------------------ a6m6
    {
      missionId: 'a6m6',
      story:
        "Sam Okoro: \"My collectors start every morning by exporting an aged debt report to a spreadsheet and arguing about who calls whom. I want each collector to see only their own customers, aged into proper buckets, with every phone call and promise to pay logged in D365. And when a customer is in real trouble, I want us to act fast and consistently.\"",
      concepts: [
        {
          heading: 'Accounting basics: aging and delinquency',
          body:
            "**Aging** sorts what customers owe by how old it is: current, 1-30 days overdue, 31-60, 61-90, over 90. The older a debt, the less likely it is to be paid, so collectors chase the oldest buckets first.\n\nA **delinquent** customer is one who hasn't paid by the due date. Collections is the process of getting that money in: reminders, calls, letters, interest, holds and, as a last resort, write-off.\n\nIn D365 the aging buckets come from an **aging period definition**, and the numbers come from an **aging snapshot** taken at a point in time.",
        },
        {
          heading: 'Aging period definitions and snapshots',
          body:
            "- **Credit and collections > Setup > Aging period definitions**: each line is a column with Period, Unit, Interval and Aging indicator (for example green, yellow, red). The 0 line is the run date and can't be moved. Printing direction is Forward or Backward.\n- Interval options include day, week, month, quarter, year, Ledger period and Unlimited. Ledger period can't be mixed with days or months.\n- No more than **six** periods can be used on statements, snapshots or the collections list pages.\n- **Credit and collections > Periodic tasks > Age customer balances** creates the snapshot: Aging period definition, Pool ID, Criteria (Transaction, Due or Document date) and Aging as of (Today's date for batch, or Selected date). There is one snapshot per aging period definition.\n- No snapshot means the Aged balances, Collections activities and Collections cases list pages are empty.",
        },
        {
          heading: 'Collections setup: pools, agents, teams, cases',
          body:
            "- **Customer pools** (Setup > Customer pools): saved customer queries used to filter collections pages and aging snapshots.\n- **Collections agents** (Setup > Collections agents): workers linked to users, with assigned pools. Allow agent to view all customer pools shows every pool.\n- **Collections team**: selected on Accounts receivable parameters. If none is selected, a team named Collections is created automatically.\n- **Collections case category**: a case category with type Collections (Organization administration > Setup > Cases > Case categories), needed only if you use cases.\n- **Journal names**: settlement and NSF use the Customer payment type; write-off uses Daily.\n- Activities and email from the Collections page need the **Microsoft Outlook synchronization** configuration key.",
        },
        {
          heading: 'Working delinquent customers',
          body:
            "The **Collections** page (Credit and collections > Collections > Aged balances, then open a customer) has cases at the top, transactions in the middle and **activities** at the bottom. From it you can:\n- Change **collections status**: Not disputed, Disputed, Promised to pay, Resolved. An aging run with Update collection status = Yes changes overdue promises to Promise to pay broken.\n- Create **activities** (calls, tasks) and **cases** grouping transactions.\n- Email transactions or a statement to the collections contact or to the salesperson.\n- Process **NSF payments**, **settle**, **write off**, and update the aging snapshot.\n\nThe **Collections coordinator** and **Customer credit and collections** workspaces summarise open activities, disputes and promises to pay.",
        },
        {
          heading: 'Collections process automation',
          body:
            "**Credit and collections > Setup > Collections process setup** builds a strategy that runs by itself:\n- A **process hierarchy** links to a customer pool. Each pool can be in only one hierarchy; the hierarchy rank decides which wins if a customer is in two pools.\n- **Quiet days** stop customers being contacted too often. **Exclude from process** skips small balances or invoices.\n- Each **process detail** step has an Action type (Activity, Email or Collection letter), a Business document, When (before or after due date) and Days in relation to the invoice due date, measured from the oldest open invoice.\n- Only one step can be **Pre-dunning**, and it must be an activity or email.\n- Invoices marked Disputed or Promised to pay are skipped.",
        },
      ],
      example: {
        heading: 'Worked example: aging Halcyon UK',
        body:
          "Aging period definition HAL-30 has five periods: Current, 1-30, 31-60, 61-90, Over 90. It is the default on Accounts receivable parameters.\n\nAge customer balances runs nightly in batch with Criteria = Due date and Aging as of = Today's date. On 30 June, Northgate Pumps has:\n- INV-1001, GBP 8,000, due 20 June: 10 days overdue, so 1-30.\n- INV-0950, GBP 12,000, due 1 May: 60 days overdue, so 31-60.\n- INV-0901, GBP 5,000, due 15 March: 107 days overdue, so Over 90.\n\nTotal due GBP 25,000, with a red indicator for the oldest bucket. Collector Lena Fischer's pool UK-DISTRIB shows Northgate at the top. She logs a call activity and sets INV-0950 to Promised to pay for 10 July.",
      },
      learnLinks: [
        { title: 'Set up collections', url: U.setupColl },
        { title: 'Collections management key concepts', url: U.collConcepts },
        { title: 'Review collections information', url: U.reviewColl },
        { title: 'Set up and generate AR aging information', url: U.agingInfo },
        { title: 'Customer aging snapshots', url: U.agingSnap },
        { title: 'Collections process automation', url: U.cpa },
        { title: 'Collections coordinator workspace', url: U.collWs },
        { title: 'Training: Set up credit and collections components', url: U.trComp },
      ],
    },
    // ------------------------------------------------------------ a6m7
    {
      missionId: 'a6m7',
      story:
        "Sam Okoro: \"Our German subsidiary sends polite letters by hand, the US charges late interest in a spreadsheet, and the UK hasn't written off a dead debt in three years. I want one process: monthly statements, a proper escalation of collection letters, interest on late invoices, and a clean way to write off what we'll never collect.\"",
      concepts: [
        {
          heading: 'Accounting basics: statements, interest, bad debts',
          body:
            "- A **customer account statement** lists a customer's invoices, payments and balance for a period, so they can reconcile and pay.\n- A **collection letter** (dunning letter) tells the customer an invoice is overdue and escalates step by step, sometimes with a fee.\n- **Interest** compensates the seller for being paid late. In D365 it is billed on an **interest note**.\n- A **bad debt write-off** admits the money won't be collected. The receivable is credited and an expense (or a bad debt reserve) is debited, so the balance sheet no longer overstates assets.",
        },
        {
          heading: 'Account statements',
          body:
            "Run **Credit and collections > Periodic tasks > Customer account statement**. Key options:\n- **Use print management destination**: send each statement where the customer's print management says (for example email).\n- **From date / To date**, **Only open**, **Include reversed**, **Balance other than zero**.\n- **Show credit limit**, **Show payment schedule**, **Show due until**.\n- **Show maturity distribution** with an **Aging period definition** (six periods maximum) or a manual interval.\n\nThe statement shows the customer's currency and language, with opening and closing balances per currency. From the Collections page, **Communicate > Email > Statements to contact** emails one directly. Set a statement address on the customer if it differs from the primary address.",
        },
        {
          heading: 'Collection letters',
          body:
            "Set up at **Credit and collections > Setup > Set up collection letter sequence**, then attach the sequence to the **customer posting profile**.\n- Up to five collection letter codes per sequence. Letters are sequential: letter 2 can't print before letter 1.\n- Per line: fee (Main account, Fee in currency, Item sales tax group), **Minimum overdue balance**, **Days** (grace days) and **Block**.\n- Letter 1's grace days count from the invoice due date; later letters count from the previous letter, posted or printed depending on **Update collection letter code**.\n- Set up a sequence for each currency you want letters in.\n- Process: Create collection letters, then Review and process collection letters to print, cancel or post. Posted letters can't be changed.\n- **Create collection letter per = Customer** sends one letter per customer.",
        },
        {
          heading: 'Interest notes',
          body:
            "Interest codes are at **Credit and collections > Interest > Set up interest codes** and are attached to the customer posting profile (Setup FastTab, **Interest code**).\n- **Earnings** rates charge customers; **Payments** rates cover interest you pay on credit notes.\n- **Calculate interest every** n Day, Month or Calendar day. **Calculate interest based on** Percentage or Amount. **Interest by range** None, Amount, Days or Months.\n- Interest codes are date effective, and a separate interest note is created for each rate in effect.\n- Run **Create interest notes**, then **Review and process interest notes** to print and post.\n- On All customers > Collect, **Interest note**, **Transaction interest** and **Fee** let you waive, reinstate or reverse charges. A fee can't be reversed on its own.",
        },
        {
          heading: 'Write-offs and exam gotchas',
          body:
            "Setup: Accounts receivable parameters > Collections tab > **Write-off**: a Daily-type **Write-off journal**, a default reason code, and **Separate sales tax**. The write-off ledger account is on the **customer posting profile**.\n\nStart from the Collections page, Aged balances, Open customer invoices or All customers (Collect > Write off). The journal can contain up to three line types: the customer line, the ledger write-off line and, with Separate sales tax, a sales tax line. Lines are split by currency, dimension and posting profile, in the transaction currency.\n\n**Gotchas**: waiving interest only affects interest notes, while write-off settles the whole balance. If the From date is left blank on Create interest notes, unposted notes are cancelled and recalculated.",
        },
      ],
      example: {
        heading: 'Worked example: interest and write-off at Halcyon US',
        body:
          "Interest code 1M%ByMth: Calculate interest every 1 Month, Interest by range = Months, Percentage. Ranges: from 0 = 1.5%, from 4 = 2%, from 7 = 2.5% per month.\n\nInvoice INV-US-300 for USD 10,000 is two months overdue. Interest = 10,000 x 1.5% x 2 = USD 300, billed on an interest note. The customer disputes it and the controller **waives** the interest note: a credit note settles the USD 300.\n\nA second customer, Redfield Tools, goes into liquidation owing USD 4,800 (USD 4,000 + USD 800 sales tax). The collector selects Write off on the Collections page with reason BADDEBT. With Separate sales tax = Yes, the Daily journal gets three lines: credit the customer USD 4,800, debit the write-off account USD 4,000, and a USD 800 sales tax line.",
      },
      learnLinks: [
        { title: 'Training: Customer account statement', url: U.trStatement },
        { title: 'Create a collection letter sequence', url: U.letterSeq },
        { title: 'Process collection letters', url: U.procLetters },
        { title: 'Set up interest rates for an interest code', url: U.interestRates },
        { title: 'Process interest', url: U.procInterest },
        { title: 'Training: Waive, reinstate, or reverse interest fees', url: U.trWaive },
        { title: 'Create a write-off journal for a customer', url: U.writeOff },
        { title: 'Customer posting profiles', url: U.postingProfiles },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ======================================== 2.2.1 Configure credit management processes
    {
      id: 'a6b-001',
      kind: 'mcq',
      objectiveId: '2.2.1',
      tier: 1,
      prompt: 'In version 10.0.43 and later, where do you turn Credit management on or off?',
      options: [
        'Feature management workspace, Credit management feature',
        'Accounts receivable parameters, Credit management tab, Credit management parameter',
        'Credit and collections parameters, Credit limits FastTab, Credit limit type',
        'License configuration, Credit management configuration key',
      ],
      answer: [1],
      explanation:
        'From 10.0.43, Credit management is a parameter on the Credit management tab of Accounts receivable parameters and defaults to Yes. Feature management no longer controls it and shows a message saying so. Credit limit type only controls the older credit limit check, and there is no separate configuration key step described for this.',
      source: U.cmParams,
    },
    {
      id: 'a6b-002',
      kind: 'mcq',
      objectiveId: '2.2.1',
      tier: 3,
      prompt:
        'Halcyon has Credit management turned on. A new distributor has Credit limit = 0.00 on its customer record, and the sales director says that means unlimited credit. Every order for the customer is being held. What should you tell him?',
      options: [
        'With Credit management on, 0.00 means no credit. Set Unlimited credit limit to Yes if the customer should have unlimited credit.',
        'A 0.00 limit means unlimited credit, so the hold must come from a different blocking rule.',
        'Set Mandatory credit limit to No so that the 0.00 limit is ignored.',
        'Delete the credit limit value so the field is blank, which means unlimited.',
      ],
      answer: [0],
      explanation:
        'When Credit management is enabled, a credit limit of 0.00 means the customer has no credit. Unlimited credit is set with the Unlimited credit limit option. The idea that 0.00 means unlimited only applies when Credit management is disabled. Mandatory credit limit actually forces checks of a 0.00 limit rather than ignoring it.',
      source: U.holdFaq,
    },
    {
      id: 'a6b-003',
      kind: 'mcq',
      objectiveId: '2.2.1',
      tier: 2,
      prompt:
        'The auditors want a full history and approval of every change to customer credit limits. Which settings support this? (Choose two.)',
      options: [
        'Set Allow manual editing of credit limits to No.',
        'Post credit limit changes through credit limit adjustment journals with a credit management workflow.',
        'Set Message when exceeding credit limit to Error.',
        'Set Skip credit management blocking rules after order hold is released to Yes.',
        'Give every customer a credit management group.',
      ],
      answer: [0, 1],
      explanation:
        'With manual editing turned off, the only way to change a credit limit is to post credit limit adjustment journals. Those journals keep a history and can be approved through the batch or line-level credit limit adjustment workflows. The message setting only affects free text invoice messages, the skip option is about re-checking released orders, and groups target blocking rules but do not record changes.',
      source: U.trCreditMgmt,
    },
    {
      id: 'a6b-004',
      kind: 'sequence',
      objectiveId: '2.2.1',
      tier: 2,
      prompt: 'Put the steps to set up automatic credit limits based on risk in the correct order.',
      steps: [
        'Create scoring groups that define risk factors and their score ranges.',
        'Set up risk classifications with a score range for each risk group.',
        'Define automatic credit limits for each risk group and currency.',
        'Run Update risk scores so that customers are scored and placed in risk groups.',
        'Generate a credit limit adjustment journal using the Automatic credit limits option, then post it.',
      ],
      explanation:
        'Scoring groups produce the scores, and risk classification turns total scores into risk groups. Automatic credit limits are defined for each risk group. Customers need current scores before limits can be generated, and the limits are then applied through a credit limit adjustment journal, which requires an expiration date for automatic limits.',
      source: U.trCreditMgmt,
    },
    {
      id: 'a6b-005',
      kind: 'match',
      objectiveId: '2.2.1',
      tier: 1,
      prompt: 'Match each credit management setup page to its purpose.',
      pairs: [
        { left: 'Credit management reasons', right: 'Hold, Release and Status reason codes' },
        { left: 'Account statuses', right: 'Credit standing that can stop invoicing and delivery' },
        { left: 'Credit management groups', right: 'Customers with the same credit management properties, used by blocking rules' },
        { left: 'Scoring groups', right: 'Risk factors and the criteria used to score them' },
        { left: 'Rank payment terms', right: 'Hold an order whose payment terms rank higher than the customer default' },
      ],
      explanation:
        'All of these are under Credit and collections > Setup > Credit management setup. Reasons explain holds, releases and statuses. Account statuses carry Invoicing and Delivery on Hold settings. Groups target rules at sets of customers. Scoring groups feed risk classification, and ranking payment terms triggers holds when more generous terms are entered.',
      source: U.cmSetup,
    },
    {
      id: 'a6b-006',
      kind: 'form',
      objectiveId: '2.2.1',
      tier: 2,
      prompt:
        'Sam wants every credit limit change to go through a credit limit adjustment journal instead of being typed on the customer card. Which field do you change?',
      form: {
        navPath: 'Credit and collections > Setup > Credit and collections parameters',
        title: 'Credit and collections parameters',
        actions: [],
        tabs: [
          {
            name: 'Credit holds',
            fields: [
              { id: 'credit_control_queue_cross_company_credit_check', label: 'Check customer credit groups credit limit', type: 'toggle' },
              { id: 'credit_control_queue_check_paym_term_increase', label: 'Check credit limit when payment terms are increased', type: 'toggle' },
              { id: 'auto_release_auto_post', label: 'Automatically release', type: 'lookup', group: 'Auto release' },
            ],
          },
          {
            name: 'Credit management statistics',
            fields: [
              { id: 'calculate_statistics_for_zero_balance_customers', label: 'Calculate statistics for zero balance customers', type: 'toggle' },
            ],
          },
          {
            name: 'Credit limits',
            fields: [
              { id: 'credit_limits_credit_limit_exch_rate_type', label: 'Credit limit exchange rate type', type: 'lookup' },
              { id: 'credit_limits_credit_limit_allow_manual_editing', label: 'Allow manual editing of credit limits', type: 'toggle', value: 'Yes' },
              { id: 'credit_limits_cred_man_bypass_inventory_reservations', label: 'Bypass inventory reservations', type: 'toggle' },
              { id: 'credit_rating_credit_line_error', label: 'Message when exceeding credit limit', type: 'lookup', group: 'Credit rating' },
            ],
          },
        ],
      },
      answer: ['credit_limits_credit_limit_allow_manual_editing'],
      explanation:
        'Setting Allow manual editing of credit limits to No means a credit limit can only change by posting credit limit adjustment transactions. The exchange rate type converts limits into the customer currency, and Message when exceeding credit limit only affects free text invoices when Credit management is on. The Credit holds options control hold processing, not how limits are edited.',
      source: U.cmParams,
    },
    {
      id: 'a6b-007',
      kind: 'form',
      objectiveId: '2.2.1',
      tier: 3,
      prompt:
        'Halcyon has an intercompany-style trading partner whose orders must never be checked by credit management rules, whatever blocking rules exist. On the customer record, which field achieves this?',
      form: {
        navPath: 'Accounts receivable > Customers > All customers',
        title: 'Customers',
        actions: ['New', 'Delete', 'Proposed change', 'Contacts', 'View contacts', 'Add contacts'],
        tabs: [
          {
            name: 'Credit and collections',
            fields: [
              { id: 'credit_mandatory_credit_limit', label: 'Mandatory credit limit', type: 'toggle', group: 'Credit' },
              { id: 'credit_credit_rating', label: 'Credit rating', type: 'text', group: 'Credit' },
              { id: 'credit_credit_max', label: 'Credit limit', type: 'number', group: 'Credit' },
              { id: 'edit_cust_collections_contact_person_name', label: 'Collections contact', type: 'text', group: 'Collections' },
              { id: 'cust_table_cred_man_cust_unlimited_credit', label: 'Unlimited credit limit', type: 'toggle', group: 'General' },
              { id: 'cred_man_general_cred_man_exclude', label: 'Exclude from credit management', type: 'toggle', group: 'General' },
              { id: 'cred_man_general_cred_man_group_id', label: 'Credit management group', type: 'text', group: 'General' },
            ],
          },
          {
            name: 'Invoice and delivery',
            fields: [
              { id: 'invoice_invoice_account', label: 'Invoice account', type: 'text', group: 'Invoice' },
            ],
          },
        ],
      },
      answer: ['cred_man_general_cred_man_exclude'],
      explanation:
        'Exclude from credit management = Yes on the customer means credit management doesn\'t process that customer\'s orders. Unlimited credit limit only removes credit limit tests, so other rules such as days overdue could still hold orders. Mandatory credit limit forces the limit check, and the credit management group would bring the customer into more rules, not fewer.',
      source: U.cmHolds,
    },

    // ======================================== 2.2.2 Configure collections management, including collection activities
    {
      id: 'a6b-008',
      kind: 'mcq',
      objectiveId: '2.2.2',
      tier: 1,
      prompt:
        'Which journal type should the journal name used for write-offs from the Collections page have?',
      options: ['Customer payment', 'Daily', 'Vendor disbursement', 'Periodic'],
      answer: [1],
      explanation:
        'Write-off transactions from the Collections page are created in a general journal, so the journal name uses the Daily type. Settlement and NSF processing use Customer payment journal names. Vendor disbursement and Periodic journals aren\'t used for collections.',
      source: U.setupColl,
    },
    {
      id: 'a6b-009',
      kind: 'mcq',
      objectiveId: '2.2.2',
      tier: 3,
      prompt:
        'Halcyon sets up four collections agents on the Collections agents page but never creates a collections team or selects one on Accounts receivable parameters. Collectors also cannot create activities from the Collections page. What happens, and what must be fixed? (Choose two.)',
      options: [
        'The system automatically creates a team named Collections and adds the agents to it.',
        'Agents can\'t be saved until a team is selected on Accounts receivable parameters.',
        'The Microsoft Outlook synchronization configuration key must be selected and Outlook synchronization set up for the workers.',
        'Activities only work after a collections case category is created.',
        'Each agent must be given the Allow agent to view all customer pools option.',
      ],
      answer: [0, 2],
      explanation:
        'If no team is selected on the parameters, a team named Collections is created automatically and the agents are added. Creating activities or sending email from the Collections page requires the Outlook synchronization configuration key and setup. A case category is only needed for cases, and the pool visibility option doesn\'t affect activities.',
      source: U.setupColl,
    },
    {
      id: 'a6b-010',
      kind: 'sequence',
      objectiveId: '2.2.2',
      tier: 2,
      prompt: 'Put the steps to give a collector a filtered worklist on the collections list pages in the correct order.',
      steps: [
        'Create a customer pool with a Pool ID and pool criteria, then preview it.',
        'Make sure the worker is linked to a user on the User relations page.',
        'On the Collections agents page, add the worker as a collections agent.',
        'Assign the customer pool to the agent and mark it as the default pool.',
        'Run Age customer balances so the pool customers have an aging snapshot.',
      ],
      explanation:
        'Pools are queries, so they come first. Agents are workers set up as users, and they can then be given pools. The collections list pages only show customers that have an aging snapshot, so the snapshot must exist before the agent sees data. Agents can technically be created before pools, but a pool must exist before you can assign it.',
      source: U.reviewColl,
    },
    {
      id: 'a6b-011',
      kind: 'sequence',
      objectiveId: '2.2.2',
      tier: 3,
      prompt:
        'Put the steps to set up an automated collections strategy that emails a reminder before the due date and creates a call activity afterwards in the correct order.',
      steps: [
        'Set the Collections process automation parameters on Accounts receivable parameters.',
        'Create a customer pool for the customers that the strategy covers.',
        'On Collections process setup, create a process hierarchy, assign the pool and set quiet days.',
        'Add process details: an Email step before the due date marked Pre-dunning, and an Activity step after the due date.',
        'Use Collections process assignment and Process simulation to preview the results.',
      ],
      explanation:
        'Parameters come first, then a pool, because each hierarchy is driven by a pool ID. The steps sit under the hierarchy, and only one step can be pre-dunning, which must be an email or activity. Assignment preview and process simulation let you check the strategy before it runs for real.',
      source: U.cpa,
    },
    {
      id: 'a6b-012',
      kind: 'match',
      objectiveId: '2.2.2',
      tier: 2,
      prompt: 'Match each collections process automation setting to what it does.',
      pairs: [
        { left: 'Quiet days', right: 'Minimum gap before the same customer is contacted again' },
        { left: 'Pre-dunning', right: 'Creates an action for every invoice, usually before it is due' },
        { left: 'Hierarchy rank', right: 'Decides which process wins when a customer is in two pools' },
        { left: 'Exclude from process', right: 'Skips customers with a small aging balance or invoice amount' },
        { left: 'Use track step', right: 'Makes invoices go through every step, starting with the first' },
      ],
      explanation:
        'These are process hierarchy and process detail settings on the Collections process setup page. Use track step moved to the hierarchy level in 10.0.43. Pre-dunning can be set on only one step per hierarchy, which must be an activity or email.',
      source: U.cpa,
    },
    {
      id: 'a6b-013',
      kind: 'bucket',
      objectiveId: '2.2.2',
      tier: 1,
      prompt: 'Sort each collections setup item into required or optional, based on the Set up collections article.',
      buckets: ['Required setup', 'Optional setup'],
      cards: [
        { text: 'Aging period definition', bucket: 'Required setup' },
        { text: 'Aging snapshot', bucket: 'Required setup' },
        { text: 'Journal names for settlement, write-off and NSF', bucket: 'Required setup' },
        { text: 'Write-off account on the customer posting profile', bucket: 'Required setup' },
        { text: 'Customer pools', bucket: 'Optional setup' },
        { text: 'Collections team', bucket: 'Optional setup' },
        { text: 'Collections agents', bucket: 'Optional setup' },
      ],
      explanation:
        'Learn labels customer pools, collections teams and collections agents as optional. Aging period definitions and snapshots are needed before the collections pages show anything, and the journal names and write-off account are needed to process settlements, write-offs and NSF payments from the Collections page.',
      source: U.setupColl,
    },
    {
      id: 'a6b-014',
      kind: 'form',
      objectiveId: '2.2.2',
      tier: 2,
      prompt:
        'Halcyon wants all agents added to a team called UK-COLL rather than an automatically created team. Which field on Accounts receivable parameters do you set?',
      form: {
        navPath: 'Credit and collections > Setup > Accounts receivable parameters',
        title: 'Accounts receivable parameters',
        actions: [],
        tabs: [
          {
            name: 'Write-off',
            fields: [
              { id: 'collections_write_off_collections_write_off_ledger_journal_name', label: 'Write-off journal', type: 'text' },
              { id: 'collections_write_off_collections_write_off_separate_sales_tax', label: 'Separate sales tax', type: 'toggle' },
            ],
          },
          {
            name: 'Collections defaults',
            fields: [
              { id: 'collection_agent_collections_stat_rep_interval', label: 'Aging period definition', type: 'text' },
              { id: 'collections_omteam', label: 'Team', type: 'lookup' },
              { id: 'cust_parameters_percent_customers_per_batch_task', label: 'Percentage of customers per batch task', type: 'number', group: 'Age customer balances' },
            ],
          },
          {
            name: 'Email template',
            fields: [
              { id: 'collections_email_template_collections_general_sys_email_id', label: 'Transactions to contact', type: 'text' },
              { id: 'collections_email_template_collections_statement_sys_email_id', label: 'Statement to contact', type: 'text' },
            ],
          },
        ],
      },
      answer: ['collections_omteam'],
      explanation:
        'The Team field on the Collections defaults FastTab sets the team that collections agents are added to. Only teams with team type Collections can be selected. If it\'s left blank, a team named Collections is created automatically. The aging period definition and batch percentage control aging, not team membership.',
      source: U.reviewColl,
    },

    // ======================================== 2.2.3 Manage delinquent customers
    {
      id: 'a6b-015',
      kind: 'mcq',
      objectiveId: '2.2.3',
      tier: 1,
      prompt: 'Which collections statuses can a collector set on a transaction on the Collections page? (Choose two.)',
      options: ['Disputed', 'Promised to pay', 'Written off', 'On hold', 'Escalated'],
      answer: [0, 1],
      explanation:
        'Change status on the Collections page offers Not disputed, Disputed, Promised to pay and Resolved. Promise to pay broken is set by the aging process, not by hand. Written off, On hold and Escalated are not collections statuses.',
      source: U.reviewColl,
    },
    {
      id: 'a6b-016',
      kind: 'mcq',
      objectiveId: '2.2.3',
      tier: 3,
      prompt:
        'A customer promised to pay INV-0950 by 10 July. It is now 15 July and nothing has arrived. Sam wants overdue promises to be flagged automatically every night. What should you configure?',
      options: [
        'Run Age customer balances in a recurring batch with Aging as of = Today\'s date and Update collection status = Yes.',
        'Set Use track step on the collections process hierarchy.',
        'Create an exclusion rule on the Days overdue blocking rule.',
        'Set Ignore payments and credit memos when calculating the collection letter code to Yes.',
      ],
      answer: [0],
      explanation:
        'With Update collection status = Yes, the aging snapshot changes Promise to pay to Promise to pay broken when the aging date is past the promise date. Today\'s date is the right choice for a recurring batch. Track step controls where automation restarts, blocking rules control sales order holds, and the collection letter parameter is about letter codes.',
      source: U.agingSnap,
    },
    {
      id: 'a6b-017',
      kind: 'mcq',
      objectiveId: '2.2.3',
      tier: 2,
      prompt:
        'A customer cheque for GBP 6,000 bounced. On the Collections page the NSF payment button is greyed out for the transaction. Which conditions must be true for NSF payment to be available? (Choose two.)',
      options: [
        'The transaction is a payment entered in a payment journal.',
        'A bank account is assigned to the transaction and the payment hasn\'t already been cancelled.',
        'The transaction has collections status Disputed.',
        'The customer is in a collections case.',
        'An interest note exists for the invoice.',
      ],
      answer: [0, 1],
      explanation:
        'NSF payment works only on a payment (a credit balance without an invoice) from a payment journal, with a bank account assigned, that hasn\'t been cancelled before. The NSF payment journal comes from the bank account. Collections status, cases and interest notes don\'t affect whether NSF is available.',
      source: U.reviewColl,
    },
    {
      id: 'a6b-018',
      kind: 'mcq',
      objectiveId: '2.2.3',
      tier: 3,
      prompt:
        'An invoice was marked Disputed while the customer queried a price. The dispute is now settled and the collector sets the status to Resolved. The invoice is overdue. How does collections process automation treat it?',
      options: [
        'It skipped the invoice while it was Disputed, and now picks it up again because it is Resolved and overdue.',
        'It keeps skipping the invoice until the collector manually starts the first step.',
        'It writes the invoice off automatically because it was disputed.',
        'It ignores collections status and processed the invoice throughout the dispute.',
      ],
      answer: [0],
      explanation:
        'Automation skips invoices with status Disputed or Promised to pay. Once the status is Resolved or Promise to pay broken and the invoice is overdue, it is picked up again: at the step closest to its age, or at the first step if track step is used. Automation never writes off balances and doesn\'t need a manual restart.',
      source: U.cpaFaq,
    },
    {
      id: 'a6b-019',
      kind: 'sequence',
      objectiveId: '2.2.3',
      tier: 2,
      prompt: 'Put the steps a collector follows to work a delinquent customer on the Collections page in the correct order.',
      steps: [
        'Go to Credit and collections > Collections > Aged balances and open the customer.',
        'Update the aging snapshot for the customer so the figures are current.',
        'Review the open transactions in the middle pane and the Aged balances FactBox.',
        'Call the customer and record the call as a collections activity.',
        'Set the agreed invoices to Promised to pay.',
        'Email a statement to the collections contact as confirmation.',
      ],
      explanation:
        'The Aged balances list page leads to the Collections page, where the snapshot can be refreshed so the FactBoxes are current. The collector then reviews transactions, logs the call as an activity, records the promise with a collections status, and confirms by email using Communicate > Email > Statements to contact.',
      source: U.reviewColl,
    },
    {
      id: 'a6b-020',
      kind: 'match',
      objectiveId: '2.2.3',
      tier: 1,
      prompt: 'Match each Collections page element to what it shows or does.',
      pairs: [
        { left: 'Upper pane', right: 'Collections cases for the customer' },
        { left: 'Middle pane', right: 'Customer transactions' },
        { left: 'Lower pane', right: 'Activities for the customer' },
        { left: 'Credit information FactBox', right: 'Total due, credit limit, packing slip and sales order amounts' },
        { left: 'Collections contact', right: 'Default recipient of collections email' },
      ],
      explanation:
        'The Collections page is laid out as cases (top), transactions (middle) and activities (bottom). FactBoxes show aging and credit information from the aging snapshot. Email goes to the collections contact on the customer, falling back to the primary contact and then the first address on the Contacts page.',
      source: U.collConcepts,
    },
    {
      id: 'a6b-021',
      kind: 'bucket',
      objectiveId: '2.2.3',
      tier: 2,
      prompt: 'Sort each action by where the collector performs it.',
      buckets: ['Collections page (transactions or activities)', 'All customers > Collect tab'],
      cards: [
        { text: 'Change collections status to Disputed', bucket: 'Collections page (transactions or activities)' },
        { text: 'Process an NSF payment', bucket: 'Collections page (transactions or activities)' },
        { text: 'Mark transactions for settlement with each other', bucket: 'Collections page (transactions or activities)' },
        { text: 'Show open and closed activities', bucket: 'Collections page (transactions or activities)' },
        { text: 'Waive an interest note', bucket: 'All customers > Collect tab' },
        { text: 'Reinstate a waived fee', bucket: 'All customers > Collect tab' },
        { text: 'View the history of interest adjustments', bucket: 'All customers > Collect tab' },
      ],
      explanation:
        'Status changes, NSF, settlement and activity filters are actions on the Collections page. Waiving, reinstating and reversing interest notes, transaction interest and fees, and viewing their history, use the Interest note, Transaction interest, Fee and History buttons on the Collect tab of the customer page.',
      source: U.reviewColl,
    },
    {
      id: 'a6b-022',
      kind: 'form',
      objectiveId: '2.2.3',
      tier: 2,
      prompt:
        'A customer phones to say three invoices have the wrong prices. The collector wants automation to stop chasing those invoices while the problem is investigated. Which action does she use after selecting the invoices?',
      form: {
        navPath: 'Credit and collections > Collections > Aged balances > Collections',
        title: 'Collections',
        actions: ['New', 'Delete', 'Close case', 'Update aging', 'New collection letters', 'Calculate interest', 'Reimburse', 'Collection letter journal'],
        tabs: [
          {
            name: 'All transactions',
            fields: [
              { id: 'set_status_action', label: 'Change status', type: 'button' },
              { id: 'nsfpayment_journal_action', label: 'NSF payment', type: 'button' },
              { id: 'write_off_journal_action', label: 'Write off', type: 'button' },
              { id: 'settle_journal_action', label: 'Settle', type: 'button' },
              { id: 'cust_trans_invoice', label: 'Invoice', type: 'text' },
              { id: 'cust_trans_amount_cur', label: 'Amount in transaction currency', type: 'number' },
              { id: 'cust_trans_remain_amount_cur', label: 'Balance', type: 'number' },
              { id: 'cust_trans_dispute_status', label: 'Collections status', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['set_status_action'],
      explanation:
        'Change status sets the selected transactions to Disputed, and collections process automation skips disputed invoices. Write off would remove the debt, which is wrong for a pricing query. NSF payment is only for bounced payments, and Settle marks transactions against each other.',
      source: U.reviewColl,
    },

    // ======================================== 2.2.4 Prepare and send customer account statements
    {
      id: 'a6b-023',
      kind: 'mcq',
      objectiveId: '2.2.4',
      tier: 1,
      prompt: 'Where do you run customer account statements for a batch of customers?',
      options: [
        'Credit and collections > Periodic tasks > Customer account statement',
        'General ledger > Inquiries and reports > Trial balance',
        'Credit and collections > Setup > Aging period definitions',
        'Accounts receivable > Payments > Customer payment journal',
      ],
      answer: [0],
      explanation:
        'The Customer account statement report is under Credit and collections > Periodic tasks. Aging period definitions only define the buckets used on the statement, the trial balance is a ledger report, and payment journals record receipts.',
      source: U.trStatement,
    },
    {
      id: 'a6b-024',
      kind: 'mcq',
      objectiveId: '2.2.4',
      tier: 3,
      prompt:
        'Halcyon wants statements that show only unsettled transactions, skip customers with nothing owing, and include an aging summary at the bottom. Which options should be selected? (Choose three.)',
      options: [
        'Only open',
        'Balance other than zero',
        'Show maturity distribution',
        'Include reversed',
        'Show payment schedule',
      ],
      answer: [0, 1, 2],
      explanation:
        'Only open prints unsettled transactions, Balance other than zero excludes statements with a zero closing balance, and Show maturity distribution prints the aging summary at the bottom. Include reversed would add reversed transactions, and Show payment schedule shows instalments in detail. Neither was asked for.',
      source: U.trStatement,
    },
    {
      id: 'a6b-025',
      kind: 'sequence',
      objectiveId: '2.2.4',
      tier: 2,
      prompt: 'Put the steps to email a statement to a customer from the Collections page in the correct order.',
      steps: [
        'Set the Statement to contact email template on Accounts receivable parameters.',
        'Make sure the customer has a collections contact with an email address.',
        'Open the customer on the Collections page.',
        'Select Communicate > Email > Statements to contact.',
        'Review the message and send it.',
      ],
      explanation:
        'The template and the contact must exist first, because the email button isn\'t available if the contact has no email address. The statement is then prepared and attached from the Communicate tab of the Collections page.',
      source: U.reviewColl,
    },
    {
      id: 'a6b-026',
      kind: 'match',
      objectiveId: '2.2.4',
      tier: 2,
      prompt: 'Match each Customer account statement option to its effect.',
      pairs: [
        { left: 'Use print management destination', right: 'Sends each statement to the customer\'s print management destination' },
        { left: 'Show due until', right: 'Adds a separate section for items due as of a chosen date' },
        { left: 'Show credit limit', right: 'Prints the customer\'s credit limit on the statement' },
        { left: 'Include reversed', right: 'Prints reversed customer transactions' },
        { left: 'Show payment schedule', right: 'Prints instalments in detail instead of showing Multiple' },
      ],
      explanation:
        'These are options on the Customer account statement dialog. Without Show payment schedule, a transaction with a payment schedule shows Multiple as its due date. Show due until helps a customer see the next payment due.',
      source: U.trStatement,
    },
    {
      id: 'a6b-027',
      kind: 'bucket',
      objectiveId: '2.2.4',
      tier: 2,
      prompt: 'Sort each statement setting by whether it controls which transactions print or how the statement is presented and sent.',
      buckets: ['Which transactions print', 'Presentation and delivery'],
      cards: [
        { text: 'From date and To date', bucket: 'Which transactions print' },
        { text: 'Only open', bucket: 'Which transactions print' },
        { text: 'Include reversed', bucket: 'Which transactions print' },
        { text: 'Show maturity distribution', bucket: 'Presentation and delivery' },
        { text: 'Print period description', bucket: 'Presentation and delivery' },
        { text: 'Use print management destination', bucket: 'Presentation and delivery' },
      ],
      explanation:
        'Dates, Only open and Include reversed filter the transactions on the statement. Maturity distribution and period descriptions shape the aging section, and print management decides where the statement goes, such as email or printer.',
      source: U.trStatement,
    },
    {
      id: 'a6b-028',
      kind: 'form',
      objectiveId: '2.2.4',
      tier: 2,
      prompt:
        'Sam wants the aging summary on the statement to use Halcyon\'s HAL-30 buckets rather than a manual interval. Which field do you set?',
      form: {
        navPath: 'Credit and collections > Periodic tasks > Customer account statement',
        title: 'Customer account statement',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'parm_aging_bucket', label: 'Aging period definition', type: 'text' },
              { id: 'parm_day_month', label: 'Day/Mth', type: 'lookup' },
              { id: 'parm_from_date', label: 'From date', type: 'date' },
              { id: 'parm_interval', label: 'Interval', type: 'text' },
              { id: 'parm_only_open', label: 'Only open', type: 'toggle' },
              { id: 'parm_print_aging', label: 'Show maturity distribution', type: 'toggle' },
              { id: 'parm_printing_direction', label: 'Printing direction', type: 'lookup' },
              { id: 'parm_to_date', label: 'To date', type: 'date' },
              { id: 'parm_use_print_management', label: 'Use print management destination', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['parm_aging_bucket'],
      explanation:
        'Selecting an aging period definition makes the maturity distribution use those periods. Definitions with more than six periods don\'t appear in the list. Interval, Day/Mth and Printing direction are the manual alternative, used when no definition is chosen.',
      source: U.trStatement,
    },
    {
      id: 'a6b-029',
      kind: 'form',
      objectiveId: '2.2.4',
      tier: 3,
      prompt:
        'Statements for 300 customers must go out by email according to each customer\'s own settings, not to the user\'s printer. Which field ensures this?',
      form: {
        navPath: 'Credit and collections > Periodic tasks > Customer account statement',
        title: 'Customer account statement',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'parm_aging_bucket', label: 'Aging period definition', type: 'text' },
              { id: 'parm_day_month', label: 'Day/Mth', type: 'lookup' },
              { id: 'parm_from_date', label: 'From date', type: 'date' },
              { id: 'parm_interval', label: 'Interval', type: 'text' },
              { id: 'parm_only_open', label: 'Only open', type: 'toggle' },
              { id: 'parm_print_aging', label: 'Show maturity distribution', type: 'toggle' },
              { id: 'parm_printing_direction', label: 'Printing direction', type: 'lookup' },
              { id: 'parm_to_date', label: 'To date', type: 'date' },
              { id: 'parm_use_print_management', label: 'Use print management destination', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['parm_use_print_management'],
      explanation:
        'Use print management destination makes the run use each customer\'s print management setup, which can be email. The other options filter or format the content but don\'t change where the statement is sent.',
      source: U.trStatement,
    },

    // ======================================== 2.2.5 Configure and process collection letters
    {
      id: 'a6b-030',
      kind: 'mcq',
      objectiveId: '2.2.5',
      tier: 1,
      prompt: 'How many collection letter codes can a single collection letter sequence contain?',
      options: ['Three', 'Four', 'Five', 'Unlimited'],
      answer: [2],
      explanation:
        'A collection letter sequence can contain up to five collection letter codes, for example Collection letter 1 to 4 and Collection. You don\'t have to use all five, and sequences with two or three steps are common.',
      source: U.letterSeq,
    },
    {
      id: 'a6b-031',
      kind: 'mcq',
      objectiveId: '2.2.5',
      tier: 3,
      prompt:
        'Halcyon\'s German customers receive three or four separate letters a month, one per group of overdue invoices. Lena wants each customer to receive a single letter covering all overdue invoices. What should she change?',
      options: [
        'Set Create collection letter per to Customer on the Collections tab of Accounts receivable parameters.',
        'Reduce the collection letter sequence to one collection letter code.',
        'Set Ignore payments and credit memos when calculating the collection letter code to Yes.',
        'Attach a different collection letter sequence to each customer group posting profile.',
      ],
      answer: [0],
      explanation:
        'With Create collection letter per = Customer, the letter level is tracked per customer and one letter lists all overdue transactions. Grace days are then tracked at customer level, which reduces the number of letters. Cutting the sequence removes escalation, the payments parameter only stops credits triggering letters, and extra posting profiles would not merge letters.',
      source: U.procLetters,
    },
    {
      id: 'a6b-032',
      kind: 'sequence',
      objectiveId: '2.2.5',
      tier: 2,
      prompt: 'Put the steps to configure and send collection letters in the correct order.',
      steps: [
        'Create a collection letter sequence with letter codes, fees, minimum overdue balance and grace days.',
        'Select the sequence in the Collection letter sequence field on the customer posting profile.',
        'Run Create collection letters with the collection letter date and customer filter.',
        'In Review and process collection letters, print the letters with status Created.',
        'Post the collection letters.',
      ],
      explanation:
        'A sequence does nothing until it is attached to a customer posting profile. Create collection letters generates the letters, which are then printed and posted from Review and process collection letters. Once posted, a letter can\'t be changed.',
      source: U.procLetters,
    },
    {
      id: 'a6b-033',
      kind: 'sequence',
      objectiveId: '2.2.5',
      tier: 3,
      prompt:
        'A sequence has Letter 1 (Days 1), Letter 2 (Days 6) and Collection (Days 7). An invoice is due on 15 January and each letter is printed as soon as it can be. Put the letters with their creation dates in order.',
      steps: [
        'Invoice due date: 15 January.',
        'Collection letter 1 created on 16 January (1 day after the due date).',
        'Collection letter 2 created on 22 January (6 days after letter 1).',
        'Final Collection letter created on 29 January (7 days after letter 2).',
      ],
      explanation:
        'The first letter\'s grace days count from the invoice due date. Each later letter counts from the previous letter being posted or printed, depending on Update collection letter code. So the days stack (1, 6, 7) rather than all counting from the due date.',
      source: U.cpaFaq,
    },
    {
      id: 'a6b-034',
      kind: 'match',
      objectiveId: '2.2.5',
      tier: 2,
      prompt: 'Match each collection letter sequence line field to its purpose.',
      pairs: [
        { left: 'Days', right: 'Grace days before this letter can be created' },
        { left: 'Minimum overdue balance', right: 'Overdue amount needed before the letter is sent' },
        { left: 'Fee in currency', right: 'Fee charged when the letter is posted' },
        { left: 'Main account', right: 'Revenue account for the fee' },
        { left: 'Block', right: 'Stops further deliveries and invoicing for the customer' },
      ],
      explanation:
        'These fields sit on each line of the sequence. Block puts the customer on hold; you lift it with Invoicing and delivery on hold = No on the customer. Item sales tax group can also be set if sales tax applies to the fee.',
      source: U.letterSeq,
    },
    {
      id: 'a6b-035',
      kind: 'form',
      objectiveId: '2.2.5',
      tier: 2,
      prompt:
        'On the final step of Halcyon\'s sequence, Sam wants the customer to be stopped from receiving deliveries or invoices. Which field do you select?',
      form: {
        navPath: 'Credit and collections > Setup > Set up collection letter sequence',
        title: 'Collection letters',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'collection_letter_course_collection_letter_course', label: 'Collection letter sequence', type: 'text' },
              { id: 'collection_letter_course_name', label: 'Description', type: 'text' },
              { id: 'collection_letter_course_paym_term_id', label: 'Terms of payment', type: 'text' },
            ],
          },
          {
            name: 'Overview',
            fields: [
              { id: 'cust_collection_letter_line_collection_letter_code', label: 'Collection letter code', type: 'lookup', value: 'Collection letter 3' },
              { id: 'cust_collection_letter_line_fee_account', label: 'Main account', type: 'lookup' },
              { id: 'cust_collection_letter_line_fee', label: 'Fee in currency', type: 'number' },
              { id: 'cust_colletion_letter_line_tax_item_group', label: 'Item sales tax group', type: 'text' },
              { id: 'cust_collection_letter_line_min_amount', label: 'Minimum overdue balance', type: 'number' },
              { id: 'cust_collection_letter_line_num_of_days', label: 'Days', type: 'number' },
              { id: 'cust_collection_letter_line_block', label: 'Block', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['cust_collection_letter_line_block'],
      explanation:
        'The Block checkbox on a sequence line stops the customer from receiving more deliveries and invoices when that letter is posted. Fee and Main account only charge a fee, Days sets grace days, and Terms of payment only applies to the fee invoice.',
      source: U.letterSeq,
    },
    {
      id: 'a6b-036',
      kind: 'form',
      objectiveId: '2.2.5',
      tier: 3,
      prompt:
        'Halcyon US has a new collection letter sequence, but no letters are created for its customers. The sequence is complete. Where is the missing link?',
      form: {
        navPath: 'Credit and collections > Setup > Customer posting profiles',
        title: 'Customer posting profiles',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_posting_profile', label: 'Posting profile', type: 'text' },
              { id: 'description_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'cust_ledger_accounts_account_code', label: 'Account code', type: 'lookup' },
              { id: 'cust_ledger_accounts_sum_account', label: 'Summary account', type: 'lookup' },
              { id: 'cust_ledger_accounts_collection_letter_course', label: 'Collection letter sequence', type: 'text' },
              { id: 'cust_ledger_accounts_interest_code', label: 'Interest code', type: 'lookup' },
            ],
          },
          {
            name: 'Table restrictions',
            fields: [
              { id: 'table_restrictions_interest', label: 'Interest', type: 'toggle' },
              { id: 'table_restrictions_collection_letter', label: 'Collection letter', type: 'toggle', value: 'Yes' },
            ],
          },
        ],
      },
      answer: ['cust_ledger_accounts_collection_letter_course'],
      explanation:
        'A sequence must be selected in Collection letter sequence on the customer posting profile. If it\'s blank, no letters are generated for transactions with that profile. The Table restrictions setting is already Yes, the interest code drives interest notes, and the summary account is the AR control account.',
      source: U.procLetters,
    },

    // ======================================== 2.2.6 Configure aging definitions and process aged balances
    {
      id: 'a6b-037',
      kind: 'mcq',
      objectiveId: '2.2.6',
      tier: 1,
      prompt:
        'What is the maximum number of aging periods that can be used on external statements, aging snapshots and the collections list page?',
      options: ['Four', 'Six', 'Eight', 'Twelve'],
      answer: [1],
      explanation:
        'No more than six aging periods can be used on statements, aging snapshots and the collections list pages. A definition with more periods isn\'t available there, and if the default definition is edited to have more than six periods, the default isn\'t respected.',
      source: U.reviewColl,
    },
    {
      id: 'a6b-038',
      kind: 'mcq',
      objectiveId: '2.2.6',
      tier: 3,
      prompt:
        'Halcyon has a customer pool UK-DISTRIB with no aging period definition, a default definition HAL-30 on Accounts receivable parameters, and HAL-WEEK as the first definition on the Aging period definitions page. Which definition does the Aged balances page use for UK-DISTRIB?',
      options: ['HAL-30', 'HAL-WEEK', 'None, because the pool has no definition', 'The definition with the most periods'],
      answer: [0],
      explanation:
        'The order is: the pool\'s definition first, then the default on Accounts receivable parameters, then the first definition on the Aging period definitions page. The pool has none, so the parameter default HAL-30 is used. HAL-WEEK would only be used if no default was set.',
      source: U.setupColl,
    },
    {
      id: 'a6b-039',
      kind: 'mcq',
      objectiveId: '2.2.6',
      tier: 2,
      prompt: 'Which statements about aging snapshots are true? (Choose two.)',
      options: [
        'You can have one aging snapshot for each aging period definition.',
        'The collections list pages only show customers that an aging snapshot exists for.',
        'A customer pool used for the snapshot can be of any pool type.',
        'Aging as of = Selected date is recommended for recurring batch runs.',
        'The snapshot is recalculated automatically every time an invoice is posted.',
      ],
      answer: [0, 1],
      explanation:
        'There is one snapshot per aging period definition, and customers without a snapshot don\'t appear on the collections list pages. The pool must be of the Aging snapshot type. Today\'s date is the option for recurring batches, and snapshots are periodic, not real-time.',
      source: U.agingSnap,
    },
    {
      id: 'a6b-040',
      kind: 'sequence',
      objectiveId: '2.2.6',
      tier: 2,
      prompt: 'Put the steps to set up aging and view aged balances in the correct order.',
      steps: [
        'Go to Credit and collections > Setup > Aging period definitions and select New.',
        'Enter the Aging period definition ID and Description.',
        'Add periods with Period, Unit, Interval and Aging indicator values.',
        'Run Credit and collections > Periodic tasks > Age customer balances for that definition.',
        'Open Credit and collections > Collections > Aged balances to review the results.',
      ],
      explanation:
        'The definition and its periods must exist before a snapshot can use them. The Age customer balances process creates the snapshot, and only then does the Aged balances list page show data.',
      source: U.agingInfo,
    },
    {
      id: 'a6b-041',
      kind: 'sequence',
      objectiveId: '2.2.6',
      tier: 3,
      prompt:
        'Halcyon runs aging with Criteria = Due date and Aging as of 30 June. Put these invoices in order from the newest aging bucket to the oldest.',
      steps: [
        'INV-1102, due 15 July (not yet due)',
        'INV-1001, due 20 June (10 days overdue)',
        'INV-0950, due 1 May (60 days overdue)',
        'INV-0920, due 10 April (81 days overdue)',
        'INV-0901, due 15 March (107 days overdue)',
      ],
      explanation:
        'With Criteria = Due date, each transaction is aged by how far its due date is from the Aging as of date. Invoices not yet due fall in the current or future period, and the most overdue fall in the oldest bucket. Aging by transaction date would give different results.',
      source: U.agingSnap,
    },
    {
      id: 'a6b-042',
      kind: 'match',
      objectiveId: '2.2.6',
      tier: 1,
      prompt: 'Match each Age customer balances field to its meaning.',
      pairs: [
        { left: 'Aging period definition', right: 'The buckets that transactions are aged into' },
        { left: 'Pool ID', right: 'Optional set of customers to process' },
        { left: 'Criteria', right: 'Transaction date, due date or document date' },
        { left: 'Aging as of', right: 'Today\'s date or a selected date used as the current date' },
        { left: 'Update collection status', right: 'Changes overdue promises to Promise to pay broken' },
      ],
      explanation:
        'These are the main fields on the Age customer balances dialog. Leaving Pool ID blank ages all customers. Other options, such as Include customers with zero balance and Bypass credit limit calculations during aging, trade completeness for speed.',
      source: U.agingSnap,
    },
    {
      id: 'a6b-043',
      kind: 'form',
      objectiveId: '2.2.6',
      tier: 2,
      prompt:
        'The nightly aging batch is slow. The credit team doesn\'t need packing slip and open order subtotals recalculated during aging. Which option speeds it up?',
      form: {
        navPath: 'Credit and collections > Periodic tasks > Age customer balances',
        title: 'Create a customer aging snapshot',
        actions: [],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'aging_period_def', label: 'Aging period definition', type: 'text', group: 'Aging snapshot' },
              { id: 'customer_pool', label: 'Pool ID', type: 'text', group: 'Aging snapshot' },
              { id: 'aged_by', label: 'Criteria', type: 'lookup', group: 'Aging snapshot' },
              { id: 'aging_date_type', label: 'Aging as of', type: 'lookup', group: 'Aging snapshot' },
              { id: 'aging_date', label: 'Aging as of', type: 'date', group: 'Aging snapshot' },
              { id: 'dispute_automation', label: 'Update collections status', type: 'toggle', group: 'Aging snapshot' },
              { id: 'age_customers_with_no_open_transactions', label: 'Include customers with zero balance', type: 'toggle', group: 'Aging snapshot' },
              { id: 'bypass_credit_limit_calc_during_aging', label: 'Bypass credit limit calculations during aging', type: 'toggle', group: 'Aging snapshot' },
            ],
          },
        ],
      },
      answer: ['bypass_credit_limit_calc_during_aging'],
      explanation:
        'Bypass credit limit calculations during aging = Yes skips recalculating the packing slip subtotal, open order subtotal and credit available, which speeds up aging. Include customers with zero balance = No already skips customers with no balance. Changing Criteria or the pool would change what is aged, not the credit calculations.',
      source: U.agingSnap,
    },

    // ======================================== 2.2.7 Process and manage credit holds
    {
      id: 'a6b-044',
      kind: 'mcq',
      objectiveId: '2.2.7',
      tier: 1,
      prompt: 'Where do you review and release sales orders that credit management has put on hold?',
      options: [
        'Credit and collections > Credit management hold list > All credit holds',
        'Sales and marketing > Sales orders > Sales orders on hold',
        'Credit and collections > Collections > Aged balances',
        'Accounts receivable > Customers > Customers on hold',
      ],
      answer: [0],
      explanation:
        'Credit holds go to the Credit management hold list, for example All credit holds or Open credit holds. Orders from all legal entities appear in the same list. Aged balances is for collections work, not order holds.',
      source: U.cmHolds,
    },
    {
      id: 'a6b-045',
      kind: 'mcq',
      objectiveId: '2.2.7',
      tier: 3,
      prompt:
        'Halcyon has a blocking rule at All level: Days overdue > 61 days. Sam wants to exempt customer HAL-C0042 if its total overdue amount is under GBP 1,000. He adds an exclusion at Table level with Value type = Amount, but orders are still held. What is missing?',
      options: [
        'Select Release sales order on the exclusion rule, because an Amount exclusion doesn\'t override a Days blocking rule.',
        'Move the exclusion to All level so it is at the same level as the blocking rule.',
        'Add a risk group to the exclusion rule.',
        'Set Skip credit management blocking rules after order hold is released to Yes.',
      ],
      answer: [0],
      explanation:
        'An exclusion overrides a blocking rule only when the value types match. With Amount against Days, you must select Release sales order, which releases the order without checking other rules. Exclusions at the same level as the blocking rule don\'t override it, so moving it to All wouldn\'t work. A risk group or the release-skip parameter doesn\'t solve the mismatch.',
      source: U.cmHolds,
    },
    {
      id: 'a6b-046',
      kind: 'mcq',
      objectiveId: '2.2.7',
      tier: 2,
      prompt:
        'Which statements about forced credit holds are true? (Choose two.)',
      options: [
        'A forced hold can be placed on a single order or on many orders using Periodic tasks > Force credit hold.',
        'Orders with a forced hold reason aren\'t released automatically; they show Ready to release and must be released with Release.',
        'Forced holds are released through the credit management approval workflow.',
        'A forced hold is only possible when a blocking rule has already failed.',
        'Forced holds are removed when the customer pays an overdue invoice.',
      ],
      answer: [0, 1],
      explanation:
        'You can force holds from a sales order or in bulk, for example for all of one customer\'s orders. Forced holds can\'t be auto-released or processed by workflow; they show Ready to release and need a manual release. A forced hold is used precisely when no blocking rule applies, and it doesn\'t clear when a payment arrives.',
      source: U.cmHolds,
    },
    {
      id: 'a6b-047',
      kind: 'sequence',
      objectiveId: '2.2.7',
      tier: 2,
      prompt: 'Put the steps to release an order from the credit management hold list in the correct order.',
      steps: [
        'Open the Credit management hold list and select the held order.',
        'Review the blocking reasons for the order.',
        'Select a Release reason.',
        'Enter the Review date.',
        'Select Release > With posting to complete the posting step that was blocked.',
      ],
      explanation:
        'You check why the order is held, record a release reason and review date, then release it. With posting completes the blocked posting, for example the confirmation. Without posting only removes the hold, leaving the user to post manually.',
      source: U.cmHolds,
    },
    {
      id: 'a6b-048',
      kind: 'match',
      objectiveId: '2.2.7',
      tier: 2,
      prompt: 'Match each blocking rule type to the situation that triggers a hold.',
      pairs: [
        { left: 'Days overdue', right: 'An invoice is past due by more than the allowed days' },
        { left: 'Credit limit used', right: 'The order pushes credit use above a percentage of the limit' },
        { left: 'Credit limit expired', right: 'The customer\'s credit limit has passed its expiration date' },
        { left: 'Sales order', right: 'The order value exceeds a set amount' },
        { left: 'Account status', right: 'The customer has a specific credit account status' },
      ],
      explanation:
        'These are tabs on the Blocking rules page. Overdue amount and Terms of payment are the other rule types. Credit limit used only runs when Check credit limit on sales order is Yes, and from 10.0.35 at least one blocking rule is required for a credit check to hold orders.',
      source: U.cmHolds,
    },
    {
      id: 'a6b-049',
      kind: 'bucket',
      objectiveId: '2.2.7',
      tier: 3,
      prompt: 'Sort each statement about the order in which blocking and exclusion rules are applied into true or false.',
      buckets: ['True', 'False'],
      cards: [
        { text: 'Rules are run in the order Table, then Group, then All.', bucket: 'True' },
        { text: 'Exclusion rules only affect the rule on which they are defined.', bucket: 'True' },
        { text: 'An exclusion with Release sales order stops any other rule from being checked.', bucket: 'True' },
        { text: 'An exclusion at Group level overrides a blocking rule at Group level.', bucket: 'False' },
        { text: 'Exclusion rules run before blocking rules.', bucket: 'False' },
        { text: 'Credit management blocking rules also hold free text invoices.', bucket: 'False' },
      ],
      explanation:
        'Rules run Table, Group, All, and exclusions run after blocking rules but only affect their own rule. Release sales order releases the order without checking the other rules. Exclusions at the same level don\'t override, and blocking rules apply only to sales orders, not free text invoices.',
      source: U.cmHolds,
    },
    {
      id: 'a6b-050',
      kind: 'form',
      objectiveId: '2.2.7',
      tier: 2,
      prompt:
        'A customer paid all overdue invoices this morning. Instead of reviewing 40 held orders one by one, Sam wants the system to re-check them and clear the ones whose reasons no longer apply. Which action does he use?',
      form: {
        navPath: 'Credit and collections > Credit management hold list > All credit holds',
        title: 'Credit management hold list',
        actions: ['Blocking reasons', 'Release', 'Reject', 'Evaluate for release', 'Process blocking rules', 'Process blocking rules for selected lines'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'review_review_date', label: 'Review date', type: 'date', group: 'Review' },
              { id: 'cred_man_table_sales_id', label: 'Sales order', type: 'text', group: 'Sales order' },
              { id: 'sales_table_cust_account', label: 'Customer account', type: 'text', group: 'Sales order' },
              { id: 'status_cred_man_reason', label: 'Credit management reason', type: 'lookup', group: 'Status' },
              { id: 'status_release_reason_id', label: 'Release reason', type: 'text', group: 'Status' },
              { id: 'status_status', label: 'Approval status', type: 'lookup', group: 'Status' },
            ],
          },
        ],
      },
      answer: ['action:Evaluate for release'],
      explanation:
        'Evaluate for release re-runs the blocking rules (for all lines or selected lines) and marks orders as Ready to release when every reason has cleared. Release acts on selected orders without re-checking, Reject removes them from the hold list, and Blocking reasons only shows why an order is held.',
      source: U.cmHolds,
    },

    // ======================================== 2.2.8 Configure and use customer write-offs
    {
      id: 'a6b-051',
      kind: 'mcq',
      objectiveId: '2.2.8',
      tier: 1,
      prompt: 'Where is the ledger account for customer write-offs set up?',
      options: [
        'On the customer posting profile',
        'On the Write-off FastTab of Accounts receivable parameters',
        'On the customer write-off reason code',
        'On the collection letter sequence',
      ],
      answer: [0],
      explanation:
        'The write-off account used for the ledger entry is stored on the customer posting profile. The Write-off FastTab on Accounts receivable parameters holds the journal name, default reason code and Separate sales tax. Reason codes explain why, and collection letter sequences only hold fee accounts.',
      source: U.setupColl,
    },
    {
      id: 'a6b-052',
      kind: 'mcq',
      objectiveId: '2.2.8',
      tier: 3,
      prompt:
        'Redfield Tools has gone into liquidation, and a Halcyon collector needs to write off its open invoices. From which pages can the collector start the write-off? (Choose two.)',
      options: [
        'The Collections page or the Aged balances list page',
        'The Open customer invoices page or All customers > Collect',
        'The Customer account statement dialog',
        'The Credit management hold list',
        'The Create interest notes dialog',
      ],
      answer: [0, 1],
      explanation:
        'Write off is available on the Collections page and its list pages (such as Aged balances), Open customer invoices, All customers, and the Collections coordinator workspace. Statements, the hold list and interest notes don\'t offer write-off.',
      source: U.trCollections,
    },
    {
      id: 'a6b-053',
      kind: 'sequence',
      objectiveId: '2.2.8',
      tier: 2,
      prompt: 'Put the steps to set up and process a customer write-off in the correct order.',
      steps: [
        'Create a journal name with journal type Daily for write-offs.',
        'Set up customer write-off reason codes.',
        'On Accounts receivable parameters > Collections > Write-off, select the journal, the default reason code and Separate sales tax.',
        'Enter the write-off account on the customer posting profile.',
        'On the Collections page, select the transactions and choose Write off.',
        'Review and post the journal in General ledger > Journal entries > General journals.',
      ],
      explanation:
        'The journal name and reason codes must exist before they can be selected on the parameters, and the posting profile supplies the ledger account. Write off creates a general journal that you then review and post. Write-off journals can also be reviewed under Credit and collections > Inquiries and reports.',
      source: U.writeOff,
    },
    {
      id: 'a6b-054',
      kind: 'sequence',
      objectiveId: '2.2.8',
      tier: 3,
      prompt:
        'Redfield Tools owes USD 4,800 (USD 4,000 net plus USD 800 sales tax). With Separate sales tax = Yes, put the write-off journal line types in the order that Learn lists them.',
      steps: [
        'Customer write-off line: credits the customer USD 4,800.',
        'General ledger write-off line: debits the write-off account USD 4,000.',
        'Sales tax write-off line: USD 800 for the sales tax amount.',
      ],
      explanation:
        'A write-off journal can contain up to three line types: the customer write-off entry, the general ledger write-off entry, and the sales tax line, which is only created with Separate sales tax. Each type is split further by combinations of currency, dimensions and posting profile.',
      source: U.collConcepts,
    },
    {
      id: 'a6b-055',
      kind: 'match',
      objectiveId: '2.2.8',
      tier: 1,
      prompt: 'Match each write-off setting to where it is set.',
      pairs: [
        { left: 'Write-off account', right: 'Customer posting profile' },
        { left: 'Write-off journal', right: 'Accounts receivable parameters, Write-off FastTab' },
        { left: 'Separate sales tax', right: 'Accounts receivable parameters, Write-off FastTab' },
        { left: 'Customer write-off reason codes', right: 'Accounts receivable > Setup > Customer write-off reason codes' },
      ],
      explanation:
        'The ledger account comes from the posting profile, and the journal, default reason and sales tax option sit on the Write-off FastTab of the Collections tab. Reason codes are maintained in their own setup page and can be changed during each write-off.',
      source: U.trArCredit,
    },
    {
      id: 'a6b-056',
      kind: 'bucket',
      objectiveId: '2.2.8',
      tier: 2,
      prompt: 'Sort each statement about write-offs into true or false.',
      buckets: ['True', 'False'],
      cards: [
        { text: 'The write-off is created in a general journal.', bucket: 'True' },
        { text: 'Writing off marks all of the customer\'s transactions for settlement.', bucket: 'True' },
        { text: 'The write-off is created in the transaction currency.', bucket: 'True' },
        { text: 'The write-off posts immediately with no journal to review.', bucket: 'False' },
        { text: 'Write-off only adjusts interest notes and fees.', bucket: 'False' },
        { text: 'The write-off journal uses the Customer payment journal type.', bucket: 'False' },
      ],
      explanation:
        'Write-off creates a Daily-type general journal in the transaction currency and marks the customer\'s transactions for settlement. You review and post the journal. Waiving or reversing interest affects only interest notes, while a write-off covers the net amount of the marked transactions.',
      source: U.collConcepts,
    },
    {
      id: 'a6b-057',
      kind: 'form',
      objectiveId: '2.2.8',
      tier: 2,
      prompt:
        'Halcyon\'s tax adviser wants the sales tax on written-off invoices on its own journal line. Which field do you set?',
      form: {
        navPath: 'Credit and collections > Setup > Accounts receivable parameters',
        title: 'Accounts receivable parameters',
        actions: [],
        tabs: [
          {
            name: 'Write-off',
            fields: [
              { id: 'collections_write_off_collections_write_off_ledger_journal_name', label: 'Write-off journal', type: 'text' },
              { id: 'collections_write_off_collections_write_off_separate_sales_tax', label: 'Separate sales tax', type: 'toggle' },
            ],
          },
          {
            name: 'Collections defaults',
            fields: [
              { id: 'collection_agent_collections_stat_rep_interval', label: 'Aging period definition', type: 'text' },
              { id: 'collections_omteam', label: 'Team', type: 'lookup' },
            ],
          },
          {
            name: 'Email template',
            fields: [
              { id: 'collections_email_template_collections_statement_sys_email_id', label: 'Statement to contact', type: 'text' },
            ],
          },
        ],
      },
      answer: ['collections_write_off_collections_write_off_separate_sales_tax'],
      explanation:
        'Separate sales tax = Yes creates a separate journal line for sales tax amounts in write-off journals, which helps adjust the sales tax liability. The write-off journal is just the default journal name, and the Collections defaults and email templates don\'t affect write-off lines.',
      source: U.writeOff,
    },

    // ======================================== 2.2.9 Configure and process interest notes
    {
      id: 'a6b-058',
      kind: 'mcq',
      objectiveId: '2.2.9',
      tier: 1,
      prompt: 'What happens if you leave the From date blank when you run Create interest notes?',
      options: [
        'All unposted interest notes are cancelled and interest is recalculated from the transaction date.',
        'Interest is calculated only from today.',
        'The process stops with an error.',
        'Only transactions already on interest notes are included.',
      ],
      answer: [0],
      explanation:
        'With no From date, all unposted interest notes are cancelled and interest is recalculated from the transaction date. The From date normally sets where the interest calculation starts. It doesn\'t fail, and it doesn\'t default to today.',
      source: U.procInterest,
    },
    {
      id: 'a6b-059',
      kind: 'mcq',
      objectiveId: '2.2.9',
      tier: 3,
      prompt:
        'A customer complains that last month\'s interest note was calculated at the wrong rate. The controller wants the charge cancelled and then recalculated correctly, not forgiven. Which action is correct?',
      options: [
        'Reverse the interest note from All customers > Collect > Interest note, then run Create interest notes again.',
        'Waive the interest note, then reinstate it.',
        'Write off the customer\'s balance from the Collections page.',
        'Reverse only the fee on the interest note.',
      ],
      answer: [0],
      explanation:
        'Reversing removes the charges, and they become due again when interest is recalculated, which suits a wrong rate. Waiving forgives the charge, and reinstating just brings back the same charge. A write-off settles the whole balance. A fee on its own can\'t be reversed, only a whole interest note including the fee.',
      source: U.trWaive,
    },
    {
      id: 'a6b-060',
      kind: 'sequence',
      objectiveId: '2.2.9',
      tier: 2,
      prompt: 'Put the steps to charge interest on overdue invoices in the correct order.',
      steps: [
        'Create an interest code at Credit and collections > Interest > Set up interest codes.',
        'Select the interest code on the Setup FastTab of the customer posting profile.',
        'Run Create interest notes with the transaction types, From date and To date.',
        'Print the interest notes from Review and process interest notes.',
        'Post the interest notes with a posting date.',
      ],
      explanation:
        'The interest code holds the rates. It applies once attached to a posting profile, and the Table restrictions setting must allow interest. Create interest notes calculates the interest, and the notes are then printed and posted from Review and process interest notes.',
      source: U.procInterest,
    },
    {
      id: 'a6b-061',
      kind: 'match',
      objectiveId: '2.2.9',
      tier: 2,
      prompt: 'Match each interest adjustment to its result.',
      pairs: [
        { left: 'Waive', right: 'The charge is forgiven; a credit note settles it' },
        { left: 'Reinstate', right: 'A previously waived charge becomes due again via a debit invoice' },
        { left: 'Reverse', right: 'The charge is removed but becomes due again if interest is recalculated' },
        { left: 'History', right: 'Shows who adjusted which interest note, when and by how much' },
      ],
      explanation:
        'All four are on the Collect tab of the customer page via Interest note, Transaction interest, Fee and History. Waiving and reversing both create a credit note. Reinstating only applies to items that were waived, and you can\'t reverse a fee on its own.',
      source: U.trWaive,
    },
    {
      id: 'a6b-062',
      kind: 'bucket',
      objectiveId: '2.2.9',
      tier: 3,
      prompt: 'Sort each interest code setting into the interest code example it belongs to: 1.5% per month for months 0-3, 2% from month 4, 2.5% from month 7; or 10.00 per 15 days, rising to 15.00 from day 61 and 20.00 from day 91.',
      buckets: ['1M%ByMth (percentage by months)', '15DAmtXDay (amount by days)'],
      cards: [
        { text: 'Calculate interest every 1 Month', bucket: '1M%ByMth (percentage by months)' },
        { text: 'Interest by range = Months', bucket: '1M%ByMth (percentage by months)' },
        { text: 'Calculate interest based on = Percentage', bucket: '1M%ByMth (percentage by months)' },
        { text: 'Calculate interest every 15 Day', bucket: '15DAmtXDay (amount by days)' },
        { text: 'Interest by range = Days', bucket: '15DAmtXDay (amount by days)' },
        { text: 'Calculate interest based on = Amount', bucket: '15DAmtXDay (amount by days)' },
      ],
      explanation:
        'A percentage per month stepping by months uses 1/Month, range Months and Percentage. A fixed amount per 15 days stepping by day count uses 15/Day, range Days and Amount. Range rows are entered with the Ranges button using From value and Interest value.',
      source: U.interestRates,
    },
    {
      id: 'a6b-063',
      kind: 'form',
      objectiveId: '2.2.9',
      tier: 2,
      prompt:
        'Halcyon\'s German entity must charge interest for every day an invoice is late, prorated using the actual number of days in each month. Calculate interest every is already 1. Which field do you set to Calendar day?',
      form: {
        navPath: 'Credit and collections > Interest > Set up interest codes',
        title: 'Interest',
        actions: ['New', 'New version', 'Delete', 'Language text on interest', 'Activate'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'cust_interest_interest_code', label: 'Interest code', type: 'text', value: 'DE-DAILY' },
              { id: 'cust_interest_txt', label: 'Description', type: 'text' },
              { id: 'cust_interest_cust_interest_type', label: 'Interest type', type: 'lookup' },
              { id: 'cust_interest_version_grace_days', label: 'Grace period', type: 'number' },
            ],
          },
          {
            name: 'Earnings',
            fields: [
              { id: 'cust_interest_invoice_per', label: 'Calculate interest every', type: 'number', value: '1' },
              { id: 'cust_interest_invoice_calculate', label: 'Day/Mth', type: 'lookup' },
              { id: 'cust_interest_account_debit', label: 'Ledger posting account', type: 'lookup' },
              { id: 'cust_interest_debit_interest_byrange', label: 'Interest by range', type: 'lookup' },
              { id: 'cust_interest_debit_percentage_amount', label: 'Calculate interest based on', type: 'lookup' },
              { id: 'cust_interest_debit_interest_percent', label: 'Monthly interest %', type: 'number' },
            ],
          },
        ],
      },
      answer: ['cust_interest_invoice_calculate'],
      explanation:
        'The Day/Mth unit next to Calculate interest every decides the period: Calendar day calculates interest daily, prorating at 1 divided by the number of days in the month, while Day always uses 1/30. Monthly interest % sets the rate, not the period, and Interest by range is for stepped rates.',
      source: U.trInterest,
    },
    {
      id: 'a6b-064',
      kind: 'form',
      objectiveId: '2.2.9',
      tier: 3,
      prompt:
        'Halcyon wants each interest note to use the posting profile from the transaction the interest was calculated on, rather than the customer\'s default profile. Which field do you set when you create interest notes?',
      form: {
        navPath: 'Credit and collections > Interest > Create interest notes',
        title: 'Create interest notes',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'dialog_interest_on_invoices', label: 'Invoice', type: 'toggle' },
              { id: 'dialog_interest_on_payments', label: 'Payment', type: 'toggle' },
              { id: 'dialog_interest_on_interest', label: 'Interest', type: 'toggle' },
              { id: 'dialog_from_date', label: 'From date', type: 'date' },
              { id: 'dialog_to_date', label: 'To date', type: 'date' },
              { id: 'dialog_posting_spec', label: 'Use posting profile from', type: 'lookup' },
              { id: 'dialog_posting_profile', label: 'Posting profile', type: 'text' },
            ],
          },
        ],
      },
      answer: ['dialog_posting_spec'],
      explanation:
        'Use posting profile from = Transaction uses each transaction\'s own posting profile, falling back to the profile on Accounts receivable parameters if a transaction has none. Account uses the customer\'s profile, and Select uses the profile in the Posting profile field. The Interest toggle would calculate interest on interest.',
      source: U.procInterest,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Blocking rule', definition: 'A credit management rule (such as days overdue, credit limit used or sales order amount) that puts a sales order on credit hold when it is met.', objectiveId: '2.2.7', url: U.cmHolds },
    { term: 'Exclusion rule', definition: 'A rule that stops a blocking rule from holding an order. It overrides only when it is at a more specific level and has the same value type, unless Release sales order is selected.', objectiveId: '2.2.7', url: U.cmHolds },
    { term: 'Credit management hold list', definition: 'A central list of sales orders on credit hold across legal entities, where orders are released, rejected or evaluated for release.', objectiveId: '2.2.7', url: U.cmHolds },
    { term: 'Forced credit hold', definition: 'A hold placed manually on one or many orders when no blocking rule applies. It can\'t be released automatically or through workflow.', objectiveId: '2.2.7', url: U.cmHolds },
    { term: 'Credit management checkpoint', definition: 'A posting step (such as confirmation or invoice) at which blocking rules are checked. Optional grace days delay re-checks after a release.', objectiveId: '2.2.1', url: U.cmParams },
    { term: 'Credit management group', definition: 'A group of customers with the same credit management properties, used to target blocking and exclusion rules. Its ID is up to 10 characters.', objectiveId: '2.2.1', url: U.cmSetup },
    { term: 'Account status', definition: 'A code for a customer\'s credit standing. Its Invoicing and Delivery on Hold settings decide what processing is stopped, and blocking rules can use it.', objectiveId: '2.2.1', url: U.cmSetup },
    { term: 'Credit limit adjustment', definition: 'A journal that changes customer credit limits, permanently or temporarily, with history and optional approval workflow.', objectiveId: '2.2.1', url: U.trCreditMgmt },
    { term: 'Risk group', definition: 'A classification assigned from a customer\'s total risk score. It is used by blocking rules and automatic credit limits.', objectiveId: '2.2.1', url: U.cmSetup },
    { term: 'Customer pool', definition: 'A saved customer query used to filter collections pages, assign work to collections agents, drive collections automation and limit aging snapshots.', objectiveId: '2.2.2', url: U.collConcepts },
    { term: 'Collections agent', definition: 'A worker, linked to a user, who collects payments. Agents can be assigned customer pools and are added to the collections team.', objectiveId: '2.2.2', url: U.setupColl },
    { term: 'Collections process automation', definition: 'A strategy of activities, emails and collection letters that runs automatically, based on each customer\'s oldest open invoice.', objectiveId: '2.2.2', url: U.cpa },
    { term: 'Pre-dunning', definition: 'A single step in a collections process hierarchy, an activity or email, that runs for every invoice, typically as a reminder before the due date.', objectiveId: '2.2.2', url: U.cpa },
    { term: 'Collections status', definition: 'A transaction flag on the Collections page: Not disputed, Disputed, Promised to pay or Resolved. Aging can also set Promise to pay broken.', objectiveId: '2.2.3', url: U.reviewColl },
    { term: 'NSF payment', definition: 'A not sufficient funds (bounced) payment. Processing it from the Collections page cancels the payment and can add a bank fee charge.', objectiveId: '2.2.3', url: U.collConcepts },
    { term: 'Customer account statement', definition: 'A document showing a customer\'s transactions and balance for a period, optionally with credit limit and an aging (maturity) distribution.', objectiveId: '2.2.4', url: U.trStatement },
    { term: 'Collection letter sequence', definition: 'An escalating series of up to five collection letter codes with grace days, fees and minimum balances. It is attached to a customer posting profile.', objectiveId: '2.2.5', url: U.letterSeq },
    { term: 'Aging period definition', definition: 'A set of aging periods (columns) with units, intervals and indicators. Only six periods can be used on statements, snapshots and collections list pages.', objectiveId: '2.2.6', url: U.reviewColl },
    { term: 'Aging snapshot', definition: 'Aged customer balances calculated at a point in time for one aging period definition. Collections list pages need one.', objectiveId: '2.2.6', url: U.agingSnap },
    { term: 'Write-off', definition: 'Writing off an uncollectible customer balance through a Daily general journal. The customer is credited and the posting profile write-off account is debited.', objectiveId: '2.2.8', url: U.collConcepts },
    { term: 'Interest code', definition: 'A date-effective setup of earnings and payments interest rates, by percentage, amount or range. It is attached to customer posting profiles.', objectiveId: '2.2.9', url: U.interestRates },
    { term: 'Interest note', definition: 'A business document that tells a customer interest or fees were charged. It is created, printed and posted, and can be waived, reinstated or reversed.', objectiveId: '2.2.9', url: U.trWaive },
  ],
};

export default pack;
