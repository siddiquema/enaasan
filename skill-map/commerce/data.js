/* Skill map data: Commerce (B.Com). Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['facc', 'Financial accounting'], ['corp', 'Corporate accounting'], ['cost', 'Cost accounting'],
    ['mgacc', 'Management accounting'], ['tax', 'Income tax'], ['gst', 'GST and indirect taxes'],
    ['audit', 'Auditing'], ['clawlaw', 'Company law and business law'], ['bank', 'Banking and insurance'],
    ['fm', 'Financial management and markets'], ['eco', 'Business economics'], ['stat', 'Business mathematics and statistics'],
    ['comm', 'Business communication'], ['comp', 'Computer applications and accounting software'], ['proj', 'Project work or internship'],
    ['ent', 'Entrepreneurship and business organisation']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['xl', 'Spreadsheets for accounts', 'Build, clean and check accounting data with formulas, tables and pivots.', ['comp', 'stat', 'facc'], 'Take a month of sales or expense data, clean it and build a pivot table and two charts in a spreadsheet.'],
    ['tally', 'Accounting software', 'Record entries, vouchers and reports in a tool such as Tally or a free accounting package.', ['comp', 'facc'], 'Enter twenty sample vouchers in a free accounting tool and check the trial balance matches.'],
    ['books', 'Bookkeeping and journal entries', 'Record transactions correctly in the books and keep them up to date.', ['facc', 'corp'], 'Record ten sample transactions by hand, post them to ledgers and make a trial balance.'],
    ['final', 'Preparing final accounts', 'Prepare a profit and loss account and a balance sheet.', ['facc', 'corp'], 'Prepare the final accounts for a small sample business from its trial balance.'],
    ['recon', 'Reconciliations', 'Match your books with bank statements and supplier or customer statements.', ['facc', 'bank'], 'Take a sample bank statement and cashbook, find the differences and write a reconciliation.'],
    ['ap', 'Payables and receivables', 'Track what is owed to suppliers and by customers and follow up on time.', ['facc', 'comm'], 'Make an ageing list of ten sample invoices and write one polite payment reminder.'],
    ['cost', 'Costing and cost sheets', 'Work out what each product or job costs.', ['cost', 'mgacc'], 'Prepare a cost sheet for one product with material, labour and overheads, and work out its price.'],
    ['bud', 'Budgets and variance analysis', 'Plan spending and explain the differences from the plan.', ['mgacc', 'cost', 'stat'], 'Make a monthly budget for a small project, track it for two weeks and explain each difference.'],
    ['fa', 'Reading and analysing financial statements', 'Read the statements and judge a business from its ratios and trends.', ['fm', 'facc', 'corp', 'stat'], 'Take one public company annual report summary, work out three ratios and write what they tell you in five lines.'],
    ['it', 'Income tax basics', 'Work out tax on income and understand what is deducted and filed.', ['tax', 'facc'], 'Work out the tax for a sample salary and a small business case with the current rules, and check each step with a teacher or senior.'],
    ['gst', 'GST returns and invoicing', 'Prepare GST invoices and returns and know what input credit is.', ['gst', 'facc', 'comp'], 'Make a sample GST invoice and fill a mock GST return from ten sales and purchase invoices.'],
    ['tds', 'TDS and payroll basics', 'Understand what is deducted at source and how salaries are processed.', ['tax', 'facc'], 'List what appears on a payslip and what is deducted, and say why.'],
    ['comply', 'Company and statutory compliance', 'Know the filings and records a company must keep.', ['clawlaw', 'tax', 'gst'], 'List the yearly filings of a small private company and who is responsible for each.'],
    ['audit', 'Audit procedures and checking', 'Check records against documents and report what you find.', ['audit', 'facc', 'cost'], 'Pick ten sample vouchers, check each against its bill and write what you would flag.'],
    ['icont', 'Internal controls and fraud awareness', 'Understand checks that prevent errors and misuse in a process.', ['audit', 'clawlaw'], 'Take one process, such as paying a supplier, and list where a mistake or misuse could happen and the check that stops it.'],
    ['bank', 'Banking and loan operations', 'Understand accounts, payments, loans and how a bank processes them.', ['bank', 'fm'], 'Write the steps of how a loan is applied for, checked and approved, with the documents needed at each step.'],
    ['ins', 'Insurance basics', 'Understand policies, premiums and claims.', ['bank', 'clawlaw'], 'Read a sample policy summary and explain cover, exclusions and a claim in your own words.'],
    ['mkt', 'Capital markets knowledge', 'Understand shares, mutual funds, bonds and how markets work (knowledge only, not advice).', ['fm', 'eco'], 'Read how a stock exchange works and write one page on what a share, a bond and a mutual fund are.'],
    ['mis', 'MIS and reporting', 'Make regular reports from accounting data for managers.', ['comp', 'mgacc', 'stat'], 'Make a one-page monthly report from a sample ledger with three charts and a short comment.'],
    ['write', 'Professional emails and writing', 'Write clear, polite and short business messages.', ['comm'], 'Write three emails: a request, a reply to a complaint and a follow-up. Keep each under 120 words.'],
    ['speak', 'Speaking and meetings', 'Speak clearly in meetings, calls and presentations.', ['comm', 'ent'], 'Present a five-minute talk on one topic to friends and ask where they got lost.'],
    ['detail', 'Accuracy and attention to detail', 'Check your own work and catch errors before others do.', ['facc', 'audit', 'proj'], 'After finishing a set of entries, check them against a different list and count your errors.'],
    ['ethic', 'Ethics and confidentiality', 'Handle sensitive financial information and conflicts of interest properly.', ['audit', 'clawlaw'], 'Read a short case about a business ethics problem and write what you would do and why.'],
    ['biz', 'Starting a small business', 'Plan a small business with its customers, costs and income.', ['ent', 'cost', 'fm'], 'Write a one-page plan for a small business idea: who it serves, what it costs and how it earns.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj', 'comp'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['acc', 'Accounts executive', ['books', 'tally', 'recon', 'xl', 'final'], ['ap', 'gst', 'detail']],
    ['ar', 'Accounts payable / receivable executive', ['ap', 'recon', 'tally', 'xl', 'write'], ['gst', 'detail', 'icont']],
    ['tax', 'Tax and GST executive', ['it', 'gst', 'tally', 'xl', 'comply'], ['tds', 'write', 'detail']],
    ['pay', 'Payroll executive', ['tds', 'xl', 'detail', 'comply'], ['it', 'ethic', 'write']],
    ['aud', 'Audit associate (junior)', ['audit', 'icont', 'books', 'detail', 'xl'], ['comply', 'write', 'ethic']],
    ['cost', 'Cost / management accounts executive', ['cost', 'bud', 'xl', 'mis'], ['fa', 'tally', 'write']],
    ['fin', 'Finance / MIS analyst (junior)', ['fa', 'bud', 'mis', 'xl'], ['cost', 'write', 'learn']],
    ['bank', 'Banking operations executive', ['bank', 'recon', 'detail', 'write', 'speak'], ['ethic', 'icont', 'mkt']],
    ['ins', 'Insurance / financial services executive', ['ins', 'bank', 'speak', 'write'], ['mkt', 'ethic', 'learn']],
    ['sec', 'Compliance / company secretarial assistant', ['comply', 'detail', 'write', 'ethic'], ['it', 'audit', 'learn']],
    ['prof', 'CA / CMA / CS articleship trainee', ['books', 'audit', 'it', 'gst', 'detail'], ['final', 'cost', 'write']],
    ['sme', 'Accountant at a small business / startup', ['books', 'tally', 'final', 'gst', 'bud'], ['it', 'biz', 'xl']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['facc', 'comp', 'gst'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied financial accounting, computer applications and GST. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: bookkeeping, accounting software, spreadsheets and GST returns. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: finance and MIS analyst. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'fin' },
    { cap: 'Pick a gap to see what builds it and a small first step. Budgets and variance analysis come from management accounting, cost accounting and statistics.', known: P, skill: 'bud' },
    { cap: 'Same student, different job: a banking operations executive. The gaps change, so the plan changes.', known: P, role: 'bank' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_comm', label: 'Commerce (B.Com)', K: K, S: S, R: R, TOUR: TOUR };
})();
