/* Skill map data: Automobile Engineering. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['mech', 'Engineering mechanics and strength of materials'], ['thermo', 'Thermodynamics and heat transfer'], ['ice', 'Internal combustion engines'],
    ['trans', 'Automotive transmission and drivelines'], ['chassis', 'Chassis, suspension, steering and brakes'], ['veh', 'Vehicle dynamics'],
    ['elec', 'Automotive electrical and electronics'], ['ev', 'Electric and hybrid vehicles'], ['emis', 'Emissions and fuels'],
    ['mat', 'Materials and manufacturing processes'], ['mfg', 'Production and automotive manufacturing'], ['maint', 'Vehicle maintenance and service'],
    ['cad', 'Engineering drawing and CAD'], ['math', 'Engineering mathematics'], ['proj', 'Mini or final-year project'],
    ['eng', 'Technical English and communication']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['draw', 'Reading engineering drawings', 'Understand views, dimensions, tolerances and symbols on a drawing.', ['cad', 'mat', 'mfg'], 'Take a drawing of a simple bracket, list every dimension and tolerance, and check your list with a teacher or senior.'],
    ['cad', 'CAD modelling', 'Model parts and assemblies on a computer.', ['cad', 'chassis'], 'Model a simple bracket or suspension arm in a free CAD tool and make a drawing from it.'],
    ['loads', 'Calculating loads and stresses', 'Work out the forces and stresses on a part.', ['mech', 'chassis', 'mat'], 'Work out the bending stress in a simple shaft or arm under load and check it against the material limit.'],
    ['fea', 'Structural analysis with FEA', 'Check a part with a finite element tool and read the results with care.', ['mech', 'math', 'cad'], 'Run a simple FEA on a bracket in a free tool and compare it with your hand calculation.'],
    ['eng', 'Engine performance and testing', 'Work out power, torque and efficiency and read engine test results.', ['ice', 'thermo'], 'Work out the brake power and efficiency from a set of engine test readings.'],
    ['trans', 'Gearbox and drivetrain design', 'Choose gear ratios and size shafts and clutches.', ['trans', 'mech'], 'Work out the gear ratios for a four-speed gearbox from a target top speed and hill climb.'],
    ['susp', 'Suspension, steering and brakes', 'Understand and size these systems for a vehicle.', ['chassis', 'mech', 'veh'], 'Read how a brake system turns pedal force into stopping force and work out the stopping distance at one speed.'],
    ['dyn', 'Vehicle dynamics analysis', 'Judge ride, handling and stability.', ['veh', 'chassis', 'math'], 'Work out the load transfer when a car brakes hard and say what it does to grip.'],
    ['sim', 'Vehicle simulation', 'Simulate a vehicle, engine or system before building it.', ['veh', 'ice', 'math', 'ev'], 'Simulate a simple vehicle speed run or battery drain in a free tool and change one input at a time.'],
    ['elec', 'Automotive electrical systems', 'Read wiring diagrams, test circuits and work out loads.', ['elec', 'maint'], 'Read a wiring diagram of a simple circuit, such as headlamps, and say what each relay and fuse protects.'],
    ['sens', 'Sensors and ECUs', 'Understand how sensors and control units run an engine or vehicle.', ['elec', 'ice', 'ev'], 'List the main sensors of one engine and what the control unit does with each reading.'],
    ['can', 'Vehicle networks and diagnostics', 'Read fault codes and data from the vehicle network.', ['elec', 'maint'], 'Read how fault codes (OBD) are stored and what a scan tool shows, and write the steps to read one.'],
    ['ev', 'Batteries, motors and EV systems', 'Understand EV battery packs, motors and chargers and their limits.', ['ev', 'elec'], 'Read how a battery pack and a charger work and write down the limits of voltage, current and temperature.'],
    ['emis', 'Emission norms and testing', 'Understand emission rules and how engines are tested for them.', ['emis', 'ice'], 'Read the emission norm (Bharat Stage) summary and list what it limits and how it is tested.'],
    ['mat', 'Choosing and testing materials', 'Pick materials such as steel, aluminium and plastics for a part and check them.', ['mat', 'mech'], 'Choose a material for a body panel and for a suspension arm and explain each in three lines.'],
    ['proc', 'Manufacturing processes', 'Understand casting, forging, pressing, welding and machining for car parts.', ['mfg', 'mat', 'cad'], 'Pick one car part and write the steps to make it, from raw material to finished part.'],
    ['lean', 'Lean, 5S and shop-floor basics', 'Keep a production line clean, efficient and well organised.', ['mfg', 'eng'], 'Walk through a workshop or video of one, and list five wastes you can see and how to cut each.'],
    ['qual', 'Quality tools and inspection', 'Check parts against drawings and find the cause of defects.', ['mfg', 'mat', 'cad'], 'Take a part drawing and write the inspection checks: what to measure, with what tool and the limit.'],
    ['spc', 'Quality data and SPC', 'Chart measurements and spot when a process drifts.', ['mfg', 'math'], 'Take ten measurements of a part, chart them and say whether the process looks steady.'],
    ['diag', 'Fault finding and service procedures', 'Find the cause of a fault and fix it by the manual.', ['maint', 'ice', 'elec', 'chassis'], 'Take a fault, such as an engine that is hard to start, and write the checks in order from easiest to hardest.'],
    ['safety', 'Workshop and vehicle safety', 'Work safely with vehicles, lifts, fuels and high-voltage systems.', ['maint', 'ev', 'eng'], 'With a teacher or senior, list the safety steps before working on a vehicle, including a high-voltage one.'],
    ['cust', 'Customer handling and service advice', 'Explain a fault and a repair to a customer in plain words.', ['maint', 'eng'], 'Explain a common fault, such as worn brake pads, to a non-technical person and note where they get lost.'],
    ['doc', 'Technical reports and documentation', 'Write designs, test results and procedures that others can follow.', ['eng', 'proj'], 'Write a one-page report on a test or a design with a table, a chart and a conclusion.'],
    ['team', 'Teamwork on a build', 'Coordinate tasks and testing within a build team.', ['proj', 'eng'], 'Plan a small group build with a task list, who does what and a short weekly check-in.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['des', 'Design engineer (components and chassis)', ['cad', 'draw', 'loads', 'mat', 'susp'], ['fea', 'dyn', 'doc', 'team']],
    ['pt', 'Powertrain / engine engineer (junior)', ['eng', 'trans', 'emis', 'loads', 'sim'], ['sens', 'doc', 'learn']],
    ['ev', 'EV / battery systems engineer (junior)', ['ev', 'sens', 'elec', 'safety', 'sim'], ['can', 'doc', 'learn']],
    ['elec', 'Automotive electronics / ECU engineer (junior)', ['elec', 'sens', 'can', 'ev'], ['sim', 'doc', 'learn']],
    ['sim', 'Simulation / CAE engineer (junior)', ['fea', 'sim', 'loads', 'dyn'], ['cad', 'doc', 'learn']],
    ['prod', 'Production / manufacturing engineer', ['proc', 'lean', 'qual', 'draw', 'team'], ['spc', 'safety', 'doc']],
    ['qa', 'Quality engineer', ['qual', 'spc', 'draw', 'proc', 'doc'], ['lean', 'team']],
    ['svc', 'Service / workshop engineer', ['diag', 'elec', 'susp', 'safety', 'cust'], ['can', 'ev', 'doc']],
    ['diag', 'Diagnostics / warranty analyst', ['diag', 'can', 'elec', 'doc'], ['sens', 'cust', 'learn']],
    ['test', 'Vehicle testing / validation engineer', ['eng', 'dyn', 'emis', 'doc', 'sens'], ['sim', 'safety', 'team']],
    ['sup', 'Supplier quality / supply chain engineer', ['qual', 'draw', 'spc', 'doc'], ['proc', 'lean', 'team']],
    ['sales', 'Technical sales / product specialist', ['cust', 'doc', 'diag', 'ev'], ['emis', 'sens', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['ice', 'thermo', 'emis'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied internal combustion engines, thermodynamics and emissions. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: engine testing, emission norms and vehicle simulation. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: powertrain and engine engineer. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'pt' },
    { cap: 'Pick a gap to see what builds it and a small first step. Sensors and ECUs come from automotive electronics, engines and EV systems.', known: P, skill: 'sens' },
    { cap: 'Same student, different job: a service engineer. The gaps change, so the plan changes.', known: P, role: 'svc' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_auto', label: 'Automobile Engineering', K: K, S: S, R: R, TOUR: TOUR };
})();
