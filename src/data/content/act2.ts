// Act 2 - Journals Desk (MB-310 objectives 1.3.1-1.3.10)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const GL = 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger';
const TR = 'https://learn.microsoft.com/en-us/training/modules';

const U = {
  gjProcessing: `${GL}/general-journal-processing`,
  journalTypes: `${GL}/ledger-journal-types`,
  advRulesJournals: `${GL}/tasks/create-advanced-rules-journals`,
  createValidate: `${GL}/tasks/create-validate-journals`,
  postPeriodic: `${GL}/tasks/post-periodic-journals`,
  oneVoucher: `${GL}/one-voucher`,
  icSetup: `${GL}/intercompany-accounting-setup`,
  reverse: `${GL}/reverse-journal-posting`,
  defaultDesc: `${GL}/set-up-default-descriptions-for-automatic-posting`,
  postingPerf: `${GL}/posting-performance`,
  autoSplit: `${GL}/auto-split-journal`,
  openLinesExcel: `${GL}/open-lines-excel-journals-documents`,
  excelDims: 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/financial/dimensions-overview',
  excelFaq: 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/office-integration/office-integration-edit-excel',
  wfApproval: 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/organization-administration/configure-approval-process-workflow',
  cantReverse: 'https://learn.microsoft.com/en-us/troubleshoot/dynamics-365/finance/general-ledger/cant-reverse-transactions',
  reversingNotApplied: 'https://learn.microsoft.com/en-us/troubleshoot/dynamics-365/finance/general-ledger/vouchers-not-reversed-posting-journal',
  trTypes: `${TR}/configure-ledgers-journals-dyn365-finance/2-types`,
  trPeriodic: `${TR}/configure-ledgers-journals-dyn365-finance/use-cases`,
  trSetup: `${TR}/configure-ledgers-journals-dyn365-finance/3-setup`,
  trVoucher: `${TR}/configure-ledgers-journals-dyn365-finance/implement-voucher`,
  trApprovals: `${TR}/configure-ledgers-journals-dyn365-finance/journal-approvals`,
  trJournals: `${TR}/configure-ledgers-journals-dyn365-finance/4-journals`,
  trReverse: `${TR}/configure-ledgers-journals-dyn365-finance/reverse-journal-posting`,
  trBatchTransfer: `${TR}/configure-ledgers-journals-dyn365-finance/set-up-batch-transfer-rules`,
  trProcessEntry: `${TR}/general-ledger-daily-procedures-dyn365-finance/3-process-journal-entry`,
  trExcel: `${TR}/general-ledger-daily-procedures-dyn365-finance/create-templates`,
  trVoucherTemplates: `${TR}/general-ledger-daily-procedures-dyn365-finance/6-voucher-templates`,
  trJournalControls: `${TR}/general-ledger-daily-procedures-dyn365-finance/7-journal-controls`,
  trIcSetup: `${TR}/intercompany-accounting-dyn365-finance/2-setup`,
  trIcPost: `${TR}/intercompany-accounting-dyn365-finance/3-post-intercompany-journals`,
  trIcTrace: `${TR}/intercompany-accounting-dyn365-finance/4-trace-intercompany-entry`,
};

