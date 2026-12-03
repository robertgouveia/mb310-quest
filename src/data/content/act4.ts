// Act 4 - Tax Office (MB-310 objectives 1.6.1-1.6.5)
// Every item is backed by the Microsoft Learn page in its `source` field.
// D365 screen items are generated from the real form/dialog metadata by scripts/form-apply.ts (specs in scripts/form-specs/act4.json).
import type { ContentPack } from '../../types';

const GL = 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger';
const TR = 'https://learn.microsoft.com/en-us/training/modules/set-up-taxes-finance';

const U = {
  overview: `${GL}/indirect-taxes-overview`,
  lpg: `${GL}/tasks/set-up-ledger-posting-groups-sales-tax`,
  trLpg: `${TR}/configure-ledger-posting-groups`,
  authorities: `${GL}/tasks/set-up-sales-tax-authorities`,
  trAuthorities: `${TR}/configure-sales-tax-authorities`,
  periods: `${GL}/tasks/set-up-sales-tax-settlement-periods`,
  trPeriods: `${TR}/configure-sales-tax-settlemen-periods`,
  codes: `${GL}/tasks/set-up-sales-tax-codes`,
  trCodes: `${TR}/create-sales-tax-codes`,
  groups: `${GL}/tasks/set-up-sales-tax-groups-item-sales-tax-groups`,
  trGroups: `${TR}/configure-sales-tax-groups-item-tax-groups`,
  origin: `${GL}/sales-tax-calculation-methods-origin-field`,
  payment: `${GL}/tasks/create-sales-tax-payment`,
  rounding: `${GL}/round-sales-tax-payments`,
  adjust: `${GL}/tasks/calculate-adjust-sales-tax-vendor-invoice`,
  resolve: `${GL}/resolve-sales-tax-differences-purchase-orders-invoices`,
  wht: `${GL}/tasks/set-up-withholding-tax`,
  whtGlobal: `${GL}/global-withholding-tax-overview`,
  whtGlobalSetup: `${GL}/set-up-global-withholding-tax`,
  whtPurch: `${GL}/withholding-tax-in-purchase-transactions`,
  whtPayment: `${GL}/create-a-withholding-tax-payment`,
};

