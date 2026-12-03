// Act 5 - Costing Floor (MB-310 objectives 1.7.1-1.7.6, Implement cost management)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const CM = 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/cost-management';
const GL = 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger';
const TR = 'https://learn.microsoft.com/en-us/training/modules';

const U = {
  costGroups: `${CM}/cost-groups`,
  trCostGroups: `${TR}/configure-costing-sheets/cost-groups`,
  bomCalcGroups: `${CM}/bom-calculation-groups`,
  costingVersions: `${CM}/costing-versions`,
  trCostingVersion: `${TR}/configure-costing-sheets/costing-version`,
  stdUpdates: `${CM}/manage-standard-cost-updates`,
  stdUpdatesNonMfg: `${CM}/update-standard-costs-non-manufacturing-environment`,
  bomCalc: `${CM}/bom-calculations`,
  simulate: `${CM}/simulate-cost-changes-costing-version-planned-costs`,
  trCostMethods: `${TR}/set-up-work-inventory-control/inventory-cost`,
  trClosing: `${TR}/set-up-work-inventory-control/inventory-closing`,
  movingAvg: `${CM}/moving-average`,
  faq: `${CM}/inventory-costing-faq`,
  includePhysical: `${CM}/include-physical-value`,
  runningAvg: `${CM}/running-average-cost-price`,
  inventoryClose: `${CM}/inventory-close`,
  trItemGroups: `${TR}/get-started-inventory-management-supply-chain/set-up-item-groups`,
  trInvPolicies: `${TR}/get-started-inventory-management-supply-chain/configure-inventory-policies`,
  invPostingProfiles: `${GL}/inventory-posting-profiles`,
  poPosting: `${GL}/purchase-order-posting`,
  soPosting: `${GL}/sales-order-posting`,
};

