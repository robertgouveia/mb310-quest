// Act 10 - Asset Yard (MB-310 objectives 5.1.1-5.1.7 and 5.2.1-5.2.7)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const FA = 'https://learn.microsoft.com/en-us/dynamics365/finance/fixed-assets';
const TR = 'https://learn.microsoft.com/en-us/training/modules';
const CFG = `${TR}/configure-fixed-assets-mgmt-dyn365-finance`;
const ACQ = `${TR}/set-up-acquire-fixed-assets-finance`;
const MNG = `${TR}/manage-fixed-assets-finance`;
const DEP = `${TR}/fixed-asset-deprecation-disposal-finance`;

const U = {
  setup: `${FA}/set-up-fixed-assets`,
  groups: `${FA}/tasks/set-up-fixed-asset-groups`,
  postingProfiles: `${FA}/tasks/set-up-fixed-asset-posting-profiles`,
  books: `${FA}/tasks/set-up-value-models`,
  deprProfiles: `${FA}/tasks/set-up-depreciation-profiles`,
  methods: `${FA}/depreciation-methods-conventions`,
  slsl: `${FA}/straight-line-service-life-depreciation`,
  rb: `${FA}/reduce-balance-depreciation`,
  rb200: `${FA}/200-percent-reducing-balance-depreciation`,
  factor: `${FA}/factor-depreciation`,
  consumption: `${FA}/consumption-depreciation`,
  createFA: `${FA}/tasks/create-fixed-asset`,
  integration: `${FA}/fixed-asset-integration`,
  transOptions: `${FA}/enter-fixed-asset-transactions`,
  acqAccounts: `${FA}/fixed-asset-acquisition-posting-accounts`,
  derived: `${FA}/derived-books`,
  postDerived: `${FA}/post-derived-value-models`,
  merge: `${FA}/fixed-asset-value-model-depreciation-book-merge`,
  reclass: `${FA}/tasks/reclassify-fixed-assets`,
  changeGroup: `${FA}/tasks/change-fixed-asset-group`,
  deprProposal: `${FA}/tasks/create-depreciation-proposal`,
  crossCo: `${FA}/tasks/calculate-fixed-asset-depreciation-legal-entities`,
  budgetPlanInt: 'https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/budget-planning-integration-other-modules',
  trAccounting: `${CFG}/3-accounting`,
  trRelationships: `${CFG}/4-relationships`,
  trConfigure: `${CFG}/5-configure`,
  trDerived: `${CFG}/6-derived-books`,
  trIntegrate: `${CFG}/7-integrate`,
  trTransaction: `${CFG}/8-transaction`,
  trFAPage: `${ACQ}/fixed-assets-page`,
  trSetUpFA: `${ACQ}/set-up-fixed-assets`,
  trAcq: `${ACQ}/set-up-acquisitions`,
  trProposals: `${ACQ}/proposals`,
  trProcurement: `${ACQ}/procurement`,
  trProject: `${ACQ}/estimate-eliminate-project`,
  trBudget: `${MNG}/asset-budgeting`,
  trTransfer: `${MNG}/transfer-fixed-asset`,
  trGroups: `${MNG}/set-up-groups`,
  trSplit: `${MNG}/split-fixed-asset`,
  trUpdate: `${MNG}/update-information`,
  trReplace: `${MNG}/recalculate-replacement-costs`,
  trDepr: `${DEP}/depreciation`,
  trDisposeLend: `${DEP}/dispose-lend`,
  trSell: `${DEP}/sell-asset`,
  trScrap: `${DEP}/dispose-asset`,
};

