/* Skill map data: Chemical Engineering. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['stoich', 'Process calculations (stoichiometry, material and energy balances)'], ['thermo', 'Chemical engineering thermodynamics'], ['fluid', 'Fluid mechanics'],
    ['heat', 'Heat transfer'], ['mass', 'Mass transfer and separation processes'], ['kin', 'Chemical reaction engineering'],
    ['ctl', 'Process dynamics and control'], ['design', 'Process equipment design'], ['econ', 'Process economics and plant design'],
    ['safe', 'Process safety and hazard analysis'], ['env', 'Environmental engineering and waste treatment'], ['tech', 'Chemical technology (industries and processes)'],
    ['chem', 'Chemistry (organic, inorganic, physical) and lab work'], ['math', 'Engineering mathematics and numerical methods'], ['proj', 'Mini or final-year project'],
    ['eng', 'Technical English and communication']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['balance', 'Material and energy balances', 'Work out what goes into and comes out of a process, and the heat involved.', ['stoich', 'thermo', 'math'], 'Do a material balance for a simple process, such as a distillation or a mixer, and check that what goes in equals what comes out.'],
    ['pfd', 'Reading flow diagrams (PFD and P&ID)', 'Read process flow and piping and instrument diagrams and their symbols.', ['tech', 'design', 'ctl'], 'Take a PFD of a simple plant and name every unit, stream and instrument symbol, then check your list with a teacher or senior.'],
    ['fluid', 'Pumps, pipes and flow calculations', 'Size pipes and choose pumps for a required flow.', ['fluid', 'design'], 'Size a pipe and pick a pump for moving water from one tank to another, and write down your assumptions.'],
    ['heatx', 'Heat exchanger design', 'Size heat exchangers, boilers and condensers.', ['heat', 'design', 'thermo'], 'Work out the area of a simple shell and tube heat exchanger for cooling a hot stream.'],
    ['sep', 'Separation processes', 'Choose and size distillation, absorption, extraction and similar units.', ['mass', 'design', 'thermo'], 'Work out the number of stages for a simple distillation with a graph method, then compare with a free tool.'],
    ['react', 'Reactor design', 'Size reactors for a given reaction and output.', ['kin', 'design', 'math'], 'Work out the volume of a stirred tank reactor for a simple first-order reaction.'],
    ['sim', 'Process simulation', 'Model a process on a computer before building it.', ['stoich', 'thermo', 'math', 'mass'], 'Model a simple flowsheet in a free process simulator and see how the output changes when you change one input.'],
    ['control', 'Control loops and instrumentation', 'Keep a flow, level, temperature or pressure steady with a controller and its sensors.', ['ctl', 'fluid', 'heat'], 'Simulate a tank level or temperature control and change one setting at a time to see its effect.'],
    ['scale', 'Scale-up from lab to plant', 'Understand what changes when a lab process becomes a plant.', ['kin', 'design', 'chem'], 'Take a lab-scale reaction and list what would change at ten times the size: heat, mixing, time and safety.'],
    ['lab', 'Lab work and analysis', 'Run tests and measure properties carefully, and read the results.', ['chem', 'proj'], 'Repeat a standard lab test, such as a titration, three times and note how close your results are.'],
    ['qc', 'Quality control and testing', 'Check that a product meets its specification.', ['chem', 'tech'], 'Read a product specification, list what is tested and how, and say what happens if a result fails.'],
    ['safety', 'Process safety and hazards', 'Spot hazards and apply HAZOP and similar methods.', ['safe', 'tech', 'chem'], 'With a teacher or senior, apply a simple what-if check to one process: list what could go wrong and how it would be stopped.'],
    ['sds', 'Material safety data sheets and handling', 'Read safety data sheets and handle chemicals safely.', ['safe', 'chem'], 'Read the safety data sheet for one common chemical and write its hazards and first-aid steps in your own words.'],
    ['env', 'Effluent and waste treatment', 'Treat water and wastes to meet the rules before they leave a plant.', ['env', 'mass'], 'Draw the flow of a small effluent treatment plant and say what each unit removes.'],
    ['energy', 'Energy saving and utilities', 'Find where steam, power and water are wasted in a plant.', ['thermo', 'heat', 'econ'], 'Read one month of a utility bill, such as steam or power, and list three ways to cut the use.'],
    ['cost', 'Cost estimation and plant economics', 'Work out what a plant or process costs to build and run.', ['econ', 'design'], 'Estimate the cost of a small process unit: equipment, running cost and a rough payback, and write your assumptions.'],
    ['mat', 'Materials and corrosion', 'Choose materials that last in a given chemical and temperature.', ['design', 'chem', 'tech'], 'Choose a material for a pipe carrying a dilute acid and explain why in three lines.'],
    ['ops', 'Plant operation and troubleshooting', 'Run a plant and find the cause when it goes off target.', ['ctl', 'tech', 'heat', 'fluid'], 'Take a problem, such as falling product quality, and list the checks in order from easiest to hardest.'],
    ['shift', 'Shift handover and log keeping', 'Record and hand over the state of a plant clearly.', ['eng', 'tech'], 'Write a one-page handover note for a process you studied: state, problems, and what the next person must do.'],
    ['rd', 'Experiment design and R&D', 'Plan tests that give a clear answer and record the results well.', ['chem', 'kin', 'math'], 'Plan three tests to find the best temperature for a reaction and say what you would change each time.'],
    ['xl', 'Spreadsheets and data analysis', 'Clean, chart and fit data from experiments or a plant.', ['math', 'stoich'], 'Take a set of experiment or plant readings, clean them and chart them in a spreadsheet or a script.'],
    ['proj', 'Project and vendor coordination', 'Coordinate people, suppliers and deadlines on a job.', ['proj', 'eng', 'econ'], 'Plan a small group project with a task list, who does what and a short weekly check-in.'],
    ['doc', 'Technical reports and documentation', 'Write results and procedures that others can follow.', ['eng', 'proj'], 'Write a one-page report on a lab experiment with a table, a chart and a conclusion.'],
    ['comm', 'Explaining technical things simply', 'Explain technical ideas in plain words.', ['eng', 'proj'], 'Explain one process or your project to a non-engineer in two minutes and note where they got lost.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['proc', 'Process engineer', ['balance', 'pfd', 'sim', 'heatx', 'sep'], ['react', 'energy', 'xl', 'doc']],
    ['prod', 'Production / operations engineer', ['ops', 'pfd', 'control', 'safety', 'shift'], ['energy', 'qc', 'xl']],
    ['qual', 'Quality control / lab chemist', ['qc', 'lab', 'sds', 'doc'], ['xl', 'rd', 'safety']],
    ['rd', 'R&D / development engineer (junior)', ['rd', 'lab', 'scale', 'react', 'xl'], ['sim', 'doc', 'comm']],
    ['des', 'Equipment design engineer', ['heatx', 'fluid', 'sep', 'mat', 'pfd'], ['react', 'cost', 'sim']],
    ['hse', 'Process safety / HSE engineer', ['safety', 'sds', 'pfd', 'doc'], ['env', 'ops', 'comm']],
    ['envr', 'Environmental / effluent treatment engineer', ['env', 'balance', 'sds', 'doc'], ['safety', 'xl', 'ops']],
    ['aut', 'Instrumentation and control engineer', ['control', 'pfd', 'fluid', 'ops'], ['sim', 'xl', 'doc']],
    ['en', 'Energy / utilities engineer', ['energy', 'balance', 'heatx', 'xl', 'cost'], ['control', 'ops', 'doc']],
    ['proj', 'Project / commissioning engineer', ['pfd', 'proj', 'doc', 'cost', 'safety'], ['fluid', 'mat', 'ops']],
    ['cost', 'Estimation / cost engineer', ['cost', 'balance', 'xl', 'pfd'], ['proj', 'doc', 'energy']],
    ['sales', 'Technical sales / application engineer', ['comm', 'sds', 'cost', 'pfd'], ['proj', 'mat', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['stoich', 'heat', 'mass'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied process calculations, heat transfer and mass transfer. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: material and energy balances, heat exchangers and separations. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: process engineer. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'proc' },
    { cap: 'Pick a gap to see what builds it and a small first step. Process simulation comes from process calculations, thermodynamics, mathematics and mass transfer.', known: P, skill: 'sim' },
    { cap: 'Same student, different job: a production engineer. The gaps change, so the plan changes.', known: P, role: 'prod' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_chem', label: 'Chemical Engineering', K: K, S: S, R: R, TOUR: TOUR };
})();
