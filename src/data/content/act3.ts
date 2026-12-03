// Act 3 - Treasury (MB-310 objectives 1.4.1-1.4.8: cash and bank management)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const CB = 'https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management';
const TR = 'https://learn.microsoft.com/en-us/training/modules';
const CBTR = `${TR}/configure-cash-bank-management-dyn365-finance`;

const U = {
  trTypesGroups: `${CBTR}/2-types-groups`,
  trParams: `${CBTR}/3-parameters`,
  trBanks: `${CBTR}/6-check-layout`,
  trLab: `${CBTR}/10-exercise-1`,
  trCfConfig: `${CBTR}/9-cash-flow-forecast`,
  trCfAuto: `${CBTR}/set-up-cash-flow-automation`,
  advSetup: `${CB}/configure-advanced-bank-reconciliation`,
  matchRules: `${CB}/set-up-bank-reconciliation-matching-rules`,
  advRec: `${CB}/reconcile-bank-statements-advanced-bank-reconciliation`,
  cashApp: `${CB}/apply-cash-adv-bank-rec`,
  vouchers: `${CB}/vouchers-adv-bank-rec`,
  reconcile: `${CB}/reconcile-bank-account`,
  cff: `${CB}/cash-flow-forecasting`,
  bankReval: `${CB}/bank-revaluation`,
  netting: `${CB}/net-customer-and-vendor-balances`,
  cashDisc: `${CB}/cash-discounts`,
  trApMop: `${TR}/configure-accounts-payable-dyn365-finance/9-method-payment`,
  trApEpf: `${TR}/configure-accounts-payable-dyn365-finance/describe-electronic-payment`,
  fileFormats: 'https://learn.microsoft.com/en-us/dynamics365/finance/localizations/europe/emea-select-file-formats-for-the-method-of-payments',
  trArSched: `${TR}/configure-accounts-receivable-dyn365-finance/2-payment-schedule`,
  trArTerms: `${TR}/configure-accounts-receivable-dyn365-finance/3-terms-payment-days`,
  trArCashDisc: `${TR}/configure-accounts-receivable-dyn365-finance/4-cash-discounts`,
  trArFees: `${TR}/configure-accounts-receivable-dyn365-finance/5-payment-fees`,
  payTerms: 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/tasks/establish-customer-payment-terms',
  vendTerms: 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/tasks/define-vendor-payment-terms',
  whatsNew40: 'https://learn.microsoft.com/en-us/dynamics365/finance/get-started/whats-new-changed-10-0-40',
};

