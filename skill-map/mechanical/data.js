/* Skill map data: Mechanical Engineering. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['mech', 'Engineering mechanics'], ['som', 'Strength of materials'], ['thermo', 'Thermodynamics'], ['fm', 'Fluid mechanics'],
    ['ht', 'Heat and mass transfer'], ['tom', 'Theory of machines'], ['md', 'Machine design'], ['mfg', 'Manufacturing processes'],
    ['mat', 'Material science and metallurgy'], ['cad', 'Engineering drawing and CAD'], ['met', 'Metrology and quality control'],
    ['ie', 'Industrial engineering and operations'], ['ec', 'Basic electrical and electronics'], ['cae', 'Numerical methods and finite elements'],
    ['proj', 'Mini or final-year project'], ['eng', 'Technical English and communication']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['draw', 'Reading engineering drawings', 'Understand views, dimensions, tolerances and symbols on a drawing.', ['cad', 'mech', 'met'], 'Take a drawing of a simple part, list every dimension, tolerance and symbol, and check your list with a teacher or senior.'],
    ['cad', '3D CAD modelling', 'Build parts and assemblies on a computer and make drawings from them.', ['cad', 'md'], 'Model three parts of a small assembly in a free CAD tool and put them together.'],
    ['gdt', 'Tolerances and GD&T', 'Say how much a part may vary and still work.', ['met', 'cad', 'md'], 'Pick one part drawing and explain in your own words what each tolerance allows.'],
    ['design', 'Designing machine parts', 'Choose sizes and shapes so a part is strong enough and not wasteful.', ['md', 'som', 'tom', 'mat'], 'Choose a shaft or a bracket, work out its size by hand for a given load, and write down your assumptions.'],
    ['calc', 'Engineering calculations', 'Set up a problem, use the right formulas and check the units.', ['mech', 'som', 'thermo'], 'Redo one textbook design problem in a spreadsheet and check that every unit works out.'],
    ['fea', 'Stress and strength simulation', 'Use simulation to see where a part is stressed, and know when to trust it.', ['cae', 'som', 'ht'], 'Run a simple stress analysis of a beam in a free tool and compare it with the hand calculation.'],
    ['cfd', 'Flow and heat analysis', 'Work out how fluids move and heat flows, by hand and with tools.', ['fm', 'ht', 'thermo'], 'Work out the heat loss or flow in a simple pipe or plate by hand, then try a free tool and compare.'],
    ['mat', 'Choosing materials', 'Pick a material for a job using strength, weight, cost and how it is made.', ['mat', 'som'], 'Pick a part such as a gear or a spring and write why one material fits it better than two others.'],
    ['mfg', 'Manufacturing processes', 'Know how parts are cut, formed, joined and finished, and in what order.', ['mfg', 'mat'], 'Write the steps to make one part (cutting, drilling, finishing) in order and say why each comes first.'],
    ['qc', 'Inspection and measurement', 'Measure parts correctly and decide if they pass.', ['met', 'mfg'], 'Measure a part with a vernier and a micrometer, record ten readings in a table and note the spread.'],
    ['spc', 'Statistics for quality', 'Use data and control charts to see if a process is stable.', ['met', 'ie'], 'Plot ten measurements on a control chart in a spreadsheet and say whether the process looks stable.'],
    ['rca', 'Root cause analysis', 'Find the real reason something failed, not just the symptom.', ['ie', 'eng', 'proj'], 'Take a failure you know, such as a bike chain slipping or a pump not delivering, and ask "why" five times until you reach a cause you can fix.'],
    ['lean', 'Process improvement', 'Remove waiting, rework and waste from a process.', ['ie'], 'Draw a map of the steps in a simple process and mark the waiting and rework steps.'],
    ['plan', 'Production and maintenance planning', 'Plan jobs, machines and people so work flows.', ['ie', 'mfg'], 'Plan a week of work for three machines and four jobs on a chart, and note where it clashes.'],
    ['maint', 'Maintenance and troubleshooting', 'Find and fix faults in machines and keep them running.', ['tom', 'ec', 'thermo'], 'Write a fault list for a pump that does not deliver: the possible causes and how to check each, in order.'],
    ['hvac', 'Heating, cooling and air systems', 'Size and understand systems that heat, cool and ventilate.', ['thermo', 'ht', 'fm'], 'Work out the cooling load of a small room from its size, the people in it and the equipment.'],
    ['pipe', 'Pumps and piping', 'Understand how pumps, pipes and valves work together.', ['fm', 'thermo'], 'Draw a simple pump and pipe layout and calculate the pressure lost along it.'],
    ['ctrl', 'Sensors and basic automation', 'Use sensors, switches and simple controllers to run a machine.', ['ec', 'tom'], 'Wire up a sensor and a switch with a starter kit, or use a free PLC simulator, to turn something on when a condition is met.'],
    ['xl', 'Spreadsheets and data analysis', 'Clean, summarise and chart production or lab data.', ['ie', 'cae'], 'Take a small set of production or lab data, clean it and chart it in a spreadsheet.'],
    ['safety', 'Safety and standards', 'Follow safe practice and know why the rules exist.', ['ie', 'mfg', 'eng'], 'Read the safety rules for a workshop and write a short checklist before using one machine.'],
    ['cost', 'Costing and estimation', 'Work out what something costs to make or install.', ['ie', 'mfg'], 'Estimate the cost of making one simple part: material, time and a margin, and write down your assumptions.'],
    ['floor', 'Shop-floor awareness', 'Understand how work really happens on the shop floor.', ['mfg', 'ie'], 'Spend a day in a workshop or factory (a visit, internship or shadowing) and note what surprised you.'],
    ['doc', 'Technical reports and documentation', 'Write results and procedures that others can follow.', ['eng', 'proj'], 'Write a one-page report on a lab or project result with a clear table and conclusion.'],
    ['comm', 'Explaining technical things simply', 'Explain technical ideas in plain words.', ['eng', 'proj'], 'Explain one machine or your project to a non-engineer in two minutes and note where they got lost.'],
    ['team', 'Working with teams and vendors', 'Coordinate people, suppliers and deadlines.', ['proj', 'eng'], 'Run a small group project with a task list, who does what and a short weekly check-in.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['design', 'Design engineer', ['cad', 'design', 'draw', 'gdt', 'calc'], ['fea', 'mat', 'doc', 'mfg']],
    ['prodev', 'Product development engineer', ['cad', 'design', 'mat', 'mfg'], ['fea', 'qc', 'gdt', 'doc']],
    ['cae', 'Simulation engineer (junior)', ['fea', 'cfd', 'calc', 'cad', 'mat'], ['doc', 'learn']],
    ['prod', 'Production / manufacturing engineer', ['mfg', 'plan', 'qc', 'lean', 'floor'], ['safety', 'cost', 'rca', 'xl']],
    ['qual', 'Quality engineer', ['qc', 'spc', 'rca', 'draw', 'gdt'], ['doc', 'lean', 'safety']],
    ['proc', 'Industrial / process engineer', ['lean', 'plan', 'xl', 'rca', 'cost'], ['qc', 'safety', 'mfg']],
    ['maint', 'Maintenance engineer', ['maint', 'ctrl', 'pipe', 'safety', 'rca'], ['hvac', 'plan', 'doc']],
    ['hvac', 'HVAC / thermal engineer', ['hvac', 'pipe', 'calc', 'draw'], ['cfd', 'cost', 'doc']],
    ['site', 'Project / site engineer', ['draw', 'safety', 'plan', 'team', 'doc'], ['cost', 'hvac', 'pipe']],
    ['auto', 'Automation / mechatronics engineer', ['ctrl', 'calc', 'maint', 'draw', 'learn'], ['cad', 'doc', 'safety']],
    ['sales', 'Technical sales / application engineer', ['comm', 'cost', 'team', 'draw'], ['pipe', 'hvac', 'ctrl', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['cad', 'md', 'som'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied engineering drawing and CAD, machine design and strength of materials. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: drawing, CAD, design and calculations. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: design engineer. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'design' },
    { cap: 'Pick a gap to see what builds it and a small first step. Inspection and measurement comes from metrology and manufacturing.', known: P, skill: 'qc' },
    { cap: 'Same student, different job: a quality engineer. The gaps change, so the plan changes.', known: P, role: 'qual' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_mech', label: 'Mechanical Engineering', K: K, S: S, R: R, TOUR: TOUR };
})();