const pack: ContentPack = {
  actId: 'a5',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a5m1
    {
      missionId: 'a5m1',
      story:
        "Dev Patel, plant controller: \"Our gross margin swings every month and nobody can explain why. Half the raw materials are valued one way, the finished goods another, and some shop supplies are sitting in inventory when they should just be expensed. Before I can trust any product cost, I need every item on the right costing method and the right inventory rules.\"",
      concepts: [
        {
          heading: 'Accounting basics: inventory and cost of goods sold',
          body:
            "Inventory is an asset on the balance sheet: goods you own but haven't sold yet. When you sell or consume an item, its cost leaves inventory and becomes an expense called cost of goods sold (COGS) on the profit and loss statement.\n\nThe tricky part is deciding WHICH cost leaves inventory when you bought the same item at different prices. A costing method (an inventory valuation method) is the rule that decides this. It directly changes:\n- the inventory value on the balance sheet\n- COGS, and therefore gross profit\n- how much month-end work you need to do",
        },
        {
          heading: 'Item model groups: one setup, many items',
          body:
            "An item model group holds the inventory and costing policies for every released product assigned to it. Create them at Cost management > Inventory accounting policies setup > Item model groups (also under Inventory management > Setup > Inventory). Assign the group on the General FastTab of the released product.\n\nAn item model group decides:\n- whether the product is stocked\n- the costing method (the **Inventory model** field on the **Costing method & cost recognition** FastTab)\n- whether physical and financial negative inventory are allowed\n- whether inventory transactions post to the general ledger\n- receiving and shipping workflow rules, and reservation rules\n\nGotcha: each released product has exactly one item model group, so one costing method per item.",
        },
        {
          heading: 'Key item model group settings',
          body:
            "- **Stocked product**: clear it for items you don't track in inventory, such as shop supplies; their cost is typically expensed. Production orders, transfer orders and inventory journals need stocked products.\n- **Post physical inventory**: posts product receipts and packing slips to the ledger (with the matching module parameter).\n- **Post financial inventory**: posts invoice updates to inventory accounts.\n- **Accrue liability on product receipt**: posts an accrued liability at product receipt.\n- **Include physical value**: physically updated (received, not yet invoiced) transactions count in the running average cost.\n- **Fixed receipt price**: receipts at a fixed cost; differences go to the fixed receipt price profit or loss accounts.\n- **Physical / Financial negative inventory**: allow issuing more than is recorded on hand.\n- **Registration, Receiving, Picking, Deduction requirements**: force a step before the next one.",
        },
        {
          heading: 'The seven costing methods',
          body:
            "- **FIFO**: issues are matched to the earliest receipts.\n- **LIFO**: issues are matched to the latest receipts.\n- **LIFO date**: like LIFO, but only receipts up to the issue date; if none, later receipts.\n- **Weighted avg.**: one average cost for all issues in the period (opening inventory plus period receipts).\n- **Weighted avg. date**: an average calculated for each day.\n- **Standard cost**: a predetermined cost from an activated costing version; differences post as variances.\n- **Moving average**: a perpetual average recalculated at each receipt.\n\nThe first five are periodic: until inventory close runs, issues post at an estimated running average cost, and the close settles issues to receipts. Standard cost and moving average don't depend on the close to settle issues.",
        },
        {
          heading: 'Exam gotchas',
          body:
            "- With rising prices, LIFO gives the smallest profit and FIFO the largest. Always check local regulations allow the method.\n- Marking (linking an issue to a specific receipt) overrides the FIFO/LIFO/average rule at close. You can't manually mark with standard cost or moving average.\n- Moving average: no settlements, no marking, and you can't backdate a cost adjustment. You can't change from moving average to FIFO, LIFO or weighted average.\n- Changing the item model group of an item with transactions requires an inventory close first.\n- FEFO is a reservation technique, not a costing method.\n- Allowing physical negative inventory can distort costs; without a default price, issues can be valued at zero.",
        },
      ],
      example: {
        heading: 'Worked example: one item, three methods',
        body:
          "Halcyon buys bearing BR-200 twice in January and sells 120 units on 25 January:\n- 3 Jan: 100 units at GBP 10 = GBP 1,000\n- 20 Jan: 100 units at GBP 12 = GBP 1,200\n\nCOGS for the 120 units sold:\n- **FIFO**: 100 x 10 + 20 x 12 = GBP 1,240. Closing inventory 80 x 12 = GBP 960.\n- **LIFO**: 100 x 12 + 20 x 10 = GBP 1,400. Closing inventory 80 x 10 = GBP 800.\n- **Weighted avg.**: (1,000 + 1,200) / 200 = GBP 11 per unit, so COGS = GBP 1,320 and closing inventory GBP 880.\n\nSame goods, same cash spent, but gross profit differs by GBP 160 between FIFO and LIFO. Dev assigns raw materials to an item model group with Inventory model = FIFO, finished goods to Standard cost, and creates a non-stocked group for gloves and cleaning supplies.",
      },
      learnLinks: [
        { title: 'Training: Inventory cost methodologies', url: U.trCostMethods },
        { title: 'Training: Set up item groups and item model groups', url: U.trItemGroups },
        { title: 'Training: Configure inventory policies', url: U.trInvPolicies },
        { title: 'Inventory costing FAQ', url: U.faq },
        { title: 'Moving average', url: U.movingAvg },
        { title: 'Options for including physical value in cost calculations', url: U.includePhysical },
        { title: 'Running average cost price', url: U.runningAvg },
      ],
    },
    // ------------------------------------------------------------ a5m2
    {
      missionId: 'a5m2',
      story:
        "Dev Patel: \"Every purchase of steel, packaging and spare parts lands in one inventory account, so the balance sheet can't tell raw material from finished goods. And when sales ask what our machined housings really cost to make, I can't split material from labour and overhead. We need item groups, posting profiles and cost groups that tell the story.\"",
      concepts: [
        {
          heading: 'Accounting basics: subledger to ledger',
          body:
            "Every receipt or issue of a stocked item creates an inventory transaction in the inventory subledger. Posting profiles translate those transactions into general ledger vouchers:\n\n- a **physical** voucher, for example when a product receipt or packing slip is posted\n- a **financial** voucher, when the invoice is posted\n- possibly a third posting from inventory close and settlement\n\nWhether physical and financial vouchers are created depends on the item model group (Post physical inventory, Post financial inventory) and module parameters. Which main account is used depends on the inventory posting profile.",
        },
        {
          heading: 'Item groups',
          body:
            "Item groups classify products for posting and reporting. Every legal entity needs at least one. Create them at Inventory management > Setup > Inventory > Item groups and assign one to each released product.\n\nItem groups serve three purposes:\n- define sets of ledger accounts for the products in the group\n- report detailed financial information\n- other product-related reports and forecasts\n\nFastTabs include **Sales order**, **Purchase order**, **Inventory** and **Production** (main accounts) and **Setup** (default item sales tax groups for purchase and sales, and the default item allocation key for forecasts).",
        },
        {
          heading: 'Inventory posting profiles',
          body:
            "Go to Inventory management > Setup > Posting > Posting. Pick the tab (for example **Sales order**, **Purchase order**, **Inventory**, **Standard cost**), select the posting type, then add lines:\n\n- **Item code**: Table (one item), Group (an item group), All, or Category\n- **Item relation**: the item or item group (blank for All; use **Category relation** for Category)\n- **Account code**: Table, Group or All for customers or vendors, with **Account relation**\n- **Sales tax group** (optional; blank means all)\n- **Main account**\n\nExample posting types: Purchase order tab: Cost of purchased materials received, Purchase expenditure uninvoiced, Purchase accrual, Cost of purchased materials invoiced, Purchase expenditure for product, Stock variation. Sales order tab: Cost of units invoiced, Cost of goods sold invoiced, Revenue.",
        },
        {
          heading: 'Cost groups',
          body:
            "Cost groups segment a manufactured item's calculated cost into material, labour, overhead and so on. Set them up at Cost management > Inventory accounting policies setup > Cost groups.\n\n**Cost group type** (required):\n- Direct materials: assigned to items\n- Direct manufacturing: assigned to cost categories (routing resources)\n- Direct outsourcing: assigned to service products for subcontracting\n- Indirect: assigned to indirect costs (surcharges, rates) in the costing sheet\n- Undefined: can be assigned to items, cost categories or indirect costs\n\nAt least one cost group of each type must be the default; resources without a cost group get the default.\n\n**Behavior** (Fixed or Variable) is optional and for reporting only. Blank means variable.",
        },
        {
          heading: 'Cost groups: profit and breakdown gotchas',
          body:
            "- On the **Profit** tab, each cost group has profit-setting percentages for **Standard**, **Profit 1**, **Profit 2** and **Profit 3**. A BOM calculation can then suggest a sales price using cost plus markup, when the calculation group's sales price model is Cost group.\n- **Splitting** (keeping cost group segmentation across BOM levels) applies only to standard cost items.\n- To keep the cost breakdown in the inventory subledger, set **Cost breakdown** = Sub ledger on the Inventory accounting tab of Inventory and warehouse management parameters. Standard cost items only.\n- A second parameter decides whether standard cost variances are identified by cost group.\n- Cost groups also drive overhead rules in the costing sheet.",
        },
      ],
      example: {
        heading: 'Worked example: postings and a cost-plus price',
        body:
          "**Posting profile.** Halcyon creates item group RAW and, on the Purchase order tab for posting type Cost of purchased materials invoiced, adds a line: Item code = Group, Item relation = RAW, Account code = All, Main account = 140100 Raw materials inventory. A second line with Item code = All catches every other item.\n\n**Cost groups.** The machined housing HSG-10 rolls up to GBP 32:\n- Material (Direct materials) GBP 20, profit setting Standard 10% -> GBP 22\n- Machining labour (Direct manufacturing) GBP 8, Standard 50% -> GBP 12\n- Overhead (Indirect) GBP 4, Standard 50% -> GBP 6\n\nThe BOM calculation with profit setting Standard suggests a sales price of GBP 40, and the cost rollup shows material 62.5%, labour 25% and overhead 12.5% of cost.",
      },
      learnLinks: [
        { title: 'Inventory posting profiles', url: U.invPostingProfiles },
        { title: 'Purchase order posting', url: U.poPosting },
        { title: 'Sales order posting', url: U.soPosting },
        { title: 'Training: Set up item groups and item model groups', url: U.trItemGroups },
        { title: 'Cost groups', url: U.costGroups },
        { title: 'Training: Cost groups', url: U.trCostGroups },
        { title: 'BOM calculation groups', url: U.bomCalcGroups },
      ],
    },
    // ------------------------------------------------------------ a5m3
    {
      missionId: 'a5m3',
      story:
        "Dev Patel: \"Finished goods run on standard cost, but nobody knows which costing version is live, and someone activated a price by mistake last quarter. Meanwhile our FIFO raw materials have never been through an inventory close, so COGS is just a running guess. Auditors arrive in March. Let's get the costing versions under control and close January and February properly.\"",
      concepts: [
        {
          heading: 'Costing versions',
          body:
            "A costing version holds cost records for items, cost categories (routing operations) and indirect cost formulas. Set it up at Cost management > Predetermined cost policies setup > Costing versions.\n\n**Costing type**:\n- **Standard cost**: costs that are activated and used to value transactions for standard cost items.\n- **Planned cost**: used for simulations. Planned costs don't affect transaction costs, though they can seed initial item costs for actual cost items.\n\nA new item cost record starts as **Pending** with an intended from-date. Activating it makes it **Active** and sets the effective date to the activation date. A costing version can also hold purchase and sales prices for BOM calculations (Recording tab).",
        },
        {
          heading: 'Blocking, fallback and explosion',
          body:
            "- **Block**: prevents pending costs being added or edited.\n- **Block activation**: prevents pending costs being activated.\nSet both to Yes once costs are agreed, to avoid accidental changes.\n\n**Fallback principle**: where a BOM calculation looks when a cost isn't in this version: None, Active (current active costs) or Costing version (a named version).\n\n**Explosion mode**: Single level, Multilevel, Make to order, or According to BOM line type. For a standard cost version with Calculation restriction, the explosion must be single-level.\n\nActivating a new standard cost revalues on-hand inventory with a standard cost revaluation voucher.",
        },
        {
          heading: 'One-version vs two-version approach',
          body:
            "- **One-version**: one costing version (such as 2027-STD) holds original costs and all updates. No fallback is needed for BOM calculations.\n- **Two-version**: the original version holds original costs, and a second version (such as 2027-STD-CHANGES) holds only the updates. BOM calculations need a fallback, either Active or the original version. With several update versions, the fallback must be Active.\n\nGotchas:\n- You can't deactivate or delete an activated cost. If you activate a wrong cost, activate a new correct one.\n- You can activate a new standard cost as often as you like; the most recent activation wins.\n- Use **Copy** on the Costing versions page to copy planned costs into a standard version.",
        },
        {
          heading: 'Inventory close and recalculation',
          body:
            "Before close, issues post at the estimated running average cost. **Inventory close** (Inventory management > Periodic tasks > Closing and adjustment) settles issues against receipts using the item model group's method and adjusts the ledger. After a close, you can't post on or before the closing date.\n\n**Recalculation** adjusts issue costs but doesn't settle and doesn't close the period. It's optional.\n\nYou must run inventory close before changing an item's item model group or archiving old transactions. Close adjustments post to the ledger accounts of the ORIGINAL transaction, even if the item group accounts have changed since.\n\nUse the **Check open quantities** report before closing to find issues that can't be settled.",
        },
        {
          heading: 'Adjustments, reversal and the log',
          body:
            "- **On-hand adjustment** (Adjustment > On-hand): changes the value of on-hand quantities after a close. Posted on the last closing date; you can't change the date.\n- **Transaction adjustment**: used before a close, typically to correct a wrong receipt cost.\n- **Reverse**: select a closing or recalculation voucher and reverse it to reopen the period. Only the LAST close can be reversed, so earlier closes are reversed one at a time, newest first.\n- **Pre-closing** finalises non-financial transfers so the close can ignore them.\n- **Close log warnings** usually mean more issues than financially updated receipts. Fix by invoicing receipts, moving the closing date, or reviewing procedures.\n\nRun the close during off-peak hours, typically monthly.",
        },
      ],
      example: {
        heading: 'Worked example: a FIFO close in March',
        body:
          "Steel bar SB-30 uses FIFO. March transactions:\n- 1 Mar: receipt 10 units at GBP 20 (invoiced)\n- 6 Mar: receipt 10 units at GBP 26 (invoiced)\n- 15 Mar: issue 5 units to production\n\nAt 15 March the running average is (200 + 260) / 20 = GBP 23, so the issue posts at 5 x 23 = GBP 115.\n\nDev runs inventory close as of 31 March. FIFO settles the issue against the 1 March receipt at GBP 20, so the true cost is 5 x 20 = GBP 100. The close posts an adjustment of GBP -15 to the issue (reducing the production cost account) and the remaining 15 units are valued at 5 x 20 + 10 x 26 = GBP 360.\n\nNo one can now post SB-30 transactions dated on or before 31 March unless that close is reversed.",
      },
      learnLinks: [
        { title: 'Costing versions overview', url: U.costingVersions },
        { title: 'Training: Costing version', url: U.trCostingVersion },
        { title: 'Manage standard cost updates', url: U.stdUpdates },
        { title: 'Update standard costs in a non-manufacturing environment', url: U.stdUpdatesNonMfg },
        { title: 'Inventory close', url: U.inventoryClose },
        { title: 'Training: Inventory closing and adjustment', url: U.trClosing },
        { title: 'Inventory costing FAQ', url: U.faq },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 1.7.4 Item model groups
    {
      id: 'a5-001',
      kind: 'mcq',
      objectiveId: '1.7.4',
      tier: 1,
      prompt: 'Where do you define which costing method (for example FIFO or standard cost) a released product uses?',
      options: [
        'In the Inventory model field of the item model group assigned to the product.',
        'In the Item group field on the released product.',
        'In the Costing type field of the active costing version.',
        'In the Cost group type field of the cost group assigned to the product.',
      ],
      answer: [0],
      explanation:
        'The costing method comes from the Inventory model field on the Costing method & cost recognition FastTab of the item model group, which is assigned on the released product. Item groups control ledger accounts, costing versions hold cost records, and cost groups segment calculated cost; none of them choose the valuation method.',
      source: U.trCostMethods,
    },
    {
      id: 'a5-002',
      kind: 'mcq',
      objectiveId: '1.7.4',
      tier: 2,
      prompt:
        'Halcyon wants the ledger to show raw material inventory and an accrued liability as soon as a purchase order product receipt is posted, not only at invoice. Which two item model group settings are required? (Choose two.)',
      options: [
        'Post physical inventory',
        'Accrue liability on product receipt',
        'Post to deferred revenue account on sales delivery',
        'Fixed receipt price',
        'Financial negative inventory',
      ],
      answer: [0, 1],
      explanation:
        'Post physical inventory lets product receipts create a physical voucher, and Accrue liability on product receipt posts the expected liability at receipt (the Post product receipt in ledger parameter must also be on). Deferred revenue on sales delivery is a sales-side setting, Fixed receipt price controls valuation, and Financial negative inventory controls issues.',
      source: U.poPosting,
    },
    {
      id: 'a5-003',
      kind: 'form',
      objectiveId: '1.7.4',
      tier: 2,
      prompt:
        'Halcyon\'s service vans sometimes take spare parts that have physically arrived before the warehouse has posted the product receipt. Dev agrees to let these items be issued even though the system shows no stock. Which setting do you change on their item model group?',
      form: {
        navPath: 'Cost management > Inventory accounting policies setup > Item model groups',
        title: 'Item model groups',
        actions: ['New', 'Delete', 'Related items'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_model_group_id', label: 'Item model group', type: 'text', value: 'SPARES' },
              { id: 'identification_name', label: 'Name', type: 'text' },
            ],
          },
          {
            name: 'Costing method & cost recognition',
            fields: [
              { id: 'inventory_policy_stocked_product', label: 'Stocked product', type: 'toggle', value: 'Yes', group: 'Inventory policy' },
              { id: 'inventory_model_invent_model', label: 'Inventory model', type: 'lookup', value: 'FIFO', group: 'Inventory model' },
              { id: 'cost_price_incl_physical_value_in_cost', label: 'Include physical value', type: 'toggle', group: 'Cost price' },
              { id: 'ledger_integration_post_onhand_physical', label: 'Post physical inventory', type: 'toggle', group: 'Ledger integration' },
              { id: 'ledger_integration_post_onhand_financial', label: 'Post financial inventory', type: 'toggle', group: 'Ledger integration' },
            ],
          },
          {
            name: 'Inventory policies',
            fields: [
              { id: 'negative_inventory_negative_physical', label: 'Physical negative inventory', type: 'toggle', group: 'Negative inventory' },
              { id: 'negative_inventory_negative_financial', label: 'Financial negative inventory', type: 'toggle', group: 'Negative inventory' },
              { id: 'physical_update_mandatory_receive', label: 'Receiving requirements', type: 'toggle', group: 'Physical update' },
              { id: 'physical_update_mandatory_pick', label: 'Picking requirements', type: 'toggle', group: 'Physical update' },
            ],
          },
        ],
      },
      answer: ['negative_inventory_negative_physical'],
      explanation:
        'Physical negative inventory lets the system issue an item even when stock levels are insufficient, which is exactly the documented time-lag example. Financial negative inventory is about issuing quantities that are physically there but not yet financially updated. Microsoft warns that physical negative inventory can distort costs, so it needs a clear correction process.',
      source: U.trInvPolicies,
    },
    {
      id: 'a5-004',
      kind: 'bucket',
      objectiveId: '1.7.4',
      tier: 2,
      prompt: 'Sort each item model group setting into the field group where it belongs.',
      buckets: ['Costing method & cost recognition', 'Ledger integration', 'Negative inventory', 'Physical update'],
      cards: [
        { text: 'Inventory model', bucket: 'Costing method & cost recognition' },
        { text: 'Stocked product', bucket: 'Costing method & cost recognition' },
        { text: 'Post financial inventory', bucket: 'Ledger integration' },
        { text: 'Accrue liability on product receipt', bucket: 'Ledger integration' },
        { text: 'Physical negative inventory', bucket: 'Negative inventory' },
        { text: 'Financial negative inventory', bucket: 'Negative inventory' },
        { text: 'Receiving requirements', bucket: 'Physical update' },
        { text: 'Picking requirements', bucket: 'Physical update' },
      ],
      explanation:
        'The Costing method & cost recognition group holds Stocked product and the costing method; Ledger integration decides physical and financial posting and accruals; Negative inventory controls issuing without stock; Physical update enforces registration, receiving, picking and deduction steps.',
      source: U.trItemGroups,
    },
    {
      id: 'a5-005',
      kind: 'mcq',
      objectiveId: '1.7.4',
      tier: 3,
      prompt:
        'Halcyon buys safety gloves and cleaning supplies on purchase orders. They are never used in BOMs and the warehouse does not want to count them. Finance wants their cost expensed when invoiced, with no inventory transactions. What should you configure?',
      options: [
        'Assign them to an item model group where Stocked product is cleared.',
        'Keep them stocked but clear Post financial inventory on their item model group.',
        'Set their Inventory model to Moving average so no inventory close is needed.',
        'Allow Physical negative inventory so they never block purchasing.',
      ],
      answer: [0],
      explanation:
        'When Stocked product is cleared, no inventory transactions are kept and the cost is typically expensed, which fits shop supplies that are not in BOMs. Clearing only Post financial inventory still keeps inventory transactions, moving average is still a stocked costing method, and negative inventory has nothing to do with expensing.',
      source: U.faq,
    },
    {
      id: 'a5-006',
      kind: 'match',
      objectiveId: '1.7.4',
      tier: 1,
      prompt: 'Match each item model group setting to what it enforces.',
      pairs: [
        { left: 'Registration requirements', right: 'Receipts must be registered before the product receipt can be posted' },
        { left: 'Receiving requirements', right: 'A product receipt must be posted before the vendor invoice' },
        { left: 'Picking requirements', right: 'Issues must be Picked before the packing slip can be posted' },
        { left: 'Deduction requirements', right: 'A packing slip must be posted before the customer invoice' },
        { left: 'Fixed receipt price', right: 'Receipts are valued at a fixed cost; differences post to fixed receipt price profit or loss' },
      ],
      explanation:
        'The four requirement settings add mandatory physical steps and apply to all receipts or issues for the item, not just purchase or sales orders. Fixed receipt price is a valuation option that tracks purchase price variances for periodic costing items.',
      source: U.faq,
    },
    {
      id: 'a5-007',
      kind: 'sequence',
      objectiveId: '1.7.4',
      tier: 2,
      prompt: 'Halcyon wants packaging film valued at moving average. Put the setup steps in the correct order.',
      steps: [
        'Create an item model group and set Inventory model to Moving average (Post physical and Post financial inventory are selected by default).',
        'On the Posting page, assign a main account to Price difference for moving average.',
        'On the Inventory tab of the Posting page, assign a main account to Cost revaluation for moving average.',
        'On the Released products page, assign the moving average item model group to the packaging film.',
      ],
      explanation:
        'Microsoft lists these prerequisites in this order: the item model group, the two moving average posting types, then the assignment to the released product. Price difference for moving average absorbs proportional differences such as receipt versus invoice price, and cost revaluation is used when the moving average cost is adjusted to a new unit price.',
      source: U.movingAvg,
    },

    // ================================================= 1.7.3 Costing methodologies
    {
      id: 'a5-008',
      kind: 'mcq',
      objectiveId: '1.7.3',
      tier: 1,
      prompt: 'Which two inventory models do not rely on a monthly inventory close to settle issues against receipts? (Choose two.)',
      options: ['Standard cost', 'Moving average', 'FIFO', 'Weighted avg. date', 'LIFO date'],
      answer: [0, 1],
      explanation:
        'Standard cost values transactions at the active standard cost and moving average recalculates cost perpetually at each receipt, so neither needs the close to settle issues. FIFO, LIFO, LIFO date, Weighted avg. and Weighted avg. date are periodic methods: issues post at a running average and the close settles them.',
      source: U.trCostMethods,
    },
    {
      id: 'a5-009',
      kind: 'mcq',
      objectiveId: '1.7.3',
      tier: 2,
      prompt:
        'Bearing BR-200: on 3 January Halcyon receives 100 units at GBP 10 and on 20 January 100 units at GBP 12 (both invoiced). On 25 January it sells 120 units. After the January inventory close, which statements are correct? (Choose two.)',
      options: [
        'Under FIFO, the cost of the 120 units is GBP 1,240.',
        'Under Weighted avg., the cost of the 120 units is GBP 1,320.',
        'Under FIFO, the cost of the 120 units is GBP 1,400.',
        'Under Weighted avg., the closing inventory is valued at GBP 960.',
        'Under LIFO, the cost of the 120 units is GBP 1,240.',
      ],
      answer: [0, 1],
      explanation:
        'FIFO uses the earliest receipts first: 100 x 10 + 20 x 12 = 1,240. Weighted average is (1,000 + 1,200) / 200 = 11 per unit, so 120 x 11 = 1,320 and closing inventory 880. GBP 1,400 is the LIFO answer (100 x 12 + 20 x 10), and GBP 960 is the FIFO closing inventory.',
      source: U.trCostMethods,
    },
    {
      id: 'a5-010',
      kind: 'match',
      objectiveId: '1.7.3',
      tier: 1,
      prompt: 'Match each inventory model to how it values issues.',
      pairs: [
        { left: 'FIFO', right: 'Matches each issue to the earliest receipt available' },
        { left: 'LIFO', right: 'Matches each issue to the latest receipt available' },
        { left: 'LIFO date', right: 'Latest receipt up to the issue date; if none, receipts after the issue' },
        { left: 'Weighted avg.', right: 'One average for the period: opening inventory plus all period receipts' },
        { left: 'Weighted avg. date', right: 'A separate average calculated for each day in the period' },
        { left: 'Moving average', right: 'Perpetual average recalculated at each new receipt' },
      ],
      explanation:
        'These are the definitions from the MB-310 inventory cost methodologies unit. The date variants differ from their parents by only considering receipts up to the issue date (LIFO date) or by calculating an average per day (Weighted avg. date).',
      source: U.trCostMethods,
    },
    {
      id: 'a5-011',
      kind: 'bucket',
      objectiveId: '1.7.3',
      tier: 2,
      prompt: 'Classify each inventory model as periodic (settled by inventory close) or perpetual.',
      buckets: ['Periodic', 'Perpetual'],
      cards: [
        { text: 'FIFO', bucket: 'Periodic' },
        { text: 'LIFO', bucket: 'Periodic' },
        { text: 'LIFO date', bucket: 'Periodic' },
        { text: 'Weighted avg.', bucket: 'Periodic' },
        { text: 'Weighted avg. date', bucket: 'Periodic' },
        { text: 'Standard cost', bucket: 'Perpetual' },
        { text: 'Moving average', bucket: 'Perpetual' },
      ],
      explanation:
        'Inventory close settles issues for periodic models such as FIFO, LIFO and the weighted averages. Microsoft describes moving average and standard cost as perpetual valuation models, which use inventory revaluation rather than close settlements to change on-hand value.',
      source: U.faq,
    },
    {
      id: 'a5-012',
      kind: 'mcq',
      objectiveId: '1.7.3',
      tier: 3,
      prompt:
        'Halcyon US expects steel prices to keep rising. The US tax adviser wants the method that reports the smallest gross profit (and therefore the least tax), and has confirmed local rules allow it. Which inventory model fits best?',
      options: ['LIFO', 'FIFO', 'Standard cost', 'Moving average'],
      answer: [0],
      explanation:
        'With rising costs, LIFO charges the most recent, highest costs to COGS, giving the smallest profit, while FIFO gives the largest. Standard cost uses a predetermined cost and moving average blends costs, so neither specifically minimises profit. Microsoft advises validating the chosen model with a certified accountant.',
      source: U.trCostMethods,
    },
    {
      id: 'a5-013',
      kind: 'mcq',
      objectiveId: '1.7.3',
      tier: 3,
      prompt:
        'A customer insists that a sales order for a custom pump carries the exact cost of the purchase order bought for it. Which statement about marking is correct?',
      options: [
        'For a FIFO item, marking the issue to the receipt makes inventory close use the marked receipt cost instead of the FIFO rule.',
        'For a moving average item, manual marking makes the issue use the marked purchase cost.',
        'For a standard cost item, manual marking replaces the standard cost with the purchase cost.',
        'Marking is ignored by inventory close for all inventory models.',
      ],
      answer: [0],
      explanation:
        'With periodic models such as FIFO, LIFO or weighted average, marking makes the close ignore the heuristic and use the marked receipt cost. You cannot manually mark transactions for standard cost or moving average items, and any automatic marking has no effect on their cost.',
      source: U.faq,
    },
    {
      id: 'a5-014',
      kind: 'sequence',
      objectiveId: '1.7.3',
      tier: 2,
      prompt: 'Halcyon is moving item HSG-10 from standard cost to moving average at year end. Put the steps in order.',
      steps: [
        'Close the last month of the year by using the item\'s current costing model.',
        'Post adjustments to bring the inventory quantity and value of the item down to zero.',
        'Change the item model group of the item to one that uses Moving average.',
        'Post adjustments to bring the quantity and value back into inventory.',
      ],
      explanation:
        'Conversion to moving average is a manual process that is usually done at year end after the last period is closed. Quantity and value must reach zero before you change the item model group, and are then brought back in at the new model. You cannot later convert from moving average to FIFO, LIFO or weighted average.',
      source: U.movingAvg,
    },
    {
      id: 'a5-015',
      kind: 'form',
      objectiveId: '1.7.3',
      tier: 2,
      prompt:
        'Raw material RM-100 currently uses weighted average. Dev wants to know where the released product gets its costing method so he can point it at the FIFO group. Which field do you select?',
      form: {
        navPath: 'Product information management > Products > Released products',
        title: 'Released product details',
        actions: ['New', 'Delete', 'Apply template', 'Validate', 'Release product structure', 'Readiness checks', 'Products not passed readiness checks', 'All products'],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'invent_table_item_id', label: 'Item number', type: 'text', value: 'RM-100', group: 'Identification' },
              { id: 'eco_res_product_translation_name', label: 'Product name', type: 'text', group: 'Further identification' },
              { id: 'invent_model_group_item_model_group_id', label: 'Item model group', type: 'text', value: 'WAVG', group: 'Administration' },
            ],
          },
          {
            name: 'Manage costs',
            fields: [
              { id: 'cost_posting_item_group_id', label: 'Item group', type: 'text', group: 'Posting' },
              { id: 'cost_costing_cost_group_id', label: 'Cost group', type: 'text', group: 'Costing' },
              { id: 'cost_price_update_invent_table_cost_model', label: 'Latest cost price', type: 'toggle', group: 'Price update' },
              { id: 'cost_base_price_price', label: 'Price', type: 'number', group: 'Prices' },
              { id: 'cost_base_price_price_unit', label: 'Price quantity', type: 'number', group: 'Prices' },
            ],
          },
        ],
      },
      answer: ['invent_model_group_item_model_group_id'],
      explanation:
        'The released product inherits its costing method from the item model group shown on the General FastTab. The Price field on Manage costs is a default cost price used, for example, as a fallback for issues, and Latest cost price only controls whether that price is updated automatically; neither chooses a costing method. Remember that an inventory close is required before you change the item model group of an item with transactions.',
      source: U.trCostMethods,
    },

    // ================================================= 1.7.1 Cost groups
    {
      id: 'a5-016',
      kind: 'mcq',
      objectiveId: '1.7.1',
      tier: 1,
      prompt: 'Which two cost group types can be assigned directly to items? (Choose two.)',
      options: ['Direct materials', 'Undefined', 'Direct manufacturing', 'Indirect', 'Direct outsourcing'],
      answer: [0, 1],
      explanation:
        'A Direct materials cost group can be assigned to items, and an Undefined cost group can be assigned to items, cost categories or indirect costs. Direct manufacturing goes on cost categories, Indirect on indirect costs in the costing sheet, and Direct outsourcing on service products used for subcontracting.',
      source: U.costGroups,
    },
    {
      id: 'a5-017',
      kind: 'match',
      objectiveId: '1.7.1',
      tier: 1,
      prompt: 'Match each cost group type to what it can be assigned to.',
      pairs: [
        { left: 'Direct materials', right: 'Items' },
        { left: 'Direct manufacturing', right: 'Cost categories for routing resources and operations' },
        { left: 'Direct outsourcing', right: 'A service product type, to classify subcontracting costs' },
        { left: 'Indirect', right: 'Indirect costs such as surcharges and rates in the costing sheet' },
        { left: 'Undefined', right: 'Items, cost categories or indirect costs' },
      ],
      explanation:
        'The cost group type constrains where a cost group can be used, adds reporting segmentation, and can be used to assign ledger accounts for variances. Undefined is the flexible option that is not specific to anything.',
      source: U.trCostGroups,
    },
    {
      id: 'a5-018',
      kind: 'form',
      objectiveId: '1.7.1',
      tier: 2,
      prompt:
        'Dev creates cost group LAB-MACH for machining labour. It must be assignable to the cost categories used on routing operations. Which field do you set?',
      form: {
        navPath: 'Cost management > Inventory accounting policies setup > Cost groups',
        title: 'Cost groups',
        actions: ['New', 'Delete', 'Posting', 'Related items', 'Related cost categories', 'Related indirect cost nodes'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'invent_cost_group_cost_group', label: 'Cost group', type: 'text', value: 'LAB-MACH' },
              { id: 'invent_cost_group_name', label: 'Name', type: 'text', value: 'Machining labour' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'cost_control_cost_group_type', label: 'Cost group type', type: 'lookup', group: 'Cost control' },
              { id: 'cost_control_cost_group_behavior', label: 'Behavior', type: 'lookup', group: 'Cost control' },
              { id: 'cost_control_type_default', label: 'Default', type: 'toggle', group: 'Cost control' },
            ],
          },
          {
            name: 'Profit',
            fields: [
              { id: 'bomcost_profit_profit_set', label: 'Profit-setting', type: 'lookup' },
              { id: 'bomcost_profit_profit_pct', label: 'Profit percentage', type: 'number' },
            ],
          },
        ],
      },
      answer: ['cost_control_cost_group_type'],
      explanation:
        'Setting Cost group type to Direct manufacturing makes the cost group available for cost categories. Behavior (Fixed or Variable) is for reporting only, Default makes it the fallback for its type, and the Profit tab drives suggested sales prices.',
      source: U.trCostGroups,
    },
    {
      id: 'a5-019',
      kind: 'form',
      objectiveId: '1.7.1',
      tier: 2,
      prompt:
        'Sales wants BOM calculations on quotations to suggest prices with a 35% markup on material when they choose profit setting Profit 1. Where do you enter the 35%?',
      form: {
        navPath: 'Cost management > Inventory accounting policies setup > Cost groups',
        title: 'Cost groups',
        actions: ['New', 'Delete', 'Posting', 'Related items', 'Related cost categories', 'Related indirect cost nodes'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'invent_cost_group_cost_group', label: 'Cost group', type: 'text', value: 'MAT' },
              { id: 'invent_cost_group_name', label: 'Name', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'cost_control_cost_group_type', label: 'Cost group type', type: 'lookup', value: 'Direct materials', group: 'Cost control' },
              { id: 'cost_control_cost_group_behavior', label: 'Behavior', type: 'lookup', group: 'Cost control' },
              { id: 'cost_control_type_default', label: 'Default', type: 'toggle', group: 'Cost control' },
            ],
          },
          {
            name: 'Profit',
            fields: [
              { id: 'bomcost_profit_profit_set', label: 'Profit-setting', type: 'lookup', value: 'Profit 1' },
              { id: 'bomcost_profit_profit_pct', label: 'Profit percentage', type: 'number' },
            ],
          },
        ],
      },
      answer: ['bomcost_profit_profit_pct'],
      explanation:
        'On the Profit tab, each profit setting (Standard, Profit 1, Profit 2, Profit 3) carries its own percentage per cost group; here the Profit 1 line gets 35. The calculation group must use the Cost group sales price model for the percentage to drive the suggested sales price. Behavior and type do not hold markups.',
      source: U.trCostGroups,
    },
    {
      id: 'a5-020',
      kind: 'mcq',
      objectiveId: '1.7.1',
      tier: 2,
      prompt:
        'Housing HSG-10 calculates to material GBP 20, labour GBP 8 and overhead GBP 4. Profit setting Standard is 10% on the material cost group and 50% on the labour and overhead cost groups. What sales price does the BOM calculation suggest?',
      options: ['GBP 40', 'GBP 35.20', 'GBP 48', 'GBP 32'],
      answer: [0],
      explanation:
        'Each cost group adds its own percentage: 20 x 1.10 = 22, 8 x 1.50 = 12 and 4 x 1.50 = 6, so 22 + 12 + 6 = 40. Applying 10% to everything gives 35.20, applying 50% to everything gives 48, and 32 is the cost with no markup.',
      source: U.costGroups,
    },
    {
      id: 'a5-021',
      kind: 'mcq',
      objectiveId: '1.7.1',
      tier: 3,
      prompt:
        'Halcyon\'s auditors want inventory, WIP and COGS for finished goods analysed by material, labour and overhead across all BOM levels in the inventory subledger. Finished goods use standard cost; raw materials use FIFO. What should you tell Dev?',
      options: [
        'Set Cost breakdown to Sub ledger on the Inventory accounting tab of Inventory and warehouse management parameters; the breakdown applies only to the standard cost items.',
        'Set Cost breakdown to Sub ledger; the breakdown will then apply to both the standard cost and FIFO items.',
        'Set the Behavior of every cost group to Fixed so the subledger stores the split.',
        'Cost groups only work on the costing sheet, so the requirement needs a customisation.',
      ],
      answer: [0],
      explanation:
        'Cost breakdown in the subledger, and splitting across multiple levels, apply only to items valued at standard cost. Behavior is purely a reporting attribute, and cost groups are not limited to the costing sheet.',
      source: U.trCostGroups,
    },
    {
      id: 'a5-022',
      kind: 'sequence',
      objectiveId: '1.7.1',
      tier: 2,
      prompt: 'Put the steps to get a cost-plus suggested sales price from a BOM calculation in the correct order.',
      steps: [
        'Create cost groups with the right cost group types and mark a default for each type.',
        'Enter profit-setting percentages on the Profit tab of each cost group.',
        'Assign the cost groups to items, cost categories and indirect costs.',
        'Create a calculation group with the Cost group sales price model and set it as the default calculation group in Inventory and warehouse management parameters.',
        'Run the BOM calculation and select the profit setting, such as Standard.',
      ],
      explanation:
        'Cost groups must exist before they can be assigned or carry percentages. The calculation group (default on parameters, or on the released product) tells the calculation to use the cost group profit settings for the sales price. A calculation group is required to run calculations at all.',
      source: U.bomCalcGroups,
    },

    // ================================================= 1.7.5 Item groups and posting profiles
    {
      id: 'a5-023',
      kind: 'mcq',
      objectiveId: '1.7.5',
      tier: 1,
      prompt: 'What are item groups used for? (Choose two.)',
      options: [
        'Defining sets of ledger accounts for the products in the group.',
        'Reporting detailed financial information by group of products.',
        'Selecting the costing method of the products.',
        'Allowing or blocking negative physical inventory.',
        'Holding the standard cost records of the products.',
      ],
      answer: [0, 1],
      explanation:
        'Item groups define ledger accounts and support financial and other reporting; every legal entity needs at least one. The costing method and negative inventory rules come from the item model group, and standard costs live in costing versions.',
      source: U.trItemGroups,
    },
    {
      id: 'a5-024',
      kind: 'form',
      objectiveId: '1.7.5',
      tier: 2,
      prompt:
        'On the Purchase order tab, posting type Cost of purchased materials invoiced, Dev has set Item code = Group on a new line. In which field does he now choose the item group RAW?',
      form: {
        navPath: 'Inventory management > Setup > Posting > Posting',
        title: 'Posting',
        actions: [],
        tabs: [
          {
            name: 'Purchase order',
            fields: [
              { id: 'ctrl_purch', label: 'Select', type: 'text', value: 'Cost of purchased materials invoiced' },
              { id: 'purch_other_item_code', label: 'Item code', type: 'lookup', value: 'Group' },
              { id: 'ctrl_purch_item_rel', label: 'Item relation', type: 'text' },
              { id: 'purch_category_relation', label: 'Category relation', type: 'lookup' },
              { id: 'ctrl_purch_account_code', label: 'Account code', type: 'lookup' },
              { id: 'ctrl_purch_account_rel', label: 'Account relation', type: 'text' },
              { id: 'ctrl_purch_tax', label: 'Sales tax group', type: 'text' },
              { id: 'purch_account_num', label: 'Main account', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['ctrl_purch_item_rel'],
      explanation:
        'With Item code = Group, the item group goes in Item relation (with Table it would be an item number; with All it stays blank). Category relation is used only when Item code = Category, and Account relation holds a vendor or vendor group when Account code is Table or Group.',
      source: U.invPostingProfiles,
    },
    {
      id: 'a5-025',
      kind: 'sequence',
      objectiveId: '1.7.5',
      tier: 2,
      prompt: 'Put the steps to configure an inventory posting profile line in the correct order.',
      steps: [
        'Open Inventory management > Setup > Posting > Posting.',
        'Select the tab for the transaction type, such as Purchase order.',
        'Select the posting type, such as Purchase expenditure for expense, and select New.',
        'Set Item code and Item relation (or Category relation).',
        'Set Account code and Account relation, and optionally a Sales tax group.',
        'Select the Main account.',
      ],
      explanation:
        'This is the documented order: page, tab, posting type, then the item and account criteria and finally the main account. A blank Sales tax group means the line applies to all tax groups.',
      source: U.invPostingProfiles,
    },
    {
      id: 'a5-026',
      kind: 'match',
      objectiveId: '1.7.5',
      tier: 1,
      prompt: 'Match each posting type to when it is used.',
      pairs: [
        { left: 'Cost of purchased materials received', right: 'Purchase order product receipt is posted (reversed at invoice)' },
        { left: 'Cost of purchased materials invoiced', right: 'Purchase order invoice is posted; the inventory balance sheet account' },
        { left: 'Purchase, accrual', right: 'Product receipt posted with the accrue purchase option enabled' },
        { left: 'Stock variation', right: 'Unit price differs between receipt and invoice, or charges are posted to the item' },
        { left: 'Purchase expenditure for expense', right: 'Receipt or invoice for non-stocked items or procurement categories' },
        { left: 'Price difference for moving average', right: 'Proportional cost difference for moving average items' },
      ],
      explanation:
        'Received postings are physical clearing entries that are reversed when the invoice posts, while invoiced postings are financial. Stock variation replaced the old Charge posting type, and the moving average price difference account sits on the Inventory tab.',
      source: U.poPosting,
    },
    {
      id: 'a5-027',
      kind: 'mcq',
      objectiveId: '1.7.5',
      tier: 2,
      prompt:
        'For a sales order invoice to post its financial transaction to the ledger, which posting types must have main accounts on the Sales order tab? (Choose three.)',
      options: [
        'Cost of units, invoiced',
        'Cost of goods sold, invoiced',
        'Revenue',
        'Purchase, accrual',
        'Stock variation',
      ],
      answer: [0, 1, 2],
      explanation:
        'Sales order invoice posting needs Cost of units invoiced, Cost of goods sold invoiced and Revenue, with Discount optional, and Post financial inventory selected on the item model group. Purchase accrual and Stock variation are purchase-side posting types.',
      source: U.soPosting,
    },
    {
      id: 'a5-028',
      kind: 'bucket',
      objectiveId: '1.7.5',
      tier: 2,
      prompt: 'Sort each posting type onto the tab of the Posting page where you set it up.',
      buckets: ['Sales order', 'Purchase order', 'Inventory'],
      cards: [
        { text: 'Revenue', bucket: 'Sales order' },
        { text: 'Cost of goods sold, invoiced', bucket: 'Sales order' },
        { text: 'Purchase, accrual', bucket: 'Purchase order' },
        { text: 'Cost of purchased materials received', bucket: 'Purchase order' },
        { text: 'Fixed receipt price offset', bucket: 'Purchase order' },
        { text: 'Price difference for moving average', bucket: 'Inventory' },
        { text: 'Cost revaluation for moving average', bucket: 'Inventory' },
      ],
      explanation:
        'Revenue and COGS are sales order postings. Accruals, received materials and the fixed receipt price accounts are on the Purchase order tab. The two moving average accounts are set up on the Inventory tab.',
      source: U.faq,
    },
    {
      id: 'a5-029',
      kind: 'mcq',
      objectiveId: '1.7.5',
      tier: 3,
      prompt:
        'Halcyon processes non-PO vendor invoices for facilities services on the Pending vendor invoices page using procurement categories such as CLEANING and SECURITY. Each category must post to its own expense account. What should you set up?',
      options: [
        'Posting page lines with Item code = Category and the procurement category in Category relation, on the Purchase expenditure for expense posting type.',
        'A separate item group for each service, with the expense account on the item group Purchase order FastTab.',
        'A separate item model group for each category with Post financial inventory cleared.',
        'A cost group of type Direct outsourcing for each category.',
      ],
      answer: [0],
      explanation:
        'Microsoft recommends procurement categories for non-PO invoices, mapped to expense accounts on the inventory posting profile with Item code = Category. Item groups need released products, item model groups do not choose accounts, and cost groups segment manufacturing cost.',
      source: U.poPosting,
    },
    {
      id: 'a5-030',
      kind: 'form',
      objectiveId: '1.7.5',
      tier: 2,
      prompt:
        'All items in item group SPARES should default to the reduced-rate item sales tax group when sold. Which field on the item group do you use?',
      form: {
        navPath: 'Inventory management > Setup > Inventory > Item groups',
        title: 'Item groups',
        actions: ['New', 'Delete', 'Posting', 'Related items'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'invent_item_group_item_group', label: 'Item group', type: 'text', value: 'SPARES' },
              { id: 'invent_item_group_group_name', label: 'Name', type: 'text' },
            ],
          },
          {
            name: 'Sales order',
            fields: [
              { id: 'sales_segmented_entry', label: 'Main account', type: 'lookup' },
            ],
          },
          {
            name: 'Inventory',
            fields: [
              { id: 'invent_segmented_entry', label: 'Main account', type: 'lookup' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'forecast_standard_item_allocate_id', label: 'Default item allocation key', type: 'text', group: 'Forecast' },
              { id: 'purchase_tax_tax_item_group_id_purch', label: 'Item sales tax group', type: 'text', group: 'Purchase tax' },
              { id: 'sales_tax_tax_item_group_id_sales', label: 'Item sales tax group', type: 'text', group: 'Sales tax' },
            ],
          },
        ],
      },
      answer: ['sales_tax_tax_item_group_id_sales'],
      explanation:
        'The Setup FastTab of an item group holds the default item sales tax group for purchases (under Purchase tax) and for sales (under Sales tax), plus the default item allocation key for forecasts. The Sales order and Inventory FastTabs hold main accounts, not tax defaults.',
      source: U.trItemGroups,
    },

    // ================================================= 1.7.2 Costing versions
    {
      id: 'a5-031',
      kind: 'mcq',
      objectiveId: '1.7.2',
      tier: 1,
      prompt: 'Halcyon wants to test the effect of a 15% steel price rise on its product costs without changing any posted costs. Which costing type should the new costing version use?',
      options: ['Planned cost', 'Standard cost', 'Conversion', 'Moving average'],
      answer: [0],
      explanation:
        'Planned cost versions support simulations and do not affect the cost of transactions. Standard cost versions hold costs that are activated and used in postings, Conversion is a dedicated type used by the standard cost conversion process, and Moving average is an inventory model, not a costing type.',
      source: U.faq,
    },
    {
      id: 'a5-032',
      kind: 'form',
      objectiveId: '1.7.2',
      tier: 2,
      prompt:
        'Dev creates costing version 2027-STD-CHANGES to hold only this year\'s cost updates. BOM calculations must use the current active costs for any item not in this version. Which field do you set?',
      form: {
        navPath: 'Cost management > Predetermined cost policies setup > Costing versions',
        title: 'Costing versions',
        actions: ['New', 'Delete', 'Price', 'Item price', 'Cost category price', 'Indirect cost', 'Print', 'Item prices'],
        tabs: [
          {
            name: 'Overview',
            fields: [
              { id: 'costing_version_costing_type', label: 'Costing type', type: 'lookup', value: 'Standard cost' },
              { id: 'costing_version_version_id', label: 'Version', type: 'text', value: '2027-STD-CHANGES' },
              { id: 'costing_version_name', label: 'Name', type: 'text' },
              { id: 'costing_version_blocked', label: 'Block', type: 'lookup' },
              { id: 'costing_version_block_activation', label: 'Block activation', type: 'lookup' },
            ],
          },
          {
            name: 'Recording',
            fields: [
              { id: 'valid_for_default_date', label: 'From date', type: 'date', group: 'Valid for' },
              { id: 'valid_for_invent_site_id', label: 'Site', type: 'text', group: 'Valid for' },
              { id: 'allow_price_types_allow_cost', label: 'Cost price', type: 'toggle', group: 'Allow price type' },
              { id: 'allow_price_types_allow_sales', label: 'Sales price', type: 'toggle', group: 'Allow price type' },
            ],
          },
          {
            name: 'Calculation',
            fields: [
              { id: 'bomcalculation_bomcalc_fall_back', label: 'Fallback principle', type: 'lookup', group: 'BOM calculation' },
              { id: 'bomcalculation_bomfall_back_version', label: 'Fallback costing version', type: 'text', group: 'BOM calculation' },
              { id: 'bomcalculation_bomcalc_explosion_mode', label: 'Explosion mode', type: 'lookup', group: 'BOM calculation' },
            ],
          },
        ],
      },
      answer: ['bomcalculation_bomcalc_fall_back'],
      explanation:
        'Set Fallback principle to Active so the BOM calculation uses current active costs when a record is missing from this version. Fallback costing version is only used with the Costing version fallback. Block and Block activation control maintenance, not where costs are found.',
      source: U.bomCalc,
    },
    {
      id: 'a5-033',
      kind: 'sequence',
      objectiveId: '1.7.2',
      tier: 2,
      prompt: 'Put the steps to update standard costs for purchased items in a second costing version in the correct order.',
      steps: [
        'Create a Standard cost costing version, allow entry of pending costs and block activation.',
        'Enter pending item cost records with the intended from-date on the Item price page.',
        'Review the pending costs, then clear Block activation.',
        'Activate the pending costs from the Activate prices page (or Activate pending price on Item price).',
        'Set Block and Block activation to Yes to prevent further maintenance.',
      ],
      explanation:
        'Blocking activation while costs are entered avoids accidental activation. Activation changes the records from Pending to Active and revalues on-hand inventory. Afterwards both blocking flags stop further changes.',
      source: U.stdUpdatesNonMfg,
    },
    {
      id: 'a5-034',
      kind: 'match',
      objectiveId: '1.7.2',
      tier: 1,
      prompt: 'Match each costing version setting value to its meaning.',
      pairs: [
        { left: 'Fallback principle: None', right: 'Only cost records in this costing version are used' },
        { left: 'Fallback principle: Active', right: 'Missing costs come from current active cost records' },
        { left: 'Fallback principle: Costing version', right: 'Missing costs come from a specified costing version' },
        { left: 'Explosion mode: Multilevel', right: 'Each sub-BOM is recalculated instead of using its current cost' },
        { left: 'Explosion mode: Single level', right: 'Uses the calculated cost of first-level manufactured components' },
        { left: 'Block activation', right: 'Pending costs in the version cannot be activated' },
      ],
      explanation:
        'Fallback tells the BOM calculation where to look for missing costs; explosion mode controls how BOM levels are treated. Standard cost versions with a calculation restriction must use single-level explosion for consistent results.',
      source: U.trCostingVersion,
    },
    {
      id: 'a5-035',
      kind: 'bucket',
      objectiveId: '1.7.2',
      tier: 2,
      prompt: 'Sort each statement into the approach for managing standard cost updates that it describes.',
      buckets: ['One-version approach', 'Two-version approach'],
      cards: [
        { text: 'A single costing version holds original costs and all updates', bucket: 'One-version approach' },
        { text: 'BOM calculations need no fallback', bucket: 'One-version approach' },
        { text: 'Updates are kept in a separate costing version', bucket: 'Two-version approach' },
        { text: 'BOM calculations need a fallback such as Active', bucket: 'Two-version approach' },
        { text: 'The original costing version is not affected by updates', bucket: 'Two-version approach' },
        { text: 'With several update versions, the fallback must be Active', bucket: 'Two-version approach' },
      ],
      explanation:
        'In the one-version approach all active costs sit in one version. The two-version approach clearly separates updates, but because the update version holds only a subset of costs, calculations fall back to the active costs or the original version.',
      source: U.stdUpdates,
    },
    {
      id: 'a5-036',
      kind: 'mcq',
      objectiveId: '1.7.2',
      tier: 3,
      prompt:
        'A planner accidentally activated a standard cost of GBP 3.20 instead of GBP 32.00 for housing HSG-10 this morning. What is the correct fix?',
      options: [
        'Enter and activate a new pending cost record of GBP 32.00; the most recent activation is used.',
        'Deactivate the wrong cost record on the Item price page.',
        'Delete the wrong active cost record and reactivate the previous one.',
        'Set Block activation to Yes on the costing version to undo the activation.',
      ],
      answer: [0],
      explanation:
        'An activated cost cannot be deactivated or deleted. You fix it by activating a new, correct cost; if two costs are activated on the same day, the most recent one is used. Block activation only stops future activations.',
      source: U.faq,
    },
    {
      id: 'a5-037',
      kind: 'mcq',
      objectiveId: '1.7.2',
      tier: 3,
      prompt:
        'Halcyon uses one costing version per quarter for standard cost updates (2027-Q1, 2027-Q2 and so on) on top of the original 2027-STD version. Which fallback should the update versions use for BOM calculations?',
      options: [
        'Active, because the active costs are spread over several costing versions.',
        'Costing version, pointing at 2027-STD.',
        'None, because each version contains everything it needs.',
        'Costing version, pointing at the previous quarter.',
      ],
      answer: [0],
      explanation:
        'When more than one additional costing version is used, the fallback must be the active costs, because no single version holds all the current costs. Pointing at 2027-STD would ignore earlier quarterly updates, and None would fail for any item not re-entered in the quarter.',
      source: U.stdUpdates,
    },

    // ================================================= 1.7.6 Recalculation, closing and adjustment
    {
      id: 'a5-038',
      kind: 'mcq',
      objectiveId: '1.7.6',
      tier: 1,
      prompt: 'Halcyon runs inventory close for the period ending 31 January. What happens if a user then tries to post an inventory transaction dated 20 January?',
      options: [
        'The posting is blocked unless the January close is reversed.',
        'The posting is allowed and settled in the next close.',
        'The posting is allowed, but only for items that use moving average.',
        'The posting is automatically redated to 1 February.',
      ],
      answer: [0],
      explanation:
        'After an inventory close you can no longer post in the period up to the closing date unless you reverse the completed close. Recalculation, by contrast, does not restrict posting.',
      source: U.inventoryClose,
    },
    {
      id: 'a5-039',
      kind: 'bucket',
      objectiveId: '1.7.6',
      tier: 2,
      prompt: 'Sort each statement into the process it describes.',
      buckets: ['Inventory close', 'Inventory recalculation'],
      cards: [
        { text: 'Settles issue transactions to receipt transactions', bucket: 'Inventory close' },
        { text: 'Prevents further posting in the period', bucket: 'Inventory close' },
        { text: 'Required before changing an item model group or archiving transactions', bucket: 'Inventory close' },
        { text: 'Adjusts transactions without settling them', bucket: 'Inventory recalculation' },
        { text: 'Optional and can run daily or weekly', bucket: 'Inventory recalculation' },
        { text: 'Leaves the period open for posting', bucket: 'Inventory recalculation' },
      ],
      explanation:
        'Close matches and settles transactions, closes the period and is mandatory before changing item model groups or archiving. Recalculation only adjusts costs mid-period, is optional and does not restrict posting. Recalculations dated after a later close are cancelled automatically.',
      source: U.faq,
    },
    {
      id: 'a5-040',
      kind: 'mcq',
      objectiveId: '1.7.6',
      tier: 2,
      prompt:
        'Steel bar SB-30 (FIFO) receives 10 units at GBP 20 on 1 March and 10 units at GBP 26 on 6 March, both invoiced. On 15 March 5 units are issued at the running average. What adjustment does the inventory close as of 31 March post to the issue?',
      options: ['GBP -15', 'GBP +15', 'GBP -30', 'No adjustment'],
      answer: [0],
      explanation:
        'The running average at issue was (200 + 260) / 20 = 23, so the issue posted at 5 x 23 = 115. FIFO settles it against the 1 March receipt at 20, so the true cost is 100 and the close adjusts by -15. GBP -30 would be the full spread to 26, and no adjustment would only apply if the running average equalled the FIFO cost.',
      source: U.trClosing,
    },
    {
      id: 'a5-041',
      kind: 'sequence',
      objectiveId: '1.7.6',
      tier: 2,
      prompt: 'Put Dev\'s month-end inventory close routine in the correct order.',
      steps: [
        'Make sure vendor invoices for the period\'s receipts are posted (receipts updated financially).',
        'Run the Check open quantities report to find issues that can\'t be settled.',
        'Run inventory close as of the period end date on the Closing and adjustment page, ideally off-peak.',
        'Review the close log and message center warnings about unsettled transactions.',
        'On the Overview tab, select the close and use Details > Voucher to review the ledger voucher.',
      ],
      explanation:
        'Financially updating receipts and checking open quantities first reduces unsettled issues. After the close, warnings indicate where the unit cost might be wrong, and the voucher shows the ledger adjustments posted to the original transaction accounts.',
      source: U.inventoryClose,
    },
    {
      id: 'a5-042',
      kind: 'sequence',
      objectiveId: '1.7.6',
      tier: 3,
      prompt:
        'Inventory is closed for January and February. A January receipt was posted with the wrong cost and must be corrected in January. Put the steps in the correct order.',
      steps: [
        'Reverse the February inventory close.',
        'Reverse the January inventory close.',
        'Post the correction dated in January.',
        'Run the January inventory close again.',
        'Run the February inventory close again.',
      ],
      explanation:
        'Only the last closed inventory period can be reopened, so earlier closes are reversed one at a time starting with the most recent. Once January is open you can post the correction, then close the periods again in date order.',
      source: U.inventoryClose,
    },
    {
      id: 'a5-043',
      kind: 'match',
      objectiveId: '1.7.6',
      tier: 1,
      prompt: 'Match each Closing and adjustment function to what it does.',
      pairs: [
        { left: 'Inventory close', right: 'Settles issues to receipts and closes the period' },
        { left: 'Recalculation', right: 'Adjusts issue costs mid-period without settling' },
        { left: 'On-hand adjustment', right: 'Revalues open on-hand quantities, posted on the last closing date' },
        { left: 'Transaction adjustment', right: 'Corrects a transaction cost, such as a wrong receipt, before close' },
        { left: 'Reverse', right: 'Posts opposite entries to a close voucher and reopens the period' },
        { left: 'Pre-closing', right: 'Finalises non-financial transfers so the close can ignore them' },
      ],
      explanation:
        'On-hand adjustments are run after a close (dated on the last close date), while transaction adjustments are used before a close settles the transaction. Reverse and cancel refer to the same operation.',
      source: U.faq,
    },
    {
      id: 'a5-044',
      kind: 'form',
      objectiveId: '1.7.6',
      tier: 2,
      prompt:
        'After the March close, 15 units of SB-30 remain on hand. Dev wants to revalue them to GBP 28 each. On the Closing and adjustment page, with the March close selected, which action do you use (it sits under the Adjustment menu)?',
      form: {
        navPath: 'Inventory management > Periodic tasks > Closing and adjustment',
        title: 'Closing and adjustment',
        actions: ['Close inventory', 'Cancellation', 'On-hand', 'Transactions', 'Recalculation', 'Voucher'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'ctrl_active_all', label: 'Active/All', type: 'lookup' },
            ],
          },
          {
            name: 'Overview',
            fields: [
              { id: 'invent_closing_trans_date', label: 'Date', type: 'date', value: '3/31/2027' },
              { id: 'invent_closing_voucher', label: 'Voucher', type: 'text' },
              { id: 'invent_closing_adjustment_type', label: 'Type', type: 'lookup', value: 'Closing' },
              { id: 'invent_closing_executed', label: 'Executed', type: 'date' },
              { id: 'invent_closing_cancellation', label: 'Cancellation', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['action:On-hand'],
      explanation:
        'Adjustment > On-hand opens Adjustment of on-hand inventory, which changes the value of open quantities after a close; the posting date is the last closing date and cannot be changed. Adjustment > Transactions adjusts individual transactions, Recalculation adjusts issues without closing, and Cancellation reverses a close.',
      source: U.trClosing,
    },
    {
      id: 'a5-045',
      kind: 'mcq',
      objectiveId: '1.7.6',
      tier: 3,
      prompt:
        'In April Halcyon moved item group RAW to a new inventory account. The May inventory close then adjusts the cost of a sales order that was invoiced in March. Which accounts does the adjustment post to?',
      options: [
        'The ledger accounts used by the original March sales order transaction.',
        'The new accounts now assigned to item group RAW.',
        'A suspense account until the user chooses the account.',
        'The close fails until the item group accounts are changed back.',
      ],
      answer: [0],
      explanation:
        'Ledger accounts updated by close, recalculation and adjustments are linked to the original inventory transaction, so the settlement or adjustment amount posts to the original accounts even if the item group accounts have changed since.',
      source: U.inventoryClose,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Cost of goods sold (COGS)', definition: 'The cost of inventory that has been sold or consumed, moved from the inventory asset to an expense on the profit and loss statement.', objectiveId: '1.7.3', url: U.trCostMethods },
    { term: 'Inventory model', definition: 'The item model group field that sets the costing method: FIFO, LIFO, LIFO date, Weighted avg., Weighted avg. date, Standard cost or Moving average.', objectiveId: '1.7.3', url: U.trInvPolicies },
    { term: 'Running average cost price', definition: 'The estimated cost used for issues of periodic-method items before inventory close settles them.', objectiveId: '1.7.3', url: U.runningAvg },
    { term: 'Moving average', definition: 'A perpetual costing method that recalculates average cost at each receipt. No settlements, no marking, no backdated cost adjustments.', objectiveId: '1.7.3', url: U.movingAvg },
    { term: 'Marking', definition: 'Linking an issue to a specific receipt so inventory close uses that receipt cost. Not available manually for standard cost or moving average.', objectiveId: '1.7.3', url: U.faq },
    { term: 'Item model group', definition: 'A set of inventory and costing policies (stocking, costing method, ledger posting, negative inventory, workflow, reservation) shared by released products.', objectiveId: '1.7.4', url: U.trItemGroups },
    { term: 'Stocked product', definition: 'Item model group setting that makes the system keep inventory transactions for the product. Cleared for items that are simply expensed.', objectiveId: '1.7.4', url: U.faq },
    { term: 'Include physical value', definition: 'Item model group setting that includes received but not yet invoiced transactions in the running average cost price.', objectiveId: '1.7.4', url: U.includePhysical },
    { term: 'Fixed receipt price', definition: 'Item model group option that values receipts at a fixed cost and posts differences to fixed receipt price profit or loss accounts.', objectiveId: '1.7.4', url: U.poPosting },
    { term: 'Physical negative inventory', definition: 'Item model group setting that allows items to be issued when recorded physical stock is insufficient.', objectiveId: '1.7.4', url: U.trInvPolicies },
    { term: 'Item group', definition: 'A classification of products that defines ledger accounts and supports financial reporting. Every legal entity needs at least one.', objectiveId: '1.7.5', url: U.trItemGroups },
    { term: 'Inventory posting profile', definition: 'The Posting page setup that maps posting types, by item code and account code, to main accounts for inventory transactions.', objectiveId: '1.7.5', url: U.invPostingProfiles },
    { term: 'Physical and financial voucher', definition: 'The ledger entries created when an inventory transaction is physically updated (receipt or packing slip) and financially updated (invoice).', objectiveId: '1.7.5', url: U.invPostingProfiles },
    { term: 'Stock variation', definition: 'Purchase posting type used for unit price differences between receipt and invoice and for charges on items. Replaces the old Charge posting type.', objectiveId: '1.7.5', url: U.poPosting },
    { term: 'Cost group', definition: 'A segment of a manufactured item\'s calculated cost, such as material, labour or overhead, used for analysis, overhead rules and suggested sales prices.', objectiveId: '1.7.1', url: U.costGroups },
    { term: 'Cost group type', definition: 'Required classification of a cost group: Direct materials, Direct manufacturing, Direct outsourcing, Indirect or Undefined.', objectiveId: '1.7.1', url: U.costGroups },
    { term: 'Profit-setting', definition: 'Percentages (Standard, Profit 1, 2, 3) on a cost group\'s Profit tab used to calculate a suggested cost-plus sales price.', objectiveId: '1.7.1', url: U.trCostGroups },
    { term: 'Costing version', definition: 'A container of cost records for items, cost categories and indirect costs, with costing type Standard cost or Planned cost.', objectiveId: '1.7.2', url: U.costingVersions },
    { term: 'Pending and active cost', definition: 'A new cost record is Pending; activating it makes it Active, effective from the activation date. Active costs cannot be deleted.', objectiveId: '1.7.2', url: U.costingVersions },
    { term: 'Fallback principle', definition: 'Costing version policy telling BOM calculations where to find missing costs: None, Active, or a specified Costing version.', objectiveId: '1.7.2', url: U.bomCalc },
    { term: 'Inventory close', definition: 'Periodic process that settles issues to receipts using the item model group method, adjusts the ledger and closes the period.', objectiveId: '1.7.6', url: U.inventoryClose },
    { term: 'Inventory recalculation', definition: 'Optional process that adjusts issue costs without settling them and without closing the period.', objectiveId: '1.7.6', url: U.inventoryClose },
    { term: 'On-hand adjustment', definition: 'Adjustment that revalues open on-hand quantities after an inventory close, posted on the last closing date.', objectiveId: '1.7.6', url: U.trClosing },
  ],
};

export default pack;
