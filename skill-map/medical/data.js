/* Skill map data: Medical and Allied Health Sciences. Links are editorial judgements; review before publishing.
   Covers the knowledge side only. Clinical practice needs supervised training and, for many roles, registration with a council. */
(function () {
  var K = [
    ['anat', 'Anatomy'], ['phys', 'Physiology'], ['bioc', 'Biochemistry'],
    ['path', 'Pathology'], ['micro', 'Microbiology and infection control'], ['pharm', 'Pharmacology'],
    ['nurs', 'Nursing foundations and patient care'], ['lab', 'Clinical laboratory science'], ['img', 'Radiology and imaging basics'],
    ['rehab', 'Physiotherapy and rehabilitation basics'], ['pub', 'Community and public health'], ['nutr', 'Nutrition and dietetics'],
    ['info', 'Health informatics and medical records'], ['stat', 'Biostatistics and research methods'], ['ethic', 'Medical ethics and health law'],
    ['comm', 'Communication and clinical internship']
  ].map(function (a) { return { id: a[0], t: a[1] }; });
  var S = [
    ['terms', 'Medical terminology', 'Read and use medical words, abbreviations and units correctly.', ['anat', 'phys', 'path'], 'Learn twenty common terms with their parts (prefix, root, suffix) and quiz yourself until you can use them without looking.'],
    ['vitals', 'Taking and recording vital signs', 'Measure pulse, blood pressure, temperature and breathing and record them accurately.', ['nurs', 'phys'], 'Under supervision in your lab or ward posting, measure and record vital signs for a classmate and compare readings with a senior.'],
    ['hygiene', 'Hand hygiene and infection control', 'Prevent infection with hygiene, sterile technique and safe waste disposal.', ['micro', 'nurs'], 'Practise the hand-washing steps and write down when each is required, then have a teacher or senior check you.'],
    ['safe', 'Patient safety and basic life support', 'Keep patients safe and respond in an emergency under training.', ['nurs', 'ethic', 'phys'], 'Take or watch an approved basic life support training session and write the steps in order.'],
    ['assess', 'Basic patient assessment and history', 'Ask the right questions and record a patient history clearly.', ['nurs', 'comm', 'path'], 'Write a sample patient history from a case study and have a teacher or senior mark what is missing.'],
    ['care', 'Nursing procedures and care plans', 'Carry out routine care and write a care plan under supervision.', ['nurs', 'anat', 'pharm'], 'Choose one routine procedure and write its steps, the reason for each and what to record afterwards.'],
    ['med', 'Medicines and safe administration', 'Understand drug names, doses and routes and the checks that prevent errors.', ['pharm', 'nurs', 'phys'], 'Practise dose calculations from five sample orders and write the checks you would make before giving each.'],
    ['sample', 'Sample collection and handling', 'Collect and label blood and other samples correctly and keep them safe.', ['lab', 'micro', 'nurs'], 'Under supervision, write the steps and labelling rules for one sample type and see where mistakes can happen.'],
    ['labtest', 'Routine laboratory tests', 'Run and record common tests such as blood counts and sugar.', ['lab', 'bioc', 'path'], 'Under supervision in your lab, run one routine test, record the result and compare it with the normal range.'],
    ['micro', 'Microscopy and culture', 'Look at slides and grow and read cultures.', ['micro', 'path', 'lab'], 'Prepare and stain one slide in your lab and write what you can see.'],
    ['qc', 'Lab quality control and safety', 'Keep results reliable and the lab safe.', ['lab', 'micro', 'stat'], 'Read a quality control chart example and say when you would stop reporting results.'],
    ['imgs', 'Imaging basics and radiation safety', 'Understand how imaging works and how people and staff are protected.', ['img', 'anat', 'phys'], 'Read how an X-ray is taken and list the safety steps for the patient and the staff.'],
    ['readimg', 'Positioning and image quality', 'Position patients for a scan and judge if an image is good enough.', ['img', 'anat'], 'Under supervision, look at sample images and say what makes one good or poor.'],
    ['exer', 'Exercise and rehabilitation basics', 'Plan simple exercises and movement for recovery.', ['rehab', 'anat', 'phys'], 'Write a four-week gentle exercise plan for a sample case and have a teacher or senior review it.'],
    ['nutr', 'Nutrition and diet planning', 'Plan meals that fit a person and a condition.', ['nutr', 'bioc', 'phys'], 'Plan a day of meals for a sample adult with its reasons, and have a teacher or senior review it.'],
    ['pubh', 'Health education and outreach', 'Teach people about prevention and healthy habits.', ['pub', 'nutr', 'comm'], 'Prepare a short talk on one topic, such as hand washing, and try it with a small group.'],
    ['survey', 'Health surveys and data collection', 'Collect and record community health data carefully.', ['pub', 'stat'], 'Design a five-question health survey and test it with three people.'],
    ['rec', 'Medical records and documentation', 'Keep accurate, confidential patient records.', ['info', 'ethic', 'nurs'], 'Write up a sample patient record from a case and check every entry is clear and dated.'],
    ['code', 'Medical coding and billing basics', 'Understand how diagnoses and treatments are coded and billed.', ['info', 'path', 'pharm'], 'Read how diagnosis codes are used and code three sample diagnoses from a reference list.'],
    ['hims', 'Hospital information systems', 'Use software for patient records, appointments and reports.', ['info', 'stat'], 'Use a free demo of a hospital information or records tool and note how a patient is registered and followed.'],
    ['trial', 'Research and clinical trial basics', 'Understand how studies are planned and how patients are protected.', ['stat', 'ethic', 'pharm'], 'Read a short clinical trial summary and say the question, the groups and how safety was watched.'],
    ['csv', 'Data and reports', 'Clean, chart and summarise health data in a spreadsheet.', ['stat', 'info'], 'Take a small set of sample health data, clean it and chart it in a spreadsheet.'],
    ['empathy', 'Compassionate communication', 'Listen to and speak with patients and families kindly and clearly.', ['comm', 'ethic', 'nurs'], 'Role-play giving simple instructions to a worried patient and ask what they understood.'],
    ['conf', 'Confidentiality and consent', 'Protect patient information and make sure consent is informed.', ['ethic', 'info'], 'Read a short guide to patient confidentiality and list five situations that need extra care.'],
    ['team', 'Working in a care team', 'Hand over, report and work with doctors, nurses and technicians.', ['comm', 'nurs', 'ethic'], 'Write a short handover note for a sample patient and have a teacher or senior mark what is missing.']
  ].map(function (a) { return { id: a[0], t: a[1], d: a[2], from: a[3], step: a[4] }; });
  var R = [
    ['nurse', 'Staff nurse (registered)', ['vitals', 'hygiene', 'safe', 'care', 'med'], ['assess', 'rec', 'empathy', 'team']],
    ['mlt', 'Medical laboratory technologist', ['sample', 'labtest', 'micro', 'qc', 'hygiene'], ['rec', 'csv', 'conf']],
    ['rad', 'Radiology / imaging technologist', ['imgs', 'readimg', 'safe', 'rec'], ['empathy', 'hygiene', 'team']],
    ['physio', 'Physiotherapist (junior)', ['exer', 'assess', 'empathy', 'safe'], ['rec', 'vitals', 'team']],
    ['nutr', 'Dietitian / nutrition assistant', ['nutr', 'assess', 'pubh', 'empathy'], ['csv', 'rec']],
    ['pharm', 'Pharmacy assistant', ['med', 'terms', 'hygiene', 'rec'], ['empathy', 'conf']],
    ['otta', 'OT / emergency care technician', ['safe', 'hygiene', 'vitals', 'team'], ['sample', 'rec', 'empathy']],
    ['rec', 'Medical records / coding executive', ['rec', 'code', 'terms', 'hims', 'conf'], ['csv', 'team']],
    ['ph', 'Public health / community health worker', ['pubh', 'survey', 'csv', 'empathy'], ['nutr', 'hygiene', 'conf']],
    ['crc', 'Clinical research coordinator (junior)', ['trial', 'rec', 'conf', 'csv', 'terms'], ['empathy', 'survey', 'team']],
    ['hosp', 'Hospital administration / front-office executive', ['hims', 'rec', 'empathy', 'conf', 'team'], ['terms', 'csv']],
    ['sales', 'Medical / healthcare product specialist', ['terms', 'med', 'empathy', 'csv'], ['trial', 'conf', 'team']]
  ].map(function (a) { return { id: a[0], t: a[1], core: a[2], help: a[3] }; });

  /* Tour steps: what to show. known = subjects selected, role/skill = what is opened. */
  var P = ['lab', 'bioc', 'path'];
  var TOUR = [
    { cap: 'Three layers. Left: what you studied. Middle: what you can do. Right: the jobs. Lines will show how they connect.', known: [] },
    { cap: 'Say a student has studied clinical laboratory science, biochemistry and pathology. Those subjects glow.', known: P },
    { cap: 'Gold lines show the skills those subjects build: sample handling, lab tests, microscopy and quality control. The jobs on the right fill up as skills are covered.', known: P },
    { cap: 'Now pick a job: medical laboratory technologist. Green skills are started. Red dashed skills are gaps to build.', known: P, role: 'mlt' },
    { cap: 'Pick a gap to see what builds it and a small first step. Hand hygiene and infection control come from microbiology and nursing foundations.', known: P, skill: 'hygiene' },
    { cap: 'Same student, different job: a staff nurse. The gaps change, so the plan changes.', known: P, role: 'nurse' },
    { cap: 'Your turn. Select the subjects you have studied and pick the job you are curious about.', known: [] }
  ];
  window.SKILLMAP = { key: 'enaasan_skillmap_med', label: 'Medical and Allied Health Sciences', K: K, S: S, R: R, TOUR: TOUR };
})();
