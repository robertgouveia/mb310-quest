// Act 8 - Purchasing & Expenses (MB-310 objectives 3.1.1-3.1.12 and 3.2.1-3.2.2)
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const AP = 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable';
const TR = 'https://learn.microsoft.com/en-us/training/modules';
const EXP = 'https://learn.microsoft.com/en-us/dynamics365/project-operations/expense';

const U = {
  // vendors, posting profiles, shared vendors
  postingProfiles: `${AP}/vendor-posting-profiles`,
  trVendorGroups: `${TR}/configure-accounts-payable-dyn365-finance/6-vendor-groups`,
  trCreateVendors: `${TR}/configure-accounts-payable-dyn365-finance/8-create-vendors`,
  vendorCopy: `${AP}/vendor-copy`,
  vendorAccounts: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/set-up-vendor-accounts',
  postingOverview: 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/pstg-prfles-ovrvw',
  // bank accounts and approvals
  trBankApprovals: `${TR}/configure-accounts-payable-dyn365-finance/bank-accounts-approvals-vendors`,
  bankWorkflow: `${AP}/vendor-bank-account-workflow`,
  vendorWorkflow: `${AP}/vendor-workflow`,
  // matching
  matchingOverview: `${AP}/accounts-payable-invoice-matching`,
  matchingSetup: `${AP}/tasks/set-up-accounts-payable-invoice-matching-validation`,
  threeWay: `${AP}/three-way-matching-policies`,
  invoicePolicies: 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/tasks/set-up-vendor-invoice-policies',
  // PO invoices, credit memos, prepayments
  trPoInvoices: `${TR}/purchase-order-invoices-finance/process-purchase-orders-invoices`,
  trCreditMemos: `${TR}/purchase-order-invoices-finance/accounts-payable-credit-memos`,
  prepayments: `${AP}/prepayments-invoices-vs-prepayments`,
  // automation
  autoOverview: `${AP}/auto-vendr-invc-process`,
  autoSetup: `${AP}/vnd-invoice-set-up-options`,
  autoSubmit: `${AP}/submit-invoice-workflow-automatically`,
  autoPrepay: `${AP}/apply-prepymnts-overview`,
  // invoice journals, voyage cost
  trInvoiceTypes: `${TR}/purchase-order-invoices-finance/invoice-types`,
  landedOverview: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/landed-cost/landed-cost-overview',
  landedParams: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/landed-cost/landed-cost-parameters',
  landedCostTypes: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/landed-cost/costing-parameters-setup',
  landedEntities: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/landed-cost/landed-cost-entities-vendor-invoices',
  // charges
  trCharges: `${TR}/configure-accounts-payable-dyn365-finance/10-ap-charges`,
  chargesCodes: 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/create-charges-codes',
  autoCharges: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/automatic-charges-allocation',
  // recurring
  recurring: `${AP}/recurring-invoice`,
  trRecurring: `${TR}/purchase-order-invoices-finance/periodically-recurring-invoices`,
  // payment methods and payments
  trMethodOfPayment: `${TR}/configure-accounts-payable-dyn365-finance/9-method-payment`,
  vendorPayment: 'https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/tasks/vendor-payment-overview',
  centralizedSetup: 'https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/set-up-centralized-payments',
  centralizedAp: `${AP}/centralized-payments-accounts-payable`,
  centralizedSettle: 'https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/settlement-overview-centralized-payments',
  // revaluation
  reval: 'https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/foreign-currency-revaluation-accounts-payable-accounts-receivable',
  revalProfile: 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/currency-revalue-posting-profile',
  // expense management
  trExpCategories: `${TR}/get-started-expense-management/9-expense-categories`,
  trExpPaymentMethods: `${TR}/get-started-expense-management/6-payment-methods`,
  trExpParams: `${TR}/set-up-configure-expense-management/03-parameters`,
  trPolicies: `${TR}/set-up-configure-expense-management/05-policies-per-diem-rules`,
  trMileage: `${TR}/set-up-configure-expense-management/set-up-mileage-expense`,
  trIcExpenses: `${TR}/set-up-configure-expense-management/06-intercompany-expenses`,
  trPersonal: `${TR}/set-up-configure-expense-management/07-personal-expenses`,
  perDiem: `${EXP}/per-diem-expenses`,
  trCreateReport: `${TR}/create-process-expense-reports/02-create-expense-report`,
  trIcReport: `${TR}/create-process-expense-reports/03-intercompany`,
  trItemize: `${TR}/create-process-expense-reports/04-itemize-by-line`,
  trSubmit: `${TR}/create-process-expense-reports/08-submit-to-workflow`,
  trPostReport: `${TR}/create-process-expense-reports/11-post-report`,
  expWorkflows: `${EXP}/set-up-workflows`,
  cashAdvance: `${EXP}/cash-advance`,
  postExpense: `${EXP}/posting-expense-reports`,
};

