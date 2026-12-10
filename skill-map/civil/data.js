/* Skill map data: Civil Engineering. Links are editorial judgements; review before publishing. */
(function () {
  var K = [
    ['mechsom', 'Engineering mechanics and strength of materials'], ['sa', 'Structural analysis'], ['rcc', 'Design of reinforced concrete structures'],
    ['steel', 'Design of steel structures'], ['soil', 'Soil mechanics'], ['fe', 'Foundation engineering'],
    ['hyd', 'Fluid mechanics, hydraulics and water resources'], ['env', 'Environmental engineering'], ['tr', 'Transportation engineering'],
    ['surv', 'Surveying'], ['cm', 'Construction materials and technology'], ['cpm', 'Construction planning and management'],
    ['est', 'Estimation, costing and contracts'], ['cad', 'Civil engineering drawing and CAD'], ['proj', 'Mini or final-year project'],
    ['eng', 'Technical English and communication']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['draw', 'Reading civil drawings and plans', 'Understand plans, sections, levels and symbols on a drawing.', ['cad', 'surv', 'cm'], 'Take a floor plan and a section of a small building, list every dimension, level and symbol, and check your list with a teacher or senior.'],
    ['cad', 'CAD and drafting', 'Draw plans and details on a computer.', ['cad', 'surv'], 'Draw a small house plan in a free CAD tool with layers, dimensions and a title block.'],
    ['survey', 'Site surveying and levelling', 'Measure distances, levels and angles on the ground.', ['surv'], 'Do a levelling exercise on your campus, with a level if you can get one, and work out the reduced levels.'],
    ['loads', 'Calculating loads and forces', 'Work out the loads a structure must carry.', ['mechsom', 'sa'], 'List the dead, live and wind loads on one beam of a small building and add them up.'],
    ['sa', 'Structural analysis', 'Find forces and moments in beams, frames and trusses.', ['sa', 'mechsom'], 'Analyse a simple portal frame by hand and check the bending moments with a free tool.'],
    ['rcc', 'Designing concrete members', 'Size beams, slabs and columns in reinforced concrete.', ['rcc', 'sa', 'mechsom'], 'Design one simply supported RC beam by hand following the code, and write down every assumption.'],
    ['steel', 'Designing steel members', 'Size steel beams, columns and connections.', ['steel', 'sa'], 'Design one steel beam or column by hand following the code and compare it with a standard table.'],
    ['soft', 'Structural modelling software', 'Model a structure on a computer and read the results with care.', ['sa', 'rcc', 'steel'], 'Model a simple frame in a free structural tool and compare its results with your hand calculation.'],
    ['soil', 'Reading soil reports and testing', 'Understand what soil tests say about the ground.', ['soil', 'fe'], 'Read a sample soil investigation report and write what the bearing capacity and the water table mean for a building.'],
    ['found', 'Foundation design', 'Choose and size foundations for a building.', ['fe', 'soil', 'rcc'], 'Work out the size of an isolated footing for a given column load and soil capacity.'],
    ['mat', 'Concrete and material testing', 'Test cement, aggregate and concrete and read the results.', ['cm', 'mechsom'], 'Make and cure three concrete cubes in your lab, test them and compare the result with the grade.'],
    ['qa', 'Quality checks on site', 'Check work against the drawing and the specification before it is covered up.', ['cm', 'cpm'], 'Write a checklist for inspecting a slab before concreting: reinforcement, cover, formwork and levels.'],
    ['hyd', 'Water supply and drainage design', 'Size pipes, pumps and drains for water and wastewater.', ['hyd', 'env'], 'Size a simple water supply pipe for a small building from its demand and the pressure available.'],
    ['treat', 'Water and wastewater treatment', 'Understand how treatment plants clean water.', ['env', 'hyd'], 'Draw the flow of a small water treatment plant and say what each unit removes.'],
    ['road', 'Road and traffic design', 'Design the geometry and safety of roads.', ['tr', 'surv'], 'Work out the sight distance and the curve for one bend of a local road.'],
    ['plan', 'Construction planning and scheduling', 'Plan tasks, people and materials so a job finishes on time.', ['cpm', 'est'], 'Make a bar chart schedule for building a one-room house, with the tasks in order and how long each takes.'],
    ['qty', 'Quantity estimation', 'Measure a drawing and total the quantities of work.', ['est', 'cm', 'cad'], 'Take a small drawing, list its items (earthwork, concrete, brickwork), measure and total the quantities.'],
    ['tender', 'Tenders and contracts', 'Read tender documents and understand what a contract requires.', ['est', 'cpm'], 'Read a sample tender notice and list the conditions, the deadlines and what the contractor must submit.'],
    ['codes', 'Working with design codes', 'Find and apply the right Indian Standard code for a design task.', ['rcc', 'steel', 'soil', 'tr'], 'Find the Indian Standard code for one design task, such as concrete, and list the five clauses you use most.'],
    ['safety', 'Site safety', 'Spot and prevent risks on a construction site.', ['cpm', 'eng'], 'Write a safety checklist for working at height on a building site.'],
    ['gis', 'GIS and mapping basics', 'Make and read maps of land, roads and water.', ['surv', 'tr', 'env'], 'Make a simple map of a locality in a free GIS tool with three layers, such as roads, water and buildings.'],
    ['xl', 'Spreadsheets and data analysis', 'Clean, summarise and chart site or lab data.', ['est', 'cpm'], 'Take a small set of site or lab data, clean it and chart it in a spreadsheet.'],
    ['team', 'Coordinating teams and contractors', 'Coordinate people, suppliers and deadlines on a job.', ['cpm', 'proj', 'eng'], 'Plan a small group project with a task list, who does what and a short weekly check-in.'],
    ['doc', 'Technical reports and documentation', 'Write results and procedures that others can follow.', ['eng', 'proj'], 'Write a one-page report on a lab or site visit with a table and a conclusion.'],
    ['comm', 'Explaining technical things simply', 'Explain technical ideas in plain words.', ['eng', 'proj'], 'Explain one structure or your project to a non-engineer in two minutes and note where they got lost.'],
    ['learn', 'Learning new tools quickly', 'Pick up a new tool or software on your own.', ['proj'], 'Pick a tool you have never used and make something small with it over a weekend.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['struct', 'Structural design engineer (junior)', ['loads', 'sa', 'rcc', 'soft', 'codes'], ['steel', 'found', 'draw', 'cad', 'doc']],
    ['site', 'Site / construction engineer', ['draw', 'survey', 'qa', 'safety', 'team'], ['mat', 'plan', 'qty', 'doc']],
    ['plan', 'Planning and scheduling engineer', ['plan', 'qty', 'xl', 'team', 'draw'], ['tender', 'safety', 'doc']],
    ['qs', 'Quantity surveyor / estimation engineer', ['qty', 'tender', 'draw', 'xl'], ['plan', 'cad', 'doc']],
    ['qual', 'Quality / material testing engineer', ['mat', 'qa', 'codes', 'doc', 'draw'], ['soil', 'safety']],
    ['geo', 'Geotechnical engineer (junior)', ['soil', 'found', 'mat', 'codes', 'doc'], ['survey', 'soft', 'xl']],
    ['road', 'Highway / transportation engineer', ['road', 'survey', 'cad', 'codes', 'gis'], ['plan', 'qty', 'doc']],
    ['water', 'Water supply / public health engineer', ['hyd', 'treat', 'draw', 'qty'], ['gis', 'codes', 'safety', 'doc']],
    ['envr', 'Environmental engineer', ['treat', 'hyd', 'gis', 'doc'], ['codes', 'safety', 'xl', 'comm']],
    ['svy', 'Survey / GIS engineer', ['survey', 'gis', 'cad', 'xl', 'draw'], ['road', 'doc']],
    ['draft', 'CAD / drafting engineer', ['cad', 'draw', 'codes', 'doc'], ['soft', 'qty', 'learn']],
    ['govt', 'Government works engineer (PWD, municipal)', ['tender', 'qty', 'qa', 'draw', 'safety'], ['survey', 'plan', 'doc', 'team']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['mechsom', 'sa', 'proj'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied engineering mechanics and strength of materials, structural analysis and a final-year project. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: loads, structural analysis, concrete design and teamwork. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: structural design engineer. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'struct' },
    { cap: 'Pick a gap to see what builds it and a small first step. Working with design codes comes from concrete and steel design, soil mechanics and transportation.', known: P, skill: 'codes' },
    { cap: 'Same student, different job: a site engineer. The gaps change, so the plan changes.', known: P, role: 'site' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_civil', label: 'Civil Engineering', K: K, S: S, R: R, TOUR: TOUR };
})();