const pack: ContentPack = {
  actId: 'a3',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a3m1
    {
      missionId: 'a3m1',
      story:
        "Mei Lin, Treasurer: \"Halcyon UK banks with Northbridge Bank, but every account in the system was keyed by hand, with different addresses and sort codes. Payment runs still produce paper because nobody set up an electronic payment format. And the sales and purchasing teams each invented their own payment terms, so our due dates and cash discounts are all over the place.\"",
      concepts: [
        {
          heading: 'Cash basics: the bank account in the ledger',
          body:
            "Cash at bank is an asset. Money received debits the bank account; money paid out credits it.\n\nIn Dynamics 365 Finance each company bank account is linked to a **main account** in the general ledger. Payments and deposits post to the bank account (the bank subledger) and, at the same time, to that main account. Bank accounts behave as balance control accounts, so you can check their balance while you enter journals.\n\nBecause one bank usually holds several of your accounts, D365 lets you store the shared details once, in a **bank group**.",
        },
        {
          heading: 'Bank groups and bank accounts',
          body:
            "- **Bank groups** (Cash and bank management > Setup > Bank groups): use when several accounts share the same address or routing number. When you pick the group on a new account, its details (routing number, currency) are copied in. **Update bank accounts** updates balances for every bank in the group.\n- **Bank accounts** (Cash and bank management > Bank accounts > Bank accounts): Bank account, Name, Bank groups, Bank account number, Main account, Currency, **Allow transactions in additional currencies**.\n- **Additional identification**: SWIFT code and IBAN.\n- **Bank account status**: Active for all transactions, Inactive for new transactions (pending payments still go through), Inactive for all transactions. Optional Active from and Active to dates.",
        },
        {
          heading: 'Methods of payment and payment formats',
          body:
            "A method of payment (Accounts payable > Payment setup > Methods of payment) tells D365 how to pay.\n\n- **Period**: Invoice (one payment per invoice), Date, Week or Total (one payment per vendor).\n- **Payment type**: Other, Check, Electronic payment (runs bank validations), Promissory note.\n- **Account type** and **Payment account**: usually the bank account that pays.\n- **File formats** FastTab: Export, Return and Remittance formats.\n\nTwo kinds of format exist. **Electronic reporting (ER)** formats, such as ISO20022 Credit transfer or BACS (UK), are imported from the Global repository; set **Generic electronic Export format** to Yes and choose the **Export format configuration**. **Built-in X++ formats**, such as NACHA, are added with the **Setup** button and need that option set to No.",
        },
        {
          heading: 'Checks and check layouts',
          body:
            "Some payments, such as customer refunds, are still made by check. Each bank account can have its own **Check layout**.\n\n- **Check number method = Fixed**: for preprinted check stock. Create the checks first with **Check numbers** on the bank account.\n- **Check number method = Free**: no preprinted checks; numbers are proposed automatically.\n- MICR options (Leading zeros, Length of check number, MICR-line with %1 for the check number) apply when you print checks on blank paper.\n\nUnused checks with status Created can be deleted; damaged unposted checks are voided by setting the payment status to Rejected.",
        },
        {
          heading: 'Shared payment setup for customers and vendors',
          body:
            "Four setups are **shared between Accounts receivable and Accounts payable** in a legal entity: **Terms of payment**, **Payment days**, **Payment schedules** and **Cash discounts**. Create them once in either module.\n\n- **Terms of payment** calculate the due date: Payment method (Net, Current month, COD and so on) plus Days or Months, optional Payment day and Payment schedule.\n- **Payment days** fix the day of the week or month that payments fall on. Enter 10, not 10th.\n- **Payment schedules** split an invoice into instalments. Allocation: Total, Fixed amount, Fixed quantity or Specified.\n- **Cash discounts** give a percentage off for early payment. Chain them with **Next discount code**; only one discount is ever granted.\n\n**Payment fees** are separate: they add charges (for example a remittance fee) and are linked to methods of payment.",
        },
      ],
      example: {
        heading: 'Worked example: Northbridge Bank and Net 30',
        body:
          "Mei creates bank group NB-UK (Northbridge Bank, routing number 40-11-22, currency GBP). New bank account HAL-GBP-OPER picks NB-UK, so the routing number fills in. Main account 110110 Cash at bank. HAL-EUR uses the same group but currency EUR, main account 110120.\n\nThe vendor method of payment BACS has Payment type = Electronic payment, Payment account = HAL-GBP-OPER, Generic electronic Export format = Yes and Export format configuration = BACS (UK).\n\nTerms of payment N30 (Net, 30 days) and cash discount 10D2% go to a customer. A GBP 12,000 invoice dated 1 March is due 31 March. If the customer pays by 11 March, the discount is GBP 240 and it pays GBP 11,760.",
      },
      learnLinks: [
        { title: 'Training: Configure banks and bank check layout', url: U.trBanks },
        { title: 'Training: Lab - Work with cash and bank management', url: U.trLab },
        { title: 'Training: Set up methods of payment for vendors', url: U.trApMop },
        { title: 'Training: Set up electronic payment formats', url: U.trApEpf },
        { title: 'File formats for methods of payment', url: U.fileFormats },
        { title: 'Training: Payment schedule', url: U.trArSched },
        { title: 'Training: Terms of payment and payment days', url: U.trArTerms },
        { title: 'Training: Payment fees', url: U.trArFees },
        { title: 'Cash discounts', url: U.cashDisc },
        { title: 'Establish customer payment terms', url: U.payTerms },
      ],
    },
    // ------------------------------------------------------------ a3m2
    {
      missionId: 'a3m2',
      story:
        "Mei Lin: \"Our bank balance in Finance never matches the bank statement, and nobody can tell me why. In the US, Dana Price ticks off cheques by hand once a month. In the UK we get an electronic statement every morning but we still rekey it. I want the UK statements imported and matched automatically, and fees posted without anyone typing a journal.\"",
      concepts: [
        {
          heading: 'Why reconcile the bank?',
          body:
            "A bank reconciliation proves that the cash balance in your books agrees with the bank statement. Differences usually come from:\n\n- **Timing**: a cheque you posted that the payee hasn't cashed yet, or a deposit in transit.\n- **Bank-initiated items**: fees, interest or returned payments that the bank recorded but you haven't.\n- **Errors**: an amount keyed wrongly, or a bank posting reversed.\n\nYou match each statement line to a transaction in your books, post the missing items, and correct errors. What's left are explainable timing differences.",
        },
        {
          heading: 'Manual reconciliation',
          body:
            "Path: Cash and bank management > Bank accounts > Bank accounts > **Reconcile > Account reconciliation**.\n\n1. Enter **Bank statement date**, **Bank statement** and the statement **Ending balance**.\n2. Select **Transactions** and mark **Cleared** for each line on the statement. Use **Mark check interval** or **Mark all as cleared** to speed up.\n3. Enter a **Correction amount** if the amount differs (not allowed if the fiscal period is closed).\n4. Add lines for fees and interest with a **Bank transaction type**.\n5. When **Unreconciled** reaches zero, select **Reconcile account**.\n\nUncleared lines stay for the next statement. Lines with status Pending cancellation can't be cleared.",
        },
        {
          heading: 'Advanced bank reconciliation: setup',
          body:
            "Advanced bank reconciliation (ABR) imports electronic statements (BAI2, MT940, CAMT.053 through ER) and matches them automatically.\n\n- **Bank transaction types** classify lines (fee, deposit, NSF); a type's main account receives corrections.\n- **Transaction code mapping**, per bank account, links the bank's codes to your types.\n- **Reconciliation matching rules** (Setup > Advanced bank reconciliation setup) define criteria and an action; select **Activate**. **Matching rule sets** run rules in order.\n- On the bank account set **Advanced bank reconciliation** = Yes, plus Statement format, Allowed penny difference, Reconcile after import and Default matching rule set.\n- Parameters: number sequences for Download ID, Statement ID, Reconcile ID and Bank reconciliation. Parameter validations (date difference, transaction type mapping) override matching rules.",
        },
        {
          heading: 'Matching rule actions (exam favourite)',
          body:
            "- **Match with bank document**: statement line to bank transaction.\n- **Mark new transactions**: flags unmatched lines as New (not available with the Modern bank reconciliation feature).\n- **Clear reversal statement lines**: clears a bank error and its reversal.\n\nWith the **Modern bank reconciliation** feature:\n- **Generate voucher**: posts fees or interest straight to the ledger.\n- **Generate customer payment** / **Generate vendor payment**: posts payment journals (default journals come from the bank account).\n- **Settle customer invoice**: posts a payment and settles the open invoice.\n- **Clear reversal company transaction**: clears reversed payments the bank never saw.\n\nBy default a rule matches the first document found, unless the parameter requiring manual matching for multiple matches is on.",
        },
        {
          heading: 'Advanced bank reconciliation: processing',
          body:
            "1. **Import** the statement (manually, by batch, or from SharePoint) and **Validate** it. Validation checks bank account, currency, opening balance = previous closing balance, no overlapping dates and that lines add up.\n2. On **Bank reconciliation**, select **New** (one open reconciliation per bank account; the cut-off date limits lines).\n3. Open the **Worksheet** and **Run matching rules**.\n4. Match the rest by hand: one-to-one, many-to-one or many-to-many. **Unmatch** fixes mistakes.\n5. **Mark as reconciled**. Corrections post to the bank transaction type's main account. Unmatched lines roll to the next worksheet. This can't be undone.\n\nWithout the Modern feature, lines marked **New** are posted later from the **Bank statement** page.",
        },
      ],
      example: {
        heading: 'Worked example: Monday statement for HAL-GBP-OPER',
        body:
          "The CAMT.053 file holds 14 lines. Reconcile after import = Yes, so the statement is validated and default rule set UK-DAILY runs:\n\n- Rule 1, Match with bank document: 11 lines match payments and receipts.\n- Rule 2, Generate voucher: a GBP 35 bank fee posts to 618300 Bank charges.\n- One receipt of GBP 4,999.98 is matched by hand to a GBP 5,000.00 customer payment. The Allowed penny difference is 0.05, so the GBP 0.02 shows as a Correction amount.\n- The last line, GBP 1,200 from a customer, has no company transaction. Mei uses Generate payment journal > Settle transactions to post and settle it.\n\nShe selects Mark as reconciled. The GBP 0.02 correction posts to the main account on the bank transaction type.",
      },
      learnLinks: [
        { title: 'Reconcile a bank account', url: U.reconcile },
        { title: 'Advanced bank reconciliation setup process', url: U.advSetup },
        { title: 'Set up bank reconciliation matching rules', url: U.matchRules },
        { title: 'Reconcile bank statements by using advanced bank reconciliation', url: U.advRec },
        { title: 'Cash application in advanced bank reconciliation', url: U.cashApp },
        { title: 'Generate a voucher in advanced bank reconciliation', url: U.vouchers },
        { title: 'Training: Understand bank transaction types and groups', url: U.trTypesGroups },
      ],
    },
    // ------------------------------------------------------------ a3m3
    {
      missionId: 'a3m3',
      story:
        "Mei Lin: \"The CFO asks every Monday how much cash we will have next week, and I'm guessing. Our euro account in the UK company hasn't been revalued since last year, so the balance sheet is wrong. And Brightwater Components is both a customer and a supplier: we pay them in full and then chase them for what they owe us. That has to stop.\"",
      concepts: [
        {
          heading: 'Cash flow forecasting basics',
          body:
            "A cash flow forecast predicts when cash will enter and leave your bank accounts. It starts from documents you already have (open sales and purchase orders, open invoices, budgets) and moves each one to the date the cash is expected, using payment terms and typical delays.\n\nSetup is on **Cash and bank management > Cash flow forecasting > Cash flow forecast setup**:\n- **General ledger**: the **liquidity accounts** to track (normally the bank main accounts). **Dependent accounts** create a forecast in a related account as a **Percent** of the primary account.\n- **Accounts receivable / Accounts payable**: time between shipping (or delivery) and invoice, Terms of payment, time between due date and payment date, **Liquidity account for payments**.",
        },
        {
          heading: 'More forecast sources, calculation and automation',
          body:
            "- **Budgeting**: budget models to include. **Inventory management**: supply and demand forecast models. **Project management and accounting**: needs the Cash flow Project forecast feature. **Dimensions**: up to two for filtering. **External source**: needs Finance insights.\n- Overrides: due-date-to-payment delay per customer or vendor group (**Sales time**, **Purchasing time**); liquidity account per posting profile.\n- **Calculate cash flow forecasts**: **Total** clears and recalculates; **New** handles new or changed documents only.\n- **Cash flow forecast automation** (from 10.0.13) uses process automation: Schedule type = Cash flow forecast automation, one schedule per company, Schedule time must not be 12:00:00 AM.\n- Then refresh **LedgerCovLiquidityMeasurementV2** in Entity store for the Cash overview workspaces.",
        },
        {
          heading: 'Revaluing foreign currency bank accounts',
          body:
            "A EUR bank account in a GBP company holds euros, but the ledger reports it in pounds. When the exchange rate moves, the GBP value of the same euros changes. That difference is an **unrealized gain or loss**: you haven't converted the money yet.\n\nIn D365 the bank currency is the base and isn't revalued. The **accounting currency** (and **reporting currency**) balance is restated at the rate on the **Exchange rate date**. No entry is made if the bank currency equals that currency.\n\nPrepare: exchange rate type and unrealized gain/loss accounts on the **Ledger** page, optional **Currency revaluation accounts**, and a number sequence on Cash and bank management parameters. From 10.0.39, **Exchange rate type source** can be Ledger, Specific or Bank.",
        },
        {
          heading: 'Running bank revaluation',
          body:
            "**Foreign currency revaluation** in Cash and bank management is global: one page can revalue banks in every legal entity you can access.\n\n- **Revaluation date**: cut-off for the balance. **Exchange rate date**: which rate to use (for example balance at 31 January, rate of 1 February).\n- **Preview before posting**: review, export to Excel and post from the preview. Not available with batch processing.\n- One history record per legal entity and posting layer, with a link to the voucher. **Reverse transaction** creates a new history record.\n- Legacy logic splits the adjustment across dimensions in proportion to balances. The **Enhancements to bank foreign currency revaluation** feature calculates per ledger account instead; it needs the one-time, irreversible **Reset foreign currency revaluation, define dimension level** job.",
        },
        {
          heading: 'Customer and vendor netting',
          body:
            "Netting offsets what a party owes you against what you owe them, so only the difference is paid. Generally available from 10.0.40 (Feature management).\n\n1. Create a journal name of type **Customer and vendor netting** and a bridging main account.\n2. **Netting agreement** (Cash and bank management > Netting): journal name, main account, dimensions, and customer/vendor pairs on **Parties**. **Activate** it.\n3. Manual: **Customer and vendor balances netting** > **Create netting**, select invoices, **Post**. The netting amount is the smaller of the two balances.\n4. Automatic: a **Netting rule** (sequence, agreement scope, credit notes, criteria) run once or by **Process automation**.\n\nNet before you create payment journals; invoices already in a payment journal are excluded. **Reverse netting** and **Print netting advice** are on **Netting history**.",
        },
      ],
      example: {
        heading: 'Worked example: revaluation and netting at Halcyon UK',
        body:
          "Revaluation: HAL-EUR holds EUR 200,000, carried at GBP 170,000. On 31 January the rate is 1 EUR = 0.86 GBP, so the balance should be GBP 172,000. Mei runs Foreign currency revaluation with Revaluation date and Exchange rate date of 31 January and Preview before posting = Yes. The voucher debits the bank GBP 2,000 and credits Unrealized gain GBP 2,000.\n\nNetting: Brightwater Components owes Halcyon GBP 18,000 (customer BWC-C) and Halcyon owes it GBP 25,000 (vendor BWC-V). With an active netting agreement, Create netting nets GBP 18,000. Both customer invoices are settled, the vendor balance drops to GBP 7,000, and only GBP 7,000 goes into the next payment run.",
      },
      learnLinks: [
        { title: 'Cash flow forecasting', url: U.cff },
        { title: 'Training: Configure cash flow forecasting', url: U.trCfConfig },
        { title: 'Training: Set up cash flow automation', url: U.trCfAuto },
        { title: 'Bank foreign currency revaluation', url: U.bankReval },
        { title: 'Net customer and vendor balances', url: U.netting },
        { title: "What's new in Finance 10.0.40", url: U.whatsNew40 },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 1.4.1 Bank groups and bank accounts
    {
      id: 'a3-001',
      kind: 'mcq',
      objectiveId: '1.4.1',
      tier: 1,
      prompt: 'Halcyon UK holds five accounts at Northbridge Bank. Why should Mei create a bank group for Northbridge first?',
      options: [
        'Accounts that share the same address or routing number get those details copied in automatically when the group is selected.',
        'A bank group is required before a bank account can be linked to a main account.',
        'Bank groups decide which bank transaction types can be used on each account.',
        'Bank groups combine the accounts into one balance in the general ledger.',
      ],
      answer: [0],
      explanation:
        'Bank groups store shared information such as address and routing number; choosing the group on a new account copies it in. They are optional, they do not control transaction types (that is what bank transaction groups do), and each bank account still posts to its own main account.',
      source: U.trBanks,
    },
    {
      id: 'a3-002',
      kind: 'mcq',
      objectiveId: '1.4.1',
      tier: 2,
      prompt:
        'Halcyon US is closing an old bank account. No new payments may be scheduled from it, but three vendor payments already scheduled must still go out. Which Bank account status should you choose?',
      options: [
        'Active for all transactions, with an Active to date of today',
        'Inactive for new transactions',
        'Inactive for all transactions',
        'Active for all transactions, with Prenote required set to Yes',
      ],
      answer: [1],
      explanation:
        'Inactive for new transactions blocks new scheduling while existing, uncompleted transactions such as pending payments still happen. Inactive for all transactions would stop the three scheduled payments too. Active to dates are only available with Active for all transactions, and prenotes concern electronic payment validation, not closing an account.',
      source: U.trBanks,
    },
    {
      id: 'a3-003',
      kind: 'form',
      objectiveId: '1.4.1',
      tier: 2,
      prompt:
        "Halcyon's new Canadian dollar account will mostly hold CAD, but the bank also accepts USD and EUR receipts into it. Which field must you set so that it can post in more than one currency?",
      form: {
        navPath: 'Cash and bank management > Bank accounts > Bank accounts',
        title: 'Bank accounts',
        actions: ['New', 'Delete', 'Transactions', 'Balance', 'Account reconciliation', 'Bank statements', 'Bank reconciliation'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'identification_account_id', label: 'Bank account', type: 'text', value: 'HAL-CAD' },
              { id: 'identification_registration_num', label: 'Routing number', type: 'text' },
              { id: 'identification_account_num', label: 'Bank account number', type: 'text' },
              { id: 'ledger_ledger_account', label: 'Main account', type: 'lookup', group: 'Internal information' },
              { id: 'description_name', label: 'Name', type: 'text', group: 'Internal information' },
              { id: 'bank_account_codes_bank_group_id', label: 'Bank groups', type: 'text', group: 'Bank account codes' },
              { id: 'currency_currency_code', label: 'Currency', type: 'text', value: 'CAD', group: 'Currency' },
              { id: 'currency_bank_multi_currency', label: 'Allow transactions in additional currencies', type: 'toggle', group: 'Currency' },
              { id: 'administration_bank_account_status', label: 'Bank account status', type: 'lookup', group: 'Account active status' },
            ],
          },
          {
            name: 'Additional identification',
            fields: [
              { id: 'identification_swiftno', label: 'SWIFT code', type: 'text' },
              { id: 'identification_iban', label: 'IBAN', type: 'text' },
            ],
          },
          {
            name: 'Reconciliation',
            fields: [
              { id: 'bank_reconciliation_bank_reconciliation_enabled', label: 'Advanced bank reconciliation', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['currency_bank_multi_currency'],
      explanation:
        'Allow transactions in additional currencies lets a bank account post in more than one currency. The Currency field is the account\'s main currency (it defaults from the bank group), and changing it to another currency would not allow several. SWIFT code and IBAN only identify the account.',
      source: U.trLab,
    },
    {
      id: 'a3-004',
      kind: 'sequence',
      objectiveId: '1.4.1',
      tier: 2,
      prompt: 'Put the steps to set up a new CAD bank account that belongs to a new bank group in the correct order.',
      steps: [
        'Create main account 110115 Bank account - CAD with type Asset and default currency CAD.',
        'Go to Cash and bank management > Setup > Bank groups and create group NB-CA with its routing number.',
        'On the bank group General FastTab, select currency CAD.',
        'Go to Cash and bank management > Bank accounts > Bank accounts and select New.',
        'Select bank group NB-CA so the routing number and currency fill in, and enter the bank account number.',
        'Select main account 110115 in the Main account field.',
      ],
      explanation:
        'The main account must exist before the bank account can point to it, and the bank group must exist before you can select it. Selecting the group copies its routing number and currency onto the account, so the group comes before the account.',
      source: U.trLab,
    },
    {
      id: 'a3-005',
      kind: 'match',
      objectiveId: '1.4.1',
      tier: 1,
      prompt: 'Match each bank account field to its purpose.',
      pairs: [
        { left: 'Main account', right: 'General ledger account that bank transactions post to' },
        { left: 'Active from', right: 'Date when the account becomes available for new transactions' },
        { left: 'Prenote required', right: 'The bank needs a prenote before it accepts electronic payments' },
        { left: 'Credit limit', right: 'Amount the bank lets you overdraw on this account' },
        { left: 'Bank groups', right: 'Copies shared bank details such as routing number to the account' },
      ],
      explanation:
        'These fields are maintained on the Bank accounts page. The Main account links the bank subledger to the general ledger, while Active from, Prenote required (with Prenote response days) and Credit limit control how and when the account can be used.',
      source: U.trBanks,
    },
    {
      id: 'a3-006',
      kind: 'mcq',
      objectiveId: '1.4.1',
      tier: 3,
      prompt:
        "After a payment fraud attempt, Halcyon's auditors want every change to an existing bank account's number or IBAN approved by a second person, with a history kept. What should you configure? (Choose two.)",
      options: [
        'Turn on Bank account lifecycle management in Feature management and activate the Workflow for proposed bank account change.',
        'On Cash and master data change setup, use Change approval on modification and define the Protected fields that trigger approval.',
        'Set Bank account status to Inactive for new transactions on every bank account.',
        'Set Bank credit limit tolerance to Error on Cash and bank management parameters.',
        'Assign every bank account to the same bank group.',
      ],
      answer: [0, 1],
      explanation:
        'Bank account lifecycle management adds approval workflows and change history; you enable the feature, activate the workflow, and on Cash and bank master data change setup use approval on modification with a Protected fields list. Inactive status blocks transactions rather than approving changes, credit limit tolerance concerns overdraft warnings, and bank groups only copy shared details.',
      source: U.trBanks,
    },
    {
      id: 'a3-007',
      kind: 'bucket',
      objectiveId: '1.4.1',
      tier: 2,
      prompt: 'Sort each item into the page where you maintain it.',
      buckets: ['Bank groups', 'Bank accounts'],
      cards: [
        { text: 'Routing number shared by several accounts at the same bank', bucket: 'Bank groups' },
        { text: 'Update bank accounts button to update balances for every bank in the group', bucket: 'Bank groups' },
        { text: 'Address details copied automatically to new accounts', bucket: 'Bank groups' },
        { text: 'Main account used for posting', bucket: 'Bank accounts' },
        { text: 'Bank account status and Active to date', bucket: 'Bank accounts' },
        { text: 'Allow transactions in additional currencies', bucket: 'Bank accounts' },
        { text: 'IBAN and SWIFT code on Additional identification', bucket: 'Bank accounts' },
      ],
      explanation:
        'Bank groups hold information that several accounts share and can update balances across the group. Everything that is specific to one account, such as its main account, status, currency options and identification, lives on the Bank accounts page.',
      source: U.trBanks,
    },

    // ================================================= 1.4.2 Payment formats
    {
      id: 'a3-008',
      kind: 'mcq',
      objectiveId: '1.4.2',
      tier: 1,
      prompt:
        'Halcyon pays a few large vendors and wants one bank transfer per vendor invoice, not one combined transfer. Which Period value should the method of payment use?',
      options: ['Invoice', 'Date', 'Week', 'Total'],
      answer: [0],
      explanation:
        'Invoice creates one payment transfer for each invoice. Date combines invoices with the same due date, Week combines invoices due in the same week, and Total combines all of a vendor\'s invoices into one payment.',
      source: U.trApMop,
    },
    {
      id: 'a3-009',
      kind: 'mcq',
      objectiveId: '1.4.2',
      tier: 2,
      prompt:
        'Mei sets Generic electronic Export format to Yes on the BACS method of payment, but the Export format configuration lookup is empty. What is the most likely cause?',
      options: [
        'The BACS (UK) ER format configuration has not been imported from the repository and activated.',
        'The format must first be moved from Available to Selected by using the Setup button.',
        'The Payment type is set to Electronic payment instead of Other.',
        'The vendor has no bank account on the Payment FastTab.',
      ],
      answer: [0],
      explanation:
        'ER payment formats must be imported (for example from the Global repository of the Microsoft configuration provider) before they appear in Export format configuration. The Setup button with Available and Selected lists is for built-in X++ formats, Electronic payment is the correct payment type, and vendor bank details do not affect the lookup.',
      source: U.trApEpf,
    },
    {
      id: 'a3-010',
      kind: 'form',
      objectiveId: '1.4.2',
      tier: 2,
      prompt:
        'Generic electronic Export format is already set to Yes on method of payment BACS. Which field selects the actual BACS (UK) Electronic reporting configuration that produces the file?',
      form: {
        navPath: 'Accounts payable > Payment setup > Methods of payment',
        title: 'Methods of payment - vendors',
        actions: ['New', 'Delete', 'Payment specification', 'Payment fee setup', 'Remittance files for vendors', 'Bank accounts', 'File analyze'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'overview_paym_mode', label: 'Method of payment', type: 'text', value: 'BACS' },
              { id: 'overview_paym_sum_by', label: 'Period', type: 'lookup' },
              { id: 'overview_name', label: 'Description', type: 'text' },
              { id: 'overview_payment_type', label: 'Payment type', type: 'lookup' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'posting_account_type', label: 'Account type', type: 'lookup', group: 'Posting' },
              { id: 'posting_paym_account', label: 'Payment account', type: 'lookup', group: 'Posting' },
            ],
          },
          {
            name: 'File formats',
            fields: [
              { id: 'vend_paym_format', label: 'Setup', type: 'button' },
              { id: 'file_formats_use_gerconfiguration', label: 'Generic electronic Export format', type: 'toggle', value: 'Yes' },
              { id: 'file_formats_erformat_mapping_id', label: 'Export format configuration', type: 'lookup' },
              { id: 'file_formats_paym_generation_line_limit', label: 'Maximum number of transactions per payment file', type: 'number' },
              { id: 'file_formats_use_gerconfiguration_for_return', label: 'Generic electronic Return format', type: 'toggle' },
              { id: 'file_formats_erreturn_configuration', label: 'Return format configuration', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['file_formats_erformat_mapping_id'],
      explanation:
        'With Generic electronic Export format = Yes, you choose the ER format in Export format configuration. The Setup button is for the older built-in X++ formats, Maximum number of transactions per payment file only splits large runs, and the Return format fields handle files coming back from the bank, not the payment file itself.',
      source: U.trApEpf,
    },
    {
      id: 'a3-011',
      kind: 'sequence',
      objectiveId: '1.4.2',
      tier: 2,
      prompt: 'Put the steps to start paying vendors with the ISO20022 Credit transfer ER format in the correct order.',
      steps: [
        'Set the Electronic reporting parameters, such as the File document types on the Attachments tab.',
        'In the Electronic reporting workspace, select the Microsoft configuration provider and select Set active.',
        'Open the Global repository and import the ISO20022 Credit transfer format configuration.',
        'Create a vendor method of payment with Payment type = Electronic payment and the paying bank as Payment account.',
        'On the File formats FastTab, set Generic electronic Export format to Yes and select the imported configuration.',
        'In the vendor payment journal, select Generate payments to create the payment file.',
      ],
      explanation:
        'ER needs its parameters and an active configuration provider before configurations can be imported. Only an imported format can be selected on the method of payment, and only a configured method of payment can generate the file from the payment journal.',
      source: U.trApEpf,
    },
    {
      id: 'a3-012',
      kind: 'match',
      objectiveId: '1.4.2',
      tier: 1,
      prompt: 'Match each Payment type on a vendor method of payment to its description.',
      pairs: [
        { left: 'Other', right: 'Default value when none of the other types applies' },
        { left: 'Check', right: 'Payment made by printed check' },
        { left: 'Electronic payment', right: 'EFT-style payment that triggers extra bank validations' },
        { left: 'Promissory note', right: 'Written promise to pay at a later date' },
      ],
      explanation:
        'Payment type tells Finance what kind of instrument is used. Electronic payment is the one to choose for payment files, because it performs bank validations that other payment types skip.',
      source: U.trApMop,
    },
    {
      id: 'a3-013',
      kind: 'bucket',
      objectiveId: '1.4.2',
      tier: 2,
      prompt: 'Sort each statement into the type of payment format it describes.',
      buckets: ['Electronic reporting (ER) format', 'Built-in X++ format'],
      cards: [
        { text: 'Imported from the Global repository of a configuration provider', bucket: 'Electronic reporting (ER) format' },
        { text: 'Generic electronic Export format is set to Yes', bucket: 'Electronic reporting (ER) format' },
        { text: 'Can also produce a control report in Excel', bucket: 'Electronic reporting (ER) format' },
        { text: 'Added by moving it from Available to Selected with the Setup button', bucket: 'Built-in X++ format' },
        { text: 'Generic electronic Export format is set to No', bucket: 'Built-in X++ format' },
        { text: 'Extended by changing VendOutPaym or CustOutPaym classes in Visual Studio', bucket: 'Built-in X++ format' },
      ],
      explanation:
        'ER formats are configurations that business users import and adjust without code, and they are chosen in Export format configuration. Built-in formats are code-based classes that you pick through Setup and the Export format field, and developers extend them in Visual Studio.',
      source: U.trApEpf,
    },
    {
      id: 'a3-014',
      kind: 'mcq',
      objectiveId: '1.4.2',
      tier: 3,
      prompt:
        'Halcyon US refunds some customers by check, using preprinted, numbered check stock. On the check layout for the US operating account, what should you set up? (Choose two.)',
      options: [
        'Check number method = Fixed.',
        'Create the checks with Check numbers on the bank account before they are used for payment.',
        'Check number method = Free.',
        'Enter the MICR-line with %1 so the check number is printed on blank paper.',
        'Set Payment type = Promissory note on the method of payment.',
      ],
      answer: [0, 1],
      explanation:
        'Fixed is the method for preprinted checks, and those checks must be created with Check numbers before you can pay with them. Free is for when you have no preprinted stock, and the MICR line is only printed when checks are printed on blank paper. A promissory note is a different payment type.',
      source: U.trBanks,
    },

    // ================================================= 1.4.3 Configure bank reconciliation
    {
      id: 'a3-015',
      kind: 'mcq',
      objectiveId: '1.4.3',
      tier: 1,
      prompt: 'Where do you turn on advanced bank reconciliation for Halcyon UK\'s operating account?',
      options: [
        'On the bank account, by setting Advanced bank reconciliation to Yes.',
        'On Cash and bank management parameters, for all bank accounts at once.',
        'On the bank group, so every account in the group uses it.',
        'In Feature management only; no further setting is needed.',
      ],
      answer: [0],
      explanation:
        'Advanced bank reconciliation is enabled per bank account on the Bank accounts page; doing so unlocks statement import, automatic matching and the other reconciliation fields. The parameters page holds number sequences and validation rules, and bank groups only share address details.',
      source: U.advSetup,
    },
    {
      id: 'a3-016',
      kind: 'form',
      objectiveId: '1.4.3',
      tier: 2,
      prompt:
        'Northbridge sends one statement file that contains all five Halcyon accounts. Which field tells Finance which transactions in the file belong to HAL-GBP-OPER?',
      form: {
        navPath: 'Cash and bank management > Bank accounts > Bank accounts',
        title: 'Bank accounts',
        actions: ['New', 'Delete', 'Transactions', 'Balance', 'Account reconciliation', 'Bank statements', 'Bank reconciliation'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'identification_account_id', label: 'Bank account', type: 'text', value: 'HAL-GBP-OPER' },
            ],
          },
          {
            name: 'Reconciliation',
            fields: [
              { id: 'bank_reconciliation_bank_reconciliation_enabled', label: 'Advanced bank reconciliation', type: 'toggle', value: 'Yes' },
              { id: 'bank_account_table_bank_recon_allowed_penny_difference', label: 'Allowed penny difference', type: 'number' },
              { id: 'bank_reconciliation_bank_statement_format', label: 'Statement format', type: 'lookup' },
              { id: 'bank_reconciliation_bank_statement_name', label: 'Bank name in statements', type: 'text' },
              { id: 'bank_reconciliation_time_zone_preference', label: 'Time zone preference', type: 'lookup' },
              { id: 'bank_reconciliation_reverse_debit_credit', label: 'Reverse debit credit mark', type: 'toggle' },
              { id: 'bank_reconciliation_automation_bank_recon_match_auto_after_import', label: 'Reconcile after import', type: 'toggle', group: 'Automation' },
              { id: 'bank_reconciliation_automation_bank_reconciliation_match_rule_set', label: 'Default matching rule set', type: 'lookup', group: 'Automation' },
              { id: 'bank_reconciliation_automation_cust_payment_journal', label: 'Customer payment journal', type: 'text', group: 'Automation' },
              { id: 'bank_reconciliation_automation_vend_payment_journal', label: 'Vendor payment journal', type: 'text', group: 'Automation' },
            ],
          },
        ],
      },
      answer: ['bank_reconciliation_bank_statement_name'],
      explanation:
        'Bank name in statements is the identifier the bank uses for this account, and it picks out the account\'s lines when one file holds several accounts. Statement format decides how the file is parsed, not which account a line belongs to, and the automation fields control what happens after import.',
      source: U.advSetup,
    },
    {
      id: 'a3-017',
      kind: 'match',
      objectiveId: '1.4.3',
      tier: 1,
      prompt: 'Match each advanced bank reconciliation option on the bank account to its effect.',
      pairs: [
        { left: 'Allowed penny difference', right: 'Lets amounts that differ by no more than this value still match' },
        { left: 'Reverse debit credit mark', right: 'Flips the sign of imported amounts reported from the bank\'s point of view' },
        { left: 'Reconcile after import', right: 'Validates, creates the reconciliation and runs the default rule set on import' },
        { left: 'Use bank statements as confirmation of electronic payment', right: 'Moves electronic payments from Sent to Received once matched and posted' },
        { left: 'Time zone preference', right: 'Aligns statement time stamps with the correct local time' },
      ],
      explanation:
        'All of these sit on the bank account once Advanced bank reconciliation is Yes. Allowed penny difference of 0.00 means amounts must match exactly, and Reconcile after import depends on a Default matching rule set.',
      source: U.advSetup,
    },
    {
      id: 'a3-018',
      kind: 'sequence',
      objectiveId: '1.4.3',
      tier: 2,
      prompt: 'Put the advanced bank reconciliation setup tasks in a workable order.',
      steps: [
        'Create bank transaction types such as DEP, FEE and NSF.',
        'On Transaction code mapping, map the bank\'s statement codes to those types for each bank account.',
        'Create reconciliation matching rules and select Activate on each.',
        'Group the rules, in run order, into a reconciliation matching rule set.',
        'On the bank account, select the Default matching rule set and set Reconcile after import to Yes.',
      ],
      explanation:
        'Mappings point to transaction types, so types come first. Rules must exist and be active before they can join a set, and a set must exist before it can be the bank account\'s default that runs on import.',
      source: U.advSetup,
    },
    {
      id: 'a3-019',
      kind: 'form',
      objectiveId: '1.4.3',
      tier: 2,
      prompt:
        'Two vendor payments of exactly GBP 500.00 went out on the same day, and the matching rule keeps grabbing the first one it finds. Mei wants a person to choose whenever a rule finds several documents with the same amount. Which parameter should she turn on?',
      form: {
        navPath: 'Cash and bank management > Setup > Cash and bank management parameters',
        title: 'Cash and bank management parameters',
        actions: [],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'nsf_nsftransaction_type', label: 'NSF', type: 'text', group: 'Not sufficient funds' },
              { id: 'payment_copies_allow_payment_copies', label: 'Allow copies of payments:', type: 'toggle', group: 'Non-negotiable payment copies' },
              { id: 'credit_limit_credit_limit_tolerance', label: 'Bank credit limit tolerance', type: 'lookup', group: 'Credit limit tolerance' },
            ],
          },
          {
            name: 'Bank reconciliation',
            fields: [
              { id: 'bank_parameters_bank_statement_show_dr_cr_amount', label: 'Show statement line amount in debit/credit', type: 'toggle' },
              { id: 'bank_reconciliation_matching_validation_check_reconciliation_matching_trans_type', label: 'Validate transaction type mapping', type: 'toggle' },
              { id: 'bank_parameters_allow_edit_bank_statement', label: 'Allow bank statement edit', type: 'toggle' },
              { id: 'bank_parameters_bank_reconciliation_match_duplicates', label: 'Require manual matching when advanced bank reconciliation matching rules find multiple documents that match on amount', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['bank_parameters_bank_reconciliation_match_duplicates'],
      explanation:
        'By default a matching rule matches the first bank document that meets its criteria; the Require manual matching parameter makes the user decide when several documents match on amount. Validate transaction type mapping forces types to be mapped, and Show statement line amount in debit/credit only changes how amounts display.',
      source: U.matchRules,
    },
    {
      id: 'a3-020',
      kind: 'mcq',
      objectiveId: '1.4.3',
      tier: 3,
      prompt:
        'Halcyon UK wants monthly bank charges on the statement posted straight to account 618300 Bank charges during reconciliation, with no manual journal. What is required? (Choose two.)',
      options: [
        'Turn on the Modern bank reconciliation feature.',
        'Create a matching rule with Action = Generate voucher and set the Offset account and Bank transaction type on Voucher parameters.',
        'Create a matching rule with Action = Mark new transactions.',
        'Increase the Allowed penny difference to cover the charge.',
        'Set Reverse debit credit mark to Yes.',
      ],
      answer: [0, 1],
      explanation:
        'Generate voucher is a Modern-only action that posts nonpayment lines such as fees and interest directly to the ledger, using the offset account and transaction type in Voucher parameters. Mark new transactions is not available with Modern and needs a separate posting step, and the penny difference and debit/credit options do not post fees.',
      source: U.vouchers,
    },
    {
      id: 'a3-021',
      kind: 'bucket',
      objectiveId: '1.4.3',
      tier: 2,
      prompt: 'Sort each matching rule action by when it is available.',
      buckets: ['Base (without Modern bank reconciliation)', 'Requires Modern bank reconciliation'],
      cards: [
        { text: 'Match with bank document', bucket: 'Base (without Modern bank reconciliation)' },
        { text: 'Mark new transactions', bucket: 'Base (without Modern bank reconciliation)' },
        { text: 'Clear reversal statement lines', bucket: 'Base (without Modern bank reconciliation)' },
        { text: 'Generate voucher', bucket: 'Requires Modern bank reconciliation' },
        { text: 'Settle customer invoice', bucket: 'Requires Modern bank reconciliation' },
        { text: 'Generate vendor payment', bucket: 'Requires Modern bank reconciliation' },
        { text: 'Clear reversal company transaction', bucket: 'Requires Modern bank reconciliation' },
      ],
      explanation:
        'Match with bank document, Mark new transactions and Clear reversal statement lines are base actions, although Mark new transactions disappears once Modern is on. Posting actions (vouchers, payments, invoice settlement) and clearing reversed company transactions need the Modern bank reconciliation feature.',
      source: U.matchRules,
    },

    // ================================================= 1.4.6 Process manual and advanced reconciliation
    {
      id: 'a3-022',
      kind: 'sequence',
      objectiveId: '1.4.6',
      tier: 2,
      prompt: 'Dana Price reconciles the US account by hand. Put her steps in the correct order.',
      steps: [
        'Open the bank account and select Reconcile > Account reconciliation.',
        'Enter the Bank statement date, Bank statement and the Ending balance from the statement.',
        'Select Transactions and mark Cleared for each transaction that appears on the statement.',
        'Enter Correction amounts and add lines for fees and interest with a Bank transaction type.',
        'When Unreconciled reaches zero, select Reconcile account.',
      ],
      explanation:
        'The ending balance must be entered first so the Unreconciled amount can be calculated. Clearing lines and adding corrections bring Unreconciled towards zero, and only then do you post the reconciliation with Reconcile account.',
      source: U.reconcile,
    },
    {
      id: 'a3-023',
      kind: 'bucket',
      objectiveId: '1.4.6',
      tier: 2,
      prompt: 'Sort each step into the reconciliation method it belongs to.',
      buckets: ['Manual account reconciliation', 'Advanced bank reconciliation'],
      cards: [
        { text: 'Mark the Cleared checkbox on each transaction', bucket: 'Manual account reconciliation' },
        { text: 'Use Mark check interval for a run of checks', bucket: 'Manual account reconciliation' },
        { text: 'Select Reconcile account when Unreconciled is zero', bucket: 'Manual account reconciliation' },
        { text: 'Import and validate an electronic statement', bucket: 'Advanced bank reconciliation' },
        { text: 'Select Run matching rules on the worksheet', bucket: 'Advanced bank reconciliation' },
        { text: 'Mark as reconciled even with unmatched statement lines', bucket: 'Advanced bank reconciliation' },
      ],
      explanation:
        'Manual reconciliation works on the Account reconciliation page with Cleared checkboxes and an Unreconciled total that must reach zero. Advanced bank reconciliation imports and validates statements, matches on a worksheet, and can be marked reconciled with unmatched lines, which roll forward.',
      source: U.advRec,
    },
    {
      id: 'a3-024',
      kind: 'form',
      objectiveId: '1.4.6',
      tier: 1,
      prompt:
        'Every transaction listed on the Account reconciliation page appears on this month\'s statement. What is the quickest way to clear them all?',
      form: {
        navPath: 'Cash and bank management > Bank accounts > Bank accounts > Reconcile > Account reconciliation > Transactions',
        title: 'Account reconciliation',
        actions: ['Reconcile account', 'Mark check interval', 'Mark all as cleared', 'Unmark all', 'Show cleared transaction summary', 'Deposit slips'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'all_cleared', label: 'Show transactions', type: 'lookup' },
            ],
          },
          {
            name: 'Overview',
            fields: [
              { id: 'mark_selected_button', label: 'Mark selected as cleared', type: 'button' },
              { id: 'bank_account_trans_included', label: 'Cleared', type: 'toggle' },
              { id: 'bank_account_trans_bank_trans_type_grid', label: 'Bank transaction type', type: 'text' },
              { id: 'bank_account_trans_trans_date_grid', label: 'Date', type: 'date' },
              { id: 'bank_account_trans_amount_cur_grid', label: 'Amount in transaction currency', type: 'number' },
              { id: 'bank_account_trans_amount_correct_grid', label: 'Correction amount', type: 'number' },
            ],
          },
        ],
      },
      answer: ['action:Mark all as cleared'],
      explanation:
        'Mark all as cleared selects Cleared for every listed transaction at once. Mark selected as cleared only clears the lines you\'ve highlighted, Mark check interval only clears a range of checks, and Reconcile account posts the reconciliation, which only makes sense after the lines are cleared.',
      source: U.reconcile,
    },
    {
      id: 'a3-025',
      kind: 'mcq',
      objectiveId: '1.4.6',
      tier: 2,
      prompt: 'Which checks does Validate perform on an imported bank statement? (Choose two.)',
      options: [
        'The opening balance equals the closing balance of the previous statement for the account.',
        'The statement currency matches the bank account currency.',
        'Every statement line has already been matched to a bank transaction.',
        'Every statement line has a bank transaction type mapped.',
        'The ending balance equals the general ledger balance of the bank main account.',
      ],
      answer: [0, 1],
      explanation:
        'Validation checks the account, currency, opening balance continuity, overlapping dates, line dates and that the lines add up to the ending balance. Matching happens later on the worksheet, transaction type mapping is checked only when matching if that parameter is on, and the ledger balance is not part of validation.',
      source: U.advRec,
    },
    {
      id: 'a3-026',
      kind: 'sequence',
      objectiveId: '1.4.6',
      tier: 2,
      prompt: 'Put the advanced bank reconciliation process for one statement in the correct order (Reconcile after import = No).',
      steps: [
        'Import the electronic bank statement.',
        'On the Bank statements page, select Validate.',
        'On Bank reconciliation, select New, choose the bank account and set the cut-off date.',
        'Open the Worksheet and select Run matching rules.',
        'Manually match the remaining statement lines to bank transactions.',
        'Select Mark as reconciled.',
      ],
      explanation:
        'A statement must be validated before it can be reconciled, and the worksheet belongs to a reconciliation record. Automatic rules run first so that only the leftovers need manual matching, and marking as reconciled closes the worksheet.',
      source: U.advRec,
    },
    {
      id: 'a3-027',
      kind: 'mcq',
      objectiveId: '1.4.6',
      tier: 3,
      prompt:
        'It is month end. Halcyon UK\'s worksheet still has two unmatched statement lines that Mei can\'t identify yet, but the controller wants November closed today. What happens if she selects Mark as reconciled now?',
      options: [
        'It is allowed; the two unmatched lines move to the next reconciliation worksheet, and the reconciliation can\'t be undone or edited.',
        'It is blocked until every statement line is matched or marked as new.',
        'It is allowed, and the two lines are automatically posted to the main account on the bank transaction type.',
        'It is allowed, but she can reopen the reconciliation later to match the two lines.',
      ],
      answer: [0],
      explanation:
        'You can mark a reconciliation as reconciled at any time; unmatched statement lines roll to the next worksheet. Once marked reconciled it is locked and can\'t be undone. Only penny-difference corrections post automatically, not unidentified lines.',
      source: U.advRec,
    },
    {
      id: 'a3-028',
      kind: 'mcq',
      objectiveId: '1.4.6',
      tier: 3,
      prompt:
        'A statement line shows GBP 4,999.98, and Finance has a customer payment of GBP 5,000.00. The bank account\'s Allowed penny difference is 0.05. What happens when Mei matches them?',
      options: [
        'They match; 0.02 shows as the Correction amount and posts to the bank transaction type\'s main account when the reconciliation is marked reconciled.',
        'They can\'t match, because amounts must be identical for manual matching.',
        'They match, and the 0.02 is posted immediately to the customer account as a cash discount.',
        'They match only if a Generate voucher rule exists for the difference.',
      ],
      answer: [0],
      explanation:
        'A single statement line and a single company transaction can match if the difference is within the Allowed penny difference. The difference appears as a Correction amount and is posted, at Mark as reconciled, to the main account on the associated bank transaction type. Corrections aren\'t supported for the Check and Deposit document types.',
      source: U.advRec,
    },
    {
      id: 'a3-029',
      kind: 'match',
      objectiveId: '1.4.6',
      tier: 2,
      prompt: 'Match each bank reconciliation worksheet action to what it does.',
      pairs: [
        { left: 'Match', right: 'Pairs selected statement lines with selected company transactions' },
        { left: 'Unmatch', right: 'Moves an incorrect match back to the unmatched grids' },
        { left: 'Mark as new', right: 'Flags a bank-initiated line to post later from the Bank statement page' },
        { left: 'Generate payment journal', right: 'Posts a customer or vendor payment from a statement line (Modern)' },
        { left: 'Run matching rules', right: 'Applies a matching rule or rule set to the worksheet' },
      ],
      explanation:
        'Match and Unmatch are the manual tools on the worksheet. Mark as new is the legacy way to record fees and interest; with the Modern feature you generate payment journals or vouchers directly from the worksheet instead.',
      source: U.advRec,
    },

    // ================================================= 1.4.4 Cash flow forecast
    {
      id: 'a3-030',
      kind: 'form',
      objectiveId: '1.4.4',
      tier: 1,
      prompt: 'Before anything else, Mei must tell the cash flow forecast which accounts hold Halcyon\'s cash. Which field does she complete first?',
      form: {
        navPath: 'Cash and bank management > Cash flow forecasting > Cash flow forecast setup',
        title: 'Cash flow forecast setup',
        actions: [],
        tabs: [
          {
            name: 'Liquidity accounts',
            fields: [
              { id: 'liquidity_main_account_reference_group_control', label: 'Main account', type: 'lookup' },
              { id: 'bank_account_id', label: 'Bank account', type: 'text' },
            ],
          },
          {
            name: 'Dependent accounts',
            fields: [
              { id: 'ledger_account_cov_from_main_account', label: 'Main account', type: 'lookup' },
              { id: 'ledger_account_cov_value', label: 'Percent', type: 'number' },
              { id: 'ledger_account_cov_payment', label: 'Terms of payment', type: 'text' },
              { id: 'ledger_account_cov_to_main_account', label: 'Dependent account', type: 'lookup' },
            ],
          },
          {
            name: 'Sales forecast defaults',
            fields: [
              { id: 'cust_parameters_invocie2_due', label: 'Terms of payment', type: 'text' },
              { id: 'cust_parameters_clearing_ledger_dimension', label: 'Liquidity account for payments', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['liquidity_main_account_reference_group_control'],
      explanation:
        'Liquidity accounts are the main accounts (normally linked to bank accounts) selected on the General ledger tab; without them no forecast can be generated. The Bank account column only displays the link from the bank account, and dependent accounts and module defaults build on the liquidity accounts.',
      source: U.trCfConfig,
    },
    {
      id: 'a3-031',
      kind: 'form',
      objectiveId: '1.4.4',
      tier: 2,
      prompt:
        'Halcyon\'s customers usually pay about 10 days after the invoice due date. Which field on the Sales forecast defaults FastTab captures that delay for the forecast?',
      form: {
        navPath: 'Cash and bank management > Cash flow forecasting > Cash flow forecast setup',
        title: 'Cash flow forecast setup',
        actions: [],
        tabs: [
          {
            name: 'Purchasing forecast defaults',
            fields: [
              { id: 'purch_parameters_delivery2_invoice', label: 'Time between delivery date and invoice date', type: 'text' },
              { id: 'vend_parameters_invoice2_due', label: 'Terms of payment', type: 'text' },
              { id: 'vend_parameters_due2_payment', label: 'Time between invoice due date and payment date', type: 'text' },
            ],
          },
          {
            name: 'Sales forecast defaults',
            fields: [
              { id: 'sales_parameters_delivery2_invoice', label: 'Time between shipping date and invoice date', type: 'text' },
              { id: 'cust_parameters_invocie2_due', label: 'Terms of payment', type: 'text' },
              { id: 'cust_parameters_due2_payment', label: 'Time between invoice due date and payment date', type: 'text' },
              { id: 'cust_parameters_clearing_ledger_dimension', label: 'Liquidity account for payments', type: 'lookup' },
              { id: 'cust_parameters_budget_settle', label: 'Percentage of amount to allocate to cash flow forecast', type: 'text' },
            ],
          },
        ],
      },
      answer: ['cust_parameters_due2_payment'],
      explanation:
        'Time between invoice due date and payment date models customers paying late (or early) relative to the due date. Terms of payment sets the due date itself and is only used when the transaction has none, and the shipping-to-invoice field covers the gap before invoicing. The Accounts payable fields apply to vendors.',
      source: U.trCfConfig,
    },
    {
      id: 'a3-032',
      kind: 'mcq',
      objectiveId: '1.4.4',
      tier: 2,
      prompt:
        'Nobody has calculated the Halcyon cash flow forecast for six months and Mei suspects the data is stale. Which Cash flow forecast calculation method should she use?',
      options: ['Total', 'New', 'Incremental', 'Delta'],
      answer: [0],
      explanation:
        'Total clears all cash flow forecast transactions and recalculates; it is recommended when the forecast hasn\'t been updated for a long time. New only processes new and changed documents, which is faster for routine runs. Incremental and Delta are not options.',
      source: U.cff,
    },
    {
      id: 'a3-033',
      kind: 'sequence',
      objectiveId: '1.4.4',
      tier: 2,
      prompt: 'Put the steps to schedule a nightly cash flow forecast recalculation for Halcyon UK in the correct order.',
      steps: [
        'Make sure the Cash flow forecast automation feature is on in Feature management.',
        'Go to System administration > Setup > Process automation and select Create new process automation.',
        'In Schedule type, select Cash flow forecast automation and select the HAL company.',
        'Select Create series and set the recurrence and a Schedule time other than 12:00:00 AM.',
        'Select Next, choose New (or Total), and select Finish.',
        'Schedule a refresh of LedgerCovLiquidityMeasurementV2 in Entity store after the calculation.',
      ],
      explanation:
        'The feature must be on for the schedule type to exist. A schedule is created per company, the default midnight time is rejected, and the calculation type is chosen at the end of the wizard. The Cash overview workspaces only show new figures after the entity store measurement is refreshed.',
      source: U.trCfAuto,
    },
    {
      id: 'a3-034',
      kind: 'match',
      objectiveId: '1.4.4',
      tier: 1,
      prompt: 'Match each Cash flow forecast setup tab to what you configure there.',
      pairs: [
        { left: 'General ledger', right: 'Liquidity accounts and dependent accounts' },
        { left: 'Accounts payable', right: 'Purchasing forecast defaults and vendor group overrides' },
        { left: 'Budgeting', right: 'Budget models to include in the forecast' },
        { left: 'Inventory management', right: 'Supply and demand forecast model to include' },
        { left: 'Dimensions', right: 'Up to two financial dimensions for filtering the workspace' },
        { left: 'External source', right: 'Incoming or outgoing external cash flow categories (Finance insights)' },
      ],
      explanation:
        'Each tab adds a source or a filter to the forecast. The Dimensions tab allows a maximum of two dimensions, and External source needs Finance insights to be configured.',
      source: U.cff,
    },
    {
      id: 'a3-035',
      kind: 'mcq',
      objectiveId: '1.4.4',
      tier: 3,
      prompt:
        'The CFO opens the Cash overview - all companies workspace after last night\'s run. It shows only the UK company, and even the UK figures are a week old. What should you check? (Choose two.)',
      options: [
        'Cash flow forecasting, including its automation schedule, is configured for each legal entity, not only HAL UK.',
        'The LedgerCovLiquidityMeasurementV2 aggregate measurement is refreshed in Entity store after the calculation.',
        'The CFO is assigned the View cash flow current company duty.',
        'The calculation method is changed from New to Total.',
        'Two financial dimensions are selected on the Dimensions tab.',
      ],
      answer: [0, 1],
      explanation:
        'Cash flow forecasting is configured and calculated per legal entity, and the analytical workspaces only reflect a calculation after the entity store is refreshed. The current-company duty controls a different workspace, Total versus New doesn\'t explain missing companies, and dimensions only add filters.',
      source: U.cff,
    },
    {
      id: 'a3-036',
      kind: 'mcq',
      objectiveId: '1.4.4',
      tier: 3,
      prompt:
        'Every UK sale also creates 20% VAT that Halcyon later pays to the tax authority. Mei wants that VAT payable to appear automatically in the forecast, based on the sales forecast in the bank account. What should she set up?',
      options: [
        'A Dependent accounts line with the bank main account as Main account, the VAT payable account as Dependent main account, and Percent = 20.',
        'A second liquidity account for the VAT payable account on the General ledger tab.',
        'Percentage of amount to allocate to cash flow forecast = 20 on the Accounts receivable tab.',
        'A budget model that contains 20% of planned sales.',
      ],
      answer: [0],
      explanation:
        'Dependent accounts create a forecast amount in a related main account as a percentage of the primary account\'s cash flow, which suits taxes tied to sales. Adding a liquidity account doesn\'t derive amounts, the AR percentage field reduces the share of the sales amount itself, and a budget would be a manual workaround.',
      source: U.cff,
    },
    {
      id: 'a3-037',
      kind: 'bucket',
      objectiveId: '1.4.4',
      tier: 2,
      prompt: 'Halcyon wants different forecast assumptions for some customers and vendors. Sort each override to where you set it.',
      buckets: ['Customer or vendor group', 'Customer or vendor posting profile'],
      cards: [
        { text: 'Retail customers pay 20 days after the due date (Sales time)', bucket: 'Customer or vendor group' },
        { text: 'Halcyon pays subcontractors 5 days late (Purchasing time)', bucket: 'Customer or vendor group' },
        { text: 'Overrides the default time between invoice due date and payment date', bucket: 'Customer or vendor group' },
        { text: 'Export customers pay into the EUR bank account instead of the default', bucket: 'Customer or vendor posting profile' },
        { text: 'Overrides the default liquidity account for payments', bucket: 'Customer or vendor posting profile' },
      ],
      explanation:
        'Timing overrides (Sales time and Purchasing time) are set per customer group or vendor group. The liquidity account that a payment will hit is overridden per posting profile. Anything not overridden uses the defaults on the AR or AP tab.',
      source: U.trCfConfig,
    },

    // ================================================= 1.4.5 Bank foreign currency revaluation
    {
      id: 'a3-038',
      kind: 'mcq',
      objectiveId: '1.4.5',
      tier: 1,
      prompt: 'Halcyon UK (accounting currency GBP) revalues its EUR bank account. Which balance is revalued?',
      options: [
        'The account\'s GBP balance, restated from the EUR balance at the rate on the exchange rate date; the EUR balance is unchanged.',
        'The EUR balance, restated so that it equals the GBP balance in the ledger.',
        'Both the EUR and GBP balances, each by half of the exchange difference.',
        'Only the reporting currency balance; the accounting currency is never revalued.',
      ],
      answer: [0],
      explanation:
        'The bank currency is the base and is never revalued. The accounting currency balance (and the reporting currency balance, if different) is restated using the exchange rate between the bank currency and that currency, and the difference posts as an unrealized gain or loss.',
      source: U.bankReval,
    },
    {
      id: 'a3-039',
      kind: 'mcq',
      objectiveId: '1.4.5',
      tier: 2,
      prompt:
        'Mei wants to revalue all EUR bank transactions up to 31 January, but using the exchange rate published for 1 February. How should she fill the dialog?',
      options: [
        'Revaluation date = 31 January; Exchange rate date = 1 February.',
        'Revaluation date = 1 February; Exchange rate date = 31 January.',
        'Revaluation date = 1 February; Exchange rate date = 1 February.',
        'This is not possible; both dates must be the same.',
      ],
      answer: [0],
      explanation:
        'Revaluation date is the cut-off for the bank balance being revalued, and Exchange rate date selects which rate to use. They can differ, so a 31 January balance can be revalued at the 1 February rate.',
      source: U.bankReval,
    },
    {
      id: 'a3-040',
      kind: 'sequence',
      objectiveId: '1.4.5',
      tier: 2,
      prompt: 'Put the bank foreign currency revaluation tasks in the correct order.',
      steps: [
        'On the Ledger page, set the exchange rate type and the unrealized gain and loss accounts.',
        'Optionally set accounts per currency on the Currency revaluation accounts page.',
        'Add a foreign currency revaluation number sequence on Cash and bank management parameters.',
        'On Foreign currency revaluation, open the dialog and set Revaluation date, Exchange rate date and legal entities.',
        'Review the preview and post it.',
      ],
      explanation:
        'The process needs an exchange rate type and accounts to post to, plus a number sequence for the voucher, before it can run. Currency-specific accounts are optional overrides of the Ledger accounts. Preview comes last, and the preview itself can be posted.',
      source: U.bankReval,
    },
    {
      id: 'a3-041',
      kind: 'form',
      objectiveId: '1.4.5',
      tier: 2,
      prompt:
        'The auditors want to see how the revaluation amounts were calculated and keep a copy in Excel before anything posts. Which option should Mei set?',
      form: {
        navPath: 'Cash and bank management > Periodic tasks > Foreign currency revaluation > Foreign currency revaluation',
        title: 'Foreign currency revaluation',
        actions: [],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'trans_date', label: 'Revaluation date', type: 'date', group: 'Revaluation information' },
              { id: 'date_of_rate', label: 'Exchange rate date', type: 'date', group: 'Revaluation information' },
              { id: 'legal_entity', label: 'Legal entity', type: 'text' },
              { id: 'bank_account_table_account_id', label: 'Bank account', type: 'text' },
              { id: 'bank_account_table_name', label: 'Name', type: 'text' },
              { id: 'run_mode', label: 'Preview before posting', type: 'toggle' },
            ],
          },
          {
            name: '',
            fields: [
              { id: 'okbutton', label: 'OK', type: 'button' },
            ],
          },
        ],
      },
      answer: ['run_mode'],
      explanation:
        'Preview before posting shows the results, which can be exported to Excel and posted without running the process again. Revaluation date sets the cut-off and Exchange rate date the rate used, and the bank account grid only chooses which accounts are revalued.',
      source: U.bankReval,
    },
    {
      id: 'a3-042',
      kind: 'mcq',
      objectiveId: '1.4.5',
      tier: 3,
      prompt:
        'HAL-EUR holds EUR 200,000, carried at GBP 170,000. On the exchange rate date, 1 EUR = 0.86 GBP. The reporting currency is also GBP. What does bank revaluation post?',
      options: [
        'Debit the bank main account GBP 2,000 and credit unrealized gain GBP 2,000, in one accounting-currency entry.',
        'Credit the bank main account GBP 2,000 and debit unrealized loss GBP 2,000.',
        'Debit the bank GBP 2,000 for accounting currency and another GBP 2,000 for reporting currency.',
        'Debit the bank EUR 2,325.58 so that the EUR balance matches the new rate.',
      ],
      answer: [0],
      explanation:
        'EUR 200,000 x 0.86 = GBP 172,000, which is GBP 2,000 more than the carried value, so the asset increases with an unrealized gain. No separate reporting-currency entry is made when the reporting currency is the same as the bank currency\'s revalued counterpart, and the EUR balance itself is never revalued.',
      source: U.bankReval,
    },
    {
      id: 'a3-043',
      kind: 'match',
      objectiveId: '1.4.5',
      tier: 2,
      prompt: 'Match each bank revaluation option or task to its meaning (exchange rate type options from version 10.0.39).',
      pairs: [
        { left: 'Exchange rate type source = Ledger', right: 'Use the exchange rate type defined on the Ledger page' },
        { left: 'Exchange rate type source = Specific', right: 'Use rate types defined for the current legal entity' },
        { left: 'Exchange rate type source = Bank', right: 'Use rate types defined on each bank account' },
        { left: 'Reverse transaction', right: 'Reverses a revaluation and adds a new history record' },
        { left: 'Reset foreign currency revaluation, define dimension level', right: 'One-time, irreversible job before using the enhanced calculation' },
      ],
      explanation:
        'Exchange rate type source on the Cash and bank management parameters General tab lets you override the Ledger rate type. Reversal keeps an audit trail, and the reset job is required once before the Enhancements to bank foreign currency revaluation logic can be used.',
      source: U.bankReval,
    },
    {
      id: 'a3-044',
      kind: 'mcq',
      objectiveId: '1.4.5',
      tier: 3,
      prompt:
        'Using the standard (legacy) calculation, a EUR bank account has a total balance of EUR 10,000: EUR 4,000 with business unit 001 and EUR 6,000 with business unit 002. Revaluation produces a total gain of GBP 500. How much of the gain posts with business unit 001?',
      options: ['GBP 200', 'GBP 250', 'GBP 300', 'GBP 500'],
      answer: [0],
      explanation:
        'The legacy logic splits the revaluation across dimensions in proportion to each dimension\'s balance: 4,000 / 10,000 = 40%, so GBP 200 posts with 001 and GBP 300 with 002. An even split (250) or posting everything to one dimension would only happen if the account structure had no business unit.',
      source: U.bankReval,
    },

    // ================================================= 1.4.7 Shared payment setup
    {
      id: 'a3-045',
      kind: 'mcq',
      objectiveId: '1.4.7',
      tier: 1,
      prompt: 'Which payment setups are shared between Accounts receivable and Accounts payable in a legal entity? (Choose three.)',
      options: ['Terms of payment', 'Cash discounts', 'Payment schedules', 'Customer posting profiles', 'Methods of payment'],
      answer: [0, 1, 2],
      explanation:
        'Payment days, payment schedules, terms of payment and cash discounts are shared, so a term created in AR can be used in AP. Posting profiles and methods of payment are separate per module: there are customer posting profiles and vendor posting profiles, and Methods of payment - customers and Methods of payment - vendors.',
      source: U.trArSched,
    },
    {
      id: 'a3-046',
      kind: 'match',
      objectiveId: '1.4.7',
      tier: 1,
      prompt: 'Match each payment schedule Allocation value to its meaning.',
      pairs: [
        { left: 'Total', right: 'The total outstanding amount is due in one payment' },
        { left: 'Fixed amount', right: 'A set amount is due on each payment date' },
        { left: 'Fixed quantity', right: 'The total is divided into a fixed number of payments' },
        { left: 'Specified', right: 'Amounts and dates are defined on the Payment lines FastTab' },
      ],
      explanation:
        'Allocation decides which other fields open on the payment schedule. Total enables no other General fields, Fixed amount and Fixed quantity use Payment per, Change, Number of payments and Minimum, and Specified uses the Payment lines FastTab.',
      source: U.trArSched,
    },
    {
      id: 'a3-047',
      kind: 'mcq',
      objectiveId: '1.4.7',
      tier: 2,
      prompt:
        'Halcyon sets up cash discounts 5D10% (Next discount code 10D5%), 10D5% (Next discount code 14D2%) and 14D2%. A customer with 5D10% pays a GBP 1,000 invoice on day 8. What discount does it get?',
      options: ['GBP 50 (5%)', 'GBP 100 (10%)', 'GBP 170 (10% + 5% + 2%)', 'No discount, because the first discount date has passed'],
      answer: [0],
      explanation:
        'The chained codes take over from each other as each discount date passes; on day 8 the 10D5% code applies, so the discount is 5%. Only one cash discount is ever granted, so discounts never add up, and the chain means the customer doesn\'t lose the discount entirely after day 5.',
      source: U.cashDisc,
    },
    {
      id: 'a3-048',
      kind: 'form',
      objectiveId: '1.4.7',
      tier: 2,
      prompt:
        'Halcyon Germany\'s suppliers want payment 30 days after the END of the invoice month, not 30 days after the invoice date. Which field changes the starting point of the due date calculation?',
      form: {
        navPath: 'Accounts payable > Payment setup > Terms of payment',
        title: 'Terms of payment',
        actions: ['New', 'Delete', 'Translations'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_paym_term_id', label: 'Terms of payment', type: 'text', value: 'Net30EOM' },
              { id: 'description_description', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'administration_paym_method', label: 'Payment method', type: 'lookup', value: 'Net', group: 'Administration' },
              { id: 'administration_cash', label: 'Cash payment', type: 'toggle', group: 'Administration' },
              { id: 'administration_num_of_months', label: 'Months', type: 'number', group: 'Administration' },
              { id: 'administration_num_of_days', label: 'Days', type: 'number', value: '30', group: 'Administration' },
              { id: 'administration_paym_sched', label: 'Payment schedule', type: 'text', group: 'Administration' },
              { id: 'administration_paym_day_id', label: 'Payment day', type: 'text', group: 'Administration' },
              { id: 'cash_account', label: 'Cash', type: 'lookup', group: 'Ledger posting' },
            ],
          },
        ],
      },
      answer: ['administration_paym_method'],
      explanation:
        'Payment method sets where the due date calculation starts: Net adds the days to the invoice date, while Current month adds them to the last day of the invoice month. Days stays 30 in both cases, Payment day only moves the result to a set weekday or date, and the Ledger posting fields are for cash payments.',
      source: U.vendTerms,
    },
    {
      id: 'a3-049',
      kind: 'sequence',
      objectiveId: '1.4.7',
      tier: 2,
      prompt: 'Put the steps to give a customer group Net 30 terms, paid on the 15th, with a 2% early-payment discount, in the correct order.',
      steps: [
        'Create payment day P15 with Week/Month = Month and day of month 15.',
        'Create terms of payment N30 with Payment method = Net, Days = 30 and Payment day = P15.',
        'Create cash discount 10D2% with Discount percentage 2 and the customer and vendor discount main accounts.',
        'Assign N30 and 10D2% to the customers.',
        'Post an invoice; Finance calculates the due date and the cash discount date.',
      ],
      explanation:
        'A payment day must exist before a term of payment can reference it. Terms and discounts are independent setups but both must exist before you assign them, and due and discount dates are calculated when the invoice is posted.',
      source: U.payTerms,
    },
    {
      id: 'a3-050',
      kind: 'mcq',
      objectiveId: '1.4.7',
      tier: 3,
      prompt:
        'A customer takes a cash discount on an invoice. Nobody entered an Alternative cash discount account on Settle open transactions. The invoice\'s sales tax code has a ledger posting group with a Customer cash discount account, and the cash discount code has its own Main account for customer discounts. Where does the discount post?',
      options: [
        'The Customer cash discount account on the ledger posting group.',
        'The Main account for customer discounts on the cash discount code.',
        'The cash discount account on Accounts for automatic transactions.',
        'The customer summary account on the customer posting profile.',
      ],
      answer: [0],
      explanation:
        'The defaulting order is: Alternative cash discount account on Settle open transactions, then the ledger posting group of the invoice\'s sales tax code, then the cash discount code\'s main account, then Accounts for automatic transactions. With the first one blank, the ledger posting group account wins.',
      source: U.cashDisc,
    },
    {
      id: 'a3-051',
      kind: 'bucket',
      objectiveId: '1.4.7',
      tier: 2,
      prompt: 'Sort each feature into the payment setup it belongs to.',
      buckets: ['Payment schedule', 'Cash discount', 'Payment fee'],
      cards: [
        { text: 'Splits a GBP 6,000 invoice into three monthly instalments', bucket: 'Payment schedule' },
        { text: 'Minimum instalment amount that overrides the calculated amount', bucket: 'Payment schedule' },
        { text: 'Next discount code for a tiered discount', bucket: 'Cash discount' },
        { text: 'Discount offset accounts option for vendor invoices', bucket: 'Cash discount' },
        { text: 'Charges a customer for issuing a bill of exchange', bucket: 'Payment fee' },
        { text: 'Setup lines per bank, method of payment, currency and date interval', bucket: 'Payment fee' },
      ],
      explanation:
        'Payment schedules split amounts into instalments, cash discounts reward early payment, and payment fees add charges that are then used on methods of payment. Only schedules and discounts are shared AR/AP setups; payment fees are set up separately.',
      source: U.trArFees,
    },

    // ================================================= 1.4.8 Netting
    {
      id: 'a3-052',
      kind: 'form',
      objectiveId: '1.4.8',
      tier: 1,
      prompt: 'On the Brightwater netting agreement, which field selects the bridging account that the netting journal posts through?',
      form: {
        navPath: 'Cash and bank management > Netting > Netting agreement',
        title: 'Netting agreement',
        actions: ['New', 'Delete', 'Deactivate', 'Activate', 'Netting overview'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'header_agreement_name', label: 'Name', type: 'text', value: 'Brightwater' },
              { id: 'header_agreement_description', label: 'Description', type: 'text' },
              { id: 'header_agreement_status', label: 'Status', type: 'lookup' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'general_journal_name', label: 'Journal name', type: 'text' },
              { id: 'general_main_account', label: 'Account', type: 'lookup' },
            ],
          },
          {
            name: 'Parties',
            fields: [
              { id: 'grid_cust_company', label: 'Customer legal entity', type: 'text' },
              { id: 'grid_cust_account', label: 'Customer account', type: 'text' },
              { id: 'grid_vend_company', label: 'Vendor legal entity', type: 'text' },
              { id: 'grid_vend_account', label: 'Vendor account', type: 'text' },
            ],
          },
        ],
      },
      answer: ['general_main_account'],
      explanation:
        'The agreement\'s Account field (General FastTab) is the bridging main account created for netting. The Journal name must be of type Customer and vendor netting but doesn\'t define the account, and the Parties fields only pair the customer with the vendor.',
      source: U.netting,
    },
    {
      id: 'a3-053',
      kind: 'sequence',
      objectiveId: '1.4.8',
      tier: 2,
      prompt: 'Put the steps to set up and run manual netting for Brightwater Components in the correct order.',
      steps: [
        'Create a journal name with journal type Customer and vendor netting.',
        'Create a bridging main account for netting.',
        'Create the netting agreement with the journal name, main account and dimensions.',
        'On the Parties FastTab, pair customer BWC-C with vendor BWC-V, then activate the agreement.',
        'On Customer and vendor balances netting, select the pair and select Create netting.',
        'Select the open customer and vendor invoices and select Post.',
      ],
      explanation:
        'The agreement needs the journal name and main account to exist, and it must be active before any netting can be created. Manual netting then works pair by pair, and posting settles the selected invoices.',
      source: U.netting,
    },
    {
      id: 'a3-054',
      kind: 'mcq',
      objectiveId: '1.4.8',
      tier: 2,
      prompt:
        'Brightwater owes Halcyon GBP 18,000 on customer invoices, and Halcyon owes Brightwater GBP 25,000 on vendor invoices. Mei selects all of them and posts manual netting. What is the result?',
      options: [
        'GBP 18,000 is netted; the customer invoices are settled and GBP 7,000 remains open on the vendor.',
        'GBP 25,000 is netted and Brightwater now owes GBP 7,000 as a credit balance.',
        'GBP 7,000 is netted, and both sides keep the rest open.',
        'Posting fails because the balances are not equal.',
      ],
      answer: [0],
      explanation:
        'The netting amount is the smaller of the selected customer and vendor balances. The netting journal has two lines, one settling the customer invoices and one settling the vendor invoices, so GBP 7,000 is left to pay.',
      source: U.netting,
    },
    {
      id: 'a3-055',
      kind: 'form',
      objectiveId: '1.4.8',
      tier: 2,
      prompt: 'Halcyon wants automatic netting to use up the oldest invoices first. Which field controls this on the netting rule?',
      form: {
        navPath: 'Cash and bank management > Netting > Netting rule',
        title: 'Netting rules',
        actions: ['New', 'Delete', 'Deactivate', 'Activate'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'rule_name', label: 'Name', type: 'text' },
              { id: 'description', label: 'Description', type: 'text' },
              { id: 'sequence', label: 'Netting sequence', type: 'lookup' },
              { id: 'selection', label: 'Netting agreement', type: 'lookup' },
              { id: 'include_cred_debt_note', label: 'Include credit note and debit note', type: 'lookup' },
              { id: 'active', label: 'Active', type: 'lookup' },
            ],
          },
          {
            name: 'Netting criteria',
            fields: [
              { id: 'criteria_type', label: 'Criteria', type: 'lookup' },
              { id: 'operator', label: 'Operator', type: 'lookup' },
              { id: 'value_company', label: 'Legal entity', type: 'text' },
              { id: 'value', label: 'Value', type: 'text' },
            ],
          },
        ],
      },
      answer: ['sequence'],
      explanation:
        'Netting sequence offers By due date (oldest to newest or newest to oldest) and By invoice balance (largest to smallest or smallest to largest). Netting agreement decides which agreements the rule covers, and the Netting criteria FastTab filters accounts and currency.',
      source: U.netting,
    },
    {
      id: 'a3-056',
      kind: 'mcq',
      objectiveId: '1.4.8',
      tier: 3,
      prompt:
        'Halcyon UK sells to a customer that is also a supplier of Halcyon Germany. Mei wants to net the UK customer balance against the German vendor balance. What is needed? (Choose two.)',
      options: [
        'Select Allow intercompany netting on the Netting tab of Cash and bank management parameters.',
        'On the agreement\'s Parties FastTab, set Customer legal entity and Vendor legal entity; one of them must be the current legal entity.',
        'Create the same netting agreement in both legal entities.',
        'Turn on centralized payments for both legal entities.',
        'Use a payment journal with the customer as account and the vendor as offset account.',
      ],
      answer: [0, 1],
      explanation:
        'Intercompany netting needs the parameter and an agreement whose parties carry legal entities, with one side being the current company. Each posting creates three vouchers, two in the agreement company and one in the counterparty, so no second agreement is needed. Centralized payments and single-voucher payment journals are different features.',
      source: U.netting,
    },
    {
      id: 'a3-057',
      kind: 'match',
      objectiveId: '1.4.8',
      tier: 1,
      prompt: 'Match each netting function to what it does.',
      pairs: [
        { left: 'Automatic netting', right: 'Runs a netting rule once, on demand' },
        { left: 'Process automation', right: 'Schedules automatic netting to run periodically' },
        { left: 'Reverse netting', right: 'Unsettles the invoices and reverses the netting journal' },
        { left: 'Print netting advice', right: 'Document to notify the customer or vendor about the netting' },
        { left: 'Netting history', right: 'Shows the cleared netting pairs for an agreement' },
      ],
      explanation:
        'Automatic netting can be triggered once from the Customer and vendor balances netting page or the Netting menu, or scheduled with Process automation. Reversal and netting advice are both run from the Netting history page.',
      source: U.netting,
    },
    {
      id: 'a3-058',
      kind: 'mcq',
      objectiveId: '1.4.8',
      tier: 3,
      prompt:
        'A Brightwater vendor invoice doesn\'t appear when Mei creates netting, although it is open and the agreement is active. AP confirms that this week\'s payment journal was already generated. What is the likely reason?',
      options: [
        'The invoice is already included in a payment journal, and such transactions are not part of netting.',
        'Netting only supports customer invoices that are older than the vendor invoices.',
        'The netting rule\'s sequence is set to newest to oldest.',
        'The invoice currency differs from the accounting currency.',
      ],
      answer: [0],
      explanation:
        'Netting is designed to run before payment journals are created; transactions already in a payment journal are excluded. The All marked transaction details report shows which transactions are marked for settlement. The netting sequence only orders invoices for automatic netting.',
      source: U.netting,
    },
    {
      id: 'a3-059',
      kind: 'sequence',
      objectiveId: '1.4.8',
      tier: 2,
      prompt: 'Put Halcyon\'s recommended weekly netting and payment routine in the correct order.',
      steps: [
        'Run manual or automatic netting to settle the matching customer and vendor balances.',
        'Create the payment journal for the remaining open amounts.',
        'Post the payments, updating customer and vendor balances.',
        'Review the balances after posting.',
      ],
      explanation:
        'Netting comes first so that only the remaining amounts are paid; invoices already in a payment journal can\'t be netted. Reviewing balances after posting confirms the result before the next run.',
      source: U.netting,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Bank group', definition: 'A record for a bank that holds several of your accounts; its address, routing number and currency are copied to bank accounts that select it.', objectiveId: '1.4.1', url: U.trBanks },
    { term: 'Bank account status', definition: 'Controls use of a bank account: Active for all transactions, Inactive for new transactions (pending items still run), or Inactive for all transactions.', objectiveId: '1.4.1', url: U.trBanks },
    { term: 'Bank account lifecycle management', definition: 'Feature that adds approval workflows for creating, changing and deactivating bank accounts, with Protected fields and change history.', objectiveId: '1.4.1', url: U.trBanks },
    { term: 'Bank transaction type', definition: 'A code such as DEP, FEE or NSF that classifies bank transactions; its main account receives reconciliation corrections.', objectiveId: '1.4.3', url: U.advSetup },
    { term: 'Method of payment', definition: 'Setup that defines how customers or vendors are paid: period, payment type, payment account and file formats.', objectiveId: '1.4.2', url: U.trApMop },
    { term: 'Generic electronic Export format', definition: 'Method of payment option that, when Yes, uses an Electronic reporting configuration selected in Export format configuration instead of a built-in X++ format.', objectiveId: '1.4.2', url: U.trApEpf },
    { term: 'Check number method', definition: 'Check layout setting: Fixed for preprinted checks that must be created first, or Free to propose numbers automatically.', objectiveId: '1.4.2', url: U.trBanks },
    { term: 'Advanced bank reconciliation', definition: 'Bank account option that imports electronic statements and reconciles them with bank transactions using matching rules and a worksheet.', objectiveId: '1.4.3', url: U.advSetup },
    { term: 'Reconciliation matching rule', definition: 'Criteria plus an action, such as Match with bank document or Generate voucher, that the system applies during advanced bank reconciliation.', objectiveId: '1.4.3', url: U.matchRules },
    { term: 'Matching rule set', definition: 'An ordered group of reconciliation matching rules that run in one pass, often set as the bank account\'s default.', objectiveId: '1.4.3', url: U.matchRules },
    { term: 'Allowed penny difference', definition: 'Bank account tolerance for matching a statement line to a transaction with a small amount difference; the difference posts as a correction.', objectiveId: '1.4.6', url: U.advRec },
    { term: 'Account reconciliation', definition: 'Manual reconciliation page where you enter the statement ending balance, mark transactions Cleared and select Reconcile account.', objectiveId: '1.4.6', url: U.reconcile },
    { term: 'Bank reconciliation worksheet', definition: 'Advanced bank reconciliation page for running matching rules and matching, unmatching and posting statement lines before marking as reconciled.', objectiveId: '1.4.6', url: U.advRec },
    { term: 'Liquidity account', definition: 'A main account, usually a bank account, that cash flow forecasting tracks for incoming and outgoing cash.', objectiveId: '1.4.4', url: U.cff },
    { term: 'Dependent account', definition: 'Cash flow forecast setup that creates a forecast in a related main account as a percentage of a primary account\'s cash flow.', objectiveId: '1.4.4', url: U.cff },
    { term: 'Cash flow forecast automation', definition: 'Process automation schedule (from 10.0.13) that recalculates the cash flow forecast for a company with the Total or New method.', objectiveId: '1.4.4', url: U.trCfAuto },
    { term: 'Unrealized gain or loss', definition: 'The exchange difference on a foreign currency balance that hasn\'t been converted yet, posted when bank balances are revalued.', objectiveId: '1.4.5', url: U.bankReval },
    { term: 'Exchange rate date', definition: 'Bank revaluation field that picks the date of the exchange rate used, separate from the Revaluation date cut-off.', objectiveId: '1.4.5', url: U.bankReval },
    { term: 'Terms of payment', definition: 'Shared AR/AP setup that calculates an invoice due date from a payment method, days or months, and optional payment day or schedule.', objectiveId: '1.4.7', url: U.trArTerms },
    { term: 'Payment schedule', definition: 'Shared AR/AP setup that splits an invoice into instalments using Total, Fixed amount, Fixed quantity or Specified allocation.', objectiveId: '1.4.7', url: U.trArSched },
    { term: 'Cash discount', definition: 'Shared AR/AP percentage discount for paying by a discount date; codes can be chained with Next discount code, but only one is granted.', objectiveId: '1.4.7', url: U.cashDisc },
    { term: 'Payment fee', definition: 'A charge, such as a bank remittance fee, set up per bank, method of payment and currency and linked to methods of payment.', objectiveId: '1.4.7', url: U.trArFees },
    { term: 'Netting agreement', definition: 'Active pairing of customer and vendor accounts for the same party, with a netting journal name and bridging main account.', objectiveId: '1.4.8', url: U.netting },
    { term: 'Netting rule', definition: 'Rule for automatic netting that sets the netting sequence, agreement scope, credit note handling and criteria.', objectiveId: '1.4.8', url: U.netting },
  ],
};

export default pack;