// Placeholder for a D365 screen; scripts/form-apply.ts replaces it with the real form.
const pack: ContentPack = {
  actId: 'a4',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a4m1
    {
      missionId: 'a4m1',
      story:
        "Grace Mensah, tax lead: \"HMRC has written to us twice. Some invoices carry VAT, some don't, and nobody knows why. Half our tax postings land in a suspense account. Before we can file anything, I need the tax setup rebuilt properly: who we pay, how often, which accounts the tax lands in, and which rates apply to which customers and products.\"",
      concepts: [
        {
          heading: 'Why a company collects tax for someone else',
          body:
            "Sales tax (called VAT in the UK and Germany) is not Halcyon's money. When Halcyon sells a product it adds tax to the customer's invoice and owes that tax to the tax authority. When Halcyon buys, its suppliers charge tax, which Halcyon can usually claim back.\n\n- Tax charged to customers is **sales tax payable** (output tax): a liability.\n- Tax paid to suppliers is **sales tax receivable** (input tax): an asset.\n\nAt the end of each period the two are netted and the difference is paid to, or reclaimed from, the authority.",
        },
        {
          heading: 'The building blocks and their order',
          body:
            "Set up tax in this order, because each step points at the one before:\n\n- Main accounts for tax (posting type Sales tax).\n- **Ledger posting groups**: which main accounts a tax posts to.\n- **Sales tax authorities**: who the tax is paid to (optionally linked to a vendor account).\n- **Sales tax settlement periods**: how often tax is reported and paid, linked to an authority.\n- **Sales tax codes**: the rate and calculation rules, linked to a settlement period and a ledger posting group.\n- **Sales tax groups** and **item sales tax groups**: which codes apply to which parties and items.",
        },
        {
          heading: 'Sales tax codes',
          body:
            "A sales tax code (Tax > Indirect taxes > Sales tax > Sales tax codes) holds the rate and the rules. No tax is calculated without a value.\n\n- **Settlement period** and **Ledger posting group** sit on the General FastTab.\n- The rate is entered under **Values** on the Action Pane, with date intervals and optional minimum and maximum limits.\n- **Origin** on the Calculation FastTab decides what the rate is applied to: Percentage of net amount (the default), Percentage of gross amount, Percentage of sales tax, Amount per unit, or Calculated percentage of the net amount.\n\nExam gotcha: only one code with Origin = Percentage of gross amount can be used on a transaction.",
        },
        {
          heading: 'Sales tax groups meet item sales tax groups',
          body:
            "Every taxable transaction needs two groups:\n\n- A **sales tax group**, from the party (customer or vendor). It lists the codes that apply to that kind of trading partner, for example domestic or EU.\n- An **item sales tax group**, from the resource (item or procurement category). It lists the codes that apply to that kind of product.\n\nOnly the codes that appear in **both** groups are calculated. The groups default from master data but can be changed on the transaction. On the sales tax group Setup FastTab each code can be marked **Exempt** or **Use tax** (for example for reverse charge).",
        },
        {
          heading: 'Authorities, settlement periods and ledger posting groups',
          body:
            "- **Sales tax authority**: link a **Vendor account** to pay the tax through normal AP payments; without one, someone must pay manually. **Rounding form** (Normal, Downward, Rounding-up, Own advantage) and **Round-off** round the total due.\n- **Settlement period**: choose the **Authority**, **Terms of payment** (due date of the open vendor invoice), **Period interval unit** and **Period interval duration** (3 months = a quarter). Intervals can't overlap and must cover every date.\n- **Ledger posting group**: **Sales tax payable**, **Sales tax receivable**, **Use tax expense**, **Use tax payable** and the **Settlement account**. If **Apply sales tax taxation rules** is on in General ledger parameters, Sales tax receivable isn't available: tax on purchases is added to the purchase cost.",
        },
      ],
      example: {
        heading: 'Halcyon UK VAT setup',
        body:
          "Grace sets up UK VAT from the bottom up:\n\n- Ledger posting group **VAT-UK**: Sales tax payable 222100, Sales tax receivable 222200, Settlement account 222300.\n- Authority **HMRC**, linked to vendor V-HMRC, Rounding form Downward, Round-off 1.00.\n- Settlement period **UK-QTR**: Authority HMRC, Terms of payment Net30, Period interval unit Months, duration 3.\n- Codes **VAT20** (20%) and **VAT0** (0%), both on UK-QTR and VAT-UK.\n- Sales tax group **DOM** holds VAT20 and VAT0. Item sales tax group **STD** holds VAT20; item group **ZERO** holds VAT0.\n\nA domestic customer (DOM) buying a standard item (STD) gets only VAT20, the code in both groups: GBP 1,000 net gives GBP 200 VAT.",
      },
      learnLinks: [
        { title: 'Sales tax overview', url: U.overview },
        { title: 'Set up ledger posting groups for sales tax', url: U.lpg },
        { title: 'Set up sales tax authorities', url: U.authorities },
        { title: 'Set up sales tax settlement periods', url: U.periods },
        { title: 'Set up sales tax codes', url: U.codes },
        { title: 'Set up sales tax groups and item sales tax groups', url: U.groups },
        { title: 'Training: Set up taxes in Dynamics 365 Finance', url: 'https://learn.microsoft.com/en-us/training/modules/set-up-taxes-finance/' },
      ],
    },
    // ------------------------------------------------------------ a4m2
    {
      missionId: 'a4m2',
      story:
        "Grace Mensah: \"The setup is fixed, now the hard part. A supplier's invoice shows a few pence more VAT than we calculate, the quarter is overdue for filing, and our German subsidiary has to withhold tax from a contractor's payments. Let's get the numbers right, settle the quarter and pay HMRC.\"",
      concepts: [
        {
          heading: 'How the tax amount is calculated',
          body:
            "On every document line the system finds the codes in both the sales tax group and the item sales tax group, then applies each code's **Origin**:\n\n- Percentage of net amount: 25% of a 9.00 net line is 2.25.\n- Percentage of gross amount: the net amount plus all other taxes on the line, then the rate.\n- Amount per unit: a fixed amount times the quantity (for example 1.20 per box).\n- Calculated percentage of the net amount: depends on whether **Amounts include sales tax** is set on the document or journal.\n\nOpen **Sales tax** on a line or document to see the calculation.",
        },
        {
          heading: 'Adjusting the calculated tax',
          body:
            "When a supplier's invoice shows a slightly different tax amount, you can adjust it before posting on documents such as vendor invoices and invoice journals.\n\n- Open **Sales tax** from the invoice or journal line.\n- On the **Adjustment** tab enter the **Actual sales tax amount** per sales tax code and select **Override calculated sales tax**.\n- **Reset actual from calculated amounts** puts the system calculation back.\n\nIf the vendor's codes are wrong rather than the amount, change the tax groups on the lines instead of overriding.",
        },
        {
          heading: 'Settle and post sales tax',
          body:
            "At the end of each interval (Tax > Declarations > Sales tax > Settle and post sales tax):\n\n- Choose the **Settlement period**, the **From date** of the interval and the **Transaction date**.\n- **Sales tax payment version**: **Original** is the first settlement for the interval and can run only once; **Latest corrections** settles tax posted afterwards. With **Include corrections** on, corrections are included automatically.\n- The balances on the payable and receivable accounts move to the **Settlement account**. If the authority is linked to a vendor, an open vendor invoice is created instead, due by the period's terms of payment, so it can be paid through a normal payment proposal.\n- The total is rounded by the authority's rounding rule.",
        },
        {
          heading: 'Withholding tax',
          body:
            "Withholding tax is tax a company deducts from a payment to a vendor and pays to the authority on the vendor's behalf. It doesn't create sales tax transactions, and because the deducted amount is owed to the authority, only balance sheet (liability) accounts are valid for posting it.\n\n- **Withholding tax codes** (Tax > Indirect taxes > Withholding tax): the **Main account** for the liability, and the percentage under **Values**.\n- **Withholding tax groups** list the codes, and are assigned to vendors.\n- On the vendor, **Calculate withholding tax** must be Yes on the Invoice and delivery FastTab, with a **Withholding tax group**; otherwise nothing is calculated.\n- Run **Withholding tax payment** to settle the period to the withholding tax settlement account.",
        },
        {
          heading: 'Global withholding tax (newer feature)',
          body:
            "Global withholding tax calculates withholding tax at item level for both vendors and customers.\n\n- Turn on **Global withholding tax** in Feature management, then set **Enable global withholding tax** on the Withholding tax tab of General ledger parameters.\n- Then set up authorities, settlement periods, ledger posting groups, codes, groups and item withholding tax groups.\n- It can't be turned on where a localized withholding solution exists, including the UK, the US, India, Brazil and Thailand.\n- From version 10.0.33, **Estimate withholding tax amount on invoice** adds a Withholding tax button to purchase orders and vendor invoices.",
        },
      ],
      example: {
        heading: 'Halcyon settles the quarter',
        body:
          "Q1 for settlement period UK-QTR (1 January to 31 March):\n\n- Output VAT on sales (Sales tax payable 222100): GBP 48,000 credit.\n- Input VAT on purchases (Sales tax receivable 222200): GBP 30,500 debit.\n\nGrace runs Settle and post sales tax with version Original and From date 1 January. The two balances are moved off 222100 and 222200, and because HMRC is linked to vendor V-HMRC, an open vendor invoice of GBP 17,500 is created, due under Net30. It goes into the next vendor payment proposal.\n\nA late April invoice dated March is later settled with version Latest corrections.",
      },
      learnLinks: [
        { title: 'Sales tax calculation methods in the Origin field', url: U.origin },
        { title: 'Calculate and adjust sales tax on a vendor invoice', url: U.adjust },
        { title: 'Resolve sales tax differences', url: U.resolve },
        { title: 'Create a sales tax payment', url: U.payment },
        { title: 'Sales tax payments and rounding rules', url: U.rounding },
        { title: 'Set up withholding tax', url: U.wht },
        { title: 'Global withholding tax', url: U.whtGlobal },
        { title: 'Withholding tax in purchase transactions', url: U.whtPurch },
        { title: 'Create a withholding tax payment', url: U.whtPayment },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 1.6.1 Tax groups, codes, settlement periods, authorities
    {
      id: 'a4-001', kind: 'form', objectiveId: '1.6.1', tier: 1,
      prompt: 'Grace is creating sales tax code VAT20. Which field decides the interval in which this tax is reported and paid, and to which authority?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax codes',
        title: 'Sales tax codes',
        actions: ['New', 'Delete', 'Values', 'Limits', 'Included in item sales tax groups', 'Included in sales tax groups', 'Posted sales tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_tax_code', label: 'Sales tax code', type: 'text', value: 'VAT20' },
              { id: 'tax_name', label: 'Name', type: 'text', value: 'UK standard VAT' },
              { id: 'show_tax_value', label: 'Percentage/Amount', type: 'number' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'tax_table_tax_period', label: 'Settlement period', type: 'text', group: 'References' },
              { id: 'tax_table_tax_account_group', label: 'Ledger posting group', type: 'text', group: 'References' },
              { id: 'currency_code_tax_currency_code', label: 'Sales tax currency', type: 'text', group: 'References' },
            ],
          },
          {
            name: 'Calculation',
            fields: [
              { id: 'tax_table_tax_base', label: 'Origin', type: 'lookup', group: 'Calculation parameters' },
            ],
          },
        ],
      }, answer: ['tax_table_tax_period'],
      explanation: 'The Settlement period links the code to an interval and, through the period, to the sales tax authority. Ledger posting group only decides which main accounts the tax posts to, and Sales tax currency is the currency the tax is reported in.',
      source: U.codes,
    },
    {
      id: 'a4-002', kind: 'form', objectiveId: '1.6.1', tier: 1,
      prompt: 'VAT20 has its settlement period and ledger posting group, but no tax is calculated on invoices yet. Where does Grace enter the 20% rate?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax codes',
        title: 'Sales tax codes',
        actions: ['New', 'Delete', 'Values', 'Limits', 'Included in item sales tax groups', 'Included in sales tax groups', 'Posted sales tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_tax_code', label: 'Sales tax code', type: 'text', value: 'VAT20' },
              { id: 'tax_name', label: 'Name', type: 'text' },
              { id: 'show_tax_value', label: 'Percentage/Amount', type: 'number', value: '0.00' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'tax_table_tax_period', label: 'Settlement period', type: 'text', value: 'UK-QTR', group: 'References' },
              { id: 'tax_table_tax_account_group', label: 'Ledger posting group', type: 'text', value: 'VAT-UK', group: 'References' },
            ],
          },
          {
            name: 'Calculation',
            fields: [
              { id: 'tax_table_tax_base', label: 'Origin', type: 'lookup', group: 'Calculation parameters' },
            ],
          },
        ],
      }, answer: ['action:Values'],
      explanation: 'The rate is entered on the Values page, with a date interval and optional amount limits; without a value no tax is calculated. Limits sets the minimum and maximum tax amount, and the Inquiries buttons only show which groups include the code.',
      source: U.codes,
    },
    {
      id: 'a4-003', kind: 'form', objectiveId: '1.6.1', tier: 2,
      prompt: 'Germany introduces a packaging duty of EUR 0.05 per bottle, regardless of price. Which field on the sales tax code makes the system multiply the value by the quantity?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax codes',
        title: 'Sales tax codes',
        actions: ['New', 'Delete', 'Values', 'Limits', 'Included in item sales tax groups', 'Included in sales tax groups'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_tax_code', label: 'Sales tax code', type: 'text', value: 'DE-PACK' },
              { id: 'tax_name', label: 'Name', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'tax_table_tax_period', label: 'Settlement period', type: 'text', group: 'References' },
            ],
          },
          {
            name: 'Calculation',
            fields: [
              { id: 'tax_table_tax_base', label: 'Origin', type: 'lookup', value: 'Percentage of net amount', group: 'Calculation parameters' },
              { id: 'calculate_tax_limit_base', label: 'Marginal base', type: 'lookup', group: 'Calculation parameters' },
              { id: 'calculate_tax_calc_method', label: 'Calculation method', type: 'lookup', group: 'Calculation parameters' },
              { id: 'calculate_tax_on_tax', label: 'Sales tax on sales tax', type: 'text', group: 'Calculation parameters' },
              { id: 'calculate_tax_unit', label: 'Unit', type: 'text', group: 'Calculation parameters' },
              { id: 'duty_tax_include_in_tax', label: 'Calculate before sales tax', type: 'toggle', group: 'Packing duty' },
            ],
          },
        ],
      }, answer: ['tax_table_tax_base'],
      explanation: 'Setting Origin to Amount per unit multiplies the value by the transaction quantity, converted to the code\'s Unit if needed. Sales tax on sales tax is only used with Percentage of sales tax, and Marginal base is for stepped limits, not per-unit amounts.',
      source: U.origin,
    },
    {
      id: 'a4-004', kind: 'form', objectiveId: '1.6.1', tier: 3,
      prompt: 'Halcyon UK buys services from an EU supplier under the reverse charge: the supplier charges no VAT, and Halcyon must account for the VAT itself. In the EU-SERV sales tax group, which setting on the VAT20 line achieves this?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax groups',
        title: 'Sales tax groups',
        actions: ['New', 'Delete', 'Unposted transactions that use the selected sales tax group'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_group_heading_tax_group', label: 'Sales tax group', type: 'text', value: 'EU-SERV' },
              { id: 'tax_group_heading_tax_group_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'cash_discount_tax_reverse_on_cash_disc', label: 'Reverse sales tax on cash discount', type: 'toggle', group: 'Cash discount' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'tax_group_data_tax_code', label: 'Sales tax code', type: 'text', value: 'VAT20' },
              { id: 'exemption_exempt_tax', label: 'Exempt', type: 'toggle', group: 'Exemption' },
              { id: 'exemption_tax_exempt_code', label: 'Exempt code', type: 'text', group: 'Exemption' },
              { id: 'tax_group_data_use_tax', label: 'Use tax', type: 'toggle' },
              { id: 'show_tax_value', label: 'Percentage/Amount', type: 'number' },
            ],
          },
        ],
      }, answer: ['tax_group_data_use_tax'],
      explanation: 'Use tax on the sales tax group line posts the tax to the Use tax expense and Use tax payable accounts of the ledger posting group, so Halcyon accounts for tax the vendor didn\'t charge. Exempt would calculate no tax at all, and Reverse sales tax on cash discount only affects cash discounts.',
      source: U.trLpg,
    },
    {
      id: 'a4-005', kind: 'form', objectiveId: '1.6.1', tier: 2,
      prompt: 'Sales to customers in the EXPORT sales tax group must show VAT20 on the invoice as exempt, with zero tax. Which field on the VAT20 line of the group do you select?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax groups',
        title: 'Sales tax groups',
        actions: ['New', 'Delete', 'Unposted transactions that use the selected sales tax group'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_group_heading_tax_group', label: 'Sales tax group', type: 'text', value: 'EXPORT' },
              { id: 'tax_group_heading_tax_group_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'invoicing_tax_print_detail', label: 'Print', type: 'lookup', group: 'Invoicing' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'tax_group_data_tax_code', label: 'Sales tax code', type: 'text', value: 'VAT20' },
              { id: 'exemption_exempt_tax', label: 'Exempt', type: 'toggle', group: 'Exemption' },
              { id: 'exemption_tax_exempt_code', label: 'Exempt code', type: 'text', group: 'Exemption' },
              { id: 'tax_group_data_use_tax', label: 'Use tax', type: 'toggle' },
              { id: 'show_tax_value', label: 'Percentage/Amount', type: 'number' },
            ],
          },
        ],
      }, answer: ['exemption_exempt_tax'],
      explanation: 'Exempt on the Setup FastTab line keeps the code on the transaction but calculates no tax, and an Exempt code can explain why. Use tax is for self-assessed tax, and removing the code would leave nothing to report as exempt.',
      source: U.trGroups,
    },
    {
      id: 'a4-006', kind: 'form', objectiveId: '1.6.1', tier: 2,
      prompt: 'Grace wants the VAT due to HMRC to be paid through Halcyon\'s normal vendor payment proposals instead of a manual bank transfer. Which field on the HMRC authority makes this possible?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax authorities',
        title: 'Authority',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_authority_address_tax_authority', label: 'Authority', type: 'text', value: 'HMRC' },
              { id: 'tax_authority_address_name', label: 'Name', type: 'text', value: 'HM Revenue & Customs' },
              { id: 'identification_tax_authority_id', label: 'Authority identification', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'various_account_num', label: 'Vendor account', type: 'text', group: 'Other' },
              { id: 'report_layout_tax_report_layout', label: 'Report layout', type: 'lookup', group: 'Report layout' },
              { id: 'roundoff_round_off_type', label: 'Rounding form', type: 'lookup', group: 'Round-off' },
              { id: 'roundoff_round_off', label: 'Round-off', type: 'number', group: 'Round-off' },
            ],
          },
        ],
      }, answer: ['various_account_num'],
      explanation: 'When the authority has a Vendor account, settlement creates an open vendor invoice that can be paid with the usual payment routines. Without one, someone must prepare a manual payment by the due date. Report layout only formats the sales tax report.',
      source: U.authorities,
    },
    {
      id: 'a4-007', kind: 'form', objectiveId: '1.6.1', tier: 3,
      prompt: 'HMRC accepts VAT payments in whole pounds, and Halcyon may always round the amount down. Round-off is already 1.00. Which field do you set to Downward?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax authorities',
        title: 'Authority',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_authority_address_tax_authority', label: 'Authority', type: 'text', value: 'HMRC' },
              { id: 'tax_authority_address_name', label: 'Name', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'various_account_num', label: 'Vendor account', type: 'text', value: 'V-HMRC', group: 'Other' },
              { id: 'report_layout_tax_report_layout', label: 'Report layout', type: 'lookup', group: 'Report layout' },
              { id: 'roundoff_round_off_type', label: 'Rounding form', type: 'lookup', value: 'Normal', group: 'Round-off' },
              { id: 'roundoff_round_off', label: 'Round-off', type: 'number', value: '1.00', group: 'Round-off' },
              { id: 'roundoff_account_round_off_gain', label: 'Account gain', type: 'lookup', group: 'Round-off' },
              { id: 'roundoff_account_round_off_loss', label: 'Account loss', type: 'lookup', group: 'Round-off' },
            ],
          },
        ],
      }, answer: ['roundoff_round_off_type'],
      explanation: 'Rounding form decides how the settled total is rounded to the Round-off unit: Normal, Downward, Rounding-up or Own advantage. Round-off is the unit itself (here 1.00), and Report layout doesn\'t affect amounts.',
      source: U.trAuthorities,
    },
    {
      id: 'a4-008', kind: 'form', objectiveId: '1.6.1', tier: 1,
      prompt: 'Halcyon UK reports VAT every quarter. Period interval unit is already Months. Which field do you set to 3?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax settlement periods',
        title: 'Sales tax settlement periods',
        actions: ['New', 'Delete', 'Sales tax payments', 'Posted sales tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_period_head_tax_period', label: 'Settlement period', type: 'text', value: 'UK-QTR' },
              { id: 'tax_period_head_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'reporting_tax_authority', label: 'Authority', type: 'text', value: 'HMRC', group: 'Special report' },
              { id: 'reporting_payment_code', label: 'Terms of payment', type: 'text', group: 'Special report' },
              { id: 'period_period_unit', label: 'Period interval unit', type: 'lookup', value: 'Months', group: 'Period' },
              { id: 'period_qty_unit', label: 'Period interval duration', type: 'number', value: '1', group: 'Period' },
              { id: 'settlement_use_batch', label: 'Use batch processing for sales tax settlement', type: 'toggle' },
            ],
          },
        ],
      }, answer: ['period_qty_unit'],
      explanation: 'Period interval duration is the number of units per period, so Months with 3 gives quarterly intervals. Terms of payment only sets the due date of the settlement invoice, and Authority is who receives the report and payment.',
      source: U.trPeriods,
    },
    {
      id: 'a4-009', kind: 'form', objectiveId: '1.6.1', tier: 2,
      prompt: 'The first interval (1 January to 31 March) exists on UK-QTR. Grace wants the system to create the next quarter for her. Which button does she use?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax settlement periods',
        title: 'Sales tax settlement periods',
        actions: ['New', 'Delete', 'Sales tax payments', 'Posted sales tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_period_head_tax_period', label: 'Settlement period', type: 'text', value: 'UK-QTR' },
            ],
          },
          {
            name: 'Period intervals',
            fields: [
              { id: 'add_button', label: 'Add', type: 'button' },
              { id: 'remove_button', label: 'Remove', type: 'button' },
              { id: 'new_period', label: 'New period interval', type: 'button' },
              { id: 'tax_report_period_from_date', label: 'From date', type: 'date', value: '1/1/2027' },
              { id: 'tax_report_period_to_date', label: 'To date', type: 'date', value: '3/31/2027' },
              { id: 'tax_report_period_closed', label: 'Closed', type: 'toggle' },
            ],
          },
        ],
      }, answer: ['new_period'],
      explanation: 'New period interval creates the next interval from the period unit and duration. Add inserts a blank line you must fill in by hand, and intervals must not overlap or leave gaps, so every date belongs to exactly one interval.',
      source: U.periods,
    },
    {
      id: 'a4-010', kind: 'form', objectiveId: '1.6.1', tier: 3,
      prompt: 'HMRC is linked to a vendor account. Grace wants the open vendor invoice created by settlement to fall due one month and seven days after the quarter ends. Which field on the settlement period controls the due date?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax settlement periods',
        title: 'Sales tax settlement periods',
        actions: ['New', 'Delete', 'Sales tax payments', 'Posted sales tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_period_head_tax_period', label: 'Settlement period', type: 'text', value: 'UK-QTR' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'reporting_tax_authority', label: 'Authority', type: 'text', value: 'HMRC', group: 'Special report' },
              { id: 'reporting_payment_code', label: 'Terms of payment', type: 'text', group: 'Special report' },
              { id: 'period_period_unit', label: 'Period interval unit', type: 'lookup', value: 'Months', group: 'Period' },
              { id: 'period_qty_unit', label: 'Period interval duration', type: 'number', value: '3', group: 'Period' },
            ],
          },
        ],
      }, answer: ['reporting_payment_code'],
      explanation: 'Terms of payment on the settlement period defines the due date of the open vendor invoice created for the authority. The period interval fields decide which dates are settled together, and Authority only decides who is paid.',
      source: U.periods,
    },
    {
      id: 'a4-011', kind: 'form', objectiveId: '1.6.1', tier: 2,
      prompt: 'Children\'s safety equipment is zero-rated. In item sales tax group ZERO, which column holds the code that applies to these items?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Item sales tax groups',
        title: 'Item sales tax groups',
        actions: ['New', 'Delete', 'Unposted transactions that use the selected tax groups'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_item_group_heading_tax_item_group', label: 'Item sales tax group', type: 'text', value: 'ZERO' },
              { id: 'tax_item_group_heading_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'add_button', label: 'Add', type: 'button' },
              { id: 'tax_on_item_tax_code', label: 'Sales tax code', type: 'text' },
              { id: 'tax_on_item_tax_exempt_code', label: 'Exempt code', type: 'text' },
              { id: 'show_tax_value', label: 'Percentage/Amount', type: 'number' },
            ],
          },
        ],
      }, answer: ['tax_on_item_tax_code'],
      explanation: 'The Setup FastTab of an item sales tax group lists the sales tax codes that apply to the item, here VAT0. The tax calculated is the intersection with the party\'s sales tax group. Percentage/Amount only displays the code\'s current value.',
      source: U.groups,
    },
    {
      id: 'a4-031', kind: 'mcq', objectiveId: '1.6.1', tier: 2,
      prompt: 'Customer group DOM has sales tax group DOM (codes VAT20, VAT5, VAT0). An item has item sales tax group RED (codes VAT5, ECO). Which codes are calculated on the sales line?',
      options: ['VAT5 only', 'VAT20, VAT5 and VAT0', 'VAT5 and ECO', 'All four codes: VAT20, VAT5, VAT0 and ECO'],
      answer: [0],
      explanation: 'Only codes present in both the sales tax group and the item sales tax group apply, and VAT5 is the only one in both. ECO is only in the item group and VAT20 and VAT0 only in the party group, so they are ignored.',
      source: U.overview,
    },
    {
      id: 'a4-032', kind: 'sequence', objectiveId: '1.6.1', tier: 1,
      prompt: 'Put Halcyon\'s sales tax setup in the order Microsoft recommends.',
      steps: [
        'Create the main accounts used for tax',
        'Set up ledger posting groups',
        'Set up sales tax authorities',
        'Set up sales tax settlement periods',
        'Set up sales tax codes',
        'Set up sales tax groups and item sales tax groups',
      ],
      explanation: 'Each step points at the one before: posting groups use main accounts, settlement periods need an authority, codes need a settlement period and a posting group, and groups list codes. Parameters are set last.',
      source: U.overview,
    },
    {
      id: 'a4-033', kind: 'match', objectiveId: '1.6.1', tier: 1,
      prompt: 'Match each tax setup entity to what it defines.',
      pairs: [
        { left: 'Sales tax code', right: 'The rate and calculation rules for one tax' },
        { left: 'Sales tax settlement period', right: 'How often tax is reported and paid' },
        { left: 'Sales tax authority', right: 'Who the tax is reported and paid to' },
        { left: 'Sales tax group', right: 'Codes that apply to a customer or vendor' },
        { left: 'Item sales tax group', right: 'Codes that apply to an item or procurement category' },
      ],
      explanation: 'Codes hold rates, settlement periods hold intervals and link to an authority, and the two group types decide which codes apply to a transaction by their intersection.',
      source: U.overview,
    },
    {
      id: 'a4-034', kind: 'mcq', objectiveId: '1.6.1', tier: 3,
      prompt: 'Halcyon US wants sales tax to be reported to each state on different schedules: monthly to one state and quarterly to another. What is the correct design? (Choose two.)',
      options: [
        'Create a separate sales tax authority for each state',
        'Create a settlement period per state, each linked to its authority with its own interval',
        'Create one settlement period and two sets of period intervals inside it',
        'Set the interval on each sales tax code instead of on a settlement period',
      ],
      answer: [0, 1],
      explanation: 'Each authority is the entity tax is paid to, and each settlement period carries its own interval unit and duration and points at one authority; codes then point at the right period. A period can\'t hold overlapping interval schemes, and codes don\'t hold intervals themselves.',
      source: U.trPeriods,
    },

    // ================================================= 1.6.2 Tax ledger posting groups
    {
      id: 'a4-012', kind: 'form', objectiveId: '1.6.2', tier: 1,
      prompt: 'VAT that Halcyon charges its customers is a liability to HMRC. On ledger posting group VAT-UK, which field holds the main account for it?',
      form: {
        navPath: 'Tax > Setup > Sales tax > Ledger posting groups',
        title: 'Ledger posting groups',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_account_group_tax_account_group', label: 'Ledger posting group', type: 'text', value: 'VAT-UK' },
              { id: 'tax_account_group_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'tax_account_group_tax_account_outgoing', label: 'Sales tax payable', type: 'lookup', group: 'Posting' },
              { id: 'tax_account_incoming_grid', label: 'Sales tax receivable', type: 'lookup', group: 'Posting' },
              { id: 'tax_account_use_tax_grid', label: 'Use tax expense', type: 'lookup', group: 'Posting' },
              { id: 'tax_account_group_tax_offset_account_use_tax', label: 'Use tax payable', type: 'lookup', group: 'Posting' },
              { id: 'tax_account_group_tax_account_report', label: 'Settlement account', type: 'lookup', group: 'Posting' },
            ],
          },
        ],
      }, answer: ['tax_account_group_tax_account_outgoing'],
      explanation: 'Sales tax payable is the account for outgoing tax collected on sales, owed to the authority. Sales tax receivable holds tax paid to vendors that can be reclaimed, and the Settlement account receives the net balance when tax is settled.',
      source: U.lpg,
    },
    {
      id: 'a4-013', kind: 'form', objectiveId: '1.6.2', tier: 2,
      prompt: 'When the quarter is settled, Grace wants the net of payable and receivable VAT moved to account 222300 until it is paid. HMRC is not linked to a vendor. Which field do you set?',
      form: {
        navPath: 'Tax > Setup > Sales tax > Ledger posting groups',
        title: 'Ledger posting groups',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_account_group_tax_account_group', label: 'Ledger posting group', type: 'text', value: 'VAT-UK' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'tax_account_group_tax_account_outgoing', label: 'Sales tax payable', type: 'lookup', value: '222100', group: 'Posting' },
              { id: 'tax_account_incoming_grid', label: 'Sales tax receivable', type: 'lookup', value: '222200', group: 'Posting' },
              { id: 'tax_account_group_tax_account_report', label: 'Settlement account', type: 'lookup', group: 'Posting' },
              { id: 'cash_disc_incoming', label: 'Vendor cash discount', type: 'lookup', group: 'Cash discount posting' },
              { id: 'cash_disc_outgoing', label: 'Customer cash discount', type: 'lookup', group: 'Cash discount posting' },
            ],
          },
        ],
      }, answer: ['tax_account_group_tax_account_report'],
      explanation: 'The Settlement account receives the net balance when Settle and post sales tax runs. If the authority were linked to a vendor, the balance would go to that vendor instead. The cash discount accounts are optional and only used for tax on cash discounts.',
      source: U.lpg,
    },
    {
      id: 'a4-014', kind: 'form', objectiveId: '1.6.2', tier: 3,
      prompt: 'For reverse-charge purchases, Halcyon must post both the input tax it can reclaim and the matching output tax it owes. Use tax expense is set. Which other field holds the account for the tax Halcyon owes on these purchases?',
      form: {
        navPath: 'Tax > Setup > Sales tax > Ledger posting groups',
        title: 'Ledger posting groups',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_account_group_tax_account_group', label: 'Ledger posting group', type: 'text', value: 'VAT-EU' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'tax_account_group_tax_account_outgoing', label: 'Sales tax payable', type: 'lookup', group: 'Posting' },
              { id: 'tax_account_incoming_grid', label: 'Sales tax receivable', type: 'lookup', group: 'Posting' },
              { id: 'tax_account_use_tax_grid', label: 'Use tax expense', type: 'lookup', value: '222200', group: 'Posting' },
              { id: 'tax_account_group_tax_offset_account_use_tax', label: 'Use tax payable', type: 'lookup', group: 'Posting' },
              { id: 'tax_account_group_tax_account_report', label: 'Settlement account', type: 'lookup', group: 'Posting' },
            ],
          },
        ],
      }, answer: ['tax_account_group_tax_offset_account_use_tax'],
      explanation: 'Use tax payable holds incoming use tax payable to the authority, offsetting Use tax expense, for codes marked Use tax in the sales tax group. Sales tax payable is for tax charged on Halcyon\'s own sales, and Sales tax receivable is for tax that vendors charged.',
      source: U.lpg,
    },
    {
      id: 'a4-015', kind: 'form', objectiveId: '1.6.2', tier: 3,
      prompt: 'In Halcyon US, sales tax paid to vendors is not reclaimable and must be added to the cost of each purchase. Sales tax receivable is greyed out on the ledger posting group. Which parameter causes this?',
      form: {
        navPath: 'Tax > Setup > Parameters > General ledger parameters',
        title: 'General ledger parameters',
        actions: [],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'tax_item_group', label: 'Item sales tax group', type: 'text' },
              { id: 'calculate_principle', label: 'Calculation method', type: 'lookup' },
              { id: 'journal_incl_vat', label: 'Amounts include sales tax', type: 'toggle' },
              { id: 'purch_tax_on_operations', label: 'Apply sales tax taxation rules', type: 'toggle' },
              { id: 'copy_of_general_conditional_tax', label: 'Conditional sales tax', type: 'toggle' },
              { id: 'copy_of_general_check_intersection', label: 'Check sales tax code', type: 'lookup' },
            ],
          },
        ],
      }, answer: ['purch_tax_on_operations'],
      explanation: 'With Apply sales tax taxation rules on, tax paid to vendors is debited to the same account as the purchase, so the Sales tax receivable and Use tax expense fields are unavailable on ledger posting groups. Conditional sales tax delays tax until payment, and Amounts include sales tax only changes how journal amounts are entered.',
      source: U.trLpg,
    },
    {
      id: 'a4-035', kind: 'bucket', objectiveId: '1.6.2', tier: 2,
      prompt: 'Sort each posting into the ledger posting group field it uses.',
      buckets: ['Sales tax payable', 'Sales tax receivable', 'Settlement account'],
      cards: [
        { text: 'VAT on an invoice to a UK customer', bucket: 'Sales tax payable' },
        { text: 'VAT charged by a UK supplier', bucket: 'Sales tax receivable' },
        { text: 'Net balance moved when the quarter is settled (authority not linked to a vendor)', bucket: 'Settlement account' },
        { text: 'VAT on a free text invoice for scrap sales', bucket: 'Sales tax payable' },
        { text: 'VAT on a vendor invoice for office supplies', bucket: 'Sales tax receivable' },
      ],
      explanation: 'Outgoing tax on sales goes to Sales tax payable, incoming tax on purchases to Sales tax receivable, and the net is moved to the Settlement account when tax is settled, unless the authority is a vendor.',
      source: U.lpg,
    },
    {
      id: 'a4-036', kind: 'mcq', objectiveId: '1.6.2', tier: 2,
      prompt: 'Grace changes the Sales tax payable account on ledger posting group VAT-UK. What happens to tax already posted?',
      options: [
        'Nothing: the change only affects transactions posted afterwards',
        'Posted tax is moved to the new account automatically',
        'The change is blocked while any tax is posted with the group',
        'Posted tax is moved when the next settlement runs',
      ],
      answer: [0],
      explanation: 'Changes to the accounts in a ledger posting group only affect transactions that haven\'t posted yet. Already-posted balances stay where they are, so a reclassification journal would be needed to move them.',
      source: U.trLpg,
    },
    {
      id: 'a4-037', kind: 'mcq', objectiveId: '1.6.2', tier: 1,
      prompt: 'Which main accounts can be selected in the Sales tax payable field of a ledger posting group?',
      options: [
        'Main accounts with the posting type Sales tax',
        'Any balance sheet account',
        'Only accounts with the Liability type and Do not allow manual entry',
        'Only accounts in the Tax main account category',
      ],
      answer: [0],
      explanation: 'The ledger accounts available in Sales tax payable are those with the posting type Sales tax in the chart of accounts, which is why main accounts for tax are created first.',
      source: U.trLpg,
    },

    // ================================================= 1.6.3 Settle and post sales tax
    {
      id: 'a4-016', kind: 'form', objectiveId: '1.6.3', tier: 2,
      prompt: 'The Q1 settlement for UK-QTR already ran. Three March invoices were posted afterwards. Which field do you change so the next run settles only those late transactions?',
      form: {
        navPath: 'Tax > Declarations > Sales tax > Settle and post sales tax',
        title: 'Settle and post sales tax',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'dialog_tax_period', label: 'Settlement period', type: 'text', value: 'UK-QTR' },
              { id: 'dialog_from_date', label: 'From date', type: 'date', value: '1/1/2027' },
              { id: 'dialog_trans_date', label: 'Transaction date', type: 'date' },
              { id: 'dialog_version', label: 'Sales tax payment version', type: 'lookup', value: 'Original' },
              { id: 'dialog_update', label: 'Update', type: 'toggle' },
              { id: 'dialog_print_report', label: 'Print report', type: 'toggle' },
            ],
          },
        ],
      }, answer: ['dialog_version'],
      explanation: 'Sales tax payment version = Latest corrections settles tax transactions posted after the Original settlement for the interval. Original can be processed only once per interval, and changing From date would point at a different interval.',
      source: U.payment,
    },
    {
      id: 'a4-017', kind: 'form', objectiveId: '1.6.3', tier: 3,
      prompt: 'Halcyon wants corrections included automatically when the German periods are settled, but not for UK-QTR. On which page is this set per period (version 10.0.47 or later, where the feature is on by default)?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax settlement periods',
        title: 'Sales tax settlement periods',
        actions: ['New', 'Delete', 'Sales tax payments', 'Posted sales tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_period_head_tax_period', label: 'Settlement period', type: 'text', value: 'DE-MON' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'reporting_tax_authority', label: 'Authority', type: 'text', group: 'Special report' },
              { id: 'period_period_unit', label: 'Period interval unit', type: 'lookup', value: 'Months', group: 'Period' },
              { id: 'period_qty_unit', label: 'Period interval duration', type: 'number', value: '1', group: 'Period' },
              { id: 'settlement_use_batch', label: 'Use batch processing for sales tax settlement', type: 'toggle' },
              { id: 'settlement_not_generate_offset_tax_trans', label: 'Prevent generating offset tax transactions', type: 'toggle' },
              { id: 'tax_period_head_report_adjustment', label: 'Include corrections', type: 'toggle' },
            ],
          },
        ],
      }, answer: ['tax_period_head_report_adjustment'],
      explanation: 'Include corrections on the settlement period controls corrections for that period instead of the whole legal entity; its default comes from General ledger parameters. In versions before 10.0.47 the Enable "Include corrections" option on Sales tax settlement periods feature must be turned on first.',
      source: U.periods,
    },
    {
      id: 'a4-018', kind: 'form', objectiveId: '1.6.3', tier: 3,
      prompt: 'Halcyon Germany posts millions of tax transactions a quarter and settlement is slow because the system generates offset tax transactions. Which setting stops that?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax settlement periods',
        title: 'Sales tax settlement periods',
        actions: ['New', 'Delete', 'Sales tax payments', 'Posted sales tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_period_head_tax_period', label: 'Settlement period', type: 'text', value: 'DE-MON' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'reporting_tax_authority', label: 'Authority', type: 'text', group: 'Special report' },
              { id: 'period_period_unit', label: 'Period interval unit', type: 'lookup', group: 'Period' },
              { id: 'period_qty_unit', label: 'Period interval duration', type: 'number', group: 'Period' },
              { id: 'settlement_use_batch', label: 'Use batch processing for sales tax settlement', type: 'toggle', value: 'Yes' },
              { id: 'settlement_not_generate_offset_tax_trans', label: 'Prevent generating offset tax transactions', type: 'toggle' },
              { id: 'tax_period_head_report_adjustment', label: 'Include corrections', type: 'toggle' },
            ],
          },
        ],
      }, answer: ['settlement_not_generate_offset_tax_trans'],
      explanation: 'Prevent generating offset tax transactions skips the offset tax transactions the settlement creates by default, which can cause performance issues with large volumes. Use batch processing for sales tax settlement only runs the job in the background.',
      source: U.periods,
    },
    {
      id: 'a4-019', kind: 'form', objectiveId: '1.6.3', tier: 1,
      prompt: 'After settling Q1, Grace wants to see the settlement that was posted for UK-QTR. Which button on the settlement period opens it?',
      form: {
        navPath: 'Tax > Indirect taxes > Sales tax > Sales tax settlement periods',
        title: 'Sales tax settlement periods',
        actions: ['New', 'Delete', 'Sales tax payments', 'Posted sales tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_period_head_tax_period', label: 'Settlement period', type: 'text', value: 'UK-QTR' },
              { id: 'tax_period_head_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'reporting_tax_authority', label: 'Authority', type: 'text', group: 'Special report' },
              { id: 'period_period_unit', label: 'Period interval unit', type: 'lookup', group: 'Period' },
              { id: 'period_qty_unit', label: 'Period interval duration', type: 'number', group: 'Period' },
            ],
          },
          {
            name: 'Period intervals',
            fields: [
              { id: 'tax_report_period_from_date', label: 'From date', type: 'date' },
              { id: 'tax_report_period_to_date', label: 'To date', type: 'date' },
            ],
          },
        ],
      }, answer: ['action:Sales tax payments'],
      explanation: 'Sales tax payments shows the settlements created for the period, and the Sales tax payments report can be printed from there. Posted sales tax lists the individual tax transactions instead.',
      source: U.payment,
    },
    {
      id: 'a4-038', kind: 'sequence', objectiveId: '1.6.3', tier: 2,
      prompt: 'HMRC is linked to vendor V-HMRC. Put the end-of-quarter steps in order.',
      steps: [
        'Run Settle and post sales tax for UK-QTR with version Original',
        'The payable and receivable balances are offset and an open vendor invoice is created for V-HMRC',
        'The invoice becomes due according to the settlement period\'s terms of payment',
        'The invoice is picked up by the vendor payment proposal and paid',
      ],
      explanation: 'Settlement offsets the tax accounts for the interval. Because the authority is a vendor, the balance becomes an open vendor invoice, due by the terms of payment, and is paid in the normal payment run.',
      source: U.overview,
    },
    {
      id: 'a4-039', kind: 'mcq', objectiveId: '1.6.3', tier: 2,
      prompt: 'The settled VAT total of GBP 17,500.64 is rounded to GBP 17,500 by the authority\'s rounding rule. Where does the 0.64 difference post?',
      options: [
        'To the sales tax rounding account in Accounts for automatic transactions',
        'To the Settlement account of the ledger posting group',
        'To the penny difference account on the customer parameters',
        'It isn\'t posted; the settlement stays unbalanced',
      ],
      answer: [0],
      explanation: 'Rounding differences from the authority\'s rounding rule post to the Sales tax rounding account set up in Accounts for automatic transactions in General ledger. The Settlement account receives the settled balance itself.',
      source: U.rounding,
    },
    {
      id: 'a4-040', kind: 'mcq', objectiveId: '1.6.3', tier: 3,
      prompt: 'In one of Halcyon\'s markets VAT may only be paid to the authority once the customer has paid the invoice. Which statements are true? (Choose two.)',
      options: [
        'Select Conditional sales tax on General ledger parameters',
        'The tax is settled with the authority when the customer payment is posted, not when the invoice is posted',
        'Conditional sales tax removes the need for ledger posting groups',
        'The invoice must be excluded from the sales tax book report',
      ],
      answer: [0, 1],
      explanation: 'Conditional sales tax is paid in proportion to the amount actually paid, so it is settled when the payment posts. It still needs codes, groups and ledger posting groups. The invoice appears on the sales tax book report but is excluded from the sales tax payment report.',
      source: U.overview,
    },

    // ================================================= 1.6.4 Withholding tax
    {
      id: 'a4-020', kind: 'form', objectiveId: '1.6.4', tier: 1,
      prompt: 'Halcyon must withhold 15% from payments to a foreign consultant. Withholding tax code WHT15 is created. Where do you enter the 15%?',
      form: {
        navPath: 'Tax > Indirect taxes > Withholding tax > Withholding tax codes',
        title: 'Withholding tax codes',
        actions: ['New', 'Delete', 'Values', 'Limits', 'Included in withholding tax groups', 'Posted withholding tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_withhold_table_tax_withhold_code', label: 'Withholding tax code', type: 'text', value: 'WHT15' },
              { id: 'tax_withhold_table_tax_withhold_name', label: 'Withholding tax name', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'currency_currency_code', label: 'Currency', type: 'text', group: 'Currency' },
              { id: 'reference_tax_withhold_account', label: 'Main account', type: 'lookup', group: 'Reference' },
              { id: 'reference_tax_report_ledger_dimension', label: 'Settlement account', type: 'lookup', group: 'Reference' },
            ],
          },
          {
            name: 'Calculation',
            fields: [
              { id: 'calculation_parameters_tax_withhold_base_type', label: 'Origin', type: 'lookup', group: 'Calculation parameters' },
            ],
          },
        ],
      }, answer: ['action:Values'],
      explanation: 'The percentage is entered on the Values page of the withholding tax code. Limits caps the amounts, and the Inquiries show where the code is used.',
      source: U.wht,
    },
    {
      id: 'a4-021', kind: 'form', objectiveId: '1.6.4', tier: 2,
      prompt: 'Which field on WHT15 holds the account that the withheld amount is posted to?',
      form: {
        navPath: 'Tax > Indirect taxes > Withholding tax > Withholding tax codes',
        title: 'Withholding tax codes',
        actions: ['New', 'Delete', 'Values', 'Limits', 'Included in withholding tax groups', 'Posted withholding tax'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_withhold_table_tax_withhold_code', label: 'Withholding tax code', type: 'text', value: 'WHT15' },
              { id: 'tax_withhold_table_tax_withhold_name', label: 'Withholding tax name', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'currency_currency_code', label: 'Currency', type: 'text', group: 'Currency' },
              { id: 'reference_tax_withhold_account', label: 'Main account', type: 'lookup', group: 'Reference' },
              { id: 'reference_tax_report_ledger_dimension', label: 'Settlement account', type: 'lookup', group: 'Reference' },
            ],
          },
          {
            name: 'Calculation',
            fields: [
              { id: 'round_off_tax_withhold_round_off', label: 'Round-off', type: 'number', group: 'Round-off' },
              { id: 'round_off_tax_withhold_round_off_type', label: 'Rounding form', type: 'lookup', group: 'Round-off' },
            ],
          },
        ],
      }, answer: ['reference_tax_withhold_account'],
      explanation: 'The Main account posts the withholding tax liability. Because withheld tax is owed to the authority, only balance sheet or liability accounts are valid. The Settlement account is used when the withholding tax payment is run.',
      source: U.wht,
    },
    {
      id: 'a4-022', kind: 'form', objectiveId: '1.6.4', tier: 1,
      prompt: 'Group CONSULT must apply WHT15. On the withholding tax group, which column do you fill in?',
      form: {
        navPath: 'Tax > Indirect taxes > Withholding tax > Withholding tax groups',
        title: 'Withholding tax groups',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tax_withhold_group_heading_tax_withhold_group', label: 'Withholding tax group', type: 'text', value: 'CONSULT' },
              { id: 'tax_withhold_group_heading_tax_withhold_group_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'add_button', label: 'Add', type: 'button' },
              { id: 'tax_withhold_group_data_tax_withhold_code', label: 'Withholding tax code', type: 'text' },
              { id: 'tax_withhold_name', label: 'Withholding tax name', type: 'text' },
              { id: 'tax_withhold_value', label: 'Value', type: 'number' },
            ],
          },
        ],
      }, answer: ['tax_withhold_group_data_tax_withhold_code'],
      explanation: 'A withholding tax group lists its withholding tax codes on the Setup FastTab; the name and value are displayed from the code. The group is then assigned to vendors.',
      source: U.wht,
    },
    {
      id: 'a4-023', kind: 'form', objectiveId: '1.6.4', tier: 2,
      prompt: 'Vendor V-CONSULT has withholding tax group CONSULT, but no tax is withheld from its payments. Which setting on the vendor was missed?',
      form: {
        navPath: 'Accounts payable > Vendors > All vendors',
        title: 'Vendors',
        actions: ['New', 'Delete', 'Proposed changes', 'On hold', 'Add vendor to another legal entity', 'Contacts', 'View contacts', 'Add contacts'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'list_vend_table_account_num', label: 'Vendor account', type: 'text', value: 'V-CONSULT' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'posting_vend_group', label: 'Group', type: 'text', group: 'Posting' },
            ],
          },
          {
            name: 'Invoice and delivery',
            fields: [
              { id: 'withholding_tax_tax_withhold_calculate', label: 'Calculate withholding tax', type: 'toggle', group: 'Withholding tax' },
              { id: 'withholding_tax_tax_withhold_group', label: 'Withholding tax group', type: 'text', value: 'CONSULT', group: 'Withholding tax' },
            ],
          },
          {
            name: 'Payment',
            fields: [
              { id: 'payment_paym_term_id', label: 'Terms of payment', type: 'text' },
            ],
          },
        ],
      }, answer: ['withholding_tax_tax_withhold_calculate'],
      explanation: 'Withholding tax isn\'t calculated unless Calculate withholding tax is Yes on the vendor\'s Invoice and delivery FastTab. The Withholding tax group alone isn\'t enough.',
      source: U.whtPurch,
    },
    {
      id: 'a4-024', kind: 'form', objectiveId: '1.6.4', tier: 3,
      prompt: 'Halcyon wants buyers to see an estimate of withholding tax on purchase orders and vendor invoices (version 10.0.33 or later). Which parameter do you turn on?',
      form: {
        navPath: 'Tax > Setup > Parameters > General ledger parameters',
        title: 'General ledger parameters',
        actions: [],
        tabs: [
          {
            name: 'Withholding tax',
            fields: [
              { id: 'tax_withhold_invoice_is_post_zero_rated_wht', label: 'Post 0% withholding tax transaction', type: 'toggle' },
              { id: 'tax_withhold_parameters_enable_calc_whtin_invoice', label: 'Estimate withholding tax amount on invoice', type: 'toggle' },
              { id: 'tax_withhold_parameters_check_intersection', label: 'Check withholding tax code', type: 'lookup' },
              { id: 'enable_withholding_tax_global_withholding_tax', label: 'Enable global withholding tax', type: 'toggle' },
              { id: 'withholding_tax_currency_tax_withhold_enable_currency_exch_rate', label: 'Enable advanced withholding tax currency', type: 'toggle', group: 'Withholding tax currency' },
            ],
          },
        ],
      }, answer: ['tax_withhold_parameters_enable_calc_whtin_invoice'],
      explanation: 'Estimate withholding tax amount on invoice adds a Withholding tax button to purchase orders and vendor invoices to estimate the amount. Enable global withholding tax turns on the item-level global feature, which is a different decision.',
      source: U.whtPurch,
    },
    {
      id: 'a4-025', kind: 'form', objectiveId: '1.6.4', tier: 2,
      prompt: 'Grace runs Withholding tax payment for the March interval. Which option must be selected so the payment voucher is posted to the withholding tax settlement account?',
      form: {
        navPath: 'Tax > Declarations > Withholding tax > Withholding tax payment',
        title: 'Withholding tax payment',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'dialog_tax_period', label: 'Settlement period', type: 'text' },
              { id: 'dialog_from_date', label: 'From date', type: 'date', value: '3/1/2027' },
              { id: 'dialog_trans_date', label: 'Transaction date', type: 'date' },
              { id: 'dialog_version', label: 'Withholding tax payment version', type: 'lookup' },
              { id: 'dialog_update', label: 'Update', type: 'toggle' },
            ],
          },
        ],
      }, answer: ['dialog_update'],
      explanation: 'Update posts the withholding tax payment voucher to the settlement account; without it the job only reports. Settlement period and From date choose the interval, and Transaction date is the posting date.',
      source: U.whtPayment,
    },
    {
      id: 'a4-041', kind: 'mcq', objectiveId: '1.6.4', tier: 1,
      prompt: 'Which statements about withholding tax in Dynamics 365 Finance are true? (Choose two.)',
      options: [
        'It doesn\'t create sales tax transactions',
        'Only balance sheet or liability accounts are valid for posting it',
        'It is posted to the Sales tax payable account of a ledger posting group',
        'It is calculated when the vendor invoice is posted, never on the payment',
      ],
      answer: [0, 1],
      explanation: 'Withholding tax is a tax on vendors that doesn\'t create sales tax transactions, and because it is a liability, only balance sheet or liability accounts are valid. It posts to the withholding tax code\'s main account, and in standard purchase transactions it is calculated on the vendor payment journal.',
      source: U.wht,
    },
    {
      id: 'a4-042', kind: 'sequence', objectiveId: '1.6.4', tier: 2,
      prompt: 'Halcyon Germany switches to global withholding tax. Put the first steps in order.',
      steps: [
        'Enable Global withholding tax in Feature management',
        'Set Enable global withholding tax to Yes in General ledger parameters',
        'Set up withholding tax authorities',
        'Set up withholding tax settlement periods',
        'Set up withholding tax codes',
        'Set up withholding tax groups',
      ],
      explanation: 'The feature and parameter come first, then authorities and settlement periods, then codes that use them, then groups that list the codes. Item withholding tax groups and the minimum invoice amount follow.',
      source: U.whtGlobalSetup,
    },
    {
      id: 'a4-043', kind: 'mcq', objectiveId: '1.6.4', tier: 3,
      prompt: 'Halcyon UK wants to use global withholding tax for UK subcontractors. What should the consultant tell them?',
      options: [
        'It can\'t be turned on in the UK, because a localized withholding tax solution exists there',
        'It is available, but only for customer transactions',
        'It is available once Apply sales tax taxation rules is selected',
        'It is available only for intercompany vendors',
      ],
      answer: [0],
      explanation: 'Global withholding tax can\'t be turned on for countries or regions with localized withholding tax solutions, which include the United Kingdom, the United States, India, Brazil and Thailand.',
      source: U.whtGlobal,
    },

    // ================================================= 1.6.5 Calculate and adjust sales tax
    {
      id: 'a4-026', kind: 'form', objectiveId: '1.6.5', tier: 2,
      prompt: 'A supplier\'s invoice shows VAT of GBP 200.03 where Halcyon calculates GBP 200.00, and the supplier\'s figure is right. On the Adjustment tab of the sales tax transactions, which field do you change?',
      form: {
        navPath: 'Accounts payable > Invoices > Invoice journal > Lines > Sales tax',
        title: 'Temporary sales tax transactions',
        actions: ['Distribute amounts'],
        tabs: [
          {
            name: 'Adjustment',
            fields: [
              { id: 'apply', label: 'Apply actual amounts', type: 'button' },
              { id: 'reset', label: 'Reset actual from calculated amounts', type: 'button' },
              { id: 'tmp_tax_regulation_tax_code', label: 'Sales tax code', type: 'text', value: 'VAT20' },
              { id: 'tmp_tax_regulation_source_base_amount_cur', label: 'Amount origin', type: 'number', value: '1,000.00' },
              { id: 'tmp_tax_regulation_source_tax_amount_cur', label: 'Calculated sales tax amount', type: 'number', value: '200.00' },
              { id: 'tmp_tax_regulation_source_regulate_amount_cur', label: 'Actual sales tax amount', type: 'number', value: '200.00' },
              { id: 'tmp_tax_regulation_override_calculated_tax', label: 'Override calculated sales tax', type: 'toggle' },
            ],
          },
        ],
      }, answer: ['tmp_tax_regulation_source_regulate_amount_cur'],
      explanation: 'Enter the supplier\'s amount in Actual sales tax amount for the code. Calculated sales tax amount is the system\'s figure and can\'t be typed over, and Amount origin is the base the tax is calculated on.',
      source: U.resolve,
    },
    {
      id: 'a4-027', kind: 'form', objectiveId: '1.6.5', tier: 2,
      prompt: 'The clerk adjusted the VAT on the wrong invoice. Which button puts the system\'s calculation back?',
      form: {
        navPath: 'Accounts payable > Invoices > Invoice journal > Lines > Sales tax',
        title: 'Temporary sales tax transactions',
        actions: ['Distribute amounts'],
        tabs: [
          {
            name: 'Adjustment',
            fields: [
              { id: 'apply', label: 'Apply actual amounts', type: 'button' },
              { id: 'reset', label: 'Reset actual from calculated amounts', type: 'button' },
              { id: 'tmp_tax_regulation_tax_code', label: 'Sales tax code', type: 'text', value: 'VAT20' },
              { id: 'tmp_tax_regulation_source_tax_amount_cur', label: 'Calculated sales tax amount', type: 'number', value: '200.00' },
              { id: 'tmp_tax_regulation_source_regulate_amount_cur', label: 'Actual sales tax amount', type: 'number', value: '212.40' },
              { id: 'tmp_tax_regulation_override_calculated_tax', label: 'Override calculated sales tax', type: 'toggle', value: 'Yes' },
            ],
          },
        ],
      }, answer: ['reset'],
      explanation: 'Reset actual from calculated amounts replaces the actual amounts with the calculated ones. Apply actual amounts confirms the adjusted figures instead.',
      source: U.adjust,
    },
    {
      id: 'a4-028', kind: 'form', objectiveId: '1.6.5', tier: 3,
      prompt: 'On a pending vendor invoice the clerk has typed the vendor\'s VAT amount into Actual sales tax amount. Which other column must be selected so the typed amount replaces the calculation?',
      form: {
        navPath: 'Accounts payable > Invoices > Invoice journal > Lines > Sales tax',
        title: 'Temporary sales tax transactions',
        actions: ['Distribute amounts'],
        tabs: [
          {
            name: 'Adjustment',
            fields: [
              { id: 'apply', label: 'Apply actual amounts', type: 'button' },
              { id: 'reset', label: 'Reset actual from calculated amounts', type: 'button' },
              { id: 'tmp_tax_regulation_tax_code', label: 'Sales tax code', type: 'text', value: 'VAT20' },
              { id: 'tmp_tax_regulation_source_base_amount_cur', label: 'Amount origin', type: 'number' },
              { id: 'tmp_tax_regulation_source_tax_amount_cur', label: 'Calculated sales tax amount', type: 'number', value: '200.00' },
              { id: 'tmp_tax_regulation_source_regulate_amount_cur', label: 'Actual sales tax amount', type: 'number', value: '200.03' },
              { id: 'tmp_tax_regulation_override_calculated_tax', label: 'Override calculated sales tax', type: 'toggle', value: 'No' },
            ],
          },
        ],
      }, answer: ['tmp_tax_regulation_override_calculated_tax'],
      explanation: 'After entering the correct amount, select Override calculated sales tax so the actual amount is used. Learn also notes that a wrong rate on the code is better fixed on the Sales tax codes page.',
      source: U.resolve,
    },
    {
      id: 'a4-029', kind: 'form', objectiveId: '1.6.5', tier: 2,
      prompt: 'Halcyon\'s retail team enters expenses gross, with VAT included, in general journals. Which General ledger parameter makes new journals default to treating amounts as including sales tax?',
      form: {
        navPath: 'Tax > Setup > Parameters > General ledger parameters',
        title: 'General ledger parameters',
        actions: [],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'tax_item_group', label: 'Item sales tax group', type: 'text' },
              { id: 'tax_calculation_date_type', label: 'Calculation date type', type: 'lookup' },
              { id: 'calculate_principle', label: 'Calculation method', type: 'lookup' },
              { id: 'journal_incl_vat', label: 'Amounts include sales tax', type: 'toggle' },
              { id: 'tax_parameters_delay_tax_calculation', label: 'Delayed tax calculation', type: 'toggle' },
              { id: 'purch_tax_on_operations', label: 'Apply sales tax taxation rules', type: 'toggle' },
              { id: 'copy_of_general_conditional_tax', label: 'Conditional sales tax', type: 'toggle' },
            ],
          },
        ],
      }, answer: ['journal_incl_vat'],
      explanation: 'Amounts include sales tax sets the default for journals; the system then works the tax out of the entered amount. Calculation method decides whether tax is calculated per line or total, and Apply sales tax taxation rules adds tax to purchase costs.',
      source: U.origin,
    },
    {
      id: 'a4-030', kind: 'form', objectiveId: '1.6.5', tier: 3,
      prompt: 'Halcyon\'s Spanish branch may only deduct VAT once the invoice is paid, as local law requires. Which General ledger parameter enables this?',
      form: {
        navPath: 'Tax > Setup > Parameters > General ledger parameters',
        title: 'General ledger parameters',
        actions: [],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'calculate_principle', label: 'Calculation method', type: 'lookup' },
              { id: 'journal_incl_vat', label: 'Amounts include sales tax', type: 'toggle' },
              { id: 'purch_tax_on_operations', label: 'Apply sales tax taxation rules', type: 'toggle' },
              { id: 'copy_of_general_conditional_tax', label: 'Conditional sales tax', type: 'toggle' },
              { id: 'copy_of_general_check_intersection', label: 'Check sales tax code', type: 'lookup' },
            ],
          },
          {
            name: 'Tax options',
            fields: [
              { id: 'cashdiscount_reverse_on_cash_disc', label: 'Reverse sales tax on cash discount', type: 'toggle', group: 'Cash discount' },
            ],
          },
        ],
      }, answer: ['copy_of_general_conditional_tax'],
      explanation: 'With Conditional sales tax selected, no sales tax can be deducted until the invoice is paid. Codes, groups and ledger posting groups must also be set up to support it.',
      source: U.overview,
    },
    {
      id: 'a4-044', kind: 'mcq', objectiveId: '1.6.5', tier: 2,
      prompt: 'A line has net amount 10.00. DUTY1 is 10% (Percentage of net amount), DUTY2 is 20% (Percentage of net amount) and SALESTAX is 25% (Percentage of gross amount). What is the SALESTAX amount?',
      options: ['3.25', '2.50', '2.80', '4.00'],
      answer: [0],
      explanation: 'The duties are 1.00 and 2.00, so the gross amount is 13.00, and 25% of 13.00 is 3.25. 2.50 would be 25% of the net amount, which is what Percentage of net amount would give.',
      source: U.origin,
    },
    {
      id: 'a4-045', kind: 'match', objectiveId: '1.6.5', tier: 2,
      prompt: 'Match each Origin to how the tax is calculated.',
      pairs: [
        { left: 'Percentage of net amount', right: 'A percentage of the line amount, excluding other taxes' },
        { left: 'Percentage of gross amount', right: 'A percentage of the line amount plus all other taxes on the line' },
        { left: 'Percentage of sales tax', right: 'A percentage of another tax code\'s amount' },
        { left: 'Amount per unit', right: 'A fixed amount multiplied by the quantity' },
        { left: 'Calculated percentage of the net amount', right: 'Depends on whether amounts include sales tax on the document' },
      ],
      explanation: 'The Origin field on the Calculation FastTab decides the base. Percentage of net amount is the default; tax-on-tax can only be one level deep.',
      source: U.origin,
    },
    {
      id: 'a4-046', kind: 'bucket', objectiveId: '1.6.5', tier: 3,
      prompt: 'A vendor invoice doesn\'t match Halcyon\'s VAT calculation. Sort each situation by the right fix.',
      buckets: ['Change the tax groups on the lines', 'Adjust the actual sales tax amount', 'Put the invoice on hold'],
      cards: [
        { text: 'The vendor used a different, correct sales tax code', bucket: 'Change the tax groups on the lines' },
        { text: 'The vendor\'s total VAT differs by a few pence and their figure is right', bucket: 'Adjust the actual sales tax amount' },
        { text: 'The purchase order is right and the vendor\'s VAT is wrong', bucket: 'Put the invoice on hold' },
        { text: 'The line should be exempt and the vendor treated it correctly', bucket: 'Change the tax groups on the lines' },
        { text: 'Rounding on the vendor\'s side gives GBP 0.01 more tax', bucket: 'Adjust the actual sales tax amount' },
      ],
      explanation: 'Different codes are fixed by changing tax groups, differing amounts by entering the actual amount and overriding, and when the order is right and the vendor wrong the invoice is held until a new one arrives.',
      source: U.resolve,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Sales tax code', definition: 'Holds the rate (under Values), the calculation rules (Origin) and links to a settlement period and a ledger posting group. No tax is calculated without a value.', objectiveId: '1.6.1', url: U.codes },
    { term: 'Sales tax group', definition: 'A list of sales tax codes attached to customers and vendors, for example domestic or EU trade. Codes can be marked Exempt or Use tax.', objectiveId: '1.6.1', url: U.groups },
    { term: 'Item sales tax group', definition: 'A list of sales tax codes attached to items and procurement categories. Only codes in both this group and the sales tax group are calculated.', objectiveId: '1.6.1', url: U.groups },
    { term: 'Sales tax authority', definition: 'The entity tax is reported and paid to. Linking a vendor account lets settlement create an open vendor invoice. Holds the report layout and rounding rule.', objectiveId: '1.6.1', url: U.authorities },
    { term: 'Sales tax settlement period', definition: 'Defines how often tax is reported and paid (period interval unit and duration) and the authority and terms of payment. Intervals must not overlap.', objectiveId: '1.6.1', url: U.periods },
    { term: 'Origin', definition: 'Field on the Calculation FastTab of a sales tax code that decides the base: net amount, gross amount, another tax, amount per unit or calculated percentage.', objectiveId: '1.6.5', url: U.origin },
    { term: 'Ledger posting group', definition: 'Defines the main accounts sales tax posts to: Sales tax payable, Sales tax receivable, Use tax expense, Use tax payable and the Settlement account.', objectiveId: '1.6.2', url: U.lpg },
    { term: 'Sales tax payable', definition: 'Main account for outgoing tax collected on sales and owed to the authority (output tax).', objectiveId: '1.6.2', url: U.lpg },
    { term: 'Sales tax receivable', definition: 'Main account for incoming tax charged by vendors that can be reclaimed (input tax). Unavailable when Apply sales tax taxation rules is on.', objectiveId: '1.6.2', url: U.lpg },
    { term: 'Use tax', definition: 'Tax that the buyer accounts for itself because the vendor didn\'t charge it, such as EU reverse charge. Posts to Use tax expense and Use tax payable.', objectiveId: '1.6.2', url: U.trLpg },
    { term: 'Settlement account', definition: 'Main account that receives the net tax balance when Settle and post sales tax runs, unless the authority is linked to a vendor.', objectiveId: '1.6.2', url: U.lpg },
    { term: 'Apply sales tax taxation rules', definition: 'General ledger parameter (mainly US) that adds tax paid to vendors to the purchase cost instead of a receivable account.', objectiveId: '1.6.2', url: U.trLpg },
    { term: 'Settle and post sales tax', definition: 'Periodic job that offsets the tax accounts for a settlement period interval and posts the balance to the settlement account or an open vendor invoice.', objectiveId: '1.6.3', url: U.payment },
    { term: 'Sales tax payment version', definition: 'Original is the first settlement of an interval and runs once; Latest corrections settles tax posted after the original settlement.', objectiveId: '1.6.3', url: U.payment },
    { term: 'Include corrections', definition: 'Includes corrections in settlement and periodic reporting. Set per settlement period, by default from version 10.0.47.', objectiveId: '1.6.3', url: U.periods },
    { term: 'Conditional sales tax', definition: 'Tax that is due in proportion to the amount actually paid, so it is settled when the payment posts rather than when the invoice posts.', objectiveId: '1.6.3', url: U.overview },
    { term: 'Withholding tax', definition: 'Tax deducted from a payment to a vendor and paid to the authority. Creates no sales tax transactions and posts only to balance sheet accounts.', objectiveId: '1.6.4', url: U.wht },
    { term: 'Withholding tax group', definition: 'A list of withholding tax codes assigned to vendors (and customers), used with Calculate withholding tax on the vendor.', objectiveId: '1.6.4', url: U.wht },
    { term: 'Calculate withholding tax', definition: 'Vendor setting on the Invoice and delivery FastTab. Without it no withholding tax is calculated, even if a group is assigned.', objectiveId: '1.6.4', url: U.whtPurch },
    { term: 'Global withholding tax', definition: 'Feature that calculates withholding tax at item level for vendors and customers. Not available where a localized solution exists, such as the UK or US.', objectiveId: '1.6.4', url: U.whtGlobal },
    { term: 'Actual sales tax amount', definition: 'Adjustable tax amount per code on the sales tax transactions Adjustment tab, used with Override calculated sales tax when a vendor\'s figure is right.', objectiveId: '1.6.5', url: U.resolve },
  ],
};

export default pack;
