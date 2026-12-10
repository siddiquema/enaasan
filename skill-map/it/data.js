/* Skill map data: Computer Science / IT. Links are editorial judgements; review before changing. */
(function () {
  var K = [
    ['prog', 'Programming basics'], ['oop', 'Object-oriented programming'], ['dsa', 'Data structures and algorithms'],
    ['dbms', 'Databases (DBMS)'], ['os', 'Operating systems'], ['cn', 'Computer networks'], ['se', 'Software engineering'],
    ['web', 'Web technologies'], ['math', 'Discrete maths and statistics'], ['ml', 'Machine learning basics'],
    ['cc', 'Cloud and distributed computing'], ['sec', 'Cyber security basics'], ['eng', 'Technical English and communication'],
    ['proj', 'Mini or final-year project']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['code', 'Writing working code', 'Turn a problem into a program that runs and gives the right answer.', ['prog', 'oop', 'dsa'], 'Write three small programs this week (a calculator, a to-do list, a file counter) and keep them in one folder.'],
    ['debug', 'Debugging', 'Find out why a program misbehaves and fix it, step by step.', ['prog', 'os', 'se'], 'Take a program that fails, use print statements or a debugger to find the fault, and write down what you found.'],
    ['ver', 'Version control (Git)', 'Save versions of your work and share it with others.', ['se', 'proj'], 'Put one of your projects on a free Git hosting account and make five small, clearly named commits.'],
    ['sql', 'Writing SQL queries', 'Ask a database questions with SELECT, JOIN and GROUP BY.', ['dbms'], 'Install a free database, load a sample table and write ten queries that answer real questions.'],
    ['algo', 'Problem solving with algorithms', 'Choose a good method for a problem and explain why it works.', ['dsa', 'math'], 'Solve one easy problem a day for two weeks and write the idea in one line each time.'],
    ['test', 'Designing test cases', 'Think of the cases that could break a feature and check them.', ['se', 'prog'], 'Pick any app and write ten test cases for its login screen, including the odd ones.'],
    ['api', 'Working with APIs', 'Make programs talk to other services.', ['web', 'cn', 'oop'], 'Call a free public API from a small script and show part of the answer.'],
    ['web', 'Building web pages', 'Make pages that work on a phone and a laptop.', ['web'], 'Build a one-page personal site with HTML and CSS and open it on your phone.'],
    ['lin', 'Linux command line', 'Move around and manage a computer from the terminal.', ['os'], 'Use a Linux terminal for a week: list files, search text, change permissions.'],
    ['net', 'Troubleshooting networks', 'Work out why a connection fails: addresses, names, ports.', ['cn'], 'Use ping and traceroute on a few sites and explain what each result tells you.'],
    ['ticket', 'Handling support tickets', 'Listen to a problem, record it clearly and follow it up.', ['eng', 'cn', 'os'], 'Write up three imaginary support tickets: the problem, the steps tried and the next action.'],
    ['doc', 'Writing clear documentation', 'Write steps and explanations that someone else can follow.', ['eng', 'se'], 'Write a one-page how-to for a task you know and ask a friend to follow it.'],
    ['excel', 'Spreadsheets and data cleaning', 'Clean messy data and summarise it.', ['math', 'dbms'], 'Take a messy free dataset, remove duplicates and blanks, and make a pivot table.'],
    ['viz', 'Charts and data stories', 'Turn numbers into a chart that answers a question.', ['math', 'dbms'], 'Pick one question, chart the data in a spreadsheet and write what the chart shows in two lines.'],
    ['stat', 'Reading statistics', 'Understand averages, spread and what a result can and cannot tell you.', ['math'], 'Take a small dataset, work out the mean, median and spread by hand, then check in a spreadsheet.'],
    ['ml', 'Training a simple model', 'Train a model and check how well it works on new data.', ['ml', 'math', 'prog'], 'Follow a free tutorial to train a small classifier and report its accuracy on data it has not seen.'],
    ['cloud', 'Running apps in the cloud', 'Run an application on rented computers instead of your own.', ['cc', 'os', 'cn'], 'Deploy a small web app on a free hosting tier and write down the steps.'],
    ['sec', 'Spotting security risks', 'Notice weak passwords, unsafe inputs and risky settings.', ['sec', 'cn'], 'Read a short list of common web risks and find one on a practice site made for learning.'],
    ['agile', 'Working in agile teams', 'Work in small steps with a team and regular check-ins.', ['se', 'proj'], 'Run a one-week mini project with two friends: a task board, a short daily check-in and a review at the end.'],
    ['comm', 'Explaining technical things simply', 'Explain technical ideas in plain words.', ['eng', 'proj'], 'Explain one project to a non-technical friend in two minutes and note where they got lost.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or language on your own.', ['proj'], 'Pick a tool you have never used and build something small with it over a weekend.'],
    ['auto', 'Automating tasks with scripts', 'Write small scripts that do repetitive work for you.', ['prog', 'os'], 'Write a script that renames or sorts the files in a folder.'],
    ['mobile', 'Building mobile apps', 'Make an app that runs on a phone and handles taps, screens and saved data.', ['oop', 'prog', 'web'], 'Follow a free tutorial to build a simple to-do app for a phone and run it on your own device.'],
    ['dbdesign', 'Database design and tuning', 'Plan tables and links so data stays correct, and speed up slow queries.', ['dbms', 'os'], 'Design tables for a small library system, add keys and indexes, and compare a query before and after an index.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['swdev', 'Junior software developer', ['code', 'debug', 'algo', 'ver'], ['sql', 'api', 'test', 'agile', 'doc', 'learn']],
    ['test', 'Software tester (QA)', ['test', 'debug', 'doc'], ['code', 'sql', 'agile', 'api', 'auto', 'comm']],
    ['support', 'Technical support / service desk', ['ticket', 'net', 'lin', 'comm'], ['debug', 'doc', 'sql', 'learn']],
    ['data', 'Data analyst', ['sql', 'excel', 'viz', 'stat', 'comm'], ['ml', 'auto', 'code']],
    ['full', 'Full-stack developer', ['web', 'code', 'api', 'sql', 'ver', 'debug'], ['test', 'cloud', 'agile', 'doc', 'learn']],
    ['web', 'Front-end web developer', ['web', 'code', 'api', 'ver', 'debug'], ['test', 'agile']],
    ['back', 'Back-end developer', ['code', 'api', 'sql', 'ver', 'debug'], ['dbdesign', 'cloud', 'test', 'sec', 'algo', 'doc', 'learn']],
    ['mobile', 'Mobile app developer', ['mobile', 'code', 'api', 'ver', 'debug'], ['test', 'agile', 'web']],
    ['dba', 'Database administrator (junior)', ['sql', 'dbdesign', 'lin'], ['auto', 'sec', 'doc', 'cloud', 'debug']],
    ['cloud', 'Cloud / DevOps associate', ['lin', 'cloud', 'net', 'auto', 'ver'], ['sec', 'debug']],
    ['sec', 'Junior security analyst', ['sec', 'net', 'lin', 'learn'], ['debug', 'doc', 'auto']],
    ['ml', 'ML / AI associate', ['ml', 'code', 'stat'], ['sql', 'viz', 'ver']],
    ['ba', 'Business / systems analyst', ['comm', 'doc', 'excel'], ['sql', 'agile', 'viz', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });
  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['prog', 'dsa', 'dbms'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied programming, data structures and databases. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: coding, algorithms and SQL. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: junior software developer. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'swdev' },
    { cap: 'Pick a gap to see what builds it and a small first step. Version control comes from software engineering and project work.', known: P, skill: 'ver' },
    { cap: 'Same student, different job: a data analyst. The gaps change, so the plan changes.', known: P, role: 'data' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap', label: 'Computer Science / IT', K: K, S: S, R: R, TOUR: TOUR };
})();
