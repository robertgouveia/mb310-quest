// Act 1 - Finance HQ (MB-310 objectives 1.1.1-1.1.6 and 1.2.1-1.2.3)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const GL = 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger';
const TR = 'https://learn.microsoft.com/en-us/training/modules';

const U = {
  dims: `${GL}/financial-dimensions`,
  defineDims: `${GL}/tasks/define-financial-dimensions`,
  dimSets: `${GL}/financial-dimension-sets`,
  tags: `${GL}/financial-tag`,
  tagsVsDims: `${GL}/financial-tag-financial-dimension`,
  planCoa: `${GL}/plan-chart-of-accounts`,
  createMain: `${GL}/tasks/create-main-account`,
  mainTypes: `${GL}/main-account-types`,
  mainCats: `${GL}/tasks/set-up-main-account-categories`,
  trMainCats: `${TR}/set-up-chart-accounts-finance/main-account-categories`,
  trMainInfo: `${TR}/set-up-chart-accounts-finance/main-account-information`,
  trMainValidation: `${TR}/set-up-chart-accounts-finance/main-account-validation-options`,
  alias: `${GL}/tasks/set-up-ledger-account-alias`,
  trBalanceControl: `${TR}/general-ledger-daily-procedures-dyn365-finance/2-balance-control-accounts`,
  postingPractices: `${GL}/recommended-practices-pstg-prfles`,
  defaultDims: `${GL}/dimensions-default-values`,
  accStructures: `${GL}/configure-account-structures`,
  createStructures: `${GL}/tasks/create-account-structures`,
  advRules: `${GL}/tasks/create-assign-advanced-rule-structures`,
  advRulesDev: 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/financial/ledgeraccountcombinations',
  structBest: `${GL}/account-structure-best-practices`,
  configureLedger: `${GL}/configure-ledger`,
  ledgerSubledger: `${GL}/ledger-subledger`,
  importRates: `${GL}/import-currency-exchange-rates`,
  trRates: `${TR}/configure-currencies-dyn365-finance/3-currency-exchange-rate`,
  trCurrencies: `${TR}/configure-currencies-dyn365-finance/2-currency-conv`,
  revalProfile: `${GL}/currency-revalue-posting-profile`,
  glReval: `${GL}/foreign-currency-revaluation-general-ledger`,
  dualCurrency: `${GL}/dual-currency`,
};

