/* Skill map data: Business Administration (BBA, MBA). Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['mgmt', 'Principles of management'], ['ob', 'Organisational behaviour'], ['mkt', 'Marketing management'],
    ['fin', 'Financial management'], ['acc', 'Financial and cost accounting'], ['hr', 'Human resource management'],
    ['ops', 'Operations and supply chain management'], ['stat', 'Business statistics and analytics'], ['eco', 'Business economics'],
    ['law', 'Business law and ethics'], ['ent', 'Entrepreneurship and business planning'], ['mis', 'Management information systems'],
    ['comm', 'Business communication'], ['res', 'Research methods'], ['proj', 'Internship or project report'],
    ['strat', 'Strategic management']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['xl', 'Spreadsheets for business', 'Build, clean and chart data with formulas, tables and pivots.', ['stat', 'mis', 'acc'], 'Take a month of sales or expense data, clean it and build a pivot table and two charts in a spreadsheet.'],
    ['report', 'Business reports and presentations', 'Turn numbers and findings into a short report or slide deck.', ['comm', 'proj', 'res'], 'Summarise one case or dataset in a one-page report and three slides, then ask someone to read it and say what is unclear.'],
    ['write', 'Professional emails and writing', 'Write clear, polite and short business messages.', ['comm'], 'Write three emails: a request, a reply to a complaint and a follow-up. Keep each under 120 words.'],
    ['speak', 'Speaking and meetings', 'Speak clearly in meetings, calls and presentations.', ['comm', 'ob'], 'Present a five-minute talk on one topic to friends and ask where they got lost.'],
    ['acc', 'Reading financial statements', 'Read a balance sheet, profit and loss statement and cash flow.', ['acc', 'fin'], 'Take one public company annual report summary and write what its sales, profit and debt say in five lines.'],
    ['books', 'Bookkeeping and accounting entries', 'Record transactions and keep books up to date.', ['acc', 'law'], 'Record ten sample transactions in a spreadsheet or a free accounting tool and check the totals match.'],
    ['budget', 'Budgeting and cost control', 'Plan and track spending against a budget.', ['fin', 'acc'], 'Make a monthly budget for a small project and track it for two weeks.'],
    ['tax', 'Tax and compliance basics', 'Understand GST, income tax and basic company filings.', ['law', 'acc'], 'Read a short guide to GST and list what a small business must file and how often.'],
    ['fa', 'Financial analysis', 'Judge a business from its ratios and trends.', ['fin', 'acc', 'stat'], 'Work out three ratios for a company from its statements and say what each tells you.'],
    ['mrkt', 'Market research and customer insight', 'Find out what customers want and how they decide.', ['mkt', 'res', 'stat'], 'Ask ten people about one product, write down what they said and list three things you learnt.'],
    ['digital', 'Digital marketing basics', 'Plan and measure simple campaigns on social media, search and email.', ['mkt', 'mis'], 'Plan a one-week social media post schedule for a small shop with one goal and one way to measure it.'],
    ['brand', 'Brand and content', 'Write and shape content that sounds like one brand.', ['mkt', 'comm'], 'Write three posts for a small brand in the same tone and say who they are for.'],
    ['sell', 'Selling and negotiation', 'Understand a customer, present a product and close or follow up.', ['mkt', 'ob', 'comm'], 'Role-play a sales call with a friend for a product you know well and note what objections come up.'],
    ['crm', 'Customer handling and CRM basics', 'Keep track of customers and leads and follow up in time.', ['mkt', 'mis', 'ob'], 'Make a simple lead sheet with name, stage and next step, and update it for ten pretend leads.'],
    ['recruit', 'Recruitment and onboarding', 'Find, screen and welcome new people.', ['hr', 'ob', 'law'], 'Write a short job description and five screening questions for one role.'],
    ['hrops', 'HR records, payroll and policies', 'Keep employee records and understand pay, leave and policy basics.', ['hr', 'law', 'acc'], 'List what a small company needs in an employee record and what a payslip shows.'],
    ['train', 'Training and employee engagement', 'Plan learning sessions and ways to keep people involved.', ['hr', 'ob', 'comm'], 'Plan a one-hour session to teach one skill, with an agenda and a short quiz.'],
    ['plan', 'Operations planning and scheduling', 'Plan work, people and materials so a job finishes on time.', ['ops', 'mgmt'], 'Plan a small event or project with tasks, owners and dates on a simple chart.'],
    ['sc', 'Supply chain and inventory basics', 'Understand buying, stock, logistics and delivery.', ['ops', 'eco'], 'Take a small shop and write how an item moves from supplier to customer, with the time at each step.'],
    ['quality', 'Process improvement and quality', 'Find waste and fix a process in small steps.', ['ops', 'stat'], 'Pick a routine task, list its steps and time, and find two steps to cut or combine.'],
    ['bi', 'Data analysis and dashboards', 'Answer a business question with data and show it clearly.', ['stat', 'mis', 'res'], 'Take a data set, ask one business question, answer it with a chart and write the result in two lines.'],
    ['proc', 'Documenting processes and requirements', 'Write down how work is done and what a system or team needs.', ['mis', 'ops', 'comm'], 'Write a flow of one process, such as returning a product, with steps and who does each.'],
    ['pm', 'Project coordination', 'Coordinate tasks, people and deadlines.', ['mgmt', 'proj', 'ob'], 'Run a small group project with a task list, who does what and a short weekly check-in.'],
    ['biz', 'Business planning and models', 'Plan a small business with its customers, costs and income.', ['ent', 'fin', 'strat'], 'Write a one-page plan for a small business idea: who it serves, what it costs and how it earns.'],
    ['ethic', 'Business ethics and professional conduct', 'Handle conflicts of interest, confidentiality and fair dealing.', ['law', 'ob'], 'Read a short case about a business ethics problem and write what you would do and why.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['mt', 'Management trainee / executive', ['plan', 'pm', 'report', 'xl', 'speak'], ['bi', 'quality', 'learn']],
    ['sales', 'Sales / business development executive', ['sell', 'crm', 'speak', 'write', 'mrkt'], ['digital', 'xl', 'learn']],
    ['mkt', 'Marketing executive', ['mrkt', 'digital', 'brand', 'report', 'xl'], ['crm', 'bi', 'learn']],
    ['dig', 'Digital marketing / content executive', ['digital', 'brand', 'write', 'xl'], ['mrkt', 'bi', 'learn']],
    ['hr', 'HR executive', ['recruit', 'hrops', 'train', 'write', 'speak'], ['xl', 'ethic', 'report']],
    ['fin', 'Finance / accounts executive', ['books', 'acc', 'xl', 'tax', 'budget'], ['fa', 'report', 'ethic']],
    ['fa', 'Financial / credit analyst (junior)', ['fa', 'acc', 'xl', 'budget', 'report'], ['bi', 'tax', 'ethic']],
    ['ops', 'Operations / supply chain executive', ['plan', 'sc', 'quality', 'xl', 'pm'], ['bi', 'proc', 'report']],
    ['ba', 'Business analyst (junior)', ['bi', 'proc', 'xl', 'report', 'speak'], ['quality', 'pm', 'learn']],
    ['cs', 'Customer success / support executive', ['crm', 'write', 'speak', 'sell'], ['xl', 'proc', 'learn']],
    ['pm', 'Project coordinator', ['pm', 'plan', 'report', 'write', 'xl'], ['proc', 'speak', 'learn']],
    ['ent', 'Entrepreneur / startup operations', ['biz', 'budget', 'sell', 'digital', 'books'], ['mrkt', 'tax', 'plan', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['mkt', 'comm', 'res'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied marketing management, business communication and research methods. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: market research, brand and content, selling, writing and presenting. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: marketing executive. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'mkt' },
    { cap: 'Pick a gap to see what builds it and a small first step. Spreadsheets come from business statistics, information systems and accounting.', known: P, skill: 'xl' },
    { cap: 'Same student, different job: a finance or accounts executive. The gaps change, so the plan changes.', known: P, role: 'fin' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_biz', label: 'Business Administration', K: K, S: S, R: R, TOUR: TOUR };
})();