const pack: ContentPack = {
  actId: 'a8',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a8m1
    {
      missionId: 'a8m1',
      story:
        "Hannah Novak, AP lead: \"Our vendor list is a mess. The same steel supplier exists three times, the German plant set up its own copy, and last month someone changed a supplier's bank details after a phishing email and we nearly paid a fraudster. I need clean vendor groups, posting that lands on the right payables account, and nobody touching bank details without a second pair of eyes.\"",
      concepts: [
        {
          heading: 'Accounting basics: what accounts payable is',
          body:
            "When Halcyon buys on credit, it receives goods now and pays later. Until it pays, it owes the supplier money. That debt is a liability called accounts payable (AP).\n\n- Posting a vendor invoice credits the AP account (the debt goes up) and debits an expense, inventory or asset.\n- Paying the vendor debits AP (the debt goes down) and credits the bank.\n\nIn D365 each supplier is a vendor record. Every vendor transaction lands in the vendor subledger and also posts a summary line to an AP main account in the general ledger.",
        },
        {
          heading: 'Vendor groups and vendors',
          body:
            "Set up vendor groups at Accounts payable > Vendors > Vendor groups. You need at least one, because every new vendor must have a group.\n\n- Groups carry defaults such as terms of payment, and drive posting and trade statistics per group.\n- Create vendors at Accounts payable > Vendors > All vendors. Defaults on the vendor (method of payment, bank account, sales tax group) flow onto every transaction but can be overridden.\n- The Credit limit field is always in the accounting currency.\n- Vendor holds (Vendor tab > On hold): No, Invoice, All, Payment, Requisition, Purchase order, Never.\n- One-time vendors copy all base data from the default vendor named on Accounts payable parameters.",
        },
        {
          heading: 'Vendor posting profiles',
          body:
            "A vendor posting profile (Accounts payable > Setup > Vendor posting profiles) decides which ledger accounts vendor transactions hit.\n\n- Setup FastTab: Account code Table (one vendor), Group (vendor group) or All, plus Summary account (the AP trade account), Sales tax prepayments, Arrival and Offset account (used by the invoice register).\n- Search order: Table, then Group, then All. The most specific match wins.\n- Table restrictions FastTab: Settlement (automatic settlement), Cancel and Close.\n- The default profile is set on Accounts payable parameters, Ledger and sales tax tab. A separate profile can be used for prepayments.\n\nGotcha: Microsoft recommends Table only for exceptions, not as your main method.",
        },
        {
          heading: 'Shared vendors across legal entities',
          body:
            "The global address book stores each supplier once as a party. The vendor account in each legal entity is a role that points to that party.\n\n- Add vendor to another legal entity: makes an existing vendor available in another company. You choose a vendor group, currency and hold status for the new company.\n- Merge records on the Global address book links separate vendor accounts to one party, so the address is maintained once.\n- Shared number sequences let you copy a vendor to another legal entity with the same vendor ID. A vendor group number sequence, if set, is used first.\n- Same party ID is also what lets centralized payments pay one supplier's invoices across companies.",
        },
        {
          heading: 'Bank account approvals and vendor change approvals',
          body:
            "Two workflows protect sensitive vendor data, both set on Accounts payable parameters, General tab.\n\n- Vendor bank account approval FastTab: Bank account approval (create), Bank account approval (update), Data entity behavior (update) and an IsEnabled checkbox per protected field. Requires the Vendor bank account change proposal workflow feature.\n- Vendor approval FastTab: Enable vendor approvals, Data entity behavior and an Enable checkbox per vendor field.\n- Data entity behavior options: Allow changes without approval, Reject changes, Create change proposals.\n- Edits to protected fields become Proposed changes; the user selects Workflow > Submit. Values change only after final approval.\n- Bank account Review status: Draft, Approved, Approved changes not submitted, Approved pending changes.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon vendor setup',
        body:
          "Hannah creates vendor groups DOM-UK (domestic suppliers, 30 days), FOREIGN (overseas, 60 days) and INTERCO (Halcyon subsidiaries).\n\nPosting profile GEN has three lines:\n- All: summary account 200100 Trade payables.\n- Group FOREIGN: summary account 200150 Foreign trade payables.\n- Table V-0099 (a disputed supplier): summary account 200190.\n\nAn invoice from V-0099 (group FOREIGN) uses 200190, because Table beats Group.\n\nSteel supplier Kessler Stahl exists in HAL UK. The German plant uses Add vendor to another legal entity, so both companies share one party. Bank account approval (create) and (update) are Yes, with IBAN and SWIFT code marked IsEnabled, so any change waits for the AP manager.",
      },
      learnLinks: [
        { title: 'Training: Create vendor groups', url: U.trVendorGroups },
        { title: 'Training: Create vendors', url: U.trCreateVendors },
        { title: 'Vendor posting profiles', url: U.postingProfiles },
        { title: 'Set up vendor accounts (vendors in different legal entities)', url: U.vendorAccounts },
        { title: 'Copy vendors by using shared number sequences', url: U.vendorCopy },
        { title: 'Training: Set up bank accounts and bank account approvals for vendors', url: U.trBankApprovals },
        { title: 'Vendor bank account workflow', url: U.bankWorkflow },
        { title: 'Vendor workflow', url: U.vendorWorkflow },
      ],
    },
    // ------------------------------------------------------------ a8m2
    {
      missionId: 'a8m2',
      story:
        "Hannah Novak: \"We pay invoices for goods that never arrived and prices that nobody agreed. Suppliers bill us twice for the same order line. And the scanning service now sends us hundreds of invoices a day as data files, which the team still keys in and pushes to approval by hand. Make the system check invoices against orders and receipts, and let clean invoices flow through on their own.\"",
      concepts: [
        {
          heading: 'Accounting basics: why we match',
          body:
            "A purchase order (PO) is what you agreed to buy. A product receipt proves what arrived. A vendor invoice is what the supplier says you owe.\n\nMatching compares these documents before you pay:\n- Two-way matching: invoice versus PO. Did they charge the agreed price?\n- Three-way matching: invoice versus PO versus product receipt. Did they charge the agreed price, for quantities we actually received?\n\nDifferences are matching discrepancies. If a discrepancy exceeds your tolerance, D365 shows a match variance icon on the vendor invoice and the Invoice matching details page.",
        },
        {
          heading: 'Invoice matching setup',
          body:
            "Accounts payable > Setup > Accounts payable parameters, Invoice validation tab:\n\n- Enable invoice matching validation, then Post invoice with discrepancies: Allow with warning or Require approval. Use Allow with warning together with workflow to avoid double approval.\n- Line matching policy: Not required, Two-way matching or Three-way matching (legal entity default).\n- Allow matching policy override, then the Matching policy page. Hierarchy: Item and vendor, Item, Vendor, Legal entity.\n- Match invoice totals with an Invoice totals tolerance percentage (vendor overrides on Invoice totals tolerances).\n- Match price totals (None, Percentage, Amount, Percentage and amount) for many invoices against one PO line.\n- Match charges.\n\nGotcha: the default price tolerance is 0%; set Price tolerances.",
        },
        {
          heading: 'Invoice matching types compared',
          body:
            "- Invoice totals matching: compares six totals (Subtotal, Total discount, Charges, Sales taxes, Round off, Invoice amount). Least detail, least staff time.\n- Two-way and three-way matching always compare the net unit price. Three-way also compares invoice quantity with matched product receipt quantity.\n- Price totals matching: not-to-exceed check of (unit price x quantity) + line charges - line discounts across all invoices for a PO line. Percentage compares in transaction currency; Amount compares in accounting currency.\n- Charges matching: invoice charges against PO charges.\n\nVendor invoice policies (Accounts payable > Policy setup) add other rule-based checks. They do NOT apply to the invoice register or invoice journal.",
        },
        {
          heading: 'PO invoices and credit memos',
          body:
            "From a PO select Invoice > Generate > Invoice. The invoice copies quantities and prices from the order and is a Pending vendor invoice until posted, then an Open vendor invoice until paid. Matching is only available for PO-based invoices, not invoice journals.\n\nA posted invoice can't be edited; you raise a credit memo instead. From the PO, Purchase > Credit note > Credit note opens Create credit note, with options such as Quantity factor, Invert sign, Copy charges, Recalculate price, Copy precisely and Delete purchase lines. Credit lines have negative quantity and produce a credit note when invoiced.\n\nPro forma runs the invoice without posting anything.",
        },
        {
          heading: 'Prepayments: two different tools',
          body:
            "- Prepayment invoice (on the PO): Purchase tab > Prepayment defines one fixed amount or percentage. Record it with Invoice tab > Prepayment invoice, pay it, then apply it to the final invoice. Uses the Prepayment posting type on the Inventory posting page, Purchase order tab. Prepayment application policy (Automatic or Notification) controls application.\n- Prepayment (payment journal): mark a payment as a prepayment, which posts to the prepayment posting profile and can calculate tax.\n\nGotchas: only ONE prepayment definition per PO; you can't change quantities on a prepayment invoice; after applying to a standard invoice the payment settlement can't be reversed.",
        },
        {
          heading: 'Vendor invoice automation',
          body:
            "Accounts payable parameters, Vendor invoice automation tab:\n\n- Automatically submit imported invoices to workflow: needs an active vendor invoice workflow. Include an automated posting task for touchless processing.\n- Check match product receipt status before workflow submission.\n- Automatically match product receipts to invoice lines (three-way lines only) and Number of times to attempt automatic matching.\n- Automatically apply prepayment for imported invoices and Block follow-up automation process in case of prepayment application failure.\n\nImported invoices get Include in automated processing = Yes and can't be edited until excluded. Background jobs run Hourly or Daily (System administration > Setup > Process automations). Automation doesn't cover the invoice journal or invoice register.",
        },
      ],
      example: {
        heading: 'Worked example: a price variance',
        body:
          "Halcyon orders 1,000 bearings at GBP 1.00 from Kessler Stahl. The price tolerance for the bearing item group is 5%, and the Line matching policy is Three-way matching.\n\n- Product receipt: 1,000 received.\n- Invoice: 1,000 at GBP 1.10.\n\nVariance = (1.10 - 1.00) / 1.00 = 10%. That exceeds 5%, so the unit price match fails. A price of GBP 1.05 would have passed.\n\nBecause Post invoice with discrepancies = Require approval, someone must set Approve posting with matching discrepancies on Invoice matching details before the invoice can post. Quantity matches (1,000 = 1,000), so only the price is flagged.",
      },
      learnLinks: [
        { title: 'Accounts payable invoice matching overview', url: U.matchingOverview },
        { title: 'Set up Accounts payable invoice matching validation', url: U.matchingSetup },
        { title: 'Three-way matching policies', url: U.threeWay },
        { title: 'Set up vendor invoice policies', url: U.invoicePolicies },
        { title: 'Training: Process purchase orders and purchase order invoices', url: U.trPoInvoices },
        { title: 'Training: Process accounts payable credit memos', url: U.trCreditMemos },
        { title: 'Prepayment invoices vs. prepayments', url: U.prepayments },
        { title: 'Automated vendor invoicing processes overview', url: U.autoOverview },
        { title: 'Set up options for vendor invoice automation', url: U.autoSetup },
      ],
    },
    // ------------------------------------------------------------ a8m3
    {
      missionId: 'a8m3',
      story:
        "Hannah Novak: \"Not every bill comes with a purchase order. Rent, cleaning, the shipping line's freight bill for our containers from Asia: they all get keyed differently by different people. Suppliers also add freight and insurance on top of the goods, and we never know where that cost should land. And the same office rent invoice arrives every month like clockwork.\"",
      concepts: [
        {
          heading: 'Three ways to record non-PO invoices',
          body:
            "- Invoice register (Accounts payable > Invoices > Invoice register): pre-registers invoices on arrival. Posting moves them to the Arrival and Offset accounts from the vendor posting profile and into the Invoice pool, each with an approver.\n- Invoice approval journal: approved invoices are pulled from the pool. Posting reverses the pending entries and moves the debt to the vendor summary account.\n- Invoice journal (Accounts payable > Invoices > Invoice journal): enter and post directly; the user entering lines is the approver. Typical for expensed, non-stocked costs without a PO.\n\nPosting options on the register: Post, and Post and transfer (lines with errors move to a new journal).",
        },
        {
          heading: 'Voyage cost through the invoice journal',
          body:
            "Landed cost (Supply Chain Management) tracks voyages: shipments of PO lines in containers, with costs such as freight, duty and insurance.\n\n- Estimated landed costs post with the PO invoice, crediting a clearing account per cost type code.\n- The actual cost arrives on the freight forwarder's bill. You enter it in the vendor invoice journal and link it with Functions > Select voyage costs.\n- Posting the journal posts actual costs, clears the clearing account and adjusts inventory; differences go to variance accounts under standard or moving average costing.\n- Block manual posting to clearing account (Landed cost parameters) stops journal lines hitting the clearing account without a voyage link.",
        },
        {
          heading: 'Accounts payable charges',
          body:
            "Charges are amounts beyond the item price, such as freight or insurance.\n\n- Charges code (Accounts payable > Charges setup > Charges code): Posting FastTab with Debit and Credit Type. Credit Customer/Vendor adds the charge to the vendor balance. Debit Item adds it to item cost; Debit Ledger account expenses it.\n- Maximum amount validates vendor invoice charges when invoice matching validation is on. Compare purchase order and invoice values enables charges comparison.\n- Automatic charges: Level Header or Line; Account code and Item code Table, Group or All; Category Fixed, Pcs., Percent, Intercompany percent or External.\n- Pcs. and Intercompany percent work only on lines. From amount and To amount give tiered header charges.",
        },
        {
          heading: 'Applying charges to an invoice',
          body:
            "Charges can be on the PO header or lines and flow to the pending vendor invoice, or be added on the invoice itself at header or line level before posting.\n\n- Vendor charges groups and Item charge groups let one auto charge cover many vendors or items.\n- Find auto charges for header / line on Procurement and sourcing parameters controls automatic application on POs.\n- Allocate charges spreads a fixed header charge to lines by Net amount, Quantity or Per line.\n- Match charges on the Invoice validation tab compares invoice charges with PO charges.\n\nGotcha: if the charge must be part of inventory cost, the debit type must be Item.",
        },
        {
          heading: 'Recurring vendor invoices',
          body:
            "For the same services, quantity and price every period (rent, maintenance contracts).\n\n1. Turn on Enable AP recurring invoice in Feature management and make sure a number sequence exists.\n2. Accounts payable > Invoices > Recurring invoices > Vendor invoice templates: header (posting profile, method of payment, dimensions) and invoice lines. You can also save a pending invoice as a template.\n3. On the vendor, add the template with start date, optional end date, frequency and optional maximum billing amount. A vendor can have several templates.\n4. Generate vendor recurring invoices: choose invoice date and template. Each run gets one recurrence ID.\n5. Post pending vendor recurring invoices. With workflow, Submit first.",
        },
      ],
      example: {
        heading: 'Worked example: freight on a container',
        body:
          "A voyage brings two containers of motors to HAL UK. The FREIGHT cost type estimates GBP 2.00 per motor for 1,000 motors.\n\n- PO invoice posts: inventory includes GBP 2,000 estimated freight; clearing account 145100 Freight clearing is credited GBP 2,000.\n- The shipping line's bill arrives for GBP 2,500. Hannah enters it in the vendor invoice journal, uses Select voyage costs to link it to the voyage, and posts.\n- Clearing account is debited GBP 2,000 (now zero). The extra GBP 500 (GBP 0.50 per motor) adjusts inventory or goes to the variance account.\n\nSeparately, the GBP 4,000 monthly office rent runs from template RENT-HQ, frequency Monthly, linked to vendor V-0510.",
      },
      learnLinks: [
        { title: 'Training: Invoice types in Accounts payable', url: U.trInvoiceTypes },
        { title: 'Landed cost module overview', url: U.landedOverview },
        { title: 'Landed cost parameters setup', url: U.landedParams },
        { title: 'Costing parameter values setup (cost type codes)', url: U.landedCostTypes },
        { title: 'Training: Configure accounts payable charges', url: U.trCharges },
        { title: 'Create charges codes', url: U.chargesCodes },
        { title: 'Automatic application of charges', url: U.autoCharges },
        { title: 'Recurring vendor invoices', url: U.recurring },
        { title: 'Training: Periodically recurring invoices', url: U.trRecurring },
      ],
    },
    // ------------------------------------------------------------ a8m4
    {
      missionId: 'a8m4',
      story:
        "Hannah Novak: \"Suppliers are threatening to stop deliveries because we pay late, pay twice, or pay to the wrong bank. Each Halcyon company runs its own payment run, so the same supplier gets three separate transfers a week. Our euro and dollar invoices also sit on the books at last quarter's exchange rate. I want one weekly pay run from the UK and correct balances at month end.\"",
      concepts: [
        {
          heading: 'Methods of payment',
          body:
            "Accounts payable > Payment setup > Methods of payment defines how Halcyon pays: check, electronic payment, and so on. Methods can be assigned to vendors, journals and POs.\n\n- Period: Invoice (one payment per invoice), Date (same due date), Week (same week), Total (all invoices for the vendor in one payment).\n- Grace period: days added to the cash discount or due date.\n- Payment type: Other, Check, Electronic payment (runs bank validations), Promissory note.\n- Allow copies of payments: print non-negotiable copies.\n- Account type and Payment account: the default bank the payment comes from.\n- File formats FastTab: Export format, Return format, Remittance format, or Generic electronic reporting with an Export format configuration.",
        },
        {
          heading: 'Vendor payments and the payment proposal',
          body:
            "Accounts payable > Payments > Vendor payment journal > Lines.\n\n1. Payment proposal > Create payment proposal: select invoices by due date, cash discount or both, with Records to include filters (for example by method of payment).\n2. Review, then Create payments.\n3. Add one-off payments with New and Settle transactions.\n4. Generate payments: one method of payment and bank account at a time; checks or an electronic file.\n5. Post.\n\nThe vendor's default bank account (Payment FastTab, Bank account) is used for electronic payments. Without it, generating the file fails.",
        },
        {
          heading: 'Centralized payments',
          body:
            "One legal entity pays on behalf of others. Settlement creates due-to and due-from entries automatically.\n\n- Organization hierarchy with purpose Centralized payments (its shape doesn't matter).\n- Intercompany accounting relationships, with Centralized payments settings: Post cash discount and Post currency exchange gain or loss (legal entity of the payment or of the invoice).\n- Vendor accounts in every company must share the same address book (party) ID.\n- Posting profile IDs and method of payment IDs must exist with the same IDs in every invoice company.\n- Overpayment tolerance follows the payment company; underpayment follows the invoice company.",
        },
        {
          heading: 'Vendor prepayments in the payment journal',
          body:
            "A vendor may want money before delivery. Without a prepayment invoice you can pay from the payment journal and flag the line as a prepayment.\n\n- Set the posting profile for prepayments on Accounts payable parameters, Ledger and sales tax tab. The prepayment posts to that profile's accounts, not the normal AP trade account.\n- Flagging a prepayment can calculate sales tax, if required.\n- Optionally settle the prepayment against the PO before invoicing; then it settles automatically when the invoice posts. Otherwise settle manually with Settle transactions on the vendor.\n- On settlement, the temporary prepayment entries and any tax are reversed.",
        },
        {
          heading: 'AP foreign currency revaluation',
          body:
            "Open invoices in foreign currency change value as rates move. Revaluation restates the open amount and posts an unrealized gain or loss.\n\nAccounts payable > Periodic tasks > Foreign currency revaluation. Run Simulation first.\n- Method: Standard (gain or loss), Minimum (losses only), Invoice date (back to original rate, cancelling prior revaluations).\n- Considered date: finds open transactions. Date of rate: which rate to use.\n- Use posting profile from: Posting or Select.\n- Financial dimensions: None, Table (from the vendor) or Posting (from the original transaction).\n\nGotcha: you can't reprint the report afterwards. Each revaluation reverses the previous unrealized amount.",
        },
      ],
      example: {
        heading: 'Worked example: month-end revaluation',
        body:
          "HAL UK posts an invoice from a German supplier for EUR 10,000 at 0.85, so the AP balance is GBP 8,500.\n\nOn 31 March the rate is 0.87. The invoice is still open.\n- Revalued amount: 10,000 x 0.87 = GBP 8,700.\n- Halcyon now owes GBP 200 more: an unrealized loss of GBP 200 (debit loss, credit AP).\n\nIf the rate had dropped to 0.84 (GBP 8,400), the Standard method would post a GBP 100 unrealized gain, but the Minimum method would post nothing because it posts only losses.\n\nIn April the 0.87 revaluation is reversed when the next revaluation or settlement runs, so the final realized result is based on the payment rate.",
      },
      learnLinks: [
        { title: 'Training: Set up methods of payment for vendors', url: U.trMethodOfPayment },
        { title: 'Vendor payment overview', url: U.vendorPayment },
        { title: 'Set up centralized payments', url: U.centralizedSetup },
        { title: 'Centralized payments for Accounts payable', url: U.centralizedAp },
        { title: 'Settlement overview for centralized payments', url: U.centralizedSettle },
        { title: 'Prepayment invoices vs. prepayments', url: U.prepayments },
        { title: 'Currency revaluation for Accounts payable and Accounts receivable', url: U.reval },
      ],
    },
    // ------------------------------------------------------------ a8m5
    {
      missionId: 'a8m5',
      story:
        "Hannah Novak: \"Staff expense claims literally sit in a shoebox. Sales reps drive thousands of miles, engineers from the UK fly to the German plant and expect daily allowances, and some people put their hotel minibar on the company card. Our US controller also wants the cost of UK engineers working on US projects charged to the US company. Build us proper expense management.\"",
      concepts: [
        {
          heading: 'Accounting basics: employee expenses',
          body:
            "When an employee pays for a business cost with their own money, the company owes the employee: a liability, much like AP. When they use a company credit card, the company owes the card provider instead.\n\nAn expense report groups these costs. After approval it posts: debit the expense accounts (travel, meals, mileage), credit the employee or card liability. The employee is then reimbursed.\n\nPolicies matter because these are small, frequent, easy-to-abuse costs.",
        },
        {
          heading: 'Shared categories and expense categories',
          body:
            "- Shared categories (Expense management > Setup > General > Shared categories) can be shared across legal entities and with Project management and accounting. Set Can be used in Expense = Yes. Sharing works between Project and Expense or Project and Production, never Expense and Production.\n- Expense categories (Expense management > Setup > General > Expense categories): Category ID is the shared category. The Expense tab holds the main account and the Expense type (for example Mileage, from the shared category). The Allowed payment methods tab lists methods and a default.\n- Payment methods decide who owns the expense (employee or company) and the offset account.",
        },
        {
          heading: 'Per diem and mileage',
          body:
            "Per diem: a fixed daily allowance instead of receipts.\n- Expense management parameters, Per diem tab: Calculate meal reduction by Meal type per trip, Meal type per day, or Number of meals per day.\n- Per diem locations (Setup > Calculations and codes) then Per diems: rates for Hotel, Meals and Other per location, currency and date range.\n\nMileage:\n- Expense category with expense type Mileage.\n- Standard rate of mileage on Expense management parameters.\n- Category setup > Mileage rate tiers: rates by vehicle type, cumulative annual quantity bands, date ranges and a per-passenger credit. With no tiers, the standard rate applies.",
        },
        {
          heading: 'Intercompany and personal expenses',
          body:
            "Intercompany: a worker employed by one company (the loaning legal entity) incurs costs for another (the borrowing legal entity). On the expense line, select the Legal entity to charge.\n- General ledger parameters, Sales tax: Legal entity for intercompany tax posting = Source uses the loaning company's tax groups (with Apply sales tax taxation rules = No); Destination uses the borrowing company's.\n\nPersonal expenses on a corporate card, chosen on Expense management parameters:\n- Paid by the employee: the employee pays the card provider directly for personal items.\n- Paid by the organization: the company pays the whole bill and recovers personal amounts from the employee, for example through payroll.",
        },
        {
          heading: 'Creating and managing expense reports',
          body:
            "1. Expense management > Workspaces > Expense management > New expense report: Title/Purpose and Location.\n2. New expense: Category, Amount, Currency, Date, Merchant. Itemization splits a line (such as a hotel bill) into subcategories. Attach receipts.\n3. Submit sends the report to workflow with a comment.\n4. Approvers approve, reject or delegate.\n5. Approved reports post from Expense management > Process expense reports > Approved expense reports > Post.\n\nPolicies (Expense management > Setup > Policies > Expense report) give a warning, an error or require justification; evaluate on line save or on submit. Workflow types include Expense report auto posting. Cash advances are settled against expenses; any balance is returned with the Return cash category.",
        },
      ],
      example: {
        heading: 'Worked example: a sales rep mileage claim',
        body:
          "Halcyon's mileage rate tiers for vehicle type Van: 1 to 1,500 miles at GBP 0.58, then 0.55 per mile, plus 0.10 per mile per passenger.\n\nA rep's first trip of the year is 2,000 miles alone:\n- 1,500 x 0.58 = GBP 870.00\n- 500 x 0.55 = GBP 275.00\n- Total = GBP 1,145.00\n\nA 100-mile trip with two passengers in the first band: 0.58 + (2 x 0.10) = 0.78 per mile, so GBP 78.00.\n\nAn engineer received a GBP 3,000 cash advance but spent GBP 2,790; the GBP 210 balance goes back with the Return cash category.",
      },
      learnLinks: [
        { title: 'Training: Expense categories and shared categories', url: U.trExpCategories },
        { title: 'Training: Expense management parameters', url: U.trExpParams },
        { title: 'Training: Expense report policies and per diem rules', url: U.trPolicies },
        { title: 'Per diem expenses', url: U.perDiem },
        { title: 'Training: Set up mileage expense options', url: U.trMileage },
        { title: 'Training: Intercompany expenses (setup)', url: U.trIcExpenses },
        { title: 'Training: Personal expenses on an expense report', url: U.trPersonal },
        { title: 'Training: Create an expense report', url: U.trCreateReport },
        { title: 'Training: Post an expense report', url: U.trPostReport },
        { title: 'Set up workflows for Expense management', url: U.expWorkflows },
        { title: 'Cash advance', url: U.cashAdvance },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 3.1.2 Vendor groups, vendors, posting profiles, shared vendors
    {
      id: 'a8-001',
      kind: 'mcq',
      objectiveId: '3.1.2',
      tier: 1,
      prompt: 'Why must at least one vendor group exist before Halcyon can create vendors?',
      options: [
        'A vendor group must be specified on every new vendor.',
        'Vendor groups hold the vendor number sequence, which is mandatory.',
        'Vendor posting profiles can only be set up at Group level.',
        'Vendor groups are needed to activate the Accounts payable module.',
      ],
      answer: [0],
      explanation:
        'Vendor group is a required field on the vendor record, so at least one group must exist first. Groups can carry a number sequence, but it is optional, and posting profiles can also use Table or All. There is no module activation tied to groups.',
      source: U.trVendorGroups,
    },
    {
      id: 'a8-002',
      kind: 'form',
      objectiveId: '3.1.2',
      tier: 2,
      prompt:
        'Halcyon wants all vendors in the FOREIGN vendor group to post their payables balance to main account 200150. On this posting profile line, which field holds the AP trade account?',
      form: {
        navPath: 'Accounts payable > Setup > Vendor posting profiles',
        title: 'Vendor posting profiles',
        actions: ['New', 'Delete', 'Open Profile in Excel'],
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
              { id: 'vend_ledger_accounts_account_code', label: 'Account code', type: 'lookup', value: 'Group' },
              { id: 'vend_ledger_accounts_num', label: 'Account/Group number', type: 'text', value: 'FOREIGN' },
              { id: 'vend_ledger_accounts_sum_account', label: 'Summary account', type: 'lookup' },
              { id: 'vend_ledger_accounts_vatprepayments_account', label: 'Sales tax prepayments', type: 'lookup' },
              { id: 'vend_ledger_accounts_purch_ledger_account', label: 'Arrival', type: 'lookup' },
              { id: 'vend_ledger_accounts_purch_ledger_offset_account', label: 'Offset account', type: 'lookup' },
            ],
          },
          {
            name: 'Table restrictions',
            fields: [
              { id: 'rights_group_cancel', label: 'Cancel', type: 'toggle', group: 'Rights' },
              { id: 'administration_posting_profile_close', label: 'Close', type: 'text', group: 'Administration' },
            ],
          },
        ],
      },
      answer: ['vend_ledger_accounts_sum_account'],
      explanation:
        'The Summary account is the accounts payable trade account that vendor balances post to. Arrival and Offset account are only used for unapproved invoices in the invoice register, and Sales tax prepayments holds tax on advance payments.',
      source: U.postingProfiles,
    },
    {
      id: 'a8-003',
      kind: 'mcq',
      objectiveId: '3.1.2',
      tier: 2,
      prompt:
        'A vendor posting profile has three lines: All = 200100, Group FOREIGN = 200150, and Table V-0099 = 200190. Vendor V-0099 belongs to group FOREIGN. Which account does an invoice from V-0099 post to?',
      options: ['200100', '200150', '200190', 'The posting fails because two lines match'],
      answer: [2],
      explanation:
        'The search order is Table, then Group, then All, and the first match wins, so the vendor-specific line 200190 is used. Multiple matching lines are expected and do not cause an error; the less specific lines are only fallbacks.',
      source: U.postingProfiles,
    },
    {
      id: 'a8-004',
      kind: 'match',
      objectiveId: '3.1.2',
      tier: 1,
      prompt: 'Match each vendor hold type to its effect.',
      pairs: [
        { left: 'Invoice', right: 'No invoices can be created or posted for the vendor' },
        { left: 'Payment', right: 'No payments can be generated; payments generated earlier can still post' },
        { left: 'Purchase order', right: 'No new POs, but open invoices and payments can still be processed' },
        { left: 'All', right: 'All transactions for the vendor are on hold' },
        { left: 'Never', right: 'The vendor is never put on hold for inactivity' },
      ],
      explanation:
        'Holds are set from the Vendor tab with On hold. Payment hold is the subtle one: payments generated before the hold can still be posted. Never protects a vendor from being automatically held for inactivity.',
      source: U.trCreateVendors,
    },
    {
      id: 'a8-005',
      kind: 'mcq',
      objectiveId: '3.1.2',
      tier: 3,
      prompt:
        'Halcyon UK already buys from Kessler Stahl. The German plant (HAL DE) now wants to buy from the same supplier, keep the address maintained in one place, and use a different vendor group and currency in Germany. What should you do?',
      options: [
        'Use Add vendor to another legal entity and select the vendor group, currency and hold status for HAL DE.',
        'Create a new vendor in HAL DE by typing the details again, then copy the address manually.',
        'Set the vendor group FOREIGN to be shared across legal entities.',
        'Create a vendor posting profile line with Account code Table for HAL DE.',
      ],
      answer: [0],
      explanation:
        'Add vendor to another legal entity reuses the same party, so shared data such as the address is maintained once, and you pick the vendor group, currency and hold status for the new company. Retyping creates a duplicate party (fixable later with Merge records). Vendor groups and posting profiles don\'t share vendors across companies.',
      source: U.vendorAccounts,
    },
    {
      id: 'a8-006',
      kind: 'mcq',
      objectiveId: '3.1.2',
      tier: 2,
      prompt:
        'Halcyon wants to copy vendors from HAL UK to HAL US and keep the SAME vendor ID in both companies. Which statements are true? (Choose two.)',
      options: [
        'Use a shared number sequence for vendor IDs in every legal entity involved.',
        'If a vendor group has its own number sequence, it must also be shared, and it is used before the parameters sequence.',
        'Copying works only with manual vendor IDs.',
        'If the vendor ID already exists in the target company, the copy overwrites it.',
      ],
      answer: [0, 1],
      explanation:
        'Copying with the same ID relies on shared number sequences, including any group-level sequence, which takes priority over the one on Accounts payable parameters. Manual IDs are also allowed, but if the ID already exists in the target, the copy does not start rather than overwriting.',
      source: U.vendorCopy,
    },
    {
      id: 'a8-007',
      kind: 'sequence',
      objectiveId: '3.1.2',
      tier: 2,
      prompt: 'Put the vendor master setup steps for a new Halcyon company in a sensible order.',
      steps: [
        'Create vendor groups with default terms of payment',
        'Create the vendor posting profile and set the default profile on Accounts payable parameters',
        'Create the vendor and select its vendor group',
        'Enter the vendor bank account and set it as the default on the Payment FastTab',
        'Post the first invoice for the vendor',
      ],
      explanation:
        'Groups must exist before vendors because the group is required. The posting profile should be ready before any transaction posts. The bank account is created from the vendor record and then set as the vendor default, before invoices and payments flow.',
      source: U.trCreateVendors,
    },

    // ================================================= 3.1.6 Vendor bank accounts and approvals
    {
      id: 'a8-008',
      kind: 'mcq',
      objectiveId: '3.1.6',
      tier: 1,
      prompt: 'A vendor has three bank accounts. Which bank account does D365 use when generating an electronic payment?',
      options: [
        'The bank account selected in the Bank account field on the vendor\'s Payment FastTab (the default).',
        'The bank account created most recently.',
        'D365 prompts the user to choose one during Generate payments.',
        'The first bank account in alphabetical order.',
      ],
      answer: [0],
      explanation:
        'D365 does not ask which account to use. It uses the default set in the Bank account field on the vendor Payment FastTab, which defaults onto the payment journal line. If no bank account is on the line, generating the payment file fails.',
      source: U.trBankApprovals,
    },
    {
      id: 'a8-009',
      kind: 'form',
      objectiveId: '3.1.6',
      tier: 2,
      prompt:
        'Halcyon wants every NEW vendor bank account to be approved before use, whether entered on screen or imported. Which setting do you turn on?',
      form: {
        navPath: 'Accounts payable > Setup > Accounts payable parameters',
        title: 'Accounts payable parameters',
        actions: [],
        tabs: [
          {
            name: 'Vendor approval',
            fields: [
              { id: 'change_proposal_options_vend_table_change_proposal_is_enabled', label: 'Enable vendor approvals', type: 'toggle' },
              { id: 'change_proposal_options_change_proposal_data_entity_behavior', label: 'Data entity behavior', type: 'lookup' },
            ],
          },
          {
            name: 'Vendor bank account approval',
            fields: [
              { id: 'options_vend_bank_account_workflow_on_creation_is_enabled', label: 'Bank account approval (create)', type: 'toggle' },
              { id: 'options_vend_bank_account_change_proposal_is_enabled', label: 'Bank account approval (update)', type: 'toggle' },
              { id: 'options_vend_bank_account_change_proposal_data_entity_behavior', label: 'Data entity behavior (update)', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['options_vend_bank_account_workflow_on_creation_is_enabled'],
      explanation:
        'Bank account approval (create) requires approval for all new bank account records, whether created in the web client or imported. Bank account approval (update) and Data entity behavior (update) cover changes to existing accounts, and Enable vendor approvals is the separate vendor master workflow.',
      source: U.bankWorkflow,
    },
    {
      id: 'a8-010',
      kind: 'sequence',
      objectiveId: '3.1.6',
      tier: 2,
      prompt: 'Order the setup of the vendor bank account approval workflow.',
      steps: [
        'Turn on the Vendor bank account change proposal workflow feature in Feature management',
        'On Accounts payable parameters, set Bank account approval (create) and (update) to Yes',
        'Select IsEnabled for each protected bank account field and choose the Data entity behavior (update)',
        'Create and activate the Workflow approval for proposed vendor change workflow in Accounts payable workflows',
        'Edit a vendor bank account and select Workflow > Submit',
      ],
      explanation:
        'The feature must be on before the parameters appear. Parameters and protected fields define what needs approval, and the workflow defines who approves. Only then can a user submit a proposed change.',
      source: U.trBankApprovals,
    },
    {
      id: 'a8-011',
      kind: 'match',
      objectiveId: '3.1.6',
      tier: 1,
      prompt: 'Match each vendor bank account Review status to its meaning.',
      pairs: [
        { left: 'Draft', right: 'New bank account not yet submitted for approval' },
        { left: 'Approved', right: 'All new and updated settings are approved' },
        { left: 'Approved, changes not submitted', right: 'Approved account with protected fields edited but not yet submitted' },
        { left: 'Approved, pending changes', right: 'Approved account with protected-field edits submitted and awaiting approval' },
      ],
      explanation:
        'The Review status in the bank account header tracks approval. A rejected or cancelled workflow returns the record to its pre-submission status (Draft or Approved, changes not submitted) so it can be fixed and resubmitted.',
      source: U.bankWorkflow,
    },
    {
      id: 'a8-012',
      kind: 'mcq',
      objectiveId: '3.1.6',
      tier: 3,
      prompt:
        'Halcyon imports vendor bank updates nightly from a supplier portal. Non-sensitive fields such as the bank phone number should update immediately, but IBAN changes must wait for approval without failing the import. What should Data entity behavior (update) be?',
      options: ['Create change proposals', 'Reject changes', 'Allow changes without approval', 'Leave it blank and rely on Bank account approval (create)'],
      answer: [0],
      explanation:
        'Create change proposals updates non-protected fields and stores new values for protected fields as proposed changes, which are then submitted to workflow. Reject changes makes the import fail for protected fields, and Allow changes without approval bypasses the control entirely. The create toggle only governs new records.',
      source: U.bankWorkflow,
    },
    {
      id: 'a8-013',
      kind: 'mcq',
      objectiveId: '3.1.6',
      tier: 2,
      prompt: 'Which statements about vendor bank accounts are true? (Choose two.)',
      options: [
        'A prenote is a zero or small-value ACH request used to validate vendor bank details before the first electronic payment.',
        'Prenotes required is set on Halcyon\'s own bank account, not on the vendor.',
        'A vendor can have only one bank account.',
        'Bank account approval (update) also controls updates that come through the data entity.',
      ],
      answer: [0, 1],
      explanation:
        'Prenotes test the vendor bank account, and the Prenotes required toggle is on the company bank account (Payment management FastTab). Vendors can have many bank accounts, with one default. Data entity updates are governed by Data entity behavior (update), not the update toggle, which covers the web client.',
      source: U.trBankApprovals,
    },
    {
      id: 'a8-014',
      kind: 'bucket',
      objectiveId: '3.1.6',
      tier: 2,
      prompt: 'Sort each vendor bank account field into the FastTab of the Vendor bank accounts page where it lives.',
      buckets: ['General', 'Setup', 'Prenotes'],
      cards: [
        { text: 'Routing number', bucket: 'General' },
        { text: 'SWIFT and IBAN', bucket: 'General' },
        { text: 'Active date and Expiration date', bucket: 'General' },
        { text: 'Currency', bucket: 'Setup' },
        { text: 'Text code used to validate wire requesters', bucket: 'Setup' },
        { text: 'Status of prenote requests', bucket: 'Prenotes' },
      ],
      explanation:
        'The General FastTab identifies the account and bank (routing number, account number, SWIFT, IBAN, active and expiry dates). The Setup FastTab holds currency and the Text code. The Prenotes FastTab shows prenote request status.',
      source: U.trBankApprovals,
    },

    // ================================================= 3.1.7 Vendor change approvals
    {
      id: 'a8-015',
      kind: 'mcq',
      objectiveId: '3.1.7',
      tier: 1,
      prompt: 'Where do you turn on vendor change approvals and pick which vendor fields need approval?',
      options: [
        'Accounts payable parameters, General tab, Vendor approval FastTab',
        'Vendor groups page, Setup FastTab',
        'Accounts payable workflows, on the workflow properties',
        'Feature management, Vendor approval feature',
      ],
      answer: [0],
      explanation:
        'Enable vendor approvals, Data entity behavior and the Enable checkbox per field are on the Vendor approval FastTab of the General tab on Accounts payable parameters. The workflow itself is created separately in Accounts payable workflows, but it does not choose the fields.',
      source: U.vendorWorkflow,
    },
    {
      id: 'a8-016',
      kind: 'form',
      objectiveId: '3.1.7',
      tier: 2,
      prompt:
        'A clerk changed the vendor\'s Terms of payment, which is enabled for approval, and saved. The status says the changes are not submitted. Which action do you open to submit the change for approval?',
      form: {
        navPath: 'Accounts payable > Vendors > All vendors',
        title: 'Vendors',
        actions: ['New', 'Delete', 'Workflow', 'Proposed changes'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'list_vend_table_account_num', label: 'Vendor account', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'posting_vend_group', label: 'Group', type: 'text', group: 'Posting' },
            ],
          },
          {
            name: 'Payment',
            fields: [
              { id: 'payment_paym_term_id', label: 'Terms of payment', type: 'text', value: 'Net45' },
              { id: 'payment_paym_mode', label: 'Method of payment', type: 'text' },
              { id: 'payment_bank_account', label: 'Bank account', type: 'text' },
            ],
          },
        ],
      },
      answer: ['action:Workflow'],
      explanation:
        'Once a proposed change exists, the Action Pane shows Proposed changes and Workflow. Proposed changes only lets you review or discard; Workflow > Submit sends it to approval and the status becomes Changes pending approval. Editing the field again only adds another proposal.',
      source: U.vendorWorkflow,
    },
    {
      id: 'a8-017',
      kind: 'match',
      objectiveId: '3.1.7',
      tier: 2,
      prompt: 'Match each Data entity behavior option for vendor approvals to what happens on import.',
      pairs: [
        { left: 'Allow changes without approval', right: 'The entity updates the vendor without the workflow' },
        { left: 'Reject changes', right: 'The import fails for fields enabled for the workflow' },
        { left: 'Create change proposals', right: 'Other fields update; workflow fields become proposed changes to submit manually' },
      ],
      explanation:
        'Create change proposals is the balanced option, but note that the data entity does not start the workflow automatically; someone must submit the proposals. Reject changes protects the fields by failing those updates.',
      source: U.vendorWorkflow,
    },
    {
      id: 'a8-018',
      kind: 'sequence',
      objectiveId: '3.1.7',
      tier: 2,
      prompt: 'Order what happens when a protected vendor field is changed with vendor approvals enabled.',
      steps: [
        'The user changes the protected field and the Proposed changes page appears',
        'The field reverts to its original value and a status says the changes are not submitted',
        'The user selects Workflow > Submit and the status becomes Changes pending approval',
        'The approver reviews Proposed changes and selects Workflow > Approve',
        'After all approvals, the vendor field is updated with the proposed value',
      ],
      explanation:
        'Protected fields never change on save. The new value waits as a proposal, goes through workflow, and is written to the vendor only after all approvals are complete.',
      source: U.vendorWorkflow,
    },
    {
      id: 'a8-019',
      kind: 'mcq',
      objectiveId: '3.1.7',
      tier: 3,
      prompt:
        'Halcyon enabled vendor approvals and selected the fields to protect, but when the clerk submits a change nothing can be routed to an approver. What is most likely missing?',
      options: [
        'An active Proposed vendor changes workflow in Accounts payable workflows.',
        'The Vendor bank account change proposal workflow feature.',
        'A vendor posting profile for the vendor group.',
        'Vendor invoice policies for the legal entity.',
      ],
      answer: [0],
      explanation:
        'The parameters only decide which fields need approval; routing needs an active proposed vendor changes workflow, whose approval element applies the changes. The bank account feature is for bank account approvals, and posting profiles or invoice policies have nothing to do with master data approval.',
      source: U.vendorWorkflow,
    },
    {
      id: 'a8-020',
      kind: 'mcq',
      objectiveId: '3.1.7',
      tier: 2,
      prompt: 'A clerk has proposed three changes on a vendor but realises one is wrong. What can they do before submitting?',
      options: [
        'Use Discard next to that field on the Proposed changes page and keep the other two.',
        'Nothing; all proposals must be discarded together.',
        'Edit the field again; the old proposal is approved automatically.',
        'Recall the workflow, because proposals are submitted when saved.',
      ],
      answer: [0],
      explanation:
        'Each proposed field has its own Discard button, and there is also Discard all changes. Proposals are not submitted on save, so there is nothing to recall until Workflow > Submit is used.',
      source: U.vendorWorkflow,
    },

    // ================================================= 3.1.1 Invoice validation and matching
    {
      id: 'a8-021',
      kind: 'match',
      objectiveId: '3.1.1',
      tier: 1,
      prompt: 'Match each invoice matching type to what it compares.',
      pairs: [
        { left: 'Two-way matching', right: 'Invoice price information against the purchase order' },
        { left: 'Three-way matching', right: 'Invoice price against the PO, plus invoice quantity against matched product receipts' },
        { left: 'Invoice totals matching', right: 'Six totals such as Subtotal, Charges and Sales taxes against the PO' },
        { left: 'Charges matching', right: 'Invoice charges amounts against PO charges amounts' },
        { left: 'Price totals matching', right: 'Net amount of all invoices for a PO line against the PO line net amount' },
      ],
      explanation:
        'Two-way and three-way are line-level matching; three-way adds the product receipt quantity. Invoice totals matching has the least detail. Price totals matching is a not-to-exceed check useful when several invoices hit one PO line.',
      source: U.matchingSetup,
    },
    {
      id: 'a8-022',
      kind: 'form',
      objectiveId: '3.1.1',
      tier: 2,
      prompt:
        'Halcyon wants invoices with matching discrepancies to be blocked until someone explicitly approves them. Which field controls this?',
      form: {
        navPath: 'Accounts payable > Setup > Accounts payable parameters',
        title: 'Accounts payable parameters',
        actions: [],
        tabs: [
          {
            name: 'Invoice validation',
            fields: [
              { id: 'invoice_matching_use_invoice_matching', label: 'Enable invoice matching validation', type: 'toggle' },
              { id: 'invoice_matching_post_invoice_match_discrepancies', label: 'Post invoice with discrepancies', type: 'lookup' },
              { id: 'invoice_matching_automatic_header_matching', label: 'Automatically update invoice header status', type: 'toggle' },
            ],
          },
          {
            name: 'Invoice totals matching',
            fields: [
              { id: 'invoice_matching_use_total_price_matching', label: 'Match invoice totals', type: 'toggle' },
              { id: 'invoice_matching_total_price_tolerance_percentage', label: 'Invoice totals tolerance percentage', type: 'number' },
            ],
          },
          {
            name: 'Price and quantity matching',
            fields: [
              { id: 'vend_parameters_matching_policy', label: 'Line matching policy', type: 'lookup' },
              { id: 'vend_parameters_matching_policy_allow_override', label: 'Allow matching policy override', type: 'lookup' },
              { id: 'vend_parameters_use_extended_price_matching', label: 'Match price totals', type: 'lookup' },
            ],
          },
          {
            name: 'Charges matching',
            fields: [
              { id: 'vend_parameters_use_misc_charge_matching', label: 'Match charges', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['invoice_matching_post_invoice_match_discrepancies'],
      explanation:
        'Post invoice with discrepancies set to Require approval blocks posting until Approve posting with matching discrepancies is set. Allow with warning only shows an icon. Line matching policy decides what is compared, not what happens when a check fails.',
      source: U.matchingSetup,
    },
    {
      id: 'a8-023',
      kind: 'sequence',
      objectiveId: '3.1.1',
      tier: 2,
      prompt: 'Halcyon has line matching policies at several levels. Order the levels from the one checked FIRST to the one used last.',
      steps: ['Item and vendor', 'Item', 'Vendor', 'Legal entity'],
      explanation:
        'The most specific combination wins: an item and vendor entry on the Matching policy page beats an item-only entry, which beats a vendor-only entry. The legal entity Line matching policy on Accounts payable parameters is the fallback.',
      source: U.matchingSetup,
    },
    {
      id: 'a8-024',
      kind: 'mcq',
      objectiveId: '3.1.1',
      tier: 2,
      prompt:
        'PO: 1,000 bearings at 1.00. Product receipt: 1,000. Invoice: 1,000 at 1.04. The price tolerance is 5% and the line matching policy is three-way. What is the result?',
      options: [
        'Price and quantity both pass.',
        'Price fails because any price change is a discrepancy.',
        'Quantity fails because three-way matching ignores receipts.',
        'Matching is skipped because the tolerance is set on the item.',
      ],
      answer: [0],
      explanation:
        'A 4% variance is within the 5% tolerance, so the unit price match passes, and the invoice quantity equals the matched receipt quantity. Three-way matching does use receipts; that is its whole point.',
      source: U.matchingOverview,
    },
    {
      id: 'a8-025',
      kind: 'mcq',
      objectiveId: '3.1.1',
      tier: 3,
      prompt:
        'Halcyon\'s default line matching policy is two-way. The controller wants three-way matching only for machine spindles bought from Kessler Stahl, while other items from Kessler stay two-way. What do you configure?',
      options: [
        'Allow matching policy override, then a Matching policy entry at level Item and vendor for the spindle and Kessler.',
        'Change the legal entity Line matching policy to Three-way matching.',
        'A Matching policy entry at level Vendor for Kessler Stahl.',
        'A Price tolerances record for the spindle item set to 0%.',
      ],
      answer: [0],
      explanation:
        'An Item and vendor entry targets exactly that combination and takes top priority, once overrides are allowed. Changing the legal entity policy affects every item, and a Vendor-level entry would make all Kessler items three-way. Price tolerances adjust price checks, not the policy.',
      source: U.matchingSetup,
    },
    {
      id: 'a8-026',
      kind: 'mcq',
      objectiveId: '3.1.1',
      tier: 2,
      prompt: 'Which statements about invoice validation are true? (Choose two.)',
      options: [
        'The default legal entity price tolerance is 0% for two-way and three-way matching.',
        'Vendor invoice policies do not apply to invoices entered in the invoice register or invoice journal.',
        'Invoice matching validation is configured on the Vendor invoice policies page.',
        'Matching price totals by Amount compares values in the transaction currency.',
      ],
      answer: [0, 1],
      explanation:
        'The default All/All price tolerance is 0% and can\'t be deleted, and vendor invoice policies run only for invoices on the Vendor invoice page. Matching is configured on Accounts payable parameters, not policies, and the Amount option compares in accounting currency (Percentage uses transaction currency).',
      source: U.invoicePolicies,
    },
    {
      id: 'a8-027',
      kind: 'bucket',
      objectiveId: '3.1.1',
      tier: 1,
      prompt: 'Sort each check into the line matching policy that performs it.',
      buckets: ['Two-way and three-way', 'Three-way only'],
      cards: [
        { text: 'Invoice net unit price within tolerance of PO net unit price', bucket: 'Two-way and three-way' },
        { text: 'Optional price totals not-to-exceed check per PO line', bucket: 'Two-way and three-way' },
        { text: 'Uses the Price tolerances page', bucket: 'Two-way and three-way' },
        { text: 'Invoice quantity against matched product receipt quantity', bucket: 'Three-way only' },
        { text: 'Can be supported by automatic matching of product receipts to invoice lines', bucket: 'Three-way only' },
      ],
      explanation:
        'Both policies compare price and can add price totals matching with price tolerances. Only three-way matching brings in the product receipt quantity, which is why automatic receipt matching targets three-way lines.',
      source: U.threeWay,
    },

    // ================================================= 3.1.3 PO invoices, credit memos, prepayments
    {
      id: 'a8-028',
      kind: 'sequence',
      objectiveId: '3.1.3',
      tier: 2,
      prompt: 'A supplier asks for a 20% deposit on a custom tooling order. Order the prepayment invoice process.',
      steps: [
        'Define the prepayment (20%) on the purchase order with Purchase tab > Prepayment',
        'Record and post the vendor prepayment invoice with Invoice tab > Prepayment invoice',
        'Pay the prepayment invoice in the vendor payment journal',
        'Receive the goods and record the standard vendor invoice',
        'Apply the settled prepayment to the standard invoice and pay the remainder',
      ],
      explanation:
        'The prepayment value is part of the PO agreement first, then the prepayment invoice is recorded and paid. When the final invoice arrives, the paid prepayment is applied, reversing the prepayment entries, and only the balance is paid.',
      source: U.prepayments,
    },
    {
      id: 'a8-029',
      kind: 'mcq',
      objectiveId: '3.1.3',
      tier: 1,
      prompt: 'What is the status of a vendor invoice created from a purchase order before it is posted?',
      options: ['Pending', 'Open', 'Registered', 'Pro forma'],
      answer: [0],
      explanation:
        'PO-based invoices are Pending vendor invoices until they pass matching and post. After posting they are Open vendor invoices until paid. Registered relates to the invoice register, and pro forma is a preview that posts nothing.',
      source: U.trPoInvoices,
    },
    {
      id: 'a8-030',
      kind: 'form',
      objectiveId: '3.1.3',
      tier: 2,
      prompt:
        'Halcyon creates a credit note for faulty motors and wants the freight charges from the original lines backed out too. Which option do you set on the Create credit note page?',
      form: {
        navPath: 'Accounts payable > Purchase orders > All purchase orders > Purchase > Credit note',
        title: 'Copy from other documents',
        actions: ['Inventory', 'Display dimensions'],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'qty_factor', label: 'Quantity factor', type: 'number', group: 'Quantity' },
              { id: 'reverse_sign', label: 'Invert sign', type: 'toggle', value: 'Yes', group: 'Quantity' },
              { id: 'copy_markup', label: 'Copy charges', type: 'toggle', group: 'General' },
              { id: 'recalculate_amount', label: 'Recalculate price', type: 'toggle', group: 'General' },
              { id: 'copy_precisely', label: 'Copy precisely', type: 'toggle', group: 'General' },
              { id: 'delete_lines', label: 'Delete purchase lines', type: 'toggle', group: 'General' },
              { id: 'copy_header', label: 'Copy order header', type: 'toggle', group: 'General' },
            ],
          },
          {
            name: 'Invoices',
            fields: [
              { id: 'vend_invoice_jour_invoice_num', label: 'Invoice', type: 'text', group: 'Headers' },
            ],
          },
        ],
      },
      answer: ['copy_markup'],
      explanation:
        'Copy charges adds the header and line charges to the credit lines so the original amount is fully backed out. Copy precisely copies ledger accounts and tax, Invert sign makes the quantities negative, and Recalculate price uses current prices instead of the original ones.',
      source: U.trPoInvoices,
    },
    {
      id: 'a8-031',
      kind: 'bucket',
      objectiveId: '3.1.3',
      tier: 2,
      prompt: 'Sort each statement into the prepayment approach it describes.',
      buckets: ['Prepayment invoice (on the PO)', 'Prepayment (payment journal)'],
      cards: [
        { text: 'Value defined as a fixed amount or percentage on the purchase order', bucket: 'Prepayment invoice (on the PO)' },
        { text: 'Only one can be defined per purchase order', bucket: 'Prepayment invoice (on the PO)' },
        { text: 'Uses the Prepayment posting type on the Inventory posting page', bucket: 'Prepayment invoice (on the PO)' },
        { text: 'Flag a payment line as a prepayment', bucket: 'Prepayment (payment journal)' },
        { text: 'Use it when several advance payments are needed for one PO', bucket: 'Prepayment (payment journal)' },
        { text: 'Uses the posting profile for payment journal with prepayment on AP parameters', bucket: 'Prepayment (payment journal)' },
      ],
      explanation:
        'Prepayment invoices are defined on the PO, are limited to one per order, and post to the inventory prepayment account. If multiple prepayments are needed, Microsoft recommends payment journal prepayments, which post through the prepayment posting profile.',
      source: U.prepayments,
    },
    {
      id: 'a8-032',
      kind: 'mcq',
      objectiveId: '3.1.3',
      tier: 3,
      prompt:
        'Halcyon AP forgot to apply a settled prepayment when posting the vendor\'s final invoice. The vendor has other open invoices. What should you do?',
      options: [
        'From All vendors, on the Invoice tab, use Apply to apply the settled prepayment to another invoice from this vendor.',
        'Reverse the payment settlement on the prepayment invoice and pay it again.',
        'Delete the posted invoice and re-create it with the prepayment applied.',
        'Nothing can be done; the prepayment stays on account forever.',
      ],
      answer: [0],
      explanation:
        'A settled prepayment can still be applied later via Vendors > Invoice tab > Apply. Posted invoices can\'t be deleted, and reversing the payment settlement is not needed. The prepayment can be applied to other invoices from the same vendor.',
      source: U.prepayments,
    },
    {
      id: 'a8-033',
      kind: 'mcq',
      objectiveId: '3.1.3',
      tier: 2,
      prompt: 'Which statements about AP credit memos are true? (Choose two.)',
      options: [
        'A posted vendor invoice cannot be edited; you issue a credit memo instead.',
        'A credit memo in an invoice journal records the amount in the Debit column for the vendor.',
        'Credit lines can be added to an already invoiced purchase order.',
        'A credit memo must always be settled against an invoice immediately.',
      ],
      answer: [0, 1],
      explanation:
        'Posted invoices are changed through credit memos, and a journal credit memo debits the vendor, the reverse of an invoice. Lines can\'t be added to an invoiced PO, so credit lines go on a new or open PO. A credit can also stay on account to be used against future invoices.',
      source: U.trCreditMemos,
    },
    {
      id: 'a8-034',
      kind: 'match',
      objectiveId: '3.1.3',
      tier: 1,
      prompt: 'Match each prepayment-related parameter or action to what it does.',
      pairs: [
        { left: 'Prepayment application policy = Automatic', right: 'Settled prepayment is marked for settlement with the final invoice' },
        { left: 'Prepayment application policy = Notification', right: 'A visual indication shows that a prepayment can be applied' },
        { left: 'Remove prepayment', right: 'Removes the prepayment definition from the PO before it is settled or applied' },
        { left: 'Vendors > Invoice tab > Reverse', right: 'Reverses a prepayment application so it can be applied elsewhere' },
      ],
      explanation:
        'The application policy on Accounts payable parameters (Ledger and sales tax tab) governs manual final invoices; invoices created by data entity ignore it. Remove prepayment works only before payment settlement or standard invoice posting, and Reverse undoes an application.',
      source: U.prepayments,
    },

    // ================================================= 3.1.9 Vendor invoice automation
    {
      id: 'a8-035',
      kind: 'form',
      objectiveId: '3.1.9',
      tier: 2,
      prompt:
        'Halcyon wants imported invoices to go straight into approval without anyone pressing Submit. Which parameter do you set to Yes?',
      form: {
        navPath: 'Accounts payable > Setup > Accounts payable parameters',
        title: 'Accounts payable parameters',
        actions: [],
        tabs: [
          {
            name: 'Vendor invoice workflow',
            fields: [
              { id: 'automation_workflow_submission', label: 'Automatically submit imported invoices to workflow', type: 'toggle' },
            ],
          },
          {
            name: 'Match product receipts automatically',
            fields: [
              { id: 'automation_product_receipt_matching', label: 'Automatically match product receipts to invoice lines', type: 'toggle' },
              { id: 'automation_product_receipt_matching_max_attempts', label: 'Number of times to attempt automatic matching', type: 'number', group: 'Maximum allowed attempts' },
            ],
          },
          {
            name: 'Apply prepayments automatically',
            fields: [
              { id: 'vend_parameters_automation_prepayment_application', label: 'Automatically apply prepayment for imported invoices', type: 'toggle' },
              { id: 'vend_parameters_block_automation_when_prepayment_application_failed', label: 'Block follow-up automation process in case of prepayment application failure', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['automation_workflow_submission'],
      explanation:
        'Automatically submit imported invoices to workflow sends eligible imported invoices to workflow in the background, provided an active vendor invoice workflow exists. The receipt matching and prepayment options automate other steps but don\'t submit anything themselves.',
      source: U.autoSetup,
    },
    {
      id: 'a8-036',
      kind: 'mcq',
      objectiveId: '3.1.9',
      tier: 1,
      prompt: 'Which invoices can vendor invoice automation process?',
      options: [
        'Vendor invoices (pending vendor invoices), such as those imported from Invoice capture or OCR.',
        'Invoices in the Invoice journal.',
        'Invoices in the Invoice register journal.',
        'All three: vendor invoices, invoice journal and invoice register.',
      ],
      answer: [0],
      explanation:
        'The automation features apply only to vendor invoices, not to the Invoice journal or Invoice register journal pages. Imported invoices are included automatically; manually entered ones can be included with Include in automated processing.',
      source: U.autoOverview,
    },
    {
      id: 'a8-037',
      kind: 'sequence',
      objectiveId: '3.1.9',
      tier: 2,
      prompt: 'Order the steps to reach touchless processing of imported vendor invoices.',
      steps: [
        'Create and activate a vendor invoice workflow that includes an automated posting task',
        'On the Vendor invoice automation tab, set Automatically submit imported invoices to workflow to Yes',
        'Optionally set Automatically match product receipts to invoice lines and the number of attempts',
        'Set the frequency of the Submit vendor invoices to workflow background process',
        'Import invoices, which get Include in automated processing = Yes',
      ],
      explanation:
        'The submit option can only be set to Yes when an active vendor invoice workflow exists, and the workflow needs an automated posting task for true touchless processing. Background processes then run hourly or daily over imported invoices.',
      source: U.autoSetup,
    },
    {
      id: 'a8-038',
      kind: 'mcq',
      objectiveId: '3.1.9',
      tier: 3,
      prompt:
        'An imported invoice is in automated processing, but the clerk spots a wrong line amount and wants to fix it. What must they do first?',
      options: [
        'Set Include in automated processing to No on the invoice header, then edit it.',
        'Recall it from the Vendor invoice automation workspace Power BI report.',
        'Delete the invoice and import it again.',
        'Turn off Automatically submit imported invoices to workflow for the legal entity.',
      ],
      answer: [0],
      explanation:
        'Invoices included in automated processing can\'t be edited; excluding the invoice by setting Include in automated processing to No makes it editable. Changing the legal entity parameter affects every invoice, and deleting or using a report is unnecessary.',
      source: U.autoOverview,
    },
    {
      id: 'a8-039',
      kind: 'mcq',
      objectiveId: '3.1.9',
      tier: 2,
      prompt: 'Which statements about automatic product receipt matching are true? (Choose two.)',
      options: [
        'It matches posted product receipts to invoice lines that have a three-way matching policy.',
        'When the Number of times to attempt automatic matching is reached without success, the invoice is removed from automation processing.',
        'It is available even when Enable invoice matching validation is off.',
        'It also matches receipts to invoice journal lines.',
      ],
      answer: [0, 1],
      explanation:
        'Automatic matching targets three-way lines and stops after the configured number of attempts, removing the invoice from automation. It requires Enable invoice matching validation, and automation never covers invoice journals.',
      source: U.autoSetup,
    },
    {
      id: 'a8-040',
      kind: 'match',
      objectiveId: '3.1.9',
      tier: 2,
      prompt: 'Match each automation setting or behaviour to its effect.',
      pairs: [
        { left: 'Check match product receipt status before workflow submission = Yes', right: 'Submit only when the matched receipt quantity equals the invoice quantity' },
        { left: 'Block follow-up automation process in case of prepayment application failure = Yes', right: 'Invoice stays blocked until the prepayment is applied manually' },
        { left: 'Submitted by value in the workflow', right: 'The user ID set on the Submit vendor invoices to workflow background task' },
        { left: 'Posting simulation', right: 'Runs posting validations without updating any accounts' },
      ],
      explanation:
        'These settings fine-tune the touchless flow. The background task user becomes the submitter and can recall invoices. Prepayment failures can either block automation or let it continue, depending on the block setting.',
      source: U.autoSubmit,
    },

    // ================================================= 3.1.10 Vendor invoice journal and voyage cost
    {
      id: 'a8-041',
      kind: 'match',
      objectiveId: '3.1.10',
      tier: 1,
      prompt: 'Match each AP journal or page to its purpose.',
      pairs: [
        { left: 'Invoice register', right: 'Pre-registers invoices on arrival and posts them to pending accounts with an approver' },
        { left: 'Invoice pool', right: 'Lists registered invoices awaiting approval' },
        { left: 'Invoice approval journal', right: 'Approves pooled invoices and moves the debt to the vendor summary account' },
        { left: 'Invoice journal', right: 'Enters and posts non-PO invoices directly; the entering user is the approver' },
      ],
      explanation:
        'The register, pool and approval journal form a two-step approval process. The invoice journal is the one-step option for invoices not related to purchase orders, typically expensed non-stocked costs.',
      source: U.trInvoiceTypes,
    },
    {
      id: 'a8-042',
      kind: 'sequence',
      objectiveId: '3.1.10',
      tier: 2,
      prompt: 'Order the invoice register approval process.',
      steps: [
        'The AP clerk enters vendor, invoice number, amount and approver in the invoice register',
        'Post the register; amounts go to the Arrival and Offset accounts from the posting profile',
        'The registered invoice appears in the invoice pool',
        'The approver approves and the line is brought into the invoice approval journal',
        'Post the approval journal; pending entries reverse and the vendor summary account is credited',
      ],
      explanation:
        'Registering records the liability on pending accounts first. Approval moves it to the vendor summary account by reversing the arrival and offset postings. Only approved invoices can be paid.',
      source: U.postingProfiles,
    },
    {
      id: 'a8-043',
      kind: 'form',
      objectiveId: '3.1.10',
      tier: 2,
      prompt:
        'Hannah enters the shipping line\'s freight bill in the vendor invoice journal and must link it to the voyage so the actual cost clears the freight clearing account. Which action does she use?',
      form: {
        navPath: 'Accounts payable > Invoices > Invoice journal > Lines',
        title: 'Vendor invoice journal',
        actions: ['New', 'Delete', 'Post', 'Post in batch', 'Validate', 'Validate voucher only', 'Simulate posting', 'Select voyage costs'],
        tabs: [
          {
            name: 'List',
            fields: [
              { id: 'button_settlement', label: 'Settle transactions', type: 'button' },
              { id: 'document_date_grid', label: 'Invoice date', type: 'date' },
              { id: 'ledger_journal_trans_invoice', label: 'Invoice', type: 'text' },
              { id: 'ledger_journal_trans_txt', label: 'Description', type: 'text', value: 'Ocean freight' },
              { id: 'ledger_journal_trans_amount_cur_credit', label: 'Credit', type: 'number' },
              { id: 'ledger_journal_trans_offset_account_type', label: 'Offset account type', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['action:Select voyage costs'],
      explanation:
        'Functions > Select voyage costs links the journal line to voyage costs, so posting the journal posts the actual cost against the estimate and clears the clearing account. Settle transactions settles vendor transactions, and typing the clearing account directly into Offset account can be blocked by Block manual posting to clearing account.',
      source: U.landedParams,
    },
    {
      id: 'a8-044',
      kind: 'mcq',
      objectiveId: '3.1.10',
      tier: 2,
      prompt: 'In the Landed cost module, when are ACTUAL voyage costs posted?',
      options: [
        'When the vendor invoice journal for the cost is posted.',
        'When the purchase order invoice for the goods is posted.',
        'When the goods-in-transit order is received.',
        'When the voyage is created.',
      ],
      answer: [0],
      explanation:
        'Estimated landed costs post with the purchase order invoice, while actual costs post when the vendor invoice journal is posted. Receiving goods and creating the voyage do not post the actual cost.',
      source: U.landedOverview,
    },
    {
      id: 'a8-045',
      kind: 'mcq',
      objectiveId: '3.1.10',
      tier: 3,
      prompt:
        'Halcyon uses moving average costing. Estimated freight was GBP 2.00 per unit, but the forwarder\'s invoice works out at GBP 2.50 per unit. Post adjustments as variance is Yes on Landed cost parameters. Where does the GBP 0.50 per unit go when the invoice journal posts?',
      options: [
        'To the moving average variance account on the cost type code.',
        'To the freight clearing account, where it stays until year end.',
        'Back to the vendor as a debit balance.',
        'To the charges code debit account.',
      ],
      answer: [0],
      explanation:
        'With Post adjustments as variance = Yes, differences between estimated and actual costs go to the moving average variance account set on the cost type code. The clearing account is cleared of the estimate, not left holding differences, and charges codes are a separate feature.',
      source: U.landedCostTypes,
    },
    {
      id: 'a8-046',
      kind: 'bucket',
      objectiveId: '3.1.10',
      tier: 2,
      prompt: 'Sort each invoice into the tool Halcyon should use.',
      buckets: ['Purchase order vendor invoice', 'Invoice journal', 'Invoice register and approval'],
      cards: [
        { text: 'Bearings bought on a PO that need three-way matching', bucket: 'Purchase order vendor invoice' },
        { text: 'Invoice that should apply a PO prepayment invoice', bucket: 'Purchase order vendor invoice' },
        { text: 'One-off cleaning bill, entered and approved by the AP clerk', bucket: 'Invoice journal' },
        { text: 'Shipping line freight bill linked to a voyage', bucket: 'Invoice journal' },
        { text: 'Utility bills logged on arrival and sent to budget holders for sign-off', bucket: 'Invoice register and approval' },
      ],
      explanation:
        'Matching and prepayment application need PO-based vendor invoices. Direct, self-approved non-PO costs and voyage cost bills use the invoice journal. When invoices must be logged first and approved later, use the invoice register, pool and approval journal.',
      source: U.trInvoiceTypes,
    },

    // ================================================= 3.1.5 Charges
    {
      id: 'a8-047',
      kind: 'form',
      objectiveId: '3.1.5',
      tier: 2,
      prompt:
        'Halcyon wants inbound freight on stocked items to become part of the item cost, while the vendor is owed the charge. Which field do you set to Item?',
      form: {
        navPath: 'Accounts payable > Charges setup > Charges code',
        title: 'Charges codes',
        actions: ['New', 'Delete', 'Translations', 'External codes'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'markup_table_tax_item_group', label: 'Item sales tax group', type: 'text' },
              { id: 'markup_table_max_amount', label: 'Maximum amount', type: 'number' },
            ],
          },
          {
            name: 'Posting',
            fields: [
              { id: 'cust_type', label: 'Debit type', type: 'lookup', group: 'Debit' },
              { id: 'cust_posting', label: 'Debit posting', type: 'lookup', group: 'Debit' },
              { id: 'cust_account', label: 'Debit account', type: 'lookup', group: 'Debit' },
              { id: 'vend_type', label: 'Credit type', type: 'lookup', group: 'Credit' },
              { id: 'vend_posting', label: 'Credit posting', type: 'lookup', group: 'Credit' },
              { id: 'vend_account', label: 'Credit account', type: 'lookup', group: 'Credit' },
            ],
          },
        ],
      },
      answer: ['cust_type'],
      explanation:
        'Debit type = Item adds the charge to the item cost, and Credit type = Customer/Vendor adds it to the vendor balance. Debit type = Ledger account with an expense account would expense it instead; Debit posting and Debit account are only used for the Ledger account type.',
      source: U.chargesCodes,
    },
    {
      id: 'a8-048',
      kind: 'match',
      objectiveId: '3.1.5',
      tier: 1,
      prompt: 'Match each automatic charges Category to how the charge is calculated.',
      pairs: [
        { left: 'Fixed', right: 'A fixed amount, on the header or lines' },
        { left: 'Pcs.', right: 'Per unit, on lines only' },
        { left: 'Percent', right: 'A percentage, on the header or lines' },
        { left: 'Intercompany percent', right: 'A percentage for intercompany orders, on lines only' },
        { left: 'External', right: 'Calculated by a third-party shipping carrier service' },
      ],
      explanation:
        'Pcs. and Intercompany percent are line-only categories. Fixed and Percent work at both levels, and tiered From amount and To amount ranges are available only for header-level Fixed or Percent charges.',
      source: U.trCharges,
    },
    {
      id: 'a8-049',
      kind: 'sequence',
      objectiveId: '3.1.5',
      tier: 2,
      prompt: 'Order the setup of an automatic insurance charge for all overseas suppliers.',
      steps: [
        'Create the charges code INSURANCE with its debit and credit posting',
        'Create a vendor charges group OVERSEAS and assign it to the overseas vendors',
        'In Automatic charges, create a Header-level record with Account code Group and Vendor relation OVERSEAS',
        'On the Lines FastTab, add the INSURANCE charges code with Category Percent and the charges value',
        'Set Find auto charges for header to Yes on Procurement and sourcing parameters',
      ],
      explanation:
        'The charges code must exist before it can be used in an auto charge. The vendor charges group is the Group relation, and the auto charge lines hold the code and rate. The procurement parameter makes header charges apply automatically on new POs.',
      source: U.autoCharges,
    },
    {
      id: 'a8-050',
      kind: 'mcq',
      objectiveId: '3.1.5',
      tier: 2,
      prompt:
        'Halcyon wants the system to flag any invoice where a FREIGHT charge exceeds GBP 500. Which settings are needed? (Choose two.)',
      options: [
        'Maximum amount = 500 on the FREIGHT charges code.',
        'Enable invoice matching validation on the Invoice validation tab of Accounts payable parameters.',
        'A Pcs. category auto charge with value 500.',
        'Credit Type = Item on the charges code.',
      ],
      answer: [0, 1],
      explanation:
        'The Maximum amount on the charges code validates vendor invoice charges, and the validation is switched on with Enable invoice matching validation. An auto charge sets a charge rather than capping it, and the credit type only controls posting.',
      source: U.chargesCodes,
    },
    {
      id: 'a8-051',
      kind: 'mcq',
      objectiveId: '3.1.5',
      tier: 3,
      prompt:
        'A pending vendor invoice has a fixed GBP 300 header freight charge. Halcyon wants it spread over the three invoice lines in proportion to their value so each item absorbs its share. What should you use?',
      options: [
        'Allocate charges with Charges allocation = Net amount.',
        'Allocate charges with Charges allocation = Per line.',
        'Change the auto charge Category to Pcs.',
        'Set Match charges on Accounts payable parameters.',
      ],
      answer: [0],
      explanation:
        'Allocate charges moves a fixed header charge to lines; Net amount allocates relative to each line amount. Per line splits it equally regardless of value, Pcs. changes how new charges are calculated, and Match charges only validates.',
      source: U.autoCharges,
    },
    {
      id: 'a8-052',
      kind: 'bucket',
      objectiveId: '3.1.5',
      tier: 1,
      prompt: 'Sort each auto charges setting into the level where it applies.',
      buckets: ['Header only', 'Line only', 'Header or line'],
      cards: [
        { text: 'Tiered From amount and To amount ranges based on order total', bucket: 'Header only' },
        { text: 'Item code and Item relation', bucket: 'Line only' },
        { text: 'Category Pcs.', bucket: 'Line only' },
        { text: 'Category Fixed', bucket: 'Header or line' },
        { text: 'Category Percent', bucket: 'Header or line' },
      ],
      explanation:
        'Item code and Item relation can be selected only for line-level auto charges, and Pcs. works only on lines. Tiered amounts are available only at the main (header) level, while Fixed and Percent work at both levels.',
      source: U.trCharges,
    },

    // ================================================= 3.1.11 Recurring vendor invoices
    {
      id: 'a8-053',
      kind: 'sequence',
      objectiveId: '3.1.11',
      tier: 2,
      prompt: 'Order the steps to bill Halcyon\'s monthly office rent as a recurring vendor invoice.',
      steps: [
        'Enable the AP recurring invoice feature in Feature management',
        'Create the vendor invoice template with posting profile, payment and invoice lines',
        'On the vendor, link the template with a start date and a Monthly frequency',
        'Run Generate vendor recurring invoices with the invoice date and template',
        'Post the pending recurring invoices for the recurrence ID',
      ],
      explanation:
        'The feature must be on before the pages appear. A template holds the invoice content, the vendor link holds the schedule, generation creates pending invoices under one recurrence ID, and posting finalises them.',
      source: U.trRecurring,
    },
    {
      id: 'a8-054',
      kind: 'form',
      objectiveId: '3.1.11',
      tier: 2,
      prompt:
        'The rent template must default the BACS payment method onto every generated invoice. Where do you set it on the template?',
      form: {
        navPath: 'Accounts payable > Invoices > Recurring invoices > Vendor invoice templates',
        title: 'Vendor invoice templates',
        actions: ['New', 'Delete', 'Copy', 'Charges', 'Assigned Vendors'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'vend_invoice_template_template_name', label: 'Template name', type: 'text', value: 'RENT' },
              { id: 'vend_invoice_template_template_description', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'administration_posting_profile', label: 'Posting profile', type: 'text', group: 'Administration' },
            ],
          },
          {
            name: 'Payment',
            fields: [
              { id: 'payment_payment', label: 'Terms of payment', type: 'text' },
              { id: 'payment_paym_mode', label: 'Method of payment', type: 'text' },
            ],
          },
          {
            name: 'Invoice lines',
            fields: [
              { id: 'vend_invoice_template_line_amount_cur', label: 'Amount', type: 'number' },
            ],
          },
        ],
      },
      answer: ['payment_paym_mode'],
      explanation:
        'The Method of payment is on the Payment FastTab of the template, while the posting profile sits on the General FastTab. Financial dimensions and invoice lines hold accounting and content, not payment defaults.',
      source: U.trRecurring,
    },
    {
      id: 'a8-055',
      kind: 'mcq',
      objectiveId: '3.1.11',
      tier: 1,
      prompt: 'Where do you assign a recurring invoice template to a vendor and set how often it is billed?',
      options: [
        'On the vendor record (Invoice tab, Recurring invoices).',
        'On the template\'s Invoice lines FastTab.',
        'On Accounts payable parameters, Invoice tab.',
        'On the Generate vendor recurring invoices dialog only.',
      ],
      answer: [0],
      explanation:
        'Templates are linked to vendors from the vendor page, where you enter start date, optional end date, frequency and optional maximum billing amount. The generation dialog only selects the invoice date and template.',
      source: U.recurring,
    },
    {
      id: 'a8-056',
      kind: 'mcq',
      objectiveId: '3.1.11',
      tier: 2,
      prompt: 'Which statements about recurring vendor invoices are true? (Choose two.)',
      options: [
        'One vendor can have several templates with different frequencies.',
        'Each generation run assigns one recurrence ID to the group of invoices it creates.',
        'A template can be linked to only one vendor.',
        'Deleting a generated invoice permanently stops that template for the vendor.',
      ],
      answer: [0, 1],
      explanation:
        'Multiple templates per vendor are allowed, and each generation run groups its invoices under one recurrence ID. One template can serve many vendors, and deleting an individual generated invoice resets the vendor recurrence so it can be regenerated.',
      source: U.recurring,
    },
    {
      id: 'a8-057',
      kind: 'mcq',
      objectiveId: '3.1.11',
      tier: 3,
      prompt:
        'Halcyon uses vendor invoice workflow. The AP clerk generated the March rent invoices but Post is not completing them. What is the most likely missing step?',
      options: [
        'Select Submit for the invoices so they go through workflow before posting.',
        'Re-create the template with a different posting profile.',
        'Change the frequency to Daily.',
        'Turn off the Enable AP recurring invoice feature.',
      ],
      answer: [0],
      explanation:
        'When workflows are enabled, recurring invoices must be submitted before they can be posted. The template, frequency and feature have nothing to do with the approval requirement.',
      source: U.recurring,
    },
    {
      id: 'a8-058',
      kind: 'match',
      objectiveId: '3.1.11',
      tier: 2,
      prompt: 'Match each recurring invoice element to where it is maintained.',
      pairs: [
        { left: 'Invoice lines, charges and accounting distributions', right: 'Vendor invoice template' },
        { left: 'Start date, end date, frequency and maximum billing amount', right: 'Vendor record, recurring invoices' },
        { left: 'Invoice date and template to generate', right: 'Generate vendor recurring invoices' },
        { left: 'Post and transfer', right: 'Post pending vendor recurring invoices' },
      ],
      explanation:
        'Content lives on the template, scheduling lives on the vendor link, the generation task creates invoices for a date, and posting happens on the pending recurring invoices page.',
      source: U.trRecurring,
    },

    // ================================================= 3.1.4 Vendor payment methods
    {
      id: 'a8-059',
      kind: 'match',
      objectiveId: '3.1.4',
      tier: 1,
      prompt: 'Match each method of payment Period value to how payments are created.',
      pairs: [
        { left: 'Invoice', right: 'One payment per invoice' },
        { left: 'Date', right: 'One payment for a vendor\'s invoices with the same due date' },
        { left: 'Week', right: 'One payment for a vendor\'s invoices due in the same week' },
        { left: 'Total', right: 'One payment for all of a vendor\'s invoices in the run' },
      ],
      explanation:
        'The Period field decides how invoices are totalled into payments during an automatic payment proposal. Total gives the fewest payments; Invoice gives one transfer per invoice.',
      source: U.trMethodOfPayment,
    },
    {
      id: 'a8-060',
      kind: 'form',
      objectiveId: '3.1.4',
      tier: 2,
      prompt:
        'Halcyon UK pays suppliers by SEPA credit transfer using an Electronic reporting format. Which field selects the ER configuration for the payment file?',
      form: {
        navPath: 'Accounts payable > Payment setup > Methods of payment',
        title: 'Methods of payment - vendors',
        actions: ['New', 'Delete', 'Payment specification', 'Payment fee setup', 'Remittance files for vendors', 'Bank accounts', 'File analyze'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'overview_paym_mode', label: 'Method of payment', type: 'text', value: 'SEPA' },
              { id: 'overview_paym_sum_by', label: 'Period', type: 'lookup' },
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
              { id: 'file_formats_use_gerconfiguration_for_return', label: 'Generic electronic Return format', type: 'toggle' },
              { id: 'file_formats_erreturn_configuration', label: 'Return format configuration', type: 'lookup' },
            ],
          },
        ],
      },
      answer: ['file_formats_erformat_mapping_id'],
      explanation:
        'With Generic electronic Export format set to Yes, the Export format configuration field selects the ER format, such as ISO20022 Credit transfer. The Setup button is for the older non-ER formats, the Return format fields handle files coming back from the bank, and Payment account only sets the paying bank.',
      source: 'https://learn.microsoft.com/en-us/dynamics365/finance/localizations/europe/set-up-method-payment-iso20022-credit-transfer',
    },
    {
      id: 'a8-061',
      kind: 'mcq',
      objectiveId: '3.1.4',
      tier: 1,
      prompt: 'Which Payment type triggers extra bank validations when it is used on a method of payment?',
      options: ['Electronic payment', 'Check', 'Promissory note', 'Other'],
      answer: [0],
      explanation:
        'Electronic payment performs bank validations that are skipped for other payment types. Other is the default for methods not otherwise classified, and Check and Promissory note don\'t trigger those validations.',
      source: U.trMethodOfPayment,
    },
    {
      id: 'a8-062',
      kind: 'mcq',
      objectiveId: '3.1.4',
      tier: 2,
      prompt:
        'A vendor offers a 2% cash discount if paid within 10 days, but tolerates a few days\' delay. Which method of payment field lets Halcyon still take the discount a little after the discount date?',
      options: ['Grace period', 'Period', 'Allow copies of payments', 'Payment account'],
      answer: [0],
      explanation:
        'The Grace period adds days to the cash discount date or due date to define the widest window in which the discount can still be obtained. Period controls how payments are totalled, and Allow copies of payments controls printing copies.',
      source: U.trMethodOfPayment,
    },
    {
      id: 'a8-063',
      kind: 'mcq',
      objectiveId: '3.1.4',
      tier: 3,
      prompt:
        'Halcyon runs centralized payments from HAL UK and pays invoices that HAL DE posted. The method of payment BACS exists in HAL UK. What must exist in HAL DE? (Choose two.)',
      options: [
        'A method of payment with the same ID, BACS.',
        'A vendor posting profile with the same ID as the one used in HAL UK.',
        'An identical bank account number on the BACS method in HAL DE.',
        'The same Period value on both methods of payment.',
      ],
      answer: [0, 1],
      explanation:
        'Centralized payments require matching method of payment IDs and posting profile IDs in the invoice companies. The settings behind those IDs do not have to match, so the bank account and period can differ.',
      source: U.centralizedSetup,
    },
    {
      id: 'a8-064',
      kind: 'bucket',
      objectiveId: '3.1.4',
      tier: 2,
      prompt: 'Sort each setting into the FastTab of the Methods of payment page where you set it.',
      buckets: ['General', 'File formats'],
      cards: [
        { text: 'Period', bucket: 'General' },
        { text: 'Payment type', bucket: 'General' },
        { text: 'Payment account and Bank transaction type', bucket: 'General' },
        { text: 'Export format', bucket: 'File formats' },
        { text: 'Remittance format', bucket: 'File formats' },
        { text: 'Generic electronic reporting', bucket: 'File formats' },
      ],
      explanation:
        'Behaviour and posting settings (period, payment type, account type, payment account, bank transaction type) are on the General FastTab. All file-related settings, including the ER toggle and export configuration, are on File formats.',
      source: U.trMethodOfPayment,
    },

    // ================================================= 3.1.12 Vendor payments, centralized payments, prepayments
    {
      id: 'a8-065',
      kind: 'sequence',
      objectiveId: '3.1.12',
      tier: 1,
      prompt: 'Order Halcyon\'s weekly vendor payment run.',
      steps: [
        'Create a vendor payment journal and open Lines',
        'Run Create payment proposal, selecting invoices by due date or cash discount',
        'Review the invoices and select Create payments',
        'Select Generate payments for one method of payment and bank account',
        'Post the journal',
      ],
      explanation:
        'The proposal selects invoices, Create payments builds the journal lines, Generate payments produces checks or the bank file, and posting updates the vendor and ledger. Generating before posting ensures what is sent to the bank matches what posts.',
      source: U.vendorPayment,
    },
    {
      id: 'a8-066',
      kind: 'mcq',
      objectiveId: '3.1.12',
      tier: 2,
      prompt:
        'The payment journal contains both check and electronic payment lines. What happens when you run Generate payments?',
      options: [
        'Only lines matching the selected method of payment and bank account are generated; you run it again for the other type.',
        'All lines are generated in one go into one combined file.',
        'The journal is rejected because it mixes payment types.',
        'Checks are generated first, then electronic payments, automatically.',
      ],
      answer: [0],
      explanation:
        'A payment journal can hold both types, but you can only generate one method of payment at a time for one bank account. Mixed journals are allowed and nothing is generated automatically for the other type.',
      source: U.vendorPayment,
    },
    {
      id: 'a8-067',
      kind: 'form',
      objectiveId: '3.1.12',
      tier: 2,
      prompt:
        'Halcyon pays a supplier GBP 20,000 in advance with no invoice yet. On the vendor payment line, which field flags this as a prepayment so it posts through the prepayment posting profile?',
      form: {
        navPath: 'Accounts payable > Payments > Vendor payment journal > Lines',
        title: 'Vendor payments',
        actions: ['New', 'Delete', 'Post', 'Post in batch', 'Validate', 'Validate voucher only', 'Simulate posting'],
        tabs: [
          {
            name: 'List',
            fields: [
              { id: 'ledger_journal_trans_trans_date', label: 'Date', type: 'date' },
              { id: 'ledger_journal_trans_amount_cur_debit', label: 'Debit', type: 'number', value: '20,000.00' },
              { id: 'ledger_journal_trans_currency_code1', label: 'Currency', type: 'text', value: 'GBP' },
              { id: 'ledger_journal_trans_paym_mode1', label: 'Method of payment', type: 'text' },
            ],
          },
          {
            name: 'Payment',
            fields: [
              { id: 'ledger_journal_trans_prepayment', label: 'Prepayment journal voucher', type: 'toggle' },
              { id: 'ledger_journal_trans_posting_profile', label: 'Posting profile', type: 'text' },
            ],
          },
        ],
      },
      answer: ['ledger_journal_trans_prepayment'],
      explanation:
        'Flagging the line as a prepayment posts it to the posting profile defined for prepayments on Accounts payable parameters and can calculate tax. Changing the Posting profile by hand does not flag the prepayment, and Payment status only tracks generation.',
      source: U.prepayments,
    },
    {
      id: 'a8-068',
      kind: 'mcq',
      objectiveId: '3.1.12',
      tier: 2,
      prompt: 'Which are required to pay invoices of HAL US and HAL DE from HAL UK with centralized payments? (Choose two.)',
      options: [
        'An organization hierarchy with the purpose Centralized payments that includes all three legal entities.',
        'Vendor accounts for the supplier in each company that share the same address book ID.',
        'The same chart of accounts structure and identical vendor account numbers in every company.',
        'A shared bank account in all three companies.',
      ],
      answer: [0, 1],
      explanation:
        'The Centralized payments hierarchy defines which companies can pay for which, and the shared party (address book) ID lets the payment company select the supplier\'s invoices elsewhere. Vendor account numbers can differ, and the bank account belongs to the paying company only.',
      source: U.centralizedSetup,
    },
    {
      id: 'a8-069',
      kind: 'mcq',
      objectiveId: '3.1.12',
      tier: 3,
      prompt:
        'HAL UK pays a EUR invoice posted by HAL DE. The controller wants realized exchange gains and losses booked in the paying company, and cash discounts booked in the company that owns the invoice. Where is this configured?',
      options: [
        'On the Intercompany accounting page: Post currency exchange gain or loss = Legal entity of the payment, Post cash discount = Legal entity of the invoice.',
        'On the vendor posting profile Table restrictions FastTab.',
        'On the method of payment General FastTab.',
        'On Accounts payable parameters: Cash discount administration = Specific.',
      ],
      answer: [0],
      explanation:
        'The Centralized payments settings on the intercompany relationship decide which company receives realized gains or losses and cash discounts. Cash discount administration affects which account overpayments use, not which company, and posting profiles and payment methods don\'t control this.',
      source: U.centralizedAp,
    },
    {
      id: 'a8-070',
      kind: 'match',
      objectiveId: '3.1.12',
      tier: 2,
      prompt: 'Match each payment proposal option to its effect.',
      pairs: [
        { left: 'Payment date', right: 'Used as the payment date for all payments created' },
        { left: 'Minimum payment date', right: 'Earliest date used; later due dates become the payment date' },
        { left: 'Records to include', right: 'Filters invoices, for example by vendor group or method of payment' },
        { left: 'Create payments without invoice preview', right: 'Skips the list of invoices and creates payments directly' },
        { left: 'Show payment overview', right: 'Shows the payments that will be created per vendor' },
      ],
      explanation:
        'These options let AP control dates and scope of a run. The minimum payment date lets Halcyon pay as late as possible while never paying before that date.',
      source: U.vendorPayment,
    },

    // ================================================= 3.1.8 AP foreign currency revaluation
    {
      id: 'a8-071',
      kind: 'match',
      objectiveId: '3.1.8',
      tier: 1,
      prompt: 'Match each foreign currency revaluation Method to its behaviour.',
      pairs: [
        { left: 'Standard', right: 'Posts the revaluation whether it is a gain or a loss' },
        { left: 'Minimum', right: 'Posts only when the result is a loss' },
        { left: 'Invoice date', right: 'Revalues back to the original rate, cancelling earlier revaluations' },
      ],
      explanation:
        'Standard is the usual method. Minimum suits prudent accounting that recognises unrealized losses but not gains. Invoice date restores the original accounting currency value.',
      source: U.reval,
    },
    {
      id: 'a8-072',
      kind: 'form',
      objectiveId: '3.1.8',
      tier: 2,
      prompt:
        'Halcyon wants revaluation entries to carry the financial dimensions of each original invoice, so unrealized gains and losses land on the same departments as the expense. Which field do you set?',
      form: {
        navPath: 'Accounts payable > Periodic tasks > Foreign currency revaluation',
        title: 'Foreign currency revaluation',
        actions: [],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'dialog_exch_principle', label: 'Method', type: 'lookup' },
              { id: 'dialog_posting_date', label: 'Considered date', type: 'date' },
              { id: 'dialog_exch_rate_date', label: 'Date of rate', type: 'date' },
              { id: 'dialog_posting_spec', label: 'Use posting profile from', type: 'lookup' },
              { id: 'dialog_dim_spec', label: 'Dimension', type: 'lookup' },
              { id: 'dialog_print', label: 'Print', type: 'toggle' },
            ],
          },
          {
            name: 'Text',
            fields: [
              { id: 'dialog_trans_exch_adj_txt', label: 'Description', type: 'text' },
            ],
          },
        ],
      },
      answer: ['dialog_dim_spec'],
      explanation:
        'Dimension = Posting copies the dimensions of the revalued transaction; Table uses the vendor\'s dimensions; None posts no dimensions. Use posting profile from decides the AP main account, not dimensions.',
      source: U.reval,
    },
    {
      id: 'a8-073',
      kind: 'mcq',
      objectiveId: '3.1.8',
      tier: 2,
      prompt:
        'HAL UK has an open invoice for EUR 10,000 posted at 0.85 (GBP 8,500). At month end the rate is 0.87. Using the Standard method, what does revaluation post?',
      options: [
        'An unrealized loss of GBP 200.',
        'An unrealized gain of GBP 200.',
        'A realized loss of GBP 200.',
        'Nothing, because the invoice is not yet paid.',
      ],
      answer: [0],
      explanation:
        'The liability is now 10,000 x 0.87 = GBP 8,700, so Halcyon owes GBP 200 more: an unrealized loss on an open item. It becomes realized only when the invoice is settled; revaluation exists precisely because the invoice is unpaid.',
      source: U.reval,
    },
    {
      id: 'a8-074',
      kind: 'sequence',
      objectiveId: '3.1.8',
      tier: 2,
      prompt: 'Order a safe month-end AP revaluation.',
      steps: [
        'Import or enter the month-end exchange rates',
        'Run Simulation with the same date and method to preview the unrealized gain or loss',
        'Run Foreign currency revaluation, choosing whether to print the report',
        'Review the run with Transactions on the Foreign currency valuation page',
      ],
      explanation:
        'Rates must exist for the date of rate. Simulation previews the result without posting. Print the report during the run, because it can\'t be reprinted afterwards, and use Transactions to see each revalued voucher.',
      source: U.reval,
    },
    {
      id: 'a8-075',
      kind: 'mcq',
      objectiveId: '3.1.8',
      tier: 2,
      prompt: 'Which statements about AP foreign currency revaluation are true? (Choose two.)',
      options: [
        'The revaluation report cannot be reprinted after the process completes.',
        'Revaluing an open transaction again creates a reversal of the previous unrealized amount and a new unrealized amount on the same voucher.',
        'Revaluation entries are validated against the account structure, so required dimensions block the run.',
        'Revaluation includes only invoices that are open today, regardless of the Considered date.',
      ],
      answer: [0, 1],
      explanation:
        'Print the report during the run, and each new revaluation reverses the previous one. Dimension validation against account structures is skipped (you get a warning with None), and the Considered date decides which transactions count as open, even ones settled later.',
      source: U.reval,
    },
    {
      id: 'a8-076',
      kind: 'mcq',
      objectiveId: '3.1.8',
      tier: 3,
      prompt:
        'From version 10.0.39, Halcyon wants AP revaluation for its FOREIGN vendor group to use a month-average exchange rate type, while other vendors use the ledger\'s rate type. What should you configure?',
      options: [
        'On Accounts payable parameters, Ledger and sales tax tab, set Exchange rate type source = Group, and define the rate types on the FOREIGN vendor group.',
        'Change the exchange rate type on the Ledger page to month-average.',
        'Set Use posting profile from = Select and choose a FOREIGN posting profile.',
        'Use the Minimum method for FOREIGN vendors only.',
      ],
      answer: [0],
      explanation:
        'The exchange rate type enhancement lets AP revaluation take rate types from the Ledger, the legal entity (Specific) or the vendor group (Group). Changing the ledger affects everything, and posting profile and method choices don\'t change which rates are used.',
      source: U.reval,
    },

    // ================================================= 3.2.1 Expense management configuration
    {
      id: 'a8-077',
      kind: 'mcq',
      objectiveId: '3.2.1',
      tier: 1,
      prompt: 'Shared categories can be shared between which modules?',
      options: [
        'Project and Expense, or Project and Production, but not Expense and Production.',
        'Any combination of Project, Expense and Production.',
        'Expense and Production only.',
        'Expense management only; they can\'t be shared.',
      ],
      answer: [0],
      explanation:
        'A shared category can be used by Projects with Expense or with Production, but never by Expense and Production together. Sharing with Project management and accounting is common for billable project expenses.',
      source: U.trExpCategories,
    },
    {
      id: 'a8-078',
      kind: 'form',
      objectiveId: '3.2.1',
      tier: 2,
      prompt:
        'Halcyon\'s sales reps should be reimbursed at different rates per vehicle type and annual mileage band. From the MILEAGE expense category, which action do you open?',
      form: {
        navPath: 'Expense management > Setup > General > Expense categories',
        title: 'Categories',
        actions: ['New', 'Delete', 'Mileage rate tiers'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'details_category_id', label: 'Category ID', type: 'text', value: 'MILEAGE' },
              { id: 'details_category_name', label: 'Category name', type: 'text' },
            ],
          },
          {
            name: 'Project',
            fields: [
              { id: 'identification_category_group_id', label: 'Category group', type: 'text' },
            ],
          },
          {
            name: 'Expense',
            fields: [
              { id: 'trv_identification_exp_type', label: 'Expense type', type: 'lookup', value: 'Mileage' },
              { id: 'trv_cost_type_ledger_dimension', label: 'Main account', type: 'lookup', group: 'Financial' },
            ],
          },
          {
            name: 'Allowed payment methods',
            fields: [
              { id: 'trv_validate_payment_pay_method', label: 'Payment method', type: 'text' },
            ],
          },
        ],
      },
      answer: ['action:Mileage rate tiers'],
      explanation:
        'Mileage rate tiers (under Category setup on the Action Pane) defines rates by vehicle type, cumulative annual quantity and date range, plus passenger credit. The Standard rate of mileage on parameters is only the fallback when no tier applies, and Expense type just identifies the category as mileage.',
      source: U.trMileage,
    },
    {
      id: 'a8-079',
      kind: 'match',
      objectiveId: '3.2.1',
      tier: 1,
      prompt: 'Match each per diem setting Calculate meal reduction by option to how the allowance is reduced.',
      pairs: [
        { left: 'Meal type per trip', right: 'Reduction per meal type (breakfast, lunch, dinner) across the whole trip' },
        { left: 'Meal type per day', right: 'Reduction per meal type for each day' },
        { left: 'Number of meals per day', right: 'Reduction based on how many meals were provided each day' },
      ],
      explanation:
        'The option on the Per diem tab of Expense management parameters decides how provided meals reduce the per diem. The mobile app follows the same setting.',
      source: U.perDiem,
    },
    {
      id: 'a8-080',
      kind: 'sequence',
      objectiveId: '3.2.1',
      tier: 2,
      prompt: 'Order the setup of a mileage expense that employees can claim.',
      steps: [
        'Create a shared category and set Can be used in Expense to Yes',
        'Set the expense type of the shared category to Mileage',
        'Create the expense category from the shared category with its main account and allowed payment methods',
        'Enter the Standard rate of mileage on Expense management parameters',
        'Optionally add Mileage rate tiers for vehicle types',
      ],
      explanation:
        'Expense categories are built on shared categories, so the shared category and its Mileage expense type come first. The standard rate is the default; tiers are an optional refinement that override it when they apply.',
      source: U.trMileage,
    },
    {
      id: 'a8-081',
      kind: 'bucket',
      objectiveId: '3.2.1',
      tier: 2,
      prompt: 'Sort each statement into the personal expense approach it describes.',
      buckets: ['Paid by the employee', 'Paid by the organization'],
      cards: [
        { text: 'The employee pays the card provider directly for personal charges', bucket: 'Paid by the employee' },
        { text: 'The company does not bear personal costs on the card bill', bucket: 'Paid by the employee' },
        { text: 'A report shows personal and corporate charges on the card', bucket: 'Paid by the employee' },
        { text: 'The company pays the entire card bill', bucket: 'Paid by the organization' },
        { text: 'Personal amounts are deducted from the employee, for example through pay', bucket: 'Paid by the organization' },
      ],
      explanation:
        'Both approaches handle personal charges on a corporate card; the choice is made on Expense management parameters. The difference is who pays the card provider for personal items: the employee directly, or the company, which then recovers it.',
      source: U.trPersonal,
    },
    {
      id: 'a8-082',
      kind: 'mcq',
      objectiveId: '3.2.1',
      tier: 3,
      prompt:
        'A UK engineer employed by HAL UK spends a week at the US plant on US work. HAL US must bear the cost, but the tax combination of HAL UK (the employer) should be used. What should you configure?',
      options: [
        'On the expense line select Legal entity = HAL US; on General ledger parameters set Legal entity for intercompany tax posting = Source and Apply sales tax taxation rules = No.',
        'On the expense line select Legal entity = HAL US; set Legal entity for intercompany tax posting = Destination.',
        'Hire the engineer in HAL US for the week.',
        'Post the expense in HAL UK and use a general journal to move it later.',
      ],
      answer: [0],
      explanation:
        'Selecting the borrowing legal entity on the line charges the cost to HAL US. Source (with Apply sales tax taxation rules = No) uses the loaning entity\'s tax groups, while Destination would use the borrowing entity\'s. Manual journals and re-hiring defeat the purpose of intercompany expenses.',
      source: U.trIcExpenses,
    },
    {
      id: 'a8-083',
      kind: 'mcq',
      objectiveId: '3.2.1',
      tier: 2,
      prompt: 'Which statements about per diem setup are true? (Choose two.)',
      options: [
        'Per diem locations must be set up before per diem rates.',
        'Per diem rates are entered per location and currency, with Hotel, Meals and Other amounts for a date range.',
        'Per diem rates are entered on the expense category Allowed payment methods tab.',
        'Per diems in the reimagined expense interface need no feature to be turned on.',
      ],
      answer: [0, 1],
      explanation:
        'Locations come first (Calculations and codes > Per diem locations), then rates per location and currency with Hotel, Meals and Other for a validity period. Rates are not on categories, and the reimagined interface needs the Per-diem for expense report re-imagined interface feature.',
      source: U.trPolicies,
    },

    // ================================================= 3.2.2 Create and manage expense reports
    {
      id: 'a8-084',
      kind: 'sequence',
      objectiveId: '3.2.2',
      tier: 1,
      prompt: 'Order the life of a Halcyon expense report.',
      steps: [
        'Create a new expense report with Title/Purpose and Location',
        'Add expense lines with category, amount, currency, date and merchant, and attach receipts',
        'Submit the report to workflow with a comment',
        'The approver approves the report',
        'Post the report from Approved expense reports',
      ],
      explanation:
        'Reports are created in the Expense management workspace, filled with lines and receipts, then submitted to workflow. Only approved reports, transferred to the general journal, can be posted to the general ledger.',
      source: U.trCreateReport,
    },
    {
      id: 'a8-085',
      kind: 'form',
      objectiveId: '3.2.2',
      tier: 2,
      prompt:
        'An engineer\'s GBP 640 hotel bill includes room nights, city tax and room service, and the Hotel category requires itemization. Which action does the engineer use on the expense line?',
      form: {
        navPath: 'Expense management > Workspaces > Expense management > Expense report > New expense',
        title: 'Expense lines',
        actions: ['New', 'New expense report', 'Split', 'Receipts', 'Itemize', 'Distribute amounts'],
        tabs: [
          {
            name: 'Expenses',
            fields: [
              { id: 'trv_exp_trans_cost_type', label: 'Expense category', type: 'text', value: 'Hotel' },
              { id: 'trv_exp_trans_trans_date', label: 'Transaction date', type: 'date' },
              { id: 'trv_exp_trans_merchant_id', label: 'Merchant', type: 'text' },
              { id: 'trv_exp_trans_pay_method', label: 'Payment method', type: 'text' },
              { id: 'trv_exp_trans_amount_curr', label: 'Transaction amount', type: 'number', value: '640.00' },
              { id: 'trv_exp_trans_exchange_code', label: 'Currency', type: 'text', value: 'GBP' },
              { id: 'trv_exp_trans_additional_information', label: 'Additional information', type: 'text' },
              { id: 'trv_exp_trans_inter_company_le', label: 'Legal entity', type: 'text' },
            ],
          },
        ],
      },
      answer: ['action:Itemize'],
      explanation:
        'Itemize splits one expense into subcategory lines (date, subcategory, amount, quantity), and the Itemizations tab tracks the itemized and remaining amounts against the total. Split divides an expense into separate expenses, and changing Expense category or Legal entity doesn\'t break the bill down.',
      source: U.trItemize,
    },
    {
      id: 'a8-086',
      kind: 'match',
      objectiveId: '3.2.2',
      tier: 2,
      prompt: 'Match each expense policy action to the policy type it represents.',
      pairs: [
        { left: 'Allow users to submit and approve but display warning message', right: 'Warning' },
        { left: 'Do not allow users to submit or approve and display error messages', right: 'Error' },
        { left: 'Do not allow users to submit until they enter a justification', right: 'Justification' },
      ],
      explanation:
        'Policies set at Expense management > Setup > Policies > Expense report use these actions. A warning flags the line for approvers, an error forces a correction, and a justification requires an explanation before submit or approval.',
      source: U.trPolicies,
    },
    {
      id: 'a8-087',
      kind: 'mcq',
      objectiveId: '3.2.2',
      tier: 2,
      prompt:
        'An engineer received a GBP 3,000 cash advance and submits expenses of GBP 2,790 paid in cash. What happens to the difference?',
      options: [
        'The engineer owes GBP 210 and returns it using the Return cash expense category.',
        'The company reimburses the engineer GBP 210.',
        'The GBP 210 is written off automatically as a travel expense.',
        'The advance stays open until the next trip.',
      ],
      answer: [0],
      explanation:
        'Expenses submitted against a paid cash advance adjust against it. Spending less than the advance means the employee returns the balance with the Return cash category, in the advance currency and rate. The company reimburses only if expenses exceed the advance.',
      source: U.cashAdvance,
    },
    {
      id: 'a8-088',
      kind: 'mcq',
      objectiveId: '3.2.2',
      tier: 3,
      prompt:
        'Halcyon\'s finance team spends hours each week posting approved expense reports by hand. They want approved reports to post without manual action. What should you configure?',
      options: [
        'An Expense report auto posting workflow.',
        'An Expense line item workflow.',
        'A Warning-type expense report policy.',
        'Evaluate policies when a line is saved on Expense management parameters.',
      ],
      answer: [0],
      explanation:
        'The Expense report auto posting workflow type posts expense reports automatically. Expense line item workflows handle line approvals, and policies or evaluation timing only control validation, not posting.',
      source: U.postExpense,
    },
    {
      id: 'a8-089',
      kind: 'mcq',
      objectiveId: '3.2.2',
      tier: 2,
      prompt: 'Which statements about creating and managing expense reports are true? (Choose two.)',
      options: [
        'An intercompany expense is created by selecting the Legal entity on the expense line details.',
        'Policy evaluation can run when a line is saved or when the report is submitted, set on Expense management parameters.',
        'Expense lines dated before a policy rule\'s Effective date are still evaluated against it.',
        'Expense reports post to the general ledger as soon as they are submitted.',
      ],
      answer: [0, 1],
      explanation:
        'The line\'s Legal entity charges the borrowing company, and evaluation timing is a parameter choice. Lines dated before a rule\'s Effective date are not evaluated, and posting happens only after approval, from Approved expense reports or an auto posting workflow.',
      source: U.trIcReport,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Accounts payable (AP)', definition: 'The liability for goods and services bought on credit that the company still owes to its vendors.', objectiveId: '3.1.2', url: U.postingProfiles },
    { term: 'Vendor group', definition: 'A required grouping of vendors that supplies defaults such as terms of payment and drives posting and statistics per group.', objectiveId: '3.1.2', url: U.trVendorGroups },
    { term: 'Vendor posting profile', definition: 'Setup assigning the summary (AP trade), arrival, offset and prepayment tax accounts to one vendor (Table), a group (Group) or all vendors (All).', objectiveId: '3.1.2', url: U.postingProfiles },
    { term: 'Summary account', definition: 'The AP trade main account on a vendor posting profile that vendor balances post to; normally set to Do not allow manual entry.', objectiveId: '3.1.2', url: U.postingProfiles },
    { term: 'Add vendor to another legal entity', definition: 'Action that makes an existing vendor party available in another company, choosing its vendor group, currency and hold status there.', objectiveId: '3.1.2', url: U.vendorAccounts },
    { term: 'Vendor bank account approval', definition: 'Workflow that requires approval of new or changed vendor bank accounts for fields marked IsEnabled, tracked by Review status.', objectiveId: '3.1.6', url: U.bankWorkflow },
    { term: 'Prenote', definition: 'A zero or small-value ACH request used to validate vendor bank details before the first electronic payment.', objectiveId: '3.1.6', url: U.trBankApprovals },
    { term: 'Proposed changes', definition: 'Pending new values for approval-protected vendor or bank fields that only update the record after workflow approval.', objectiveId: '3.1.7', url: U.vendorWorkflow },
    { term: 'Data entity behavior', definition: 'Parameter deciding how imports treat protected fields: Allow changes without approval, Reject changes, or Create change proposals.', objectiveId: '3.1.7', url: U.vendorWorkflow },
    { term: 'Three-way matching', definition: 'Line matching that compares invoice price with the purchase order and invoice quantity with matched product receipt quantity.', objectiveId: '3.1.1', url: U.matchingOverview },
    { term: 'Price tolerance', definition: 'Accepted percentage variance between invoice and PO net unit price; the legal entity default is 0%.', objectiveId: '3.1.1', url: U.matchingSetup },
    { term: 'Vendor invoice policy', definition: 'Rule-based check run on vendor invoices at posting or workflow submission; not applied to invoice register or invoice journal.', objectiveId: '3.1.1', url: U.invoicePolicies },
    { term: 'Prepayment invoice', definition: 'An invoice for a deposit defined on a purchase order (one per PO) that is paid and later applied to the final invoice.', objectiveId: '3.1.3', url: U.prepayments },
    { term: 'Credit memo', definition: 'Document that reduces the amount owed to a vendor, used because posted invoices cannot be edited.', objectiveId: '3.1.3', url: U.trCreditMemos },
    { term: 'Include in automated processing', definition: 'Invoice header option that puts a vendor invoice into vendor invoice automation; such invoices cannot be edited.', objectiveId: '3.1.9', url: U.autoOverview },
    { term: 'Invoice register', definition: 'Journal that pre-registers vendor invoices to arrival and offset accounts and sends them to the invoice pool for approval.', objectiveId: '3.1.10', url: U.trInvoiceTypes },
    { term: 'Voyage', definition: 'In Landed cost, a shipment of PO lines in containers whose estimated and actual costs, such as freight and duty, are allocated to items.', objectiveId: '3.1.10', url: U.landedOverview },
    { term: 'Charges code', definition: 'Code for an extra cost such as freight, whose debit and credit types decide whether it is expensed, added to item cost or owed to the vendor.', objectiveId: '3.1.5', url: U.chargesCodes },
    { term: 'Auto charges', definition: 'Charges applied automatically to purchase order headers or lines for specific, grouped or all vendors and items.', objectiveId: '3.1.5', url: U.trCharges },
    { term: 'Vendor invoice template', definition: 'A saved vendor invoice used to generate recurring invoices for vendors on a set frequency.', objectiveId: '3.1.11', url: U.trRecurring },
    { term: 'Method of payment', definition: 'Setup defining how vendors are paid: period grouping, payment type, paying bank account and export file format.', objectiveId: '3.1.4', url: U.trMethodOfPayment },
    { term: 'Payment proposal', definition: 'Query in the vendor payment journal that selects open invoices to pay by due date or cash discount date.', objectiveId: '3.1.12', url: U.vendorPayment },
    { term: 'Centralized payments', definition: 'Paying or receiving in one legal entity on behalf of others, with automatic due-to and due-from settlement entries.', objectiveId: '3.1.12', url: U.centralizedSetup },
    { term: 'Foreign currency revaluation (AP)', definition: 'Periodic task that restates open foreign-currency vendor transactions at a new rate and posts unrealized gains or losses.', objectiveId: '3.1.8', url: U.reval },
    { term: 'Shared category', definition: 'Category shared across legal entities that is the basis for expense categories; usable in Project with Expense or Production.', objectiveId: '3.2.1', url: U.trExpCategories },
    { term: 'Per diem', definition: 'A fixed daily allowance by location for hotel, meals and other costs, reduced for provided meals.', objectiveId: '3.2.1', url: U.trPolicies },
    { term: 'Mileage rate tiers', definition: 'Expense category setup giving mileage rates by vehicle type, cumulative annual distance band and date range, plus passenger credit.', objectiveId: '3.2.1', url: U.trMileage },
    { term: 'Expense report', definition: 'A document grouping an employee\'s expenses for approval through workflow and posting to the general ledger.', objectiveId: '3.2.2', url: U.trCreateReport },
  ],
};

export default pack;