const pack: ContentPack = {
  actId: 'a1',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a1m1
    {
      missionId: 'a1m1',
      story:
        "Priya Okafor, CFO: \"Welcome to Halcyon. Right now every cost lands in one big bucket, so I can't tell whether Production or Sales is overspending, or which business unit makes money. I need every transaction labelled by department, cost centre and business unit. And the AP team keeps asking to track purchase order numbers on journal lines, which I suspect is a different problem altogether.\"",
      concepts: [
        {
          heading: 'Why accountants label transactions',
          body:
            "Every financial transaction is recorded against an account, such as \"Travel expense\". The account tells you WHAT the money was for, but not WHO spent it or WHERE.\n\nA financial dimension is an extra label on the transaction, such as Department = Production or Cost centre = CC-100. With dimensions you can produce a profit and loss statement per department, or a trial balance per business unit, without creating a separate account for every combination.\n\nIn Dynamics 365 Finance the dimension values become segments of the ledger account, for example 600150-SALES-CC100.",
        },
        {
          heading: 'Custom vs entity-backed dimensions',
          body:
            "Create dimensions at General ledger > Chart of accounts > Dimensions > Financial dimensions. The Use values from field decides the type.\n\n- Custom dimension: you type the values yourself on the Financial dimension values page. Custom dimensions are always shared across all legal entities.\n- Entity-backed dimension: values come from an existing table, such as Customers, Projects or operating units (Departments). Some are shared, some are company-specific.\n- Entity-backed values only appear in the dimension framework after they are used, for example on a transaction or posting profile.\n- To rename or delete an entity-backed value, change the source record, not the dimension value page.",
        },
        {
          heading: 'Naming and activation rules',
          body:
            "- Dimension names must start with a letter or underscore, and contain only letters, numbers or underscores. No spaces.\n- Dimension values can be up to 30 characters. Custom dimensions can use a format mask (# for digits, & for letters).\n- Never use the chart of accounts delimiter (for example the hyphen) inside a dimension value.\n- A new dimension must be activated before you can add it to an account structure or use it. Activation requires maintenance mode, and Activate all processes every pending change at once.\n- Dimensions can't be deactivated. Remove them from the account structure instead.",
        },
        {
          heading: 'Dimension sets and fixed dimensions',
          body:
            "A financial dimension set is an ordered list of dimensions used to summarise balances, for example for the trial balance. A set can hold up to eleven dimensions. The only standard set contains just the main account. Use Create, Update, Rebuild and Clear balances to manage set balances. Limit the number of sets with balances, because updating them affects posting.\n\nA fixed dimension is set on a main account (Legal entity overrides > Default dimensions > Fixed value). At posting it replaces whatever value the user entered, even a blank. The journal does not stop the user changing it on screen; the posted voucher shows the fixed value.",
        },
        {
          heading: 'Financial tags: the lightweight alternative',
          body:
            "Financial tags are user-defined fields stored on accounting entries. Use them for values with little reuse, such as purchase order numbers or payment references. Using dimensions for those would explode the number of ledger account combinations and slow down year-end close and revaluation.\n\n- Turn on the Financial tags feature in Feature management.\n- Set the tag delimiter on General ledger parameters first. It can't be changed later.\n- Each legal entity can have up to 20 tags. Tags are legal-entity specific.\n- Tags are not validated, are not in account structures or dimension sets, and can't be deleted, only deactivated.\n- Tag values can be corrected after posting with Edit internal voucher data.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon dimension design',
        body:
          "Halcyon creates three dimensions:\n\n- BusinessUnit: entity-backed, Use values from = Business units (operating units).\n- Department: entity-backed, Use values from = Departments (Sales, Production, Admin).\n- CostCentre: custom dimension with format mask CC-###, values CC-100, CC-200.\n\nThe administrator activates all three in a maintenance window, then adds them to the account structures. A dimension set BusinessUnit + MainAccount gives Priya a trial balance by business unit.\n\nFor purchase order numbers, Halcyon creates a financial tag PO_number with Value type = Text instead of a dimension, because PO numbers are never reused.",
      },
      learnLinks: [
        { title: 'Financial dimensions', url: U.dims },
        { title: 'Define financial dimensions', url: U.defineDims },
        { title: 'Financial dimension sets', url: U.dimSets },
        { title: 'Default financial dimensions on financial journals (fixed dimensions)', url: U.defaultDims },
        { title: 'Financial tags', url: U.tags },
        { title: 'Differences between financial tags and financial dimensions', url: U.tagsVsDims },
      ],
    },
    // ------------------------------------------------------------ a1m2
    {
      missionId: 'a1m2',
      story:
        "Priya Okafor: \"The UK, US and German companies each kept their own list of accounts in spreadsheets, and none of them match. I want one chart of accounts for the whole group, with exceptions where a country really needs them. People also keep posting directly to the receivables control account, which breaks our reconciliations.\"",
      concepts: [
        {
          heading: 'Accounting basics: accounts, debits and credits',
          body:
            "A main account is a bucket in the general ledger, such as Cash, Accounts receivable or Sales revenue. Every journal entry has equal debits and credits.\n\n- Balance sheet accounts show what the company owns (assets), owes (liabilities) and the owners' stake (equity) at a point in time. Their balances carry forward into the new year.\n- Profit and loss accounts show revenue and expenses for a period. At year end they are closed into retained earnings.\n- Assets and expenses normally carry a debit balance. Liabilities, equity and revenue normally carry a credit balance.",
        },
        {
          heading: 'Chart of accounts and main account types',
          body:
            "A chart of accounts is the list of main accounts. In D365 one chart of accounts can be shared by many legal entities; each legal entity picks its chart on the Ledger page. You can't change the chart once transactions are posted in that legal entity.\n\nMain account types (General ledger > Chart of accounts > Accounts > Main accounts):\n- Profit and loss, Revenue, Expense: operating accounts.\n- Balance sheet, Asset, Liability, Equity: balance accounts.\n- Total: sums account intervals; you can't post to it.\n- Reporting: header lines for reporting only.\n\nFinancial analysis needs the granular types Revenue, Expense, Asset, Liability and Equity.",
        },
        {
          heading: 'Key controls on a main account',
          body:
            "- Do not allow manual entry: blocks manual journal posting and imports. Use it on accounts that posting profiles control, such as AR and AP summary accounts.\n- Suspended: stops all posting to the account.\n- DB/CR requirement: the account accepts only debits or only credits; checked at validation and posting.\n- DB/CR proposal: the default side when the account is entered.\n- Posting validation for currency, user, posting type and sales tax posting type: Optional, Required, Specify single valid option, or Specify multiple valid options.\n- Main account category: groups accounts for default financial reports and Power BI.",
        },
        {
          heading: 'Categories, aliases and balance control',
          body:
            "- Main account categories (Chart of accounts > Accounts > Main account categories) give more detailed grouping than the type, for example Cash or Accounts receivable. Default categories can be renamed or closed but not deleted. Use Link main accounts to assign accounts.\n- Ledger account alias: a shortcut that fills in a full account and dimension combination. Fields include Account structure, Company, Ledger account alias definition and Initial focus.\n- Balance control accounts let you see the current and expected balance of liquidity accounts such as petty cash while entering a journal (Inquiries > Balance control). Bank accounts already count as balance control accounts.",
        },
        {
          heading: 'Legal entity overrides',
          body:
            "Main accounts and custom dimensions are shared, but not every value suits every company. The Legal entity overrides section on a main account or dimension value lets you, per legal entity:\n\n- Mark the value Suspended.\n- Set an active period (Active from / Active to).\n- Set an owner.\n- On main accounts, set Default dimensions, including fixed dimension values.\n\nOverrides at the shared level can't be more restrictive than overrides at the legal entity level. Microsoft recommends one shared chart of accounts plus overrides, rather than separate charts per company.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon shared chart',
        body:
          "Halcyon creates one chart of accounts, HAL-COA, and selects it on the Ledger page of the UK, US and German legal entities.\n\n- 110110 Cash at bank: type Asset, category Cash.\n- 130100 Accounts receivable: type Asset, Do not allow manual entry selected, because customer posting profiles post to it.\n- 401100 Product sales: type Revenue, DB/CR requirement left blank.\n- 618500 German works council costs: legal entity override marks it Suspended for the UK and US companies.\n\nThe AP clerk creates the alias PETTY that fills 110300-ADMIN-CC100 with Initial focus on CostCentre.",
      },
      learnLinks: [
        { title: 'Plan your chart of accounts', url: U.planCoa },
        { title: 'Create a main account', url: U.createMain },
        { title: 'Main account types', url: U.mainTypes },
        { title: 'Set up main account categories', url: U.mainCats },
        { title: 'Training: Main account information', url: U.trMainInfo },
        { title: 'Training: Main account validation options', url: U.trMainValidation },
        { title: 'Set up a ledger account alias', url: U.alias },
        { title: 'Training: Using balance control accounts', url: U.trBalanceControl },
        { title: 'Recommended practices for posting profiles', url: U.postingPractices },
      ],
    },
    // ------------------------------------------------------------ a1m3
    {
      missionId: 'a1m3',
      story:
        "Priya Okafor: \"We have dimensions and a chart of accounts. Now I need rules. Balance sheet accounts only need a business unit, but every expense must carry department and cost centre too. And on sales accounts only, I want the customer captured. Can the system enforce that, so nobody posts rubbish combinations?\"",
      concepts: [
        {
          heading: 'What an account structure does',
          body:
            "An account structure is a set of rules that says which dimensions go with which main accounts, in what order, and which values are allowed. It is the link between the chart of accounts and the dimensions.\n\nCreate it at General ledger > Chart of accounts > Structures > Configure account structures, then assign it to each legal entity on the Ledger page (Account structures FastTab). One structure can be shared by many legal entities.\n\nA common design is two structures: one for balance sheet accounts and one for profit and loss accounts.",
        },
        {
          heading: 'Segments and allowed values',
          body:
            "- Every structure must include the main account segment, though it doesn't have to be first. Microsoft recommends placing it first.\n- Up to 11 segments: the main account plus up to 10 dimensions.\n- Allowed values use operators such as is between and includes, begins with, ends with, is like.\n- * allows all non-blank values. Add \"\" to also allow blank.\n- Separate criteria with semicolons, never commas.\n- Criteria are compared as strings, not numbers.\n- One grid line holds up to seven criteria per segment; use Duplicate for more.",
        },
        {
          heading: 'One home per main account',
          body:
            "A main account value can exist in only one structure assigned to a ledger. Otherwise the system can't decide which structure applies and reports overlapping criteria when you activate.\n\nActivation always compares the draft you are activating against the ACTIVE versions of the other structures. To move accounts between structures, remove them first, activate, then add them to the new structure and activate again.\n\nThe Validate button is a limited check. Full overlap detection only runs at activation.",
        },
        {
          heading: 'Activating structures',
          body:
            "- Select Edit to create a draft while the original stays active.\n- Select Validate, then Activate.\n- Activation runs as a batch job and synchronises all unposted transactions to the new rules. Posted transactions are not changed.\n- Unlike dimension activation, structure activation can't run in maintenance mode.\n- If activation fails, the structure goes back to Draft; check the batch job log, usually for overlapping criteria.\n- Don't cancel a running activation; it restarts from scratch.",
        },
        {
          heading: 'Advanced rules',
          body:
            "Advanced rules add extra segments only when a condition is met, for example add Customer only when the main account is a sales account.\n\n1. Create an advanced rule structure (Structures > Advanced rule structures), add segments, activate it.\n2. On the account structure select Advanced rules, create a rule, add criteria (Where main account is between 400000 and 499999).\n3. Attach the advanced rule structure, then activate the account structure.\n\nGotchas: rules only validate the Ledger account type; budgeting ignores advanced rules; with rules a ledger account can reach 16 segments; more than about 20 rules per structure slows activation.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon structures',
        body:
          "HAL-BS: MainAccount 100000..399999 | BusinessUnit *;\"\"\n\nHAL-PL: MainAccount 400000..999999 | BusinessUnit * | Department * | CostCentre *\n\nAdvanced rule SALESCUST on HAL-PL: where MainAccount is between 400000 and 499999, add the advanced rule structure CUSTOMER (segment Customer, value *, blank not allowed).\n\nBoth structures are activated and added to the Ledger page of all three Halcyon legal entities. Because the ranges don't overlap, activation succeeds.",
      },
      learnLinks: [
        { title: 'Account structures overview', url: U.accStructures },
        { title: 'Creating, modifying, and deleting account structures', url: U.createStructures },
        { title: 'Create and assign advanced rule structures', url: U.advRules },
        { title: 'Best practices for account structures', url: U.structBest },
        { title: 'Ledger account combinations (advanced rules)', url: U.advRulesDev },
        { title: 'Configure ledgers', url: U.configureLedger },
      ],
    },
    // ------------------------------------------------------------ a1m4
    {
      missionId: 'a1m4',
      story:
        "Priya Okafor: \"Our US arm sells in dollars and the German plant buys in euros, but the board reads everything in pounds. Last quarter someone typed exchange rates by hand and got two of them backwards. I want rates imported automatically, every foreign-currency balance revalued at month end, and the gains and losses landing on the right accounts.\"",
      concepts: [
        {
          heading: 'Currency basics',
          body:
            "When Halcyon UK buys parts priced in euros, the invoice is in the transaction currency (EUR), but the books are kept in the accounting currency (GBP). An exchange rate converts one to the other.\n\nRates move. If you owe EUR 10,000 and the euro strengthens before you pay, the payment costs more pounds: a currency loss. While the invoice is still open, the gain or loss is unrealized. When it's settled, it becomes realized.\n\nRevaluation restates open foreign-currency balances at a new rate and posts the unrealized difference.",
        },
        {
          heading: 'Exchange rate types and rates',
          body:
            "- Exchange rate types (General ledger > Currencies > Exchange rate types) group rates, for example Default, Buy, Sell, Spot, Budget. They are shared across all legal entities.\n- Rates are entered on Currency exchange rates per type and currency pair, with a Start date. The latest rate on or before the transaction date is used.\n- A currency pair exists only once per type; you can't enter the reciprocal (EUR to GBP if GBP to EUR exists). The system calculates the reciprocal.\n- Conversion factor is usually 1 or 100.\n- EUR is the default triangulation currency.",
        },
        {
          heading: 'Importing rates from providers',
          body:
            "1. On Configure exchange rate providers (General ledger > Currencies), add a provider such as the European Central Bank or OANDA and fill in its Key/Value settings (OANDA needs an API key).\n2. Run Import currency exchange rates, optionally in batch.\n\nImport options:\n- Exchange rate type and Exchange rate provider\n- Import as of: current date or a date range\n- Create necessary currency pairs\n- Override existing exchange rates\n- Prevent import on national holiday\n- Rate from the previous day (European Central Bank only)",
        },
        {
          heading: 'Accounting and reporting currency',
          body:
            "On General ledger > Ledger setup > Ledger:\n\n- Accounting currency: the home currency on every voucher.\n- Reporting currency: optional second currency, often the parent's currency for consolidation.\n- Accounting currency exchange rate type and Reporting currency exchange rate type. If the reporting type is blank, the accounting type is used.\n- Budget exchange rate type for budgets.\n\nWith dual currency, the reporting amount is translated directly from the transaction currency, not via the accounting currency. The Reporting currency adjustment journal posts adjustments in the reporting currency only.",
        },
        {
          heading: 'Where revaluation gains and losses post',
          body:
            "- Ledger page, Accounts for currency revaluation FastTab: default realized gain, realized loss, unrealized gain and unrealized loss accounts.\n- Currency revaluation accounts page: different accounts per currency.\n- Currency revaluation posting profile (General ledger > Currencies): tabs for General ledger, Accounts payable, Accounts receivable and Bank. Currency code All or Table; Account code All, Group or Table. Realized gain/loss is available only for AP and AR. Lowest level of defaulting decides whether Currency or Account wins.\n\nIf no posting profile exists, the Ledger page accounts are used. On each main account, set Foreign currency revaluation and its Exchange rate type for GL revaluation.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon currencies',
        body:
          "Ledger setup:\n- Halcyon UK: Accounting currency GBP, no reporting currency needed.\n- Halcyon US: Accounting currency USD, Reporting currency GBP.\n- Halcyon Germany: Accounting currency EUR, Reporting currency GBP.\n\nAll use exchange rate type Default for both currencies. Rates import every morning from the European Central Bank provider with Create necessary currency pairs selected.\n\nThe posting profile sends unrealized gains on EUR to account 801602 (Currency code Table = EUR, Account code All) and everything else to 801600 (All / All).",
      },
      learnLinks: [
        { title: 'Training: Configure and import currency exchange rates', url: U.trRates },
        { title: 'Training: Set up currencies and conversions', url: U.trCurrencies },
        { title: 'Import currency exchange rates', url: U.importRates },
        { title: 'Configure ledgers', url: U.configureLedger },
        { title: 'Dual currency', url: U.dualCurrency },
        { title: 'Currency revaluation posting profiles', url: U.revalProfile },
        { title: 'Foreign currency revaluation for General ledger', url: U.glReval },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 1.1.1 Financial dimensions
    {
      id: 'a1-001',
      kind: 'mcq',
      objectiveId: '1.1.1',
      tier: 1,
      prompt:
        'Halcyon creates a custom financial dimension named CostCentre. Which statement about custom dimensions is true?',
      options: [
        'Custom dimensions are always shared across all legal entities.',
        'Custom dimension values are created in the Customers or Projects page.',
        'Custom dimensions are always company-specific.',
        'Custom dimension values appear only after they are used on a transaction.',
      ],
      answer: [0],
      explanation:
        'Custom dimension values are maintained manually on the Financial dimension values page and the dimension is always shared across legal entities. Creating values in a source entity and appearing only after first use describe entity-backed dimensions, and only some entity-backed dimensions are company-specific.',
      source: U.dims,
    },
    {
      id: 'a1-002',
      kind: 'mcq',
      objectiveId: '1.1.1',
      tier: 3,
      prompt:
        'Halcyon added a new customer yesterday and created an entity-backed Customer dimension last month. The new customer does not appear in the Financial dimension values list, and the analyst wants to rename an existing customer value there. What should you tell her? (Choose two.)',
      options: [
        'The new customer will appear once it is used, for example on a transaction or posting profile.',
        'Rename the value by changing the customer record itself.',
        'Run Activate all again to load the new customer.',
        'Rename the value directly on the Financial dimension values page.',
        'Recreate the dimension as a custom dimension so new customers appear.',
      ],
      answer: [0, 1],
      explanation:
        'Entity-backed values only enter the dimension framework when they are referenced in a transaction, posting profile, journal or similar, and renames must be made in the source entity. You cannot edit entity-backed values or descriptions on the Financial dimension values page, and re-activation or switching to a custom dimension does not address either need.',
      source: U.dims,
    },
    {
      id: 'a1-003',
      kind: 'sequence',
      objectiveId: '1.1.1',
      tier: 2,
      prompt: 'Put the steps to create and use a new custom dimension, CostCentre, in the correct order.',
      steps: [
        'Go to General ledger > Chart of accounts > Dimensions > Financial dimensions and select New.',
        'In Use values from, select Custom dimension and enter the Dimension name CostCentre.',
        'Optionally define a format mask such as CC-###.',
        'Put the system in maintenance mode and select Activate.',
        'Select Dimension values and create values such as CC-100 with a description.',
        'Add the activated dimension as a segment in an account structure.',
      ],
      explanation:
        'You create the dimension, choose Custom dimension, and can set a format mask while defining it. Activation needs maintenance mode and must happen before the dimension can be consumed, for example in an account structure. Values can be entered before or after activation, but adding the dimension to a structure always comes after activation.',
      source: U.defineDims,
    },
    {
      id: 'a1-004',
      kind: 'match',
      objectiveId: '1.1.1',
      tier: 1,
      prompt: 'Match each dimension term to its meaning.',
      pairs: [
        { left: 'Entity-backed dimension', right: 'Values come from an existing table chosen in Use values from' },
        { left: 'Financial dimension set', right: 'Ordered list of dimensions used to summarise balances, such as on the trial balance' },
        { left: 'Fixed dimension', right: 'Value on a main account that replaces the entered value at posting' },
        { left: 'Format mask', right: 'Controls what users can type for custom dimension values' },
        { left: 'Activate all', right: 'Processes every pending dimension addition, rename or deletion at once' },
      ],
      explanation:
        'These are the core dimension terms on the Financial dimensions and Financial dimension sets pages. Note that a fixed dimension is set on the main account legal entity override, not on the dimension itself, and that Activate all needs maintenance mode.',
      source: U.defineDims,
    },
    {
      id: 'a1-005',
      kind: 'bucket',
      objectiveId: '1.1.1',
      tier: 2,
      prompt: 'Sort each statement into the type of financial dimension it describes.',
      buckets: ['Custom dimension', 'Entity-backed dimension'],
      cards: [
        { text: 'Values are created manually on the Financial dimension values page', bucket: 'Custom dimension' },
        { text: 'Always shared across legal entities', bucket: 'Custom dimension' },
        { text: 'Can use a format mask such as CC-###', bucket: 'Custom dimension' },
        { text: 'Values come from a table such as Projects or Customers', bucket: 'Entity-backed dimension' },
        { text: 'Can be company-specific (company-striped)', bucket: 'Entity-backed dimension' },
        { text: 'Rename a value by changing the source record', bucket: 'Entity-backed dimension' },
        { text: 'A new value is available only after it is first used', bucket: 'Entity-backed dimension' },
      ],
      explanation:
        'Custom dimensions are fully maintained on the Financial dimension values page, are always shared, and support format masks. Entity-backed dimensions take values from a system entity, may be company-specific, and their values must be renamed in the source entity and only show once used.',
      source: U.dims,
    },
    {
      id: 'a1-006',
      kind: 'form',
      objectiveId: '1.1.1',
      tier: 2,
      prompt:
        'Halcyon wants a Department dimension whose values come straight from the Departments operating units, so nobody has to type them twice. Which field determines this?',
      form: {
        navPath: 'General ledger > Chart of accounts > Dimensions > Financial dimensions',
        title: 'Financial dimensions',
        actions: ['New', 'Delete', 'Activate all', 'Dimension values', 'Derived dimensions', 'Set up hierarchies', 'Translations', 'Main account translation'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'entity_list', label: 'Use values from', type: 'lookup' },
              { id: 'dimension_attribute_name', label: 'Dimension name', type: 'text', value: 'Department' },
              { id: 'description_report_column_name', label: 'Report column name', type: 'text' },
            ],
          },
          {
            name: 'Administration',
            fields: [
              { id: 'mask', label: 'Dimension value mask', type: 'text' },
              { id: 'dimension_attribute_copy_values_on_create', label: 'Copy values on dimension value creation', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['entity_list'],
      explanation:
        'Use values from selects the system entity that backs the dimension; choosing Departments makes it entity-backed. Dimension name and Report column name are only labels, and Dimension value mask applies only to custom dimensions, whose values you type yourself.',
      source: U.defineDims,
    },

    // ================================================= 1.1.6 Financial tags
    {
      id: 'a1-007',
      kind: 'mcq',
      objectiveId: '1.1.6',
      tier: 1,
      prompt: 'How many user-defined financial tags can each legal entity define?',
      options: ['10', '11', '16', '20'],
      answer: [3],
      explanation:
        'Each legal entity can define up to 20 financial tags. Eleven is the maximum number of dimensions in a dimension set or segments in an account structure, and 16 is the segment maximum when advanced rules are added.',
      source: U.tags,
    },
    {
      id: 'a1-008',
      kind: 'mcq',
      objectiveId: '1.1.6',
      tier: 3,
      prompt:
        'Halcyon AP wants to record the external payment reference on every vendor payment journal line. References are never reused, posting must stay fast, and the controller wants to fix typos after posting. What should you recommend?',
      options: [
        'A financial tag with Value type Text.',
        'A custom financial dimension added to the balance sheet account structure.',
        'An entity-backed dimension using values from Vendor payments.',
        'A ledger account alias for each payment reference.',
      ],
      answer: [0],
      explanation:
        'Tags are meant for non-reusable values such as reference numbers, have minimal performance impact, and can be edited after posting with Edit internal voucher data. Using a dimension for unique references would explode the number of ledger account combinations, slow year-end and revaluation, and dimension values cannot be edited after posting. Aliases are data-entry shortcuts, not tracking fields.',
      source: U.tagsVsDims,
    },
    {
      id: 'a1-009',
      kind: 'mcq',
      objectiveId: '1.1.6',
      tier: 2,
      prompt: 'Which statements about financial tags are true? (Choose two.)',
      options: [
        'After a tag is created it can be deactivated but not deleted.',
        'The tag delimiter can be changed at any time on General ledger parameters.',
        'Tags are included in financial dimension sets so the trial balance can show balances per tag.',
        'Tag values on a List type tag are not validated against the list.',
        'Default tag values can be defined on customers and vendors.',
      ],
      answer: [0, 3],
      explanation:
        'Tags can be deactivated but never deleted, and List or Custom list tags do not validate entered values (use Fixed list or Fixed custom list for that). The delimiter cannot be changed after it is defined, tags are not part of dimension sets, and master data such as customers and vendors does not hold default tag values.',
      source: U.tags,
    },
    {
      id: 'a1-010',
      kind: 'sequence',
      objectiveId: '1.1.6',
      tier: 2,
      prompt: 'Put the steps to start using a financial tag at Halcyon UK in the correct order.',
      steps: [
        'Enable the Financial tags feature in the Feature management workspace.',
        'On General ledger parameters, Financial tags, define the tag delimiter.',
        'Go to General ledger > Chart of accounts > Financial tags > Financial tags and select New.',
        'Enter a label using only letters, numbers and underscores, for example PO_number.',
        'Select the Value type, such as Text, List or Custom list.',
        'Select Activate.',
      ],
      explanation:
        'The feature must be on before anything else, and Microsoft advises defining the delimiter before any tags because it cannot be changed later. Then create the tag, give it a valid label, choose its value type, and activate it so it becomes available on transactions.',
      source: U.tags,
    },
    {
      id: 'a1-011',
      kind: 'bucket',
      objectiveId: '1.1.6',
      tier: 2,
      prompt: 'Sort each characteristic into financial dimensions or financial tags.',
      buckets: ['Financial dimensions', 'Financial tags'],
      cards: [
        { text: 'Must be included in an account structure before use', bucket: 'Financial dimensions' },
        { text: 'Values default from master data such as customers', bucket: 'Financial dimensions' },
        { text: 'Set up globally with legal entity overrides', bucket: 'Financial dimensions' },
        { text: 'Cannot be edited on posted transactions', bucket: 'Financial dimensions' },
        { text: 'Set up per legal entity', bucket: 'Financial tags' },
        { text: 'Can be activated or deactivated at any time', bucket: 'Financial tags' },
        { text: 'No balances on the trial balance; values shown on detailed transactions', bucket: 'Financial tags' },
        { text: 'Best for non-reusable values such as document numbers', bucket: 'Financial tags' },
      ],
      explanation:
        'Dimensions are structured: they live in account structures, default from master data, are global with overrides, and are locked once posted. Tags are legal-entity specific, unstructured, can be toggled on and off, are best for one-off references, and are not summarised in dimension sets.',
      source: U.tagsVsDims,
    },
    {
      id: 'a1-012',
      kind: 'form',
      objectiveId: '1.1.6',
      tier: 3,
      prompt:
        'Halcyon\'s auditor complains that users typed purchase order numbers that do not exist into the PO_number tag, which is set up as a List from purchase orders. You are on version 10.0.44 or later. Which field do you change so only values in the list are accepted?',
      form: {
        navPath: 'General ledger > Chart of accounts > Financial tags > Financial tags',
        title: 'Financial tags',
        actions: ['New', 'Delete', 'Tag values', 'Activate or deactivate tags', 'Financial tag rules'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'tag_configuration_grid_tag_name', label: 'Financial tag', type: 'text', value: 'PO_number' },
              { id: 'tag_configuration_grid_value_type', label: 'Value type', type: 'lookup', value: 'List' },
              { id: 'tag_configuration_grid_active', label: 'Active', type: 'toggle' },
              { id: 'tag_configuration_grid_backing_entity_label', label: 'Use values from', type: 'text', value: 'Purchase orders' },
            ],
          },
        ],
      },
      answer: ['tag_configuration_grid_value_type'],
      explanation:
        'List and Custom list tags do not validate entered values. Changing Value type to Fixed list (or Fixed custom list) and reactivating the tag makes the system accept only values in the list. Changing Use values from or renaming the tag adds no validation, and tags can\'t be deleted, only switched off with Activate or deactivate tags.',
      source: U.tags,
    },

    // ================================================= 1.1.2 Chart of accounts and main accounts
    {
      id: 'a1-013',
      kind: 'mcq',
      objectiveId: '1.1.2',
      tier: 1,
      prompt: 'Where do you select which chart of accounts a legal entity uses?',
      options: [
        'General ledger > Ledger setup > Ledger',
        'General ledger > Ledger setup > General ledger parameters',
        'Organization administration > Legal entities',
        'General ledger > Chart of accounts > Structures > Configure account structures',
      ],
      answer: [0],
      explanation:
        'The Ledger page holds the chart of accounts, account structures, fiscal calendar and currencies for each legal entity. General ledger parameters and the Legal entities page do not hold the chart of accounts, and account structures define dimension rules rather than which chart is used.',
      source: U.configureLedger,
    },
    {
      id: 'a1-014',
      kind: 'mcq',
      objectiveId: '1.1.2',
      tier: 3,
      prompt:
        'Halcyon Germany has already posted transactions using chart HAL-COA. The German controller now wants to switch Germany to a separate local chart, HAL-DE, to handle a few local accounts. What is the best response?',
      options: [
        'This is not possible because transactions are posted; keep HAL-COA and manage the exceptions with legal entity overrides.',
        'Change the chart on the Ledger page; posted transactions are remapped automatically.',
        'Clear the posting profiles, then change the chart; posted history is unaffected.',
        'Create HAL-DE and assign it through the account structure.',
      ],
      answer: [0],
      explanation:
        'You cannot change the chart of accounts for a legal entity after transactions are posted. Microsoft recommends sharing one chart and handling differences with legal entity overrides. Clearing posting profiles only helps when nothing has been posted, and account structures do not assign charts of accounts.',
      source: U.configureLedger,
    },
    {
      id: 'a1-015',
      kind: 'bucket',
      objectiveId: '1.1.2',
      tier: 1,
      prompt: 'Sort each main account type by where its balance appears.',
      buckets: ['Balance sheet (owns or owes)', 'Profit and loss (period results)', 'Not a posting account'],
      cards: [
        { text: 'Asset', bucket: 'Balance sheet (owns or owes)' },
        { text: 'Liability', bucket: 'Balance sheet (owns or owes)' },
        { text: 'Equity', bucket: 'Balance sheet (owns or owes)' },
        { text: 'Revenue', bucket: 'Profit and loss (period results)' },
        { text: 'Expense', bucket: 'Profit and loss (period results)' },
        { text: 'Total', bucket: 'Not a posting account' },
        { text: 'Reporting', bucket: 'Not a posting account' },
      ],
      explanation:
        'Asset, Liability and Equity (and the generic Balance sheet type) record what the company owns or owes and roll forward at year end. Revenue and Expense (and Profit and loss) record period results and close to the year-end result account. Total and Reporting accounts summarise or label for reporting and do not accept postings.',
      source: U.mainTypes,
    },
    {
      id: 'a1-016',
      kind: 'sequence',
      objectiveId: '1.1.2',
      tier: 2,
      prompt: 'Put the steps to create main account 401100 Product sales in the correct order.',
      steps: [
        'Go to General ledger > Chart of accounts > Accounts > Main accounts and select New.',
        'Enter 401100 in the Main account field and Product sales in Name.',
        'Select Revenue in the Main account type field.',
        'Select the main account category, for example Sales.',
        'Review debit/credit defaults and the Default currency.',
        'Add any legal entity overrides, then complete the Financial reporting exchange rate settings.',
      ],
      explanation:
        'The task guide creates the account, sets number and name, then the type and category, then the debit/credit and currency defaults. Legal entity overrides and the Financial reporting FastTab (exchange rate type and currency translation type) come afterwards. The type must exist before category because categories are linked to a main account type.',
      source: U.createMain,
    },
    {
      id: 'a1-017',
      kind: 'form',
      objectiveId: '1.1.2',
      tier: 2,
      prompt:
        'Halcyon wants accounts receivable account 130100 to be posted only through customer posting profiles, never by a manual journal or import. Which field do you set?',
      form: {
        navPath: 'General ledger > Chart of accounts > Accounts > Main accounts',
        title: 'Main accounts',
        actions: ['New', 'Delete', 'New from template', 'Transactions', 'Accounting source explorer', 'Name Translations', 'Account statement', 'Total accounts'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'detail_account_num', label: 'Main account', type: 'text', value: '130100', group: 'Identification' },
              { id: 'detail_account_name', label: 'Name', type: 'text', value: 'Accounts receivable', group: 'Identification' },
              { id: 'ledger_type', label: 'Main account type', type: 'lookup', value: 'Asset', group: 'Ledger' },
              { id: 'ledger_category', label: 'Main account category', type: 'text', group: 'Ledger' },
              { id: 'debit_credit_group_debit_credit_proposal', label: 'DB/CR default', type: 'lookup' },
              { id: 'debit_credit_group_debit_credit_check', label: 'DB/CR requirement', type: 'lookup' },
              { id: 'administration_is_blocked_for_manual_entry', label: 'Do not allow manual entry', type: 'toggle', group: 'Administration' },
              { id: 'administration_is_suspended', label: 'Suspended', type: 'toggle', group: 'Administration' },
              { id: 'currency_currency_code', label: 'Default Currency', type: 'text', group: 'Currency' },
            ],
          },
        ],
      },
      answer: ['administration_is_blocked_for_manual_entry'],
      explanation:
        'Do not allow manual entry blocks manual journal entry, import and defaulting of the account, so it can only be reached through posting profiles, keeping AR in balance with the ledger. Suspended would stop all posting, including the posting profile postings, and DB/CR requirement only restricts the debit or credit side.',
      source: U.postingPractices,
    },
    {
      id: 'a1-018',
      kind: 'form',
      objectiveId: '1.1.2',
      tier: 3,
      prompt:
        'Halcyon uses account 599900 only to record credit adjustments. Priya wants validation and posting to fail if anyone enters a debit on it. Which field do you set?',
      form: {
        navPath: 'General ledger > Chart of accounts > Accounts > Main accounts',
        title: 'Main accounts',
        actions: ['New', 'Delete', 'New from template', 'Transactions', 'Accounting source explorer', 'Name Translations', 'Account statement', 'Total accounts'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'detail_account_num', label: 'Main account', type: 'text', value: '599900', group: 'Identification' },
              { id: 'detail_account_name', label: 'Name', type: 'text', value: 'Credit adjustments', group: 'Identification' },
              { id: 'ledger_type', label: 'Main account type', type: 'lookup', group: 'Ledger' },
              { id: 'debit_credit_group_debit_credit_proposal', label: 'DB/CR default', type: 'lookup' },
              { id: 'debit_credit_group_debit_credit_check', label: 'DB/CR requirement', type: 'lookup' },
              { id: 'debit_credit_group_debit_credit_balance_demand', label: 'Balance control', type: 'lookup' },
              { id: 'administration_is_blocked_for_manual_entry', label: 'Do not allow manual entry', type: 'toggle', group: 'Administration' },
              { id: 'currency_mandatory_currency', label: 'Validate currency code', type: 'lookup', group: 'Currency' },
            ],
          },
          {
            name: 'Posting validation',
            fields: [
              { id: 'user_mandatory_user', label: 'Validate user', type: 'lookup', group: 'User' },
              { id: 'posting_mandatory_posting', label: 'Posting type validation', type: 'lookup', group: 'Posting Type' },
            ],
          },
        ],
      },
      answer: ['debit_credit_group_debit_credit_check'],
      explanation:
        'DB/CR requirement limits the account to debit-only or credit-only transactions and is checked when journals are validated and posted. DB/CR default only suggests a default side and blocks nothing. Posting type validation controls posting types, not the debit or credit side.',
      source: U.trMainInfo,
    },

    // ================================================= 1.1.3 Categories, aliases, balance control
    {
      id: 'a1-019',
      kind: 'mcq',
      objectiveId: '1.1.3',
      tier: 1,
      prompt: 'Halcyon no longer needs the default main account category "Short-term investments". What can you do with it?',
      options: [
        'Select the Closed checkbox to inactivate it.',
        'Delete it, because nothing is linked to it.',
        'Delete it after unlinking all main accounts.',
        'Nothing; default categories cannot be renamed or changed.',
      ],
      answer: [0],
      explanation:
        'Default main account categories cannot be deleted, but they can be renamed and closed with the Closed checkbox. Only user-defined categories that are not in use can be deleted, so both delete options are wrong.',
      source: U.trMainCats,
    },
    {
      id: 'a1-020',
      kind: 'mcq',
      objectiveId: '1.1.3',
      tier: 3,
      prompt:
        'Halcyon\'s AP coordinator pays suppliers from petty cash account 110300 and wants to see, while entering a journal, whether the account balance will still cover the payments once the unposted journals are included. What should you set up?',
      options: [
        'Add 110300 on the Balance control accounts page and use Inquiries > Balance control in the journal.',
        'Create a ledger account alias for 110300.',
        'Set DB/CR requirement to Debit on 110300.',
        'Create a financial dimension set containing main account 110300.',
      ],
      answer: [0],
      explanation:
        'Balance control accounts let you monitor the current and expected balance, including unposted journals, of liquidity accounts such as petty cash, through the Balance control inquiry. An alias only speeds up data entry, DB/CR requirement restricts the side of the entry, and dimension sets summarise balances for the trial balance without showing the effect of an unposted journal.',
      source: U.trBalanceControl,
    },
    {
      id: 'a1-021',
      kind: 'match',
      objectiveId: '1.1.3',
      tier: 1,
      prompt: 'Match each setup to its purpose.',
      pairs: [
        { left: 'Main account category', right: 'Detailed grouping of accounts for default financial reports and Power BI' },
        { left: 'Main account type', right: 'General classification such as Asset, Liability or Revenue' },
        { left: 'Ledger account alias', right: 'Shortcut that fills in an account and dimension combination' },
        { left: 'Balance control account', right: 'Shows current and expected balance while entering a journal' },
        { left: 'Link main accounts', right: 'Assigns main accounts to a category' },
      ],
      explanation:
        'The type gives the general classification while the category is a finer grouping used by default reports and Power BI; Link main accounts assigns accounts to a category. Aliases speed up entry, and balance control accounts help you check liquidity before posting.',
      source: U.mainCats,
    },
    {
      id: 'a1-022',
      kind: 'sequence',
      objectiveId: '1.1.3',
      tier: 2,
      prompt: 'Put the steps to create the main account category "Halcyon cash" and assign accounts to it in the correct order.',
      steps: [
        'Go to General ledger > Chart of accounts > Accounts > Main account categories.',
        'Select New and enter a unique Main account category name.',
        'Enter a Description.',
        'Select the Main account type to link to the category.',
        'Select Link main accounts and select the Linked checkbox for each cash account.',
        'Select OK and confirm with Yes.',
      ],
      explanation:
        'You create the category with a name, description and main account type, and then use Link main accounts to tick the accounts. Linking aggregates the balances of those accounts when the category is used in reports.',
      source: U.mainCats,
    },
    {
      id: 'a1-023',
      kind: 'form',
      objectiveId: '1.1.3',
      tier: 2,
      prompt:
        'Halcyon creates alias PETTY for 110300-ADMIN-CC100. After the shortcut is typed, the cursor should jump straight to the CostCentre segment. Which field controls this?',
      form: {
        navPath: 'General ledger > Chart of accounts > Accounts > Ledger account alias',
        title: 'Ledger account alias',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'description_name', label: 'Ledger account alias', type: 'text', value: 'PETTY' },
              { id: 'alias_type', label: 'Type', type: 'lookup' },
            ],
          },
          {
            name: 'Administration',
            fields: [
              { id: 'account_structure', label: 'Account structure', type: 'lookup' },
              { id: 'legal_entity', label: 'Company', type: 'text' },
              { id: 'ledger_account_alias_definition', label: 'Ledger account alias definition', type: 'lookup', value: '110300-ADMIN-CC100' },
              { id: 'initial_segment', label: 'Initial focus', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['initial_segment'],
      explanation:
        'Initial focus decides which dimension the cursor moves to after the alias fills in the account. The Ledger account alias definition holds the account and dimensions themselves, and Account structure and Company only scope the alias.',
      source: U.alias,
    },
    {
      id: 'a1-024',
      kind: 'form',
      objectiveId: '1.1.3',
      tier: 3,
      prompt:
        'Halcyon\'s reporting lead wants all bank and cash accounts summed together in the default financial reports without building a custom row definition. On the Main account categories page, which button assigns the accounts?',
      form: {
        navPath: 'General ledger > Chart of accounts > Accounts > Main account categories',
        title: 'Main account categories',
        actions: ['New', 'Delete', 'Link main accounts'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'main_account_category_account_category_display_order', label: 'Display order', type: 'number' },
              { id: 'ledger_account_category_account_category', label: 'Main account category', type: 'text', value: 'CASH' },
              { id: 'ledger_account_category_description', label: 'Description', type: 'text', value: 'Cash and bank' },
              { id: 'ledger_account_category_account_type', label: 'Main account type', type: 'lookup' },
              { id: 'ledger_account_category_closed', label: 'Closed', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['action:Link main accounts'],
      explanation:
        'Link main accounts opens the list where you mark accounts as Linked, which aggregates their balances under the category in default reports and Power BI. Main account type only sets the category classification, and Closed would inactivate the category instead.',
      source: U.mainCats,
    },

    // ================================================= 1.1.4 Legal entity overrides
    {
      id: 'a1-025',
      kind: 'mcq',
      objectiveId: '1.1.4',
      tier: 1,
      prompt: 'Which settings can you specify in the Legal entity overrides section for a dimension value or main account? (Choose two.)',
      options: [
        'Suspended for a specific legal entity',
        'The active period (Active from / Active to) for that legal entity',
        'A different main account type for that legal entity',
        'A different chart of accounts for that legal entity',
      ],
      answer: [0, 1],
      explanation:
        'Legal entity overrides let you suspend a value, set its owner, and control the period it is active for a given company. The main account type and the chart of accounts are not changed by overrides; the chart is chosen on the Ledger page.',
      source: U.dims,
    },
    {
      id: 'a1-026',
      kind: 'mcq',
      objectiveId: '1.1.4',
      tier: 3,
      prompt:
        'Department values SALES, PROD and ADMIN are used by all three Halcyon companies. The German company must never post to SALES, but the UK and US companies still need it. What is the best solution?',
      options: [
        'Create a legal entity override for the German company on the SALES value and mark it Suspended.',
        'Mark SALES as Suspended on the shared dimension value.',
        'Create a separate account structure for Germany without the Department segment.',
        'Delete SALES and recreate it as a company-specific value for UK and US.',
      ],
      answer: [0],
      explanation:
        'A legal entity override suspends the value only for the selected company, leaving it active for the others, exactly like the documented example of restricting one company from a department. Suspending the shared value blocks every company, a new structure removes the whole dimension, and custom dimension values are always shared so they cannot be made company-specific.',
      source: U.dims,
    },
    {
      id: 'a1-027',
      kind: 'sequence',
      objectiveId: '1.1.4',
      tier: 2,
      prompt:
        'Put the steps in order to make Halcyon UK always post main account 618200 with BusinessUnit = BU-UK, whatever the user enters.',
      steps: [
        'Go to General ledger > Chart of accounts > Accounts > Main accounts and select 618200.',
        'On the Legal entity overrides FastTab, select Add.',
        'Select the Halcyon UK legal entity and select Add.',
        'Select the override record and then select Default dimensions.',
        'Change BusinessUnit to Fixed value and enter BU-UK.',
      ],
      explanation:
        'Fixed dimensions are set per legal entity through the main account legal entity override and its Default dimensions. At posting the fixed value replaces whatever was on the journal line. Setting the value on the journal name or customer would only be a default that users can change.',
      source: U.defaultDims,
    },
    {
      id: 'a1-028',
      kind: 'match',
      objectiveId: '1.1.4',
      tier: 2,
      prompt: 'Match each legal entity override setting to its effect.',
      pairs: [
        { left: 'Suspended', right: 'The value cannot be used in that legal entity' },
        { left: 'Active from / Active to', right: 'Limits the period when the value is valid in that legal entity' },
        { left: 'Owner', right: 'Records who is responsible for the value in that legal entity' },
        { left: 'Default dimensions set to Fixed value', right: 'Forces a dimension value onto the posted accounting entry' },
      ],
      explanation:
        'Suspended and active dates control whether the value can be used and when. Owner records responsibility. A fixed default dimension on the main account override replaces the entered value at posting time.',
      source: U.dims,
    },
    {
      id: 'a1-029',
      kind: 'bucket',
      objectiveId: '1.1.4',
      tier: 3,
      prompt:
        'Halcyon shares one chart of accounts and one set of dimensions. Sort each requirement by the best tool to meet it.',
      buckets: ['Legal entity override', 'Account structure', 'Financial tag'],
      cards: [
        { text: 'Account 618500 must only be usable by the German company', bucket: 'Legal entity override' },
        { text: 'Cost centre CC-900 is valid in the US company only until 31 March', bucket: 'Legal entity override' },
        { text: 'Germany must always post 618200 with business unit BU-DE', bucket: 'Legal entity override' },
        { text: 'All expense accounts must carry a Department value', bucket: 'Account structure' },
        { text: 'Balance sheet accounts need only a business unit', bucket: 'Account structure' },
        { text: 'Track the supplier invoice reference on each journal line', bucket: 'Financial tag' },
      ],
      explanation:
        'Company-specific suspension, active periods and fixed dimensions are all legal entity overrides. Which dimensions are required for which accounts is defined by account structures. One-off references belong in financial tags rather than in the structured dimension setup.',
      source: U.configureLedger,
    },
    {
      id: 'a1-030',
      kind: 'form',
      objectiveId: '1.1.4',
      tier: 2,
      prompt:
        'Main account 618500 must remain available to Halcyon Germany but be blocked for Halcyon US. You have already added the US legal entity on the overrides grid. Which field do you set?',
      form: {
        navPath: 'General ledger > Chart of accounts > Accounts > Main accounts',
        title: 'Main accounts',
        actions: ['New', 'Delete', 'New from template', 'Transactions', 'Accounting source explorer', 'Name Translations', 'Account statement', 'Total accounts'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'detail_account_num', label: 'Main account', type: 'text', value: '618500', group: 'Identification' },
              { id: 'detail_account_name', label: 'Name', type: 'text', value: 'Works council costs', group: 'Identification' },
              { id: 'administration_is_blocked_for_manual_entry', label: 'Do not allow manual entry', type: 'toggle', group: 'Administration' },
              { id: 'administration_is_suspended', label: 'Suspended', type: 'toggle', group: 'Administration' },
            ],
          },
          {
            name: 'Legal entity overrides',
            fields: [
              { id: 'main_account_legal_entity_legal_entity', label: 'Legal entity', type: 'lookup', value: 'HCUS' },
              { id: 'dimension_attribute_value_ledger_override_is_suspended', label: 'Suspended', type: 'toggle' },
              { id: 'dimension_attribute_value_ledger_override_active_from', label: 'Active from', type: 'date' },
              { id: 'dimension_attribute_value_ledger_override_active_to', label: 'Active to', type: 'date' },
              { id: 'main_account_legal_entity_do_not_allow_manual_entry', label: 'Do not allow manual entry', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['dimension_attribute_value_ledger_override_is_suspended'],
      explanation:
        'Selecting Suspended on the HCUS line under Legal entity overrides blocks the account only in the US company while Germany keeps using it. Suspended on the General tab would block every company, Do not allow manual entry still lets posting profiles post, and Active from/Active to set a date window rather than blocking the account.',
      source: U.createMain,
    },

    // ================================================= 1.1.5 Account structures and advanced rules
    {
      id: 'a1-031',
      kind: 'mcq',
      objectiveId: '1.1.5',
      tier: 1,
      prompt: 'What is the maximum number of segments in a single account structure?',
      options: [
        '11: the main account plus up to 10 financial dimensions',
        '10: the main account plus up to 9 financial dimensions',
        '16: the main account plus up to 15 financial dimensions',
        '20: one per financial tag',
      ],
      answer: [0],
      explanation:
        'An account structure supports up to 11 segments, one main account and up to 10 dimensions, after which Add segment is disabled. Sixteen is the total reachable only when advanced rules add segments, and 20 is the financial tag limit.',
      source: U.accStructures,
    },
    {
      id: 'a1-032',
      kind: 'mcq',
      objectiveId: '1.1.5',
      tier: 3,
      prompt:
        'Halcyon has active structure HAL-BS for 100000..399999. A consultant creates HAL-FA for fixed asset accounts 180000..189999 with extra dimensions and both structures are assigned to the same ledger. Activation of HAL-FA fails. What is the cause and fix? (Choose two.)',
      options: [
        'A main account value can exist in only one structure per ledger, so the ranges overlap.',
        'Edit HAL-BS to exclude 180000..189999, activate it, then activate HAL-FA.',
        'The Validate button should have been used; it detects all overlaps.',
        'HAL-FA must be activated in maintenance mode.',
        'Assign HAL-FA to a different ledger in the same legal entity.',
      ],
      answer: [0, 1],
      explanation:
        'Each main account can belong to only one structure on a ledger, so overlapping ranges fail at activation. The fix is to remove the range from the active structure first, activate it, then activate the new one. Validate is only a limited check, structure activation cannot run in maintenance mode, and each legal entity has only one ledger.',
      source: U.accStructures,
    },
    {
      id: 'a1-033',
      kind: 'sequence',
      objectiveId: '1.1.5',
      tier: 2,
      prompt: 'Put the steps to build and use the profit and loss account structure HAL-PL in the correct order.',
      steps: [
        'Go to General ledger > Chart of accounts > Structures > Configure account structures and select New.',
        'Enter the Account structure name and Description, then select Create.',
        'Select Add segment to add Main account, BusinessUnit, Department and CostCentre.',
        'In Allowed value details, set Main account to is between and includes 400000 through 999999 and select Apply.',
        'Select Validate, then Activate.',
        'On the Ledger page, Account structures FastTab, select Add and choose HAL-PL.',
      ],
      explanation:
        'You create the structure, add segments, define allowed values, then validate and activate it. Only an active structure is effective in legal entities, so assigning it on the Ledger page comes last.',
      source: U.createStructures,
    },
    {
      id: 'a1-034',
      kind: 'sequence',
      objectiveId: '1.1.5',
      tier: 3,
      prompt: 'Put the steps to require a Customer segment only on sales accounts 400000..499999 in the correct order.',
      steps: [
        'Go to Structures > Advanced rule structures, select New and name it CUSTOMER.',
        'Select Add segment, add the Customer dimension, and select Activate.',
        'Open HAL-PL in Configure account structures and select Edit (draft mode).',
        'Select Advanced rules, select New, and enter the Advanced rule and Name.',
        'Add new criteria: Where Main account is between 400000 and 499999.',
        'Add the CUSTOMER advanced rule structure to the rule, close, and Activate the account structure.',
      ],
      explanation:
        'The advanced rule structure that holds the extra segment must exist and be active first. Then you put the account structure in draft, create the rule with its criteria, attach the rule structure, and activate the account structure so the rule takes effect.',
      source: U.advRules,
    },
    {
      id: 'a1-035',
      kind: 'bucket',
      objectiveId: '1.1.5',
      tier: 2,
      prompt: 'Halcyon wants balance sheet accounts tracked by business unit only, and P&L accounts by business unit, department and cost centre, with Customer only on sales accounts. Sort each element into where it belongs.',
      buckets: ['HAL-BS structure (100000..399999)', 'HAL-PL structure (400000..999999)', 'Advanced rule on HAL-PL'],
      cards: [
        { text: 'Main account 100000..399999', bucket: 'HAL-BS structure (100000..399999)' },
        { text: 'BusinessUnit *;"" (any value or blank)', bucket: 'HAL-BS structure (100000..399999)' },
        { text: 'Main account 400000..999999', bucket: 'HAL-PL structure (400000..999999)' },
        { text: 'Department segment', bucket: 'HAL-PL structure (400000..999999)' },
        { text: 'CostCentre segment', bucket: 'HAL-PL structure (400000..999999)' },
        { text: 'Customer segment when main account is 400000..499999', bucket: 'Advanced rule on HAL-PL' },
      ],
      explanation:
        'This mirrors Microsoft\'s recommended design: one structure for balance sheet accounts with a business unit, one for P&L accounts with more dimensions, and Customer as an advanced rule only when a sales account is used. Putting Customer in the base structure would force it onto every expense account.',
      source: U.accStructures,
    },
    {
      id: 'a1-036',
      kind: 'match',
      objectiveId: '1.1.5',
      tier: 2,
      prompt: 'Match each allowed-value entry or operator to its effect in an account structure.',
      pairs: [
        { left: '*', right: 'All non-blank values are allowed' },
        { left: '*;""', right: 'All values, including blank, are allowed' },
        { left: '500* with Begins with', right: 'Values starting with 500' },
        { left: '*500* with Is like', right: 'Values containing 500 anywhere' },
        { left: '100000..399999', right: 'A range, compared as strings' },
      ],
      explanation:
        'A single asterisk allows any non-blank value, and blank must be added separately. Wildcards go with Begins with, Ends with or Is like rather than inside ranges. Ranges compare strings, so values of different lengths can unexpectedly fall inside them.',
      source: U.accStructures,
    },
    {
      id: 'a1-037',
      kind: 'form',
      objectiveId: '1.1.5',
      tier: 1,
      prompt:
        'You finished editing the draft of HAL-PL and checked it with Validate. The rules must now take effect and unposted journal lines must be updated to the new rules. Which button do you select?',
      form: {
        navPath: 'General ledger > Chart of accounts > Structures > Configure account structures',
        title: 'Account structures',
        actions: ['Edit', 'New', 'Delete', 'Duplicate', 'Activate', 'Validate', 'Cancel activation', 'Advanced rules'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'title_group_dimension_hierarchy_name', label: 'Name', type: 'text', value: 'HAL-PL' },
              { id: 'title_group_dimension_hierarchy_description', label: 'Description', type: 'text' },
              { id: 'title_group_dimension_hierarchy_status', label: 'Status', type: 'lookup', value: 'Draft' },
            ],
          },
          {
            name: 'Segments and allowed values',
            fields: [
              { id: 'constraint_criteria_only_show_overlapping_check_box', label: 'Only show overlapping rows', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['action:Activate'],
      explanation:
        'Activate validates the structure, makes it active, and runs a batch job that synchronises unposted transactions to the new rules. Validate only checks the draft and changes nothing, and Edit simply reopens the structure as a draft.',
      source: U.createStructures,
    },

    // ================================================= 1.2.1 Exchange rate types and rates
    {
      id: 'a1-038',
      kind: 'mcq',
      objectiveId: '1.2.1',
      tier: 1,
      prompt: 'Halcyon already has a GBP to EUR rate for exchange rate type Default. A user tries to add EUR to GBP for the same type. What happens?',
      options: [
        'The system prevents it; reciprocal pairs are not allowed for the same exchange rate type, and the reciprocal is calculated automatically.',
        'The system saves it and uses whichever pair was entered last.',
        'The system saves it only for the current legal entity.',
        'The system replaces the GBP to EUR pair with EUR to GBP.',
      ],
      answer: [0],
      explanation:
        'A currency pair can exist only once per exchange rate type, and entering the reciprocal triggers an error; the system calculates the reciprocal itself when needed. Exchange rates are not entered per legal entity, and existing pairs are not replaced.',
      source: U.trRates,
    },
    {
      id: 'a1-039',
      kind: 'mcq',
      objectiveId: '1.2.1',
      tier: 3,
      prompt:
        'Halcyon\'s three companies need daily rates without manual typing. US management wants a "Budget" set of rates that differs from the daily rates used for posting. Which statements are true? (Choose two.)',
      options: [
        'Create a separate exchange rate type for Budget; types are shared across all legal entities.',
        'Rates entered or imported on Currency exchange rates apply to all legal entities.',
        'Each legal entity must maintain its own copy of every exchange rate.',
        'Exchange rate types must be created separately in each legal entity.',
        'A currency can only have one rate per exchange rate type, regardless of date.',
      ],
      answer: [0, 1],
      explanation:
        'Exchange rate types are shared data that group different rates for the same currency pair, such as Buy, Sell, Spot and Budget. Rates apply across all legal entities, so they are not maintained per company. A pair can have many rates over time, chosen by start date.',
      source: U.trRates,
    },
    {
      id: 'a1-040',
      kind: 'sequence',
      objectiveId: '1.2.1',
      tier: 2,
      prompt: 'Put the steps to automate daily exchange rate imports in the correct order.',
      steps: [
        'Create the exchange rate type at General ledger > Currencies > Exchange rate types.',
        'Open General ledger > Currencies > Configure exchange rate providers and add the provider.',
        'Enter the provider\'s required Key/Value settings, such as an API key.',
        'Open Import currency exchange rates and select the Exchange rate type and Exchange rate provider.',
        'Set Import as of and options such as Create necessary currency pairs.',
        'Run the import as a recurring batch job.',
      ],
      explanation:
        'The rate type and provider configuration must exist before you can import. The import dialog then combines the type, the provider and the options, and running it in batch keeps rates current every day.',
      source: U.importRates,
    },
    {
      id: 'a1-041',
      kind: 'match',
      objectiveId: '1.2.1',
      tier: 2,
      prompt: 'Match each import option to what it does.',
      pairs: [
        { left: 'Create necessary currency pairs', right: 'Adds pairs that do not exist yet' },
        { left: 'Override existing exchange rates', right: 'Replaces a rate that already exists for that date' },
        { left: 'Prevent import on national holiday', right: 'Skips rates for public holidays of the legal entity' },
        { left: 'Rate from the previous day', right: 'European Central Bank only: imports the previous working day\'s rate' },
        { left: 'Import as of', right: 'Current date or a date range' },
      ],
      explanation:
        'These are the documented options on the Import currency exchange rates page. Without Override existing exchange rates, a date that already has a rate is not updated, and not every option is available for every provider.',
      source: U.importRates,
    },
    {
      id: 'a1-042',
      kind: 'form',
      objectiveId: '1.2.1',
      tier: 2,
      prompt:
        'Halcyon starts trading in Polish zloty (PLN), but no GBP/PLN pair exists yet. When importing rates, which option makes the import create the missing pair automatically?',
      form: {
        navPath: 'General ledger > Currencies > Import currency exchange rates',
        title: 'Import currency exchange rates',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'parm_exchange_rate_type_rec_id', label: 'Exchange rate type', type: 'text' },
              { id: 'parm_import_date_type', label: 'Import as of', type: 'lookup' },
              { id: 'parm_import_from_date', label: 'From date', type: 'date' },
              { id: 'parm_import_to_date', label: 'To date', type: 'date' },
              { id: 'parm_provider_id', label: 'Exchange rate provider ID', type: 'text' },
              { id: 'parm_should_create_nonexistent_currency_pairs', label: 'Create necessary currency pairs', type: 'toggle' },
              { id: 'parm_should_override_existing_rates', label: 'Override existing exchange rates', type: 'toggle' },
              { id: 'parm_prevent_import_on_national_holiday', label: 'Prevent import on national holiday', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['parm_should_create_nonexistent_currency_pairs'],
      explanation:
        'Create necessary currency pairs creates pairs that do not exist so their rates can be imported. Override existing exchange rates only replaces rates for dates that already have one, and the date fields control which days are imported, not what is created.',
      source: U.importRates,
    },
    {
      id: 'a1-043',
      kind: 'form',
      objectiveId: '1.2.1',
      tier: 3,
      prompt:
        'Halcyon receives JPY quotes per 100 yen. On the currency exchange rates page, which field tells the system how many units of the From currency the rate is quoted for?',
      form: {
        navPath: 'General ledger > Currencies > Currency exchange rates',
        title: 'Currency exchange rates',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'details_from_currency_code', label: 'From currency', type: 'text', value: 'JPY' },
              { id: 'details_to_currency_code', label: 'To currency', type: 'text', value: 'GBP' },
              { id: 'details_exchange_rate_display_factor', label: 'Conversion factor', type: 'lookup' },
            ],
          },
          {
            name: 'Add or remove exchange rates',
            fields: [
              { id: 'start_display_date_range', label: 'From date', type: 'date', group: 'Display valid exchange rates for the date range' },
              { id: 'end_display_date_range', label: 'To date', type: 'date', group: 'Display valid exchange rates for the date range' },
              { id: 'exchange_rate_valid_from', label: 'Start date', type: 'date' },
              { id: 'exchange_rate_exchange_rate', label: 'Exchange rate', type: 'number' },
            ],
          },
        ],
      },
      answer: ['details_exchange_rate_display_factor'],
      explanation:
        'Conversion factor is the number of From currency units being converted, and most organisations use 1 or 100. Exchange rate holds the rate itself, and Start date only decides from when the rate is used.',
      source: U.trRates,
    },

    // ================================================= 1.2.2 Currency revaluation posting profile
    {
      id: 'a1-044',
      kind: 'mcq',
      objectiveId: '1.2.2',
      tier: 1,
      prompt: 'Halcyon has not set up any currency revaluation posting profile. Which accounts does revaluation use?',
      options: [
        'The accounts on the Accounts for currency revaluation FastTab of the Ledger page.',
        'The accounts on the Accounts for automatic transactions page.',
        'The customer and vendor posting profile summary accounts.',
        'None; revaluation cannot run without a posting profile.',
      ],
      answer: [0],
      explanation:
        'Without a posting profile, the default realized and unrealized gain and loss accounts on the Ledger page are used (and the Currency revaluation accounts page can vary them per currency). Accounts for automatic transactions and customer or vendor posting profiles do not provide revaluation accounts, and revaluation does not require a posting profile.',
      source: U.revalProfile,
    },
    {
      id: 'a1-045',
      kind: 'mcq',
      objectiveId: '1.2.2',
      tier: 3,
      prompt:
        'Priya wants realized exchange gains on settled Bank transactions posted to a dedicated account through the currency revaluation posting profile. What should you tell her?',
      options: [
        'The posting profile offers realized gain and loss only for Accounts payable and Accounts receivable; Bank and General ledger support unrealized gain and loss only.',
        'Set Account code to Table on the Bank tab and choose the realized gain account.',
        'Set Lowest level of defaulting to Account on the Bank tab.',
        'Use Currency code All on the General ledger tab; it covers Bank too.',
      ],
      answer: [0],
      explanation:
        'Realized gain or loss can be set on the posting profile only for Accounts payable and Accounts receivable; the other modules differentiate unrealized gain and loss only. Account code and Lowest level of defaulting choose which unrealized account applies, and the General ledger tab does not cover the Bank module.',
      source: U.revalProfile,
    },
    {
      id: 'a1-046',
      kind: 'match',
      objectiveId: '1.2.2',
      tier: 2,
      prompt: 'On the General ledger tab of the currency revaluation posting profile, match each Account code to what it targets.',
      pairs: [
        { left: 'Table', right: 'One specified ledger account' },
        { left: 'Group', right: 'A main account category' },
        { left: 'All', right: 'All main accounts with Foreign currency revaluation set to Yes' },
        { left: 'Currency code = Table', right: 'One specific currency, such as EUR' },
      ],
      explanation:
        'For General ledger, Group means a main account category (for AP and AR it means a vendor or customer group, for Bank a bank group). All covers every main account flagged for revaluation. The Currency code field separately chooses one currency (Table) or all currencies (All).',
      source: U.revalProfile,
    },
    {
      id: 'a1-047',
      kind: 'bucket',
      objectiveId: '1.2.2',
      tier: 2,
      prompt: 'Sort each module tab of the currency revaluation posting profile by the gain/loss types it supports.',
      buckets: ['Unrealized gain/loss only', 'Unrealized and realized gain/loss'],
      cards: [
        { text: 'General ledger', bucket: 'Unrealized gain/loss only' },
        { text: 'Bank', bucket: 'Unrealized gain/loss only' },
        { text: 'Accounts payable', bucket: 'Unrealized and realized gain/loss' },
        { text: 'Accounts receivable', bucket: 'Unrealized and realized gain/loss' },
      ],
      explanation:
        'Realized gains and losses arise when invoices and payments are settled, which happens in Accounts payable and Accounts receivable, so only those tabs offer realized accounts. General ledger and Bank differentiate unrealized gain and loss.',
      source: U.revalProfile,
    },
    {
      id: 'a1-048',
      kind: 'sequence',
      objectiveId: '1.2.2',
      tier: 3,
      prompt: 'Put the steps to prepare and run general ledger foreign currency revaluation at Halcyon US in the correct order.',
      steps: [
        'On each main account to revalue, set Foreign currency revaluation and its Exchange rate type.',
        'On the Ledger page, set the default realized and unrealized gain and loss accounts.',
        'Optionally define per-currency accounts on Currency revaluation accounts, or a currency revaluation posting profile.',
        'Open Foreign currency revaluation and enter From date, To date and Date of rate.',
        'Select Balance sheet, Profit and loss or All, then the legal entities and currencies.',
        'Set Preview before posting to Yes, review, and select Post.',
      ],
      explanation:
        'Only main accounts flagged for revaluation are processed, so that setup comes first, followed by the default and more granular revaluation accounts. You then define the dates and scope, and a preview can be posted directly without rerunning the process (preview cannot run in batch).',
      source: U.glReval,
    },
    {
      id: 'a1-049',
      kind: 'form',
      objectiveId: '1.2.2',
      tier: 3,
      prompt:
        'On the General ledger tab, Halcyon has two overlapping unrealized gain lines: EUR for all accounts posts to 801605, and all currencies for account 601400 post to 801603. Priya wants EUR revaluation on 601400 to land on 801603. Which field decides which line wins?',
      form: {
        navPath: 'General ledger > Currencies > Currency revaluation posting profile',
        title: 'Currency revaluation posting profile',
        actions: ['New', 'Delete', 'Lowest level of defaulting'],
        tabs: [
          {
            name: 'General ledger',
            fields: [
              { id: 'currency_code_gl', label: 'Currency code', type: 'lookup' },
              { id: 'currency_gl', label: 'Currency', type: 'text' },
              { id: 'account_code_gl', label: 'Account code', type: 'lookup' },
              { id: 'account_rel_gl', label: 'Account/Main account category', type: 'text' },
              { id: 'ledger_dimension_gl', label: 'Main account', type: 'lookup' },
            ],
          },
          {
            name: 'Accounts payable',
            fields: [
              { id: 'currency_code_ap', label: 'Currency code', type: 'lookup' },
              { id: 'account_code_ap', label: 'Account code', type: 'lookup' },
              { id: 'ledger_dimension_ap', label: 'Main account', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['action:Lowest level of defaulting'],
      explanation:
        'Lowest level of defaulting sets the priority when lines overlap: Currency gives priority to the currency line (801605) and Account gives priority to the account line (801603), so change it to Account. Editing Currency code or Account code would change what each line covers rather than which overlapping line wins.',
      source: U.revalProfile,
    },

    // ================================================= 1.2.3 Accounting and reporting currencies
    {
      id: 'a1-050',
      kind: 'mcq',
      objectiveId: '1.2.3',
      tier: 1,
      prompt: 'On the Ledger page, Halcyon US sets Reporting currency = GBP but leaves Reporting currency exchange rate type blank. Which rate type is used for the reporting currency?',
      options: [
        'The Accounting currency exchange rate type.',
        'The Budget exchange rate type.',
        'No reporting amounts are calculated until a type is selected.',
        'The exchange rate type on each main account.',
      ],
      answer: [0],
      explanation:
        'If the reporting currency exchange rate type is left blank, the system uses the exchange rate type for the accounting currency. The budget type is only for budget transactions, and the main account exchange rate type is used for revaluation and financial reporting, not for posting conversion.',
      source: U.dualCurrency,
    },
    {
      id: 'a1-051',
      kind: 'mcq',
      objectiveId: '1.2.3',
      tier: 3,
      prompt:
        'Halcyon US has accounting currency USD and reporting currency GBP. A buyer posts a vendor invoice in EUR. Which exchange rates must exist for posting to succeed? (Choose two.)',
      options: [
        'EUR and USD',
        'EUR and GBP',
        'USD and GBP only',
        'GBP and EUR only through triangulation via USD',
      ],
      answer: [0, 1],
      explanation:
        'With dual currency, the reporting amount is translated directly from the transaction currency, so rates are needed from EUR to USD (accounting) and from EUR to GBP (reporting). The old method of translating the accounting amount into the reporting currency (USD to GBP) no longer applies.',
      source: U.dualCurrency,
    },
    {
      id: 'a1-052',
      kind: 'mcq',
      objectiveId: '1.2.3',
      tier: 2,
      prompt: 'After a currency issue, Halcyon must correct the GBP reporting-currency balance of an account at Halcyon Germany without changing the EUR accounting amounts. What should they use?',
      options: [
        'The Reporting currency adjustment journal.',
        'A general journal with transaction currency GBP.',
        'Foreign currency revaluation with Exclude reporting currency adjustments set to Yes.',
        'A legal entity override on the main account.',
      ],
      answer: [0],
      explanation:
        'The Reporting currency adjustment journal posts only to ledger accounts, in the reporting currency, leaving transaction and accounting currency amounts at zero. A GBP general journal would also post accounting amounts, and the revaluation option only excludes earlier adjustments from revaluation.',
      source: U.dualCurrency,
    },
    {
      id: 'a1-053',
      kind: 'sequence',
      objectiveId: '1.2.3',
      tier: 2,
      prompt:
        'Halcyon Germany (accounting currency EUR) must show GBP reporting amounts on its first USD purchase invoice. Put the currency setup in the correct order.',
      steps: [
        'Create the exchange rate type at General ledger > Currencies > Exchange rate types.',
        'Enter or import rates for that type for USD/EUR and USD/GBP on Currency exchange rates.',
        'On General ledger > Ledger setup > Ledger, set Accounting currency EUR and the Accounting currency exchange rate type.',
        'Set Reporting currency GBP and, if needed, the Reporting currency exchange rate type.',
        'Post the USD invoice; the voucher shows transaction, accounting and reporting amounts.',
      ],
      explanation:
        'Rate types must exist before rates can be entered against them, and the ledger can only reference an existing rate type. With dual currency the reporting amount is translated straight from the transaction currency, so USD to GBP rates are needed as well as USD to EUR. Only once the ledger currencies are set does a posted voucher carry both amounts.',
      source: U.configureLedger,
    },
    {
      id: 'a1-054',
      kind: 'match',
      objectiveId: '1.2.3',
      tier: 1,
      prompt: 'Match each Ledger page currency field to its purpose.',
      pairs: [
        { left: 'Accounting currency', right: 'Home currency shown on every voucher' },
        { left: 'Reporting currency', right: 'Optional second accounting currency, often for the parent' },
        { left: 'Accounting currency exchange rate type', right: 'Converts transaction currency to accounting currency' },
        { left: 'Reporting currency exchange rate type', right: 'Converts transaction currency to reporting currency' },
        { left: 'Budget exchange rate type', right: 'Converts budget transactions between currencies' },
      ],
      explanation:
        'The ledger holds one accounting currency and an optional reporting currency, each with its own rate type, plus a separate type for budgets. Both conversions start from the transaction currency because of dual currency.',
      source: U.configureLedger,
    },
    {
      id: 'a1-055',
      kind: 'form',
      objectiveId: '1.2.3',
      tier: 2,
      prompt:
        'Halcyon US must translate its transactions to GBP using month-average rates for group reporting, while posting the USD accounting amounts with daily rates. GBP is already the reporting currency. Which field do you set?',
      form: {
        navPath: 'General ledger > Ledger setup > Ledger',
        title: 'Ledger',
        actions: ['Ledger calendar', 'Recalculate ledger periods', 'Change chart of accounts'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'ledger_chart_of_accounts', label: 'Chart of accounts', type: 'lookup' },
              { id: 'ledger_fiscal_calendar', label: 'Fiscal calendar', type: 'lookup' },
            ],
          },
          {
            name: 'Currency',
            fields: [
              { id: 'ledger_accounting_currency', label: 'Accounting currency', type: 'text', value: 'USD' },
              { id: 'ledger_reporting_currency', label: 'Reporting currency', type: 'text', value: 'GBP' },
              { id: 'ledger_default_exchange_rate_type', label: 'Accounting currency exchange rate type', type: 'lookup' },
              { id: 'ledger_reporting_currency_exchange_rate_type', label: 'Reporting currency exchange rate type', type: 'lookup' },
              { id: 'ledger_budget_exchange_rate_type', label: 'Budget exchange rate type', type: 'lookup' },
            ],
          },
          {
            name: 'Accounts for currency revaluation',
            fields: [
              { id: 'ledger_gain_loss_account_account_type', label: 'Posting', type: 'lookup' },
              { id: 'revaluation_account', label: 'Main account', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['ledger_reporting_currency_exchange_rate_type'],
      explanation:
        'A separate Reporting currency exchange rate type lets the reporting currency use different rates (for example a month-average type) from the accounting currency. Changing the accounting type would alter USD postings, and the budget type affects only budget transactions.',
      source: U.dualCurrency,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Financial dimension', definition: 'An extra label on a transaction, such as Department or Cost centre, whose values become segments of the ledger account for analysis and reporting.', objectiveId: '1.1.1', url: U.dims },
    { term: 'Custom dimension', definition: 'A financial dimension whose values you create manually on the Financial dimension values page. Always shared across legal entities.', objectiveId: '1.1.1', url: U.dims },
    { term: 'Entity-backed dimension', definition: 'A financial dimension whose values come from a system entity, such as Customers or Projects, chosen in Use values from. May be shared or company-specific.', objectiveId: '1.1.1', url: U.dims },
    { term: 'Financial dimension set', definition: 'An ordered list of up to eleven dimensions used to summarise general ledger balances, for example for the trial balance.', objectiveId: '1.1.1', url: U.dimSets },
    { term: 'Fixed dimension', definition: 'A dimension value set on a main account legal entity override that replaces the entered value on the accounting entry at posting.', objectiveId: '1.1.1', url: U.defaultDims },
    { term: 'Financial tag', definition: 'A user-defined field (up to 20 per legal entity) stored on accounting entries for non-reusable values such as document numbers. Not validated and editable after posting.', objectiveId: '1.1.6', url: U.tags },
    { term: 'Edit internal voucher data', definition: 'Action on Voucher transactions that lets authorised roles change descriptions and financial tag values on posted entries, with an audit trail.', objectiveId: '1.1.6', url: U.tags },
    { term: 'Chart of accounts', definition: 'The structured list of main accounts. One chart can be shared by many legal entities and is selected on the Ledger page.', objectiveId: '1.1.2', url: U.planCoa },
    { term: 'Main account', definition: 'A general ledger account used to record transactions and balances for assets, liabilities, equity, revenue or expenses.', objectiveId: '1.1.2', url: U.trMainInfo },
    { term: 'Main account type', definition: 'The classification of a main account: Profit and loss, Revenue, Expense, Balance sheet, Asset, Liability, Equity, Total or Reporting.', objectiveId: '1.1.2', url: U.mainTypes },
    { term: 'Do not allow manual entry', definition: 'Main account setting that blocks manual journal entry, import and defaulting, so the account is posted only through posting profiles.', objectiveId: '1.1.2', url: U.postingPractices },
    { term: 'DB/CR requirement', definition: 'Main account setting that limits the account to debit-only or credit-only transactions, checked at validation and posting.', objectiveId: '1.1.2', url: U.trMainInfo },
    { term: 'Main account category', definition: 'A detailed grouping of main accounts, such as Cash or Accounts receivable, used by default financial reports and Power BI.', objectiveId: '1.1.3', url: U.mainCats },
    { term: 'Ledger account alias', definition: 'A shortcut that fills in a main account and dimension combination, with Initial focus deciding where the cursor lands.', objectiveId: '1.1.3', url: U.alias },
    { term: 'Balance control account', definition: 'A ledger account, typically cash or bank, whose current and expected balance can be checked during journal entry with the Balance control inquiry.', objectiveId: '1.1.3', url: U.trBalanceControl },
    { term: 'Legal entity override', definition: 'Per-company settings on a shared main account or dimension value: suspended, active period, owner and, for main accounts, default or fixed dimensions.', objectiveId: '1.1.4', url: U.dims },
    { term: 'Account structure', definition: 'Rules defining which dimensions apply to which main accounts, their order and allowed values. Up to 11 segments; assigned on the Ledger page.', objectiveId: '1.1.5', url: U.accStructures },
    { term: 'Overlapping criteria', definition: 'Activation error when a combination, typically a main account value, can follow more than one path within or across structures on the same ledger.', objectiveId: '1.1.5', url: U.accStructures },
    { term: 'Advanced rule', definition: 'A condition on an account structure that adds segments from an advanced rule structure only when met, for example Customer on sales accounts.', objectiveId: '1.1.5', url: U.advRules },
    { term: 'Exchange rate type', definition: 'A shared grouping of exchange rates, such as Default, Buy, Sell, Spot or Budget, allowing different rates for the same currency pair.', objectiveId: '1.2.1', url: U.trRates },
    { term: 'Exchange rate provider', definition: 'A configured source, such as the European Central Bank or OANDA, from which Import currency exchange rates loads rates.', objectiveId: '1.2.1', url: U.importRates },
    { term: 'Triangulation currency', definition: 'The reference currency, EUR by default, through which conversions between participating currencies are calculated.', objectiveId: '1.2.1', url: U.trCurrencies },
    { term: 'Currency revaluation posting profile', definition: 'Setup that sends revaluation adjustments to different accounts per module, currency and account, customer, vendor or bank level.', objectiveId: '1.2.2', url: U.revalProfile },
    { term: 'Unrealized gain or loss', definition: 'The exchange difference on an open foreign-currency balance, posted when revaluation restates it at a new rate.', objectiveId: '1.2.2', url: U.glReval },
    { term: 'Accounting currency', definition: 'The home currency of a legal entity\'s ledger, recorded on every voucher.', objectiveId: '1.2.3', url: U.trCurrencies },
    { term: 'Reporting currency', definition: 'An optional second accounting currency on the ledger, translated directly from the transaction currency under dual currency.', objectiveId: '1.2.3', url: U.dualCurrency },
  ],
};

export default pack;
