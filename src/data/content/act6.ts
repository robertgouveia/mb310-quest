// Act 6 (part A) - Sales & Collections: accounts receivable (MB-310 objectives 2.1.1-2.1.13)
// Missions a6m1-a6m4. Credit and collections (a6m5-a6m7) live in act6b.ts.
// Every item is backed by the Microsoft Learn page in its `source` field.
import type { ContentPack } from '../../types';

const AR = 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable';
const TR = 'https://learn.microsoft.com/en-us/training/modules';
const SYS = 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/sysadmin';
const PS = 'https://learn.microsoft.com/en-us/dynamics365/finance/public-sector';

const U = {
  // Customers, groups, shared customers
  trCustomers: `${TR}/configure-accounts-receivable-dyn365-finance/8-customers`,
  copyCustomer: `${AR}/copy-customer`,
  dataSharing: `${SYS}/cross-company-data-sharing`,
  srsOverview: `${SYS}/srs-overview`,
  drsTables: `${SYS}/drs-srs-tables`,
  gab: 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/organization-administration/overview-global-address-book',
  arSetup: `${AR}/accounts-receivables-set-up-overview`,
  // Change approvals
  custWorkflow: `${AR}/customer-workflow`,
  // Posting profiles
  postingProfiles: `${AR}/customer-posting-profiles`,
  pstgOverview: 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/pstg-prfles-ovrvw',
  arPosting: 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/accts-recvble-posting',
  // Bank accounts
  custBank: `${TR}/configure-cash-bank-management-dyn365-finance/set-up-bank-accounts-customer`,
  ddMandate: `${AR}/tasks/create-direct-debit-mandate-customer`,
  sepaMandate: `${AR}/sepa-direct-debit-mandate`,
  sepaOverview: `${AR}/sepa-direct-debit-overview`,
  // Invoicing
  custInvoices: `${AR}/configure-customer-invoices`,
  fti: `${AR}/create-free-text-invoice-new`,
  ftiTemplate: `${AR}/create-free-text-invoice-template-new`,
  assignTemplate: `${AR}/tasks/assign-free-text-invoice-template-customer`,
  postRecurring: `${AR}/tasks/post-recurring-free-text-invoices`,
  recurring: `${AR}/set-up-process-recurring-invoices`,
  trFti: `${TR}/accounts-receivable-daily-procedures-dyn365-finance/2-free-text-inv`,
  trRecurring: `${TR}/accounts-receivable-daily-procedures-dyn365-finance/3-pay-free-text-inv`,
  trSoInvoice: `${TR}/accounts-receivable-daily-procedures-dyn365-finance/4-pay-cust-invoice`,
  soInvoices: `${AR}/tasks/create-sales-order-invoices`,
  returnInvoice: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/perform-invoice-updates-for-returns',
  salesReturns: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/sales-returns',
  // Batch
  batchOverview: `${SYS}/batch-processing-overview`,
  batchJob: 'https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/sysadmin/create-batch-job',
  invLog: `${AR}/cust-inv-log-frame`,
  // Billing classification (public sector)
  billing: `${PS}/billing-classifications-billing-codes-public-sector`,
  createBilling: `${PS}/tasks/create-billing-classification-public-sector`,
  ftiPublic: `${PS}/free-text-invoices-public-sector`,
  trBilling: `${TR}/configure-public-sector-dyn365-finance/5-billing-codes-free-text-inv`,
  // Payment methods and payments
  payMethod: `${AR}/tasks/establish-customer-method-payment`,
  trPayMethod: `${TR}/configure-accounts-receivable-dyn365-finance/7-methods-payment-control`,
  bridged: `${AR}/set-up-and-process-bridged-payments`,
  payOverview: 'https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/tasks/customer-payment-overview',
  trSettle: `${TR}/accounts-receivable-daily-procedures-dyn365-finance/5-settle-undo`,
  partialPay: `${AR}/customer-payments-partial-amount`,
  ddPayments: 'https://learn.microsoft.com/en-us/dynamics365/finance/localizations/europe/create-payments-customers-who-have-direct-debit-mandates',
  // Charges
  charges: `${AR}/create-charges-codes`,
  autoCharges: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/automatic-charges-allocation',
  trCharges: `${TR}/configure-accounts-receivable-dyn365-finance/10-ar-charges`,
  // Holds
  orderHolds: 'https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/tasks/manage-order-holds',
  cmSetup: `${AR}/cm-setup-information`,
  creditHolds: `${AR}/cm-sales-order-credit-holds`,
  holdShipment: 'https://learn.microsoft.com/en-us/troubleshoot/dynamics-365/supply-chain/warehousing/shipment-cannot-be-confirmed-customer-is-on-hold-error',
  // Revaluation
  fxReval: 'https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/foreign-currency-revaluation-accounts-payable-accounts-receivable',
  revalProfile: 'https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/currency-revalue-posting-profile',
};