const pack: ContentPack = {
  actId: 'a2',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a2m1
    {
      missionId: 'a2m1',
      story:
        "Tomás Reyes, senior accountant: \"Everyone at Halcyon posts through one journal called GenJrnl. Accruals, corrections and intercompany charges all look the same, two clerks typed the same voucher number by hand last week, and the automatic postings from AR arrive with no useful description. Before month end I want purpose-built journal names, clean voucher numbering and descriptions an auditor can actually read.\"",
      concepts: [
        {
          heading: 'Accounting basics: journals and vouchers',
          body:
            "A journal is where an accountant records a transaction before it becomes permanent. Every entry must balance: total debits equal total credits.\n\nA voucher is one balanced accounting event inside a journal, for example \"Debit Rent expense 12,000, Credit Bank 12,000\". It gets a voucher number from a number sequence so it can be traced later.\n\nIn Dynamics 365 Finance, journal lines are not posted when you type them. They stay in the journal, where they can be changed, reviewed and approved, until someone posts. After posting, the ledger transactions cannot be edited, only corrected or reversed.",
        },
        {
          heading: 'Journal names and journal types',
          body:
            "Set up journal names at General ledger > Journal setup > Journal names. Microsoft recommends a separate journal name per purpose, such as intercompany, accrual adjustment and error correction.\n\n- Journal type decides where the name can be used: Daily (general journal), Periodic, Allocation, Elimination, Customer payment, Vendor disbursement, Invoice register and more.\n- Allocation and elimination journals are system-generated, never entered manually.\n- A journal name can also hold default values: offset account, currency and financial dimensions.\n- Detail level: Details posts each line separately; Summary combines lines with the same voucher, date, account, dimension and currency. Lines with sales tax are never summarised.",
        },
        {
          heading: 'Posting layers and locked names',
          body:
            "Each journal name is assigned one posting layer, and that cannot be changed after the journal name is created.\n\n- Current: the default layer.\n- Operations and Tax: for operational and tax-specific entries.\n- Custom 1 to Custom 7: for other reporting frameworks such as IFRS or local statutory books.\n\nOn a journal itself, you can change the journal name only before the header is saved. After that the name is locked. If a journal was created with the wrong name, update the description to say it must not be used, remove the lines, and create a new journal (import many lines through the Excel add-in).",
        },
        {
          heading: 'Voucher numbering options',
          body:
            "In the Voucher number section of the journal name:\n\n- Voucher series: the number sequence. Continuous sequences never skip a number but slow posting; use them only where law requires.\n- New voucher: In connection with balance (new number once the lines balance; the most common), Manual (user types it; the sequence must allow manual), or One voucher number only (all lines share one voucher).\n- Number allocation at posting: a temporary number is given at entry and the real one at posting, which helps performance.\n\nGeneral ledger parameters > Check for voucher used: Reject duplicate, Reject duplicates within fiscal year, Accept duplicates, or Warn in case of duplicates.",
        },
        {
          heading: 'One voucher: use with care',
          body:
            "One voucher lets several subledger transactions (customers, vendors, banks, assets) share a single voucher number. It must be switched on with Allow multiple transactions within one voucher on General ledger parameters.\n\nMicrosoft warns that One voucher causes problems with settlement, tax calculation, reversal and subledger reconciliation. Valid cases include bills of exchange, promissory notes, one bank withdrawal covering several vendor payments, and some country-specific features.\n\n**Exam gotcha:** never use the voucher number to group related transactions; group by journal batch number or document number instead.",
        },
        {
          heading: 'Default descriptions and reason codes',
          body:
            "Automatic postings (invoices, payments, depreciation) need a text on the ledger entry. Set this up at Organization administration > Setup > Default descriptions (the training module shows it under General ledger > Journal setup).\n\n- Description: the transaction type, for example Customer invoice or Transaction reversal.\n- Language: the description is language-specific.\n- Text: free text plus variables %1 (transaction date), %2 (document identifier, such as the invoice number) and %3 (related identifier, such as the customer account).\n- Parameters FastTab: for some transaction types, add a Reference table and Reference field to pull extra data.\n\nFor manual entries, journal descriptions store reusable text, and financial reason codes (Organization administration > Setup > Financial reasons) give auditors standard reasons.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon journal names',
        body:
          "Tomás creates these journal names in HAL:\n\n- GJ-ACCR: type Daily, New voucher In connection with balance, voucher series GL_Acc. Used for month-end accruals.\n- GJ-CORR: type Daily, Detail level Details, for error corrections.\n- GJ-IC: type Daily, created with the same name in the UK, US and German companies, for intercompany.\n- PJ-RENT: type Periodic, for recurring rent.\n\nHe sets Check for voucher used to Reject duplicate so no voucher number can be reused with a different date.\n\nDefault description for Customer invoice, language en-gb, Text: Inv %2 cust %3 on %1. Invoice INV-1042 to customer C-0077 on 31/01 posts with the text \"Inv INV-1042 cust C-0077 on 31/01\".",
      },
      learnLinks: [
        { title: 'General journal processing', url: U.gjProcessing },
        { title: 'Ledger journal types', url: U.journalTypes },
        { title: 'Training: Configure ledger and journal setup', url: U.trSetup },
        { title: 'Training: Options for implementing voucher numbers', url: U.trVoucher },
        { title: 'One voucher', url: U.oneVoucher },
        { title: 'Training: Configure and use journals', url: U.trJournals },
        { title: 'Set up default descriptions for automatic posting', url: U.defaultDesc },
      ],
    },
    // ------------------------------------------------------------ a2m2
    {
      missionId: 'a2m2',
      story:
        "Tomás Reyes: \"Last month a junior clerk posted a GBP 80,000 'correction' to a customer account from the bank journal, and nobody checked it first. I want each journal to accept only the accounts it was built for, I want people to post only what they entered, and anything material must be approved by a manager before it hits the ledger.\"",
      concepts: [
        {
          heading: 'Why controls matter',
          body:
            "Internal control means making it hard for mistakes or fraud to reach the books. Two classic controls apply to journals:\n\n- Restricting what can be posted: a bank journal should only touch bank accounts; an adjustment journal only ledger accounts.\n- Segregation of duties: the person who enters a journal should not be the only person who approves and posts it.\n\nMateriality is the accounting idea that important amounts must be reviewed while trivial ones can be handled lightly. Approval workflows often use materiality limits, for example any journal with total debits over GBP 10,000 needs a manager.",
        },
        {
          heading: 'Journal control',
          body:
            "On Journal names, select Journal control on the Action Pane.\n\n- Which account types can be posted FastTab: add Company accounts and the allowed account type: All, Ledger, Bank, Customer, Vendor, Fixed assets or Project.\n- Which segment values are valid for this journal FastTab: choose Account structure, Segment, From value and To value. Only the Ledger and All types allow segment restrictions.\n- The check runs at posting; a violation gives an error.\n\n**Gotchas:** restrictions apply per account structure, so restrict every structure on the ledger, or the others stay open. Values are compared as strings, so 401100..401400 also includes 4012.",
        },
        {
          heading: 'Posting restrictions',
          body:
            "Select Posting restrictions on the Journal names page. In How do you want to set up posting restrictions, choose By user group, By user, or No posting restrictions, then tick the groups or users.\n\nA user or group under a posting restriction can post only the journals that they created themselves. A user who is not assigned to any restriction can post all journals with that journal name.\n\nSo to let the AR manager post every AR journal, clear the restriction for that person; don't add more restrictions.\n\nSeparately, the journal's Blocking tab can make a journal private for a user group.",
        },
        {
          heading: 'Manual approval',
          body:
            "Set approval on the Journal names page.\n\n- No approval: both Approval Active and Approval workflow are off. The same user can create and post.\n- Manual approval: in the Approval section turn Active on, keep Approval workflow off, and select the user group in Approve.\n\nWith manual approval the journal gets an Approval menu. The clerk selects Report as ready, an approver approves or rejects, and only an approved journal can be posted.\n\n**Gotcha:** you can't use manual approval and workflow approval on the same journal name.",
        },
        {
          heading: 'Workflow approval',
          body:
            "1. Create the workflow at General ledger > Journal setup > General ledger workflows. For a general journal choose the type Ledger daily journal workflow. Other journal types have workflows in their own modules.\n2. Design the steps in the workflow editor, for example conditions on total debit amount.\n3. On the journal name turn on Approval workflow and select the workflow in the Workflow field.\n\nThe journal then shows a Workflow button; the user selects Submit.\n\n- Disallow approval by submitter (System administration > Workflow > Workflow parameters) stops people approving their own submissions.\n- Feature Resetting the workflow status for journals lets you recall a journal stuck in Unrecoverable status.",
        },
      ],
      example: {
        heading: 'Worked example: locking down GJ-BANK and GJ-ACCR',
        body:
          "GJ-BANK journal control: Which account types can be posted = Company HAL, account type Bank. When a clerk enters customer C-0077 on a GJ-BANK line, posting fails with an error.\n\nGJ-ADJ journal control: account type Ledger, segment MainAccount from 600000 to 699999 on structure HAL-PL. Tomás also adds a restriction for HAL-BS so balance sheet accounts can't slip through.\n\nGJ-ACCR posting restrictions: By user group, AP-CLERKS ticked, so clerks post only their own journals.\n\nGJ-ACCR approval: Approval workflow on, workflow WF-GJ-001 (type Ledger daily journal workflow) with a condition: if total debit > 10,000 GBP route to the Financial controller, otherwise to the Accounting supervisor. A GBP 80,000 correction now needs the controller's approval before anyone can post it.",
      },
      learnLinks: [
        { title: 'Create advanced rules for journals (journal control and posting restrictions)', url: U.advRulesJournals },
        { title: 'Training: Set up journal controls', url: U.trJournalControls },
        { title: 'Training: Configure ledger and journal setup', url: U.trSetup },
        { title: 'Training: Set up journal approvals', url: U.trApprovals },
        { title: 'Configure approval processes in a workflow', url: U.wfApproval },
        { title: 'General journal processing', url: U.gjProcessing },
      ],
    },
    // ------------------------------------------------------------ a2m3
    {
      missionId: 'a2m3',
      story:
        "Tomás Reyes: \"Month end means 4,000 accrual lines from the plant spreadsheets. Today Aisha retypes them one by one, then posts while everyone waits for her screen to free up. I want the lines loaded from Excel, checked before posting, and posted in the background, with any bad vouchers set aside rather than blocking the whole journal.\"",
      concepts: [
        {
          heading: 'Anatomy of a journal entry',
          body:
            "Every journal line needs at least: an accounting date, an account, a debit or credit amount, and an offset account (on the same line or on other lines of the same voucher).\n\nA general journal can post to these account types: Ledger, Bank, Customer, Vendor, Project and Fixed assets. Posting to a customer or vendor also posts automatically to its summary account in the ledger.\n\nThe date decides the fiscal period. If that period is closed or on hold, you get an error and must use another date.",
        },
        {
          heading: 'Create, validate, simulate, post',
          body:
            "1. General ledger > Journal entries > General journals, select New and choose a journal Name.\n2. Select Lines and enter account, description, debit or credit, and offset account.\n3. Validate checks for specific error conditions.\n4. Simulate posting (on the Validate menu) runs everything that posting runs, without posting.\n5. Post.\n\nThe journal header has General, Setup, Blocking and Financial dimension tabs. Lines can be changed until posting.\n\nAlso useful: the Global general journal (enter journals in any legal entity without switching company), voucher templates (Functions > Select voucher template, saved as Amount or Percent), and Load ledger transactions.",
        },
        {
          heading: 'Journals in Excel',
          body:
            "On the General journal and Journal voucher pages, select Open lines in Excel. The Excel add-in (Data Connector, built on OData) opens a template; you add or change lines, then select Publish to send them back to the journal. Published lines are validated against the journal's rules; you then post them in Finance.\n\nStandard templates include:\n- Ledger journal lines (General journal): Ledger, Customer, Vendor and Bank, intercompany supported.\n- Invoice register: Vendor with Ledger offset; no intercompany.\n- Invoice journal: Vendor with Ledger offset; intercompany supported.\n- Fixed asset journal: no intercompany.\n- Vendor payment and Customer payment journals: intercompany supported.",
        },
        {
          heading: 'Customising Excel templates',
          body:
            "Out of the box, the only dimension column on the journal templates is MainAccount. To add dimension columns:\n\n1. A developer extends DimensionCombinationEntity (or DimensionSet entity) with the Add financial dimensions for OData add-in in Visual Studio, then builds and synchronises.\n2. In the Excel add-in select Design, select the pencil next to the table, add the new fields and select Update.\n3. Upload the changed workbook on the Document templates page so every user gets it.\n\nWhen re-uploading, clear binding data first and keep the original template name so it replaces the old one.",
        },
        {
          heading: 'Batch posting and automatic split',
          body:
            "Post large journals in batch so users keep working. On the Post journals page:\n- Select: the query that picks journals.\n- Late selection: run the query when the batch starts (use with a recurring batch job).\n- Transfer errors: post the valid vouchers and move failing ones to a new journal. Without it, one bad voucher stops the whole journal.\n\nAutomatic split of large financial journals (Feature management) splits a journal into 1,000-line related journals in batch. Vouchers are never split. Over the limit, interactive posting stops and asks you to post in batch. Before the feature, Lines limit on the journal name did this job.\n\nSimulate posting is not available in batch.",
        },
        {
          heading: 'Subledger to ledger: batch transfer rules',
          body:
            "Subledgers (AP, AR, bank) post first; entries are then transferred to the general ledger. On General ledger parameters > Batch transfer rules set the Transfer mode:\n\n- Asynchronous: near real time; Microsoft's recommended default.\n- Scheduled batch: transfers on a schedule; better throughput, but a delay before entries show in the ledger.\n- Synchronous: no longer supported.\n\nRules can be by Company or Document, can Summarize account entries, and name a Notification group for errors. Stuck entries appear on General ledger > Periodic tasks > Subledger journal entries not yet transferred.",
        },
      ],
      example: {
        heading: 'Worked example: the 4,000-line accrual journal',
        body:
          "Aisha creates journal GJ-ACCR-0131 and selects Open lines in Excel > Ledger journal lines. She pastes 4,000 lines (debit 6xxxxx expense accounts, credit 230100 Accrued liabilities) and selects Publish. Two lines fail validation because a cost centre was suspended; she fixes them in Excel and publishes again.\n\nIn Finance she selects Validate, then Simulate posting, which shows no errors. Because the journal has more than 1,000 lines, she posts it in batch with Transfer errors on. The system splits it into four related journals of 1,000 lines each and posts them in parallel. Any voucher that fails moves to a new journal for Tomás to review the next morning.",
      },
      learnLinks: [
        { title: 'Create and validate journals', url: U.createValidate },
        { title: 'Training: Process a journal entry', url: U.trProcessEntry },
        { title: 'Publish journal lines and documents from Excel', url: U.openLinesExcel },
        { title: 'Training: Create templates to edit journals in Excel', url: U.trExcel },
        { title: 'Add dimensions to Excel templates', url: U.excelDims },
        { title: 'Financial journal posting performance', url: U.postingPerf },
        { title: 'Automatic split of large financial journals', url: U.autoSplit },
        { title: 'Training: Set up batch transfer rules', url: U.trBatchTransfer },
      ],
    },
    // ------------------------------------------------------------ a2m4
    {
      missionId: 'a2m4',
      story:
        "Tomás Reyes: \"Three headaches left. Someone retypes the same rent and insurance entries every month. Accruals never get reversed, so expenses are counted twice. And when the UK pays a German supplier invoice for Halcyon GmbH, Lena in Frankfurt has to post her side by hand, and the two never agree. Fix all three and I'll buy the coffee.\"",
      concepts: [
        {
          heading: 'Periodic (recurring) journals',
          body:
            "Many entries repeat: rent, insurance, loan interest. A periodic journal stores them once.\n\n1. Create a journal name with Journal type Periodic.\n2. At General ledger > Periodic tasks > Periodic journals create a journal and add lines. Each line has Date (next posting date), Unit (Days, Months, Years), Number of units and Last date.\n3. In a general journal open Lines, then Period journal > Retrieve journal. Enter the Periodic journal number and To date.\n\nCopy or move journal: Copy (default) keeps the periodic lines; Move removes them. If line dates are blank, From date for lines without a date sets the start. After retrieval, Date moves to the next occurrence.",
        },
        {
          heading: 'Accruals and reversing entries',
          body:
            "Accrual accounting records an expense in the month it is incurred, even if the invoice comes later. On 31 January you accrue the January electricity bill. In February the real invoice arrives and is posted, so the accrual must be reversed on 1 February, or the expense is counted twice.\n\nIn a general journal, set Reversing entry and Reversing date on the lines. At posting, the system creates the reversal on the reversing date.\n\n**Gotcha:** only the line settings count. The values on the journal header are defaults for NEW lines; changing the header later doesn't update existing lines. Changing it on one line updates the other lines in the same voucher.",
        },
        {
          heading: 'Reversing posted journals and vouchers',
          body:
            "With the Mass reversals for multiple documents feature:\n\n- On a posted journal's lines, select Reverse entire journal. Choose Yes to keep the original dates or No to enter a new date (for example when the original period is closed), add a comment, and select Reverse.\n- From Voucher transactions you can reverse one or more vouchers across subledgers.\n- More than 100 lines runs in batch; 100 or fewer runs immediately with a results dialog.\n- Supported account types: Ledger, Customer, Vendor, Fixed asset. Bank or Project on a line blocks it. Vendor payments use their own reversal process.\n- Split journals: reversing one reverses all related journals, but only at journal level, not from Voucher transactions.",
        },
        {
          heading: 'When a reversal is refused',
          body:
            "Common reasons a transaction can't be reversed:\n\n- The reversing date is in a period that is On hold or Permanently closed. If a reversing date can be entered, pick an open period.\n- Year-end close has been run for that fiscal year, even if a period is still open.\n- The transaction is settled or marked for settlement; undo the settlement first.\n- It was posted with One voucher (several subledger transactions on one voucher).\n- A reversal of it is already in progress.\n\nRevaluation, consolidation and year-end close transactions are reversed from the pages where they were run.",
        },
        {
          heading: 'Intercompany accounting setup',
          body:
            "When one company pays or charges for another, both sets of books must record it: the paying company has a receivable from the other (Due from) and the other has a payable (Due to).\n\n1. Create Due to and Due from main accounts with Main account type Balance sheet, ideally unique per company. A trading partner dimension can be a fixed dimension on them.\n2. Create a journal name (type Daily) in each legal entity, ideally with the same name.\n3. On General ledger > Posting setup > Intercompany accounting create the legal entity pair: originating and destination, Debit account (Due from), Credit account (Due to), destination Journal name, and who books supporting amounts such as cash discounts.\n\nPairs are one-way: use Create reciprocal relationship if either company can originate.",
        },
        {
          heading: 'Posting and tracing intercompany entries',
          body:
            "- Start an intercompany entry from any journal by choosing another company in the Company or Offset company field. The intercompany journal name is used in the other company for the automatic entry.\n- Account types: Ledger, Customer, Vendor and Bank.\n- Posting creates two vouchers at once, one per company.\n- Due to/Due from accounts take fixed dimensions from the main accounts. Dimensions also default from the account and offset account only on a single-line voucher, not on multi-line vouchers.\n- To trace, open the voucher and select Related vouchers.\n- Setup errors show up in Simulate posting and Post.",
        },
      ],
      example: {
        heading: 'Worked example: rent, an accrual and an intercompany payment',
        body:
          "Rent: periodic journal PJ-RENT has one line: Date 01/01, debit 610100 Rent 12,000 GBP, offset Bank, Unit Months, Number of units 1. On 15 March Aisha retrieves it with To date 31/03 and Copy: three lines dated 01/01, 01/02 and 01/03 are created. The periodic line's Date becomes 01/04.\n\nAccrual: on 31/01 GJ-ACCR debits 620200 Utilities 3,400 and credits 230100 Accrued liabilities 3,400, with Reversing entry Yes and Reversing date 01/02. Posting creates the reversal on 01/02, so the real February invoice is not double counted.\n\nIntercompany: Halcyon UK pays EUR 20,000 on behalf of Halcyon GmbH. The UK clerk enters one line: Company = DE, Account type Vendor, account V-DE-0310 (the German supplier), offset = the UK bank account. Posting creates a UK voucher (debit Due from DE, credit Bank) and, through journal GJ-IC, a German voucher (debit Vendor V-DE-0310, credit Due to UK). Lena finds it with Related vouchers.",
      },
      learnLinks: [
        { title: 'Training: Use cases for periodic journals', url: U.trPeriodic },
        { title: 'Post periodic journals', url: U.postPeriodic },
        { title: 'Reverse journal posting', url: U.reverse },
        { title: 'Training: Reverse journal posting', url: U.trReverse },
        { title: "Troubleshoot: Can't reverse a transaction", url: U.cantReverse },
        { title: 'Intercompany accounting setup', url: U.icSetup },
        { title: 'Training: Set up intercompany accounting', url: U.trIcSetup },
        { title: 'Training: Post intercompany journals', url: U.trIcPost },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 1.3.1 Journal names and vouchers
    {
      id: 'a2-001',
      kind: 'mcq',
      objectiveId: '1.3.1',
      tier: 1,
      prompt: 'Which journal type must a journal name have so that it can be used on the General journals page?',
      options: ['Daily', 'Periodic', 'Allocation', 'Approval'],
      answer: [0],
      explanation:
        'The Daily journal type is used for general journal transactions. Periodic is for recurring journals stored on the Periodic journals page, Allocation journals are system-generated from allocation rules, and Approval is used to post approved vendor invoices.',
      source: U.journalTypes,
    },
    {
      id: 'a2-002',
      kind: 'mcq',
      objectiveId: '1.3.1',
      tier: 2,
      prompt:
        'Tomás wants each new journal line to get a new voucher number automatically, but only once the debits and credits entered so far balance. Which New voucher setting should he use?',
      options: ['In connection with balance', 'Manual', 'One voucher number only', 'Number allocation at posting'],
      answer: [0],
      explanation:
        'In connection with balance keeps the same voucher number until the amounts balance, then takes the next number from the sequence. Manual makes the user type the number, One voucher number only puts every line on one voucher, and Number allocation at posting is a separate option that only delays when the final number is assigned.',
      source: U.trVoucher,
    },
    {
      id: 'a2-003',
      kind: 'mcq',
      objectiveId: '1.3.1',
      tier: 3,
      prompt:
        'Halcyon wants to post its IFRS adjustments separately from the local statutory books, using a dedicated journal name GJ-IFRS. After creating GJ-IFRS on the Current layer, the consultant realises it should be on Custom 1. What should happen? (Choose two.)',
      options: [
        'Create a new journal name assigned to Custom 1, because the posting layer cannot be changed once the journal name is created.',
        'Edit the Posting layer field on GJ-IFRS and save; existing journals follow automatically.',
        'Use one of the seven Custom layers for the IFRS framework.',
        'Use the Tax layer, because Custom layers are reserved for Microsoft.',
        'Change the layer on each journal header after it is saved.',
      ],
      answer: [0, 2],
      explanation:
        'Each journal name is assigned to one posting layer that cannot be changed after creation, so a new journal name is needed. Custom 1 to Custom 7 exist for other reporting frameworks such as IFRS. The Tax layer is meant for tax-related transactions, and the layer is not edited on journal headers.',
      source: U.trSetup,
    },
    {
      id: 'a2-004',
      kind: 'form',
      objectiveId: '1.3.1',
      tier: 2,
      prompt:
        'Two clerks posted different-dated entries with the same voucher number. Halcyon wants the system to stop any voucher number being reused with a different transaction date. Which field do you change?',
      form: {
        navPath: 'General ledger > Ledger setup > General ledger parameters',
        title: 'General ledger parameters',
        actions: [],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'general_check_voucher', label: 'Check for voucher used', type: 'lookup' },
              { id: 'general_check_continuous', label: 'Check continuous numbers', type: 'toggle' },
              { id: 'general_abort_error_account', label: 'Interrupt in case of error account', type: 'toggle' },
              { id: 'general_max_rounding_difference_mst', label: 'Maximum penny difference', type: 'number' },
              { id: 'general_allow_multiple_transactions_within_one_voucher', label: 'Allow multiple transactions within one voucher', type: 'toggle' },
            ],
          },
          {
            name: 'Batch transfer rules',
            fields: [
              { id: 'rule_type', label: 'Rule type', type: 'lookup' },
              { id: 'source_document_type', label: 'Source document type', type: 'text' },
              { id: 'transfer_mode', label: 'Transfer mode', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['general_check_voucher'],
      explanation:
        'Check for voucher used set to Reject duplicate prevents the same voucher number being used with different transaction dates. Allow multiple transactions within one voucher is the One voucher switch, Check continuous numbers looks for gaps rather than reuse, and Transfer mode only controls how subledger entries are transferred.',
      source: U.trJournals,
    },
    {
      id: 'a2-005',
      kind: 'form',
      objectiveId: '1.3.1',
      tier: 3,
      prompt:
        'Halcyon US posts thousands of vouchers daily and has no legal need for gap-free numbering. Journal entry feels slow because a voucher number is fetched for every line. On the journal name, which setting assigns a temporary number at entry and the real voucher number only when posting?',
      form: {
        navPath: 'General ledger > Journal setup > Journal names',
        title: 'Journal names',
        actions: ['New', 'Delete', 'Journal control', 'Posting restrictions'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'ledger_journal_name_journal_name', label: 'Name', type: 'text', value: 'GJ-US' },
              { id: 'ledger_journal_name_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'journal_type_journal_type', label: 'Journal type', type: 'lookup', value: 'Daily' },
              { id: 'voucher_number_number_sequence_table', label: 'Voucher series', type: 'lookup', group: 'Voucher number' },
              { id: 'voucher_number_new_voucher', label: 'New voucher', type: 'lookup', group: 'Voucher number' },
              { id: 'voucher_number_voucher_allocated_at_posting', label: 'Number allocation at posting', type: 'toggle', group: 'Voucher number' },
              { id: 'offset_account', label: 'Offset account', type: 'lookup', group: 'Offset account proposal' },
              { id: 'posting_detail_summary', label: 'Detail level', type: 'lookup', group: 'Posting' },
              { id: 'posting_current_operations_tax', label: 'Posting layer', type: 'lookup', group: 'Posting' },
              { id: 'currency_currency_code', label: 'Currency', type: 'text', group: 'Currency' },
            ],
          },
        ],
      },
      answer: ['voucher_number_voucher_allocated_at_posting'],
      explanation:
        'Number allocation at posting gives a temporary voucher number during entry and allocates the real sequence numbers at posting, which helps entry performance. Changing New voucher alters how lines are grouped into vouchers, not when numbers are fetched, and Voucher series only picks the number sequence.',
      source: U.trVoucher,
    },
    {
      id: 'a2-006',
      kind: 'match',
      objectiveId: '1.3.1',
      tier: 1,
      prompt: 'Match each Journal names setting to what it controls.',
      pairs: [
        { left: 'Journal type', right: 'Where in the system the journal name can be used' },
        { left: 'Voucher series', right: 'The number sequence used for voucher numbers' },
        { left: 'Detail level', right: 'Whether lines post separately or are summarised' },
        { left: 'Posting layer', right: 'Which of the ten ledger layers the journal posts to' },
        { left: 'Offset account', right: 'Default balancing account for new lines' },
      ],
      explanation:
        'Journal type determines where a name is used (for example Daily or Periodic), Voucher series links the number sequence, Detail level chooses Details or Summary, and Posting layer picks Current, Operations, Tax or Custom 1-7. Default values such as the offset account save typing on each line.',
      source: U.trSetup,
    },
    {
      id: 'a2-007',
      kind: 'bucket',
      objectiveId: '1.3.1',
      tier: 3,
      prompt:
        'Halcyon is deciding where it really needs One voucher. Sort each scenario by whether Microsoft treats One voucher as a valid need or recommends an alternative.',
      buckets: ['One voucher is a valid need', 'Use an alternative'],
      cards: [
        { text: 'Bills of exchange moving a balance between AR ledger accounts', bucket: 'One voucher is a valid need' },
        { text: 'Promissory notes', bucket: 'One voucher is a valid need' },
        { text: 'One bank withdrawal that pays several vendors', bucket: 'One voucher is a valid need' },
        { text: 'Grouping bank statement lines so auditors see them together', bucket: 'Use an alternative' },
        { text: 'Settling several unposted payments against one invoice', bucket: 'Use an alternative' },
        { text: 'Grouping all transactions from one business event by voucher number', bucket: 'Use an alternative' },
      ],
      explanation:
        'Bills of exchange, promissory notes and a single withdrawal covering several vendor payments are listed as scenarios where One voucher is appropriate. For grouping, Microsoft says the voucher number must never be used; use the journal batch number or document number. Multiple unposted payments against one invoice are now supported without One voucher.',
      source: U.oneVoucher,
    },

    // ================================================= 1.3.8 Default descriptions
    {
      id: 'a2-008',
      kind: 'mcq',
      objectiveId: '1.3.8',
      tier: 1,
      prompt: 'In a default description for customer invoices, what does the variable %2 insert?',
      options: ['The invoice number', 'The transaction date', 'The customer account number', 'The voucher number'],
      answer: [0],
      explanation:
        '%2 adds the identifier of the document being posted, which for invoices is the invoice number. %1 adds the transaction date and %3 adds the related identifier, which for invoices is the customer account. There is no standard variable for the voucher number in this list.',
      source: U.defaultDesc,
    },
    {
      id: 'a2-009',
      kind: 'form',
      objectiveId: '1.3.8',
      tier: 2,
      prompt:
        'Halcyon Germany wants German-language text on automatically posted vendor payments, while the UK keeps English. On the new default description record, which field makes the text apply only to German?',
      form: {
        navPath: 'Organization administration > Setup > Default descriptions',
        title: 'Default descriptions',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'description', label: 'Description', type: 'lookup', value: 'Vendor - payment' },
              { id: 'language_id', label: 'Language', type: 'text' },
              { id: 'transaction_text', label: 'Text', type: 'text' },
            ],
          },
          {
            name: 'Parameters',
            fields: [
              { id: 'transaction_text_parameter_setup_reference_table_label', label: 'Reference table', type: 'text' },
              { id: 'transaction_text_parameter_setup_reference_field_label', label: 'Reference field', type: 'text' },
            ],
          },
        ],
      },
      answer: ['language_id'],
      explanation:
        'Each default description is defined for one language, so setting Language to de makes the German text apply to German. Description selects the transaction type, Text holds the wording and variables, and the Parameters FastTab adds extra field data, none of which controls the language.',
      source: U.defaultDesc,
    },
    {
      id: 'a2-010',
      kind: 'form',
      objectiveId: '1.3.8',
      tier: 3,
      prompt:
        'The auditors want the customer invoice ledger text to include a value from another field on the invoice, not just date, invoice number and customer account. Customer invoices support extra text. Where do you add it?',
      form: {
        navPath: 'Organization administration > Setup > Default descriptions',
        title: 'Default descriptions',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'description', label: 'Description', type: 'lookup', value: 'Customer - invoice' },
              { id: 'language_id', label: 'Language', type: 'text', value: 'en-gb' },
              { id: 'transaction_text', label: 'Text', type: 'text' },
            ],
          },
          {
            name: 'Parameters',
            fields: [
              { id: 'parameter_add', label: 'Add', type: 'button' },
              { id: 'transaction_text_parameter_setup_reference_table_label', label: 'Reference table', type: 'text' },
              { id: 'transaction_text_parameter_setup_reference_field_label', label: 'Reference field', type: 'text' },
            ],
          },
        ],
      },
      answer: ['parameter_add', 'transaction_text_parameter_setup_reference_table_label', 'transaction_text_parameter_setup_reference_field_label'],
      explanation:
        'On the Parameters FastTab you select Add, then pick the Reference table and Reference field that supply the extra data; any of these starts the right setup. The Text field only accepts free text and the %1, %2 and %3 variables, and Language or Description do not pull in other fields.',
      source: U.defaultDesc,
    },
    {
      id: 'a2-011',
      kind: 'sequence',
      objectiveId: '1.3.8',
      tier: 1,
      prompt: 'Put the steps to set up a default description in order.',
      steps: [
        'Go to Organization administration > Setup > Default descriptions.',
        'On the Action Pane, select New.',
        'In the Description field, select the transaction type.',
        'In the Language field, select the language.',
        'In the Text field, enter the text and any %1, %2 or %3 variables.',
      ],
      explanation:
        'You open the Default descriptions page, create a record, choose which transaction type it describes and which language it is for, and then write the text using free text and variables.',
      source: U.defaultDesc,
    },
    {
      id: 'a2-012',
      kind: 'match',
      objectiveId: '1.3.8',
      tier: 2,
      prompt: 'Match each feature to the problem it solves at Halcyon.',
      pairs: [
        { left: 'Default descriptions', right: 'Meaningful text on automatically posted invoices and payments' },
        { left: 'Journal descriptions', right: 'Reusable text that clerks pick when typing journal lines' },
        { left: 'Financial reasons (reason codes)', right: 'Standard codes explaining why an adjustment or reversal was made' },
        { left: '%1 variable', right: 'Adds the transaction date to the text' },
        { left: '%3 variable', right: 'Adds the related identifier, such as the customer account' },
      ],
      explanation:
        'Default descriptions apply to automatic postings, while journal descriptions store reusable text for manual entry and are shared across subledgers. Financial reason codes give management and auditors standard reasons to analyse. %1 is the date and %3 the related identifier.',
      source: U.trSetup,
    },
    {
      id: 'a2-013',
      kind: 'mcq',
      objectiveId: '1.3.8',
      tier: 3,
      prompt:
        'A Halcyon controller sets up the default description Text as "Payment %2 to %3" for vendor payments in en-gb. US users, whose language is en-us, report that their vendor payment ledger entries still lack this text. What is the most likely cause?',
      options: [
        'Default descriptions are language-specific, so an en-us record is also needed.',
        'Vendor payments do not support default descriptions.',
        'The %3 variable is only valid for customer transactions.',
        'Default descriptions apply only to manual general journal lines.',
      ],
      answer: [0],
      explanation:
        'Each default description is created for a specific language, so a separate en-us record is required. Vendor payments are a supported transaction type, %3 is a generic related identifier, and default descriptions are specifically for automatic postings, not manual journal lines.',
      source: U.defaultDesc,
    },

    // ================================================= 1.3.2 Journal controls and posting restrictions
    {
      id: 'a2-014',
      kind: 'mcq',
      objectiveId: '1.3.2',
      tier: 1,
      prompt:
        'On the journal control for a journal name, which account types allow you to restrict the valid segment values (financial dimensions)? (Choose two.)',
      options: ['Ledger', 'All', 'Bank', 'Customer', 'Fixed assets'],
      answer: [0, 1],
      explanation:
        'Only the Ledger and All account types let you define which segment values are valid. Bank, Customer and Fixed assets can be allowed or disallowed as account types, but you cannot restrict their dimension segments in journal control.',
      source: U.trJournalControls,
    },
    {
      id: 'a2-015',
      kind: 'mcq',
      objectiveId: '1.3.2',
      tier: 3,
      prompt:
        'Halcyon has two account structures, HAL-BS (100000-399999) and HAL-PL (400000-999999). On GJ-ADJ, journal control limits HAL-PL main accounts to 600000-699999. A clerk still posts to balance sheet account 230100 using GJ-ADJ. Why?',
      options: [
        'Journal control restrictions apply per account structure; HAL-BS has no restriction, so all its values remain allowed.',
        'Journal control is checked only when the journal is approved through workflow.',
        'Main account 230100 is a Total account, which bypasses journal control.',
        'Journal control only restricts the offset account, not the account.',
      ],
      answer: [0],
      explanation:
        'Restrictions apply to the structure you set them on; with no rows for HAL-BS, every value there is allowed because journal control is open by default. You must add restrictions for every structure on the ledger. Journal control is checked at posting regardless of workflow, and Total accounts cannot be posted to at all.',
      source: U.advRulesJournals,
    },
    {
      id: 'a2-016',
      kind: 'form',
      objectiveId: '1.3.2',
      tier: 2,
      prompt:
        'Tomás wants the GJ-BANK journal to accept only bank account postings in company HAL. On the Journal control page, which field do you set?',
      form: {
        navPath: 'General ledger > Journal setup > Journal names > Journal control',
        title: 'Journal control',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'group_journal_name', label: 'Journal name', type: 'text', value: 'GJ-BANK' },
              { id: 'group_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'Which account types can be posted?',
            fields: [
              { id: 'journal_company_id', label: 'Company accounts', type: 'text', value: 'HAL' },
              { id: 'account_type', label: 'Account type', type: 'lookup', value: 'All' },
            ],
          },
          {
            name: 'Which segment values are valid for this journal?',
            fields: [
              { id: 'ledger_company_id', label: 'Company accounts', type: 'text' },
              { id: 'dimension_hierarchy', label: 'Account structure', type: 'lookup' },
              { id: 'dimension_attribute', label: 'Segment', type: 'text' },
              { id: 'range_from', label: 'From value', type: 'text' },
              { id: 'range_to', label: 'To value', type: 'text' },
            ],
          },
        ],
      },
      answer: ['account_type'],
      explanation:
        'Changing the account type from All to Bank on the Which account types can be posted FastTab restricts the journal to bank accounts for company HAL. Company accounts is already HAL, and the segment value fields restrict dimension values, which only works for Ledger or All types.',
      source: U.trJournalControls,
    },
    {
      id: 'a2-017',
      kind: 'form',
      objectiveId: '1.3.2',
      tier: 2,
      prompt:
        'Members of the AP-CLERKS user group should be able to post only GJ-ACCR journals that they created themselves. On the Journal names page, which action opens the setting you need?',
      form: {
        navPath: 'General ledger > Journal setup > Journal names',
        title: 'Journal names',
        actions: ['New', 'Delete', 'Journal control', 'Posting restrictions'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'ledger_journal_name_journal_name', label: 'Name', type: 'text', value: 'GJ-ACCR' },
              { id: 'ledger_journal_name_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'journal_type_journal_type', label: 'Journal type', type: 'lookup' },
              { id: 'approval_approve_active', label: 'Active', type: 'toggle', group: 'Approval' },
              { id: 'approval_approve_group_id', label: 'Approve', type: 'text', group: 'Approval' },
              { id: 'blocking_block_user_group_id', label: 'Private for user group', type: 'text', group: 'Blocking' },
            ],
          },
        ],
      },
      answer: ['action:Posting restrictions'],
      explanation:
        'Posting restrictions, set By user group, limits members of the selected group to posting only journals they created. Journal control limits accounts and segments, not who posts. Private for user group restricts which group can use the journal, and the Approval section sets up manual approval.',
      source: U.advRulesJournals,
    },
    {
      id: 'a2-018',
      kind: 'sequence',
      objectiveId: '1.3.2',
      tier: 2,
      prompt: 'Put the steps to restrict GJ-ADJ to main accounts 600000-699999 in the correct order.',
      steps: [
        'Go to General ledger > Journal setup > Journal names and select GJ-ADJ.',
        'On the Action Pane, select Journal control.',
        'On Which account types can be posted, select Add and choose the company and Ledger type.',
        'On Which segment values are valid for this journal, select Add and choose the account structure.',
        'Select the MainAccount segment.',
        'Enter From value 600000 and To value 699999.',
      ],
      explanation:
        'Journal control is opened from the selected journal name. You first define which account types are allowed, then add segment restrictions for a specific account structure, choose the segment and give the range of valid values.',
      source: U.advRulesJournals,
    },
    {
      id: 'a2-019',
      kind: 'bucket',
      objectiveId: '1.3.2',
      tier: 2,
      prompt: 'Sort each requirement into the journal name feature that meets it.',
      buckets: ['Journal control', 'Posting restrictions'],
      cards: [
        { text: 'The customer payment journal accepts only customer accounts', bucket: 'Journal control' },
        { text: 'Only cost centres CC100-CC300 can be used on GJ-PROD', bucket: 'Journal control' },
        { text: 'Only company HAL can be posted from this journal', bucket: 'Journal control' },
        { text: 'AR clerks may post only journals they entered', bucket: 'Posting restrictions' },
        { text: 'Restrict posting rights by individual user', bucket: 'Posting restrictions' },
        { text: 'Choose By user group or By user', bucket: 'Posting restrictions' },
      ],
      explanation:
        'Journal control restricts what can be posted: companies, account types and segment values. Posting restrictions restrict who can post, letting restricted users or groups post only the journals they created.',
      source: U.trSetup,
    },
    {
      id: 'a2-020',
      kind: 'match',
      objectiveId: '1.3.2',
      tier: 3,
      prompt:
        'The AR manager is in the AR user group, which has a posting restriction on AR journals. Match each situation to the outcome.',
      pairs: [
        { left: 'AR manager posts a journal she created', right: 'Allowed' },
        { left: 'AR manager posts a journal created by an AR clerk', right: 'Blocked while her restriction applies' },
        { left: 'Controller, not assigned to any restriction, posts any AR journal', right: 'Allowed for all journals of that name' },
        { left: 'Accounting manager clears the AR manager restriction', right: 'She can now post all AR journals' },
      ],
      explanation:
        'Users under a posting restriction can post only journals they created themselves. Users not assigned to any restriction can post all journals for that journal name, so clearing the AR manager restriction gives her full posting rights.',
      source: U.trSetup,
    },

    // ================================================= 1.3.3 Approvals and workflows
    {
      id: 'a2-021',
      kind: 'mcq',
      objectiveId: '1.3.3',
      tier: 1,
      prompt: 'Which workflow type do you create on the General ledger workflows page to approve general journals?',
      options: [
        'Ledger daily journal workflow',
        'Vendor invoice workflow',
        'Periodic journal workflow',
        'Journal approval rule',
      ],
      answer: [0],
      explanation:
        'General journals use the Ledger daily journal workflow type. Vendor invoice workflows live in Accounts payable, and other journal workflows are created in their own modules. The other names are not standard workflow types.',
      source: U.trApprovals,
    },
    {
      id: 'a2-022',
      kind: 'mcq',
      objectiveId: '1.3.3',
      tier: 3,
      prompt:
        'Halcyon wants every general journal over GBP 10,000 total debits to be approved by the controller, smaller journals by a supervisor, and nobody should approve their own submission. Which actions meet these requirements? (Choose two.)',
      options: [
        'Create a Ledger daily journal workflow with conditions on total debit amount and attach it to the journal name.',
        'Set Disallow approval by submitter to Yes in workflow parameters.',
        'Turn on manual approval and also select the workflow on the same journal name.',
        'Set a posting restriction By user group for the controller.',
        'Use journal control to block amounts over GBP 10,000.',
      ],
      answer: [0, 1],
      explanation:
        'A workflow can route by materiality, for example on total debit amount, and Disallow approval by submitter stops self-approval. Manual and workflow approval cannot both be used on the same journal name, posting restrictions limit who posts rather than adding approval, and journal control restricts accounts, not amounts.',
      source: U.wfApproval,
    },
    {
      id: 'a2-023',
      kind: 'form',
      objectiveId: '1.3.3',
      tier: 2,
      prompt:
        'Halcyon wants simple manual approval on GJ-CORR: the APPROVERS user group must approve before posting, without a workflow. After turning on Active in the Approval section, which field do you set next?',
      form: {
        navPath: 'General ledger > Journal setup > Journal names',
        title: 'Journal names',
        actions: ['New', 'Delete', 'Journal control', 'Posting restrictions'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'ledger_journal_name_journal_name', label: 'Name', type: 'text', value: 'GJ-CORR' },
              { id: 'ledger_journal_name_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'journal_type_journal_type', label: 'Journal type', type: 'lookup' },
              { id: 'approval_approve_active', label: 'Active', type: 'toggle', value: 'Yes', group: 'Approval' },
              { id: 'approval_approve_group_id', label: 'Approve', type: 'text', group: 'Approval' },
              { id: 'approval_workflow_workflow_approval', label: 'Approval workflow', type: 'toggle', group: 'Approval workflow' },
              { id: 'approval_workflow_configuration', label: 'Workflow', type: 'text', group: 'Approval workflow' },
              { id: 'blocking_block_user_group_id', label: 'Private for user group', type: 'text', group: 'Blocking' },
            ],
          },
        ],
      },
      answer: ['approval_approve_group_id'],
      explanation:
        'For manual approval, Active is on, Approval workflow stays off, and the Approve field holds the user group that can approve. The Workflow field is only used with workflow approval, and Private for user group controls who can use the journal, not who approves it.',
      source: U.trApprovals,
    },
    {
      id: 'a2-024',
      kind: 'sequence',
      objectiveId: '1.3.3',
      tier: 2,
      prompt: 'Put the steps to set up and use workflow approval for general journals in order.',
      steps: [
        'Go to General ledger > Journal setup > General ledger workflows and select New.',
        'Choose the Ledger daily journal workflow type and design the approval steps.',
        'Activate the workflow.',
        'On the journal name, turn on Approval workflow and select the workflow.',
        'Create a journal with that name and select Workflow > Submit.',
        'After approval, post the journal.',
      ],
      explanation:
        'The workflow must exist and be active before it can be selected on the journal name. Journals created with that name then show a Workflow button for submitting, and posting follows approval.',
      source: U.trApprovals,
    },
    {
      id: 'a2-025',
      kind: 'sequence',
      objectiveId: '1.3.3',
      tier: 1,
      prompt: 'With manual approval active on a journal name, put the life of a journal in order.',
      steps: [
        'The clerk creates the journal and enters lines.',
        'The clerk selects Approval > Report as ready.',
        'The approver reviews the journal.',
        'The approver approves it.',
        'The journal is posted.',
      ],
      explanation:
        'Manual approval adds an Approval menu. The journal must be reported as ready before an approver from the selected user group can approve or reject it, and only approved journals can be posted.',
      source: U.trApprovals,
    },
    {
      id: 'a2-026',
      kind: 'match',
      objectiveId: '1.3.3',
      tier: 3,
      prompt: 'Match each Halcyon journal requirement to the right approval setup.',
      pairs: [
        { left: 'Petty adjustments the same clerk may enter and post', right: 'No approval' },
        { left: 'A fixed group of reviewers approves, no routing rules', right: 'Manual approval with an Approve user group' },
        { left: 'Route by amount to different approvers with escalation', right: 'Workflow approval' },
        { left: 'Journal stuck in workflow with Unrecoverable status', right: 'Feature: Resetting the workflow status for journals' },
      ],
      explanation:
        'No approval lets the same user create and post. Manual approval uses a single user group, while workflow approval supports conditional routing such as materiality limits. A journal in Unrecoverable workflow status can be recalled after enabling the Resetting the workflow status for journals feature.',
      source: U.gjProcessing,
    },

    // ================================================= 1.3.9 Create, validate and post journal entries
    {
      id: 'a2-027',
      kind: 'mcq',
      objectiveId: '1.3.9',
      tier: 1,
      prompt: 'What is the difference between Validate and Simulate posting on a general journal?',
      options: [
        'Validate tests specific error conditions; Simulate posting runs all posting processes without posting.',
        'Validate posts the journal to a test layer; Simulate posting checks only balances.',
        'They are identical; Simulate posting is just the batch version.',
        'Simulate posting is only available for journals in workflow.',
      ],
      answer: [0],
      explanation:
        'Validate checks for specific errors, while Simulate posting executes the same processes as a real posting without committing anything, so it finds more problems. It is not the batch version; in fact simulate posting is not available in batch processing.',
      source: U.gjProcessing,
    },
    {
      id: 'a2-028',
      kind: 'mcq',
      objectiveId: '1.3.9',
      tier: 2,
      prompt:
        'Aisha enters a general journal line dated 15 December. The December period is On hold. What happens?',
      options: [
        'An error says the date cannot be used, because the fiscal period is determined from the line date.',
        'The line posts into January automatically.',
        'The line posts, but on the Operations layer.',
        'The line is saved and silently skipped at posting.',
      ],
      answer: [0],
      explanation:
        'Finance works out the fiscal period from the date on the line, and if the period is closed or on hold you get an error and must use a different date. The system does not move dates or layers for you.',
      source: U.trProcessEntry,
    },
    {
      id: 'a2-029',
      kind: 'sequence',
      objectiveId: '1.3.9',
      tier: 1,
      prompt: 'Put the steps to create and post a general journal in order.',
      steps: [
        'Go to General ledger > Journal entries > General journals and select New.',
        'Select the journal Name.',
        'Select Lines.',
        'Enter the account, description, debit or credit and offset account.',
        'Select Validate.',
        'Select Post.',
      ],
      explanation:
        'A journal header with a journal name comes first, because the name supplies defaults and controls. Lines are entered next, validated to catch errors, and finally posted.',
      source: U.createValidate,
    },
    {
      id: 'a2-030',
      kind: 'sequence',
      objectiveId: '1.3.9',
      tier: 2,
      prompt: 'Aisha must load and post the January accrual lines from Excel. Put the steps in order.',
      steps: [
        'Create the general journal header with journal name GJ-ACCR.',
        'Select Open lines in Excel and choose the Ledger journal lines template.',
        'Add the lines in the Excel workbook.',
        'Select Publish in the Excel add-in.',
        'Back in Finance, open the lines, validate and post.',
      ],
      explanation:
        'You create the journal first, then Open lines in Excel shows the available templates. Lines are entered and published from Excel, which validates them against the journal rules; posting is done in Finance.',
      source: U.openLinesExcel,
    },
    {
      id: 'a2-031',
      kind: 'form',
      objectiveId: '1.3.9',
      tier: 2,
      prompt:
        'Before posting, Tomás wants to run every process that posting runs, including tax and dimension checks, without actually posting. Which action do you use?',
      form: {
        navPath: 'General ledger > Journal entries > General journals > Lines',
        title: 'Journal voucher',
        actions: ['New', 'Delete', 'Post', 'Post in batch', 'Validate', 'Validate voucher only', 'Simulate posting', 'Reverse entire journal'],
        tabs: [
          {
            name: 'List',
            fields: [
              { id: 'ledger_journal_trans_trans_date', label: 'Date', type: 'date' },
              { id: 'ledger_journal_trans_voucher', label: 'Voucher', type: 'text' },
              { id: 'ledger_journal_trans_account_num', label: 'Account', type: 'lookup' },
              { id: 'ledger_journal_trans_amount_cur_debit', label: 'Debit', type: 'number' },
              { id: 'ledger_journal_trans_amount_cur_credit', label: 'Credit', type: 'number' },
              { id: 'ledger_journal_trans_offset_account', label: 'Offset account', type: 'lookup' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'reversing_group_reverse_entry', label: 'Reversing entry', type: 'toggle', group: 'Posting' },
              { id: 'reversing_group_reverse_date', label: 'Reversing date', type: 'date', group: 'Posting' },
            ],
          },
        ],
      },
      answer: ['action:Simulate posting'],
      explanation:
        'Simulate posting, found on the Validate menu, runs all posting processes without posting so errors can be fixed first. Validate only checks specific error conditions, and Post or Post in batch would actually commit the entries.',
      source: U.gjProcessing,
    },
    {
      id: 'a2-032',
      kind: 'form',
      objectiveId: '1.3.9',
      tier: 3,
      prompt:
        'Each month Halcyon records loan interest of GBP 350 (debit Interest expense, credit Interest payable). Tomás wants clerks to load the same accounts AND amounts with one click in any journal, without a periodic journal. After entering the voucher once, which line function do you use so it can be reused?',
      form: {
        navPath: 'General ledger > Journal entries > General journals > Lines',
        title: 'Journal voucher',
        actions: ['New', 'Delete', 'Post', 'Validate', 'Delete journal lines', 'Load ledger transactions'],
        tabs: [
          {
            name: 'List',
            fields: [
              { id: 'save_voucher_template', label: 'Save voucher template', type: 'button' },
              { id: 'select_voucher_template', label: 'Select voucher template', type: 'button' },
              { id: 'ledger_journal_trans_trans_date', label: 'Date', type: 'date' },
              { id: 'ledger_journal_trans_account_num', label: 'Account', type: 'lookup' },
              { id: 'ledger_journal_trans_txt', label: 'Description', type: 'text', value: 'Loan interest' },
              { id: 'ledger_journal_trans_amount_cur_debit', label: 'Debit', type: 'number', value: '350.00' },
              { id: 'ledger_journal_trans_amount_cur_credit', label: 'Credit', type: 'number' },
              { id: 'ledger_journal_trans_offset_account', label: 'Offset account', type: 'lookup' },
              { id: 'ledger_journal_trans_currency_code', label: 'Currency', type: 'text', value: 'GBP' },
            ],
          },
        ],
      },
      answer: ['save_voucher_template'],
      explanation:
        'Saving the voucher as a template of type Amount stores the accounts and actual amounts, and later clerks use Select voucher template to load them. Select voucher template is for using an existing template, Load ledger transactions copies posted transactions, and Delete journal lines removes lines.',
      source: U.trVoucherTemplates,
    },
    {
      id: 'a2-033',
      kind: 'bucket',
      objectiveId: '1.3.9',
      tier: 3,
      prompt: 'Sort each statement about general journals as true or false.',
      buckets: ['True', 'False'],
      cards: [
        { text: 'Lines can be changed until the journal is posted', bucket: 'True' },
        { text: 'A general journal line can post to a Project or Fixed asset account', bucket: 'True' },
        { text: 'The Global general journal lets you enter journals for other legal entities without switching company', bucket: 'True' },
        { text: 'A Percent voucher template needs several lines with the same voucher', bucket: 'True' },
        { text: 'The journal name can be changed at any time before posting', bucket: 'False' },
        { text: 'Posted ledger transactions can be deleted if they were entered by mistake', bucket: 'False' },
        { text: 'Simulate posting can be run as a batch job', bucket: 'False' },
      ],
      explanation:
        'Journal lines stay editable until posting, general journals support Ledger, Bank, Customer, Vendor, Project and Fixed assets, and the Global general journal works across legal entities. The journal name locks once the header is saved, posted transactions cannot be deleted, and Simulate posting is not available in batch.',
      source: U.gjProcessing,
    },

    // ================================================= 1.3.6 Excel templates
    {
      id: 'a2-034',
      kind: 'mcq',
      objectiveId: '1.3.6',
      tier: 1,
      prompt:
        'On which pages is the Open lines in Excel action available for financial journal entry? (Choose two.)',
      options: ['General journal', 'Journal voucher', 'Trial balance', 'Voucher transactions', 'Main accounts'],
      answer: [0, 1],
      explanation:
        'Open lines in Excel is available on the General journal and Journal voucher pages. The trial balance and voucher transactions are inquiry pages for posted data, and main accounts are master data rather than journal lines.',
      source: U.gjProcessing,
    },
    {
      id: 'a2-035',
      kind: 'mcq',
      objectiveId: '1.3.6',
      tier: 3,
      prompt:
        'Halcyon opened the Ledger journal lines template in Excel but sees only a MainAccount column; the plant wants separate Department and CostCentre columns. What is required?',
      options: [
        'Extend DimensionCombinationEntity (or DimensionSet entity) with the dimensions, then add the new fields to the template in the Excel designer.',
        'Select a different journal name that has default dimensions.',
        'Turn on the Excel dimensions feature in Feature management.',
        'Change the account structure so that Department is the first segment.',
      ],
      answer: [0],
      explanation:
        'After installation MainAccount is the only dimension column. A developer adds dimensions to the DimensionCombinationEntity or DimensionSet entity (for example with the Add financial dimensions for OData add-in), then the fields are added to the template in the Excel designer. Journal name defaults and segment order do not create columns, and there is no such feature flag.',
      source: U.excelDims,
    },
    {
      id: 'a2-036',
      kind: 'sequence',
      objectiveId: '1.3.6',
      tier: 3,
      prompt:
        'The Department column has been added to the dimension entity. Put the steps to update the shared Ledger journal lines template in order.',
      steps: [
        'On the Document templates page, download the existing template workbook.',
        'Open it, enable editing and select Design in the Excel add-in.',
        'Select the pencil next to the journal lines table, add the Department field and select Update.',
        'Clear binding data in the add-in options and save the workbook.',
        'Upload it on the Document templates page with the original name to replace the old template.',
      ],
      explanation:
        'Shared templates live on the Document templates page. You edit the design in the add-in, add fields and update, clear the data before upload, and keep the original template name so the upload replaces the existing template instead of creating a new one.',
      source: U.excelFaq,
    },
    {
      id: 'a2-037',
      kind: 'match',
      objectiveId: '1.3.6',
      tier: 2,
      prompt: 'Match each Excel template to its supported account types.',
      pairs: [
        { left: 'Ledger journal lines', right: 'Ledger, Customer, Vendor and Bank; intercompany supported' },
        { left: 'Invoice register', right: 'Vendor with Ledger offset; no intercompany' },
        { left: 'Fixed assets journal', right: 'Asset to ledger, bank, customer or vendor; no intercompany' },
        { left: 'Customer payment journal', right: 'Customer with Ledger or Bank offset; intercompany supported' },
        { left: 'Project expense journal', right: 'Project, Ledger, Customer and Vendor; intercompany supported' },
      ],
      explanation:
        'Each template supports specific scenarios. The Ledger journal lines template is the broadest for general journals. Invoice register and fixed asset templates do not support intercompany, while payment and project expense templates do.',
      source: U.openLinesExcel,
    },
    {
      id: 'a2-038',
      kind: 'bucket',
      objectiveId: '1.3.6',
      tier: 2,
      prompt: 'Halcyon needs to enter intercompany lines from Excel. Sort each template by whether it supports intercompany.',
      buckets: ['Supports intercompany', 'No intercompany'],
      cards: [
        { text: 'Ledger journal lines', bucket: 'Supports intercompany' },
        { text: 'Invoice journal (AP)', bucket: 'Supports intercompany' },
        { text: 'Vendor payment journal', bucket: 'Supports intercompany' },
        { text: 'Customer payment journal', bucket: 'Supports intercompany' },
        { text: 'Invoice register', bucket: 'No intercompany' },
        { text: 'Fixed assets journal', bucket: 'No intercompany' },
      ],
      explanation:
        'Ledger journal lines, AP invoice journal, vendor payment and customer payment templates all support intercompany. The invoice register and fixed asset journal templates do not.',
      source: U.openLinesExcel,
    },
    {
      id: 'a2-039',
      kind: 'form',
      objectiveId: '1.3.6',
      tier: 1,
      prompt:
        'Aisha has created a general journal header and wants to enter its lines in Excel using the standard template. Which action on the General journals page does she select?',
      form: {
        navPath: 'General ledger > Journal entries > General journals',
        title: 'Journal',
        actions: ['New', 'Delete', 'Open lines in Excel', 'Lines', 'Validate', 'Post'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'journal_num', label: 'Journal batch number', type: 'text', group: 'Identification' },
              { id: 'ledger_journal_table_journal_name', label: 'Name', type: 'text', group: 'Journal' },
              { id: 'ledger_journal_table_name_2', label: 'Description', type: 'text', group: 'Journal' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'sales_tax_ledger_journal_incl_tax', label: 'Amounts include sales tax', type: 'toggle', group: 'Sales tax' },
              { id: 'fixed_exch_rate', label: 'Fixed rate', type: 'toggle', group: 'Currency' },
            ],
          },
        ],
      },
      answer: ['action:Open lines in Excel'],
      explanation:
        'Open lines in Excel shows the available templates, such as Ledger journal lines, for the selected journal. Lines opens the journal voucher page in Finance, and Validate and Post act on lines already entered.',
      source: U.openLinesExcel,
    },
    {
      id: 'a2-040',
      kind: 'mcq',
      objectiveId: '1.3.6',
      tier: 2,
      prompt: 'What happens when Aisha selects Publish in the Excel add-in for journal lines?',
      options: [
        'New and changed lines are sent to the journal and validated against its rules; posting is still done in Finance.',
        'The lines are posted to the general ledger immediately.',
        'A new journal name is created from the workbook.',
        'The workbook is saved as a new shared template.',
      ],
      answer: [0],
      explanation:
        'Publishing transfers new or updated lines into the journal and validates them against the journal setup. Users then edit or post the vouchers in Finance. Publishing does not post, create journal names or upload templates.',
      source: U.openLinesExcel,
    },

    // ================================================= 1.3.10 Batch processing
    {
      id: 'a2-041',
      kind: 'mcq',
      objectiveId: '1.3.10',
      tier: 1,
      prompt:
        'With Automatic split of large financial journals turned on, a general journal has 1,050 lines, each its own voucher. What happens when it is posted?',
      options: [
        'Posting must run in batch, and the journal is split into related journals of 1,000 and 50 lines.',
        'It posts interactively as one journal.',
        'Posting fails until the user deletes 50 lines.',
        'The system splits every voucher in half.',
      ],
      answer: [0],
      explanation:
        'Over the 1,000-line limit, interactive posting stops and the user is told to post in batch; the batch then creates a 1,000-line journal and a 50-line related journal. Vouchers are never split across journals.',
      source: U.autoSplit,
    },
    {
      id: 'a2-042',
      kind: 'mcq',
      objectiveId: '1.3.10',
      tier: 3,
      prompt:
        'Halcyon runs a nightly recurring batch job to post all approved accrual journals. Journals created during the day are being missed, and one bad voucher blocks entire journals. Which options fix both problems? (Choose two.)',
      options: ['Late selection', 'Transfer errors', 'Simulate posting', 'Number allocation at posting', 'Detail level = Summary'],
      answer: [0, 1],
      explanation:
        'Late selection runs the journal query when the batch starts, so journals created after scheduling are included. Transfer errors posts valid vouchers and moves failing ones to a new journal. Simulate posting cannot run in batch, and voucher allocation or summarisation do not affect which journals are picked or error handling.',
      source: U.postingPerf,
    },
    {
      id: 'a2-043',
      kind: 'form',
      objectiveId: '1.3.10',
      tier: 2,
      prompt:
        'Tomás wants posting to continue for valid vouchers when some vouchers in a journal fail, with the failures moved to a new journal. Which option do you turn on?',
      form: {
        navPath: 'General ledger > Journal entries > General journals > Post > Post in batch',
        title: 'Post journals',
        actions: ['Select', 'Default values'],
        tabs: [
          {
            name: 'Overview',
            fields: [
              { id: 'overview_ledger_journal_type', label: 'Journal type', type: 'lookup' },
              { id: 'overview_ledger_journal_id', label: 'Journal batch number', type: 'text' },
              { id: 'late_selection', label: 'Late selection', type: 'toggle' },
              { id: 'transfer_errors', label: 'Transfer errors', type: 'toggle' },
            ],
          },
          {
            name: '',
            fields: [
              { id: 'ok', label: 'OK', type: 'button' },
            ],
          },
        ],
      },
      answer: ['transfer_errors'],
      explanation:
        'Transfer errors lets valid vouchers post and moves vouchers that fail into a new journal; without it the whole journal fails. Late selection only changes when the journal query runs, and Select picks which journals are posted.',
      source: U.postingPerf,
    },
    {
      id: 'a2-044',
      kind: 'sequence',
      objectiveId: '1.3.10',
      tier: 2,
      prompt: 'Put the steps to set up a recurring nightly posting job for accrual journals in order.',
      steps: [
        'Open the Post journals dialog for posting in batch.',
        'Select Select and set the query to journal name GJ-ACCR and approved journals.',
        'Turn on Late selection.',
        'Turn on Transfer errors.',
        'Under Run in the background set Batch processing to Yes and define the recurrence.',
        'Select OK to schedule the batch job.',
      ],
      explanation:
        'You define which journals to post with the query, then use Late selection so the query runs each time the job starts, Transfer errors so bad vouchers do not block posting, and finally schedule the recurring batch job.',
      source: U.postingPerf,
    },
    {
      id: 'a2-045',
      kind: 'match',
      objectiveId: '1.3.10',
      tier: 2,
      prompt: 'Match each batch transfer rule setting to its meaning.',
      pairs: [
        { left: 'Asynchronous', right: 'Transfers subledger entries to the ledger as soon as possible' },
        { left: 'Scheduled batch', right: 'Transfers at a regular interval for better throughput' },
        { left: 'Synchronous', right: 'No longer supported' },
        { left: 'Summarize account entries', right: 'Combines entries with the same account, date and currency' },
        { left: 'Notification group', right: 'Users told when entries fail to transfer' },
      ],
      explanation:
        'Asynchronous is near real time and is the recommended default; Scheduled batch groups transfers on a schedule. Synchronous was removed. Summarize account entries reduces ledger rows while details stay in the subledger, and the notification group is alerted about transfer errors.',
      source: U.trBatchTransfer,
    },
    {
      id: 'a2-046',
      kind: 'bucket',
      objectiveId: '1.3.10',
      tier: 3,
      prompt: 'Sort each statement about large journal processing as true or false.',
      buckets: ['True', 'False'],
      cards: [
        { text: 'A voucher with 2,000 lines stays in one journal during autosplit', bucket: 'True' },
        { text: 'Autosplit replaces the Lines limit on the journal name with a global limit of 1,000', bucket: 'True' },
        { text: 'Reversing one split journal reverses all related journals', bucket: 'True' },
        { text: 'Stuck subledger entries can be found on Subledger journal entries not yet transferred', bucket: 'True' },
        { text: 'Simulate posting respects the 1,000-line split', bucket: 'False' },
        { text: 'Batch processing can be switched off for an autosplit posting', bucket: 'False' },
        { text: 'Asynchronous transfer mode is not recommended by Microsoft', bucket: 'False' },
      ],
      explanation:
        'Vouchers are never split, autosplit hides the per-journal Lines limit in favour of a global 1,000-line limit, and reversing a split journal reverses its related journals. Simulate posting skips the split check and runs on all lines, batch processing cannot be disabled for the split posting, and Microsoft recommends Asynchronous transfer.',
      source: U.autoSplit,
    },

    // ================================================= 1.3.4 Periodic journals
    {
      id: 'a2-047',
      kind: 'mcq',
      objectiveId: '1.3.4',
      tier: 1,
      prompt: 'What must exist before you can create a periodic journal on the Periodic journals page?',
      options: [
        'A journal name with journal type Periodic',
        'A Ledger daily journal workflow',
        'An allocation rule',
        'A voucher template of type Percent',
      ],
      answer: [0],
      explanation:
        'The first step is a journal name of type Periodic. Workflows, allocation rules and voucher templates are separate features that are not needed to create a recurring journal.',
      source: U.trPeriodic,
    },
    {
      id: 'a2-048',
      kind: 'mcq',
      objectiveId: '1.3.4',
      tier: 2,
      prompt:
        'A periodic journal has three lines dated 2 January with Unit Days and Number of units 7. Aisha retrieves it into a general journal with To date 2 February. How many general journal lines are created?',
      options: ['15', '3', '5', '31'],
      answer: [0],
      explanation:
        'Every seventh day from 2 January up to 2 February gives five dates (2, 9, 16, 23 and 30 January). Each date gets all three lines, so 15 lines are created. Three is the number of template lines and five is the number of dates.',
      source: U.trPeriodic,
    },
    {
      id: 'a2-049',
      kind: 'mcq',
      objectiveId: '1.3.4',
      tier: 3,
      prompt:
        'Halcyon will stop renting the Leeds warehouse after March. Aisha retrieves the PJ-RENT periodic journal for the last time and wants the lines removed from the periodic journal so nobody retrieves them again by mistake. What should she select in the Period journal dialog?',
      options: [
        'Copy or move journal = Move',
        'Copy or move journal = Copy',
        'Leave To date blank',
        'Set From date for lines without a date',
      ],
      answer: [0],
      explanation:
        'Move removes the lines from the periodic journal after creating them in the general journal, while Copy (the default) keeps them for next time. To date is the cutoff for retrieval and From date only applies to lines with no date.',
      source: U.trPeriodic,
    },
    {
      id: 'a2-050',
      kind: 'sequence',
      objectiveId: '1.3.4',
      tier: 1,
      prompt: 'Put the steps to set up and use a monthly rent journal in order.',
      steps: [
        'Create journal name PJ-RENT with journal type Periodic.',
        'Go to General ledger > Periodic tasks > Periodic journals and select New.',
        'Select Lines and enter Date, account, amount, offset account, Unit = Months and Number of units = 1.',
        'Create a general journal and select Lines.',
        'Select Period journal > Retrieve journal, choose the periodic journal number and a To date.',
        'Review, approve if needed, and post the general journal.',
      ],
      explanation:
        'The Periodic journal name comes first, then the recurring lines with their unit and frequency. The lines are retrieved into a normal general journal, which is then reviewed, approved or posted.',
      source: U.postPeriodic,
    },
    {
      id: 'a2-051',
      kind: 'sequence',
      objectiveId: '1.3.4',
      tier: 2,
      prompt:
        'PJ-RENT has one line: Date 1 January, Unit Months, Number of units 1. Aisha retrieves it with To date 31 March and Copy. Order the dates of what happens.',
      steps: [
        'A line dated 1 January is created.',
        'A line dated 1 February is created.',
        'A line dated 1 March is created.',
        'The periodic line Date is updated to 1 April.',
      ],
      explanation:
        'Monthly recurrence from 1 January up to the 31 March cutoff produces three lines. Because Copy keeps the template, its Date moves to the next occurrence, 1 April, and Last date is updated.',
      source: U.trPeriodic,
    },
    {
      id: 'a2-052',
      kind: 'form',
      objectiveId: '1.3.4',
      tier: 3,
      prompt:
        'Insurance at Halcyon is paid every three months. On the periodic journal line, the Unit is already Months. Which field do you change so the line recurs quarterly?',
      form: {
        navPath: 'General ledger > Periodic tasks > Periodic journals > Lines',
        title: 'Journal voucher',
        actions: ['New', 'Delete', 'Sales tax', 'Print', 'Journal', 'Balances', 'Financial dimensions', 'Account'],
        tabs: [
          {
            name: 'Overview',
            fields: [
              { id: 'ledger_journal_trans_trans_date', label: 'Date', type: 'date' },
              { id: 'ledger_journal_trans_account_num', label: 'Account', type: 'lookup' },
              { id: 'ledger_journal_trans_amount_cur_debit', label: 'Debit', type: 'number' },
              { id: 'ledger_journal_trans_offset_account', label: 'Offset account', type: 'lookup' },
              { id: 'ledger_journal_trans_freq_code', label: 'Unit', type: 'lookup', value: 'Months' },
              { id: 'ledger_journal_trans_freq_value', label: 'Number of units', type: 'number', value: '1' },
              { id: 'ledger_journal_trans_last_transferred', label: 'Last date', type: 'date' },
            ],
          },
        ],
      },
      answer: ['ledger_journal_trans_freq_value'],
      explanation:
        'Number of units sets the frequency within the chosen Unit, so Months with 3 recurs every quarter. Date is the next posting date, and Last date records when the line was last retrieved; neither changes the interval.',
      source: U.postPeriodic,
    },

    // ================================================= 1.3.7 Reversing transactions
    {
      id: 'a2-053',
      kind: 'mcq',
      objectiveId: '1.3.7',
      tier: 1,
      prompt:
        'A posted journal reversal involves 250 voucher lines. How does Finance process the Reverse entire journal request?',
      options: [
        'In a batch process, with results in the batch job comments and history.',
        'Immediately, with a results dialog.',
        'It is refused because reversals are limited to 100 lines.',
        'It must be split manually into journals of 100 lines.',
      ],
      answer: [0],
      explanation:
        'More than 100 lines runs as a batch process, and failures are listed in the batch job history. Only reversals of 100 lines or fewer run immediately with a dialog. There is no 100-line cap.',
      source: U.reverse,
    },
    {
      id: 'a2-054',
      kind: 'mcq',
      objectiveId: '1.3.7',
      tier: 3,
      prompt:
        'Tomás tries to reverse a December journal, but December is Permanently closed and the year-end close has not run. The journal lines are ledger-only. What should he do?',
      options: [
        'Reverse entire journal, choose No to keep original dates, and enter a transaction date in an open period.',
        'Reopen December, because reversals always use the original date.',
        'Use the Voucher transactions page; it ignores period status.',
        'Reverse the vendor payment process instead.',
      ],
      answer: [0],
      explanation:
        'When the original period is closed, select No to the original dates and enter a new reversal date in an open period. A Permanently closed period cannot be reopened, reversal from Voucher transactions still respects period status, and vendor payment reversal is unrelated to a ledger journal.',
      source: U.trReverse,
    },
    {
      id: 'a2-055',
      kind: 'mcq',
      objectiveId: '1.3.7',
      tier: 3,
      prompt:
        'Aisha entered 20 accrual lines, then set Reversing entry = Yes and Reversing date = 1 Feb on the journal header. After posting, nothing was reversed. Why?',
      options: [
        'Header reversing values only default to new lines; the existing lines were not marked as reversing.',
        'Reversing entries only work in periodic journals.',
        'The reversing date must be in the same period as the original.',
        'Reversal needs the Mass reversals feature to be turned off.',
      ],
      answer: [0],
      explanation:
        'Posting looks only at the Reversing entry and Reversing date on each line. Header values are defaults for lines added later, so lines entered before the header was changed are not reversed. Reversing dates are normally in the next period, and the feature flag is unrelated.',
      source: U.reversingNotApplied,
    },
    {
      id: 'a2-056',
      kind: 'sequence',
      objectiveId: '1.3.7',
      tier: 2,
      prompt: 'Put the steps to reverse an entire posted journal in order.',
      steps: [
        'Filter on posted journals and open the Lines of the journal.',
        'Select Reverse entire journal and review the voucher count and total amount.',
        'Select Yes to use original dates, or No to enter a new one.',
        'If you selected No, enter the reversal transaction date.',
        'Enter a comment for the reversal.',
        'Select Reverse.',
      ],
      explanation:
        'Reversal starts from the posted journal lines. The dialog shows what will be reversed, asks whether to keep original dates, takes a new date if needed and a comment, and then reverses.',
      source: U.reverse,
    },
    {
      id: 'a2-057',
      kind: 'match',
      objectiveId: '1.3.7',
      tier: 2,
      prompt: 'Match each reversal problem to its cause or fix.',
      pairs: [
        { left: 'Invoice is marked for settlement', right: 'Undo the settlement first' },
        { left: 'Year-end close already run for the year', right: 'Reverse the close or post a manual correction' },
        { left: 'Journal line uses a Bank account type', right: 'Not supported by journal reversal' },
        { left: 'Vendor payment', right: 'Use the vendor payment reversal process' },
        { left: 'Second reversal attempt while one runs', right: 'Blocked: reversal is already in progress' },
      ],
      explanation:
        'Settled transactions must be unsettled first; a year-end close blocks reversal even if a period is open. Bank and Project account types are not supported by journal reversal, vendor payments have their own process, and a running reversal blocks another attempt.',
      source: U.cantReverse,
    },
    {
      id: 'a2-058',
      kind: 'form',
      objectiveId: '1.3.7',
      tier: 2,
      prompt:
        'Aisha is entering a 31 January electricity accrual that must reverse automatically on 1 February. On the journal line, which field marks the line for automatic reversal?',
      form: {
        navPath: 'General ledger > Journal entries > General journals > Lines',
        title: 'Journal voucher',
        actions: ['New', 'Delete', 'Post', 'Validate', 'Reverse entire journal'],
        tabs: [
          {
            name: 'List',
            fields: [
              { id: 'ledger_journal_trans_trans_date', label: 'Date', type: 'date', value: '1/31/2027' },
              { id: 'ledger_journal_trans_account_num', label: 'Account', type: 'lookup' },
              { id: 'ledger_journal_trans_txt', label: 'Description', type: 'text', value: 'Electricity accrual' },
              { id: 'ledger_journal_trans_amount_cur_debit', label: 'Debit', type: 'number' },
              { id: 'ledger_journal_trans_offset_account', label: 'Offset account', type: 'lookup' },
              { id: 'ledger_journal_trans_reverse_entry', label: 'Reversing entry', type: 'toggle' },
              { id: 'ledger_journal_trans_reverse_date', label: 'Reversing date', type: 'date' },
            ],
          },
        ],
      },
      answer: ['ledger_journal_trans_reverse_entry'],
      explanation:
        'Reversing entry = Yes marks the line to reverse automatically, and the Reversing date (1 February) says when. Reverse entire journal is for reversing an already-posted journal, not for scheduling an automatic reversal of new lines.',
      source: U.reversingNotApplied,
    },

    // ================================================= 1.3.5 Intercompany accounting
    {
      id: 'a2-059',
      kind: 'mcq',
      objectiveId: '1.3.5',
      tier: 1,
      prompt: 'Which main account type must the Due to and Due from intercompany accounts have?',
      options: ['Balance sheet', 'Profit and loss', 'Expense', 'Total'],
      answer: [0],
      explanation:
        'Due to and Due from accounts must be Balance sheet accounts for intercompany posting to work. They represent amounts owed between companies, not income or expense, and Total accounts cannot be posted to.',
      source: U.trIcSetup,
    },
    {
      id: 'a2-060',
      kind: 'mcq',
      objectiveId: '1.3.5',
      tier: 3,
      prompt:
        'The Intercompany accounting page has one pair: HAL UK (originating) and HAL DE (destination). Lena, working in HAL DE, enters a journal with Offset company = HAL UK. What happens, and how do you fix it?',
      options: [
        'It doesn\'t post; create the reciprocal pair with Create reciprocal relationship.',
        'It posts, because pairs work in both directions.',
        'It posts only to HAL DE, and HAL UK must enter its side manually.',
        'It doesn\'t post; Lena must switch to HAL UK and enter it there.',
      ],
      answer: [0],
      explanation:
        'Pairs are directional, based on the active company as originator. With only HAL UK as originator, a transaction started in HAL DE does not post; Create reciprocal relationship sets up the reverse pair. Switching company is a workaround, not the setup fix, and posting never happens on one side only.',
      source: U.icSetup,
    },
    {
      id: 'a2-061',
      kind: 'mcq',
      objectiveId: '1.3.5',
      tier: 2,
      prompt:
        'A HAL UK clerk posts a multi-line intercompany voucher. The German Due to account gets no department dimension. What explains this? (Choose two.)',
      options: [
        'Dimensions default from the account and offset account only on single-line intercompany vouchers.',
        'Due to and Due from accounts take fixed dimensions defined on the main accounts.',
        'Intercompany entries never carry financial dimensions.',
        'The intercompany journal name must be of type Periodic.',
        'Dimensions only default when the destination journal is approved by workflow.',
      ],
      answer: [0, 1],
      explanation:
        'Due to/Due from accounts default the fixed dimensions defined on the main accounts, and dimensions from the account and offset account default only for single-line vouchers. Intercompany entries can carry dimensions, the journal type is Daily, and workflow does not affect defaulting.',
      source: U.trIcPost,
    },
    {
      id: 'a2-062',
      kind: 'sequence',
      objectiveId: '1.3.5',
      tier: 1,
      prompt: 'Put the intercompany accounting setup steps in order.',
      steps: [
        'Create Due to and Due from main accounts of type Balance sheet.',
        'Create the intercompany journal name (type Daily) in each legal entity.',
        'On Intercompany accounting, create the originating and destination legal entity pair.',
        'Select the Due from and Due to accounts and the destination journal name.',
        'Select Create reciprocal relationship if either company can originate.',
      ],
      explanation:
        'Accounts and journal names must exist before the pair can reference them. The pair defines accounts and the destination journal, and the reciprocal relationship is added afterwards for two-way posting.',
      source: U.trIcSetup,
    },
    {
      id: 'a2-063',
      kind: 'form',
      objectiveId: '1.3.5',
      tier: 2,
      prompt:
        'Halcyon has set up HAL UK to HAL DE. Germany must also be able to originate transactions with the UK. Which action creates the reverse pair, copying the accounts across?',
      form: {
        navPath: 'General ledger > Posting setup > Intercompany accounting',
        title: 'Intercompany accounting',
        actions: ['New', 'Delete', 'Create reciprocal relationship'],
        tabs: [
          {
            name: 'Originating company',
            fields: [
              { id: 'originating_company_id', label: 'Originating company', type: 'text', value: 'HAL' },
              { id: 'originating_accounts_originating_debit_ledger_dimension', label: 'Debit account', type: 'lookup' },
              { id: 'originating_accounts_originating_credit_ledger_dimension', label: 'Credit account', type: 'lookup' },
            ],
          },
          {
            name: 'Destination company',
            fields: [
              { id: 'destination_company_id', label: 'Destination company', type: 'text', value: 'HALDE' },
              { id: 'destination_accounts_destination_debit_ledger_dimension', label: 'Debit account', type: 'lookup' },
              { id: 'destination_accounts_destination_credit_ledger_dimension', label: 'Credit account', type: 'lookup' },
              { id: 'journal_journal_name', label: 'Journal', type: 'text' },
            ],
          },
        ],
      },
      answer: ['action:Create reciprocal relationship'],
      explanation:
        'Create reciprocal relationship creates the reverse pair, copying the destination information to the originating side and vice versa. New would make you enter everything by hand, and the account fields only change the existing one-way pair.',
      source: U.icSetup,
    },
    {
      id: 'a2-064',
      kind: 'match',
      objectiveId: '1.3.5',
      tier: 2,
      prompt: 'Match each intercompany term to its meaning.',
      pairs: [
        { left: 'Due from', right: 'Receivable from another legal entity in the group' },
        { left: 'Due to', right: 'Payable to another legal entity in the group' },
        { left: 'Destination journal name', right: 'Journal used to create the automatic entry in the other company' },
        { left: 'Related vouchers', right: 'Shows the voucher created in the other company' },
        { left: 'Originating company', right: 'The active company that starts the transaction' },
      ],
      explanation:
        'Due from is the debit (receivable) and Due to the credit (payable). The destination journal name is used for the automatic entry; the originating journal is the one the user picks. Related vouchers traces the other company voucher.',
      source: U.trIcTrace,
    },
    {
      id: 'a2-065',
      kind: 'bucket',
      objectiveId: '1.3.5',
      tier: 3,
      prompt: 'Sort each statement about intercompany journals as true or false.',
      buckets: ['True', 'False'],
      cards: [
        { text: 'An intercompany entry can be started from any kind of journal', bucket: 'True' },
        { text: 'Posting creates one voucher in each company at the same time', bucket: 'True' },
        { text: 'Setup errors appear in Simulate posting and Post', bucket: 'True' },
        { text: 'The Intercompany accounting setup is shared and visible in all legal entities', bucket: 'True' },
        { text: 'The originating user must use the intercompany daily journal name', bucket: 'False' },
        { text: 'The destination company posts its side the next time it runs batch posting', bucket: 'False' },
      ],
      explanation:
        'Any journal can start an intercompany entry; the intercompany journal name is used in the other company. Both vouchers post immediately, the setup is shared across legal entities, and setup errors surface during simulate posting or posting.',
      source: U.trIcPost,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Journal name', definition: 'Setup record that defines a journal type, voucher series, posting layer, defaults, approval and controls for a specific purpose, such as accruals or intercompany.', objectiveId: '1.3.1', url: U.trSetup },
    { term: 'Journal type', definition: 'Property of a journal name that decides where it can be used, for example Daily for general journals or Periodic for recurring journals.', objectiveId: '1.3.1', url: U.journalTypes },
    { term: 'Voucher', definition: 'One balanced accounting event in a journal, identified by a voucher number from the journal name voucher series.', objectiveId: '1.3.1', url: U.trVoucher },
    { term: 'New voucher', definition: 'Journal name setting for voucher numbering: In connection with balance, Manual, or One voucher number only.', objectiveId: '1.3.1', url: U.trVoucher },
    { term: 'Posting layer', definition: 'One of ten ledger layers (Current, Operations, Tax, Custom 1-7). Each journal name has one layer that cannot be changed after creation.', objectiveId: '1.3.1', url: U.trSetup },
    { term: 'One voucher', definition: 'Entering several subledger transactions under a single voucher number. Causes issues with settlement, tax and reversal; only for specific scenarios.', objectiveId: '1.3.1', url: U.oneVoucher },
    { term: 'Journal control', definition: 'Journal name restriction on which companies, account types and segment values can be posted. Applied per account structure and checked at posting.', objectiveId: '1.3.2', url: U.advRulesJournals },
    { term: 'Posting restrictions', definition: 'Journal name setting, by user group or user, that lets restricted users post only the journals they created.', objectiveId: '1.3.2', url: U.trSetup },
    { term: 'Manual approval', definition: 'Journal approval where Active is on and an Approve user group is selected; users select Report as ready and approvers approve before posting.', objectiveId: '1.3.3', url: U.trApprovals },
    { term: 'Ledger daily journal workflow', definition: 'Workflow type created on General ledger workflows to route general journals for approval, for example by total debit amount.', objectiveId: '1.3.3', url: U.trApprovals },
    { term: 'Periodic journal', definition: 'Recurring journal of type Periodic whose lines, with Unit and Number of units, are retrieved into a general journal with Retrieve journal.', objectiveId: '1.3.4', url: U.trPeriodic },
    { term: 'Due to / Due from', definition: 'Balance sheet main accounts recording what one legal entity owes to, or is owed by, another in intercompany transactions.', objectiveId: '1.3.5', url: U.trIcSetup },
    { term: 'Reciprocal relationship', definition: 'Reverse legal entity pair on the Intercompany accounting page so either company can originate transactions.', objectiveId: '1.3.5', url: U.icSetup },
    { term: 'Open lines in Excel', definition: 'Action on General journal and Journal voucher pages that opens a template in the Excel add-in to enter lines and publish them to the journal.', objectiveId: '1.3.6', url: U.openLinesExcel },
    { term: 'DimensionCombinationEntity', definition: 'Data entity extended (for example with the Add financial dimensions for OData add-in) to add dimension columns to Excel journal templates.', objectiveId: '1.3.6', url: U.excelDims },
    { term: 'Reverse entire journal', definition: 'Action on posted journal lines that reverses all vouchers, using original or new dates; runs in batch above 100 lines.', objectiveId: '1.3.7', url: U.reverse },
    { term: 'Reversing entry', definition: 'Journal line option with a reversing date that automatically posts the reversal, typically for accruals. Header values only default to new lines.', objectiveId: '1.3.7', url: U.reversingNotApplied },
    { term: 'Default description', definition: 'Language-specific text for automatic ledger postings, using %1 (date), %2 (document ID) and %3 (related ID) variables.', objectiveId: '1.3.8', url: U.defaultDesc },
    { term: 'Simulate posting', definition: 'Runs all posting processes without posting so errors can be fixed. On the Validate menu; not available in batch.', objectiveId: '1.3.9', url: U.gjProcessing },
    { term: 'Voucher template', definition: 'Saved voucher, of type Amount or Percent, that can be loaded into journals with Select voucher template.', objectiveId: '1.3.9', url: U.trVoucherTemplates },
    { term: 'Global general journal', definition: 'Page for creating general journals in any legal entity without switching company.', objectiveId: '1.3.9', url: U.gjProcessing },
    { term: 'Late selection', definition: 'Post journals option that runs the journal selection query when the batch job starts; used with recurring batch posting.', objectiveId: '1.3.10', url: U.postingPerf },
    { term: 'Transfer errors', definition: 'Post journals option that posts valid vouchers and moves failing ones to a new journal instead of failing the whole journal.', objectiveId: '1.3.10', url: U.postingPerf },
    { term: 'Automatic split of large financial journals', definition: 'Feature that splits journals over 1,000 lines into related journals posted in batch; vouchers are never split.', objectiveId: '1.3.10', url: U.autoSplit },
    { term: 'Batch transfer rules', definition: 'General ledger parameters setting the Transfer mode (Asynchronous or Scheduled batch) for moving subledger entries to the ledger.', objectiveId: '1.3.10', url: U.trBatchTransfer },
  ],
};

export default pack;
