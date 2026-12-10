/* Skill map data: Aerospace Engineering. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['mech', 'Engineering mechanics and strength of materials'], ['aero', 'Aerodynamics'], ['flight', 'Flight mechanics and performance'],
    ['stab', 'Aircraft stability and control'], ['prop', 'Aircraft propulsion and gas turbines'], ['struct', 'Aircraft structures'],
    ['mat', 'Aerospace materials and manufacturing'], ['avion', 'Avionics, instruments and navigation'], ['ctl', 'Control systems'],
    ['space', 'Space dynamics and rocket propulsion'], ['cfd', 'Computational methods and CFD'], ['maint', 'Aircraft systems, maintenance and airworthiness'],
    ['cad', 'Engineering drawing and CAD'], ['math', 'Engineering mathematics'], ['proj', 'Mini or final-year project'],
    ['eng', 'Technical English and communication']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['draw', 'Reading engineering drawings', 'Understand views, dimensions, tolerances and symbols on a drawing.', ['cad', 'mat', 'struct'], 'Take a drawing of a simple bracket, list every dimension and tolerance, and check your list with a teacher or senior.'],
    ['cad', 'CAD modelling', 'Model parts and assemblies on a computer.', ['cad', 'struct'], 'Model a simple wing rib or bracket in a free CAD tool and make a drawing from it.'],
    ['loads', 'Calculating loads and stresses', 'Work out the forces and stresses on a part or a structure.', ['mech', 'struct'], 'Work out the bending stress in a simple beam under load and check it against the material limit.'],
    ['fea', 'Structural analysis with FEA', 'Check a part with a finite element tool and read the results with care.', ['struct', 'mech', 'cfd'], 'Run a simple FEA on a bracket in a free tool and compare it with your hand calculation.'],
    ['aero', 'Aerodynamic calculations', 'Work out lift, drag and moments on wings and bodies.', ['aero', 'flight', 'math'], 'Work out the lift and drag of a small wing at one speed and see how they change with angle of attack.'],
    ['cfd', 'Flow simulation (CFD)', 'Simulate air flow over a shape and judge whether the result can be trusted.', ['cfd', 'aero', 'math'], 'Simulate flow over a simple aerofoil in a free tool and compare lift with a published value.'],
    ['perf', 'Aircraft performance estimation', 'Estimate range, climb and take-off of an aircraft.', ['flight', 'aero', 'prop'], 'Work out the range of a small aircraft from its fuel, speed and drag.'],
    ['stab', 'Stability and control analysis', 'Judge whether an aircraft is stable and how it responds to controls.', ['stab', 'flight', 'ctl'], 'Read how static stability depends on the centre of gravity and say what happens if it moves back.'],
    ['sim', 'Flight and control simulation', 'Simulate flight dynamics and test a controller before flying it.', ['ctl', 'flight', 'stab', 'math'], 'Simulate a simple aircraft pitch response in a free tool and change one gain at a time.'],
    ['prop', 'Engine and propulsion calculations', 'Work out thrust and efficiency of engines and rockets.', ['prop', 'space'], 'Work out the thrust of a simple jet engine from its flow and speed, and say what limits it.'],
    ['mat', 'Choosing and testing materials', 'Pick materials such as aluminium and composites for a part and check them.', ['mat', 'struct', 'mech'], 'Choose a material for a wing skin and a bracket and explain each in three lines.'],
    ['mfg', 'Manufacturing and assembly processes', 'Understand machining, composites layup, joining and inspection.', ['mat', 'cad'], 'Read how a composite part is made and list the steps and the checks at each step.'],
    ['ndt', 'Inspection and non-destructive testing', 'Find defects in a part without damaging it.', ['mat', 'maint', 'struct'], 'Read about two non-destructive tests, such as ultrasonic and dye penetrant, and say when each is used.'],
    ['avion', 'Avionics and instruments', 'Understand flight instruments, sensors and navigation systems.', ['avion', 'ctl'], 'Draw how the main flight instruments get their readings and what happens if one fails.'],
    ['embed', 'Programming and data acquisition', 'Read sensor data and process it with a script or a board.', ['avion', 'math', 'ctl'], 'Read a sensor on a small board and plot its readings in a spreadsheet or script.'],
    ['sys', 'Aircraft systems', 'Understand hydraulic, fuel, electrical and landing gear systems.', ['maint', 'avion', 'prop'], 'Draw the layout of one aircraft system, such as hydraulics, and say what happens if a part fails.'],
    ['maint', 'Aircraft maintenance procedures', 'Follow maintenance manuals, record work and use checklists.', ['maint', 'mat'], 'Read a sample maintenance checklist and note how each step is recorded and signed off.'],
    ['air', 'Airworthiness rules and standards', 'Know the rules that decide whether an aircraft or part may fly.', ['maint', 'eng'], 'Read a short guide to airworthiness and list what it requires of a part before it is fitted.'],
    ['qual', 'Quality and documentation', 'Keep traceable records so each part and step can be checked.', ['maint', 'eng', 'mat'], 'Write a one-page batch record for a part you made or studied: steps, checks and who signed.'],
    ['orbit', 'Orbit and mission basics', 'Understand how satellites and rockets move and what they need.', ['space', 'math'], 'Work out the orbital speed and time at one height above Earth, and say why it changes with height.'],
    ['sysint', 'Systems engineering basics', 'Break a design into requirements, parts and tests.', ['proj', 'eng', 'ctl'], 'Write five requirements for a small drone and say how you would check each one.'],
    ['doc', 'Technical reports and documentation', 'Write designs, tests and procedures that others can follow.', ['eng', 'proj'], 'Write a one-page report on a design or lab test with a table, a chart and a conclusion.'],
    ['comm', 'Explaining technical things simply', 'Explain technical ideas in plain words.', ['eng', 'proj'], 'Explain one project to a non-engineer in two minutes and note where they got lost.'],
    ['team', 'Teamwork on a build', 'Coordinate tasks and testing within a build team.', ['proj', 'eng'], 'Plan a small group build with a task list, who does what and a short weekly check-in.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['des', 'Aircraft design engineer (junior)', ['cad', 'draw', 'loads', 'mat', 'aero'], ['fea', 'perf', 'doc', 'team']],
    ['str', 'Stress / structures analyst (junior)', ['loads', 'fea', 'mat', 'draw', 'doc'], ['cad', 'ndt', 'learn']],
    ['aero', 'Aerodynamics / CFD analyst (junior)', ['aero', 'cfd', 'perf', 'doc'], ['fea', 'sim', 'learn']],
    ['fc', 'Flight control / simulation engineer', ['stab', 'sim', 'embed', 'avion'], ['perf', 'doc', 'learn']],
    ['prop', 'Propulsion / engine engineer (junior)', ['prop', 'perf', 'loads', 'mat'], ['cfd', 'doc']],
    ['mfg', 'Manufacturing / production engineer', ['mfg', 'draw', 'mat', 'qual'], ['ndt', 'cad', 'team']],
    ['qa', 'Quality / inspection engineer', ['qual', 'ndt', 'draw', 'air', 'mat'], ['mfg', 'doc']],
    ['maint', 'Aircraft maintenance engineer', ['maint', 'sys', 'air', 'qual', 'ndt'], ['avion', 'draw', 'doc']],
    ['avi', 'Avionics / systems engineer (junior)', ['avion', 'sys', 'embed', 'sysint'], ['stab', 'doc', 'learn']],
    ['uav', 'UAV / drone engineer', ['embed', 'avion', 'stab', 'sysint', 'team'], ['aero', 'cad', 'sim', 'learn']],
    ['sat', 'Space systems engineer (junior)', ['orbit', 'sysint', 'prop', 'doc'], ['sim', 'embed', 'comm']],
    ['sales', 'Technical sales / customer support engineer', ['comm', 'sys', 'air', 'doc'], ['maint', 'avion', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['aero', 'flight', 'cfd'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied aerodynamics, flight mechanics and computational methods. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: aerodynamic calculations, flow simulation, performance estimation and stability. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: aerodynamics and CFD analyst. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'aero' },
    { cap: 'Pick a gap to see what builds it and a small first step. Technical reports come from technical English and your project.', known: P, skill: 'doc' },
    { cap: 'Same student, different job: an aircraft maintenance engineer. The gaps change, so the plan changes.', known: P, role: 'maint' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_aero', label: 'Aerospace Engineering', K: K, S: S, R: R, TOUR: TOUR };
})();