const pack: ContentPack = {
  actId: 'a6',

  // ===================================================================
  // BRIEFINGS
  // ===================================================================
  briefings: [
    // ------------------------------------------------------------ a6m1
    {
      missionId: 'a6m1',
      story:
        "Sam Okoro, Credit Manager: \"Our customer list is a mess. The UK and German teams created the same retailer twice with different numbers, nobody knows why some invoices hit the wrong receivables account, and last month someone changed a customer's credit limit and bank details with no sign-off. Before we chase a single late payment, I need clean customer master data, correct ledger postings and an approval trail.\"",
      concepts: [
        {
          heading: 'Accounting basics: what accounts receivable is',
          body:
            "When Halcyon sells on credit, the customer owes money until they pay. That amount is an asset called accounts receivable (AR).\n\n- Posting an invoice: debit AR (the customer owes more), credit revenue.\n- Receiving a payment: debit bank, credit AR.\n\nD365 keeps the detail per customer in the AR subledger (customer transactions) and the total in one or more AR main accounts in the general ledger. The two must always agree, which is why the AR main account is usually blocked for manual entry and posted only by the system.",
        },
        {
          heading: 'Customers and customer groups',
          body:
            "Every AR transaction belongs to a customer (Accounts receivable > Customers > All customers). The customer record supplies defaults such as currency, terms of payment and method of payment to every document.\n\n- A customer group is mandatory on every customer, so at least one group must exist (Accounts receivable > Setup > Customer groups).\n- Groups hold shared defaults such as terms of payment and settle period, and drive ledger posting and statistics.\n- Customer templates speed up creation.\n- One-time customers use a default template customer and a number sequence set on Accounts receivable parameters.",
        },
        {
          heading: 'Shared customers across legal entities',
          body:
            "The name, addresses and contact details live on a party in the global address book. One party can be a customer in several legal entities, and an address change updates every role.\n\n- **Copy customer**: in the Create customer dialog, search the name, set Copy customer = Yes and pick the source legal entity. Use a **shared** number sequence in each legal entity to keep the same customer ID.\n- **Cross-company data sharing**: duplicate record sharing copies records; master company sharing (GA in 10.0.43) keeps one record that child companies share. The Customer and vendor master data sharing feature is in Feature management from 10.0.12.\n- Gotchas: no transactional data, no financial dimension fields (default dimensions only if all are global, 10.0.43), not with dual-write.",
        },
        {
          heading: 'Customer posting profiles',
          body:
            "A posting profile tells D365 which AR main account to use (Accounts receivable > Setup > Customer posting profiles).\n\n- Account code: **Table** (one customer), **Group** (customer group) or **All**. The search order is Table, then Group, then All.\n- Summary account = the AR trade account (posting type Customer balance).\n- Other accounts: Liquidity account for payments (cash flow forecast only), Sales tax prepayments, Liabilities for discount account.\n- Table restrictions: Settlement, Interest, Collection letter and Close (profile to switch to when fully settled).\n- The default profile is set on AR parameters, Ledger and sales tax tab. Many companies add a second profile for prepayments.",
        },
        {
          heading: 'Customer change approvals',
          body:
            "Customer workflow (from version 8.0.4) sends changes to sensitive fields for approval.\n\n1. Accounts receivable parameters > General tab > Customer approval FastTab: Enable customer approvals = Yes.\n2. Select Enable for each protected field (for example Credit limit).\n3. Data entity behavior for imports: Allow changes without approval, Reject changes, or Create change proposals.\n4. Accounts receivable workflows: create a Proposed customer change workflow.\n\nWhen a user edits a protected field, the Proposed changes page shows the old and new value and the field reverts. The user selects Workflow > Submit (status Changes pending approval). Values update only after approval.\n\n**Gotcha:** for customers, Create change proposals starts the workflow automatically.",
        },
        {
          heading: 'Bank accounts for customers',
          body:
            "To collect money electronically (direct debits) you need the customer's bank details.\n\n- All customers > Customer tab > Set up > **Bank accounts** opens Customer bank accounts. A customer can have several.\n- FastTabs: General (routing number, SWIFT, IBAN, currency), Payment (text code, message to bank, cross rate), Prenotes, Address, Contact information.\n- Select the default account in the **Bank account** field on the customer's Payment defaults FastTab.\n- SEPA direct debits also need a direct debit mandate on the customer, and a method of payment with Payment type Electronic payment and Require mandate = Yes.",
        },
      ],
      example: {
        heading: 'Worked example: setting up Brightwater Retail',
        body:
          "Brightwater Retail buys from Halcyon UK and Halcyon Germany.\n\n- The UK team creates customer C-0420 in group WHOLESALE (terms Net 30). The number sequence for customers is shared.\n- The German team opens Create customer, types \"Brightwater\", sets Copy customer = Yes, Legal entity = UK, and saves. C-0420 now exists in Germany with the same party address.\n- Posting profile GEN has three lines: Group WHOLESALE to 130100, Group EMP to 130200, All to 130100. Brightwater's invoices hit 130100.\n- Credit limit and Bank account are enabled for approval. When Grace in AR raises the limit from 50,000 to 80,000, the value stays at 50,000 until Sam approves the workflow.\n- Brightwater's IBAN is stored under Bank accounts and selected on Payment defaults.",
      },
      learnLinks: [
        { title: 'Training: Create and maintain customers', url: U.trCustomers },
        { title: 'Copy customers by using shared number sequences', url: U.copyCustomer },
        { title: 'Cross-company data sharing', url: U.dataSharing },
        { title: 'Cross-company data sharing overview', url: U.srsOverview },
        { title: 'Global address book overview', url: U.gab },
        { title: 'Customer posting profiles', url: U.postingProfiles },
        { title: 'Posting profiles overview', url: U.pstgOverview },
        { title: 'Customer workflow', url: U.custWorkflow },
        { title: 'Training: Set up bank accounts for customers', url: U.custBank },
        { title: 'Create a direct debit mandate for a customer', url: U.ddMandate },
      ],
    },
    // ------------------------------------------------------------ a6m2
    {
      missionId: 'a6m2',
      story:
        "Sam Okoro: \"Half our money problems start before collections. We rent warehouse space to two tenants and invoice them by hand every month, so some months nobody does it. Sales orders sit shipped but not invoiced for weeks, and when a price is wrong people try to edit posted invoices. I want every invoice type set up properly and the bulk of it running in batch overnight.\"",
      concepts: [
        {
          heading: 'Invoice types in accounts receivable',
          body:
            "An invoice is the bill that turns a sale into a receivable.\n\n- **Sales order invoice**: based on a sales order with item numbers. It updates inventory and posts revenue through item posting setup.\n- **Free text invoice (FTI)**: no sales order and no item numbers. Each line has a description, a main account (for example rental income) and an amount. Typical uses: services, rent, selling a fixed asset.\n- **Credit note (credit memo)**: a negative invoice that reduces what the customer owes.\n- **Pro forma invoice**: a preview that is processed and then rolled back, with no ledger impact.",
        },
        {
          heading: 'Free text invoices and corrections',
          body:
            "Accounts receivable > Invoices > All free text invoices.\n\n- Lines: Description, Main account, Sales tax group, Item sales tax group, Quantity, Unit price, Amount.\n- **Distribute amounts** splits a line over several accounts or dimensions. The subledger journal shows the full entry before posting. You can't edit it; change the distributions or posting profile instead.\n- Charges, Totals and Sales tax are on the Action Pane. The invoice number is assigned at posting.\n- Posted FTIs can't be edited. **Correct invoice** (Cancel menu) creates a corrected invoice and, on posting, a canceling invoice settled against the original. It needs the Free text invoice correction configuration key.",
        },
        {
          heading: 'Recurring free text invoices',
          body:
            "Use these when a customer is billed the same amount regularly.\n\n1. Create a template: Accounts receivable > Invoices > Recurring invoices > Free text invoice templates (or Save to template from an FTI).\n2. Assign it to the customer: customer > Invoice tab > Recurring invoices. Set Billing start date, No end date or Billing end date, Maximum cumulative amount, and Recurrence pattern (Daily, Weekly, Monthly, Yearly) with Per.\n3. Generate the recurring invoices. Each run gets one recurrence ID.\n4. Review, Validate and Post on Post recurring invoices. Deleting a generated invoice resets the recurrence so it can be regenerated.\n\nA customer can have several templates with different frequencies.",
        },
        {
          heading: 'Sales order invoices and credit notes',
          body:
            "Invoice from the sales order (Invoice > Generate > Invoice). Key Posting invoice parameters: Quantity (for example Packing slip or All), Posting (clear it for pro forma), Print, Check credit limit, Summary update for (None, Invoice account, Order, Automatic summary, Packing slip) and Arrange to combine orders.\n\n**Credit notes:** you can't change a posted invoice. Use Sell > Credit note to copy lines with negative quantities, then invoice them. Options include Invert sign, Copy charges, Recalculate price and Copy precisely.\n\n**Price correction gotcha:** first credit with Invert sign = Yes and Recalculate price = No and invoice. Then repeat with Invert sign = No and Recalculate price = Yes and invoice again.\n\nReturn orders are invoiced from All sales orders (order type Returned order).",
        },
        {
          heading: 'Batch processing of invoices',
          body:
            "Batch jobs run work on the server in the background, can recur (for example nightly) and can send alerts.\n\n- **Sales orders**: Accounts receivable > Invoices > Batch invoicing > Invoice. Use Select to build the query, turn on **Late selection** so the query runs when the batch runs, then select Batch, set Batch processing = Yes and add a Recurrence.\n- **Free text invoices**: post from the list in batch. AR parameters > Updates: **Stop posting of free text invoices on first error**. Yes stops the job (status Error). No skips the failing invoice and the batch ends normally.\n- The features Free text invoice batch posting process improvement and Free text invoice posting improvement for totals calculation speed up posting.",
        },
        {
          heading: 'Billing classifications and billing codes',
          body:
            "This is a public sector feature for organising free text invoices.\n\n- **Billing classification** (Accounts receivable > Setup > Billing classifications): groups similar FTIs and holds terms of payment, interest and collection letter settings, number sequences, and the allowed billing codes.\n- **Billing code**: default values for an FTI line: rate (which can be a script), accounting distribution, sales tax, effective and expiration dates, custom fields.\n- Enable on AR parameters > General > Sales setup FastTab: **Use billing classifications**. From then on every FTI needs a classification, including unposted ones.\n- A billing code belongs to only one classification. To reuse one, create duplicate codes.",
        },
      ],
      example: {
        heading: 'Worked example: Halcyon warehouse rent',
        body:
          "Halcyon UK rents a bay to tenant Kestrel Logistics for GBP 2,500 a month plus VAT.\n\n- Template RENT-BAY4: one line, main account 412000 Rental income, unit price 2,500.\n- On Kestrel's Recurring invoices: Billing start date 1 January, Monthly, Per = 1, Maximum cumulative amount 30,000. Invoice generation stops after the twelfth invoice (12 x 2,500 = 30,000).\n- On 1 March, generating recurring invoices creates one invoice under a new recurrence ID. The clerk validates and posts it.\n- In March a tenant is overbilled GBP 500 on a one-off FTI of 3,000. The clerk uses Correct invoice: a corrected invoice of 2,500 is posted, plus a canceling invoice of -3,000 settled against the original, so the customer owes 2,500.",
      },
      learnLinks: [
        { title: 'Create a customer invoice', url: U.custInvoices },
        { title: 'Create a free text invoice', url: U.fti },
        { title: 'Training: Create free text invoices', url: U.trFti },
        { title: 'Set up and process recurring invoices', url: U.recurring },
        { title: 'Assign a free text invoice template to a customer', url: U.assignTemplate },
        { title: 'Training: Create and handle payments of customer invoices for sales orders', url: U.trSoInvoice },
        { title: 'Create sales order invoices', url: U.soInvoices },
        { title: 'Perform invoice updates for returns', url: U.returnInvoice },
        { title: 'Batch processing overview', url: U.batchOverview },
        { title: 'Billing classifications and billing codes in the public sector', url: U.billing },
        { title: 'Training: Configure billing codes for free text invoices', url: U.trBilling },
      ],
    },
    // ------------------------------------------------------------ a6m3
    {
      missionId: 'a6m3',
      story:
        "Sam Okoro: \"Cheques, bank transfers and direct debits all land in one bucket, so we never know what has actually cleared. Payments are posted without being matched to invoices, and freight we pay on behalf of customers is never recharged. Let's get payment methods, payment entry and charges right.\"",
      concepts: [
        {
          heading: 'Accounting basics: cash receipts and settlement',
          body:
            "When a customer pays, Halcyon debits the bank and credits AR. Recording the money is only half the job. You must also **settle** the payment against the invoice it pays, so the invoice closes and collections stop chasing it.\n\n- Payment equals invoice: both close.\n- Underpayment: the invoice stays open for the rest.\n- Overpayment: the invoice closes and the payment stays open for the excess.\n- A payment with no invoice yet (a prepayment) can be posted and settled later.",
        },
        {
          heading: 'Methods of payment',
          body:
            "Accounts receivable > Payments setup > Methods of payment. Assign them to customers, journals and sales orders.\n\n- **Payment status**: a payment can be posted only when its status matches.\n- **Period**: how payments are created, for example Invoice for one payment per invoice.\n- **Payment type** (for example Electronic payment), **Account type** (usually Bank), **Payment account**, **Bank transaction type** (eases reconciliation).\n- **Bridging posting** + **Bridging account**: post first to a holding main account until the money clears, then move it with a general journal (Functions > Select bridged transactions).\n- File formats: Export, Import (AR only), Return, Remittance, or Generic electronic reporting.",
        },
        {
          heading: 'Payment control',
          body:
            "The Payment control FastTab adds checks that run when a journal using this method is posted:\n\n- Check number is mandatory\n- Payment reference is mandatory\n- Deposit slip is mandatory\n- Offset account has the type bank\n- Bank transaction type is mandatory\n\nFor direct debits, set Require mandate = Yes (available only with Payment type Electronic payment).",
        },
        {
          heading: 'Entering and settling customer payments',
          body:
            "Accounts receivable > Payments > Customer payment journal.\n\n- **Enter customer payments**: one payment at a time. Enter the customer (or find it from the Transaction), payment reference, amount, mark invoices, then Save in journal.\n- **Lines > Settle transactions**: mark the invoices a line pays.\n- **Payment proposal**: creates lines for due invoices, typically for direct debits.\n- The payment reference is required only when the payment goes on a deposit slip.\n- AR parameters > Settlement: **Automatic settlement**, Prioritize settlement and Mark by priority.\n- **Full settlement** closes an invoice despite a small agreed shortfall; the difference posts as extra cash discount.",
        },
        {
          heading: 'Charges codes',
          body:
            "Charges are amounts on top of the item lines, such as freight, handling or an invoice fee.\n\nAccounts receivable > Charges setup > Charges code:\n- Charges code, Description, optional Item sales tax group, Prorate (sales only).\n- Posting FastTab: Debit and Credit **Type** (Customer/Vendor, Ledger account or Item), plus Posting type and Account for ledger types.\n- When the customer pays the charge: Debit = Customer/Vendor, Credit = Ledger account (revenue).\n\nTo apply a charge to a single document, select **Charges** on the sales order or free text invoice and enter the charges code and value.",
        },
        {
          heading: 'Auto charges',
          body:
            "Accounts receivable > Charges setup > Auto charges apply charges automatically when the order is created.\n\n- **Level**: Header or Line.\n- **Account code** Table, Group (customer charges group) or All, plus Customer relation. Line level also has Item code. Sales orders also have Mode of delivery code.\n- Lines: Currency, Charges code, Category, Charges value, From amount / To amount (tiered), Keep (keeps the charge after invoicing).\n- Categories: Fixed and Percent (header or line); Pcs., Intercompany percent, Specific unit and Specific unit match (line only); External (carrier).\n- AR parameters > Prices: **Find auto charges for header** and **for line** must be Yes.",
        },
      ],
      example: {
        heading: 'Worked example: freight and a short payment',
        body:
          "Auto charge for customer charges group EXPORT: Level Header, Category Fixed, Charges code FREIGHT, value GBP 45. Charges code FREIGHT posts Debit Customer/Vendor, Credit Ledger account 403100 Freight income.\n\nKestrel Logistics orders goods worth GBP 1,955. The order total becomes 1,955 + 45 = 2,000 (VAT ignored).\n\nKestrel pays GBP 1,990 by bank transfer using method BANKTRF (bridging posting to 110900 until cleared). Grace enters it in Enter customer payments and marks the 2,000 invoice. Halcyon agrees to waive 10, so she selects Full settlement. The invoice closes and 10 posts to the cash discount account.",
      },
      learnLinks: [
        { title: 'Establish customer method of payment', url: U.payMethod },
        { title: 'Training: Methods of payment and payment control', url: U.trPayMethod },
        { title: 'Set up and process bridged payments', url: U.bridged },
        { title: 'Customer payment overview', url: U.payOverview },
        { title: 'Training: Settle transactions and undo settlements', url: U.trSettle },
        { title: 'Customer payments for a partial amount', url: U.partialPay },
        { title: 'Create charges codes', url: U.charges },
        { title: 'Training: Configure accounts receivable charges', url: U.trCharges },
        { title: 'Automatic application of charges', url: U.autoCharges },
      ],
    },
    // ------------------------------------------------------------ a6m4
    {
      missionId: 'a6m4',
      story:
        "Sam Okoro: \"Two things keep me up at night. First, we ship to customers who are clearly in trouble, because nobody can stop an order or a customer quickly. Second, our US and euro customers owe us millions in foreign currency, and the board sees a pound value that is three months out of date. I need proper holds and a month-end revaluation of what customers owe.\"",
      concepts: [
        {
          heading: 'Why holds matter',
          body:
            "A hold stops a process until someone checks it. In AR you can hold at three levels:\n\n- **Customer**: stop invoicing and delivery for the whole account.\n- **Order**: stop one sales order from being picked, packed or invoiced.\n- **Transaction**: stop a journal transaction from posting until a date.\n\nHolds protect Halcyon from shipping goods it may never be paid for, and give a clear audit trail of who released what.",
        },
        {
          heading: 'Customer-level holds',
          body:
            "On the customer, the **Invoicing and delivery on hold** field on the **Credit and collections** FastTab blocks processing for that customer. For example, a shipment can't be confirmed while the customer is on hold. Set it back to **No** to release the customer.\n\nCredit management **account statuses** (Credit and collections > Setup > Credit management setup > Account statuses) link a credit standing such as Normal to an Invoicing and Delivery on hold setting: hold all processing, hold only invoicing, or hold nothing. **Status reasons** explain why a status was assigned.",
        },
        {
          heading: 'Order holds and transaction holds',
          body:
            "**Order hold codes** (Sales and marketing > Setup > Sales orders > Order hold codes):\n- Hold code, Description, **Role** (only users with this role can remove the hold), Default for sales order, **Remove inventory reservations**.\n- Add a hold on the order (Sales order tab > Functions > Order holds). The order shows Do not process, and picking and packing are disabled.\n- Manage them on the Order holds workbench: Check out, Clear checkout, Override checkout, then Clear holds, Clear and modify or Clear and submit.\n\n**Force credit hold** puts an order on the credit management hold list manually.\n\n**Transaction hold**: enter a release date on an AR transaction. It can be edited but not posted until that date (in the time zone of the user who last set it).",
        },
        {
          heading: 'Currency basics for receivables',
          body:
            "Halcyon UK keeps its books in GBP. When it invoices a US customer USD 100,000, the receivable is recorded in GBP at that day's rate. Until the customer pays, the GBP value of that USD balance moves with the exchange rate.\n\n- While the invoice is open, the difference is an **unrealized** gain or loss.\n- When it is settled, the difference becomes **realized**.\n\nForeign currency revaluation restates open (unsettled) AR transactions at a new rate and posts the unrealized difference, so the balance sheet shows today's value.",
        },
        {
          heading: 'Running AR foreign currency revaluation',
          body:
            "Accounts receivable > Periodic tasks > Foreign currency revaluation. Run **Simulation** first, then Foreign currency revaluation (now or in batch).\n\n- **Method**: Standard (gains and losses), Minimum (losses only), Invoice date (back to the original rate, canceling earlier revaluations).\n- **Considered date** picks open transactions; **Date of rate** picks the rate.\n- **Use posting profile from**: Posting or Select.\n- **Financial dimensions**: None, Table (customer's) or Posting (original transaction's). Not validated against account structures.\n- The report can't be reprinted. Revaluing again creates a reversal record plus a new one on the same voucher.\n- From 10.0.39, **Exchange rate type source** (Ledger, Specific, Group) on AR parameters > Ledger and sales tax.\n- Gain and loss accounts come from the currency revaluation posting profile, or the Ledger page if there isn't one.",
        },
      ],
      example: {
        heading: 'Worked example: revaluing a USD receivable',
        body:
          "On 10 January Halcyon UK invoices US customer Northgate Tools USD 100,000 at 1 USD = 0.80 GBP: receivable GBP 80,000.\n\n31 January, rate 0.78: revalued value 78,000. Standard method posts an unrealized loss of 2,000 (debit loss, credit AR).\n\n28 February, rate 0.82: revalued value 82,000. The system reverses January's 2,000 loss and posts a new unrealized gain of 2,000 against the original 80,000. Both records use the same voucher.\n\nIf Sam had used the Minimum method, January's 2,000 loss would post but a gain would not.\n\nWhen Northgate pays, the remaining difference becomes a realized gain or loss.",
      },
      learnLinks: [
        { title: 'Manage order holds', url: U.orderHolds },
        { title: 'Credit management setup', url: U.cmSetup },
        { title: 'Credit holds for sales orders', url: U.creditHolds },
        { title: "You can't confirm a shipment because the customer is on hold", url: U.holdShipment },
        { title: 'Training: Settle transactions and undo settlements (transaction holds)', url: U.trSettle },
        { title: 'Currency revaluation for Accounts payable and Accounts receivable', url: U.fxReval },
        { title: 'Currency revaluation posting profiles', url: U.revalProfile },
      ],
    },
  ],

  // ===================================================================
  // ITEMS
  // ===================================================================
  items: [
    // ================================================= 2.1.1 Customers, groups, shared customers
    {
      id: 'a6-001',
      kind: 'mcq',
      objectiveId: '2.1.1',
      tier: 1,
      prompt: 'Halcyon is setting up AR in a new legal entity. Why must at least one customer group exist before any customer is created?',
      options: [
        'A customer group must be specified on every new customer.',
        'Customer groups hold the number sequence for sales orders.',
        'The customer group is the party record in the global address book.',
        'Without a customer group the Customers page is hidden.',
      ],
      answer: [0],
      explanation:
        'A customer group is a mandatory field on the customer, so at least one group has to be set up first. Groups carry defaults such as terms of payment and ledger posting, but they are not party records and they do not control sales order numbering or page visibility.',
      source: U.trCustomers,
    },
    {
      id: 'a6-002',
      kind: 'mcq',
      objectiveId: '2.1.1',
      tier: 2,
      prompt:
        'Halcyon wants to copy customers from the UK legal entity into the German legal entity and keep the same customer ID in both. What is required?',
      options: [
        'Use the same shared number sequence for customer accounts in both legal entities.',
        'Use a number sequence with scope Legal entity in each company.',
        'Share only the Customer groups table with cross-company data sharing.',
        'Run Copy into legal entity for the Customers entity every night.',
      ],
      answer: [0],
      explanation:
        'Copying customers with the same ID relies on a shared number sequence assigned on the AR parameters (or customer group) in every legal entity involved. A legal-entity-scoped sequence would give a different number, sharing customer groups does not copy customers, and Copy into legal entity is a configuration data copy, not the copy customer feature.',
      source: U.copyCustomer,
    },
    {
      id: 'a6-003',
      kind: 'mcq',
      objectiveId: '2.1.1',
      tier: 3,
      prompt:
        'Halcyon wants all customers to be available with the same terms in its UK, US and German companies, maintained once. Which two statements about cross-company data sharing are true? (Choose two.)',
      options: [
        'Master company sharing keeps a single physical record in the master company that child companies share.',
        'Posted customer invoices can be shared between the companies in the policy.',
        'Cross-company data sharing cannot be used together with dual-write.',
        'Fields that reference financial dimensions are shared automatically for every customer.',
      ],
      answer: [0, 2],
      explanation:
        'Master company (single record) sharing virtually shares one record owned by the master company, and cross-company data sharing is not supported with dual-write. Transactional data can never be shared, and fields that reference financial dimensions cannot be shared (default dimensions only from 10.0.43, when all dimensions are global).',
      source: U.dataSharing,
    },
    {
      id: 'a6-004',
      kind: 'mcq',
      objectiveId: '2.1.1',
      tier: 3,
      prompt:
        'Brightwater Retail already exists as a customer in Halcyon UK. A German clerk is creating it in Halcyon Germany and wants to reuse the UK record rather than key everything again. After finding the party by name, which field must she set?',
      // The customer quick-create fields are added at runtime, so this one is a scenario question rather than a D365 screen.
      options: ['Copy customer', 'Customer group', 'Customer account', 'Tax exempt number'],
      answer: [0],
      explanation:
        'When the selected party has a customer role in another legal entity, setting Copy customer to Yes copies that customer into the current legal entity, and Legal entity then selects the source company. Typing a new Customer group or Customer account would just create a separate customer, and the tax exempt number is only a search route.',
      source: U.copyCustomer,
    },
    {
      id: 'a6-005',
      kind: 'sequence',
      objectiveId: '2.1.1',
      tier: 2,
      prompt: 'Put the steps to copy an existing customer from another legal entity in the correct order.',
      steps: [
        'Make sure the customer number sequence is shared and used in both legal entities.',
        'On All customers, select New to open the Create customer dialog.',
        'In the Name field, type characters of the customer name and select the matching party.',
        'Set Copy customer to Yes.',
        'In Legal entity, select the company to copy the customer from.',
        'Select Select, fix any validation errors, and save.',
      ],
      explanation:
        'The shared number sequence must be in place first so the same ID can be used. The copy is then started from the Create customer dialog by searching the party, turning on Copy customer and choosing the source legal entity; validation errors must be fixed before the copy saves.',
      source: U.copyCustomer,
    },
    {
      id: 'a6-006',
      kind: 'match',
      objectiveId: '2.1.1',
      tier: 1,
      prompt: 'Match each term to its description.',
      pairs: [
        { left: 'Customer group', right: 'Required on every customer; holds shared defaults such as terms of payment' },
        { left: 'Party (global address book)', right: 'Holds name, addresses and contact details shared across roles and companies' },
        { left: 'One-time customer', right: 'Created automatically from a default customer when an order is entered' },
        { left: 'Duplicate record sharing', right: 'Copies record changes to every company in the policy' },
        { left: 'Master company sharing', right: 'One physical record owned by a master company, used by child companies' },
      ],
      explanation:
        'Customer groups provide defaults and are mandatory. The party stores contact data once for all roles, while duplicate record sharing replicates records and master company sharing keeps a single record. One-time customers inherit base data from the default customer number on AR parameters.',
      source: U.srsOverview,
    },
    {
      id: 'a6-007',
      kind: 'bucket',
      objectiveId: '2.1.1',
      tier: 2,
      prompt:
        'Brightwater Retail is a customer in Halcyon UK and Halcyon Germany. Sort each piece of data: is it held on the shared party, or on the customer account in each legal entity?',
      buckets: ['Shared party (global address book)', 'Customer account in each legal entity'],
      cards: [
        { text: 'Postal address', bucket: 'Shared party (global address book)' },
        { text: 'Phone number and email', bucket: 'Shared party (global address book)' },
        { text: 'Organization name', bucket: 'Shared party (global address book)' },
        { text: 'Customer group', bucket: 'Customer account in each legal entity' },
        { text: 'Terms of payment', bucket: 'Customer account in each legal entity' },
        { text: 'Method of payment', bucket: 'Customer account in each legal entity' },
      ],
      explanation:
        'Name, addresses and contact information belong to the party and are shared by every role, so an address change updates all of them. Customer group, terms of payment and method of payment are company-level customer settings, which is why customers are copied or shared per legal entity.',
      source: U.gab,
    },

    // ================================================= 2.1.9 Customer change approvals
    {
      id: 'a6-008',
      kind: 'mcq',
      objectiveId: '2.1.9',
      tier: 1,
      prompt: 'Where do you turn on customer change approvals?',
      options: [
        'Accounts receivable parameters > General tab > Customer approval FastTab > Enable customer approvals.',
        'Credit and collections parameters > Credit tab > Enable approvals.',
        'Feature management > Customer approval workflow.',
        'On each customer: Customer tab > Workflow > Enable.',
      ],
      answer: [0],
      explanation:
        'The customer workflow is enabled with Enable customer approvals on the Customer approval FastTab of the General tab of AR parameters, where you also choose the protected fields. Credit and collections parameters cover credit limits, and approval is not switched on per customer.',
      source: U.custWorkflow,
    },
    {
      id: 'a6-009',
      kind: 'mcq',
      objectiveId: '2.1.9',
      tier: 3,
      prompt:
        'Halcyon imports customer updates from its CRM nightly. Unprotected fields should update straight away, but changes to approval-enabled fields must go through approval without anyone having to submit them manually. Which Data entity behavior do you choose?',
      options: ['Create change proposals', 'Allow changes without approval', 'Reject changes', 'Leave the field blank and rely on the workflow'],
      answer: [0],
      explanation:
        'Create change proposals updates every field except the approval-enabled ones, adds those as proposed changes and starts the customer workflow automatically. Allow changes without approval bypasses the workflow, and Reject changes makes the import fail for protected fields.',
      source: U.custWorkflow,
    },
    {
      id: 'a6-010',
      kind: 'form',
      objectiveId: '2.1.9',
      tier: 2,
      prompt:
        'Customer approvals are enabled. Sam wants only changes to the credit limit to require approval. The Credit limit row is selected in the field grid. What do you select?',
      form: {
        navPath: 'Accounts receivable > Setup > Accounts receivable parameters',
        title: 'Accounts receivable parameters',
        actions: [],
        tabs: [
          {
            name: 'Customer approval',
            fields: [
              { id: 'cust_parameters_cust_table_change_proposal_is_enabled', label: 'Enable customer approvals', type: 'toggle', value: 'Yes' },
              { id: 'cust_parameters_cust_table_change_proposal_data_entity_behavior', label: 'Data entity behavior', type: 'lookup' },
              { id: 'cust_table_change_proposal_field_enablement_field', label: 'Field', type: 'lookup', value: 'Credit limit' },
              { id: 'cust_table_change_proposal_field_enablement_is_enabled', label: 'Enable', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['cust_table_change_proposal_field_enablement_is_enabled'],
      explanation:
        'Each customer field listed on the Customer approval FastTab has an Enable check box; only enabled fields go through the proposed change workflow. Turning on Enable customer approvals alone protects nothing, and enabling other fields would send unwanted changes for approval.',
      source: U.custWorkflow,
    },
    {
      id: 'a6-011',
      kind: 'sequence',
      objectiveId: '2.1.9',
      tier: 2,
      prompt: 'Put the setup steps for customer change approvals in the correct order.',
      steps: [
        'Open Accounts receivable parameters and go to the General tab, Customer approval FastTab.',
        'Set Enable customer approvals to Yes.',
        'Select the Data entity behavior for imports.',
        'Select Enable for every customer field that needs approval.',
        'Go to Accounts receivable > Setup > Accounts receivable workflows and select New.',
        'Select Proposed customer change workflow and design the approval process.',
      ],
      explanation:
        'The feature is enabled and the protected fields chosen on the AR parameters, then the Proposed customer change workflow is created in Accounts receivable workflows. Its approval element applies the approved values to the customer.',
      source: U.custWorkflow,
    },
    {
      id: 'a6-012',
      kind: 'sequence',
      objectiveId: '2.1.9',
      tier: 2,
      prompt: 'Grace changes the terms of payment, an approval-enabled field, on a customer. Put what happens next in order.',
      steps: [
        'The Proposed changes page shows the original and new value, and the field reverts to the original value.',
        'Grace reviews the change from Proposed changes on the Action Pane.',
        'Grace selects Workflow > Submit; the status becomes Changes pending approval.',
        'The approver reviews the Proposed changes page on the customer.',
        'The approver selects Workflow > Approve.',
        'After all approvals, the customer field is updated with the proposed value.',
      ],
      explanation:
        'Edited protected fields keep their old value and become proposals. The user submits them to the workflow, and only after all approvals are complete does the system write the proposed value to the customer.',
      source: U.custWorkflow,
    },
    {
      id: 'a6-013',
      kind: 'match',
      objectiveId: '2.1.9',
      tier: 1,
      prompt: 'Match each option or button to its effect in the customer workflow.',
      pairs: [
        { left: 'Allow changes without approval', right: 'An import updates the customer without going through the workflow' },
        { left: 'Reject changes', right: 'The import fails for fields enabled for the workflow' },
        { left: 'Create change proposals', right: 'Protected fields become proposals and the workflow starts automatically' },
        { left: 'Discard', right: 'Removes the proposed value for one field' },
        { left: 'Discard all changes', right: 'Removes every proposed value on the page' },
      ],
      explanation:
        'The three Data entity behavior values decide what an import does with protected fields. Discard and Discard all changes on the Proposed changes page drop one or all proposals before they are submitted.',
      source: U.trCustomers,
    },

    // ================================================= 2.1.13 Bank accounts for customers
    {
      id: 'a6-014',
      kind: 'mcq',
      objectiveId: '2.1.13',
      tier: 1,
      prompt: 'Where do you create bank accounts for a customer?',
      options: [
        'All customers > Customer tab > Set up group > Bank accounts.',
        'Cash and bank management > Bank accounts > Bank accounts.',
        'Accounts receivable > Payments setup > Methods of payment.',
        'Organization administration > Global address book > Bank accounts.',
      ],
      answer: [0],
      explanation:
        'Customer bank accounts are created from the customer (Customer tab, Set up group, Bank accounts), which opens the Customer bank accounts page. Cash and bank management holds Halcyon\'s own bank accounts, and methods of payment only point to a payment account.',
      source: U.custBank,
    },
    {
      id: 'a6-015',
      kind: 'mcq',
      objectiveId: '2.1.13',
      tier: 2,
      prompt:
        'Halcyon Germany will collect from customers by SEPA direct debit. On the method of payment, Require mandate is greyed out. What is the cause?',
      options: [
        'Payment type is not set to Electronic payment.',
        'The customer has no default bank account on Payment defaults.',
        'Bridging posting is turned on.',
        'The method of payment has no file format selected.',
      ],
      answer: [0],
      explanation:
        'Require mandate is available only when Payment type is Electronic payment. A missing customer bank account matters later when you create the mandate, but it does not hide the option, and bridging and file formats are unrelated.',
      source: U.sepaMandate,
    },
    {
      id: 'a6-016',
      kind: 'form',
      objectiveId: '2.1.13',
      tier: 2,
      prompt:
        'Kestrel Tools GmbH pays by SEPA direct debit. Which field on the customer bank account stores the international bank account number used to identify the account?',
      form: {
        navPath: 'Accounts receivable > Customers > All customers > Customer > Bank accounts',
        title: 'Customer bank accounts',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'grid_account_id', label: 'Bank account', type: 'text', value: 'KESTREL-EUR' },
              { id: 'grid_name', label: 'Name', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'identification_bank_group_id', label: 'Bank groups', type: 'text', group: 'Identification' },
              { id: 'identification_registration_num', label: 'Routing number', type: 'text', group: 'Identification' },
              { id: 'identification_swiftno', label: 'SWIFT code', type: 'text', group: 'Identification' },
              { id: 'identification_bank_iban', label: 'IBAN', type: 'text', group: 'Identification' },
              { id: 'identification_currency_code', label: 'Currency', type: 'text', value: 'EUR', group: 'Identification' },
            ],
          },
          {
            name: 'Payment',
            fields: [
              { id: 'payment_show_cust_payment_text_code', label: 'Text code', type: 'text' },
              { id: 'payment_show_msg_to_bank', label: 'Message to bank', type: 'text' },
            ],
          },
        ],
      },
      answer: ['identification_bank_iban'],
      explanation:
        'The IBAN is the standard international number that identifies the account, and it is used with the BIC to identify accounts in SEPA countries. The SWIFT code identifies the bank, not the account, and the routing number is a domestic bank code.',
      source: U.custBank,
    },
    {
      id: 'a6-017',
      kind: 'sequence',
      objectiveId: '2.1.13',
      tier: 2,
      prompt: 'Put the steps to set up a customer for direct debit collection in the correct order.',
      steps: [
        'Open the customer in All customers.',
        'On the Customer tab select Bank accounts, then New.',
        'Enter Bank account, Name, IBAN and SWIFT code, and save.',
        'On the customer, select the account in the Bank account field on the Payment defaults FastTab.',
        'On the Direct debit mandates FastTab, select Add and choose the creditor bank account.',
        'Enter the signature date and location of the signed mandate.',
      ],
      explanation:
        'The customer bank account must exist before it can be the default on Payment defaults and before a mandate can reference it. The mandate is then added and completed with the signature details.',
      source: U.ddMandate,
    },
    {
      id: 'a6-018',
      kind: 'match',
      objectiveId: '2.1.13',
      tier: 1,
      prompt: 'Match each Customer bank accounts FastTab to what you record on it.',
      pairs: [
        { left: 'General', right: 'Routing number, SWIFT code, IBAN and currency' },
        { left: 'Payment', right: 'Text code, message to bank and cross rate' },
        { left: 'Prenotes', right: 'Prenote records that stay Pending until the bank approves them' },
        { left: 'Address', right: 'The bank\'s address, filled from the postal code' },
        { left: 'Contact information', right: 'The contact person at the bank for this customer' },
      ],
      explanation:
        'The Customer bank accounts page has five FastTabs. General identifies the bank and account, Payment holds payment-file details, Prenotes tracks test transactions, and Address and Contact information hold bank contact data.',
      source: U.custBank,
    },
    {
      id: 'a6-019',
      kind: 'bucket',
      objectiveId: '2.1.13',
      tier: 2,
      prompt: 'Sort each setting: does it belong on the customer\'s bank account, or on Halcyon\'s own bank account in Cash and bank management?',
      buckets: ["Customer's bank account", "Halcyon's own bank account"],
      cards: [
        { text: 'The IBAN the customer is debited from', bucket: "Customer's bank account" },
        { text: 'Message to bank and text code', bucket: "Customer's bank account" },
        { text: 'Cross rate negotiated with the customer', bucket: "Customer's bank account" },
        { text: 'Direct debit ID (SEPA creditor identifier)', bucket: "Halcyon's own bank account" },
        { text: 'Prenote required and prenote response days', bucket: "Halcyon's own bank account" },
      ],
      explanation:
        'The customer bank account holds the debtor\'s account details and payment-file texts. The SEPA creditor identifier is entered in Direct debit ID on the legal entity\'s bank account, and prenotes are switched on in the Payment management FastTab of Halcyon\'s own bank account.',
      source: U.custBank,
    },

    // ================================================= 2.1.7 Customer posting profiles
    {
      id: 'a6-020',
      kind: 'mcq',
      objectiveId: '2.1.7',
      tier: 1,
      prompt: 'A posting profile has lines for Table, Group and All. In what order does the system search for the line to use?',
      options: ['Table, then Group, then All', 'All, then Group, then Table', 'Group, then Table, then All', 'Only the All line is used unless the user overrides it'],
      answer: [0],
      explanation:
        'The most specific line wins: a line for the specific customer (Table) first, then the customer\'s group, then All. All is the fallback used only when no more specific line matches.',
      source: U.postingProfiles,
    },
    {
      id: 'a6-021',
      kind: 'mcq',
      objectiveId: '2.1.7',
      tier: 2,
      prompt: 'Which posting type does the Summary account on a customer posting profile represent?',
      options: ['Customer balance (the AR trade account)', 'Sales order revenue', 'Liquidity account for cash flow forecasts', 'Customer settlement discount'],
      answer: [0],
      explanation:
        'The Summary account is the accounts receivable trade account and uses the Customer balance posting type. Revenue comes from inventory posting or the free text invoice line, and the liquidity account is used only for cash flow forecasting.',
      source: U.postingProfiles,
    },
    {
      id: 'a6-022',
      kind: 'mcq',
      objectiveId: '2.1.7',
      tier: 3,
      prompt:
        'Halcyon must post receivables from external customers, employees and intercompany customers to three different AR trade accounts, with no extra steps for clerks. What do you recommend?',
      options: [
        'Create three customer groups and add a Group line per group to the posting profile, each with its own summary account.',
        'Create a Table line for every customer account.',
        'Create three posting profiles with All and have clerks change the profile on each invoice.',
        'Use a legal entity override on the AR main account.',
      ],
      answer: [0],
      explanation:
        'Microsoft recommends segmenting customers into groups (for example EXT, EMP, INT) and mapping each group to its AR main account with Group lines. Table lines per customer are hard to maintain, relying on clerks to switch profiles is error-prone, and legal entity overrides do not route postings.',
      source: U.pstgOverview,
    },
    {
      id: 'a6-023',
      kind: 'form',
      objectiveId: '2.1.7',
      tier: 3,
      prompt:
        'For posting profile GEN, Sam wants transactions to switch automatically to posting profile CLOSED once they are fully settled. Which field do you set?',
      form: {
        navPath: 'Accounts receivable > Setup > Customer posting profiles',
        title: 'Customer posting profiles',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'identification_posting_profile', label: 'Posting profile', type: 'text', value: 'GEN' },
              { id: 'description_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'cust_ledger_accounts_account_code', label: 'Account code', type: 'lookup' },
              { id: 'cust_ledger_accounts_num', label: 'Account/Group number', type: 'text' },
              { id: 'cust_ledger_accounts_sum_account', label: 'Summary account', type: 'lookup' },
              { id: 'cust_ledger_accounts_liabilities_for_discount_account', label: 'Liabilities for discount account', type: 'lookup' },
            ],
          },
          {
            name: 'Table restrictions',
            fields: [
              { id: 'table_restrictions_interest', label: 'Interest', type: 'toggle' },
              { id: 'table_restrictions_collection_letter', label: 'Collection letter', type: 'toggle' },
              { id: 'administration_posting_profile_close', label: 'Close', type: 'text', group: 'Administration' },
            ],
          },
        ],
      },
      answer: ['administration_posting_profile_close'],
      explanation:
        'Close selects the posting profile that transactions change to when they are settled in full. Interest and Collection letter control whether interest notes and letters are produced for customers on this profile, and the Setup grid holds the summary accounts.',
      source: U.postingProfiles,
    },
    {
      id: 'a6-024',
      kind: 'form',
      objectiveId: '2.1.7',
      tier: 2,
      prompt:
        'New free text invoices and sales orders should use posting profile GEN unless a user changes it. Where do you set this default?',
      form: {
        navPath: 'Accounts receivable > Setup > Accounts receivable parameters',
        title: 'Accounts receivable parameters',
        actions: [],
        tabs: [
          {
            name: 'General',
            fields: [
              { id: 'posting_posting_profile', label: 'Posting profile', type: 'text', group: 'Posting' },
              { id: 'posting_account_revenue', label: 'Primary sales posting', type: 'lookup', group: 'Posting' },
              { id: 'posting_account_disc', label: 'Primary discount posting', type: 'lookup', group: 'Posting' },
            ],
          },
          {
            name: 'Foreign currency revaluation',
            fields: [
              { id: 'rate_source', label: 'Exchange rate type source', type: 'lookup' },
            ],
          },
          {
            name: 'Options',
            fields: [
              { id: 'settlement_auto_settle', label: 'Automatic settlement', type: 'toggle' },
            ],
          },
          {
            name: 'Priority',
            fields: [
              { id: 'cust_parameters_use_settlement_priority', label: 'Prioritize settlement', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['posting_posting_profile'],
      explanation:
        'The Posting profile field on the Ledger and sales tax tab is the default profile for new sales orders and free text invoices. Exchange rate type source only affects foreign currency revaluation, and the Settlement options decide how payments settle invoices.',
      source: U.postingProfiles,
    },
    {
      id: 'a6-025',
      kind: 'bucket',
      objectiveId: '2.1.7',
      tier: 2,
      prompt: 'Sort each statement under the Account code value it describes.',
      buckets: ['Table', 'Group', 'All'],
      cards: [
        { text: 'Account/Group number holds a single customer account', bucket: 'Table' },
        { text: 'Searched first during posting', bucket: 'Table' },
        { text: 'Account/Group number holds a customer group such as EMP', bucket: 'Group' },
        { text: 'Recommended when you need several AR trade accounts', bucket: 'Group' },
        { text: 'Account/Group number is left blank', bucket: 'All' },
        { text: 'Used only when nothing more specific matches', bucket: 'All' },
      ],
      explanation:
        'Table targets one customer and is the most specific, Group targets a customer group and is the recommended way to split AR accounts, and All applies to everyone with a blank Account/Group number as the fallback.',
      source: U.pstgOverview,
    },
    {
      id: 'a6-026',
      kind: 'sequence',
      objectiveId: '2.1.7',
      tier: 2,
      prompt: 'Put the steps to create and use a new customer posting profile in the correct order.',
      steps: [
        'Go to Accounts receivable > Setup > Customer posting profiles and select New.',
        'Enter the Posting profile code and Description.',
        'Add a line and choose the Account code (Table, Group or All).',
        'Select the Account/Group number, if required, and the Summary account.',
        'Set the table restrictions: Settlement, Interest, Collection letter and Close.',
        'Select the profile as the default on the Ledger and sales tax tab of AR parameters.',
      ],
      explanation:
        'The profile header comes first, then lines that define who it applies to and the AR trade account, then the restrictions. Finally it is made the default on the AR parameters so new documents pick it up.',
      source: U.postingProfiles,
    },

    // ================================================= 2.1.2 Free text invoices, recurring
    {
      id: 'a6-027',
      kind: 'mcq',
      objectiveId: '2.1.2',
      tier: 1,
      prompt: 'Which statement about free text invoices is true?',
      options: [
        'Each line uses a main account and description; you cannot enter an item number.',
        'Each line must reference a released product.',
        'Free text invoices create inventory transactions.',
        'Free text invoices can only be posted from a sales order.',
      ],
      answer: [0],
      explanation:
        'A free text invoice is not related to a sales order: lines carry a description, a main account and an amount, and item numbers cannot be entered. Because there are no items, no inventory transactions are created.',
      source: U.custInvoices,
    },
    {
      id: 'a6-028',
      kind: 'mcq',
      objectiveId: '2.1.2',
      tier: 3,
      prompt:
        'A posted free text invoice of GBP 500 was billed to the right customer but with the wrong description and revenue account. Grace uses Correct invoice and posts the corrected invoice. Which two results are correct? (Choose two.)',
      options: [
        'A canceling invoice of -500 is created and settled against the original invoice.',
        'The original invoice is deleted.',
        'The Free text invoice correction configuration key must be enabled.',
        'The corrected invoice must be posted with the same values as the original.',
      ],
      answer: [0, 2],
      explanation:
        'Posting the corrected invoice creates a canceling invoice for the original amount that is settled against the original, so their combined balance is zero. The feature depends on the Free text invoice correction configuration key. Posted invoices are never deleted, and the whole point is to post the corrected invoice with new values.',
      source: U.trFti,
    },
    {
      id: 'a6-029',
      kind: 'form',
      objectiveId: '2.1.2',
      tier: 2,
      prompt:
        'A single consulting line on a free text invoice must be split 60/40 between the Production and Sales departments. Which action do you use?',
      form: {
        navPath: 'Accounts receivable > Invoices > All free text invoices',
        title: 'Free text invoice',
        actions: ['New', 'Delete', 'Payment journal', 'New from template', 'Save to template', 'Payments', 'Payment schedule', 'Payment format', 'Distribute amounts'],
        tabs: [
          {
            name: 'Free text invoice header',
            fields: [
              { id: 'cvheader_order_account', label: 'Customer account', type: 'text', value: 'BRIGHT-01', group: 'Customer' },
              { id: 'cvheader_invoice_account', label: 'Invoice account', type: 'text', group: 'Customer' },
            ],
          },
          {
            name: 'Invoice lines',
            fields: [
              { id: 'cust_invoice_line_description', label: 'Description', type: 'text', value: 'Consulting' },
              { id: 'cust_invoice_line_ledger_account', label: 'Main account', type: 'lookup' },
              { id: 'cust_invoice_line_tax_group', label: 'Sales tax group', type: 'text' },
              { id: 'cust_invoice_line_quantity', label: 'Quantity', type: 'number' },
              { id: 'cust_invoice_line_unit_price', label: 'Unit price', type: 'number' },
              { id: 'cust_invoice_line_amount_cur', label: 'Amount', type: 'number' },
            ],
          },
        ],
      },
      answer: ['action:Distribute amounts'],
      explanation:
        'Distribute amounts lets you view and change the accounting distributions of a line and its child lines, so you can split it by percentage or amount across dimensions. View distributions is read-only, and changing the main account alone would not split the amount.',
      source: U.trFti,
    },
    {
      id: 'a6-030',
      kind: 'form',
      objectiveId: '2.1.2',
      tier: 3,
      prompt:
        'Kestrel Logistics is billed GBP 1,000 a month under a contract capped at GBP 12,000. Invoice generation must stop automatically when the cap is reached. Which field do you set?',
      form: {
        navPath: 'Accounts receivable > Customers > All customers > Invoice > Recurring invoices',
        title: 'Recurring invoices',
        actions: ['New', 'Delete', 'Custom fields', 'History', 'Totals'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'grid_cust_recurrence_invoice_setup_cust_invoice_template', label: 'Template', type: 'lookup' },
            ],
          },
          {
            name: 'Setup',
            fields: [
              { id: 'cust_recurrence_invoice_group_start_date', label: 'Billing start date', type: 'date', group: 'Recurrence start' },
              { id: 'cust_recurrence_invoice_setup_ceiling_amount', label: 'Maximum cumulative amount', type: 'number', group: 'Recurrence end' },
              { id: 'default_from_radio_button', label: 'Generate recurring invoices by using the default values from', type: 'text' },
              { id: 'cust_recurrence_invoice_recurrence_pattern', label: 'Recurrence pattern', type: 'lookup', value: 'Monthly', group: 'Recurrence' },
              { id: 'cust_recurrence_invoice_setup_interval', label: 'Per', type: 'number', value: '1', group: 'Recurrence' },
            ],
          },
        ],
      },
      answer: ['cust_recurrence_invoice_setup_ceiling_amount'],
      explanation:
        'Maximum cumulative amount stops invoice generation once the total billed with the template reaches the cap, so here generation stops after the twelfth invoice. Billing start date and the recurrence pattern only schedule the invoices and don\'t track the amount billed.',
      source: U.assignTemplate,
    },
    {
      id: 'a6-031',
      kind: 'sequence',
      objectiveId: '2.1.2',
      tier: 1,
      prompt: 'Put the recurring free text invoice process in the correct order.',
      steps: [
        'Create a free text invoice template.',
        'Assign the template to the customer with start date and recurrence pattern.',
        'Generate the recurring invoices for an invoice date.',
        'Review the invoices for the recurrence ID, then validate and post them.',
        'Print the posted invoices from the free text invoice list.',
      ],
      explanation:
        'Templates are created first and then assigned to customers with their recurrence details. Generation groups invoices under a recurrence ID, which you review and post, and posted invoices are printed from the free text invoice list.',
      source: U.recurring,
    },
    {
      id: 'a6-032',
      kind: 'sequence',
      objectiveId: '2.1.2',
      tier: 2,
      prompt: 'Put the steps to create and post a free text invoice in the correct order.',
      steps: [
        'Go to Accounts receivable > Invoices > All free text invoices and select New.',
        'Select the Customer account.',
        'Enter the line Description and Main account.',
        'Add financial dimensions on the Line details FastTab.',
        'Enter Quantity and Unit price, then check Sales tax and Totals.',
        'Select Post, choose the print options and select OK.',
      ],
      explanation:
        'The customer is selected first so defaults such as the sales tax group are filled in. Lines and dimensions follow, then you verify tax and totals before posting, when the invoice number is assigned.',
      source: U.fti,
    },
    {
      id: 'a6-033',
      kind: 'match',
      objectiveId: '2.1.2',
      tier: 2,
      prompt: 'Match each recurring invoice setting to its effect.',
      pairs: [
        { left: 'No end date', right: 'Invoices are generated until the template is removed from the customer' },
        { left: 'Billing end date', right: 'The last date on which an invoice can be generated' },
        { left: 'Recurrence pattern Monthly, Per = 3', right: 'An invoice every three months' },
        { left: 'Default values from the customer account', right: 'Terms of payment, posting profile and dimensions come from the customer' },
        { left: 'Deleting a generated invoice before posting', right: 'Resets the recurrence so the invoice can be regenerated' },
      ],
      explanation:
        'Recurrence end, pattern and the default-values source are set when the template is assigned to the customer. Deleting an unposted generated invoice resets the customer\'s recurrence settings for that template.',
      source: U.assignTemplate,
    },

    // ================================================= 2.1.3 Sales order invoices and credit memos
    {
      id: 'a6-034',
      kind: 'mcq',
      objectiveId: '2.1.3',
      tier: 1,
      prompt: 'A sales order invoice was posted with the wrong quantity. How do you correct it?',
      options: [
        'Create a credit note that adds negative lines to the sales order, and invoice them.',
        'Edit the invoice journal and repost it.',
        'Delete the invoice from Open customer invoices.',
        'Run Correct invoice from the free text invoice list.',
      ],
      answer: [0],
      explanation:
        'Posted invoices cannot be changed; a credit note adds negative lines to the order, and invoicing them produces the credit document. Correct invoice is a free text invoice feature, and posted invoice journals cannot be edited or deleted.',
      source: U.trSoInvoice,
    },
    {
      id: 'a6-035',
      kind: 'mcq',
      objectiveId: '2.1.3',
      tier: 3,
      prompt:
        'An order was invoiced at last year\'s prices. The customer wants to receive only one document showing the correct current prices. Following the Microsoft-recommended approach, what do you do?',
      options: [
        'Create a credit note with Invert sign = Yes and Recalculate price = No and invoice it; then create another with Invert sign = No and Recalculate price = Yes and invoice it.',
        'Create one credit note with Invert sign = Yes and Recalculate price = Yes.',
        'Create one credit note with Delete order lines = Yes and repost the original order.',
        'Create a credit note with Copy precisely = Yes only.',
      ],
      answer: [0],
      explanation:
        'The first credit note reverses the original lines at the original prices, and the second adds positive lines repriced from current trade agreements, so the second invoice shows only correctly priced lines. A single credit note with Recalculate price would credit the wrong amount, and deleting order lines destroys history.',
      source: U.trSoInvoice,
    },
    {
      id: 'a6-036',
      kind: 'form',
      objectiveId: '2.1.3',
      tier: 2,
      prompt:
        'A customer returns an entire order and Halcyon must fully back out the original amount, including the header and line freight charges. Which option do you set on the credit note?',
      form: {
        navPath: 'Accounts receivable > Orders > All sales orders > Sell > Credit note',
        title: 'Copy orders',
        actions: ['Inventory', 'Display dimensions'],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'edit_reason_code', label: 'Reason code', type: 'text', group: 'Reason' },
              { id: 'qty_factor', label: 'Quantity factor', type: 'number', value: '1.00', group: 'Quantity' },
              { id: 'reverse_sign', label: 'Invert sign', type: 'toggle', value: 'Yes', group: 'Quantity' },
              { id: 'copy_markup', label: 'Copy charges', type: 'toggle', group: 'General' },
              { id: 'recalculate_amount', label: 'Recalculate price', type: 'toggle', group: 'General' },
              { id: 'copy_precisely', label: 'Copy precisely', type: 'toggle', group: 'General' },
              { id: 'delete_lines', label: 'Delete order lines', type: 'toggle', group: 'General' },
            ],
          },
          {
            name: 'Invoices',
            fields: [
              { id: 'cust_invoice_jour_invoice_num', label: 'Invoice', type: 'text', group: 'Headers' },
            ],
          },
        ],
      },
      answer: ['copy_markup'],
      explanation:
        'Copy charges adds the header and line charges to the new negative lines, so the original amount is fully backed out. Copy precisely copies ledger accounts and sales tax, Recalculate price reprices lines, and Delete order lines removes the original lines.',
      source: U.trSoInvoice,
    },
    {
      id: 'a6-037',
      kind: 'form',
      objectiveId: '2.1.3',
      tier: 2,
      prompt:
        'Brightwater Retail has three delivered orders and wants a single invoice. You selected all three orders and opened Posting invoice. Which field do you change before selecting Arrange?',
      form: {
        navPath: 'Accounts receivable > Orders > All sales orders > Invoice > Generate > Invoice',
        title: 'Posting',
        actions: ['Arrange', 'Select', 'Printer setup', 'Quotation', 'Quotation (copy)', 'COD'],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'spec_qty', label: 'Quantity', type: 'lookup', value: 'Packing slip', group: 'Parameter' },
              { id: 'late_selection', label: 'Late selection', type: 'toggle', group: 'Parameter' },
              { id: 'print_combo', label: 'Print', type: 'lookup', group: 'Print options' },
              { id: 'credit_max', label: 'Check credit limit', type: 'lookup', group: 'Setup' },
              { id: 'sum_by', label: 'Summary update for', type: 'lookup', group: 'Summary order' },
            ],
          },
          {
            name: '',
            fields: [
              { id: 'ok', label: 'OK', type: 'button' },
              { id: 'button_batch', label: 'Batch', type: 'button' },
            ],
          },
        ],
      },
      answer: ['sum_by'],
      explanation:
        'Setting Summary update for to Invoice account and selecting Arrange consolidates orders for the same invoice account into one invoice. Quantity decides which quantities are invoiced, and Late selection is for batch queries.',
      source: U.soInvoices,
    },
    {
      id: 'a6-038',
      kind: 'sequence',
      objectiveId: '2.1.3',
      tier: 2,
      prompt: 'Put the steps to post the credit note for a received return order in the correct order.',
      steps: [
        'Go to Accounts receivable > Orders > All sales orders.',
        'Select the order whose Order type is Returned order.',
        'On the Invoice tab, in the Generate group, select Invoice.',
        'On the Parameters tab, select the Posting check box.',
        'Review the information and make any changes needed.',
        'Select OK to post the credit note.',
      ],
      explanation:
        'Return orders are sales orders of type Returned order, so they are invoiced from the All sales orders page, not the Return orders page. Because the invoice is negative, posting produces a credit note.',
      source: U.returnInvoice,
    },
    {
      id: 'a6-039',
      kind: 'match',
      objectiveId: '2.1.3',
      tier: 1,
      prompt: 'Match each Posting invoice option to its effect.',
      pairs: [
        { left: 'Posting cleared', right: 'Prints a pro forma document without journalizing' },
        { left: 'Late selection', right: 'The order query runs when the batch job runs' },
        { left: 'Credit correction', right: 'Posts the credit note as a correcting (negative) entry' },
        { left: 'Credit remaining quantity', right: 'Keeps the remaining quantity on order after a credit note' },
        { left: 'Print = After', right: 'Prints once all invoices are updated, in form sorting order' },
      ],
      explanation:
        'Clearing Posting gives a pro forma, Late selection defers the query to batch run time, and Print After prints in sorted order at the end. Credit correction posts storno-style correcting entries, and Credit remaining quantity keeps the rest on order.',
      source: U.custInvoices,
    },
    {
      id: 'a6-040',
      kind: 'bucket',
      objectiveId: '2.1.3',
      tier: 2,
      prompt: 'Sort each statement: does it describe a sales order invoice or a free text invoice?',
      buckets: ['Sales order invoice', 'Free text invoice'],
      cards: [
        { text: 'Lines carry item numbers', bucket: 'Sales order invoice' },
        { text: 'Creates inventory transactions', bucket: 'Sales order invoice' },
        { text: 'Subledger journal entries are not available', bucket: 'Sales order invoice' },
        { text: 'Each line has a main account chosen by the user', bucket: 'Free text invoice' },
        { text: 'Often used to sell a fixed asset', bucket: 'Free text invoice' },
        { text: 'Corrected with Correct invoice', bucket: 'Free text invoice' },
      ],
      explanation:
        'Sales order invoices are item-based, update inventory and do not offer subledger journal entries. Free text invoices use a main account per line, never touch inventory, are commonly used for fixed asset sales and can be corrected with Correct invoice.',
      source: U.trFti,
    },

    // ================================================= 2.1.12 Batch processing of invoicing
    {
      id: 'a6-041',
      kind: 'mcq',
      objectiveId: '2.1.12',
      tier: 2,
      prompt:
        'Halcyon schedules a recurring nightly batch to invoice all delivered sales orders. Why must Late selection be turned on?',
      options: [
        'So the order selection query runs each time the batch runs, picking up newly delivered orders.',
        'So invoices are printed after posting finishes.',
        'So the batch waits until all packing slips are posted.',
        'So credit limits are checked late in the process.',
      ],
      answer: [0],
      explanation:
        'Late selection applies the selection query when the batch job runs, so each nightly run picks up orders delivered since the last run. Without it, the orders selected at setup time are reused. Printing order and credit checks are controlled by other parameters.',
      source: U.trSoInvoice,
    },
    {
      id: 'a6-042',
      kind: 'mcq',
      objectiveId: '2.1.12',
      tier: 3,
      prompt:
        'Halcyon posts 2,000 free text invoices in a nightly batch. One invoice with a bad account must not stop the others, and Sam wants a report of failures afterwards. How should Stop posting of free text invoices on first error be set?',
      options: [
        'No: the failing invoice is skipped, the batch ends, and a detailed posting report is in batch job history.',
        'Yes: the batch status becomes Error and the rest are posted the next night.',
        'Yes: only the failing invoice is rolled back and the batch ends.',
        'The setting applies only to sales order invoices.',
      ],
      answer: [0],
      explanation:
        'With the parameter set to No, an invoice with a posting error is skipped and the batch status is Ended, with details in batch job history. Yes stops the whole posting process at the first error and sets the batch to Error, and the parameter is specific to free text invoices.',
      source: U.fti,
    },
    {
      id: 'a6-043',
      kind: 'form',
      objectiveId: '2.1.12',
      tier: 2,
      prompt:
        'You selected the delivered orders on Batch invoicing and turned on Late selection. Which button do you use to run the posting in the background on a recurrence?',
      form: {
        navPath: 'Accounts receivable > Invoices > Batch invoicing > Invoice',
        title: 'Posting',
        actions: ['Arrange', 'Select', 'Printer setup', 'Quotation', 'Quotation (copy)', 'COD'],
        tabs: [
          {
            name: 'Parameters',
            fields: [
              { id: 'spec_qty', label: 'Quantity', type: 'lookup', group: 'Parameter' },
              { id: 'late_selection', label: 'Late selection', type: 'toggle', value: 'Yes', group: 'Parameter' },
              { id: 'print_combo', label: 'Print', type: 'lookup', group: 'Print options' },
              { id: 'sum_by', label: 'Summary update for', type: 'lookup', group: 'Summary order' },
            ],
          },
          {
            name: '',
            fields: [
              { id: 'ok', label: 'OK', type: 'button' },
              { id: 'button_batch', label: 'Batch', type: 'button' },
            ],
          },
        ],
      },
      answer: ['button_batch'],
      explanation:
        'Batch opens the batch settings where you set Batch processing to Yes and define a Recurrence. Select builds the order query, Arrange consolidates invoices, and OK posts immediately in the foreground.',
      source: U.soInvoices,
    },
    {
      id: 'a6-044',
      kind: 'sequence',
      objectiveId: '2.1.12',
      tier: 2,
      prompt: 'Put the steps to schedule batch invoicing of sales orders in the correct order.',
      steps: [
        'Go to Accounts receivable > Invoices > Batch invoicing > Invoice.',
        'Select Select and define the Sales update query criteria.',
        'Turn on Late selection on the Parameters FastTab.',
        'Select Batch and set Batch processing to Yes.',
        'Select Recurrence and choose the pattern, for example Days.',
        'Select OK to submit the batch job.',
      ],
      explanation:
        'The query is defined first, Late selection makes it re-run every time, and the Batch dialog sets background processing and recurrence before the job is submitted.',
      source: U.trSoInvoice,
    },
    {
      id: 'a6-045',
      kind: 'sequence',
      objectiveId: '2.1.12',
      tier: 2,
      prompt: 'Put the steps to create a recurring batch job with alerts in the correct order.',
      steps: [
        'Go to System administration > Inquiries > Batch jobs and select New.',
        'Enter the Job description.',
        'Enter the Scheduled start date/time and save.',
        'On the Action Pane, select Batch job > Recurrence and set the range and pattern.',
        'Select Batch job > Alerts and choose when alerts are sent.',
      ],
      explanation:
        'A batch job is created and scheduled first, then given a recurrence and alerts for when it ends, errors or is canceled. Recurring jobs return to waiting after each run while the recurrence is still valid.',
      source: U.batchJob,
    },
    {
      id: 'a6-046',
      kind: 'match',
      objectiveId: '2.1.12',
      tier: 1,
      prompt: 'Match each feature or setting to its effect on invoice batch processing.',
      pairs: [
        { left: 'Free text invoice batch posting process improvement', right: 'Spreads the batch workload over a fixed number of threads' },
        { left: 'Free text invoice posting improvement for totals calculation', right: 'Saves calculated totals instead of recalculating them repeatedly' },
        { left: 'Stop posting of free text invoices on first error = Yes', right: 'The batch stops and its status is set to Error' },
        { left: 'Batch group', right: 'Directs batch tasks to a specific server' },
        { left: 'Customer invoicing workspace with invoice logging', right: 'Shows Posted and Error counts with error details' },
      ],
      explanation:
        'The two free text invoice features improve posting performance in different ways, while the parameter decides whether one error stops the batch. Batch groups route tasks to servers, and the invoice logging framework adds drill-down on posted and errored invoices in the workspace.',
      source: U.fti,
    },

    // ================================================= 2.1.11 Billing classification
    {
      id: 'a6-047',
      kind: 'mcq',
      objectiveId: '2.1.11',
      tier: 1,
      prompt: 'What is a billing classification used for?',
      options: [
        'Grouping similar free text invoices for processing and viewing.',
        'Classifying sales order lines by item group for revenue posting.',
        'Assigning customers to collection agents.',
        'Splitting invoices by delivery address.',
      ],
      answer: [0],
      explanation:
        'Billing classifications, a public sector feature, group similar free text invoices so they share terms of payment, number sequences and collection letters, and can be viewed together. They do not apply to sales order lines or collections agent assignment.',
      source: U.trBilling,
    },
    {
      id: 'a6-048',
      kind: 'mcq',
      objectiveId: '2.1.11',
      tier: 3,
      prompt:
        'A public sector client turns on Use billing classifications while some free text invoices are still unposted. Which two statements are true? (Choose two.)',
      options: [
        'Every free text invoice now requires a billing classification.',
        'Unposted invoices must be given a billing classification before they can be posted.',
        'Unposted invoices are automatically assigned the default classification.',
        'Billing codes can now be shared by several billing classifications.',
      ],
      answer: [0, 1],
      explanation:
        'Once enabled, billing classification is a required field on every free text invoice, and existing unposted invoices need one before posting. There is no automatic default, and a billing code can still belong to only one classification.',
      source: U.ftiPublic,
    },
    {
      id: 'a6-049',
      kind: 'form',
      objectiveId: '2.1.11',
      tier: 2,
      prompt: 'All billing classifications and billing codes are set up. Where do you switch the feature on?',
      form: {
        navPath: 'Accounts receivable > Setup > Accounts receivable parameters',
        title: 'Accounts receivable parameters',
        actions: [],
        tabs: [
          {
            name: 'Sales setup ',
            fields: [
              { id: 'cust_parameters_cust_use_billing_classification_psn', label: 'Use billing classifications', type: 'toggle' },
            ],
          },
          {
            name: 'Customer approval',
            fields: [
              { id: 'cust_parameters_cust_table_change_proposal_is_enabled', label: 'Enable customer approvals', type: 'toggle' },
            ],
          },
          {
            name: 'Project',
            fields: [
              { id: 'project_enable_project', label: 'Display project-related fields on free text invoices', type: 'toggle' },
            ],
          },
          {
            name: 'Priority',
            fields: [
              { id: 'cust_parameters_use_settlement_priority', label: 'Prioritize settlement', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['cust_parameters_cust_use_billing_classification_psn'],
      explanation:
        'Billing classifications are enabled with Use billing classifications on the Sales setup FastTab of the General section of AR parameters. The project fields option only shows project data on invoices and billing codes, and settlement priority is configured separately.',
      source: U.billing,
    },
    {
      id: 'a6-050',
      kind: 'sequence',
      objectiveId: '2.1.11',
      tier: 2,
      prompt: 'Put the steps to create a billing classification in the correct order.',
      steps: [
        'Make sure a billing code exists that can be assigned.',
        'Go to Accounts receivable > Setup > Billing classifications and select New.',
        'Enter the Billing classification and Description.',
        'Select the Terms of payment.',
        'On the Billing codes section select Add and choose the billing code.',
        'Select Save.',
      ],
      explanation:
        'Billing codes and related setup such as terms of payment must exist first. The classification is then created with its terms, and billing codes are added to it, which limits the codes available on invoices using that classification.',
      source: U.createBilling,
    },
    {
      id: 'a6-051',
      kind: 'match',
      objectiveId: '2.1.11',
      tier: 1,
      prompt: 'Match each public sector billing term to its description.',
      pairs: [
        { left: 'Billing classification', right: 'Groups similar free text invoices and controls their terms and numbering' },
        { left: 'Billing code', right: 'Default values and rate for a type of charge on an invoice line' },
        { left: 'Custom field', right: 'Extra data collected for a billing code, such as an animal type' },
        { left: 'Effective and expiration dates', right: 'Let a billing code have versions when rates change' },
        { left: 'Billing attribute on Settlement priority', right: 'Uses billing classifications to order free text invoice settlement' },
      ],
      explanation:
        'Classifications organise invoices, and codes default line values. Custom fields capture extra data, dated versions avoid creating new codes when rates change, and the Billing attribute lets classifications drive settlement priority.',
      source: U.billing,
    },
    {
      id: 'a6-052',
      kind: 'bucket',
      objectiveId: '2.1.11',
      tier: 2,
      prompt: 'Sort each item: is it defined on a billing classification or on a billing code?',
      buckets: ['Billing classification', 'Billing code'],
      cards: [
        { text: 'Number sequence for invoices and credit notes', bucket: 'Billing classification' },
        { text: 'Number sequence for collection letters', bucket: 'Billing classification' },
        { text: 'List of codes allowed on the invoice', bucket: 'Billing classification' },
        { text: 'Rate expression that defaults the line amount', bucket: 'Billing code' },
        { text: 'Custom fields', bucket: 'Billing code' },
        { text: 'Effective and expiration dates', bucket: 'Billing code' },
      ],
      explanation:
        'Classifications hold document-level controls such as number sequences and the allowed codes. Billing codes default individual lines, so they carry the rate, custom fields and dated versions.',
      source: U.trBilling,
    },

    // ================================================= 2.1.4 Customer payment methods
    {
      id: 'a6-053',
      kind: 'mcq',
      objectiveId: '2.1.4',
      tier: 1,
      prompt: 'Where can a customer method of payment be assigned so that it defaults?',
      options: ['Customers, journals and sales orders', 'Only customer groups', 'Only bank accounts', 'Only posting profiles'],
      answer: [0],
      explanation:
        'Methods of payment can be assigned to customers, journals and sales orders. They point to a payment account, but they are not assigned to bank accounts, customer groups or posting profiles.',
      source: U.trPayMethod,
    },
    {
      id: 'a6-054',
      kind: 'mcq',
      objectiveId: '2.1.4',
      tier: 2,
      prompt: 'On the method of payment CHEQUE, Payment status is set to Approved. What is the effect?',
      options: [
        'Payments that use CHEQUE can be posted only when their payment status is Approved.',
        'Payments are approved automatically when posted.',
        'Cheques must be approved by workflow before invoicing.',
        'The customer must be approved before using the method.',
      ],
      answer: [0],
      explanation:
        'The payment status on the method of payment is the status a payment must have before it can be posted. It does not approve anything automatically or trigger customer or invoice workflow.',
      source: U.payMethod,
    },
    {
      id: 'a6-055',
      kind: 'form',
      objectiveId: '2.1.4',
      tier: 2,
      prompt:
        'Customer cheques take three days to clear. Sam wants them posted to a holding main account first and moved to the bank account only when they clear. Which field do you turn on?',
      form: {
        navPath: 'Accounts receivable > Payments setup > Methods of payment',
        title: 'Methods of payment - customers',
        actions: ['New', 'Delete', 'Payment specification', 'Payment fee setup', 'Remittance files for customers', 'Bank accounts', 'File analyze'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'grid_overview_paym_mode', label: 'Method of payment', type: 'text', value: 'CHEQUE' },
              { id: 'grid_overview_paym_sum_by', label: 'Period', type: 'lookup' },
              { id: 'grid_overview_name', label: 'Description', type: 'text' },
              { id: 'grid_overview_paym_status', label: 'Payment status', type: 'lookup' },
              { id: 'grid_overview_payment_type', label: 'Payment type', type: 'lookup' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'cust_paym_mode_table_account_type', label: 'Account type', type: 'lookup', group: 'Posting' },
              { id: 'payment_account', label: 'Payment account', type: 'lookup', group: 'Posting' },
              { id: 'further_posting', label: 'Bridging posting', type: 'toggle', group: 'Posting' },
              { id: 'inter_co_account', label: 'Bridging account', type: 'lookup', group: 'Posting' },
              { id: 'bank_trans_type', label: 'Bank transaction type', type: 'text', group: 'Posting' },
            ],
          },
        ],
      },
      answer: ['further_posting'],
      explanation:
        'Bridging posting makes the payment post temporarily to the Bridging account until it clears, after which it is moved to the payment account. The Bridging account is required too, but it does nothing unless Bridging posting is selected; Payment status only controls when a payment may post.',
      source: U.bridged,
    },
    {
      id: 'a6-056',
      kind: 'form',
      objectiveId: '2.1.4',
      tier: 3,
      prompt:
        'For method of payment CASH, every payment must be included on a deposit slip, and posting must fail if it is not. On the Payment control FastTab the Deposit slip is mandatory row is selected. Which control do you use?',
      form: {
        navPath: 'Accounts receivable > Payments setup > Methods of payment',
        title: 'Methods of payment - customers',
        actions: ['New', 'Delete', 'Payment specification', 'Payment fee setup', 'Remittance files for customers', 'Bank accounts', 'File analyze'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'grid_overview_paym_mode', label: 'Method of payment', type: 'text', value: 'CASH' },
              { id: 'grid_overview_name', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'File formats',
            fields: [
              { id: 'file_formats_use_gerconfiguration', label: 'Generic electronic Export format', type: 'toggle' },
              { id: 'file_formats_erformat_mapping_id', label: 'Export format configuration', type: 'lookup' },
            ],
          },
          {
            name: 'Payment control',
            fields: [
              { id: 'paym_control_checkbox', label: 'Enabled', type: 'toggle' },
              { id: 'paym_control_description', label: 'Description', type: 'text', value: 'Deposit slip is mandatory' },
              { id: 'group_bank_cust_paym_id_table', label: 'Payment ID type', type: 'lookup', group: 'Payment' },
            ],
          },
        ],
      },
      answer: ['paym_control_checkbox'],
      explanation:
        'Payment control lists validation rules, each with an Enabled check box; enabling Deposit slip is mandatory makes posting check that the payment is on a deposit slip. Payment ID type only formats payment IDs, and the File formats FastTab controls electronic files, not validation.',
      source: U.trPayMethod,
    },
    {
      id: 'a6-057',
      kind: 'sequence',
      objectiveId: '2.1.4',
      tier: 2,
      prompt: 'Put the bridged payment process in the correct order.',
      steps: [
        'On the method of payment, select Bridging posting and choose the Bridging account.',
        'Create a customer payment journal and enter lines with that method of payment.',
        'Post the journal; the payments post to the bridging account.',
        'When the payments clear, create a general journal.',
        'Select Functions > Select bridged transactions and mark the cleared payments.',
        'Post the general journal to move the amounts to the bank account.',
      ],
      explanation:
        'Bridging is set up on the method of payment, so the payment journal posts to the bridging account first. Once the bank clears the payments, a general journal using Select bridged transactions moves the amounts to the payment account.',
      source: U.bridged,
    },
    {
      id: 'a6-058',
      kind: 'match',
      objectiveId: '2.1.4',
      tier: 1,
      prompt: 'Match each file format on a customer method of payment to its purpose.',
      pairs: [
        { left: 'Export format', right: 'Format used to export the electronic payment' },
        { left: 'Import format', right: 'Format for the bank report of customer payments (AR only)' },
        { left: 'Return format', right: 'Return message from the bank for the exported file' },
        { left: 'Remittance format', right: 'Format for remittances to a specific bank' },
        { left: 'Generic electronic reporting', right: 'Uses ER format configurations instead of the file format lists' },
      ],
      explanation:
        'Export, Import, Return and Remittance formats are used to exchange payment files with banks; Import is available only in Accounts receivable. Microsoft recommends electronic reporting, which replaces the drop-downs with format configurations.',
      source: U.trPayMethod,
    },

    // ================================================= 2.1.5 AR charges
    {
      id: 'a6-059',
      kind: 'mcq',
      objectiveId: '2.1.5',
      tier: 1,
      prompt: 'A clerk needs to add a one-off GBP 40 handling fee to a single free text invoice. What does she do?',
      options: [
        'Select Charges on the invoice and enter a Charges code and Charges value.',
        'Add an auto charge for the customer.',
        'Change the customer posting profile.',
        'Add a line with an item number for handling.',
      ],
      answer: [0],
      explanation:
        'Charges on the free text invoice let you add a charge with a charges code and value to that document only. An auto charge would apply to future orders automatically, and free text invoices cannot use item numbers.',
      source: U.fti,
    },
    {
      id: 'a6-060',
      kind: 'mcq',
      objectiveId: '2.1.5',
      tier: 3,
      prompt:
        'Every sales order for customers in the EXPORT charges group must automatically get a GBP 45 freight charge on the order header. The auto charge exists, but new orders show no charge. What is the most likely cause?',
      options: [
        'Find auto charges for header is set to No on the Prices tab of AR parameters.',
        'The charges code has Prorate set to Yes.',
        'Item code on the auto charge is set to All.',
        'The customer has no default method of payment.',
      ],
      answer: [0],
      explanation:
        'Header auto charges are only applied when Find auto charges for header is Yes on the Prices FastTab of AR parameters. Prorate only spreads the charge, Item code applies to line-level charges, and the method of payment has no effect on charges.',
      source: U.autoCharges,
    },
    {
      id: 'a6-061',
      kind: 'form',
      objectiveId: '2.1.5',
      tier: 2,
      prompt:
        'For charges code FREIGHT, the customer pays the charge, so it must be added to the customer\'s balance and credited to freight income. Which field controls posting to the customer\'s account?',
      form: {
        navPath: 'Accounts receivable > Charges setup > Charges code',
        title: 'Charges codes',
        actions: ['New', 'Delete', 'Translations', 'External codes'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'markup_table_tax_item_group', label: 'Item sales tax group', type: 'text' },
              { id: 'markup_table_mcrpro_rate', label: 'Prorate', type: 'toggle' },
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
        'Setting Debit type to Customer/Vendor adds the charge to the customer\'s account, while the credit side posts to a ledger account for freight income. Debit posting and Debit account are used only when the type is Ledger account, and Prorate only spreads the charge over lines.',
      source: U.charges,
    },
    {
      id: 'a6-062',
      kind: 'form',
      objectiveId: '2.1.5',
      tier: 2,
      prompt:
        'Halcyon wants a fixed freight charge of GBP 30 for orders up to GBP 500 and GBP 15 for orders from 500 to 2,000. Which two fields on the auto charge lines create the tiers?',
      form: {
        navPath: 'Accounts receivable > Charges setup > Auto charges',
        title: 'Auto charges',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'heading_line', label: 'Level', type: 'lookup' },
              { id: 'grid_account_code', label: 'Account code', type: 'lookup' },
              { id: 'grid_account_re', label: 'Account relation', type: 'text' },
              { id: 'markup_auto_table_dlv_mode_code', label: 'Mode of delivery code', type: 'lookup' },
            ],
          },
          {
            name: 'Lines',
            fields: [
              { id: 'markup_auto_line_currency_code', label: 'Currency', type: 'text' },
              { id: 'markup_auto_line_markup_code', label: 'Charges code', type: 'text', value: 'FREIGHT' },
              { id: 'markup_auto_line_markup_category', label: 'Category', type: 'lookup', value: 'Fixed' },
              { id: 'markup_auto_line_value', label: 'Charges value', type: 'number' },
              { id: 'markup_auto_line_from_amount', label: 'From amount', type: 'number' },
              { id: 'markup_auto_line_to_amount', label: 'To amount', type: 'number' },
              { id: 'markup_auto_line_keep', label: 'Keep', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['markup_auto_line_from_amount', 'markup_auto_line_to_amount'],
      multi: true,
      explanation:
        'From amount and To amount define the order-total range that each auto charge line applies to, which creates tiered charges for Fixed or Percent categories. Charges value is the amount itself, and Keep only keeps the charge after invoicing.',
      source: U.trCharges,
    },
    {
      id: 'a6-063',
      kind: 'sequence',
      objectiveId: '2.1.5',
      tier: 2,
      prompt: 'Put the steps to charge export customers freight automatically in the correct order.',
      steps: [
        'Create the charges code FREIGHT with its debit and credit posting.',
        'Create the customer charges group EXPORT.',
        'Create a header-level auto charge with Account code Group and Customer relation EXPORT.',
        'Add a line with Currency, Charges code FREIGHT, Category Fixed and the Charges value.',
        'Set Find auto charges for header to Yes on AR parameters.',
        'Create a sales order for an EXPORT customer and check the charge.',
      ],
      explanation:
        'The charges code and charges group must exist before the auto charge can reference them. The auto charge lines define the amount, and the AR parameter must allow header auto charges before new orders pick them up.',
      source: U.trCharges,
    },
    {
      id: 'a6-064',
      kind: 'match',
      objectiveId: '2.1.5',
      tier: 1,
      prompt: 'Match each auto charge category to how the charge is calculated.',
      pairs: [
        { left: 'Fixed', right: 'A fixed amount on the header or line' },
        { left: 'Pcs.', right: 'An amount per unit, on lines only' },
        { left: 'Percent', right: 'A percentage of the header or line amount' },
        { left: 'External', right: 'Calculated by a third-party carrier service' },
        { left: 'Specific unit match', right: 'Applied only when the sales line unit matches the charge unit' },
      ],
      explanation:
        'Fixed and Percent work at header and line level, while Pcs. and the specific unit categories are line-only. External charges come from a shipping carrier integration.',
      source: U.trCharges,
    },
    {
      id: 'a6-065',
      kind: 'bucket',
      objectiveId: '2.1.5',
      tier: 2,
      prompt: 'Sort each auto charge option: can it be used at header and line level, or on lines only?',
      buckets: ['Header and line', 'Line only'],
      cards: [
        { text: 'Category Fixed', bucket: 'Header and line' },
        { text: 'Category Percent', bucket: 'Header and line' },
        { text: 'Category Pcs.', bucket: 'Line only' },
        { text: 'Category Intercompany percent', bucket: 'Line only' },
        { text: 'Category Specific unit', bucket: 'Line only' },
        { text: 'Item code (Table, Group, All)', bucket: 'Line only' },
      ],
      explanation:
        'Fixed and Percent charges can be used on the order header and lines. Per-unit categories, intercompany percent and the Item code filter only make sense for order lines.',
      source: U.trCharges,
    },

    // ================================================= 2.1.8 Customer payments
    {
      id: 'a6-066',
      kind: 'mcq',
      objectiveId: '2.1.8',
      tier: 1,
      prompt: 'What is the Enter customer payments page used for?',
      options: [
        'Recording one customer payment at a time, marking the invoices it pays and saving it in the journal.',
        'Generating payment lines for all due invoices.',
        'Posting bridged payments to the bank.',
        'Printing customer statements.',
      ],
      answer: [0],
      explanation:
        'Enter customer payments records a single payment, lets you mark the invoices it settles and saves it to the payment journal. Generating lines for all due invoices is the payment proposal, and bridged transactions are cleared through a general journal.',
      source: U.payOverview,
    },
    {
      id: 'a6-067',
      kind: 'mcq',
      objectiveId: '2.1.8',
      tier: 2,
      prompt: 'When is a payment reference required on a customer payment by default?',
      options: [
        'Only when the payment is marked to be included on a deposit slip.',
        'On every payment.',
        'Only for prepayments.',
        'Only when the payment settles more than one invoice.',
      ],
      answer: [0],
      explanation:
        'The payment reference, for example a cheque number, is only required if the payment is included on a deposit slip, unless the method of payment makes it mandatory through payment control. Prepayments and multi-invoice settlements do not require it.',
      source: U.payOverview,
    },
    {
      id: 'a6-068',
      kind: 'mcq',
      objectiveId: '2.1.8',
      tier: 3,
      prompt:
        'A customer pays GBP 990 against a GBP 1,000 invoice, and Halcyon agrees to waive the remaining 10. The shortfall is above the underpayment limit in the parameters. How do you close the invoice?',
      options: [
        'Mark the invoice on the settlement page and select Full settlement; the 10 posts to the cash discount account.',
        'Post a credit note for 10 from a sales order.',
        'Reverse the payment and post a new one for 1,000.',
        'Change the invoice amount on the customer transaction.',
      ],
      answer: [0],
      explanation:
        'Full settlement marks the invoice as fully settled and posts the difference as an additional cash discount. A credit note is unnecessary, reversing the payment does not reflect what was received, and posted transactions cannot be edited.',
      source: U.partialPay,
    },
    {
      id: 'a6-069',
      kind: 'form',
      objectiveId: '2.1.8',
      tier: 2,
      prompt:
        'Grace has entered a payment line for Brightwater Retail on the journal lines and now needs to mark which invoices it pays. Which action does she use?',
      form: {
        navPath: 'Accounts receivable > Payments > Customer payment journal > Lines',
        title: 'Customer payments',
        actions: ['New', 'Delete', 'Post', 'Post in batch', 'Validate', 'Validate voucher only', 'Simulate posting'],
        tabs: [
          {
            name: 'List',
            fields: [
              { id: 'button_settlement', label: 'Settle transactions', type: 'button' },
              { id: 'mark_invoice_line', label: 'Settle invoice lines', type: 'button' },
              { id: 'ledger_journal_trans_trans_date', label: 'Date', type: 'date' },
              { id: 'ledger_journal_trans_account_num', label: 'Account', type: 'lookup', value: 'BRIGHT-01' },
              { id: 'ledger_journal_trans_marked_invoice', label: 'Invoice', type: 'text' },
              { id: 'ledger_journal_trans_amount_cur_credit', label: 'Credit', type: 'number' },
              { id: 'ledger_journal_trans_offset_account', label: 'Offset account', type: 'lookup' },
              { id: 'ledger_journal_trans_paym_mode1', label: 'Method of payment', type: 'text' },
              { id: 'ledger_journal_trans_payment_reference', label: 'Payment reference', type: 'text' },
            ],
          },
        ],
      },
      answer: ['button_settlement'],
      explanation:
        'Settle transactions opens the open invoices for the customer so you can mark the ones the payment pays and the amount to settle. Settle invoice lines settles at line level for invoices that support it, and the Invoice field only identifies one invoice to default the customer.',
      source: U.payOverview,
    },
    {
      id: 'a6-070',
      kind: 'sequence',
      objectiveId: '2.1.8',
      tier: 2,
      prompt: 'Put the steps to record a customer payment with Enter customer payments in the correct order.',
      steps: [
        'Go to Accounts receivable > Payments > Customer payment journal and create a journal.',
        'Select Enter customer payments.',
        'Enter the customer (or find it from the Transaction field) and the payment reference.',
        'Enter the payment Amount.',
        'Mark the invoices paid and, for a partial payment, the amount to settle.',
        'Select Save in journal, then post the journal.',
      ],
      explanation:
        'A journal must exist first. The payment is entered with its customer, reference and amount, which never defaults, then the invoices are marked and the payment saved to the journal for posting.',
      source: U.payOverview,
    },
    {
      id: 'a6-071',
      kind: 'sequence',
      objectiveId: '2.1.8',
      tier: 3,
      prompt: 'Put the steps to create direct debit payments with a payment proposal in the correct order.',
      steps: [
        'Go to Accounts receivable > Payments > Payment journal and select New.',
        'Select the journal Name, then select Lines.',
        'Select Payment proposal > Create payment proposal.',
        'On Records to include, filter customer transactions by the electronic method of payment.',
        'Select OK to generate the proposal lines.',
        'Select Create payments to generate the payment file.',
      ],
      explanation:
        'The payment proposal is run from the journal lines, filtered to the direct debit method of payment, and creates lines for due invoices. Create payments then generates the payment file for the bank.',
      source: U.ddPayments,
    },
    {
      id: 'a6-072',
      kind: 'match',
      objectiveId: '2.1.8',
      tier: 1,
      prompt: 'Match each settlement situation or setting to its result.',
      pairs: [
        { left: 'Payment larger than the invoice', right: 'Invoice is settled; the payment stays open for the excess' },
        { left: 'Payment smaller than the invoice', right: 'Invoice stays open for the remaining amount' },
        { left: 'Automatic settlement = Yes', right: 'Transactions settle against open items when posted' },
        { left: 'Cross rate', right: 'Exchange rate used when payment and invoice currencies differ' },
        { left: 'Reverse settlement', right: 'Used when the bank does not honour a payment' },
      ],
      explanation:
        'Over- and underpayments leave the payment or invoice open for the difference. Automatic settlement is set on the Settlement tab of AR parameters, cross rates handle mixed currencies, and settlements are reversed for dishonoured payments or wrong dates.',
      source: U.trSettle,
    },

    // ================================================= 2.1.6 Customer holds
    {
      id: 'a6-073',
      kind: 'mcq',
      objectiveId: '2.1.6',
      tier: 2,
      prompt:
        'The warehouse can\'t confirm a shipment because the customer is on hold. The dispute is resolved. What do you change?',
      options: [
        'Set Invoicing and delivery on hold to No on the customer\'s Credit and collections FastTab.',
        'Clear the order hold code on the Order holds workbench.',
        'Remove the customer from its customer group.',
        'Set Mandatory credit limit to No.',
      ],
      answer: [0],
      explanation:
        'The shipment is blocked by the customer-level Invoicing and delivery on hold field, which is released by setting it to No. Order hold codes block individual orders, and the customer group and credit limit flag do not place a customer on hold.',
      source: U.holdShipment,
    },
    {
      id: 'a6-074',
      kind: 'mcq',
      objectiveId: '2.1.6',
      tier: 3,
      prompt:
        'Sam wants orders held for address verification to be releasable only by the collections team, and other users must not be able to clear them. What do you configure?',
      options: [
        'An order hold code with Role set to the collections agent security role.',
        'An order hold code with Default for sales order selected.',
        'Invoicing and delivery on hold = All on the customer.',
        'A transaction release date on the customer transactions.',
      ],
      answer: [0],
      explanation:
        'The Role field on an order hold code limits who can remove that hold to users with the selected security role. Default for sales order only pre-selects the code, and customer-level holds or release dates do not restrict who can release an order hold.',
      source: U.orderHolds,
    },
    {
      id: 'a6-075',
      kind: 'form',
      objectiveId: '2.1.6',
      tier: 2,
      prompt:
        'When an order is placed on hold with code CALLBACK, any physical reservations must be freed so the stock can be used for other orders. Which field do you select?',
      form: {
        navPath: 'Sales and marketing > Setup > Sales orders > Order hold codes',
        title: 'Order hold codes',
        actions: ['New', 'Delete'],
        tabs: [
          {
            name: '',
            fields: [
              { id: 'mcrhold_code_table_mcrhold_code', label: 'Hold code', type: 'text', value: 'CALLBACK' },
              { id: 'mcrhold_code_table_mcrhold_code_description', label: 'Description', type: 'text' },
            ],
          },
          {
            name: 'General',
            fields: [
              { id: 'reference_group', label: 'Role', type: 'lookup' },
              { id: 'mcrhold_code_table_mcrdefault_sohold_code', label: 'Default for sales order', type: 'toggle' },
              { id: 'mcrhold_code_table_mcrun_reserve', label: 'Remove inventory reservations', type: 'toggle' },
            ],
          },
        ],
      },
      answer: ['mcrhold_code_table_mcrun_reserve'],
      explanation:
        'Remove inventory reservations removes any physical reservations from an order when this hold code is added. Role controls who may clear the hold, and Default for sales order only selects the code by default when a hold is added.',
      source: U.orderHolds,
    },
    {
      id: 'a6-076',
      kind: 'sequence',
      objectiveId: '2.1.6',
      tier: 2,
      prompt: 'Put the steps to place a sales order on hold and later release it in the correct order.',
      steps: [
        'Set up the hold code on the Order hold codes page.',
        'Open the sales order and select Sales order tab > Functions > Order holds.',
        'Select New, choose the Hold code and save.',
        'On the Order holds workbench, select the hold and Check out.',
        'When the issue is resolved, select Clear holds (or Clear and modify).',
      ],
      explanation:
        'Hold codes are configured first, then applied to the order, which marks it Do not process. The workbench lets one user check out the hold so others cannot clear it, and clearing the hold releases the order for picking and packing.',
      source: U.orderHolds,
    },
    {
      id: 'a6-077',
      kind: 'match',
      objectiveId: '2.1.6',
      tier: 1,
      prompt: 'Match each hold tool to what it stops.',
      pairs: [
        { left: 'Invoicing and delivery on hold', right: 'Processing for the whole customer account' },
        { left: 'Order hold code', right: 'One sales order from being picked and packed' },
        { left: 'Force credit hold', right: 'Sends a sales order to the credit management hold list manually' },
        { left: 'Release date on an AR transaction', right: 'Posting of that transaction until the date is reached' },
        { left: 'Account status', right: 'Sets the invoicing and delivery hold for a credit standing' },
      ],
      explanation:
        'Customer-level holds stop the account, order holds and forced credit holds stop individual orders, and a release date holds a single transaction from posting. Account statuses define the hold that applies to customers with a given credit standing.',
      source: U.cmSetup,
    },
    {
      id: 'a6-078',
      kind: 'bucket',
      objectiveId: '2.1.6',
      tier: 2,
      prompt: 'Sort each hold setting by the level it applies to.',
      buckets: ['Customer', 'Sales order', 'Transaction'],
      cards: [
        { text: 'Invoicing and delivery on hold field', bucket: 'Customer' },
        { text: 'Account status assigned to the customer', bucket: 'Customer' },
        { text: 'Order hold code CALLBACK', bucket: 'Sales order' },
        { text: 'Force credit hold with a forced hold reason', bucket: 'Sales order' },
        { text: 'Do not process flag', bucket: 'Sales order' },
        { text: 'Release date on a journal line', bucket: 'Transaction' },
      ],
      explanation:
        'The on-hold field and account status work on the customer account. Hold codes and forced credit holds act on sales orders, which then show Do not process, and a release date holds one AR transaction.',
      source: U.trSettle,
    },

    // ================================================= 2.1.10 AR foreign currency revaluation
    {
      id: 'a6-079',
      kind: 'mcq',
      objectiveId: '2.1.10',
      tier: 1,
      prompt: 'What does AR foreign currency revaluation update?',
      options: [
        'Open (unsettled) customer transactions in foreign currency, posting an unrealized gain or loss.',
        'Settled invoices, posting a realized gain or loss.',
        'The exchange rates table.',
        'Only general ledger main accounts in foreign currency.',
      ],
      answer: [0],
      explanation:
        'The process revalues open amounts at a new rate and posts the difference as an unrealized gain or loss to the subledger and general ledger. Realized differences arise at settlement, rates are not changed, and ledger account revaluation is a separate General ledger process.',
      source: U.fxReval,
    },
    {
      id: 'a6-080',
      kind: 'mcq',
      objectiveId: '2.1.10',
      tier: 2,
      prompt: 'Halcyon\'s prudence policy says to recognise unrealized currency losses on receivables but never unrealized gains. Which Method do you select?',
      options: ['Minimum', 'Standard', 'Invoice date', 'Simulation'],
      answer: [0],
      explanation:
        'Minimum posts revaluation only when the result is a loss. Standard posts gains and losses, Invoice date restores the original rate and cancels earlier revaluations, and Simulation is a report, not a method.',
      source: U.fxReval,
    },
    {
      id: 'a6-081',
      kind: 'mcq',
      objectiveId: '2.1.10',
      tier: 3,
      prompt:
        'Sam is preparing the January AR revaluation for the auditors. Which two statements are correct? (Choose two.)',
      options: [
        'He should run Simulation first to preview the unrealized gain or loss for the same date and method.',
        'He must choose to print the revaluation report when running it, because it cannot be reprinted afterwards.',
        'Revaluation transactions are validated against the account structure rules.',
        'Running revaluation again in February overwrites January\'s entries without a reversal.',
      ],
      answer: [0, 1],
      explanation:
        'The Simulation report previews results, and the revaluation report must be printed during the run because it cannot be reprinted. Financial dimensions on revaluation entries are not validated against account structures, and a later revaluation creates a reversal of the previous unrealized amount plus a new record.',
      source: U.fxReval,
    },
    {
      id: 'a6-082',
      kind: 'form',
      objectiveId: '2.1.10',
      tier: 2,
      prompt:
        'Revaluation entries must carry the same financial dimensions as the invoices being revalued, so gains and losses land on the right departments. Which field do you set to Posting?',
      form: {
        navPath: 'Accounts receivable > Periodic tasks > Foreign currency revaluation > Foreign currency revaluation',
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
        'Dimension = Posting uses the dimensions of the transaction being revalued; Table would use the customer\'s dimensions and None posts none. Use posting profile from decides the AR main account, not the dimensions.',
      source: U.fxReval,
    },
    {
      id: 'a6-083',
      kind: 'sequence',
      objectiveId: '2.1.10',
      tier: 2,
      prompt: 'Put the month-end AR revaluation steps in the correct order.',
      steps: [
        'Make sure month-end exchange rates are entered on the Currency exchange rates page.',
        'Run Simulation for the same date and method and review the report.',
        'Select Foreign currency revaluation and choose the Method.',
        'Enter the Considered date and Date of rate.',
        'Set Use posting profile from and Financial dimensions, and choose to print the report.',
        'Run the job, then review the Transactions created on the Foreign currency valuation record.',
      ],
      explanation:
        'Rates must exist for the date of rate before anything else. A simulation previews the result, then the real run uses the same parameters, and the history record lets you drill into the revaluation transactions afterwards.',
      source: U.fxReval,
    },
    {
      id: 'a6-084',
      kind: 'match',
      objectiveId: '2.1.10',
      tier: 1,
      prompt: 'Match each revaluation setting to its meaning.',
      pairs: [
        { left: 'Considered date', right: 'Finds the transactions that are open on that date' },
        { left: 'Date of rate', right: 'Determines the exchange rate used' },
        { left: 'Use posting profile from = Select', right: 'Uses the posting profile entered in the Posting profile field' },
        { left: 'Method = Invoice date', right: 'Restores the original rate and cancels earlier revaluations' },
        { left: 'Exchange rate type source = Group (10.0.39)', right: 'Uses the rate types defined on the customer group' },
      ],
      explanation:
        'The considered date selects open transactions and the date of rate selects the rate. Select overrides the transaction\'s posting profile, Invoice date reverses prior revaluation, and from 10.0.39 the Exchange rate type source parameter can take rate types from the customer group.',
      source: U.fxReval,
    },
    {
      id: 'a6-085',
      kind: 'bucket',
      objectiveId: '2.1.10',
      tier: 3,
      prompt:
        'Halcyon UK (GBP) runs AR revaluation with Method = Standard unless stated otherwise. Sort each case by the result.',
      buckets: ['Unrealized gain', 'Unrealized loss', 'Nothing posted'],
      cards: [
        { text: 'USD invoice booked at GBP 40,000 is now worth GBP 41,000', bucket: 'Unrealized gain' },
        { text: 'EUR invoice booked at GBP 8,600 is now worth GBP 8,450', bucket: 'Unrealized loss' },
        { text: 'Method Minimum and the result would be a gain', bucket: 'Nothing posted' },
        { text: 'The calculated difference rounds to 0.00', bucket: 'Nothing posted' },
        { text: 'The invoice was fully settled before the considered date', bucket: 'Nothing posted' },
        { text: 'Method Minimum and a USD receivable fell in GBP value', bucket: 'Unrealized loss' },
      ],
      explanation:
        'A higher GBP value on a receivable is a gain and a lower one is a loss. Minimum posts losses only, amounts that round to zero are not posted, and transactions settled before the considered date are not open, so they are not revalued.',
      source: U.fxReval,
    },
  ],

  // ===================================================================
  // CODEX
  // ===================================================================
  codex: [
    { term: 'Accounts receivable (AR)', definition: 'Money customers owe for goods or services sold on credit. Recorded as an asset; detail sits in customer transactions, totals in the AR main account.', objectiveId: '2.1.7', url: U.arPosting },
    { term: 'Customer group', definition: 'Mandatory grouping on every customer that supplies defaults such as terms of payment and settle period and drives ledger posting and statistics.', objectiveId: '2.1.1', url: U.trCustomers },
    { term: 'Copy customer', definition: 'Option in the Create customer dialog that copies a customer from another legal entity, keeping the same ID when a shared number sequence is used.', objectiveId: '2.1.1', url: U.copyCustomer },
    { term: 'Cross-company data sharing', definition: 'Policies that share reference and master data, such as customers or customer groups, across companies by duplicate record or master company sharing. Not for transactions.', objectiveId: '2.1.1', url: U.srsOverview },
    { term: 'Customer workflow', definition: 'Approval process (Proposed customer change workflow) for customer fields enabled on the Customer approval FastTab of AR parameters.', objectiveId: '2.1.9', url: U.custWorkflow },
    { term: 'Proposed changes', definition: 'Page showing original and new values of approval-enabled customer fields. Values update only after the workflow is approved.', objectiveId: '2.1.9', url: U.custWorkflow },
    { term: 'Customer bank account', definition: 'A customer\'s bank details (IBAN, SWIFT, routing number) created from the customer\'s Bank accounts button and used for direct debits.', objectiveId: '2.1.13', url: U.custBank },
    { term: 'Direct debit mandate', definition: 'Signed authority from a customer letting Halcyon collect payments from the customer\'s bank account, required for SEPA direct debits.', objectiveId: '2.1.13', url: U.sepaOverview },
    { term: 'Customer posting profile', definition: 'Setup that assigns the AR summary account and other accounts to all customers, a customer group or a single customer (Table, Group, All).', objectiveId: '2.1.7', url: U.postingProfiles },
    { term: 'Summary account', definition: 'The AR trade main account on a customer posting profile, used for the Customer balance posting type.', objectiveId: '2.1.7', url: U.postingProfiles },
    { term: 'Free text invoice', definition: 'An invoice not related to a sales order, with lines that carry a description, main account and amount but no item number.', objectiveId: '2.1.2', url: U.custInvoices },
    { term: 'Recurring invoice', definition: 'Free text invoice generated regularly from a template assigned to a customer with a start date, recurrence pattern and optional maximum cumulative amount.', objectiveId: '2.1.2', url: U.recurring },
    { term: 'Correct invoice', definition: 'Free text invoice function that creates a corrected invoice and, on posting, a canceling invoice settled against the original.', objectiveId: '2.1.2', url: U.trFti },
    { term: 'Credit note', definition: 'A negative invoice that reduces what the customer owes, created on a sales order with the Credit note function and then invoiced.', objectiveId: '2.1.3', url: U.trSoInvoice },
    { term: 'Pro forma invoice', definition: 'An invoice preview processed as if posted and then rolled back, with no subledger or ledger impact.', objectiveId: '2.1.3', url: U.custInvoices },
    { term: 'Late selection', definition: 'Posting parameter that runs the order selection query when the batch job runs, so recurring batches pick up new documents.', objectiveId: '2.1.12', url: U.custInvoices },
    { term: 'Batch job', definition: 'A group of tasks processed in the background on the server, optionally recurring and with alerts, for example nightly invoice posting.', objectiveId: '2.1.12', url: U.batchOverview },
    { term: 'Billing classification', definition: 'Public sector setup that groups similar free text invoices and controls their terms of payment, number sequences and allowed billing codes.', objectiveId: '2.1.11', url: U.billing },
    { term: 'Billing code', definition: 'Public sector code that defaults values such as rate, accounts and sales tax onto a free text invoice line.', objectiveId: '2.1.11', url: U.billing },
    { term: 'Method of payment', definition: 'Defines how a customer pays: payment type, account, payment status, file formats, bridging and payment control checks.', objectiveId: '2.1.4', url: U.payMethod },
    { term: 'Bridging posting', definition: 'Method of payment option that posts payments to a temporary bridging account until they clear the bank.', objectiveId: '2.1.4', url: U.bridged },
    { term: 'Charges code', definition: 'Code for an extra amount such as freight or a fee, with debit and credit posting to customer, ledger account or item.', objectiveId: '2.1.5', url: U.charges },
    { term: 'Auto charges', definition: 'Charges applied automatically to sales order headers or lines for a customer, group or all customers, items and modes of delivery.', objectiveId: '2.1.5', url: U.autoCharges },
    { term: 'Settlement', definition: 'Matching a payment or credit note with the invoice it pays so both close; can be automatic or manual.', objectiveId: '2.1.8', url: U.trSettle },
    { term: 'Order hold code', definition: 'Reason code used to put a sales order on hold, optionally restricted to a security role and able to remove inventory reservations.', objectiveId: '2.1.6', url: U.orderHolds },
    { term: 'Foreign currency revaluation (AR)', definition: 'Periodic task that revalues open foreign-currency customer transactions at a new rate and posts the unrealized gain or loss.', objectiveId: '2.1.10', url: U.fxReval },
  ],
};

export default pack;
