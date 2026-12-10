/* Skill map data: Electrical Engineering. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['circ', 'Circuit theory and network analysis'], ['mach', 'Electrical machines'], ['ps', 'Power systems (generation, transmission, distribution)'],
    ['psa', 'Power system analysis and protection'], ['pe', 'Power electronics and drives'], ['ctl', 'Control systems'],
    ['ana', 'Analog and digital electronics'], ['meas', 'Electrical measurements and instrumentation'], ['em', 'Electromagnetic fields'],
    ['mc', 'Microcontrollers and embedded basics'], ['ren', 'Renewable energy and energy systems'], ['hv', 'High voltage engineering'],
    ['util', 'Utilisation of electrical energy'], ['math', 'Engineering mathematics'], ['proj', 'Mini or final-year project'],
    ['eng', 'Technical English and communication']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['read', 'Reading electrical drawings and schematics', 'Understand single-line diagrams, circuit diagrams and their symbols.', ['circ', 'ps', 'mach'], 'Take a single-line diagram of a small building or plant and name every symbol and what it does.'],
    ['analyse', 'Circuit and load calculations', 'Work out currents, voltages and power for single-phase and three-phase loads.', ['circ', 'math'], 'Solve a three-phase load problem by hand, then check it in a spreadsheet.'],
    ['machs', 'Motors and transformers', 'Choose, read the ratings of and test motors and transformers.', ['mach', 'meas'], 'Read the nameplate of a motor and a transformer and explain each rating in your own words.'],
    ['drives', 'Motor starters and drives', 'Start, stop and control the speed of motors safely.', ['pe', 'mach', 'ctl'], 'Draw the power and control circuit for starting a motor and say what each part protects against.'],
    ['pe', 'Power converters and supplies', 'Convert and regulate power with rectifiers, converters and inverters.', ['pe', 'ana'], 'Work out and simulate a simple converter, such as a buck converter, and compare its input and output.'],
    ['psstudy', 'Power system studies', 'Work out load flow and fault levels for a network.', ['psa', 'ps', 'math'], 'Work out the load flow of a three-bus system by hand or in a spreadsheet, then compare with a free tool.'],
    ['prot', 'Protection and relays', 'Decide which device should trip, and when, when a fault happens.', ['psa', 'hv', 'ps'], 'Pick a feeder, list which faults could happen, which device should trip and in what order.'],
    ['sub', 'Substations and switchgear', 'Understand how breakers, isolators and transformers fit together.', ['ps', 'hv', 'psa'], 'Draw the layout of a small substation and label the breakers, isolators and transformers.'],
    ['dist', 'Electrical installation and cabling', 'Size cables and breakers and lay out a distribution system.', ['ps', 'util', 'circ'], 'Size the cable and breaker for three loads in a small building and write down your assumptions.'],
    ['bldg', 'Building electrical design', 'Plan lighting, power points and supply for a building.', ['util', 'ps'], 'Plan the lighting and power points for one room: how many, where and why.'],
    ['meas', 'Measurement and testing', 'Measure voltage, current and power correctly and read the results.', ['meas', 'circ', 'em'], 'Measure voltage, current and power in a simple circuit with a meter and compare with your calculation.'],
    ['plc', 'PLC and SCADA basics', 'Program logic controllers and read plant screens.', ['ctl', 'mc', 'ana'], 'Use a free PLC simulator to make start and stop buttons run a motor with a safety stop.'],
    ['ctrl', 'Control loops and tuning', 'Keep a temperature, speed or level steady and tune the controller.', ['ctl', 'math'], 'Simulate a temperature or speed control and change one setting at a time to see its effect.'],
    ['sens', 'Sensors and instrumentation', 'Use sensors to measure and feed readings to a controller.', ['meas', 'ana'], 'Connect a temperature or current sensor to a board and plot its readings.'],
    ['sim', 'Power and circuit simulation', 'Test a design on a computer before building it.', ['circ', 'pe', 'math'], 'Simulate a small circuit or converter in a free tool and note how the output changes when you change one part.'],
    ['ren', 'Solar, wind and storage systems', 'Understand how renewable plants and storage are sized and connected.', ['ren', 'pe', 'ps'], 'Estimate the size of a rooftop solar system for a house from its monthly bill.'],
    ['ev', 'Batteries and EV charging', 'Understand battery packs, chargers and their limits.', ['ren', 'pe', 'mach'], 'Read how a battery pack and a charger work and write down the limits of voltage, current and temperature.'],
    ['energy', 'Energy audit and efficiency', 'Find where energy is wasted and how much could be saved.', ['ren', 'util', 'ps'], 'Read one month of an electricity bill and list three ways to cut the use.'],
    ['fault', 'Fault finding and maintenance', 'Find and fix faults in machines and supply systems.', ['mach', 'ps', 'circ', 'meas'], 'Take a fault, such as a motor that will not start, and write the checks in order from the easiest to the hardest.'],
    ['safety', 'Electrical safety and standards', 'Follow safe practice, such as isolation and earthing, and know the rules behind it.', ['hv', 'util', 'eng'], 'With a teacher or senior, read a short guide to electrical safety and list the steps before work on a circuit.'],
    ['est', 'Estimation and costing', 'Work out what an electrical job will cost.', ['util', 'ps'], 'Estimate the cost of wiring a small shop: materials, labour and a margin, and write down your assumptions.'],
    ['coord', 'Site and vendor coordination', 'Coordinate people, suppliers and deadlines on a job.', ['proj', 'eng'], 'Plan a small electrical job with a task list, who does what and a short weekly check-in.'],
    ['doc', 'Technical documentation', 'Write designs, test results and procedures that others can follow.', ['eng', 'proj'], 'Write a one-page description of a project with a diagram and its results.'],
    ['comm', 'Explaining technical things simply', 'Explain technical ideas in plain words.', ['eng', 'proj'], 'Explain one project to a non-engineer in two minutes and note where they got lost.'],
    ['py', 'Scripting and data analysis', 'Clean and chart readings and results with a spreadsheet or a script.', ['math', 'mc'], 'Take a month of electricity readings, clean them and chart them in a spreadsheet or a script.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['pws', 'Power systems engineer (junior)', ['psstudy', 'prot', 'sub', 'read', 'sim'], ['doc', 'py', 'fault']],
    ['subst', 'Substation / protection engineer', ['sub', 'prot', 'read', 'safety'], ['fault', 'meas', 'doc']],
    ['des', 'Electrical design engineer', ['dist', 'bldg', 'read', 'analyse', 'est'], ['safety', 'doc', 'energy', 'sim']],
    ['mnt', 'Plant maintenance engineer', ['fault', 'machs', 'meas', 'safety', 'plc'], ['drives', 'energy', 'doc']],
    ['aut', 'Control and automation engineer', ['plc', 'ctrl', 'sens', 'drives', 'read'], ['py', 'doc', 'safety']],
    ['drv', 'Drives / power electronics engineer', ['pe', 'drives', 'sim', 'analyse', 'meas'], ['ctrl', 'doc', 'py']],
    ['ren', 'Renewable energy engineer', ['ren', 'analyse', 'energy', 'sim', 'read'], ['ev', 'est', 'doc', 'py']],
    ['evr', 'EV / battery systems engineer (junior)', ['ev', 'pe', 'meas', 'sim'], ['ctrl', 'read', 'doc', 'py']],
    ['aud', 'Energy auditor / efficiency engineer', ['energy', 'meas', 'est', 'analyse', 'doc'], ['ren', 'safety']],
    ['site', 'Project / site engineer', ['read', 'safety', 'coord', 'doc', 'est'], ['dist', 'fault', 'energy']],
    ['test', 'Testing and commissioning engineer', ['meas', 'fault', 'read', 'safety', 'doc'], ['plc', 'prot', 'py']],
    ['sales', 'Technical sales / application engineer', ['comm', 'est', 'coord', 'read'], ['machs', 'drives', 'ren', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['mach', 'pe', 'ctl'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied electrical machines, power electronics and control systems. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: motors, drives, converters and control. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: drives and power electronics engineer. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'drv' },
    { cap: 'Pick a gap to see what builds it and a small first step. Measurement and testing comes from instrumentation, circuits and electromagnetic fields.', known: P, skill: 'meas' },
    { cap: 'Same student, different job: a power systems engineer. The gaps change, so the plan changes.', known: P, role: 'pws' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_elec', label: 'Electrical Engineering', K: K, S: S, R: R, TOUR: TOUR };
})();
