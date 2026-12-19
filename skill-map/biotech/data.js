/* Skill map data: Biotechnology. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['bio', 'Biochemistry'], ['micro', 'Microbiology'], ['mol', 'Molecular biology'],
    ['gen', 'Genetics and genetic engineering'], ['cell', 'Cell biology and animal or plant cell culture'], ['immun', 'Immunology'],
    ['bioproc', 'Bioprocess engineering and fermentation'], ['dsp', 'Downstream processing and bioseparation'], ['bioinf', 'Bioinformatics and computational biology'],
    ['analy', 'Analytical techniques and instrumentation'], ['stat', 'Biostatistics and research methods'], ['reg', 'Regulatory affairs, quality and biosafety'],
    ['env', 'Environmental and industrial biotechnology'], ['chem', 'Chemistry and lab fundamentals'], ['proj', 'Mini or final-year project'],
    ['eng', 'Technical English and communication']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['aseptic', 'Aseptic technique and basic lab work', 'Handle cultures and solutions cleanly and without contamination.', ['micro', 'chem', 'cell'], 'In your lab, practise streaking a plate and note how you keep it clean, then check your steps with a teacher or senior.'],
    ['sop', 'Following SOPs and lab records', 'Follow written procedures exactly and record what you did.', ['chem', 'reg', 'eng'], 'Pick one lab procedure, write it as a numbered SOP, and keep a dated record while you run it.'],
    ['solution', 'Preparing solutions and media', 'Make buffers, media and reagents of the right strength.', ['chem', 'bio', 'micro'], 'Work out and prepare a buffer or a culture medium, and check its pH.'],
    ['micro', 'Culturing and identifying microbes', 'Grow, count and identify bacteria and other microbes.', ['micro', 'bio'], 'Grow a culture, count the colonies and name two ways to tell species apart.'],
    ['pcr', 'PCR and DNA techniques', 'Copy, cut and read DNA with PCR, gels and cloning.', ['mol', 'gen', 'bio'], 'Read how a PCR works, write the steps and settings for one target, and say what each step does.'],
    ['protein', 'Protein work and assays', 'Measure and purify proteins and test enzymes.', ['bio', 'mol', 'analy'], 'Run or read a simple enzyme assay and plot the activity against time.'],
    ['cellc', 'Cell culture', 'Grow and maintain cells in culture.', ['cell', 'micro'], 'Read a cell culture protocol and list how to keep cells healthy and free from contamination.'],
    ['elisa', 'Immunoassays (ELISA and similar)', 'Detect proteins or antibodies with antibody-based tests.', ['immun', 'bio', 'analy'], 'Read the steps of an ELISA, say what each wash and reagent does, and where errors come from.'],
    ['ferm', 'Running a fermentation', 'Run and monitor a fermenter for growth or product.', ['bioproc', 'micro'], 'Plot growth against time for a culture and say what each phase means.'],
    ['scale', 'Scale-up and process design', 'Understand what changes when a process grows from lab to plant.', ['bioproc', 'dsp', 'env'], 'Take a lab-scale process and list what would change at ten times the size: mixing, oxygen and time.'],
    ['purify', 'Purification (chromatography and filtration)', 'Separate a product from a mixture.', ['dsp', 'analy', 'bio'], 'Read how a chromatography column works and say what separates the proteins.'],
    ['instr', 'Analytical instruments', 'Use and read spectrophotometers, HPLC and similar instruments.', ['analy', 'chem'], 'Make a standard curve on a spectrophotometer and use it to find an unknown.'],
    ['seq', 'Reading sequences and databases', 'Search and read DNA and protein sequences in public databases.', ['bioinf', 'gen', 'mol'], 'Take one gene, find it in a public database, and note what is known about it.'],
    ['py', 'Scripting for biology data', 'Clean, summarise and chart data with a spreadsheet or a script.', ['bioinf', 'stat'], 'Take a small data set from a lab or database, clean it and chart it in a spreadsheet or a script.'],
    ['stat', 'Statistics and experiment design', 'Plan experiments with controls and replicates and read the results fairly.', ['stat', 'proj'], 'Plan an experiment with a control and three repeats and say how you would judge the result.'],
    ['gmp', 'GMP, GLP and documentation', 'Follow good practice rules for labs and manufacturing.', ['reg', 'chem', 'eng'], 'Read a short guide to good lab or manufacturing practice and list five habits it asks for.'],
    ['qc', 'Quality control testing', 'Test products against their specification and record results.', ['analy', 'reg', 'micro'], 'Read a product specification, list what is tested and how, and say what happens if a result fails.'],
    ['biosafe', 'Biosafety and waste handling', 'Work safely with biological material and dispose of it properly.', ['reg', 'micro', 'env'], 'With a teacher or senior, read the lab biosafety rules and list how each kind of waste is handled.'],
    ['regs', 'Regulatory documents', 'Read and prepare dossiers, labels and approvals.', ['reg', 'eng'], 'Read a sample product registration summary and list what is checked and by whom.'],
    ['ops', 'Production operations', 'Run a production line, equipment and batch records.', ['bioproc', 'reg', 'dsp'], 'Write a one-page batch record for a process you studied: steps, times and checks.'],
    ['rd', 'Research and literature reading', 'Find, read and summarise research papers.', ['stat', 'proj', 'bio'], 'Read one research paper in your field and summarise it in five lines: question, method, result, limit.'],
    ['doc', 'Technical reports and documentation', 'Write results and procedures that others can follow.', ['eng', 'proj'], 'Write a one-page report on a lab experiment with a table, a chart and a conclusion.'],
    ['comm', 'Explaining science simply', 'Explain scientific ideas in plain words.', ['eng', 'proj'], 'Explain one experiment or your project to a non-scientist in two minutes and note where they got lost.'],
    ['sales', 'Product knowledge for customers', 'Explain a technical product and its use to a customer.', ['eng', 'analy', 'bio'], 'Pick one lab product, such as an enzyme or a kit, and explain what it does and who needs it in a page.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['qcan', 'Quality control analyst', ['qc', 'instr', 'sop', 'gmp', 'solution'], ['micro', 'doc', 'py']],
    ['qa', 'Quality assurance executive', ['gmp', 'sop', 'doc', 'regs', 'qc'], ['biosafe', 'stat']],
    ['mb', 'Microbiology analyst', ['micro', 'aseptic', 'solution', 'sop', 'biosafe'], ['qc', 'doc', 'stat']],
    ['rdlab', 'Research assistant / lab associate', ['aseptic', 'solution', 'sop', 'pcr', 'rd'], ['cellc', 'protein', 'stat', 'doc']],
    ['mol', 'Molecular biology / genomics associate', ['pcr', 'seq', 'sop', 'aseptic'], ['py', 'stat', 'rd', 'doc']],
    ['cell', 'Cell culture / tissue culture technician', ['cellc', 'aseptic', 'solution', 'sop'], ['elisa', 'biosafe', 'doc']],
    ['bpd', 'Bioprocess / fermentation executive', ['ferm', 'scale', 'ops', 'purify'], ['instr', 'gmp', 'doc', 'stat']],
    ['prod', 'Production executive (biopharma)', ['ops', 'gmp', 'sop', 'purify', 'ferm'], ['qc', 'biosafe']],
    ['bioinf', 'Bioinformatics analyst (junior)', ['seq', 'py', 'stat', 'rd'], ['pcr', 'doc', 'learn']],
    ['cro', 'Clinical research / data associate', ['stat', 'doc', 'regs', 'gmp'], ['rd', 'py', 'comm']],
    ['reg', 'Regulatory affairs associate', ['regs', 'gmp', 'doc', 'comm'], ['rd', 'qc']],
    ['sales', 'Technical sales / application specialist', ['sales', 'comm', 'instr', 'doc'], ['pcr', 'elisa', 'learn']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['micro', 'mol', 'gen'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied microbiology, molecular biology and genetics. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: aseptic technique, microbe work, PCR and reading sequences. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: molecular biology and genomics associate. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'mol' },
    { cap: 'Pick a gap to see what builds it and a small first step. Statistics and experiment design comes from biostatistics and research methods, and from your project.', known: P, skill: 'stat' },
    { cap: 'Same student, different job: a quality control analyst. The gaps change, so the plan changes.', known: P, role: 'qcan' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_bio', label: 'Biotechnology', K: K, S: S, R: R, TOUR: TOUR };
})();
