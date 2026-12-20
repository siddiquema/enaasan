/* Skill map data: Startup jobs (EdTech, AgriTech, payments and FinTech, social media). Open to any degree. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['cs', 'Programming or computer science'], ['data', 'Statistics or data analysis'], ['mgmt', 'Business management (BBA, MBA)'],
    ['mkt', 'Marketing'], ['acc', 'Accounting and commerce (B.Com)'], ['fin', 'Banking and finance'],
    ['eco', 'Economics'], ['law', 'Law or business law'], ['agri', 'Agriculture or agricultural science'],
    ['edu', 'Education or teaching (B.Ed, D.El.Ed)'], ['media', 'Mass communication, journalism or media'], ['design', 'Design (graphic, visual or UI/UX)'],
    ['psy', 'Psychology'], ['lang', 'Languages and literature'], ['comm', 'Business or English communication'],
    ['proj', 'Internship, project or college club work']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['xl', 'Spreadsheets and data cleaning', 'Build, clean and chart data with formulas, tables and pivots.', ['data', 'acc', 'mgmt', 'eco'], 'Take a month of any real data, such as expenses or sales, clean it and build a pivot table and two charts.'],
    ['sql', 'Data analysis with SQL and dashboards', 'Pull data from a database and show it as a simple dashboard.', ['cs', 'data'], 'Learn basic SQL with a free tutorial, then answer three questions about a sample sales database.'],
    ['pa', 'Product thinking and user research', 'Understand a user problem, talk to users and suggest what to build or fix next.', ['mgmt', 'design', 'psy'], 'Pick an app you use daily, interview three users about one problem in it and write a one-page fix.'],
    ['ux', 'Simple UI/UX and wireframes', 'Sketch screens and flows that people can use without help.', ['design', 'cs', 'psy'], 'Redraw one confusing screen from an app as a paper or free-tool wireframe and test it on two people.'],
    ['code', 'Coding basics and no-code tools', 'Build small tools with code or with no-code apps.', ['cs', 'proj'], 'Build a small form or tracker with a no-code tool or a short script and share it with a friend.'],
    ['growth', 'Growth and performance marketing', 'Run and measure online campaigns such as ads, referrals and app installs.', ['mkt', 'data'], 'Plan a small test campaign for a local business with one goal, one budget limit and one number to track.'],
    ['social', 'Social media and community management', 'Plan posts, reply to people and keep an online community active and safe.', ['mkt', 'media', 'lang'], 'Run a page or group for a college club for a month: a post plan, replies within a day, and a note of what worked.'],
    ['content', 'Content writing and short video', 'Write posts and scripts, and make short videos that people watch to the end.', ['media', 'lang', 'comm'], 'Make three short videos explaining one topic, each under a minute, and note how many people watched to the end.'],
    ['creator', 'Creator and brand partnerships', 'Find creators, agree a brief and track what a collaboration delivered.', ['mkt', 'media', 'comm'], 'List ten creators in one niche, write a one-paragraph brief for one of them and say how you would measure results.'],
    ['sell', 'Inside sales and counselling calls', 'Understand a caller\'s need, explain options honestly and follow up.', ['mkt', 'comm', 'psy'], 'Role-play three calls with a friend: one interested, one unsure, one saying no. Note what you said that helped.'],
    ['cx', 'Customer support and success', 'Solve customer problems by chat, email or call, and keep them using the product.', ['comm', 'psy', 'lang'], 'Write replies to five real-looking complaints, each polite, clear and under 80 words.'],
    ['id', 'Instructional design and lesson building', 'Turn a topic into lessons, quizzes and short videos that learners finish.', ['edu', 'media', 'design'], 'Turn one chapter you know well into a 10-minute lesson with three quiz questions.'],
    ['teach', 'Teaching and explaining online', 'Explain clearly on a screen and keep learners engaged.', ['edu', 'comm', 'lang'], 'Teach a 15-minute online session to two or three juniors and ask what was unclear.'],
    ['kyc', 'KYC and merchant onboarding', 'Check documents and details before a business or customer is allowed to use a service.', ['fin', 'law', 'acc'], 'Read what documents a bank asks for to open a current account and make a checklist with reasons for each.'],
    ['risk', 'Fraud and risk checks', 'Spot unusual transactions or behaviour and escalate them.', ['fin', 'data', 'law'], 'Read about three common UPI or online payment frauds and write the warning signs for each.'],
    ['recon', 'Payments and reconciliation', 'Match money received with orders, settlements and refunds.', ['acc', 'fin'], 'Take a month of your own bank or UPI statement and match each entry to what it was for in a spreadsheet.'],
    ['comp', 'Regulation and compliance basics', 'Read rules and keep records so a regulated business stays within them.', ['law', 'fin', 'acc'], 'Read one official circular or guideline summary in your field and list three things a company must do because of it.'],
    ['farm', 'Farmer and field relationships', 'Work with farmers or rural customers on the ground, in their language.', ['agri', 'lang', 'comm'], 'Spend a day with a farmer or at a local market and write what problems they mention and in what words.'],
    ['agriops', 'Agri supply chain and quality', 'Track produce from farm to buyer: grading, storage, transport and quality.', ['agri', 'mgmt', 'eco'], 'Follow one crop from field to shop and write each step, the time it takes and where it is lost or damaged.'],
    ['ops', 'Startup operations and process', 'Set up and fix how daily work gets done as a small team grows.', ['mgmt', 'proj'], 'Pick a routine task in a club or family business, write its steps and fix one step that keeps going wrong.'],
    ['pitch', 'Writing, pitching and presenting', 'Explain an idea or result in a short note, deck or talk.', ['comm', 'mkt', 'proj'], 'Explain one idea in a one-page note and a three-slide deck, then present it in five minutes.'],
    ['trust', 'Data privacy and customer trust', 'Handle customer data carefully and treat people fairly.', ['law', 'cs', 'psy'], 'List what personal data one app you use collects and write which of it you think it really needs.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj', 'cs'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['growth', 'Growth / performance marketing executive', ['growth', 'social', 'xl', 'content'], ['sql', 'pa', 'learn']],
    ['social', 'Social media / community manager', ['social', 'content', 'creator', 'pitch'], ['growth', 'cx', 'xl']],
    ['creator', 'Creator partnerships executive', ['creator', 'social', 'pitch', 'xl'], ['content', 'growth', 'trust']],
    ['edcontent', 'EdTech content / instructional designer', ['id', 'teach', 'content', 'ux'], ['pa', 'learn', 'xl']],
    ['edsales', 'EdTech academic counsellor / inside sales', ['sell', 'cx', 'pitch', 'xl'], ['teach', 'trust', 'learn']],
    ['agrifield', 'AgriTech field operations executive', ['farm', 'agriops', 'xl', 'ops'], ['sell', 'pitch', 'learn']],
    ['agrisc', 'AgriTech supply chain / quality executive', ['agriops', 'ops', 'xl', 'recon'], ['farm', 'sql', 'learn']],
    ['kyc', 'Merchant onboarding / KYC executive (payments)', ['kyc', 'comp', 'cx', 'xl'], ['risk', 'trust', 'learn']],
    ['risk', 'Risk and fraud analyst (FinTech, junior)', ['risk', 'sql', 'xl', 'kyc'], ['comp', 'trust', 'pitch']],
    ['recon', 'Payments operations / reconciliation executive', ['recon', 'xl', 'ops', 'cx'], ['sql', 'comp', 'learn']],
    ['pa', 'Product analyst / associate product manager', ['pa', 'sql', 'ux', 'pitch'], ['growth', 'code', 'trust']],
    ['fo', 'Founder\'s office / business associate', ['ops', 'xl', 'pitch', 'sell'], ['pa', 'sql', 'growth', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['mkt', 'media', 'lang'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied, from any degree. Middle: what you can do. Right: jobs in startups. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied marketing, media and a language. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: social media, content and short video, creator partnerships and growth marketing. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: social media or community manager. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'social' },
    { cap: 'Pick a gap to see what builds it and a small first step. Spreadsheets come from statistics, accounting, management or economics.', known: P, skill: 'xl' },
    { cap: 'Same student, different job: a risk and fraud analyst at a FinTech company. The gaps change, so the plan changes.', known: P, role: 'risk' },
    { cap: 'Your turn. Select the subjects you have studied and pick the startup job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_startups', label: 'Startups: EdTech, AgriTech, FinTech and social media', K: K, S: S, R: R, TOUR: TOUR };
})();