const pack: ContentPack = {
  actId: 'a10',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a10m1
    {
      missionId: 'a10m1',
      story:
        "Dev Malhotra, Fixed Asset Accountant: \"Halcyon owns CNC machines, forklifts, delivery vans, laptops and a warehouse, and the only register is a spreadsheet that three people edit. Before we can depreciate anything I need the asset groups, the module parameters and a clean way to create assets, so every new machine lands in the right place with the right number.\"",
      concepts: [
        {
          heading: 'Accounting basics: what is a fixed asset?',
          body:
            "A fixed asset is something the business keeps and uses for more than a year, such as a machine, a van or a building. Its cost is not an expense on the day you buy it. Instead it is recorded on the balance sheet as an asset, because it has lasting value.\n\nEach year part of that cost is used up. Depreciation moves that used-up part from the balance sheet to the profit and loss statement as an expense. What is left is the net book value (NBV): cost minus accumulated depreciation.\n\nWhen the asset is sold or scrapped, its cost and accumulated depreciation are removed from the books, and any difference is a gain or loss on disposal.",
        },
        {
          heading: 'How the Fixed assets pieces fit together',
          body:
            "- Depreciation profile: HOW value is depreciated (method, depreciation year, period frequency).\n- Book: tracks one independent financial life of the asset, using a depreciation profile. An asset can have several books, for example accounting and tax.\n- Fixed asset group: groups similar assets and supplies defaults, including the default books.\n- Posting profile: the ledger accounts each book posts to.\n- Parameters: the general behaviour of the module.\n\nWhen you create an asset and pick its group, the books attached to that group are copied to the asset automatically.",
        },
        {
          heading: 'Fixed asset groups and attributes',
          body:
            "Create groups at Fixed assets > Setup > Fixed asset groups. The **Fixed asset group** is the only required field when you create an asset, and it defaults many informational fields.\n\n- Autonumber fixed assets and Number sequence code on a group override the numbering on Fixed assets parameters.\n- A default bar code number sequence can be set per group.\n- Replacement cost factor and Insured value factor drive the periodic Update replacement costs and insured values process.\n- Books on the group set defaults such as service life and depreciation convention.\n- Special depreciation allowances (bonus depreciation) are set per group and book, with a priority.",
        },
        {
          heading: 'Fixed assets parameters',
          body:
            "Fixed assets > Setup > Fixed assets parameters:\n\n- Capitalization threshold: below it, an asset from purchasing is still created but Calculate depreciation is set to No.\n- Automatically create depreciation adjustment amounts with disposal.\n- Lock asset books in a depreciation journal: the same book can't sit in two depreciation journals.\n- Post disposal transactions in detail: Yes requires Acquisition this year / prior years on the disposal profile; No requires Acquisition value.\n- Allow multiple acquisitions per asset per book.\n- Purchase orders FastTab: Allow asset acquisition from Purchasing, Create asset during product receipt or invoice posting, Check for fixed assets creation during line entry (purchase requisitions only).\n- Number sequences tab, and reason codes.",
        },
        {
          heading: 'Creating and managing assets',
          body:
            "Create assets at Fixed assets > Fixed assets > Fixed assets > New, or import them with the Excel add-in or Data management.\n\n- Non-financial details (serial number, bar code, location, insurance) live on the asset; financial values live on its Books.\n- Quantity, Unit of measure and Unit cost let you treat 50 chairs as one asset.\n- The Structure FastTab links main assets and components.\n- After depreciation posts, Placed in service and Depreciation run date are locked on the book.\n- You can't delete an asset that has posted book transactions, sits on an unposted journal line, or has an active fixed-asset-based dimension. Rename it and stop its depreciation instead.",
        },
        {
          heading: 'Exam gotchas',
          body:
            "- The group number sequence beats the parameters number sequence.\n- Fixed asset journal names use Journal type **Post fixed assets** and must NOT use One voucher number only, because transfers and splits need unique vouchers.\n- If you import assets through Data management with your own asset numbers, the number sequence is not incremented automatically.\n- Changing replacement cost or insured value factors never touches book value or net book value.\n- A wrong replacement factor can't be undone by entering the opposite percentage.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon groups and numbering',
        body:
          "Dev creates these groups in HAL:\n\n- MACH (Production machinery): Autonumber fixed assets = Yes, Number sequence code MACH-####.\n- VEH (Vehicles): uses the parameters sequence FA-#####.\n- IT (Laptops and servers): Replacement cost factor -10, Insured value factor 0.\n\nOn Fixed assets parameters he sets Capitalization threshold = GBP 1,000. A GBP 600 monitor bought on a purchase order with New fixed asset? selected still creates asset IT-0042, but its book has Calculate depreciation = No, so depreciation proposals skip it.\n\nA laptop with replacement cost GBP 1,500 is recalculated as [(-10/100) + 1] x 1,500 = GBP 1,350. Its net book value is unchanged.",
      },
      learnLinks: [
        { title: 'Set up fixed assets', url: U.setup },
        { title: 'Set up fixed asset groups', url: U.groups },
        { title: 'Create a fixed asset', url: U.createFA },
        { title: 'Training: Accounting for fixed assets', url: U.trAccounting },
        { title: 'Training: Configure fixed assets components and parameters', url: U.trConfigure },
        { title: 'Training: Fixed assets page', url: U.trFAPage },
        { title: 'Training: Recalculate replacement costs and insured values', url: U.trReplace },
      ],
    },
    // ------------------------------------------------------------ a10m2
    {
      missionId: 'a10m2',
      story:
        "Priya Okafor, CFO: \"Our auditors want straight-line depreciation in the statutory accounts, but the tax adviser wants faster write-offs for the tax return, and the US team talks about 'double declining balance'. I need books for each purpose, depreciation profiles that actually calculate the right numbers, and posting profiles so every euro of depreciation and every disposal hits the right account.\"",
      concepts: [
        {
          heading: 'Depreciation methods in plain numbers',
          body:
            "Depreciable value = acquisition price minus scrap (salvage) value.\n\n- **Straight line service life**: equal amounts over the total service life. (Cost - salvage) / years.\n- **Reducing balance**: the same percentage of the depreciation base (NBV minus scrap value) each period, so amounts shrink. Select Full depreciation, or the asset is never fully written off.\n- **200% / 175% / 150% / 125% reducing balance**: the percentage is derived from service life, for example 200% / 5 years = 40%. 200% is also called double declining balance.\n- **Factor**: Factor above 50 = progressive, below 50 = digressive, exactly 50 = straight line.\n- **Consumption**: based on usage units such as hours or km.\n- Also: Straight line life remaining and Manual.",
        },
        {
          heading: 'Depreciation profiles',
          body:
            "Fixed assets > Setup > Depreciation profiles. Key fields:\n\n- Depreciation profile and Name.\n- Method (with Percentage for reducing balance, Factor and Interval for Factor).\n- Depreciation year: Calendar (January-December, even if your fiscal year differs) or Fiscal (uses the fiscal calendar on the book or the Ledger page).\n- Period frequency: with Calendar - Yearly, Half-yearly, Quarterly, Monthly (Daily only for some localizations); with Fiscal - Yearly or Fiscal period.\n\nDepreciation conventions (Half year, Full month, Mid quarter, Mid month, Half year (start of year), Half year (next year)) are set on the group's book, not on the profile.",
        },
        {
          heading: 'Books',
          body:
            "Fixed assets > Setup > Books. Each book is an independent financial life of the asset.\n\n- Calculate depreciation: if No, depreciation proposals skip the book.\n- Depreciation profile, plus optional Alternative (switchover) profile used when it gives an amount equal to or greater than the primary, and Extraordinary profile for unusual events such as a natural disaster.\n- Create depreciation adjustments with basis adjustments.\n- Post to general ledger: default Yes. No = subledger only, typically for tax, and allows deleting historical transactions and mass updates.\n- Posting layer: Current by default; None when not posting to the ledger. Layers: Current, Operations, Tax and seven custom layers.\n- Calculate positive depreciation locks the two negative/high NBV options to Yes.",
        },
        {
          heading: 'Posting profiles',
          body:
            "Fixed assets > Setup > Fixed asset posting profiles. A profile must be defined by book, and can be refined by Groupings: **All**, **Group** (per fixed asset group) or **Table** (per asset).\n\n- Ledger accounts FastTab: pick a transaction type (Acquisition, Acquisition adjustment, Depreciation, Depreciation adjustment, Disposal - sale, Disposal - scrap...) then Book, Main account and Offset account. For acquisitions and disposals the offset can be left blank.\n- Disposal FastTab: pick Sale or Scrap, then a line per Post value (Acquisition value, Depreciation (prior years / this year), Depreciation adjustments, Net book value) and a Sales value type.\n- Rule: main account = the original account; offset = gain/loss on disposal. Exception: Net book value uses the gain/loss account for BOTH.",
        },
        {
          heading: 'Mapping groups to books',
          body:
            "Books are attached to fixed asset groups, either from the group (Books button) or from the book (Fixed asset groups button). On that mapping you set:\n\n- Book and Calculate depreciation\n- Service life (years); Depreciation periods is calculated from it\n- Depreciation convention\n\nEvery asset created in the group gets those books by default. For leased assets, service life is overridden by the lesser of the lease term and useful life, unless Transfer of ownership is Yes.\n\nMass update can change the depreciation convention for assets in a book, but it deletes their depreciation, depreciation adjustment, bonus and extraordinary depreciation transactions first.",
        },
      ],
      example: {
        heading: 'Worked example: three profiles, one machine',
        body:
          "CNC machine HAL-MACH-0001: cost GBP 66,000, salvage GBP 6,000, service life 5 years.\n\n- CORP book, Straight line service life, Calendar, Yearly: (66,000 - 6,000) / 5 = GBP 12,000 a year. NBV: 54,000, 42,000, 30,000, 18,000, 6,000.\n- With Period frequency Monthly the same book posts 12,000 / 12 = GBP 1,000 a month.\n- TAX book, Reducing balance 30%, no salvage, cost 66,000: Year 1 = 19,800 (NBV 46,200); Year 2 = 13,860 (NBV 32,340); Year 3 = 9,702.\n- US book, 200% reducing balance, 5 years = 40%: Year 1 = (66,000 - 6,000) x 40% = 24,000; Year 2 = 36,000 x 40% = 14,400.\n\nCORP posts to the Current layer; TAX has Post to general ledger = No, so its posting layer is None.",
      },
      learnLinks: [
        { title: 'Set up and create depreciation profiles', url: U.deprProfiles },
        { title: 'Depreciation methods and conventions', url: U.methods },
        { title: 'Straight line service life depreciation', url: U.slsl },
        { title: 'Reducing balance depreciation', url: U.rb },
        { title: '200 percent reducing balance depreciation', url: U.rb200 },
        { title: 'Factor depreciation', url: U.factor },
        { title: 'Consumption depreciation', url: U.consumption },
        { title: 'Set up value models (books)', url: U.books },
        { title: 'Set up fixed asset posting profiles', url: U.postingProfiles },
        { title: 'Training: Relationships between fixed assets components', url: U.trRelationships },
      ],
    },
    // ------------------------------------------------------------ a10m3
    {
      missionId: 'a10m3',
      story:
        "Grace Whitfield, Plant Manager: \"We're buying two new presses through purchasing, building a conveyor line ourselves out of parts in the warehouse, and fitting out the new Leeds site as a project. Finance also wants next year's capital spend and depreciation in the budget. Dev says each of those routes is a different screen. Can you show me how they all end up as assets?\"",
      concepts: [
        {
          heading: 'Accounting basics: capitalising an acquisition',
          body:
            "Acquiring an asset means debiting a balance sheet asset account instead of an expense account. The credit side depends on where the asset came from: the vendor (purchase), the bank, inventory (self-built from stock) or project work in progress.\n\nIn D365 the debit account comes from the **Acquisition** line of the fixed asset posting profile. Later changes to the cost use **Acquisition adjustment**.\n\nSet **Allow multiple acquisitions** on Fixed assets parameters if one asset can receive several acquisitions, for example a truck and its body from two vendors.",
        },
        {
          heading: 'Purchase orders and vendor invoices',
          body:
            "On the purchase order line, Line details FastTab > Fixed assets tab:\n\n- Existing asset: Fixed asset number, Book and Transaction type. Missing any of them blocks posting.\n- New asset: select New fixed asset? and a Fixed asset group.\n\nGotchas:\n- One purchase line creates ONE asset, whatever the quantity.\n- No fixed asset fields appear if the item uses a standard cost inventory model.\n- The acquisition posts at vendor invoice only if Allow asset acquisition from Purchasing = Yes; otherwise post it later from the Fixed assets journal (Acquisition proposal).\n- Charges set up to debit the item are capitalised on the asset.\n- In an invoice journal, set Offset account type = Fixed assets, then Transaction type and Book.",
        },
        {
          heading: 'Journals and inventory',
          body:
            "- **Fixed assets journal** (Fixed assets > Journal entries): any transaction type. Proposals include Acquisition, Acquisition adjustment, Depreciation, Consumption depreciation, Revenue recognition of reserves and Extraordinary depreciation.\n- **Acquisition proposal**: only assets whose book has an Acquisition date and Acquisition price are picked up.\n- **General journal**: any fixed asset transaction type can be posted.\n- **Inventory to fixed assets journal**: capitalises items from your own stock. The offset is the inventory issue account (posting type Fixed asset issue).\n- From 10.0.44, inventory closing recalculation posts cost variances to the asset as Acquisition adjustment.",
        },
        {
          heading: 'Projects',
          body:
            "Capital projects collect costs in work in progress (WIP), then move them to the asset.\n\n1. Create an **Investment project** and set its stage to In process.\n2. Post vendor invoices and other costs to the project.\n3. Create the fixed asset (don't acquire it).\n4. Create an estimate (Set cost to complete to zero), set **Eliminate to = Fixed asset** and select the asset, calculate and post.\n5. At 100% complete select **Eliminate**: WIP is cleared and the value transfers to the asset.\n\nYou can also link an asset to an Internal or Cost project for maintenance work; no write-up is created automatically when that project completes.",
        },
        {
          heading: 'Fixed asset budgets',
          body:
            "Enter budgets directly on an asset or, better, in **Fixed assets > Budget > Fixed asset budget journal**. Lines carry a Budget model, Transaction type, Date, Account (the asset) and Debit or Credit. The same proposals as the Fixed assets journal are available, for example a depreciation proposal for next year.\n\nWhen you post you choose:\n- **Transfer to fixed asset budget**: updates the fixed asset budget only.\n- **Transfer to fixed asset and ledger budget**: also updates the ledger budget, so amounts reach Budgeting.\n- **Delete existing entries** clears earlier fixed asset budget register entries.\n\nBudget planning can also run **Generate budget plan from fixed assets** (no period aggregation, no historical option).",
        },
      ],
      example: {
        heading: 'Worked example: three routes into the register',
        body:
          "- Press PRS-01: PO line for 1 press at GBP 85,000, New fixed asset? = Yes, group MACH. On invoice posting asset MACH-0007 is created and acquired: Dr 180100 Machinery 85,000 / Cr vendor.\n- Conveyor CNV-01: built from GBP 12,400 of stock. Inventory to fixed assets journal: Dr 180100 / Cr inventory issue account.\n- Leeds fit-out: Investment project collects GBP 230,000 in WIP. The estimate is eliminated to asset BLD-0003, clearing WIP to zero.\n\nBudget: Dev runs a depreciation proposal in the Fixed asset budget journal for FY27 using budget model FY27-CAPEX, then posts with Transfer to fixed asset and ledger budget so Priya sees the depreciation in Budgeting.",
      },
      learnLinks: [
        { title: 'Training: Set up acquisitions', url: U.trAcq },
        { title: 'Training: Proposals', url: U.trProposals },
        { title: 'Training: Acquire assets through procurement', url: U.trProcurement },
        { title: 'Training: Estimate and eliminate a project to a fixed asset', url: U.trProject },
        { title: 'Fixed assets integration', url: U.integration },
        { title: 'Fixed asset transaction options', url: U.transOptions },
        { title: 'Fixed asset acquisition posting accounts', url: U.acqAccounts },
        { title: 'Training: Asset budgeting', url: U.trBudget },
        { title: 'Budget planning integration with other modules', url: U.budgetPlanInt },
      ],
    },
    // ------------------------------------------------------------ a10m4
    {
      missionId: 'a10m4',
      story:
        "Dev Malhotra: \"Month end is tomorrow and nobody has depreciated anything since March. Last year two of us posted the same month twice. And every time I acquire an asset I have to key it into the accounting book and again into the tax book. There must be a way to post once and have the tax book follow.\"",
      concepts: [
        {
          heading: 'Depreciation transaction types',
          body:
            "- **Depreciation**: the periodic reduction in value.\n- **Depreciation adjustment**: corrects or adjusts depreciation already posted.\n- **Extraordinary depreciation**: concurrent, separately reported depreciation, usually one-off and set up on the book, with its own proposal.\n- **Special depreciation allowance**: extra depreciation in the first year, taken before any other depreciation, as a percentage or fixed amount.\n\nPositive depreciation (Calculate positive depreciation on the book) debits the book; it is used for assets acquired with a negative value, such as some government funds.",
        },
        {
          heading: 'Running depreciation',
          body:
            "Two ways:\n- **Fixed assets > Journal entries > Create depreciation proposal**: Name of journal, To date, optional Summarize depreciation (one line instead of one per month), Filter, batch processing.\n- In a Fixed assets journal: Lines > Proposals > Depreciation proposal.\n\nThen review and Post. Depreciation is never calculated before the Placed in service date; if the Depreciation run date is earlier, the first run catches up.\n\nCross-company runs: add a Posting layer and Journal name in the Fixed asset proposals section of the parameters in each legal entity, then pick legal entities on Create depreciation proposal and optionally set Post journals = Yes.",
        },
        {
          heading: 'Safety nets',
          body:
            "- **Double depreciation prevention**: posting stops if depreciation for the same asset and period is already posted, with a message naming the asset and book.\n- **Lock asset books in a depreciation journal** (parameter): a book can't be in two depreciation journals at once; it unlocks when the first journal posts, or manually.\n- Each journal name posts to only one posting layer, and the journal can't change it. Books that don't post to the ledger need a journal name with posting layer None.\n- Depreciation posting date (with Summary depreciation) forces a consistent posting date for catch-up runs; supported only for Straight line service life.",
        },
        {
          heading: 'Derived books',
          body:
            "A derived book receives an **exact copy** of selected transactions posted to a primary book. Set it up on the primary book: Books > Derived books tab, then Book and Transaction type.\n\n- Typical transaction types: Acquisition, Acquisition adjustment, Disposal.\n- Not for depreciation when methods differ: there is no recalculation, the derived amount equals the primary amount.\n- Derived books post automatically from journals, purchase orders and free text invoices.\n- Only the Fixed assets journal shows the derived lines so you can view and change their amounts before posting.\n- Sales tax and customer or vendor accounts update once; derived lines use the derived book's posting profile and posting layer.",
        },
        {
          heading: 'Exam gotchas',
          body:
            "- Books with different posting intervals from the primary must be attached to the asset as separate books, not as derived books.\n- Without derived books you must post the acquisition to EACH book yourself.\n- After a derived acquisition, both books get status Open.\n- From version 10.0.41, the **Consider split transaction in derived books posting** feature passes splits from the primary book to derived books automatically.\n- Calculate depreciation = No on a book means proposals skip it.",
        },
      ],
      example: {
        heading: 'Worked example: catch-up and a derived tax book',
        body:
          "Forklift FLT-0004 has book CORP (straight line, 4 quarters, Quarterly) and acquisition price GBP 10,000. Its Depreciation run date is 1 July and it is placed in service on 31 December. The first proposal on 31 December catches up two quarters: 2 x 2,500 = GBP 5,000.\n\nCORP has derived book TAX for transaction types Acquisition and Disposal - sale. Dev posts one acquisition of GBP 10,000 on CORP in the Fixed assets journal, sees the TAX line too, and posts. Both books become Open. Depreciation is NOT derived: Dev runs a separate depreciation proposal for TAX using a journal name with the Tax posting layer, because TAX uses 200% reducing balance.",
      },
      learnLinks: [
        { title: 'Training: Depreciation', url: U.trDepr },
        { title: 'Create a depreciation proposal', url: U.deprProposal },
        { title: 'Calculate fixed asset depreciation across legal entities', url: U.crossCo },
        { title: 'Training: Fixed asset transaction options', url: U.trTransaction },
        { title: 'Derived books', url: U.derived },
        { title: 'Post with derived books', url: U.postDerived },
        { title: 'Training: Derived books and posting layers', url: U.trDerived },
      ],
    },
    // ------------------------------------------------------------ a10m5
    {
      missionId: 'a10m5',
      story:
        "Priya Okafor: \"We're selling three old delivery vans to a dealer, scrapping a press that failed inspection, and moving half the Leeds racking to the German plant's cost centre. One machine was put in the wrong group last year, too. I want each of these done properly so the gains and losses are right and the audit trail is clean.\"",
      concepts: [
        {
          heading: 'Accounting basics: gain or loss on disposal',
          body:
            "When an asset leaves the business, its cost and accumulated depreciation are removed. Compare what you received with the net book value (NBV):\n\n- Proceeds greater than NBV = gain.\n- Proceeds less than NBV = loss.\n- Scrapped with no proceeds = loss equal to the NBV.\n\nExample: van cost 24,000, accumulated depreciation 9,600, NBV 14,400. Sold for 15,000 gives a gain of 600.\n\nD365 first posts catch-up depreciation to the disposal date, then reverses acquisition and depreciation into the gain/loss account using the Disposal FastTab of the posting profile.",
        },
        {
          heading: 'Selling with a free text invoice',
          body:
            "Fixed assets aren't part of inventory, so you sell them with a **free text invoice** (Accounts receivable > Invoices > All free text invoices).\n\n- Header: Customer account, Invoice account, Date, Currency.\n- Invoice lines: description and sale amount.\n- Line details FastTab > General tab: select the Fixed asset number; the book and the main account (from Disposal - sale on the posting profile) default in.\n- Financial dimensions default from the customer; you can override them with the asset's.\n- The transaction type is always **Disposal - sale**. After posting the asset status is **Sold** and derived books follow.",
        },
        {
          heading: 'Disposals and adjustments in the Fixed assets journal',
          body:
            "Fixed assets > Journal entries > Fixed assets journal, with a journal name for the right posting layer.\n\n- **Disposal - scrap**: enter the asset, leave the amount empty. Posting adds a catch-up depreciation line and sets status **Scrapped**.\n- **Write-up adjustment** and **Write-down adjustment**: always manual lines. Some countries prohibit write-ups.\n- **Revaluation**: can be set up per asset so proposals can be used.\n- **Provision for reserve** and **Transfer from reserve**: not disposals; used with a sale where law allows profit recognition to be postponed.\n\nThe Fixed asset disposals report shows each book's disposal separately.",
        },
        {
          heading: 'Transfer, split, reclassify, change group',
          body:
            "- **Transfer fixed assets** (asset > Fixed asset): moves book balances to a new financial dimension set. Every dimension changes: blank entries become blank. Select Update to preview, then Transfer.\n- **Split fixed asset** (Books > Functions): create the target asset first, then enter To fixed asset, To book, Transaction date, Percent and Journal name. It creates an Acquisition adjustment (decrease) on the original and an Acquisition on the new asset; post the journal.\n- **Reclassification** (Fixed assets > Periodic tasks > Reclassification): creates a new asset in a new group, closes the original books, and cancels and regenerates the transactions.\n- **Change fixed asset group** (on the asset): moves it to another group, optionally with a new number.",
        },
        {
          heading: 'Exam gotchas',
          body:
            "- To split a fully depreciated asset, first change its book status from Closed to Open and turn on Allow multiple transactions within one voucher (General ledger parameters).\n- From 10.0.49, the Reporting currency handling for fixed asset splits feature carries exchange-rate information to the new asset.\n- Reclassifying an asset that has a transfer transaction leaves a message in the Action center: complete a transfer afterwards.\n- New asset numbers on reclassification come from the new group's sequence, then the parameters sequence, otherwise you type one.",
        },
      ],
      example: {
        heading: 'Worked example: selling van VEH-0012',
        body:
          "Cost GBP 24,000, accumulated depreciation to 31 May GBP 9,200. Dev creates a free text invoice to Northgate Motors for GBP 15,000 on 30 June and selects VEH-0012 on Line details.\n\nPosting:\n- Catch-up depreciation for June: GBP 400 (Dr depreciation expense / Cr 180200 accumulated depreciation). Accumulated depreciation is now 9,600 and NBV 14,400.\n- Dr Accounts receivable 15,000 / Cr 801100 Gain and loss on disposal 15,000.\n- Acquisition value: Dr 801100 24,000 / Cr 180100 Vehicles 24,000.\n- Depreciation: Dr 180200 9,600 / Cr 801100 9,600.\n- Net gain on 801100: 15,000 - 24,000 + 9,600 = GBP 600. Status: Sold.",
      },
      learnLinks: [
        { title: 'Training: Dispose of and lend fixed assets', url: U.trDisposeLend },
        { title: 'Training: Sell a fixed asset by using a free text invoice', url: U.trSell },
        { title: 'Training: Dispose of fixed assets as scrap', url: U.trScrap },
        { title: 'Training: Transfer a fixed asset', url: U.trTransfer },
        { title: 'Training: Split a fixed asset', url: U.trSplit },
        { title: 'Reclassify fixed assets', url: U.reclass },
        { title: 'Change a fixed asset group', url: U.changeGroup },
        { title: 'Training: Fixed asset transaction options', url: U.trTransaction },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 5.1.1 Groups and attributes
    {
      id: 'a10-001',
      kind: 'mcq',
      objectiveId: '5.1.1',
      tier: 1,
      prompt: 'Dev is creating a new fixed asset for a CNC machine. Which field is the only mandatory field on the new asset record?',
      options: ['Fixed asset group', 'Name', 'Book', 'Acquisition price'],
      answer: [0],
      explanation:
        "The Fixed asset group is the only required field, and it defaults several informational fields and the asset's books. Name is useful but optional, books are copied from the group, and Acquisition price is entered later on the book.",
      source: U.setup,
    },
    {
      id: 'a10-002',
      kind: 'mcq',
      objectiveId: '5.1.1',
      tier: 3,
      prompt:
        'Halcyon wants laptops and servers in the IT group numbered IT-0001, IT-0002 and so on, while every other group keeps the company-wide FA-##### sequence from Fixed assets parameters. What should you do? (Choose two.)',
      options: [
        'Turn on Autonumber fixed assets and set a Number sequence code on the IT fixed asset group.',
        'Rely on the group setting to override the parameters number sequence for IT assets only.',
        'Replace the Fixed asset number sequence on Fixed assets parameters with IT-####.',
        'Set the numbering on the IT line of the fixed asset posting profile.',
        'Create a separate Fixed assets journal name for IT assets.',
      ],
      answer: [0, 1],
      explanation:
        'Autonumber fixed assets and Number sequence code on a fixed asset group override the parameters setting, so only IT changes. Changing the parameters sequence would renumber every group, and posting profiles and journal names control accounts and vouchers, not asset numbers.',
      source: U.groups,
    },
    {
      id: 'a10-003',
      kind: 'sequence',
      objectiveId: '5.1.1',
      tier: 2,
      prompt: 'Put the steps to create a Forklifts fixed asset group with a default book in the correct order.',
      steps: [
        'Go to Fixed assets > Setup > Fixed asset groups and select New.',
        'Enter the Fixed asset group ID FORK and the Name.',
        'Optionally set Autonumber fixed assets and a Number sequence code for the group.',
        'Select Books and choose the CORP book.',
        'Enter the Service life in years so Depreciation periods is calculated.',
        'Select the Depreciation convention and close the page.',
      ],
      explanation:
        'You create the group record first, then open Books to attach the default book. Service life must be entered before the system can calculate Depreciation periods, and the convention completes the group/book defaults.',
      source: U.trGroups,
    },
    {
      id: 'a10-004',
      kind: 'match',
      objectiveId: '5.1.1',
      tier: 1,
      prompt: 'Match each fixed asset group setting to what it does.',
      pairs: [
        { left: 'Replacement cost factor', right: 'Percentage change applied to replacement cost by the periodic update' },
        { left: 'Insured value factor', right: 'Percentage change applied to insured value by the periodic update' },
        { left: 'Autonumber fixed assets', right: 'Numbers new assets in the group, overriding the parameters setting' },
        { left: 'Books', right: 'Default books, service life and convention copied to new assets' },
        { left: 'Special depreciation allowance', right: 'Bonus depreciation for a group and book, calculated in priority order' },
      ],
      explanation:
        'All five are group-level defaults. The two factors feed Update replacement costs and insured values and never change book value; special depreciation allowances are defined for a group and book combination with a priority.',
      source: U.setup,
    },
    {
      id: 'a10-005',
      kind: 'bucket',
      objectiveId: '5.1.1',
      tier: 2,
      prompt: 'Sort each piece of information by where Dev records it: on the fixed asset record (non-financial) or on its books (financial).',
      buckets: ['Fixed asset record (non-financial)', 'Asset book (financial)'],
      cards: [
        { text: 'Serial number', bucket: 'Fixed asset record (non-financial)' },
        { text: 'Bar code', bucket: 'Fixed asset record (non-financial)' },
        { text: 'Location', bucket: 'Fixed asset record (non-financial)' },
        { text: 'Insurance information', bucket: 'Fixed asset record (non-financial)' },
        { text: 'Acquisition price', bucket: 'Asset book (financial)' },
        { text: 'Depreciation profile', bucket: 'Asset book (financial)' },
        { text: 'Service life', bucket: 'Asset book (financial)' },
      ],
      explanation:
        'The Fixed assets page holds physical, non-financial details such as serial number, bar code, location and insurance. Financial values, including acquisition price, depreciation profile and service life, are tracked per book, which is why one asset can have several valuations.',
      source: U.trFAPage,
    },
    {
      id: 'a10-006',
      kind: 'form',
      objectiveId: '5.1.1',
      tier: 2,
      prompt:
        'Inflation was 3% last year. Dev wants the next run of Update replacement costs and insured values to raise the replacement cost of all Vehicles by 3% but leave insured values alone. Which field should he set to 3 on the VEH group?',
      form: {
        navPath: 'Fixed assets > Setup > Fixed asset groups',
        title: 'Fixed asset groups',
        actions: ['New', 'Delete', 'Books'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_group_id', label: 'Fixed asset group', type: 'text', value: 'VEH' },
              { id: 'description_name', label: 'Name', type: 'text', value: 'Vehicles' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'type_major_type', label: 'Major type', type: 'text', group: 'Type' },
              { id: 'numbersequence_auto_number', label: 'Autonumber fixed assets', type: 'toggle', value: 'Yes', group: 'Number sequence code' },
              { id: 'numbersequence_auto_number_sequence_table', label: 'Number sequence code', type: 'lookup', value: 'FA_VEH', group: 'Number sequence code' },
              { id: 'numbersequence_barcode_number_sequence_table', label: 'Bar code number sequence', type: 'lookup', group: 'Number sequence code' },
              { id: 'property_location', label: 'Location', type: 'text', group: 'Property' },
              { id: 'factors_replacement_cost_factor', label: 'Replacement cost factor', type: 'number', value: '0', group: 'Valuation factors' },
              { id: 'factors_insured_value_factor', label: 'Insured value factor', type: 'number', value: '0', group: 'Valuation factors' },
            ],
          },
        ],
      },
      answer: ['factors_replacement_cost_factor'],
      explanation:
        'The update calculates [(Replacement cost factor / 100) + 1] x existing replacement cost, so 3 raises it by 3%. Leaving Insured value factor at 0 makes the process skip insured value. Major type and Location are descriptive attributes and do not drive the calculation.',
      source: U.trReplace,
    },
    {
      id: 'a10-007',
      kind: 'form',
      objectiveId: '5.1.1',
      tier: 1,
      prompt:
        'Every new forklift should automatically get the CORP book with an 8-year service life. On the FORK group, what do you select to set this up?',
      form: {
        navPath: 'Fixed assets > Setup > Fixed asset groups',
        title: 'Fixed asset groups',
        actions: ['New', 'Delete', 'Books'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_group_id', label: 'Fixed asset group', type: 'text', value: 'FORK' },
              { id: 'description_name', label: 'Name', type: 'text', value: 'Forklifts' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'type_major_type', label: 'Major type', type: 'text', group: 'Type' },
              { id: 'numbersequence_auto_number', label: 'Autonumber fixed assets', type: 'toggle', value: 'No', group: 'Number sequence code' },
              { id: 'numbersequence_auto_number_sequence_table', label: 'Number sequence code', type: 'lookup', group: 'Number sequence code' },
              { id: 'factors_replacement_cost_factor', label: 'Replacement cost factor', type: 'number', group: 'Valuation factors' },
              { id: 'factors_insured_value_factor', label: 'Insured value factor', type: 'number', group: 'Valuation factors' },
            ],
          },
        ],
      },
      answer: ['action:Books'],
      explanation:
        'The Books button on the group attaches default books and lets you set Service life and Depreciation convention for that group. Numbering and factor fields do not assign books, and service life is not a field on the group header.',
      source: U.groups,
    },
    {
      id: 'a10-008',
      kind: 'mcq',
      objectiveId: '5.1.1',
      tier: 3,
      prompt:
        'Yesterday Dev ran Update replacement costs and insured values with a factor of -10 on the Computers group. Today he learns the drop should have been 8%. Which statement is correct?',
      options: [
        'Entering +10 and running the update again restores the original values exactly.',
        'Entering +2 and running the update again gives the same result as an 8% decrease.',
        'He must either edit each asset manually or set factors that reset the assets and apply 8%, because reversing with the opposite factor does not give the intended amounts.',
        'The update also reduced net book value by 10%, so a depreciation adjustment is required.',
      ],
      answer: [2],
      explanation:
        'Factors compound on the current value, so +10 after -10 does not return to the original and +2 is not equivalent to -8. Learn suggests fixing values manually or entering factors that reset the values and apply the 8% decrease. The update never touches book value or net book value.',
      source: U.trReplace,
    },

    // ================================================= 5.1.2 Posting profiles
    {
      id: 'a10-009',
      kind: 'mcq',
      objectiveId: '5.1.2',
      tier: 1,
      prompt:
        'On a fixed asset posting profile line, which Groupings value lets Halcyon post vehicles and machinery acquisitions to different main accounts, while assets within each group share one account?',
      options: ['All', 'Group', 'Table', 'Book'],
      answer: [1],
      explanation:
        'Group defines one account per fixed asset group. Table defines an account for an individual asset, and All applies one account to every asset in the book. Book is a separate field that is always required, not a Groupings value.',
      source: U.postingProfiles,
    },
    {
      id: 'a10-010',
      kind: 'mcq',
      objectiveId: '5.1.2',
      tier: 2,
      prompt:
        'On the Disposal FastTab of the posting profile, how should Halcyon set the accounts for the Net book value post value?',
      options: [
        'Main account and offset account both set to the gain and loss on disposal account.',
        'Main account = acquisition (asset cost) account; offset = gain and loss on disposal account.',
        'Main account = accumulated depreciation account; offset = gain and loss on disposal account.',
        'Main account = accounts receivable; offset = gain and loss on disposal account.',
      ],
      answer: [0],
      explanation:
        'For most post values the main account is the original account and the offset is the gain/loss account, so the original postings reverse correctly. Net book value is the exception: both accounts are the gain and loss account, so the entries offset each other.',
      source: U.setup,
    },
    {
      id: 'a10-011',
      kind: 'mcq',
      objectiveId: '5.1.2',
      tier: 3,
      prompt:
        'Halcyon has set Post disposal transactions in detail = Yes. The disposal sale profile has only one acquisition line with Post value = Acquisition value, and posting a sale fails validation. What should you do? (Choose two.)',
      options: [
        'Add Acquisition this year and Acquisition prior years lines to the disposal profile.',
        'Remove the Acquisition value line, because it can\'t be defined together with Acquisition this year or prior years.',
        'Change Groupings on the line from All to Table.',
        'Change the Sale or scrap selector to Scrap.',
        'Clear the offset account so the user enters it at posting.',
      ],
      answer: [0, 1],
      explanation:
        'With the parameter set to Yes, disposal posting validates that all detailed posting types, including Acquisition this year and prior years, are defined. You can\'t define Acquisition value at the same time as those detailed types. Groupings, the scrap selector and blank offsets do not address the validation.',
      source: U.setup,
    },
    {
      id: 'a10-012',
      kind: 'sequence',
      objectiveId: '5.1.2',
      tier: 2,
      prompt: 'Put the steps to set up disposal-sale accounts for the CORP book in the correct order.',
      steps: [
        'Go to Fixed assets > Setup > Fixed asset posting profiles and select the profile.',
        'On the Ledger accounts FastTab, select Disposal - sale, add the CORP book and its main account.',
        'Expand the Disposal FastTab and set the Sale or scrap selector to Sale.',
        'Add a line for Post value Acquisition value: main = asset cost account, offset = gain/loss account.',
        'Add lines for Depreciation (prior years) and Depreciation (this year) with the same pattern.',
        'Add a Net book value line with the gain/loss account as both main and offset account.',
      ],
      explanation:
        'Ledger accounts carries the sale proceeds account, while the Disposal FastTab reverses the asset history into gain/loss. Learn sets up Acquisition value first, then depreciation lines, then Net book value, and repeats the pattern for Scrap.',
      source: U.postingProfiles,
    },
    {
      id: 'a10-013',
      kind: 'match',
      objectiveId: '5.1.2',
      tier: 1,
      prompt: 'Match each transaction type on the Ledger accounts FastTab to when it is used.',
      pairs: [
        { left: 'Acquisition', right: 'First capitalisation of the asset cost' },
        { left: 'Acquisition adjustment', right: 'Later change to the acquisition value, for example a split' },
        { left: 'Depreciation', right: 'Periodic reduction in value from the depreciation profile' },
        { left: 'Depreciation adjustment', right: 'Correction of depreciation already posted' },
        { left: 'Disposal - sale', right: 'External disposal to a buyer, for example via free text invoice' },
        { left: 'Disposal - scrap', right: 'Internal disposal with no buyer' },
      ],
      explanation:
        'Each transaction type has its own ledger account lines on the posting profile. Disposal sale is external and disposal scrap is internal; both set NBV to zero and close the asset.',
      source: U.trSetUpFA,
    },
    {
      id: 'a10-014',
      kind: 'bucket',
      objectiveId: '5.1.2',
      tier: 2,
      prompt: 'Sort each setting into the FastTab of the Fixed asset posting profiles page where you set it.',
      buckets: ['Ledger accounts', 'Disposal'],
      cards: [
        { text: 'Transaction type Acquisition with its main account', bucket: 'Ledger accounts' },
        { text: 'Depreciation main and offset accounts', bucket: 'Ledger accounts' },
        { text: 'Disposal - sale proceeds account', bucket: 'Ledger accounts' },
        { text: 'Sale or scrap selector', bucket: 'Disposal' },
        { text: 'Post value Net book value', bucket: 'Disposal' },
        { text: 'Post value Depreciation (prior years)', bucket: 'Disposal' },
        { text: 'Sales value type (gain or loss accounts)', bucket: 'Disposal' },
      ],
      explanation:
        'The Ledger accounts FastTab holds accounts per transaction type, including the Disposal - sale and scrap lines used on the invoice or journal. The Disposal FastTab holds the reversal lines by Post value and lets you vary accounts by Sales value type.',
      source: U.postingProfiles,
    },
    {
      id: 'a10-015',
      kind: 'form',
      objectiveId: '5.1.2',
      tier: 2,
      prompt:
        'For Acquisition lines on the CORP book, Halcyon wants the account that is credited to be supplied by each transaction (bank, vendor and so on) instead of a fixed default. Which field should be left blank?',
      form: {
        navPath: 'Fixed assets > Setup > Fixed asset posting profiles',
        title: 'Fixed asset posting profiles',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: 'Ledger accounts',
            fields: [
              { id: 'add_button', label: 'Add', type: 'button' },
              { id: 'remove_button', label: 'Remove', type: 'button' },
              { id: 'trans_type', label: 'Transaction type', type: 'lookup', value: 'Acquisition' },
              { id: 'assetledger_accounts_book_id', label: 'Book', type: 'text', value: 'CORP' },
              { id: 'asset_ledger_accounts_account_code', label: 'Groupings', type: 'lookup', value: 'All' },
              { id: 'assetledger_accounts_asset_ledger_account', label: 'Main account', type: 'lookup', value: '180100' },
              { id: 'assetledger_accounts_asset_ledger_offset_account', label: 'Offset account', type: 'lookup' },
            ],
          },
          {
            name: 'Disposal',
            fields: [
              { id: 'asset_sold_scrap_combo_box', label: 'Sale or scrap', type: 'lookup', value: 'Sale' },
              { id: 'asset_disposal_parameters_post_value', label: 'Post value', type: 'lookup' },
              { id: 'asset_disposal_parameters_value_type', label: 'Sales value type', type: 'lookup', value: 'All' },
              { id: 'asset_disposal_parameters_account', label: 'Main account', type: 'lookup' },
              { id: 'asset_disposal_parameters_offset_account', label: 'Offset account', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['assetledger_accounts_asset_ledger_offset_account'],
      explanation:
        'For acquisitions (and disposals) you can enter an offset account or leave it blank so it is filled for the specific transaction. The Main account is the balance sheet asset account and must be set; the Disposal FastTab fields relate to disposal reversals, not acquisitions.',
      source: U.postingProfiles,
    },

    // ================================================= 5.1.3 Parameters
    {
      id: 'a10-016',
      kind: 'mcq',
      objectiveId: '5.1.3',
      tier: 2,
      prompt:
        'The Capitalization threshold is GBP 1,000. A purchase order line for a GBP 600 monitor is marked as a new fixed asset and the invoice is posted. What happens?',
      options: [
        'The asset is created, but Calculate depreciation is set to No on its book.',
        'No asset is created because the line is below the threshold.',
        'The asset is created and depreciated like any other asset.',
        'The invoice can\'t be posted until the line is unmarked.',
      ],
      answer: [0],
      explanation:
        'Below the threshold the system still creates or updates the asset but sets Calculate depreciation to No, so depreciation proposals skip it. The threshold does not block creation or posting.',
      source: U.setup,
    },
    {
      id: 'a10-017',
      kind: 'mcq',
      objectiveId: '5.1.3',
      tier: 3,
      prompt:
        'Purchasing should still put fixed assets on purchase orders, but Dev\'s team, not AP, must decide when acquisitions are posted to the asset books. Which setup meets this? (Choose two.)',
      options: [
        'Set Allow asset acquisition from Purchasing to No.',
        'Post the acquisitions from the Fixed assets journal, for example with an Acquisition proposal.',
        'Set Check for fixed assets creation during line entry to Yes.',
        'Set the Capitalization threshold to zero.',
        'Turn off Create asset during product receipt or invoice posting.',
      ],
      answer: [0, 1],
      explanation:
        'With Allow asset acquisition from Purchasing = No you can still invoice an asset on a PO, but the acquisition isn\'t posted; it is posted separately from the Fixed assets journal. Check for fixed assets creation applies only to purchase requisitions, the threshold controls depreciation, and Create asset during receipt controls asset creation, not acquisition posting.',
      source: U.trConfigure,
    },
    {
      id: 'a10-018',
      kind: 'mcq',
      objectiveId: '5.1.3',
      tier: 1,
      prompt:
        'Dev creates a journal name for the Fixed assets journal. Which setting is correct?',
      options: [
        'Journal type = Post fixed assets, with a voucher series that is not One voucher number only.',
        'Journal type = Daily, with One voucher number only.',
        'Journal type = Post fixed assets, with One voucher number only so splits share a voucher.',
        'Journal type = Fixed asset budget, with any voucher setting.',
      ],
      answer: [0],
      explanation:
        'Fixed assets journal names need Journal type Post fixed assets. They should not use One voucher number only, because automated processes such as transfers and splits need unique voucher numbers.',
      source: U.setup,
    },
    {
      id: 'a10-019',
      kind: 'sequence',
      objectiveId: '5.1.3',
      tier: 2,
      prompt: 'Halcyon is configuring Fixed assets for the first time. Put the setup activities in the order Microsoft recommends.',
      steps: [
        'Create depreciation profiles.',
        'Create books that use the depreciation profiles.',
        'Create fixed asset posting profiles for the books.',
        'Create fixed asset groups and attach the books.',
        'Create journal names with Journal type Post fixed assets.',
        'Update Fixed assets parameters.',
      ],
      explanation:
        'The Set up fixed assets article starts with depreciation profiles, then books, posting profiles, groups and journal names, and calls the parameters update the last step. Books need profiles, and posting profiles are defined by book.',
      source: U.setup,
    },
    {
      id: 'a10-020',
      kind: 'match',
      objectiveId: '5.1.3',
      tier: 1,
      prompt: 'Match each Fixed assets parameter to its effect.',
      pairs: [
        { left: 'Lock asset books in a depreciation journal', right: 'Stops the same book being in two depreciation journals' },
        { left: 'Automatically create depreciation adjustment amounts with disposal', right: 'Adjusts depreciation using the settings at disposal time' },
        { left: 'Allow multiple acquisitions', right: 'Permits more than one acquisition per asset per book' },
        { left: 'Check for fixed assets creation during line entry', right: 'Applies only to purchase requisitions' },
        { left: 'Allow depreciation when placed in service and disposal are in the same fiscal year', right: 'From 10.0.41, defaults new books to depreciate assets bought and disposed in one year' },
      ],
      explanation:
        'Each parameter controls a specific part of the asset life cycle. The 10.0.41 parameter becomes the default for new books and can be changed per book, but changes don\'t affect existing books.',
      source: U.trConfigure,
    },
    {
      id: 'a10-021',
      kind: 'bucket',
      objectiveId: '5.1.3',
      tier: 2,
      prompt: 'Sort each Fixed assets parameter by the area it mainly controls.',
      buckets: ['Purchasing integration', 'Depreciation and disposal'],
      cards: [
        { text: 'Allow asset acquisition from Purchasing', bucket: 'Purchasing integration' },
        { text: 'Create asset during product receipt or invoice posting', bucket: 'Purchasing integration' },
        { text: 'Check for fixed assets creation during line entry', bucket: 'Purchasing integration' },
        { text: 'Lock asset books in a depreciation journal', bucket: 'Depreciation and disposal' },
        { text: 'Post disposal transactions in detail', bucket: 'Depreciation and disposal' },
        { text: 'Automatically create depreciation adjustment amounts with disposal', bucket: 'Depreciation and disposal' },
        { text: 'Capitalization threshold', bucket: 'Depreciation and disposal' },
      ],
      explanation:
        'The first three are on the Purchase orders FastTab and decide how assets are created and acquired from purchasing. The rest govern depreciation and disposal; the capitalization threshold decides whether new assets are depreciated by setting Calculate depreciation.',
      source: U.trConfigure,
    },
    {
      id: 'a10-022',
      kind: 'form',
      objectiveId: '5.1.3',
      tier: 2,
      prompt:
        'Dev wants assets to be created automatically when a product receipt or vendor invoice is posted, without setting them up beforehand. Which parameter should he turn on?',
      form: {
        navPath: 'Fixed assets > Setup > Fixed assets parameters',
        title: 'Fixed assets parameters',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'depreciation_multi_acquisition', label: 'Allow multiple acquisitions', type: 'toggle', value: 'Yes' },
              { id: 'depreciation_capitalization_threshold', label: 'Capitalization threshold', type: 'number', value: '1000.00' },
              { id: 'depreciation_is_automatic_posting', label: 'Automatically create depreciation adjustment amounts with disposal', type: 'toggle', value: 'Yes' },
              { id: 'lock_asset_posting', label: 'Lock asset books in a depreciation journal', type: 'toggle' },
              { id: 'post_disposal_transactions_in_detail', label: 'Post disposal transactions in detail', type: 'toggle', value: 'No' },
            ],
          },
          {
            name: 'Purchase orders',
            fields: [
              { id: 'purchase_orders_asset_allow_acq_posting_po', label: 'Allow asset acquisition from Purchasing', type: 'toggle', value: 'Yes' },
              { id: 'purchase_orders_asset_user_group_id_post_po', label: 'Restrict asset acquisition posting to user group', type: 'text', value: 'No' },
              { id: 'purchase_orders_asset_allow_create', label: 'Create asset during product receipt or invoice posting', type: 'toggle', value: 'No' },
              { id: 'purchase_orders_asset_allow_auto_create', label: 'Check for fixed assets creation during line entry', type: 'toggle', value: 'No' },
            ],
          },
        ],
      },
      answer: ['purchase_orders_asset_allow_create'],
      explanation:
        'Create asset during product receipt or invoice posting creates the new asset during posting, so it doesn\'t have to exist beforehand. Allow asset acquisition from Purchasing controls whether the acquisition is posted, and Check for fixed assets creation during line entry only applies to purchase requisitions.',
      source: U.setup,
    },
    {
      id: 'a10-023',
      kind: 'form',
      objectiveId: '5.1.3',
      tier: 3,
      prompt:
        'Last year two accountants each created a depreciation journal containing the same asset book. Priya wants the system to stop posting when an asset book is already in another depreciation journal. Which parameter do you set?',
      form: {
        navPath: 'Fixed assets > Setup > Fixed assets parameters',
        title: 'Fixed assets parameters',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'depreciation_capitalization_threshold', label: 'Capitalization threshold', type: 'number', value: '1000.00' },
              { id: 'depreciation_is_automatic_posting', label: 'Automatically create depreciation adjustment amounts with disposal', type: 'toggle', value: 'Yes' },
              { id: 'lock_asset_posting', label: 'Lock asset books in a depreciation journal', type: 'toggle' },
              { id: 'post_disposal_transactions_in_detail', label: 'Post disposal transactions in detail', type: 'toggle', value: 'No' },
              { id: 'is_disposal_same_year', label: 'Allow depreciation when placed in service and disposal are in the same fiscal year', type: 'toggle' },
            ],
          },
          {
            name: 'Fixed asset proposals',
            fields: [
              { id: 'proposal_posting_grid_journal_name', label: 'Journal name', type: 'text', value: 'FADep' },
            ],
          },
          {
            name: 'Purchase orders',
            fields: [
              { id: 'purchase_orders_asset_allow_acq_posting_po', label: 'Allow asset acquisition from Purchasing', type: 'toggle', value: 'Yes' },
              { id: 'purchase_orders_asset_allow_create', label: 'Create asset during product receipt or invoice posting', type: 'toggle', value: 'Yes' },
            ],
          },
        ],
      },
      answer: ['lock_asset_posting'],
      explanation:
        'Lock asset books in a depreciation journal checks during posting whether the same book was added to more than one depreciation journal and stops posting if so; the lock clears when the original journal posts. The Fixed asset proposals journal setting is for cross-company depreciation runs, not locking.',
      source: U.setup,
    },

    // ================================================= 5.1.4 Books
    {
      id: 'a10-024',
      kind: 'mcq',
      objectiveId: '5.1.4',
      tier: 1,
      prompt: 'Dev creates a TAX book and sets Post to general ledger = No. What does the Posting layer field default to?',
      options: ['None', 'Current', 'Tax', 'Operations'],
      answer: [0],
      explanation:
        'Posting layer defaults to Current for books that post to the ledger and to None for books that don\'t. Tax is a valid layer for a ledger-posting tax book, but it isn\'t the default when posting is off.',
      source: U.books,
    },
    {
      id: 'a10-025',
      kind: 'mcq',
      objectiveId: '5.1.4',
      tier: 2,
      prompt:
        'A book has Depreciation profile = 30% reducing balance and Alternative depreciation profile = straight line. When does the depreciation proposal use the alternative profile?',
      options: [
        'When the alternative profile calculates an amount equal to or greater than the primary profile.',
        'When the primary profile calculates more than the alternative profile.',
        'Only after half of the service life has passed.',
        'Only when an extraordinary event, such as a flood, is recorded.',
      ],
      answer: [0],
      explanation:
        'The alternative (switchover) profile takes over when it gives an amount equal to or greater than the default profile. Extraordinary events use the separate Extraordinary depreciation profile, and there is no half-life rule.',
      source: U.books,
    },
    {
      id: 'a10-026',
      kind: 'mcq',
      objectiveId: '5.1.4',
      tier: 3,
      prompt:
        'Halcyon Germany\'s tax adviser wants a tax book that doesn\'t touch the general ledger, so that historical transactions can be deleted and depreciation conventions mass-updated if the tax rules change. How should the book be set up and used? (Choose two.)',
      options: [
        'Set Post to general ledger = No on the book.',
        'Post its transactions with a journal name whose posting layer is None.',
        'Set Post to general ledger = Yes with Posting layer = Tax.',
        'Make it a derived book of CORP for the Depreciation transaction type.',
        'Set Calculate depreciation = No on the book.',
      ],
      answer: [0, 1],
      explanation:
        'Books that don\'t post to the ledger allow deleting historical transactions and mass updates, and they need a journal name with posting layer None. A ledger-posting Tax layer book can\'t delete history, derived depreciation would copy CORP\'s amounts, and Calculate depreciation = No would stop tax depreciation entirely.',
      source: U.merge,
    },
    {
      id: 'a10-027',
      kind: 'sequence',
      objectiveId: '5.1.4',
      tier: 2,
      prompt: 'Put the steps to create the CORP book and link it to a group in the correct order.',
      steps: [
        'Go to Fixed assets > Setup > Books and select New.',
        'Enter the Book ID and Description.',
        'Set Calculate depreciation to Yes.',
        'Select the Depreciation profile, and optionally an Alternative and Extraordinary profile.',
        'Confirm Post to general ledger and the Posting layer, then select the Calendar.',
        'Select Fixed asset groups to associate the book with a group and enter the Service life.',
      ],
      explanation:
        'The book needs its ID, depreciation switch and profile before ledger options and calendar are set. Associating the book with groups (and entering service life there) comes last, because the book must exist first.',
      source: U.books,
    },
    {
      id: 'a10-028',
      kind: 'match',
      objectiveId: '5.1.4',
      tier: 1,
      prompt: 'Match each Books page option to its purpose.',
      pairs: [
        { left: 'Calculate depreciation', right: 'Includes the book in depreciation proposals' },
        { left: 'Extraordinary depreciation profile', right: 'Extra depreciation for unusual events such as a natural disaster' },
        { left: 'Create depreciation adjustments with basis adjustments', right: 'Creates depreciation adjustments automatically when the asset value changes' },
        { left: 'Calculate positive depreciation', right: 'Depreciation debits the book; locks the NBV options to Yes' },
        { left: 'Posting layer', right: 'Current, Operations, Tax or a custom layer the book posts to' },
      ],
      explanation:
        'Without Create depreciation adjustments with basis adjustments, a value change only affects future depreciation. Calculate positive depreciation is for assets acquired with a negative value and automatically sets Allow negative net book value and Allow net book value higher than acquisition price to Yes.',
      source: U.books,
    },
    {
      id: 'a10-029',
      kind: 'form',
      objectiveId: '5.1.4',
      tier: 2,
      prompt:
        'A government-funded asset was recorded with a negative (credit) value and must be depreciated with debits. Which option should Dev turn on for its book?',
      form: {
        navPath: 'Fixed assets > Setup > Books',
        title: 'Books',
        actions: ['New', 'Delete', 'Fixed asset groups'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_book_id', label: 'Book', type: 'text', value: 'GRANT' },
              { id: 'description_description', label: 'Description', type: 'text', value: 'Grant-funded assets' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'depreciation_depreciation', label: 'Calculate depreciation', type: 'toggle', value: 'Yes', group: 'Depreciation' },
              { id: 'depreciation_depreciation_profile', label: 'Depreciation profile', type: 'text', value: 'SL', group: 'Depreciation' },
              { id: 'depreciation_depreciation_alt_profile', label: 'Alternative depreciation profile', type: 'text', group: 'Depreciation' },
              { id: 'depreciation_is_true_up_depreciation', label: 'Create depreciation adjustments with basis adjustments', type: 'toggle', value: 'No', group: 'Depreciation' },
              { id: 'setup_current_operations_tax', label: 'Posting layer', type: 'lookup', value: 'Current' },
              { id: 'setup_exceeding_net_book_value', label: 'Allow net book value higher than acquisition costs', type: 'toggle' },
              { id: 'setup_negative_net_book_value', label: 'Allow negative net book value', type: 'toggle', value: 'No' },
              { id: 'setup_is_positive_depreciation', label: 'Calculate positive depreciation', type: 'toggle', value: 'No' },
              { id: 'setup_fiscal_calendar_id', label: 'Calendar', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['setup_is_positive_depreciation'],
      explanation:
        'Calculate positive depreciation makes depreciation debit the book and automatically sets and locks the two NBV options to Yes. Turning on only Allow negative net book value would not change the direction of depreciation.',
      source: U.trDepr,
    },

    // ================================================= 5.1.5 Depreciation profiles
    {
      id: 'a10-030',
      kind: 'mcq',
      objectiveId: '5.1.5',
      tier: 2,
      prompt:
        'A CNC machine costs GBP 66,000 with a salvage value of GBP 6,000 and a 5-year service life. Using Straight line service life with Period frequency Yearly, what is the yearly depreciation?',
      options: ['GBP 12,000', 'GBP 13,200', 'GBP 10,800', 'GBP 6,000'],
      answer: [0],
      explanation:
        '(66,000 - 6,000) / 5 = 12,000. 13,200 ignores the salvage value, 10,800 deducts salvage twice, and 6,000 is just the salvage value.',
      source: U.slsl,
    },
    {
      id: 'a10-031',
      kind: 'mcq',
      objectiveId: '5.1.5',
      tier: 2,
      prompt:
        'A van costs GBP 40,000 with no salvage value and a 4-year service life. The book uses 200% reducing balance. What is the depreciation in year 2?',
      options: ['GBP 10,000', 'GBP 20,000', 'GBP 5,000', 'GBP 15,000'],
      answer: [0],
      explanation:
        'The rate is 200% / 4 = 50%. Year 1 is 40,000 x 50% = 20,000, leaving 20,000; year 2 is 20,000 x 50% = 10,000. 20,000 is year 1, and 15,000 would mix in straight line.',
      source: U.rb200,
    },
    {
      id: 'a10-032',
      kind: 'mcq',
      objectiveId: '5.1.5',
      tier: 3,
      prompt:
        'Halcyon\'s TAX book uses Reducing balance at 30% for a GBP 10,000 asset with no scrap value. Which statements are true? (Choose two.)',
      options: [
        'Depreciation in year 3 is GBP 1,470.',
        'Full depreciation must be selected, otherwise the asset is never fully depreciated by the percentage alone.',
        'Depreciation is GBP 3,000 in every year.',
        'The Percentage field is optional for reducing balance.',
        'Selecting Fiscal in Depreciation year switches the profile to the Factor method.',
      ],
      answer: [0, 1],
      explanation:
        'Year 1 = 3,000 (NBV 7,000), year 2 = 2,100 (NBV 4,900), year 3 = 1,470. A percentage of a shrinking balance never reaches zero, so Full depreciation is needed. 3,000 every year is straight line, the Percentage is required for reducing balance, and Depreciation year does not change the method.',
      source: U.rb,
    },
    {
      id: 'a10-033',
      kind: 'mcq',
      objectiveId: '5.1.5',
      tier: 2,
      prompt:
        'A press uses Consumption depreciation with Unit depreciation 1.5 per hour. The consumption factor for January is a quantity of 1,000 hours. What is the January depreciation proposal?',
      options: ['1,500', '1,000', '667', '15,000'],
      answer: [0],
      explanation:
        'With a quantity factor the proposal is Quantity x Unit depreciation = 1,000 x 1.5 = 1,500. 1,000 ignores the unit rate, 667 divides instead of multiplies, and 15,000 is off by a factor of ten.',
      source: U.consumption,
    },
    {
      id: 'a10-034',
      kind: 'sequence',
      objectiveId: '5.1.5',
      tier: 2,
      prompt: 'Put the steps to create a 30% reducing balance depreciation profile in the correct order.',
      steps: [
        'Go to Fixed assets > Setup > Depreciation profiles and select New.',
        'Enter the Depreciation profile ID and Name.',
        'In Method, select Reducing balance.',
        'Enter 30 in the Percentage field.',
        'Select the Depreciation year (Calendar or Fiscal).',
        'Select the Period frequency, for example Monthly.',
      ],
      explanation:
        'Method comes before Percentage because the Percentage is required by the reducing balance method. The Depreciation year selection determines which Period frequency options are available, so it comes before Period frequency.',
      source: U.deprProfiles,
    },
    {
      id: 'a10-035',
      kind: 'match',
      objectiveId: '5.1.5',
      tier: 1,
      prompt: 'Match each depreciation method to its description.',
      pairs: [
        { left: 'Straight line service life', right: 'Equal amounts based on the total service life' },
        { left: 'Reducing balance', right: 'The same percentage of the depreciation base each period' },
        { left: '200% reducing balance', right: 'Rate = 200% divided by service life years (double declining)' },
        { left: 'Factor', right: 'Progressive, digressive or straight line depending on the factor value' },
        { left: 'Consumption', right: 'Based on usage units such as hours or kilometres' },
        { left: 'Straight line life remaining', right: 'Based on the remaining service life of the asset' },
      ],
      explanation:
        'These are standard methods on the Depreciation profiles page. Reducing balance needs a percentage you enter, while the 200%, 175%, 150% and 125% variants derive the rate from service life.',
      source: U.methods,
    },
    {
      id: 'a10-036',
      kind: 'bucket',
      objectiveId: '5.1.5',
      tier: 2,
      prompt: 'A depreciation profile uses the Factor method. Sort each factor value by the depreciation pattern it produces.',
      buckets: ['Progressive', 'Digressive', 'Straight line'],
      cards: [
        { text: 'Factor 70', bucket: 'Progressive' },
        { text: 'Factor 90', bucket: 'Progressive' },
        { text: 'Factor 20', bucket: 'Digressive' },
        { text: 'Factor 35', bucket: 'Digressive' },
        { text: 'Factor 50', bucket: 'Straight line' },
      ],
      explanation:
        'Above 50 the amount increases each period (progressive), below 50 it decreases (digressive), and exactly 50 gives the same amount each period.',
      source: U.factor,
    },
    {
      id: 'a10-037',
      kind: 'form',
      objectiveId: '5.1.5',
      tier: 2,
      prompt:
        'Halcyon US runs a July-June fiscal year and wants depreciation accrued into each fiscal period of that calendar, not January-December. Which field must be changed first?',
      form: {
        navPath: 'Fixed assets > Setup > Depreciation profiles',
        title: 'Depreciation profiles',
        actions: ['New', 'Delete', 'Shift depreciation'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_profile', label: 'Depreciation profile', type: 'text', value: 'SL-US' },
              { id: 'identification_name', label: 'Name', type: 'text', value: 'Straight line, US' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'method', label: 'Method', type: 'lookup', value: 'Straight line service life', group: 'Depreciation' },
              { id: 'percentage', label: 'Percentage', type: 'number', group: 'Depreciation' },
              { id: 'interval', label: 'Interval', type: 'lookup', group: 'Depreciation' },
              { id: 'depreciation_year', label: 'Depreciation year', type: 'lookup', value: 'Calendar', group: 'Depreciation' },
              { id: 'end_depend_on_service_life', label: 'Full depreciation', type: 'toggle', value: 'No', group: 'Depreciation' },
            ],
          },
        ],
      },
      answer: ['depreciation_year'],
      explanation:
        'Calendar always assumes January-December. Selecting Fiscal in Depreciation year uses the fiscal calendar and makes Fiscal period available in Interval. Changing Interval alone can\'t offer Fiscal period while the year is Calendar.',
      source: U.slsl,
    },

    // ================================================= 5.1.6 Create and manage assets
    {
      id: 'a10-038',
      kind: 'mcq',
      objectiveId: '5.1.6',
      tier: 2,
      prompt: 'Dev tries to delete fixed asset MACH-0003 and the system refuses. Which situations prevent deletion? (Choose three.)',
      options: [
        'Transactions have already been posted to one of its books.',
        'The asset is on a journal line that hasn\'t been posted.',
        'There is an active financial dimension based on fixed assets.',
        'Its book has Calculate depreciation set to No.',
        'The asset was created by an import job.',
      ],
      answer: [0, 1, 2],
      explanation:
        'Learn lists posted book transactions, an unposted journal line and an active fixed-asset-based financial dimension as blockers. The workaround is to rename the asset as deleted and remove its books or stop depreciation. Calculate depreciation and how the asset was created don\'t block deletion.',
      source: U.createFA,
    },
    {
      id: 'a10-039',
      kind: 'mcq',
      objectiveId: '5.1.6',
      tier: 3,
      prompt:
        'Halcyon imports 300 legacy assets through the Data management workspace and specifies each asset number in the template. A week later a user creates a new asset manually and gets a duplicate-number error. What is the most likely cause?',
      options: [
        'Because numbers were defined in the import template, the number sequence was not incremented, so an admin must update it.',
        'Data management always ignores asset numbers in the template.',
        'The fixed asset group must be re-created after any import.',
        'Imported assets don\'t get books, so the sequence restarts.',
      ],
      answer: [0],
      explanation:
        'When asset numbers are defined in an import template, the system doesn\'t automatically increment the number sequence, so an admin might have to update it. If numbers are left blank, the system assigns and increments them. Groups and books are unaffected.',
      source: U.createFA,
    },
    {
      id: 'a10-040',
      kind: 'sequence',
      objectiveId: '5.1.6',
      tier: 1,
      prompt: 'Put the steps to manually create a fixed asset in the correct order.',
      steps: [
        'Go to Fixed assets > Fixed assets > Fixed assets and select New.',
        'Select the Fixed asset group; the Number defaults if autonumbering is on.',
        'Enter the Name and any other information the business needs.',
        'On the Action Pane, select Books.',
        'Enter the Acquisition date and Acquisition price on the book.',
        'Close the page.',
      ],
      explanation:
        'The group comes first because it drives numbering and the default books. Acquisition date and price are entered per book, so Books must be opened after the asset header exists.',
      source: U.createFA,
    },
    {
      id: 'a10-041',
      kind: 'match',
      objectiveId: '5.1.6',
      tier: 1,
      prompt: 'Match each Fixed assets page feature to its use.',
      pairs: [
        { left: 'Quantity, Unit of measure and Unit cost', right: 'Treat 50 cheap chairs bought together as one asset' },
        { left: 'Structure FastTab', right: 'Shows whether the asset is a main asset or a component' },
        { left: 'Valuations', right: 'Shows the value of the asset in each book' },
        { left: 'Change fixed asset group', right: 'Moves the asset to another group, optionally with a new number' },
        { left: 'Books', right: 'Holds the financial information such as acquisition price' },
      ],
      explanation:
        'The asset record holds physical details, Books and Valuations hold financial values, and Change fixed asset group corrects group assignment. Quantity fields suit groups of low-value items managed as one asset.',
      source: U.trFAPage,
    },
    {
      id: 'a10-042',
      kind: 'form',
      objectiveId: '5.1.6',
      tier: 2,
      prompt:
        'Halcyon bought 50 boardroom chairs together. Each is too cheap to track, but the set should be one asset showing 50 units. Which field records the 50?',
      form: {
        navPath: 'Fixed assets > Fixed assets > Fixed assets',
        title: 'Fixed assets',
        actions: ['New', 'Delete', 'Books', 'Valuations', 'Change fixed asset group'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'identification_asset_group', label: 'Fixed asset group', type: 'text', value: 'FURN', group: 'Identification' },
              { id: 'identification_asset_id', label: 'Fixed asset number', type: 'text', value: 'FURN-0021', group: 'Identification' },
              { id: 'description_name', label: 'Name', type: 'text', value: 'Boardroom chairs', group: 'Description' },
              { id: 'quantity_quantity', label: 'Quantity', type: 'number', group: 'Quantity' },
              { id: 'quantity_unit_of_measure', label: 'Unit of measure', type: 'text', group: 'Quantity' },
              { id: 'quantity_unit_cost', label: 'Unit cost', type: 'number', group: 'Quantity' },
            ],
          },
          {
            name: 'Insurance',
            fields: [
              { id: 'policy_insured_value', label: 'Insured value', type: 'number', group: 'Policy' },
              { id: 'policy_asset_replace_cost', label: 'Replacement cost', type: 'number', group: 'Policy' },
            ],
          },
          {
            name: 'Structure',
            fields: [
              { id: 'mainasset_main_asset_id', label: 'Main fixed asset', type: 'text', group: 'Main fixed asset' },
            ],
          },
        ],
      },
      answer: ['quantity_quantity'],
      explanation:
        'Quantity, Unit of measure and Unit cost track a set of similar items as one asset. The Structure FastTab is for main asset and component relationships, and insurance values don\'t record a count.',
      source: U.trFAPage,
    },
    {
      id: 'a10-043',
      kind: 'form',
      objectiveId: '5.1.6',
      tier: 3,
      prompt:
        'Depreciation has already been posted for forklift FLT-0004. Which two fields on its CORP book are now locked? Select both.',
      form: {
        navPath: 'Fixed assets > Fixed assets > Fixed assets > Books',
        title: 'Books',
        actions: ['New', 'Delete', 'Transactions', 'Functions'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'book_id', label: 'Book', type: 'text', value: 'CORP', group: 'Book' },
              { id: 'status_box', label: 'Status', type: 'lookup', value: 'Open', group: 'Balance' },
              { id: 'acquisition_acquisition_date', label: 'Acquisition date', type: 'date', value: '2026-07-01', group: 'Acquisition' },
              { id: 'acquisition_acquisition_price', label: 'Acquisition price', type: 'number', value: '10000.00', group: 'Acquisition' },
            ],
          },
          {
            name: 'Depreciation',
            fields: [
              { id: 'depreciation_profile_id', label: 'Depreciation profile', type: 'text', value: 'SL-Q', group: 'Depreciation profile' },
              { id: 'depreciation', label: 'Calculate depreciation', type: 'toggle', value: 'Yes' },
              { id: 'used_from_date', label: 'Placed in service', type: 'date', value: '2026-12-31' },
              { id: 'depreciation_start_date', label: 'Depreciation run date', type: 'date', value: '2026-12-31' },
              { id: 'service_life', label: 'Service life', type: 'number', value: '1' },
            ],
          },
        ],
      },
      answer: ['used_from_date', 'depreciation_start_date'],
      multi: true,
      explanation:
        'After depreciation posts, Placed in service and Depreciation run date are locked on the book page (they can still be updated through the data entity). Acquisition fields and service life aren\'t the fields Learn names as locked.',
      source: U.createFA,
    },

    // ================================================= 5.1.7 Group and book mapping
    {
      id: 'a10-044',
      kind: 'mcq',
      objectiveId: '5.1.7',
      tier: 1,
      prompt: 'Where do you define the service life and depreciation convention that new assets in the VEH group get for the CORP book?',
      options: [
        'On the CORP book line for the VEH fixed asset group (group Books, or Books > Fixed asset groups).',
        'On the depreciation profile used by CORP.',
        'On the CORP line of the fixed asset posting profile.',
        'On Fixed assets parameters.',
      ],
      answer: [0],
      explanation:
        'Service life and depreciation convention are attributes of the group and book combination, so they can differ by group. The depreciation profile sets method, year and frequency, and posting profiles set ledger accounts.',
      source: U.setup,
    },
    {
      id: 'a10-045',
      kind: 'mcq',
      objectiveId: '5.1.7',
      tier: 2,
      prompt:
        'A leased crane is set up with service life 10 years on its group book. The lease term in the asset book is 6 years and Transfer of ownership = No. What service life applies?',
      options: [
        '6 years, the lesser of the lease term and the useful life.',
        '10 years, because the group setting always wins.',
        '16 years, the sum of both.',
        '6 years only if Transfer of ownership is Yes.',
      ],
      answer: [0],
      explanation:
        'For leased assets the service life is overridden by the lesser of the lease term and useful life. Only when Transfer of ownership is Yes does the service life stay at the asset\'s useful life.',
      source: U.books,
    },
    {
      id: 'a10-046',
      kind: 'mcq',
      objectiveId: '5.1.7',
      tier: 3,
      prompt:
        'Halcyon US placed more than 40% of its assets in service in Q4, so the US tax book must switch those assets to the Mid quarter convention. What should you know before using the fixed asset mass update? (Choose two.)',
      options: [
        'Mass update can change the depreciation convention for assets that share a book.',
        'Existing depreciation, depreciation adjustment, bonus and extraordinary depreciation transactions for those assets are deleted, so depreciation must be run again.',
        'Disposed assets are updated automatically without touching their disposal transactions.',
        'The posting profile must be changed to Groupings = Table first.',
        'Mass update is allowed for books that post to the general ledger.',
      ],
      answer: [0, 1],
      explanation:
        'Mass update changes conventions for assets in the same book and deletes their existing depreciation-related transactions. Disposed assets need their disposal transactions deleted first, and mass update is allowed only for books that don\'t post to the general ledger.',
      source: U.trDerived,
    },
    {
      id: 'a10-047',
      kind: 'mcq',
      objectiveId: '5.1.7',
      tier: 1,
      prompt: 'Which of these is NOT a depreciation convention you can select on a group book?',
      options: ['Mid year (30 June)', 'Half year (next year)', 'Mid quarter', 'Mid month (15th of month)'],
      answer: [0],
      explanation:
        'The supported conventions are Half year, Full month, Mid quarter, Mid month (1st of month), Mid month (15th of month), Half year (start of year) and Half year (next year). There is no Mid year (30 June) convention.',
      source: U.methods,
    },
    {
      id: 'a10-048',
      kind: 'sequence',
      objectiveId: '5.1.7',
      tier: 2,
      prompt: 'Put the setup chain in order so that a new asset automatically gets a working book that posts to the ledger.',
      steps: [
        'Create the depreciation profile (method, year, frequency).',
        'Create the book and assign the depreciation profile.',
        'Attach the book to the fixed asset group with service life and convention.',
        'Define the book\'s accounts on the fixed asset posting profile.',
        'Create the asset in the group; the group\'s books are copied to it.',
        'Post the acquisition on the asset book.',
      ],
      explanation:
        'Profiles feed books, books are mapped to groups, and books that post to the ledger need a posting profile. Assets inherit books from their group at creation, so the mapping must exist first; acquisition is the first transaction.',
      source: U.trRelationships,
    },
    {
      id: 'a10-049',
      kind: 'bucket',
      objectiveId: '5.1.7',
      tier: 2,
      prompt: 'Sort each setting by where it is defined: on the book itself, or on the group and book mapping.',
      buckets: ['Book', 'Group and book mapping'],
      cards: [
        { text: 'Depreciation profile', bucket: 'Book' },
        { text: 'Post to general ledger', bucket: 'Book' },
        { text: 'Posting layer', bucket: 'Book' },
        { text: 'Calendar', bucket: 'Book' },
        { text: 'Service life', bucket: 'Group and book mapping' },
        { text: 'Depreciation convention', bucket: 'Group and book mapping' },
        { text: 'Special depreciation allowance', bucket: 'Group and book mapping' },
      ],
      explanation:
        'The book carries the depreciation profile, ledger posting and calendar for every group. Service life, convention and special depreciation allowances are set for a specific group and book combination, so they can vary by group.',
      source: U.setup,
    },
    {
      id: 'a10-050',
      kind: 'form',
      objectiveId: '5.1.7',
      tier: 2,
      prompt: 'Dev enters Service life = 8 for the CORP book on the FORK group. Which field does the system then calculate for him?',
      form: {
        navPath: 'Fixed assets > Setup > Fixed asset groups > Books',
        title: 'Asset group books',
        actions: ['New', 'Delete', 'Special depreciation allowance'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'asset_group_book_setup_book_id', label: 'Book', type: 'text', value: 'CORP' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'depreciation_depreciation', label: 'Calculate depreciation', type: 'toggle', value: 'Yes', group: 'Depreciation' },
              { id: 'depreciation_service_life', label: 'Service life', type: 'number', value: '8', group: 'Depreciation' },
              { id: 'depreciation_life_time', label: 'Depreciation periods', type: 'number', group: 'Depreciation' },
              { id: 'depreciation_depreciation_convention', label: 'Depreciation convention', type: 'lookup', group: 'Depreciation' },
            ],
          },
        ],
      },
      answer: ['depreciation_life_time'],
      explanation:
        'Depreciation periods is calculated after Service life is entered. Depreciation convention is selected by the user, and Calculate depreciation is a switch, not a calculated value.',
      source: U.groups,
    },

    // ================================================= 5.2.1 Disposal sale via free text invoice
    {
      id: 'a10-051',
      kind: 'mcq',
      objectiveId: '5.2.1',
      tier: 1,
      prompt: 'Halcyon sells a used press to a customer. Why does it use a free text invoice rather than a sales order?',
      options: [
        'Fixed assets aren\'t part of Inventory management, so a sales order can\'t sell them; the free text invoice line carries the asset and book.',
        'Sales orders can only be used for services.',
        'A free text invoice avoids creating a customer balance.',
        'Free text invoices post the disposal without using the fixed asset posting profile.',
      ],
      answer: [0],
      explanation:
        'Because fixed assets aren\'t inventory items, you sell them on a free text invoice, selecting the asset on Line details. The invoice still creates an AR balance and uses the Disposal - sale posting profile.',
      source: U.integration,
    },
    {
      id: 'a10-052',
      kind: 'mcq',
      objectiveId: '5.2.1',
      tier: 3,
      prompt:
        'Van VEH-0012 cost GBP 24,000 and has accumulated depreciation of GBP 9,600 at the sale date (including catch-up). It is sold on a free text invoice for GBP 15,000. Which outcomes are correct? (Choose two.)',
      options: [
        'A gain of GBP 600 is recognised on disposal.',
        'The asset status changes to Sold.',
        'A loss of GBP 9,000 is recognised.',
        'The asset status changes to Scrapped.',
        'Net book value stays at GBP 14,400 until a disposal journal is posted.',
      ],
      answer: [0, 1],
      explanation:
        'NBV is 24,000 - 9,600 = 14,400, and 15,000 - 14,400 = 600 gain. Posting the free text invoice sets NBV to zero and status to Sold. Scrapped is the status for Disposal - scrap, and no separate disposal journal is needed.',
      source: U.trSell,
    },
    {
      id: 'a10-053',
      kind: 'mcq',
      objectiveId: '5.2.1',
      tier: 2,
      prompt: 'What fixed asset transaction type is used when an asset is sold on a free text invoice?',
      options: ['Disposal - sale', 'Disposal - scrap', 'Transfer from reserve', 'Acquisition adjustment'],
      answer: [0],
      explanation:
        'For free text invoices the transaction type is always Disposal - sale. Scrap is used in the Fixed assets journal for internal disposals, and reserves and acquisition adjustments are different transactions.',
      source: U.transOptions,
    },
    {
      id: 'a10-054',
      kind: 'sequence',
      objectiveId: '5.2.1',
      tier: 2,
      prompt: 'Put the steps to sell asset VEH-0012 with a free text invoice in the correct order.',
      steps: [
        'Go to Accounts receivable > Invoices > All free text invoices and select New.',
        'Enter the Customer account, Invoice account, Date and Currency.',
        'Add an invoice line with a description and the sale amount.',
        'On Line details > General, select fixed asset VEH-0012; the book and main account default.',
        'Review the Financial dimensions line tab and override the customer defaults if needed.',
        'Select Post.',
      ],
      explanation:
        'The header identifies the buyer, then the invoice line carries the amount and the asset. Selecting the asset fills the book and the Disposal - sale main account; dimensions default from the customer and should be checked before posting.',
      source: U.trSell,
    },
    {
      id: 'a10-055',
      kind: 'sequence',
      objectiveId: '5.2.1',
      tier: 1,
      prompt: 'Put these events in the life of van VEH-0012 in order.',
      steps: [
        'Acquisition is posted to the CORP book.',
        'Monthly depreciation proposals are posted.',
        'A free text invoice with the asset on the line is posted.',
        'Catch-up depreciation for the final period is posted with the sale.',
        'The asset status changes to Sold.',
        'The Fixed asset disposals report shows the sale per book.',
      ],
      explanation:
        'Depreciation runs over the asset\'s life after acquisition. Posting the free text invoice posts final-period depreciation and the disposal in the same process, changes status to Sold, and the disposals report then shows each book\'s values.',
      source: U.trSell,
    },
    {
      id: 'a10-056',
      kind: 'match',
      objectiveId: '5.2.1',
      tier: 2,
      prompt: 'Match each part of the free text invoice sale voucher to where its account comes from.',
      pairs: [
        { left: 'Sale proceeds credit on the invoice line', right: 'Disposal - sale on the Ledger accounts tab' },
        { left: 'Reversal of the original acquisition value', right: 'Acquisition value line on the Disposal FastTab' },
        { left: 'Reversal of accumulated depreciation', right: 'Depreciation lines on the Disposal FastTab' },
        { left: 'Final-period catch-up depreciation', right: 'Depreciation on the Ledger accounts tab' },
        { left: 'Default financial dimensions on the line', right: 'The customer, unless overridden with the asset\'s' },
      ],
      explanation:
        'The invoice line\'s main account comes from Disposal - sale, catch-up uses Depreciation accounts, and the Disposal FastTab reverses acquisition and depreciation into gain/loss. Line dimensions default from the customer.',
      source: U.trSell,
    },
    {
      id: 'a10-057',
      kind: 'form',
      objectiveId: '5.2.1',
      tier: 2,
      prompt: 'On the free text invoice, where do you select the asset being sold?',
      form: {
        navPath: 'Accounts receivable > Invoices > All free text invoices',
        title: 'Free text invoice',
        actions: ['New', 'Delete', 'Invoice journal', 'Post'],
        tabs: [
          {
            name: 'Free text invoice header',
            fields: [
              { id: 'cvheader_order_account', label: 'Customer account', type: 'text', value: 'C-0450', group: 'Customer' },
              { id: 'cvheader_invoice_account', label: 'Invoice account', type: 'text', value: 'C-0450', group: 'Customer' },
              { id: 'cvheader_invoice_date', label: 'Date', type: 'date', value: '2026-06-30', group: 'Invoice' },
              { id: 'cvheader_currency_code', label: 'Currency', type: 'text', value: 'GBP', group: 'Invoice' },
            ],
          },
          {
            name: 'Invoice lines',
            fields: [
              { id: 'cust_invoice_line_description', label: 'Description', type: 'text', value: 'Sale of van VEH-0012' },
              { id: 'cust_invoice_line_ledger_account', label: 'Main account', type: 'lookup' },
              { id: 'cust_invoice_line_amount_cur', label: 'Amount', type: 'number', value: '15000.00' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'fixed_assets_asset_id', label: 'Fixed asset number', type: 'text' },
              { id: 'fixed_assets_asset_book_id', label: 'Book', type: 'text' },
            ],
          },
        ],
      },
      answer: ['fixed_assets_asset_id'],
      explanation:
        'The fixed asset is selected on the General tab of the Line details FastTab; this fills the book and the main account from the Disposal - sale posting profile. Typing the main account manually would not link the sale to the asset.',
      source: U.trSell,
    },

    // ================================================= 5.2.2 Acquisitions
    {
      id: 'a10-058',
      kind: 'mcq',
      objectiveId: '5.2.2',
      tier: 2,
      prompt:
        'A purchase order line for 5 laptops has New fixed asset? selected and group IT. How many fixed assets are created when it is received and invoiced?',
      options: ['One', 'Five', 'None until an acquisition proposal is run', 'One per product receipt'],
      answer: [0],
      explanation:
        'One purchasing line creates one fixed asset regardless of quantity. To get five assets, create five lines. Acquisition proposals relate to posting acquisitions, not to how many assets are created.',
      source: U.trProcurement,
    },
    {
      id: 'a10-059',
      kind: 'mcq',
      objectiveId: '5.2.2',
      tier: 2,
      prompt: 'On a purchase order line, the Fixed assets tab shows no fixed asset fields for a spare-parts item. What is the most likely reason?',
      options: [
        'The item is in an inventory model group that uses a standard cost inventory model.',
        'Allow multiple acquisitions is turned off.',
        'The vendor has no fixed asset posting profile.',
        'The Capitalization threshold is higher than the line amount.',
      ],
      answer: [0],
      explanation:
        'No fixed asset fields are available for a line whose item uses a standard cost inventory model. The other settings affect acquisitions or depreciation after the asset is on the line, not whether the fields appear.',
      source: U.transOptions,
    },
    {
      id: 'a10-060',
      kind: 'mcq',
      objectiveId: '5.2.2',
      tier: 3,
      prompt:
        'Halcyon is fitting out the Leeds site as a project. Costs should sit in WIP and then become fixed asset BLD-0003 when the work is finished. What is required? (Choose two.)',
      options: [
        'Use a project of type Investment project.',
        'On the estimate, set Eliminate to = Fixed asset with the asset number, then select Eliminate once it is 100% complete.',
        'Create a write-up adjustment, which the project creates automatically on completion.',
        'Use a Time and material project so the costs can be invoiced to the asset.',
        'Sell the WIP to the asset with a free text invoice.',
      ],
      answer: [0, 1],
      explanation:
        'A project linked to an asset this way must be an Investment project; the estimate is eliminated to the fixed asset, clearing WIP. Write-ups are never created automatically for projects, and time and material projects or free text invoices are not used to capitalise WIP.',
      source: U.trProject,
    },
    {
      id: 'a10-061',
      kind: 'sequence',
      objectiveId: '5.2.2',
      tier: 2,
      prompt: 'Put the steps to acquire assets with an acquisition proposal in the correct order.',
      steps: [
        'Go to Fixed assets > Journal entries > Fixed assets journal and select New.',
        'Select the journal Name and open Lines.',
        'Select Proposals > Acquisition proposal.',
        'Select Filter and enter criteria such as the fixed asset number.',
        'Select OK and verify the lines created.',
        'Select Post.',
      ],
      explanation:
        'Proposals are run from the journal lines. Only assets whose book has an acquisition date and acquisition price are included, so verify the lines before posting.',
      source: U.trProposals,
    },
    {
      id: 'a10-062',
      kind: 'sequence',
      objectiveId: '5.2.2',
      tier: 3,
      prompt: 'Put the steps to capitalise the Leeds fit-out project to a fixed asset in the correct order.',
      steps: [
        'Create an Investment project and set the project stage to In process.',
        'Post vendor invoices for the fit-out costs to the project.',
        'Create fixed asset BLD-0003 without acquiring it.',
        'Create a project estimate with Cost to complete method = Set cost to complete to zero.',
        'Set Eliminate to = Fixed asset with BLD-0003, calculate and post the estimate.',
        'At 100% complete, select Eliminate to move the value from WIP to the asset.',
      ],
      explanation:
        'Costs must be on a released project before the estimate can carry them in WIP. The asset must exist to be selected in Eliminate to, and the Eliminate button only becomes available when the estimate is posted and 100% complete.',
      source: U.trProject,
    },
    {
      id: 'a10-063',
      kind: 'match',
      objectiveId: '5.2.2',
      tier: 1,
      prompt: 'Match each acquisition route to how it works.',
      pairs: [
        { left: 'Purchase order', right: 'Fixed assets tab on Line details; acquired at vendor invoice' },
        { left: 'Invoice journal (AP)', right: 'Offset account type = Fixed assets, then Transaction type and Book' },
        { left: 'Inventory to fixed assets journal', right: 'Moves own stock to an asset; offset is the inventory issue account' },
        { left: 'General journal', right: 'Can post any fixed asset transaction type' },
        { left: 'Project estimate', right: 'Eliminate to = Fixed asset clears WIP to the asset' },
      ],
      explanation:
        'Halcyon can acquire assets from purchasing, AP journals, inventory, general journals and projects. The inventory route credits the inventory issue account because the asset comes from the company\'s own stock.',
      source: U.trIntegrate,
    },
    {
      id: 'a10-064',
      kind: 'bucket',
      objectiveId: '5.2.2',
      tier: 2,
      prompt: 'Sort each scenario by the transaction type it posts.',
      buckets: ['Acquisition', 'Acquisition adjustment'],
      cards: [
        { text: 'First capitalisation of a new CNC machine from a vendor invoice', bucket: 'Acquisition' },
        { text: 'A conveyor built from stock through the Inventory to fixed assets journal', bucket: 'Acquisition' },
        { text: 'The new asset that receives value from a split', bucket: 'Acquisition' },
        { text: 'The original asset reduced by a split', bucket: 'Acquisition adjustment' },
        { text: 'Inventory closing recalculation captures a cost variance on an asset acquired from inventory (10.0.44+)', bucket: 'Acquisition adjustment' },
        { text: 'A truck body added to an existing truck when multiple acquisitions are not allowed', bucket: 'Acquisition adjustment' },
      ],
      explanation:
        'Acquisition records the initial cost, whether purchased or self-built. Acquisition adjustment changes an existing acquisition value: when multiple acquisitions are prohibited, for split decreases, and for cost variances from inventory recalculation.',
      source: U.trAcq,
    },
    {
      id: 'a10-065',
      kind: 'form',
      objectiveId: '5.2.2',
      tier: 2,
      prompt:
        'The press on this purchase order line is not yet set up as an asset. Which two fields must you set so the system creates it in the MACH group? Select both.',
      form: {
        navPath: 'Procurement and sourcing > Purchase orders > All purchase orders',
        title: 'Purchase order',
        actions: ['New', 'Delete', 'Confirm'],
        tabs: [
          {
            name: 'Purchase order lines',
            fields: [
              { id: 'line_strip_new', label: 'Add line', type: 'button' },
              { id: 'line_strip_delete', label: 'Remove', type: 'button' },
              { id: 'purch_line_item_id', label: 'Item number', type: 'text', value: 'PRESS-200' },
              { id: 'purch_line_purch_qty_grid', label: 'Quantity', type: 'number', value: '1' },
              { id: 'purch_line_purch_price_grid', label: 'Unit price', type: 'number', value: '85000.00' },
            ],
          },
          {
            name: 'Project',
            fields: [
              { id: 'proj_sub_con_line_trans_class', label: 'Transaction type', type: 'lookup', group: 'Subcontract Line' },
            ],
          },
          {
            name: 'Fixed assets',
            fields: [
              { id: 'fixed_assets_create_fixed_asset', label: 'New fixed asset?', type: 'toggle', value: 'No' },
              { id: 'fixed_assets_asset_group', label: 'Fixed asset group', type: 'text' },
              { id: 'fixed_assets_asset_id', label: 'Fixed asset number', type: 'text' },
              { id: 'fixed_assets_asset_book_id', label: 'Book', type: 'text' },
            ],
          },
        ],
      },
      answer: ['fixed_assets_create_fixed_asset', 'fixed_assets_asset_group'],
      multi: true,
      explanation:
        'For a new asset you select New fixed asset? and the fixed asset group. Fixed asset number, Book and Transaction type are the fields you set for an EXISTING asset; missing any of those blocks posting.',
      source: U.transOptions,
    },

    // ================================================= 5.2.3 Budgets
    {
      id: 'a10-066',
      kind: 'mcq',
      objectiveId: '5.2.3',
      tier: 1,
      prompt: 'Where does Microsoft recommend entering fixed asset budgets, so that proposals can be used?',
      options: [
        'Fixed assets > Budget > Fixed asset budget journal',
        'Directly on each fixed asset record',
        'General ledger > Journal entries > General journals',
        'Fixed assets > Journal entries > Fixed assets journal with posting layer None',
      ],
      answer: [0],
      explanation:
        'Budgets can be entered on the asset, but there you can only enter transactions manually, so the Fixed asset budget journal is preferred. It offers the same proposals as the Fixed assets journal. General and Fixed assets journals post actual transactions.',
      source: U.trBudget,
    },
    {
      id: 'a10-067',
      kind: 'mcq',
      objectiveId: '5.2.3',
      tier: 2,
      prompt:
        'Priya wants next year\'s planned asset depreciation to appear in the ledger budget used by Budgeting, not only in the fixed asset budget. Which posting option should Dev choose?',
      options: [
        'Transfer to fixed asset and ledger budget',
        'Transfer to fixed asset budget',
        'Post to general ledger',
        'Update budget balances',
      ],
      answer: [0],
      explanation:
        'When posting the budget journal you decide whether to update only the fixed asset budget or also the ledger budget accounts. Transfer to fixed asset budget leaves the ledger budget untouched; Update budget balances belongs to budget register entries.',
      source: U.trBudget,
    },
    {
      id: 'a10-068',
      kind: 'mcq',
      objectiveId: '5.2.3',
      tier: 3,
      prompt:
        'Dev re-runs the FY27 fixed asset budget after the capex plan changed and wants to replace, not add to, the earlier figures. Which statements are true? (Choose two.)',
      options: [
        'Select Delete existing entries in the posting dialog to remove existing fixed asset budget register entries.',
        'He can use a depreciation proposal in the budget journal to calculate planned depreciation.',
        'Posting the budget journal creates actual depreciation transactions in the ledger.',
        'A budget plan must exist before the fixed asset budget journal can be posted.',
        'Fixed asset budget journal lines can only be typed manually.',
      ],
      answer: [0, 1],
      explanation:
        'The transfer dialog has a Delete existing entries option, and the budget journal supports the same proposals as the Fixed assets journal. Posting updates budget amounts only, no budget plan is required, and lines can be generated by proposals.',
      source: U.trBudget,
    },
    {
      id: 'a10-069',
      kind: 'mcq',
      objectiveId: '5.2.3',
      tier: 2,
      prompt:
        'Halcyon uses budget planning. Which periodic process brings projected fixed asset transactions into a budget plan, and what is one of its limitations?',
      options: [
        'Generate budget plan from fixed assets; it has no option to aggregate by period or day and no historical option.',
        'Generate budget plan from general ledger; it requires Aggregate total by = Fiscal year.',
        'Generate budget register entry; it can only include one asset at a time.',
        'Generate budget plan from fixed assets; it always sets the plan to historical.',
      ],
      answer: [0],
      explanation:
        'The Generate budget plan from fixed assets process includes projected fixed asset transactions, but it can\'t aggregate by period or day and can\'t mark the plan as historical. The general ledger process is a different source.',
      source: U.budgetPlanInt,
    },
    {
      id: 'a10-070',
      kind: 'sequence',
      objectiveId: '5.2.3',
      tier: 2,
      prompt: 'Put the steps to budget a planned asset purchase and send it to the ledger budget in the correct order.',
      steps: [
        'Go to Fixed assets > Budget > Fixed asset budget journal and select New.',
        'Select the journal Name and then Lines.',
        'Select the Budget model and Transaction type; related fields fill from the posting profile.',
        'Enter the Date, the fixed asset in Account, and the Debit or Credit amount.',
        'Select Post > Transfer to fixed asset and ledger budget.',
        'Optionally select Delete existing entries, then select OK.',
      ],
      explanation:
        'The journal header comes first, then lines that need a budget model and transaction type. The transfer option is chosen at posting, and the Delete existing entries choice appears in that dialog.',
      source: U.trBudget,
    },
    {
      id: 'a10-071',
      kind: 'match',
      objectiveId: '5.2.3',
      tier: 1,
      prompt: 'Match each fixed asset budgeting term to its meaning.',
      pairs: [
        { left: 'Budget model', right: 'Identifies which budget the journal lines belong to' },
        { left: 'Transfer to fixed asset budget', right: 'Updates only the fixed asset budget' },
        { left: 'Transfer to fixed asset and ledger budget', right: 'Also updates the ledger budget accounts' },
        { left: 'Delete existing entries', right: 'Clears earlier fixed asset budget register entries' },
        { left: 'Generate budget plan from fixed assets', right: 'Brings projected asset transactions into budget planning' },
      ],
      explanation:
        'The two transfer options are the key choice when posting a fixed asset budget journal. Budget planning has its own generation process for fixed assets.',
      source: U.trBudget,
    },
    {
      id: 'a10-072',
      kind: 'form',
      objectiveId: '5.2.3',
      tier: 2,
      prompt: 'Dev wants this budget line to belong to the FY27-CAPEX budget. Which field should he set?',
      form: {
        navPath: 'Fixed assets > Budget > Fixed asset budget journal > Lines',
        title: 'Fixed asset budget',
        actions: ['New', 'Delete', 'Post', 'Validate', 'Proposals'],
        tabs: [
          {
            name: 'Overview',
            fields: [
              { id: 'account_dimension', label: 'Account', type: 'button', value: 'MACH-0009' },
              { id: 'offset_account_dimension', label: 'Offset account', type: 'button' },
              { id: 'ledger_journal_trans_asset_budget_model', label: 'Budget model', type: 'text' },
              { id: 'ledger_journal_trans_asset_trans_type', label: 'Transaction type', type: 'lookup', value: 'Acquisition' },
              { id: 'ledger_journal_trans_trans_date', label: 'Date', type: 'date', value: '2027-03-31' },
              { id: 'ledger_journal_trans_asset_book_id', label: 'Book', type: 'text', value: 'CORP' },
              { id: 'ledger_journal_trans_amount_cur_debit', label: 'Debit', type: 'number', value: '120000.00' },
              { id: 'ledger_journal_trans_amount_cur_credit', label: 'Credit', type: 'number' },
            ],
          },
        ],
      },
      answer: ['ledger_journal_trans_asset_budget_model'],
      explanation:
        'The Budget model identifies which budget the entry belongs to. Transaction type drives defaults from the posting profile, and Account is the fixed asset itself.',
      source: U.trBudget,
    },

    // ================================================= 5.2.4 Depreciation
    {
      id: 'a10-073',
      kind: 'mcq',
      objectiveId: '5.2.4',
      tier: 2,
      prompt:
        'Forklift FLT-0004 (GBP 10,000, straight line, Quarterly, service life 4 quarters) has a Depreciation run date of 1 July and is placed in service on 31 December. What does the first depreciation calculation on 31 December produce?',
      options: ['GBP 5,000 (two quarters caught up)', 'GBP 2,500 (one quarter)', 'GBP 10,000', 'Nothing until the next quarter'],
      answer: [0],
      explanation:
        'Depreciation can\'t be calculated before Placed in service, but because it was set to start on 1 July, the first run after that date includes the earlier periods: 2 quarters x 2,500 = 5,000.',
      source: U.trDepr,
    },
    {
      id: 'a10-074',
      kind: 'mcq',
      objectiveId: '5.2.4',
      tier: 3,
      prompt:
        'Two accountants each create and try to post a depreciation proposal for January for the same assets. What happens?',
      options: [
        'The first journal posts; the second stops because depreciation for that asset and period was already posted.',
        'Both post, and Dev must reverse the duplicate manually.',
        'Both journals are merged automatically into one voucher.',
        'Neither posts until the Lock asset books parameter is cleared.',
      ],
      answer: [0],
      explanation:
        'Double depreciation prevention validates the last depreciation date during posting and stops the second posting with a message naming the asset and book. Journals are not merged, and the lock parameter adds protection rather than blocking all posting.',
      source: U.trTransaction,
    },
    {
      id: 'a10-075',
      kind: 'sequence',
      objectiveId: '5.2.4',
      tier: 2,
      prompt: 'Put the steps to run March month-end depreciation with the Create depreciation proposal page in the correct order.',
      steps: [
        'Go to Fixed assets > Journal entries > Create depreciation proposal.',
        'Select the Name of journal.',
        'Enter 31 March in the To date field.',
        'Optionally select Summarize depreciation and use Filter to limit assets or groups.',
        'Select Create journal.',
        'Open the Fixed assets journal, review the Lines and select Post.',
      ],
      explanation:
        'The proposal page needs a journal name and a To date before it can create lines. Summarizing and filtering are options set before Create journal; the resulting Fixed assets journal is reviewed and posted afterwards.',
      source: U.deprProposal,
    },
    {
      id: 'a10-076',
      kind: 'sequence',
      objectiveId: '5.2.4',
      tier: 3,
      prompt: 'Halcyon wants one depreciation run for the UK, US and German companies. Put the steps in order.',
      steps: [
        'In each legal entity, open Fixed assets parameters and expand Fixed asset proposals.',
        'Add the Posting layer and Journal name in each legal entity.',
        'Go to Fixed assets > Journal entries > Create depreciation proposal and select the Posting layer.',
        'Enter the To date and select the legal entities to include.',
        'Set Post journals to Yes.',
        'Select Create journal; it runs in batch by default.',
      ],
      explanation:
        'Only legal entities with a journal set up under Fixed asset proposals appear in the list, so the parameters come first. Then the run is defined, with Post journals optional and batch processing on by default.',
      source: U.crossCo,
    },
    {
      id: 'a10-077',
      kind: 'match',
      objectiveId: '5.2.4',
      tier: 1,
      prompt: 'Match each depreciation transaction type to its use.',
      pairs: [
        { left: 'Depreciation', right: 'Periodic reduction in the asset\'s value' },
        { left: 'Depreciation adjustment', right: 'Corrects or adjusts depreciation already posted' },
        { left: 'Extraordinary depreciation', right: 'Concurrent, separately reported depreciation, usually one-off' },
        { left: 'Special depreciation allowance', right: 'Extra first-year depreciation taken before other depreciation' },
      ],
      explanation:
        'Extraordinary depreciation runs independently of basic depreciation and has its own proposal. Special depreciation allowance can be a percentage or amount and posts as its own transaction.',
      source: U.trDepr,
    },
    {
      id: 'a10-078',
      kind: 'bucket',
      objectiveId: '5.2.4',
      tier: 2,
      prompt: 'Sort each asset book by whether the next depreciation proposal includes it or skips it.',
      buckets: ['Included in proposal', 'Skipped by proposal'],
      cards: [
        { text: 'Open CORP book with Calculate depreciation = Yes', bucket: 'Included in proposal' },
        { text: 'Machine bought on a PO above the capitalization threshold', bucket: 'Included in proposal' },
        { text: 'Book with Calculate depreciation = No', bucket: 'Skipped by proposal' },
        { text: 'GBP 600 monitor created from a PO below the capitalization threshold', bucket: 'Skipped by proposal' },
        { text: 'Book for an asset already disposed of as scrap', bucket: 'Skipped by proposal' },
      ],
      explanation:
        'Proposals skip books with Calculate depreciation = No, which is also what the capitalization threshold sets for low-value assets. Disposed assets are closed for future transactions.',
      source: U.setup,
    },
    {
      id: 'a10-079',
      kind: 'form',
      objectiveId: '5.2.4',
      tier: 2,
      prompt:
        'Depreciation hasn\'t been run since January. Dev wants ONE line per asset for February and March instead of one line per month. Which option does he select?',
      form: {
        navPath: 'Fixed assets > Journal entries > Create depreciation proposal',
        title: 'Depreciation proposal',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'posting_layer_string', label: 'Posting layer', type: 'text', value: 'Current', group: 'Journal' },
              { id: 'journal_name', label: 'Name of journal', type: 'text', value: 'FADep', group: 'Journal' },
              { id: 'to_date_control', label: 'To date', type: 'date', value: '2026-03-31' },
              { id: 'summarized_depreciation_control', label: 'Summarize depreciation', type: 'toggle', value: 'No' },
              { id: 'post_journal_control', label: 'Post journals', type: 'toggle', value: 'No' },
            ],
          },
          {
            name: '',
            fields: [
              { id: 'okbutton', label: 'Create journal', type: 'button' },
            ],
          },
        ],
      },
      answer: ['summarized_depreciation_control'],
      explanation:
        'Summarize depreciation combines monthly depreciations into one journal line dated on the To date. Post journals controls automatic posting, and batch processing only moves the run to the background.',
      source: U.deprProposal,
    },

    // ================================================= 5.2.5 Fixed asset journal: disposals and other transactions
    {
      id: 'a10-080',
      kind: 'mcq',
      objectiveId: '5.2.5',
      tier: 2,
      prompt:
        'Dev scraps press MACH-0002 in the Fixed assets journal with transaction type Disposal - scrap. Which statement is correct?',
      options: [
        'He leaves the amount empty; posting adds a catch-up depreciation line and the status becomes Scrapped.',
        'He enters the net book value as a credit so the asset reaches zero.',
        'He must post a free text invoice for zero to close the asset.',
        'The status becomes Sold and the NBV is recorded as a gain.',
      ],
      answer: [0],
      explanation:
        'For scrap you don\'t enter a value. On posting, a line is added to depreciate the asset up to the current date, the NBV is posted as a loss, and the status changes to Scrapped. Sold and free text invoices apply to sales.',
      source: U.trScrap,
    },
    {
      id: 'a10-081',
      kind: 'mcq',
      objectiveId: '5.2.5',
      tier: 3,
      prompt:
        'Halcyon Germany sells a building at a large profit, and local law lets it postpone recognising (and being taxed on) that profit. Which transaction types support this?',
      options: [
        'Provision for reserve and Transfer from reserve',
        'Write-up adjustment and Write-down adjustment',
        'Disposal - scrap and Depreciation adjustment',
        'Extraordinary depreciation and Revaluation',
      ],
      answer: [0],
      explanation:
        'Provision for reserve and Transfer from reserve aren\'t disposals; they are created with an external sale to postpone profit recognition where legislation allows. Write-ups, write-downs and revaluations change asset value, and scrap is an internal disposal.',
      source: U.trDisposeLend,
    },
    {
      id: 'a10-082',
      kind: 'sequence',
      objectiveId: '5.2.5',
      tier: 2,
      prompt: 'Put the steps to scrap press MACH-0002 in the correct order.',
      steps: [
        'Go to Fixed assets > Journal entries > Fixed assets journal and select New.',
        'Select a journal name that posts to the Current posting layer.',
        'Open Lines and select Disposal - scrap in Transaction type.',
        'Enter MACH-0002 in the Account field and add a description.',
        'Leave the amount empty.',
        'Select Post.',
      ],
      explanation:
        'The journal name decides the posting layer, so it is chosen first. The line needs the transaction type and asset; the amount stays empty because the system calculates the disposal values from the posting profile.',
      source: U.trScrap,
    },
    {
      id: 'a10-083',
      kind: 'match',
      objectiveId: '5.2.5',
      tier: 1,
      prompt: 'Match each Fixed assets journal transaction type to its use.',
      pairs: [
        { left: 'Write-up adjustment', right: 'Manual increase in value; prohibited in some countries' },
        { left: 'Write-down adjustment', right: 'Manual decrease in value, for example after a market drop' },
        { left: 'Revaluation', right: 'Value adjustment that can be set up per asset for proposals' },
        { left: 'Disposal - scrap', right: 'Internal disposal that sets NBV to zero' },
        { left: 'Provision for reserve', right: 'Postpones profit on a sale where legislation allows' },
      ],
      explanation:
        'Write-ups and write-downs are always entered as manual lines because they can\'t follow rules, while revaluation can use proposals. Scrap and the reserve types relate to disposals.',
      source: U.trFAPage,
    },
    {
      id: 'a10-084',
      kind: 'bucket',
      objectiveId: '5.2.5',
      tier: 2,
      prompt: 'Sort each transaction by how it is created in the Fixed assets journal.',
      buckets: ['Available as a proposal', 'Entered as a manual line'],
      cards: [
        { text: 'Acquisition', bucket: 'Available as a proposal' },
        { text: 'Depreciation', bucket: 'Available as a proposal' },
        { text: 'Extraordinary depreciation', bucket: 'Available as a proposal' },
        { text: 'Consumption depreciation', bucket: 'Available as a proposal' },
        { text: 'Revenue recognition of reserves', bucket: 'Available as a proposal' },
        { text: 'Write-up adjustment', bucket: 'Entered as a manual line' },
        { text: 'Write-down adjustment', bucket: 'Entered as a manual line' },
      ],
      explanation:
        'The journal offers proposals for acquisition, acquisition adjustment, depreciation, consumption depreciation, revenue recognition of reserves and extraordinary depreciation. Write-up and write-down adjustments are always manual because they follow no rules.',
      source: U.trProposals,
    },
    {
      id: 'a10-085',
      kind: 'form',
      objectiveId: '5.2.5',
      tier: 2,
      prompt: 'On this Fixed assets journal line, which field tells the system that MACH-0002 is being scrapped?',
      form: {
        navPath: 'Fixed assets > Journal entries > Fixed assets journal > Lines',
        title: 'Fixed asset journal',
        actions: ['New', 'Delete', 'Post', 'Validate', 'Proposals'],
        tabs: [
          {
            name: 'List',
            fields: [
              { id: 'financial_dimension', label: 'Financial dimensions', type: 'button' },
              { id: 'account_dimension', label: 'Account', type: 'button', value: 'MACH-0002' },
              { id: 'offset_account_dimension', label: 'Offset account', type: 'button' },
              { id: 'ledger_journal_trans_trans_date', label: 'Date', type: 'date', value: '2026-09-30' },
              { id: 'ledger_journal_trans_asset_trans_type', label: 'Transaction type', type: 'lookup' },
              { id: 'ledger_journal_trans_asset_book_id', label: 'Book', type: 'text', value: 'CORP' },
              { id: 'ledger_journal_trans_txt', label: 'Description', type: 'text', value: 'Failed inspection' },
              { id: 'ledger_journal_trans_amount_cur_debit', label: 'Debit', type: 'number' },
              { id: 'ledger_journal_trans_amount_cur_credit', label: 'Credit', type: 'number' },
            ],
          },
        ],
      },
      answer: ['ledger_journal_trans_asset_trans_type'],
      explanation:
        'Selecting Disposal - scrap in Transaction type drives the scrap posting through the posting profile. Debit and Credit stay empty for scrap, and the offset is determined by the profile.',
      source: U.trScrap,
    },

    // ================================================= 5.2.6 Split, reclassification and transfer
    {
      id: 'a10-086',
      kind: 'mcq',
      objectiveId: '5.2.6',
      tier: 2,
      prompt:
        'Racking asset RACK-0001 has an acquisition value of GBP 80,000 on CORP. Dev splits 25% to new asset RACK-0002. What does the split journal contain?',
      options: [
        'An Acquisition adjustment of -20,000 on RACK-0001 and an Acquisition of 20,000 on RACK-0002.',
        'A Disposal - sale of 20,000 on RACK-0001 and an Acquisition of 20,000 on RACK-0002.',
        'A Transfer of 20,000 between financial dimensions.',
        'An Acquisition adjustment of -60,000 on RACK-0001.',
      ],
      answer: [0],
      explanation:
        'Split creates an acquisition adjustment that decreases the original by the percentage and an acquisition for the same amount on the new asset. 25% of 80,000 is 20,000; no disposal or dimension transfer is involved.',
      source: U.trSplit,
    },
    {
      id: 'a10-087',
      kind: 'mcq',
      objectiveId: '5.2.6',
      tier: 3,
      prompt:
        'Dev transfers asset RACK-0002 to BusinessUnit 003 and leaves CostCenter and Department blank in the Transfer fixed assets dialog. The account structure allows blank values. What is the result?',
      options: [
        'The books get BusinessUnit 003 and blank CostCenter and Department values.',
        'Only BusinessUnit changes; the other dimensions keep their old values.',
        'The transfer fails because every dimension must be entered.',
        'The asset is reclassified to a new number.',
      ],
      answer: [0],
      explanation:
        'All financial dimension values change in a transfer, whether you enter a value or leave it blank. Because the structure allows blanks, the result is the new BusinessUnit and blank CostCenter and Department. Transfer doesn\'t renumber the asset.',
      source: U.trTransfer,
    },
    {
      id: 'a10-088',
      kind: 'sequence',
      objectiveId: '5.2.6',
      tier: 2,
      prompt: 'Put the steps to split 25% of RACK-0001 to a new asset in the correct order.',
      steps: [
        'Create the new fixed asset RACK-0002 and note its number.',
        'Open RACK-0001, select Books and select the book to split.',
        'Select Functions > Split fixed asset.',
        'Enter To fixed asset, To book, Transaction date, Percent 25 and Journal name, then select OK.',
        'Open the Fixed assets journal created by the split and review the Lines.',
        'Select Post.',
      ],
      explanation:
        'The target asset must exist before the split. The split function only creates a journal; you review the acquisition adjustment and acquisition lines and post them yourself.',
      source: U.trSplit,
    },
    {
      id: 'a10-089',
      kind: 'sequence',
      objectiveId: '5.2.6',
      tier: 2,
      prompt: 'Machine MACH-0005 was put in the wrong group. Put the reclassification steps in the correct order.',
      steps: [
        'Go to Fixed assets > Periodic tasks > Reclassification.',
        'Select the current Fixed asset group.',
        'Select the Fixed asset number to reclassify.',
        'Select the New fixed asset group; New fixed asset number fills from the number sequence.',
        'Enter the Reclassification date and select the Voucher series.',
        'Select OK.',
      ],
      explanation:
        'The dialog identifies the asset by group and number before the new group is chosen, which drives the new number. The date and voucher series complete the transaction before OK.',
      source: U.reclass,
    },
    {
      id: 'a10-090',
      kind: 'match',
      objectiveId: '5.2.6',
      tier: 1,
      prompt: 'Match each process to its result.',
      pairs: [
        { left: 'Transfer fixed assets', right: 'Moves book balances to a new financial dimension set' },
        { left: 'Split fixed asset', right: 'Moves a percentage of a book to another asset' },
        { left: 'Reclassification', right: 'New asset in a new group; original books closed' },
        { left: 'Change fixed asset group', right: 'Changes the group on the asset, optionally with a new number' },
      ],
      explanation:
        'Transfer changes dimensions, split moves value between assets, and reclassification creates a new asset and cancels and regenerates transactions. Change fixed asset group is run from the asset record.',
      source: U.trUpdate,
    },
    {
      id: 'a10-091',
      kind: 'bucket',
      objectiveId: '5.2.6',
      tier: 3,
      prompt: 'Sort each step or fact into the process it belongs to.',
      buckets: ['Split', 'Transfer', 'Reclassification'],
      cards: [
        { text: 'Create the target asset before you start', bucket: 'Split' },
        { text: 'Change a fully depreciated book from Closed to Open first', bucket: 'Split' },
        { text: 'Turn on Allow multiple transactions within one voucher', bucket: 'Split' },
        { text: 'Select Update to preview before finishing', bucket: 'Transfer' },
        { text: 'Pick new financial dimension values per book', bucket: 'Transfer' },
        { text: 'Enter a New fixed asset group and Voucher series', bucket: 'Reclassification' },
        { text: 'The original asset\'s books become Closed', bucket: 'Reclassification' },
      ],
      explanation:
        'Splitting a fully depreciated asset needs an Open book and the General ledger parameter for multiple transactions in one voucher. Transfer is previewed with Update. Reclassification asks for a new group and voucher series and closes the original books.',
      source: U.trSplit,
    },
    {
      id: 'a10-092',
      kind: 'form',
      objectiveId: '5.2.6',
      tier: 2,
      prompt: 'In the Split fixed asset dialog, which field controls how much of the book value moves to RACK-0002?',
      form: {
        navPath: 'Fixed assets > Fixed assets > Fixed assets > Books > Functions > Split fixed asset',
        title: 'Split fixed asset',
        actions: [],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'from_asset_id', label: 'From fixed asset', type: 'text', value: 'RACK-0001' },
              { id: 'from_book_id', label: 'From book', type: 'text' },
              { id: 'to_asset_id', label: 'To fixed asset', type: 'text', value: 'RACK-0002' },
              { id: 'to_book_id', label: 'To book', type: 'text' },
              { id: 'trans_date', label: 'Transaction date', type: 'date' },
              { id: 'percent', label: 'Percent', type: 'number' },
              { id: 'journal_name', label: 'Journal name', type: 'text' },
              { id: 'ok', label: 'OK', type: 'button' },
            ],
          },
        ],
      },
      answer: ['percent'],
      explanation:
        'Percent sets the share of the book that moves. To fixed asset and To book choose the destination, and Journal name chooses the journal that the split lines are created in.',
      source: U.trSplit,
    },

    // ================================================= 5.2.7 Derived books
    {
      id: 'a10-093',
      kind: 'mcq',
      objectiveId: '5.2.7',
      tier: 1,
      prompt: 'For which transaction types are derived books typically set up?',
      options: [
        'Acquisitions, acquisition adjustments and disposals',
        'Depreciation only',
        'Write-up and write-down adjustments only',
        'Budget transactions',
      ],
      answer: [0],
      explanation:
        'Derived transactions are exact copies with no recalculation, so they suit acquisitions, acquisition adjustments and disposals. They are not used for depreciation when methods differ, because the derived amount would equal the primary amount.',
      source: U.derived,
    },
    {
      id: 'a10-094',
      kind: 'mcq',
      objectiveId: '5.2.7',
      tier: 2,
      prompt:
        'Books B and C are derived books of book A for the Acquisition transaction type. Dev posts an acquisition of 1,500 for asset 123 in book A. What happens?',
      options: [
        'Acquisitions of 1,500 are also posted for asset 123 in books B and C.',
        'Books B and C receive 1,500 split between them.',
        'Books B and C need their own acquisition journal before posting.',
        'Only book A is updated until depreciation is run.',
      ],
      answer: [0],
      explanation:
        'Each derived book receives an exact copy of the primary transaction, 1,500 each, and the book statuses become Open. Without derived books you would have to post the acquisition to each book yourself.',
      source: U.derived,
    },
    {
      id: 'a10-095',
      kind: 'mcq',
      objectiveId: '5.2.7',
      tier: 3,
      prompt:
        'Halcyon US uses CORP (straight line) for accounting and TAX (200% reducing balance) for tax. They want acquisitions and sales entered once but depreciation calculated correctly in each book. What should you configure? (Choose two.)',
      options: [
        'Set TAX as a derived book of CORP for the Acquisition and Disposal - sale transaction types.',
        'Run depreciation proposals for TAX separately, using a journal name for TAX\'s posting layer.',
        'Set TAX as a derived book of CORP for the Depreciation transaction type.',
        'Enter acquisitions in the General journal so derived amounts can be edited before posting.',
        'Set Calculate depreciation = No on the TAX book.',
      ],
      answer: [0, 1],
      explanation:
        'Deriving acquisitions and disposals avoids double entry, while depreciation must be calculated per book because derived amounts aren\'t recalculated. Derived lines are only visible for editing in the Fixed assets journal, and Calculate depreciation = No would stop tax depreciation.',
      source: U.postDerived,
    },
    {
      id: 'a10-096',
      kind: 'mcq',
      objectiveId: '5.2.7',
      tier: 2,
      prompt: 'Where can Dev view and change the amounts of derived book transactions before they post?',
      options: [
        'Only when the primary transaction is prepared in the Fixed assets journal.',
        'In any journal, including the General journal and invoice journals.',
        'On the free text invoice line details.',
        'On the purchase order Fixed assets tab.',
      ],
      answer: [0],
      explanation:
        'If you prepare primary book transactions in the Fixed assets journal, you can view and modify the derived transactions. In other journals, purchase orders or free text invoices the derived lines aren\'t shown, though they still post automatically.',
      source: U.derived,
    },
    {
      id: 'a10-097',
      kind: 'sequence',
      objectiveId: '5.2.7',
      tier: 2,
      prompt: 'Put the steps to make TAX follow CORP for acquisitions in the correct order.',
      steps: [
        'Create both books on the Books page: CORP (Current layer) and TAX (Tax layer).',
        'Open CORP and select the Derived books tab.',
        'Add a line with Book = TAX and Transaction type = Acquisition.',
        'Attach both books to the fixed asset (for example through its group).',
        'Post an acquisition for the asset on the CORP book.',
        'Check that both CORP and TAX books now have status Open.',
      ],
      explanation:
        'The derived relationship is defined on the primary book, and both books must be attached to the asset. Posting on the primary book then posts the copy to TAX and opens both books.',
      source: U.postDerived,
    },
    {
      id: 'a10-098',
      kind: 'match',
      objectiveId: '5.2.7',
      tier: 1,
      prompt: 'Match each derived book rule to its detail.',
      pairs: [
        { left: 'Sales tax and customer or vendor accounts', right: 'Updated only once, by the primary book posting' },
        { left: 'Derived book ledger accounts', right: 'Come from the derived book on the posting profile' },
        { left: 'Books with different posting intervals', right: 'Attach as separate books, not derived books' },
        { left: 'Derived depreciation', right: 'Same amount as the primary book; no recalculation' },
        { left: 'Consider split transaction in derived books posting', right: 'From 10.0.41, posts splits to derived books automatically' },
      ],
      explanation:
        'Derived postings copy amounts without recalculation, use their own posting profile accounts and layers, and don\'t double-post tax or subledger balances. The 10.0.41 feature extends derived posting to splits.',
      source: U.postDerived,
    },
    {
      id: 'a10-099',
      kind: 'form',
      objectiveId: '5.2.7',
      tier: 2,
      prompt: 'On the CORP book, which field decides which kind of transaction is copied to the derived TAX book?',
      form: {
        navPath: 'Fixed assets > Setup > Books',
        title: 'Books',
        actions: ['New', 'Delete', 'Fixed asset groups'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_book_id', label: 'Book', type: 'text', value: 'CORP' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'setup_current_operations_tax', label: 'Posting layer', type: 'lookup', value: 'Current' },
            ],
          },
          {
            name: 'Derived books',
            fields: [
              { id: 'grid_derived_book_id_derived', label: 'Book', type: 'text', value: 'TAX' },
              { id: 'grid_derived_asset_trans_type', label: 'Transaction type', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['grid_derived_asset_trans_type'],
      explanation:
        'On the Derived books tab you select the derived Book and the Transaction type, such as Acquisition, that will be copied. The posting layer of CORP doesn\'t control which transactions are derived.',
      source: U.postDerived,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Fixed asset', definition: 'An item the business keeps and uses for more than a year, recorded on the balance sheet and depreciated over its useful life.', objectiveId: '5.1.6', url: U.trAccounting },
    { term: 'Net book value', definition: 'Acquisition cost minus accumulated depreciation (and other value adjustments). It becomes zero when the asset is sold or scrapped.', objectiveId: '5.2.1', url: U.trSell },
    { term: 'Fixed asset group', definition: 'Groups similar assets and supplies defaults, including default books, numbering and replacement cost factors. The only required field on a new asset.', objectiveId: '5.1.1', url: U.setup },
    { term: 'Replacement cost factor', definition: 'Percentage on a fixed asset group used by Update replacement costs and insured values to recalculate replacement cost. Does not affect book value.', objectiveId: '5.1.1', url: U.trReplace },
    { term: 'Capitalization threshold', definition: 'Fixed assets parameter. Assets from purchasing below it are still created, but Calculate depreciation is set to No.', objectiveId: '5.1.3', url: U.setup },
    { term: 'Book', definition: 'Tracks one independent financial life of an asset using a depreciation profile; can post to the general ledger or only to the fixed asset subledger.', objectiveId: '5.1.4', url: U.books },
    { term: 'Posting layer', definition: 'The layer a book posts to: Current, Operations, Tax or one of seven custom layers, or None when the book does not post to the ledger.', objectiveId: '5.1.4', url: U.trDerived },
    { term: 'Alternative depreciation profile', definition: 'Switchover profile on a book; used when it calculates an amount equal to or greater than the primary profile.', objectiveId: '5.1.4', url: U.books },
    { term: 'Fixed asset posting profile', definition: 'Defines ledger accounts per book and transaction type, refined by Groupings All, Group or Table, plus disposal reversal accounts.', objectiveId: '5.1.2', url: U.postingProfiles },
    { term: 'Depreciation profile', definition: 'Defines how value is depreciated: method, depreciation year (Calendar or Fiscal) and period frequency.', objectiveId: '5.1.5', url: U.deprProfiles },
    { term: 'Straight line service life', definition: 'Depreciation method giving equal amounts: (acquisition cost minus salvage value) divided by service life.', objectiveId: '5.1.5', url: U.slsl },
    { term: 'Reducing balance', definition: 'Depreciation method taking the same percentage of the depreciation base each period; needs Full depreciation to reach zero.', objectiveId: '5.1.5', url: U.rb },
    { term: '200% reducing balance', definition: 'Double declining balance: rate = 200% divided by service life years, applied to the declining base.', objectiveId: '5.1.5', url: U.rb200 },
    { term: 'Depreciation convention', definition: 'Rule such as Half year or Mid quarter, set on the group and book, that decides how much depreciation the first and last periods get.', objectiveId: '5.1.7', url: U.methods },
    { term: 'Acquisition proposal', definition: 'Fixed assets journal proposal that creates acquisition lines for assets whose book has an acquisition date and price.', objectiveId: '5.2.2', url: U.trProposals },
    { term: 'Inventory to fixed assets journal', definition: 'Journal that capitalises items from the company\'s own inventory; the offset is the inventory issue account.', objectiveId: '5.2.2', url: U.acqAccounts },
    { term: 'Fixed asset budget journal', definition: 'Journal for planned asset transactions per budget model; posts to the fixed asset budget or also to the ledger budget.', objectiveId: '5.2.3', url: U.trBudget },
    { term: 'Depreciation proposal', definition: 'Process that calculates depreciation up to a To date into a Fixed assets journal, optionally summarized into one line per asset.', objectiveId: '5.2.4', url: U.deprProposal },
    { term: 'Special depreciation allowance', definition: 'Extra first-year depreciation, as a percentage or amount, taken before any other depreciation and set per group and book.', objectiveId: '5.2.4', url: U.trDepr },
    { term: 'Disposal - scrap', definition: 'Internal disposal in the Fixed assets journal with no amount entered; NBV is posted as a loss and status becomes Scrapped.', objectiveId: '5.2.5', url: U.trScrap },
    { term: 'Provision for reserve', definition: 'Transaction type used with an external sale to postpone recognising profit where legislation allows; reversed with Transfer from reserve.', objectiveId: '5.2.5', url: U.trDisposeLend },
    { term: 'Split fixed asset', definition: 'Moves a percentage of a book to another asset via an acquisition adjustment on the original and an acquisition on the new asset.', objectiveId: '5.2.6', url: U.trSplit },
    { term: 'Reclassification', definition: 'Moves an asset to a new group or number by creating a new asset, closing the original books and regenerating transactions.', objectiveId: '5.2.6', url: U.reclass },
    { term: 'Derived book', definition: 'Book that receives an exact copy of chosen transactions posted to a primary book, typically acquisitions and disposals.', objectiveId: '5.2.7', url: U.derived },
  ],
};

export default pack;
