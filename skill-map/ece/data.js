/* Skill map data: Electronics and Communication Engineering. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['circ', 'Network theory and circuit analysis'], ['ana', 'Electronic devices and analog circuits'], ['dig', 'Digital electronics'],
    ['sig', 'Signals and systems'], ['dsp', 'Digital signal processing'], ['comm', 'Analog and digital communication'],
    ['em', 'Electromagnetic theory and antennas'], ['mc', 'Microprocessors and microcontrollers'], ['emb', 'Embedded systems'],
    ['vlsi', 'VLSI design'], ['cn', 'Computer networks'], ['ctl', 'Control systems'], ['prog', 'Programming (C and basics)'],
    ['math', 'Engineering mathematics and probability'], ['proj', 'Mini or final-year project'], ['eng', 'Technical English and communication']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['read', 'Reading circuit diagrams and datasheets', 'Understand a schematic and the limits listed in a datasheet.', ['circ', 'ana', 'dig'], 'Take the datasheet of a common chip, list its supply voltage, pins and limits, and explain one typical circuit from it.'],
    ['analyse', 'Analysing circuits', 'Work out voltages and currents in a circuit by hand.', ['circ', 'ana', 'math'], 'Solve a small circuit by hand, then check your answers in a free simulator.'],
    ['sim', 'Circuit simulation', 'Use a simulator to test a design before building it.', ['ana', 'circ', 'dig'], 'Simulate an amplifier or a filter in a free circuit simulator and note how the output changes when you change one part.'],
    ['pcb', 'PCB design', 'Turn a schematic into a board that can be made.', ['ana', 'dig'], 'Design a small one-board circuit, such as an LED flasher, in a free PCB tool and read the design-rule report.'],
    ['bench', 'Bench testing and measurement', 'Measure real circuits with a multimeter or an oscilloscope.', ['circ', 'ana', 'sig'], 'Use a multimeter and, if you can, an oscilloscope to measure a simple circuit and compare it with your calculation.'],
    ['dig', 'Digital logic design', 'Design counters, state machines and other logic.', ['dig'], 'Design a counter or a traffic light from gates and flip-flops, on paper and then in a simulator.'],
    ['hdl', 'Hardware description (Verilog or VHDL)', 'Describe hardware in code and simulate it.', ['dig', 'vlsi'], 'Write a small design, such as a counter, in Verilog or VHDL and run its simulation.'],
    ['verif', 'Verifying chip designs', 'Write tests that prove a design behaves as intended.', ['vlsi', 'dig'], 'Write a test for your counter that tries several inputs and prints pass or fail.'],
    ['cprog', 'Embedded C programming', 'Write small, reliable programs for devices with little memory.', ['prog', 'mc', 'emb'], 'Write a C program that reads a button and blinks an LED on a starter board.'],
    ['mcu', 'Microcontrollers and sensors', 'Connect sensors and outputs to a microcontroller board.', ['mc', 'emb', 'dig'], 'Connect a sensor to a microcontroller board and show its readings on a screen or serial monitor.'],
    ['prot', 'Communication protocols (UART, I2C, SPI)', 'Make chips and boards talk to each other.', ['emb', 'mc', 'cn'], 'Make two boards or modules talk over UART, I2C or SPI and print what they exchange.'],
    ['debug', 'Debugging hardware and firmware', 'Find faults in a circuit or a program step by step.', ['mc', 'emb', 'circ'], 'Take a circuit or a program that fails, check it step by step and write down how you found the fault.'],
    ['py', 'Scripting in Python or MATLAB', 'Use scripts to analyse data and signals.', ['prog', 'math', 'sig'], 'Plot a signal and its frequency content using a script in Python or MATLAB.'],
    ['dsp', 'Signal processing', 'Filter, transform and clean up signals.', ['sig', 'dsp', 'math'], 'Filter a noisy signal in a script and compare the signal before and after.'],
    ['modem', 'Modulation and communication systems', 'Understand how information is sent over a channel and what noise does to it.', ['comm', 'sig', 'math'], 'Simulate sending bits with a simple modulation and see how noise changes the number of errors.'],
    ['rf', 'RF and antenna basics', 'Understand gain, bandwidth and range for radio systems.', ['em', 'comm'], 'Read the specification of an antenna or an RF module and explain gain, bandwidth and range in your own words.'],
    ['net', 'Networking fundamentals', 'Understand addresses, routing and how data finds its way.', ['cn'], 'Set up a small home or lab network and find the address, gateway and name server of each device.'],
    ['wireless', 'Wireless and mobile networks', 'Understand how phones and wireless devices connect.', ['comm', 'cn', 'em'], 'Compare two wireless technologies, such as Wi-Fi and Bluetooth, for range, speed and power use.'],
    ['ctrl', 'Control and automation basics', 'Make a system hold a temperature, speed or level.', ['ctl', 'sig', 'math'], 'Build or simulate a simple on/off or proportional control, such as a fan that turns on above a set temperature.'],
    ['pwr', 'Power supplies and power electronics', 'Design circuits that convert and regulate power.', ['circ', 'ana'], 'Work out and build a simple regulated power supply and measure its output with and without a load.'],
    ['test', 'Testing and validation', 'Plan tests that find problems before customers do.', ['dig', 'emb', 'proj'], 'Write ten test cases for a simple device, such as an alarm, including the odd conditions.'],
    ['code', 'Writing working code', 'Turn a problem into a program that runs and gives the right answer.', ['prog', 'math'], 'Write three small programs this week and keep them in one folder.'],
    ['ver', 'Version control (Git)', 'Save versions of your work and share it with others.', ['prog', 'proj'], 'Put one of your projects on a free Git hosting account and make five small, clearly named commits.'],
    ['doc', 'Technical documentation', 'Write designs and procedures that others can follow.', ['eng', 'proj'], 'Write a one-page description of a project with a block diagram and its results.'],
    ['comm', 'Explaining technical things simply', 'Explain technical ideas in plain words.', ['eng', 'proj'], 'Explain one project to a non-engineer in two minutes and note where they got lost.'],
    ['std', 'Standards and safety', 'Know the safety and interference rules a product must meet.', ['em', 'eng'], 'Read a short introduction to electrical safety and EMI/EMC rules and list three that apply to a product you know.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or board on your own.', ['proj'], 'Pick a tool or board you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['emb', 'Embedded systems engineer', ['cprog', 'mcu', 'prot', 'debug', 'read'], ['test', 'ver', 'bench', 'doc', 'learn']],
    ['iot', 'IoT engineer', ['mcu', 'cprog', 'prot', 'net', 'debug'], ['py', 'ver', 'pwr', 'learn']],
    ['hw', 'Hardware / board design engineer', ['read', 'analyse', 'sim', 'pcb', 'bench'], ['pwr', 'debug', 'doc', 'std']],
    ['vlsi', 'VLSI / chip design engineer (junior)', ['dig', 'hdl', 'verif', 'py'], ['ver', 'test', 'doc', 'learn']],
    ['val', 'Test and validation engineer', ['bench', 'test', 'debug', 'read', 'doc'], ['py', 'std', 'pwr']],
    ['tele', 'Telecom / network engineer', ['net', 'wireless', 'modem', 'doc'], ['rf', 'debug', 'py', 'learn']],
    ['rf', 'RF / antenna engineer (junior)', ['rf', 'modem', 'bench', 'analyse', 'std'], ['sim', 'doc', 'py']],
    ['dsp', 'Signal processing engineer', ['dsp', 'py', 'modem', 'analyse'], ['cprog', 'ver', 'doc']],
    ['auto', 'Automation / instrumentation engineer', ['ctrl', 'bench', 'read', 'debug', 'std'], ['pwr', 'doc', 'py']],
    ['pwr', 'Power electronics engineer (junior)', ['pwr', 'analyse', 'sim', 'bench'], ['pcb', 'debug', 'doc', 'std']],
    ['sw', 'Software developer (IT services)', ['code', 'ver', 'debug', 'learn', 'comm'], ['py', 'net', 'test']],
    ['field', 'Field service / customer support engineer', ['bench', 'read', 'debug', 'comm', 'doc'], ['net', 'std', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['dig', 'mc', 'emb'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied digital electronics, microcontrollers and embedded systems. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: logic design, embedded C, sensors and protocols. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: embedded systems engineer. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'emb' },
    { cap: 'Pick a gap to see what builds it and a small first step. Wireless and mobile networks comes from communication, networks and electromagnetic theory.', known: P, skill: 'wireless' },
    { cap: 'Same student, different job: a telecom engineer. The gaps change, so the plan changes.', known: P, role: 'tele' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_ece', label: 'Electronics and Communication Engineering', K: K, S: S, R: R, TOUR: TOUR };
})();
