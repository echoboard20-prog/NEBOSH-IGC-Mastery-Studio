import type { ExamScenario } from '../types';

export interface CommandWordGuideItem {
  word: 'Identify' | 'Outline' | 'Describe' | 'Explain';
  shortDefinition: string;
  depthLevel: string;
  goodExample: string;
  badExample: string;
  whyGoodWins: string;
}

export const COMMAND_WORD_TRAINER: CommandWordGuideItem[] = [
  {
    word: 'Identify',
    shortDefinition: 'Name, list, or pinpoint clearly and briefly — no long essays needed.',
    depthLevel: '1 crisp fact per mark',
    goodExample:
      '• Unsecured roof-edge scaffolding on Block B.\n• Missing director signature on the 2020 H&S policy.\n• Absence of a hot-work Permit-to-Work for contractor Raj’s welding.',
    badExample:
      '• Safety was generally poor around the building and management didn’t really care about following procedures.',
    whyGoodWins: 'Names exact items from the scenario clearly and concisely without wasting time or giving vague filler.',
  },
  {
    word: 'Outline',
    shortDefinition: 'Give the key features briefly AND anchor each point to the workplace context.',
    depthLevel: 'Key feature + brief scenario link',
    goodExample:
      '• No pre-qualification checks: Operations Director Marcus hired QuickWeld without checking their H&S policy, insurance, or accident history.\n• Missing hot-work permit: Contractors welded next to open acetone drums without an authorised four-section PTW.',
    badExample:
      '• Check policy. Check insurance. Get a permit. Train workers. (Textbook list with zero names or scenario link.)',
    whyGoodWins: 'Each bullet states the principle AND attaches concrete facts (who, what, where) directly from the case study.',
  },
  {
    word: 'Describe',
    shortDefinition: 'Paint a detailed word picture of features, steps, or characteristics in sequence.',
    depthLevel: 'Step-by-step detail + specifics',
    goodExample:
      '• After Sam’s forklift clipped Rack 4, the investigator must first preserve the scene and CCTV footage, then interview Sam and witness Priya privately without blame, examine Sam’s training log and pre-use inspection book, and review lighting readings.',
    badExample:
      '• Gather info, analyse it, pick controls, and plan actions.',
    whyGoodWins: 'Explains what each step actually looks like in that specific workplace rather than reciting four one-word headers.',
  },
  {
    word: 'Explain',
    shortDefinition: 'State HOW or WHY something happens — always connect Cause → Effect ("because / leading to").',
    depthLevel: 'Cause + mechanism + consequence',
    goodExample:
      '• Tying shift bonuses to "zero lost days" damages safety culture BECAUSE workers hide minor near misses out of fear of losing pay or angering colleagues, WHICH MEANS managers never receive early warning data before a fatal crash occurs.',
    badExample:
      '• The bonus scheme is bad for safety culture and shouldn’t be allowed.',
    whyGoodWins: 'Explicitly links the trigger (bonus rule) → human behaviour (under-reporting) → safety consequence (blind management).',
  },
];

export const COMMAND_WORDS = [
  { word: 'Identify', tip: 'State clearly what it is (name/list briefly with minimal extra text).' },
  { word: 'Outline', tip: 'Give the key features briefly—clear bulleted points anchored to the scenario.' },
  { word: 'Describe', tip: 'Give detailed characteristics or sequential steps in clear workplace context.' },
  { word: 'Explain', tip: 'Give reasons why or how something happens (cause + effect detail).' },
  { word: 'Justify', tip: 'Present strong evidence-backed arguments supporting a recommended action.' },
  { word: 'Comment', tip: 'Give an informed judgement on suitability, strengths, and shortcomings.' },
];

export const EXAM_SCENARIOS: ExamScenario[] = [
  // ================= SCENARIO 1: MANUFACTURING & WAREHOUSE FACILITY =================
  {
    id: 'scen-manufacturing-warehouse',
    title: 'Al-Noor Logistics & Cold Storage Warehouse (Northbridge Facility)',
    sector: 'Al-Noor Logistics & Cold Storage Warehouse',
    difficulty: 'Standard',
    durationMinutes: 1440,
    totalMarks: 100,
    scenarioParagraphs: [
      'Northbridge Steel & Logistics operates a busy 24-hour fabrication factory and adjoining distribution warehouse employing 115 workers across three shifts. Operations Director Marcus Reed oversees the site, supported by Warehouse Manager Helen Cho and newly appointed H&S Officer Amir Patel. The company’s written Health & Safety Policy was last reviewed on 14 February 2020 and still bears the signature of a former Director who retired four years ago. Its Arrangements section contains only generic office fire rules and makes zero mention of forklift traffic, welding, or contractor controls.',
      'To meet an urgent automotive client deadline on 12 November, Marcus verbally hired "RapidWeld Contractors" without requesting their safety policy, public liability insurance, accident records, or Risk Assessments and Method Statements (RAMS). Two RapidWeld operatives, Raj and Ben, arrived at 07:30 without receiving a site induction or emergency briefing. They began grinding and arc-welding a cracked mezzanine beam directly above three unlidded 200-litre drums of degreasing solvent. No hot-work Permit-to-Work was issued, and the nearest fire extinguisher had been removed for servicing two weeks earlier without replacement.',
      'Meanwhile, inside the dispatch bay, three night-shift agency pickers—including 19-year-old apprentice Maya—regularly cross the main reversing forklift aisle to reach the delivery desk because the side pedestrian gate has been jammed shut since September. Painted yellow floor lines have mostly worn away. On 3 October, a reversing counterbalance forklift narrowly missed Maya; she told supervisor Dave, who laughed and said, "Don’t log it—if we lose our ‘zero lost days’ bonus, the whole team will be furious with you." Four similar near misses occurred in the previous six months, yet Northbridge’s monthly board pack proudly declares "100% safe — zero injuries recorded."',
      'At 14:15 on 12 November, grinding sparks fell into the open solvent drums, triggering a sudden flash fire. Ben suffered severe forearm burns and was hospitalised; production halted for four days, damaging two CNC press hydraulic lines and causing the major automotive client to cancel a £480,000 quarterly contract. During the aftermath, inspectors served an immediate Prohibition Notice halting mezzanine work and demanded a full investigation. Marcus remarked privately to Amir: "We have employer insurance, so the insurer will swallow all these bills—just blame the contractor and keep shipping."',
    ],
    scenarioText: '',
    tasks: [
      {
        id: 'mw-t1',
        taskNumber: 'Task 1',
        title: 'Moral, Legal & Financial Arguments to Senior Leadership',
        commandWord: 'Outline',
        marks: 10,
        prompt:
          'Outline the moral, legal, and financial reasons Marcus Reed must improve health and safety standards at Northbridge Steel & Logistics.',
        beginnerScaffold: [
          'Moral: Ben’s painful burns and narrow escapes affecting Maya and 115 workers.',
          'Legal: Inspectors already issued a Prohibition Notice — risk of fines, jail, civil claims.',
          'Financial: Lost £480k automotive contract, 4-day shutdown, CNC damage, fines.',
        ],
        rubricItems: [
          'Moral: Severe forearm burns suffered by Ben and physical/emotional impact on his family',
          'Moral: Imminent fatality risk to Maya and night-shift agency workers from reversing forklifts',
          'Moral: Ethical duty of care owed to all 115 employees and visiting contractors',
          'Legal: Prohibition Notice already served halting mezzanine operations',
          'Legal: Breach of ILO C155 employer duties (safe plant, substances, training, supervision)',
          'Legal: Risk of criminal prosecution (heavy fines, personal liability/imprisonment)',
          'Legal: Civil compensation claims by Ben and any injured workers',
          'Financial: Cancellation of £480,000 quarterly automotive contract',
          'Financial: Four days of unplanned production downtime and lost output',
          'Financial: Uninsured costs far outweigh insured repairs (damaged reputation/future tenders)',
        ],
        modelAnswerBeginner:
          'Morally, Ben suffered serious burns and Maya was almost hit by a reversing forklift—nobody deserves to get hurt earning a living. Legally, inspectors already served a Prohibition Notice stopping work, and Northbridge faces big criminal fines or civil claims from Ben. Financially, losing the £480,000 client contract and shutting down for four days drains massive cash that insurance will not cover.',
        modelAnswerPro:
          'Moral: Northbridge owes a duty of care to all 115 workers and contractors; Ben suffered severe hospitalised burns while Maya faced fatal reversing-forklift exposure. Legal: Regulators have issued a Prohibition Notice for imminent risk, exposing Northbridge and Marcus personally to criminal sanctions (fines/imprisonment), civil claims, and breaches of ILO C155 Art. 16 & 17 duties. Financial: Beyond insured plant damage, the flash fire inflicted severe uninsured consequential losses—including 4 days of production downtime, the lost £480,000 automotive contract, investigation labour, and elevated future insurance premiums.',
        linkedElements: [1],
      },
      {
        id: 'mw-t2',
        taskNumber: 'Task 2',
        title: 'Direct vs. Indirect & Insured vs. Uninsured Costs',
        commandWord: 'Identify',
        marks: 9,
        prompt:
          'Marcus claims "the insurer will swallow all these bills." Identify insured and uninsured costs (direct and indirect) from the flash fire to challenge his belief.',
        beginnerScaffold: [
          'Name 2 insured direct costs (CNC repair if covered, Ben’s injury claim).',
          'Name 7 uninsured costs Marcus must pay out of pocket (£480k contract, 4-day downtime, fines, clean-up, investigation time, retraining, premiums).',
        ],
        rubricItems: [
          'Insured Direct: Repairing/replacing damaged CNC press hydraulic lines (if covered by plant policy)',
          'Insured Direct: Employer/public liability injury payout for Ben’s burns',
          'Uninsured Direct: Regulatory criminal fines following Prohibition Notice / prosecution',
          'Uninsured Direct: First-aid consumables and emergency clean-up costs',
          'Uninsured Direct: Policy excess / deductible payable by Northbridge',
          'Uninsured Indirect: Lost £480,000 quarterly automotive contract',
          'Uninsured Indirect: Four days of lost production downtime & missed deliveries',
          'Uninsured Indirect: Amir Patel’s & management time spent on investigation and regulator liaison',
          'Uninsured Indirect: Increased future insurance renewal premiums and damaged corporate reputation',
        ],
        modelAnswerBeginner:
          'Insurance might cover fixing the two CNC press hydraulic lines and Ben’s injury claim (insured direct costs). However, Northbridge must pay everything else itself: criminal fines, first-aid/clean-up bills, policy excess, 4 days of lost production, the cancelled £480,000 contract, Amir’s investigation hours, retraining replacements, and higher insurance prices next year.',
        modelAnswerPro:
          'While indemnifiable plant repairs (CNC hydraulic lines) and liability compensation for Ben represent insured direct costs, the vast majority of losses sit beneath the iceberg ratio (typically 8:1–36:1). Uninsured direct costs include criminal fines, legal defence fees, clean-up consumables, and policy excesses. Uninsured indirect costs include the lost £480,000 contract, four days of production downtime, internal investigation time by Amir Patel, reputational harm jeopardising future tenders, worker morale loss, and sharply increased renewal premiums.',
        linkedElements: [1],
      },
      {
        id: 'mw-t3',
        taskNumber: 'Task 3',
        title: 'Employer & Worker Duties (ILO C155)',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline how Northbridge failed to meet its employer duties under ILO Convention C155 Article 16, including shared-workplace obligations.',
        beginnerScaffold: [
          'Cover unsafe workplaces (open solvents, jammed pedestrian gate, worn floor lines).',
          'Cover missing safety gear/equipment (removed fire extinguisher).',
          'Cover missing training, induction, and supervision for Maya, Raj, and Ben.',
        ],
        rubricItems: [
          'Unsafe workplace/processes: open 200L solvent drums left beneath hot work',
          'Unsafe transport routes: jammed side pedestrian gate forcing staff into forklift aisle',
          'Failure to maintain faded yellow pedestrian markings and physical segregation',
          'Missing firefighting provision: fire extinguisher removed 2 weeks ago and not replaced',
          'No information/induction provided to Raj and Ben at 07:30 arrival',
          'No Permit-to-Work / safe system supervision for mezzanine beam welding',
          'Failed shared-workplace cooperation (Art. 17) between Northbridge and RapidWeld',
          'Inadequate instruction/reporting protection for 19-year-old agency worker Maya',
          'Failure to supply adequate resources (no current H&S policy / rushed verbal hiring)',
        ],
        modelAnswerBeginner:
          'Northbridge broke core employer duties by leaving open solvent drums under welding, keeping the pedestrian gate jammed shut since September, and leaving a fire extinguisher missing for two weeks. They also failed to brief Raj and Ben at 07:30, skipped supervising the hot work, and did not protect young agency worker Maya from forklift traffic.',
        modelAnswerPro:
          'Under ILO C155 Art. 16, Northbridge failed to maintain safe premises and plant (jammed pedestrian gate, worn markings, missing extinguisher for 2 weeks), safe control of chemical hazards (open 200L solvent drums below welding), and adequate information, instruction, training, and supervision (no 07:30 induction for Raj/Ben; no safe system for young agency worker Maya). Under Art. 17, Northbridge breached shared-workplace cooperation duties by verbally appointing RapidWeld without exchanging site hazard data or Permit-to-Work controls.',
        linkedElements: [1],
      },
      {
        id: 'mw-t4',
        taskNumber: 'Task 4',
        title: 'Contractor Selection, Planning & Monitoring Failures',
        commandWord: 'Explain',
        marks: 9,
        prompt:
          'Explain why Northbridge’s management of RapidWeld Contractors was seriously defective across all stages of contractor control.',
        beginnerScaffold: [
          'Explain Selection: Marcus hired them verbally—zero checks on policy, RAMS, insurance, or past accidents.',
          'Explain Planning: No 07:30 induction, no warning about open solvent drums, no PTW.',
          'Explain Monitoring: Nobody checked their welding work or noticed the missing extinguisher.',
        ],
        rubricItems: [
          'Selection: Hired verbally to rush 12 Nov deadline with no pre-qualification process',
          'Selection: Did not request/verify RapidWeld’s H&S policy',
          'Selection: Did not check public/employer liability insurance certificates',
          'Selection: Failed to review past accident records or enforcement notices',
          'Planning: Failed to request or approve RAMS for mezzanine beam grinding/welding',
          'Planning: Zero exchange of hazard information (unlidded 200L solvent drums)',
          'Planning: No site induction or emergency procedure briefing upon 07:30 arrival',
          'Control: Failed to issue hot-work PTW or relocate flammable solvent drums',
          'Monitoring: No active supervision during shift — fire broke out at 14:15 unchecked',
        ],
        modelAnswerBeginner:
          'Because Marcus rushed the 12 November deadline, he skipped every check before hiring RapidWeld—no policy, insurance, RAMS, or safety history review. Because Raj and Ben got no 07:30 induction or permit, they welded blindly above open solvent drums. Finally, nobody checked on them during the day, so sparks caused a flash fire at 14:15.',
        modelAnswerPro:
          'Pre-selection failed because Marcus hired RapidWeld verbally under deadline pressure without auditing their H&S policy, insurance, competence, or incident/enforcement history. Pre-work planning collapsed because RAMS were never requested, site-specific chemical hazards (open 200L solvent drums) were never communicated, and no 07:30 induction covered alarms or escape routes. Active monitoring failed completely because hot work proceeded all day without a PTW, extinguisher verification, or supervisory checks—directly enabling the 14:15 ignition.',
        linkedElements: [1, 3],
      },
      {
        id: 'mw-t5',
        taskNumber: 'Task 5',
        title: 'Health & Safety Policy Deficiencies',
        commandWord: 'Outline',
        marks: 10,
        prompt:
          'Outline the weaknesses in Northbridge’s Health & Safety Policy and state why it fails ISO 45001 expectations.',
        beginnerScaffold: [
          'Point out the date (14 Feb 2020) and retired director signature.',
          'Point out missing Arrangements for forklifts, welding, and contractors.',
          'Link to PDCA Plan stage & need for annual/post-incident review.',
        ],
        rubricItems: [
          'Last reviewed 14 February 2020 — severely outdated and misses regular review cycle',
          'Signed by a former Director who retired 4 years ago — invalid Statement of Intent',
          'No signature/date from current Director Marcus Reed (lacks visible leadership commitment)',
          'Statement of Intent lacks current SMART objectives for warehouse/factory risks',
          'Arrangements section contains only generic office fire rules',
          'Missing forklift/pedestrian transport safety arrangements',
          'Missing hot-work / Permit-to-Work / contractor management arrangements',
          'Missing chemical/flammable solvent storage arrangements',
          'Fails ISO 45001 Clause 5.2 (appropriate to purpose/size/specific OSH risks)',
          'Must be reviewed immediately following the 12 Nov flash fire & Prohibition Notice',
        ],
        modelAnswerBeginner:
          'The policy has not been reviewed since 14 February 2020 and still shows a retired director’s signature, proving Marcus lacks visible commitment. Its Arrangements section only covers basic office fires—completely missing forklifts, hot work, solvent drums, and contractors. It violates ISO 45001 and must be rewritten and signed immediately after the flash fire.',
        modelAnswerPro:
          'Northbridge’s policy fails ISO 45001 Clause 5.2 across both Part 1 and Part 3. The Statement of Intent is unreviewed since 14 Feb 2020 and bears a retired director’s signature rather than Marcus Reed’s, removing executive accountability and current SMART objectives. The Arrangements section addresses only generic office fire rules—omitting operational controls for workplace transport, contractor governance, Permit-to-Work hot work, and flammable solvent handling. The 12 Nov flash fire and Prohibition Notice mandate immediate policy overhaul and re-issue.',
        linkedElements: [2],
      },
      {
        id: 'mw-t6',
        taskNumber: 'Task 6',
        title: 'Safety Culture Indicators at Northbridge',
        commandWord: 'Explain',
        marks: 9,
        prompt:
          'Explain why Northbridge exhibits a negative safety culture, citing specific evidence from the scenario.',
        beginnerScaffold: [
          'Quote Dave laughing off Maya’s near miss ("zero lost days" bonus).',
          'Quote Marcus’s attitude ("blame the contractor and keep shipping").',
          'Highlight ignored hazards (jammed gate since Sept, missing extinguisher 2 weeks).',
        ],
        rubricItems: [
          'Blame culture: Marcus saying "just blame the contractor and keep shipping"',
          'Perverse incentive: "zero lost days" bonus suppresses reporting of near misses',
          'Supervisor Dave mocked Maya’s report on 3 Oct — deters speaking up',
          'Four previous near misses ignored without preventive action',
          'False confidence: Board pack claiming "100% safe — zero injuries"',
          'Production over safety: Urgent 12 Nov deadline overrode contractor checks',
          'Tolerance of broken controls: jammed pedestrian gate left unfixed since September',
          'Tolerance of missing equipment: fire extinguisher removed 2 weeks ago unreplaced',
          'Outdated 2020 policy shows leadership indifference to H&S governance',
        ],
        modelAnswerBeginner:
          'Dave laughed at Maya’s near miss because the "zero lost days" bonus punishes honest reporting, leaving 4 near misses ignored while the board pretends things are "100% safe". Marcus prioritizes shipping deadlines over safety and wants to blame the contractor rather than fix broken gates and missing extinguishers.',
        modelAnswerPro:
          'Multiple textbook negative safety culture indicators are evident: perverse lagging incentives ("zero lost days" bonus) cause under-reporting when Dave pressures Maya to suppress the 3 Oct near miss; normalised deviance allows a jammed gate since Sept and missing extinguisher for 2 weeks; production dominates safety via rushed verbal hiring; Marcus displays a punitive blame mentality ("blame the contractor"); and board complacency celebrates "100% safe" despite 4 preceding near misses.',
        linkedElements: [3],
      },
      {
        id: 'mw-t7',
        taskNumber: 'Task 7',
        title: 'Human Factors (Organisational, Job & Individual)',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline Organisational, Job, and Individual human factors that contributed to Maya’s near miss and the 12 November flash fire.',
        beginnerScaffold: [
          'Organisational (3 points): Bonus pressure, urgent deadline, poor induction/culture.',
          'Job (3 points): Jammed gate, worn floor lines, open solvent drums below beam.',
          'Individual (3 points): Maya’s youth/inexperience (19 yrs), Dave’s complacency, Amir newly appointed.',
        ],
        rubricItems: [
          'Organisational: Urgent 12 Nov deadline driving shortcut verbal contractor hire',
          'Organisational: "Zero lost days" bonus discouraging near-miss reporting',
          'Organisational: Weak safety leadership & absent induction/PTW system',
          'Job: Jammed side pedestrian gate forcing pickers into reversing forklift lane',
          'Job: Worn-away yellow floor markings removing visual segregation',
          'Job: Unlidded 200L solvent drums placed directly beneath mezzanine welding job',
          'Individual: Maya is a 19-year-old agency worker with likely limited hazard experience',
          'Individual: Supervisor Dave’s poor risk perception / dismissive attitude',
          'Individual: Newly appointed Amir Patel may lack authority/familiarity to challenge Marcus',
        ],
        modelAnswerBeginner:
          'Organisational factors include the rushed 12 Nov deadline, bonus scheme hiding near misses, and zero induction. Job factors include the jammed side gate, faded lines, and open solvent drums under the beam. Individual factors include Maya’s young age (19) and agency status, Dave’s dismissive attitude, and Amir being new to the role.',
        modelAnswerPro:
          'Applying HSG48 taxonomy: Organisational factors encompass urgent commercial pressure, bonus-driven reporting suppression, and absent PTW/contractor systems. Job factors include defective workplace layout (jammed gate forcing mixed traffic, faded markings) and co-located hazards (unlidded 200L solvents below hot work). Individual factors include Maya’s vulnerability as a 19-year-old agency starter, Dave’s normalised complacency/poor supervisory judgement, and Amir Patel’s limited tenure as a newly appointed advisor.',
        linkedElements: [3],
      },
      {
        id: 'mw-t8',
        taskNumber: 'Task 8',
        title: 'Permit-to-Work Controls for Mezzanine Hot Work',
        commandWord: 'Describe',
        marks: 9,
        prompt:
          'Describe how a four-section Permit-to-Work (PTW) system should have been operated before Raj and Ben started welding the mezzanine beam.',
        beginnerScaffold: [
          'Describe Section 1 (Issue): location, time limit, remove solvents, place extinguisher.',
          'Describe Section 2 (Receipt): Raj/Ben sign confirming precautions understood.',
          'Describe Section 3 (Clearance): confirm finished, tools cleared, fire watch done.',
          'Describe Section 4 (Cancellation): authorised officer inspects & closes permit.',
        ],
        rubricItems: [
          'Issue: Completed by authorised person (e.g., Helen/Amir) specifying mezzanine beam location & task',
          'Issue: Sets strict time window/expiry limit covering the shift',
          'Issue: Mandates precautions — relocate/seal all 200L solvent drums, clear combustibles, weld curtains',
          'Issue: Mandates serviceable fire extinguisher (foam/CO₂/powder) & trained fire watch on site',
          'Issue: Authorised person signs to confirm preparations verified before work starts',
          'Receipt: Competent contractor (Raj/Ben) signs confirming precautions understood and accepted',
          'Clearance: Raj/Ben sign after welding finishes confirming area cooled, tools cleared, fire-watch check complete',
          'Cancellation: Authorised person physically inspects mezzanine, verifies no smouldering risk, and closes permit',
          'Copy retained/displayed at point of work and central control log',
        ],
        modelAnswerBeginner:
          '1. Issue: Helen or Amir would write the exact beam location, set a shift time limit, move the 200L solvent drums away, put a checked fire extinguisher nearby, and sign off. 2. Receipt: Raj and Ben would sign confirming they understand the rules. 3. Clearance: After finishing, they sign that tools are cleared and a fire watch checked for hot sparks. 4. Cancellation: Amir inspects the beam, checks nothing is smouldering, and officially closes the ticket.',
        modelAnswerPro:
          'Issue: Authorised person defines exact scope (mezzanine beam), location, strict expiry time, hazards, and isolations—mandating removal/sealing of 200L solvent drums, fire blankets/screens, verified foam/CO₂ extinguisher, and fire watch—then signs. Receipt: Raj and Ben sign accepting controls and briefings. Clearance: Upon completion and post-work fire-watch period, contractors sign hand-back confirming tools/waste removed and site safe. Cancellation: Authorised person physically inspects for latent smouldering, records closure, removes operational holds, and archives the permit.',
        linkedElements: [3],
      },
      {
        id: 'mw-t9',
        taskNumber: 'Task 9',
        title: 'Active vs. Reactive Monitoring Breakdown',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline why Northbridge’s board pack claim of "100% safe — zero injuries" is misleading, and suggest active monitoring measures Amir Patel should introduce.',
        beginnerScaffold: [
          'Explain why zero injuries is misleading (4 near misses + Maya’s incident = reactive luck!).',
          'Suggest 5 active checks Amir can do BEFORE harm (daily bay tours, gate checks, extinguisher checks, PTW audits, agency induction tracking).',
        ],
        rubricItems: [
          '"Zero injuries" is a reactive lagging metric measuring luck rather than safe control',
          'Four prior near misses + Maya’s 3 Oct incident prove serious imminent injury risk',
          'Under-reporting from "zero lost days" bonus distorts true reactive data',
          'Active check: Routine workplace safety inspections (forklift lanes, solvent lids, pedestrian gates)',
          'Active check: Weekly/monthly firefighting equipment checks (catching missing extinguishers)',
          'Active check: Safety sampling of PPE, hot-work permits, and contractor compliance',
          'Active check: Management safety tours involving Helen Cho and Marcus Reed visibly',
          'Active check: Tracking training/induction completion % for agency staff and contractors',
          'Active check: Periodic formal internal/external OHSMS audits',
        ],
        modelAnswerBeginner:
          'Counting zero injuries hides danger—four near misses and Maya almost getting hit prove they were just lucky while the bonus hid reports. Amir should start active checks before accidents happen: inspecting pedestrian gates and solvent lids, checking extinguishers monthly, sampling hot-work permits, doing management walkarounds, and tracking induction completion for every agency worker.',
        modelAnswerPro:
          'Relying solely on "zero injuries" (reactive lagging indicator) ignores statistical luck, bonus-induced under-reporting, and 4 preceding near misses plus Maya’s 3 Oct reversing incident. Amir Patel must institute balanced active monitoring: scheduled physical inspections (verifying gate function, floor lines, closed solvent drums), monthly fire extinguisher/equipment audits, behavioural sampling of reversing speeds and PPE, hot-work PTW audits, visible leadership safety tours, and leading KPI tracking of contractor/agency induction completion.',
        linkedElements: [4],
      },
      {
        id: 'mw-t10',
        taskNumber: 'Task 10',
        title: 'Four-Step Investigation of the 12 Nov Flash Fire',
        commandWord: 'Describe',
        marks: 9,
        prompt:
          'Describe the four-step HSG245 investigation Amir Patel should conduct following the 12 November flash fire, distinguishing immediate causes from root causes.',
        beginnerScaffold: [
          'Step 1 Gather info: preserve scene, interview Ben/Raj/Dave/Marcus, pull logs.',
          'Step 2 Analyse: Immediate = sparks hitting open solvent; Root = rushed hiring, no PTW, missing extinguisher, outdated 2020 policy.',
          'Step 3 Identify controls & Step 4 Plan SMART remedial actions.',
        ],
        rubricItems: [
          'Step 1 Gather: Preserve mezzanine/drum scene, photos, CCTV; check injured Ben’s welfare first',
          'Step 1 Gather: Non-punitive private interviews with Raj, Ben, Helen, Dave, and Marcus',
          'Step 1 Gather: Review 2020 H&S policy, extinguisher service log, hiring emails, prior near-miss notes',
          'Step 2 Analyse: Build chronological timeline of events leading to 14:15 flash fire',
          'Step 2 Analyse (Immediate): Sparks contacting unlidded 200L degreasing solvent drums',
          'Step 2 Analyse (Root): Rushed verbal contractor hire, absent PTW/induction, missing extinguisher replacement, outdated policy',
          'Step 3 Identify controls: Segregated flammable store, PTW procedure, contractor vetting, fixed extinguisher spare pool',
          'Step 4 Plan remedial actions: SMART owners, deadlines, review dates & Prohibition Notice compliance',
          'Rejects Marcus’s request to "just blame the contractor" — non-punitive learning focus',
        ],
        modelAnswerBeginner:
          '1. Gather: Freeze the scene, ensure Ben gets care, interview Raj, Helen, Dave, and Marcus without blame, and collect the 2020 policy and extinguisher log. 2. Analyse: Immediate cause = sparks landing in open solvent drums; Root causes = Marcus rushing verbal hiring, no permit, unreplaced extinguisher, and weak safety culture. 3. Identify fixes: fireproof solvent store, strict PTW, contractor vetting. 4. Action plan: assign owners and dates to satisfy inspectors.',
        modelAnswerPro:
          'Apply HSG245 four steps rejecting Marcus’s blame directive: (1) Gather info — preserve physical scene/drums/CCTV, conduct prompt non-punitive interviews with Raj, Ben, Helen, Dave, and Marcus, review 2020 policy, extinguisher servicing logs, and verbal hire records. (2) Analyse — sequence timeline separating Immediate cause (grinding sparks igniting unlidded 200L solvent vapours) from Root causes (absent contractor pre-qualification, missing PTW/induction, failure to replace serviced extinguisher, invalid policy, commercial pressure). (3) Identify ERICPD controls (flammable store, PTW, vetting). (4) Plan SMART remedial actions with owners, deadlines, and verification.',
        linkedElements: [4],
      },
      {
        id: 'mw-t11',
        taskNumber: 'Task 11',
        title: 'Case for Commissioning an External Audit',
        commandWord: 'Justify',
        marks: 8,
        prompt:
          'Justify why Northbridge should commission an independent external safety audit rather than letting Marcus Reed audit his own site.',
        beginnerScaffold: [
          'Explain Marcus’s conflict of interest ("blame contractor / 100% safe").',
          'Show benefits of fresh independent eyes, ISO 45001 credibility, and winning back clients after losing the £480k contract.',
        ],
        rubricItems: [
          'Marcus has severe conflict of interest / confirmation bias ("blame contractor" mentality)',
          'Internal staff (Amir/Helen) may feel intimidated challenging senior director Marcus',
          'External auditor provides impartial, objective assessment free of internal politics',
          'Triangulates all 3 evidence streams (documents, honest night-shift interviews, observations)',
          'Challenges normalised bad habits (jammed gate, bonus suppression, outdated 2020 policy)',
          'Brings cross-industry expertise & ISO 45001 best-practice benchmarking',
          'Provides credible independent report to satisfy inspectors after Prohibition Notice',
          'Rebuilds client trust and commercial reputation following lost £480k contract',
        ],
        modelAnswerBeginner:
          'Marcus cannot fairly audit himself because he wants to blame RapidWeld and hide safety gaps—and staff like Amir may feel scared to challenge him. An independent external auditor gives an honest look across paperwork, night-shift interviews, and real conditions. Their unbiased report satisfies inspectors and helps win back nervous customers after losing the £480,000 contract.',
        modelAnswerPro:
          'Self-auditing by Marcus introduces fatal confirmation bias and conflicts of interest, while newly appointed Amir lacks independent authority over senior directors. An external auditor delivers impartial triangulation (documents, confidential night-shift interviews, physical observations), exposes normalised failures (jammed gate, bonus suppression), benchmarks against ISO 45001/HSG136, satisfies regulatory scrutiny post-Prohibition Notice, and rebuilds commercial confidence with automotive clients following the lost £480,000 contract.',
        linkedElements: [2, 4],
      },
    ],
    closingInterviewQuestions: [
      {
        id: 'mw-ci-1',
        question: 'In your own words, why did you say the "zero lost days" bonus harmed safety culture?',
        focusArea: 'Task 6 · Safety Culture',
        verifierExpectation: 'Learner explains naturally that rewarding zero injuries discourages workers like Maya from reporting near misses—hiding real dangers from management.',
        sampleAnswer: 'Tying bonuses to zero lost days creates peer pressure to stay silent. When Maya was nearly hit by a reversing forklift, supervisor Dave told her not to log it so the team would not lose pay. That hid four earlier near misses and left management blind right up until Ben suffered severe burns.',
      },
      {
        id: 'mw-ci-2',
        question: 'Explain why you refused to accept Marcus’s claim that insurance covers all accident losses.',
        focusArea: 'Task 2 · Cost Iceberg',
        verifierExpectation: 'Learner cites uninsured losses from the scenario such as the £480k cancelled contract, 4 days downtime, criminal fines, and investigation time.',
        sampleAnswer: 'Insurance only covers a small fraction of direct losses, like an injury claim or damaged equipment repairs. It will never pay criminal fines, the £480,000 cancelled automotive contract, four days of stopped production, staff retraining, or damaged reputation with future clients.',
      },
      {
        id: 'mw-ci-3',
        question: 'If you could install ONLY one fix first on the mezzanine beam welding task, which section of the Permit-to-Work stops the fire?',
        focusArea: 'Task 8 · Permit-to-Work',
        verifierExpectation: 'Learner points to Section 1 (Issue) requiring relocation of open 200L solvent drums and placement of a verified fire extinguisher before signing.',
        sampleAnswer: 'Section 1 (Issue) stops the fire before work even starts, because the authorising manager must physically verify that all three unlidded 200L solvent drums are moved away, a serviced extinguisher is placed next to the job, and a fire watch is assigned before signing.',
      },
      {
        id: 'mw-ci-4',
        question: 'What pre-qualification checks should Marcus have completed before letting RapidWeld enter the gate?',
        focusArea: 'Task 4 · Contractor Management',
        verifierExpectation: 'Learner names policy, insurance, accident record, competence/training certificates, and task-specific RAMS.',
        sampleAnswer: 'Before RapidWeld stepped on site, Marcus should have checked their written H&S policy, public liability insurance, recent accident/enforcement history, welder competence cards, and reviewed their hot-work RAMS—followed by a mandatory 07:30 site induction for Raj and Ben.',
      },
      {
        id: 'mw-ci-5',
        question: 'Why did you recommend an independent external auditor instead of letting Amir or Marcus audit the site?',
        focusArea: 'Task 11 · Independent Audit',
        verifierExpectation: 'Learner identifies conflict of interest, fear of challenging senior management, and impartial triangulation.',
        sampleAnswer: 'Marcus has a conflict of interest because he wants to blame the contractor and downplay lapses, while Amir is newly appointed and may hesitate to confront senior leadership. An external auditor delivers honest triangulation across documents, private night-shift interviews, and physical site inspections.',
      },
    ],
  },

  // ================= SCENARIO 2: COMMERCIAL CONSTRUCTION & SCAFFOLDING SITE =================
  {
    id: 'scen-commercial-construction',
    title: 'Apex Commercial Tower Construction Project (HarbourView Site)',
    sector: 'Apex Commercial Tower Construction Project',
    difficulty: 'Exam Challenge',
    durationMinutes: 1440,
    totalMarks: 100,
    scenarioParagraphs: [
      'CrestBuild Contractors is constructing a four-storey commercial retail plaza employing 80 workers, including 25 sub-contracted bricklayers and steel fixers. Project Director Claire Bennett holds overall authority, with Site Manager Tom Walsh running daily works. A senior client director praised CrestBuild last year for fast schedules, and Claire rewards Tom with a quarterly completion bonus whenever milestones finish early. CrestBuild’s H&S Policy states "safety is paramount" under an objective reading "We aim to keep everyone safe," with no measurable targets, dates, or named departmental accountabilities.',
      'External perimeter tube-and-fitting scaffolding along the north elevation was erected three weeks ago by Apex Scaffolding. Heavy Atlantic gales struck the town overnight on 18 October, twisting two upper tie-points and loosening a section of toe board. No competent scaffold inspection has been completed since handover three weeks ago—exceeding the 7-day rule. On 19 October at 08:10, Site Manager Tom told young labourer Owen (aged 18, started two days ago) to "nip up the north scaffold and shift bricks down before the client walks past at nine." Owen was not given edge-protection briefing, a harness, or a task-specific induction.',
      'Sub-contracted steel fixers work beneath the north scaffold without overhead brick-guards or exclusion netting. Two months earlier, a loose hammer fell from the second lift and smashed a skylight beside a groundworker; Tom told everyone "nobody bled, so forget the paperwork." Meanwhile, the site welfare cabin has cold tap water only, no soap or paper towels, and workers eat lunch sitting on dusty mortar pallets. Last week a sub-contractor refused to use a frayed 230V extension lead in puddles; Tom warned him, "Stop whining or I’ll hire another crew tomorrow."',
      'At 08:40 on 19 October, a loose mortar tub kicked off the north scaffold top lift where the toe board was missing, striking steel fixer Nina on the shoulder and causing a serious collarbone fracture. Emergency response stalled because the site’s sole qualified first-aider was away on holiday with no deputy cover, and the first-aid box was locked inside Tom’s car. Regulators served an Improvement Notice requiring formal OHSMS auditing and updated policy governance within 28 days.',
    ],
    scenarioText: '',
    tasks: [
      {
        id: 'cc-t1',
        taskNumber: 'Task 1',
        title: 'Legal & Moral Consequences for CrestBuild',
        commandWord: 'Outline',
        marks: 10,
        prompt:
          'Outline the moral, legal, and financial implications of the 19 October falling-object incident for CrestBuild Contractors.',
        beginnerScaffold: [
          'Moral: Nina’s serious fractured collarbone and trauma; Owen’s exposure at 18 yrs.',
          'Legal: Improvement Notice issued, breached scaffold inspection & worker protection rules.',
          'Financial: Site delay, client walk-past damage, fines, Nina’s civil claim.',
        ],
        rubricItems: [
          'Moral: Severe fracture suffered by Nina and distress to her family',
          'Moral: Exposing inexperienced 18-year-old Owen to storm-damaged scaffold',
          'Moral: Eroding worker dignity via poor welfare (cold tap, no soap, pallet lunches)',
          'Legal: Improvement Notice already served requiring 28-day overhaul',
          'Legal: Retaliation threat against sub-contractor reporting frayed 230V lead breaches ILO C155',
          'Legal: Breach of Work at Height / 7-day scaffold inspection duties',
          'Legal: Potential prosecution, fines, and civil claim by Nina',
          'Financial: Project schedule delays threatening early-completion bonus/client penalties',
          'Financial: Investigation, legal defence, and external audit expenses',
          'Financial: Reputational harm hurting future commercial retail tenders',
        ],
        modelAnswerBeginner:
          'Morally, Nina suffered a broken collarbone and 18-year-old Owen was put on a storm-damaged scaffold. Legally, inspectors already served a 28-day Improvement Notice and Tom broke worker-protection rights when threatening the electrician. Financially, delays, fines, compensation claims, and a damaged reputation cost far more than rushing the morning deadline.',
        modelAnswerPro:
          'Morally, CrestBuild failed its duty of care causing Nina’s serious fracture while exposing 18-year-old starter Owen and denying basic welfare hygiene. Legally, regulators served an Improvement Notice citing systemic OSH failure, adding exposure to prosecution, civil claims, and ILO C155 Art. 19 retaliation breaches (threatening the worker who flagged the frayed 230V lead). Financially, stoppages, client reputational loss during the 09:00 inspection, uninsured investigation/audit costs, and increased premiums threaten future tenders.',
        linkedElements: [1],
      },
      {
        id: 'cc-t2',
        taskNumber: 'Task 2',
        title: 'Direct vs. Indirect Costs of Poor Site Safety',
        commandWord: 'Identify',
        marks: 9,
        prompt:
          'Identify NINE financial costs (mixing insured and uninsured) CrestBuild faces after Nina’s injury and the Improvement Notice.',
        beginnerScaffold: [
          'Include 2 insured costs (Nina’s compensation, skylight repair) + 7 uninsured costs (fines, 28-day audit, delays, retraining, admin time, reputation, higher premiums).',
        ],
        rubricItems: [
          'Insured Direct: Employer/public liability compensation payout to Nina',
          'Insured Direct: Repair of previously smashed skylight (if insured)',
          'Uninsured Direct: Potential criminal fines & regulatory fees',
          'Uninsured Direct: First-aid consumables and emergency transport costs',
          'Uninsured Indirect: Work stoppage / schedule slippage during investigation',
          'Uninsured Indirect: Cost of commissioning mandatory OHSMS audit within 28 days',
          'Uninsured Indirect: Hiring and training temporary replacement steel fixer',
          'Uninsured Indirect: Management time spent responding to Improvement Notice',
          'Uninsured Indirect: Higher future insurance premiums & lost retail client bids',
        ],
        modelAnswerBeginner:
          'Insured costs may cover Nina’s injury claim and physical glass repairs. Uninsured costs paid straight by CrestBuild include fines, ambulance/first-aid supplies, lost construction hours, hiring a replacement steel fixer, Tom and Claire’s admin time answering inspectors, paying for the 28-day audit, lost retail bids, and higher insurance premiums next year.',
        modelAnswerPro:
          'Insured direct losses cover liability compensation to Nina and insured property repair. Substantially greater uninsured losses comprise direct fines/legal fees and indirect operational costs: programme slippage, hiring/inducting replacement labour, emergency welfare upgrades, mandatory 28-day OHSMS auditing, management investigation time, commercial reputational damage impacting retail plaza tenders, and elevated subsequent premiums.',
        linkedElements: [1],
      },
      {
        id: 'cc-t3',
        taskNumber: 'Task 3',
        title: 'Worker Rights & Retaliation Under ILO C155',
        commandWord: 'Explain',
        marks: 9,
        prompt:
          'Explain how Site Manager Tom Walsh violated worker rights and duties under ILO Convention C155 when dealing with the frayed 230V lead and the falling hammer.',
        beginnerScaffold: [
          'Explain why threatening to fire the sub-contractor breaks imminent-danger protection.',
          'Explain why dismissing the falling hammer hid crucial hazard reports.',
          'Mention employer duty to supply safe electrical tools and warm washing welfare.',
        ],
        rubricItems: [
          'Workers hold the right to remove themselves from imminent serious danger (230V in puddles)',
          'Tom threatening "hire another crew tomorrow" is unlawful retaliation / undue consequence',
          'Worker fulfilled Art. 19 duty by refusing/reporting faulty lead',
          'Employer failed Art. 16 duty to maintain safe equipment/electrical supply',
          'Dismissing the falling hammer ("nobody bled") discouraged mandatory near-miss reporting',
          'Workers have a right to consultation and safe work systems without fear',
          'Failed duty to ensure welfare hygiene (cold tap only, no soap, dusty pallet meals)',
          'Sub-contractors receive equal protection under shared-workplace Art. 17 duties',
          'Failure to provide adequate training/briefing for young worker Owen',
        ],
        modelAnswerBeginner:
          'The worker did the exact right thing by refusing to touch a frayed 230V lead in puddles. Tom broke ILO C155 by threatening to fire his crew—workers have a legal right to step away from deadly danger without being punished. Saying "nobody bled" after the hammer fell also stopped workers reporting future dangers.',
        modelAnswerPro:
          'The sub-contractor properly discharged ILO C155 Art. 19 by reporting imminent electrocution danger (frayed 230V cable in puddles). Tom’s threat to dismiss the crew constitutes prohibited retaliation against removal from imminent serious danger (Art. 13 / R164). Equally, dismissing the hammer drop suppressed reporting duties, while Art. 16 & 17 violations extended to defective site equipment, missing hot-water hygiene welfare, and unbriefed young worker deployment.',
        linkedElements: [1],
      },
      {
        id: 'cc-t4',
        taskNumber: 'Task 4',
        title: 'Critique of CrestBuild’s Health & Safety Policy Objectives',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline why CrestBuild’s objective "We aim to keep everyone safe" fails SMART criteria, and rewrite TWO SMART objectives tailored to this site.',
        beginnerScaffold: [
          'Check S, M, A, R, T on "keep everyone safe" (no target, no number, no date!).',
          'Write Objective 1 on 7-day scaffold inspections + Objective 2 on first-aid cover or welfare.',
        ],
        rubricItems: [
          'Not Specific: fails to name actual hazards (scaffolds, falling objects, 230V leads)',
          'Not Measurable: no numeric count, %, or audit metric to track progress',
          'Not Achievable/Reasonable check: cannot evaluate resource or budget adequacy',
          'Not Time-bound: contains no target completion date or milestone',
          'Policy also lacks named departmental accountabilities (fails Organisation section)',
          'SMART Obj 1 Specific/Measurable: e.g., 100% of scaffolds inspected every 7 days & after gales',
          'SMART Obj 1 Time-bound: e.g., implemented immediately / tracked weekly by 30 Nov',
          'SMART Obj 2 Specific/Measurable: e.g., 2 deputy first-aiders trained & unlocked kit stationed in cabin',
          'SMART Obj 2 Time-bound: concrete completion deadline within 28-day Improvement Notice',
        ],
        modelAnswerBeginner:
          '"Keep everyone safe" is just a wish—it isn’t Specific (no mention of scaffolds), Measurable (no number), or Time-bound (no deadline). Better SMART objectives: (1) Complete 100% of 7-day and post-storm scaffold inspections by Apex Scaffolding starting this week. (2) Train 2 backup first-aiders and mount an unlocked kit inside the welfare cabin by 16 November.',
        modelAnswerPro:
          'The slogan fails SMART criteria: un-Specific (omits height/electrical risks), un-Measurable (zero KPI), un-verifiable for Achievable/Reasonable resourcing, and un-Time-bound. Additionally, missing departmental accountabilities weaken Part 2 (Organisation). SMART replacements: (1) "Achieve 100% compliance with 7-day and post-gale competent scaffold inspections logged in Site Register by 15 November." (2) "Qualify 2 deputy first-aiders and install unlocked cabin kit within 21 days (inside 28-day Notice)."',
        linkedElements: [2],
      },
      {
        id: 'cc-t5',
        taskNumber: 'Task 5',
        title: 'PDCA Breakdown Across the Construction Site',
        commandWord: 'Describe',
        marks: 10,
        prompt:
          'Describe how CrestBuild failed at each stage of the Plan–Do–Check–Act (PDCA) cycle leading up to 19 October.',
        beginnerScaffold: [
          'Plan: vague slogan policy, no scaffold post-storm rule, no deputy first-aid plan.',
          'Do: sent Owen up unbriefed, no brick-guards, locked kit in car, poor welfare.',
          'Check: skipped 7-day scaffold checks, ignored hammer drop.',
          'Act: didn’t fix welfare or update controls after warning signs.',
        ],
        rubricItems: [
          'Plan: Policy uses vague slogan without SMART objectives or named roles',
          'Plan: No storm-weather scaffold inspection or holiday deputy first-aid plan',
          'Do: Sent 18-year-old Owen up north scaffold without training, induction, or edge briefing',
          'Do: Steel fixers placed underneath with no brick-guards or exclusion zone',
          'Do: First-aid kit locked inside car; welfare cabin lacks soap/hot water',
          'Check: Failed mandatory 7-day scaffold inspection for 3 weeks & post-gale check',
          'Check: Dismissed previous falling-hammer near miss without investigation',
          'Act: Failed to correct repeated defective 230V leads or Tom’s bonus-driven behaviour',
          'Act: No management review by Claire Bennett verifying safe site governance',
          'Continual improvement stalled until external Improvement Notice forced intervention',
        ],
        modelAnswerBeginner:
          'Plan failed with a vague policy and no storm or first-aid backup plan. Do failed by putting 18-year-old Owen on a damaged scaffold without guards beneath and locking the first-aid kit in a car. Check failed by skipping scaffold inspections for 3 weeks and ignoring the falling hammer. Act failed because nobody fixed bad leads or Tom’s bonus culture.',
        modelAnswerPro:
          'Plan: Deficient policy lacking SMART objectives/accountabilities and absent contingency planning (storm inspections, first-aid holiday cover). Do: Operational breakdowns including deploying uninducted young worker Owen, omitting brick-guards/exclusion zones beneath scaffold, locking kits in Tom’s car, and substandard welfare. Check: Total omission of 7-day/post-gale scaffold inspections and failure to investigate the hammer near miss. Act: Zero management review by Claire Bennett, leaving unsafe electrical/bonus practices uncorrected until regulatory Improvement Notice.',
        linkedElements: [2],
      },
      {
        id: 'cc-t6',
        taskNumber: 'Task 6',
        title: 'Negative Safety Culture & Bonus Distortion',
        commandWord: 'Explain',
        marks: 9,
        prompt:
          'Explain how Claire Bennett’s early-completion bonus and Tom Walsh’s management style created a poor safety culture.',
        beginnerScaffold: [
          'Link early-finish bonus → rushing Owen onto uninspected north scaffold before 09:00.',
          'Link Tom’s threats ("hire another crew") & laughing off the hammer → fear/silence culture.',
        ],
        rubricItems: [
          'Early-completion bonus rewards speed over safety compliance',
          'Image/client anxiety ("before client walks past at 9") pushed Tom to rush Owen',
          'Fear & intimidation: threatening to fire crew for refusing frayed 230V lead',
          'Normalisation of risk: ignoring 3-week scaffold inspection lapse',
          'Suppression of reporting: dismissing hammer fall ("nobody bled, forget paperwork")',
          'Lack of visible positive leadership from Project Director Claire Bennett',
          'Poor welfare conditions signal low respect/value for workers',
          'Resulting culture encourages shortcuts and silence instead of teamwork',
          'Direct causal link between cultural pressure and Nina’s fractured collarbone',
        ],
        modelAnswerBeginner:
          'Claire’s bonus pays Tom for finishing fast, not safe—so when the client planned a 9am visit, Tom rushed Owen straight onto a storm-damaged scaffold. Tom also bullied workers who raised electrical hazards and laughed off a dropped hammer, creating fear and silence across the site until Nina was seriously hurt.',
        modelAnswerPro:
          'Claire’s milestone bonus aligns financial reward purely with schedule speed, encouraging Tom to gamble safety for appearance ("before client walks past at nine"). Tom compounds this through coercive leadership—threatening crew dismissal for reporting frayed 230V cables and suppressing hammer near-miss reports. Substandard welfare reinforces perceived worker expendability, driving under-reporting, normalised deviance, and Nina’s preventable injury.',
        linkedElements: [3],
      },
      {
        id: 'cc-t7',
        taskNumber: 'Task 7',
        title: 'Protecting Young Workers & Human Factors',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline specific reasons 18-year-old Owen required extra protection on 19 October, referencing Individual, Job, and Organisational factors.',
        beginnerScaffold: [
          'Individual: aged 18, only day 2 on site, limited hazard awareness.',
          'Job: storm-twisted scaffold, loose toe board, shifting heavy bricks at height.',
          'Organisational: zero induction, rushed order before 09:00.',
        ],
        rubricItems: [
          'Individual: Only 18 years old — developing judgement & susceptibility to peer pressure',
          'Individual: Only started 2 days ago — unfamiliar with site layout & scaffold rules',
          'Individual: Eagerness to please manager Tom makes refusing unsafe orders harder',
          'Job: Storm-twisted ties & loose toe board create collapse/fall-object danger',
          'Job: Shifting heavy bricks manually on elevated scaffold poses fall/TILE risks',
          'Job: Zero brick-guards or exclusion zone below for steel fixers',
          'Organisational: No task-specific induction or edge-protection training given',
          'Organisational: No close competent supervision of young starter',
          'Organisational: Unrealistic rush before 09:00 client walk-past',
        ],
        modelAnswerBeginner:
          'Owen was only 18 and on his second day, making him inexperienced and reluctant to say no to the site manager. The job itself was dangerous—moving bricks on a storm-twisted scaffold with a loose toe board. Organisationally, Tom gave him zero induction, zero training, and rushed him before the 9am client visit.',
        modelAnswerPro:
          'Young-person risk profile across HSG48 factors: Individual — aged 18, day 2 tenure, limited hazard perception, high vulnerability to authority pressure. Job — elevated manual brick handling atop storm-damaged scaffold lacking intact toe boards and lower brick-guards. Organisational — absence of task-specific induction, competence verification, dedicated supervision, and acute schedule pressure prior to the 09:00 client visit.',
        linkedElements: [3],
      },
      {
        id: 'cc-t8',
        taskNumber: 'Task 8',
        title: 'Applying ERICPD to Falling Objects from Scaffolding',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline how the ERICPD hierarchy of control should be applied to prevent objects falling from the north scaffold onto steel fixers below.',
        beginnerScaffold: [
          'Eliminate/Reduce: hoist bricks only when clear; lower brick-stack height.',
          'Isolate: intact toe boards, brick-guards, fan/debris netting, fenced exclusion zone.',
          'Control: 7-day + post-storm inspections, tool lanyards.',
          'PPE & Discipline: EN 397 hard hats, active enforcement.',
        ],
        rubricItems: [
          'Eliminate: Avoid simultaneous work directly beneath overhead brick shifting',
          'Eliminate: Lift/move pallets via mechanical hoist/crane during off-peak clear windows',
          'Reduce: Limit mortar/brick load stacked on scaffold lift below toe-board height',
          'Isolate: Repair twisted ties and fit complete intact toe boards + brick-guards',
          'Isolate: Erect debris/catch netting or protective fan above walkway',
          'Isolate: Fence rigid ground-level exclusion zone keeping steel fixers out',
          'Control: Competent 7-day and post-storm scaffold inspections with green/red Scafftag',
          'Control: Tool lanyards for hand tools & pre-shift toolbox talks',
          'PPE & Discipline: Mandatory EN 397 hard hats (last resort) + active supervision',
        ],
        modelAnswerBeginner:
          'Eliminate working directly below brick shifting; Reduce stack heights; Isolate with intact toe boards, brick-guards, debris netting, and fenced ground exclusion zones; Control with 7-day/post-storm inspections, Scafftags, and tool lanyards; issue EN 397 hard hats (PPE) as a last resort; and supervise fairly (Discipline).',
        modelAnswerPro:
          'Eliminate: Re-sequence tasks so steel fixers do not work directly beneath overhead brick movements. Reduce: Restrict brick/mortar volume below toe-board height; deploy enclosed hoists. Isolate: Repair twisted ties, reinstate full toe boards/brick-guards, install debris fans/netting, and barricade exclusion zones. Control: Enforce 7-day and post-gale inspections with Scafftag status, tool tethering, and briefings. PPE: Mandatory EN 397 safety helmets. Discipline: Active non-tolerant supervision against bypassing exclusion zones.',
        linkedElements: [3],
      },
      {
        id: 'cc-t9',
        taskNumber: 'Task 9',
        title: 'First-Aid Needs Assessment Deficiencies',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline why CrestBuild’s first-aid arrangements failed on 19 October and identify factors required in a proper First-Aid Needs Assessment.',
        beginnerScaffold: [
          'Failed: Only 1 first-aider (on holiday, zero backup), kit locked inside Tom’s car!',
          'Factors: 80 workers, high-risk construction, sub-contractors, multiple lifts/storeys, leave cover.',
        ],
        rubricItems: [
          'Sole first-aider on holiday with zero deputy/absence cover',
          'First-aid box locked inside Tom’s car — inaccessible during emergency',
          'Failure to preserve life / prevent deterioration / promote recovery (3 Ps)',
          'Needs factor: High-hazard sector (construction, scaffolds, steel fixing, 230V tools)',
          'Needs factor: Large workforce (80 workers including 25 sub-contractors)',
          'Needs factor: Multi-storey layout (4 storeys needing kits/access across levels)',
          'Needs factor: Holiday, sickness, and shift absence cover',
          'Needs factor: Distance/response time from nearest hospital/ambulance',
          'Needs factor: History of past incidents (falling hammer) & clear green signage',
        ],
        modelAnswerBeginner:
          'First aid stalled because the only trained person was on holiday with no backup and the kit was locked inside Tom’s car. A proper assessment for 80 high-risk construction workers across 4 floors needs multiple trained first-aiders (covering holidays), unlocked green-signed kits on site, and checks on ambulance response time.',
        modelAnswerPro:
          'Emergency care failed the 3 Ps (Preserve life, Prevent deterioration, Promote recovery): single first-aider lacked holiday cover, and locking supplies in Tom’s car made treatment inaccessible. A suitable First-Aid Needs Assessment must evaluate: high-hazard construction profile (height/electricity), headcount (80 including 25 sub-contractors), 4-storey spatial dispersion, leave/sickness cover, distance to emergency services, historical injuries/near misses, and visible green safe-condition signage.',
        linkedElements: [3],
      },
      {
        id: 'cc-t10',
        taskNumber: 'Task 10',
        title: 'Monitoring Programme to Satisfy the Improvement Notice',
        commandWord: 'Identify',
        marks: 9,
        prompt:
          'Identify FIVE active and FOUR reactive monitoring measures CrestBuild must introduce to satisfy regulators.',
        beginnerScaffold: [
          '5 Active (before harm): 7-day scaffold checks, electrical lead/RCD checks, welfare checks, induction audit, leadership tours.',
          '4 Reactive (after event): near-miss log (hammers!), injury rates, enforcement notices, sickness absence.',
        ],
        rubricItems: [
          'Active 1: Formal 7-day & post-storm scaffold inspections by competent scaffolder',
          'Active 2: Daily pre-use visual checks of 110V/230V leads, RCD test buttons & PAT register',
          'Active 3: Weekly site welfare inspections (hot water, soap, clean eating room)',
          'Active 4: Tracking % of workers & sub-contractors completing full site inductions',
          'Active 5: Unannounced management safety tours & behavioural sampling of hard hats/exclusion zones',
          'Reactive 1: Formal near-miss & falling-object reporting log (catching dropped hammers)',
          'Reactive 2: Lost-time & reportable injury statistics (including Nina’s fracture)',
          'Reactive 3: Tracking Improvement Notices and client/regulator complaints',
          'Reactive 4: Monitoring work-related sickness absence & occupational ill-health',
        ],
        modelAnswerBeginner:
          'Active checks: (1) 7-day/post-storm scaffold inspections, (2) electrical cable/RCD tests, (3) welfare hygiene checks, (4) tracking induction completion, (5) safety tours. Reactive tracking: (1) near-miss log (like dropped hammers), (2) injury stats, (3) enforcement notices, (4) sickness absence.',
        modelAnswerPro:
          'Active (Leading): (1) Competent 7-day & post-gale scaffold inspections with Scafftag; (2) PAT/pre-use electrical & RCD testing; (3) Welfare facility hygiene audits; (4) Induction/competency tracking for all 80 staff; (5) Safety tours and PPE/exclusion-zone sampling. Reactive (Lagging): (1) Mandatory near-miss logging (dropped tools); (2) Injury/RIDDOR-style incident tracking; (3) Enforcement notice closure tracking; (4) Absence/ill-health trends.',
        linkedElements: [4],
      },
      {
        id: 'cc-t11',
        taskNumber: 'Task 11',
        title: 'Triangulating Evidence During the Mandatory 28-Day Audit',
        commandWord: 'Describe',
        marks: 8,
        prompt:
          'Describe the THREE evidence sources an external auditor should examine during CrestBuild’s mandatory 28-day OHSMS audit.',
        beginnerScaffold: [
          '1. Documents (policy, scaffold registers, training files, hammer/electrical logs).',
          '2. Interviews (privately with Owen, Nina, sub-contractor electrician, Tom, Claire).',
          '3. Direct observations (inspect north scaffold, welfare cabin, first-aid box, leads).',
        ],
        rubricItems: [
          'Documents: Review H&S policy for SMART objectives and named accountabilities',
          'Documents: Check Apex Scaffolding handover & 7-day/post-gale inspection records',
          'Documents: Inspect induction logs (Owen), PAT records, first-aid certificates, and near-miss register',
          'Interviews: Confidential talks with Owen & sub-contractors to expose fear/bonus pressure',
          'Interviews: Question Claire Bennett & Tom Walsh on resource allocation and bonus rules',
          'Observations: Physically inspect north scaffold ties, toe boards, brick-guards & exclusion zones',
          'Observations: Check welfare cabin (soap/hot water/eating space) and unlocked first-aid box',
          'Observations: Observe electrical distribution (110V CTE / RCD) & live safe behaviour',
        ],
        modelAnswerBeginner:
          '1. Documents: check the vague policy, scaffold inspection logs, Owen’s missing induction, PAT records, and near-miss logs. 2. Interviews: speak privately with Owen, sub-contractors, Tom, and Claire to uncover threats and bonus pressure. 3. Observations: walk the north scaffold, check brick-guards, inspect the cold welfare sink, and verify unlocked first-aid kits.',
        modelAnswerPro:
          'Objective audit triangulation covers: (1) Documentation — Policy/SMART objectives, Apex handover & 7-day scaffold registers, Owen’s induction file, PAT/RCD logs, first-aid rotas, and incident logs. (2) Interviews — Confidential discussions with sub-contractors (electrical intimidation), Owen (briefing gaps), Nina, Tom, and Claire (bonus distortion). (3) Direct Observation — Physical inspection of north scaffold ties/toe boards/brick-guards, exclusion zones, 110V/RCD electrical standards, cabin welfare hygiene, and unlocked first-aid kit accessibility.',
        linkedElements: [4],
      },
    ],
    closingInterviewQuestions: [
      {
        id: 'cc-ci-1',
        question: 'In your answer, why did you say Owen needed special protection compared to an experienced scaffolder?',
        focusArea: 'Task 7 · Young Workers',
        verifierExpectation: 'Learner explains Owen is 18 on day 2—less hazard awareness, harder to refuse manager Tom’s rushed 09:00 order.',
        sampleAnswer: 'Owen is only 18 years old and on his second day on site. He lacks experience spotting storm-damaged scaffold ties, has received zero edge-protection training or harness briefing, and feels intense pressure not to say no to Site Manager Tom before the client arrives.',
      },
      {
        id: 'cc-ci-2',
        question: 'What exact right under ILO C155 did Tom violate when threatening the crew over the frayed 230V lead?',
        focusArea: 'Task 3 · Worker Rights',
        verifierExpectation: 'Learner cites workers’ right to remove themselves from imminent serious danger without retaliation or undue consequences.',
        sampleAnswer: 'Under ILO Convention C155 Article 13 and Article 19(f), workers have the right to stop work and remove themselves from imminent serious danger—like a frayed 230V lead lying in puddles—without facing threats, dismissal, or retaliation from management.',
      },
      {
        id: 'cc-ci-3',
        question: 'Give me one SMART objective you wrote to replace CrestBuild’s slogan "We aim to keep everyone safe."',
        focusArea: 'Task 4 · SMART Objectives',
        verifierExpectation: 'Learner states a real objective containing a specific hazard, measurable %, and concrete deadline.',
        sampleAnswer: 'By 30 November, achieve 100% completion of documented 7-day and post-storm scaffold inspections by a competent person, logged digitally with zero overdue tags.',
      },
      {
        id: 'cc-ci-4',
        question: 'Apply the top two layers of ERICPD to the falling mortar tub hazard on the north scaffold.',
        focusArea: 'Task 8 · Hierarchy of Control',
        verifierExpectation: 'Learner focuses on eliminating overhead loose materials/work and reducing load height rather than jumping straight to hard hats.',
        sampleAnswer: 'Elimination comes first—avoid manual stacking of loose bricks and tubs along open upper edges by lifting banded pallets mechanically straight to the point of work. Reduce/Isolate follows by fitting solid toe boards, brick-guards, debris netting, and physical exclusion barriers beneath the lift.',
      },
      {
        id: 'cc-ci-5',
        question: 'Why did the site’s emergency response fail after Nina broke her collarbone?',
        focusArea: 'Task 9 · First Aid Needs',
        verifierExpectation: 'Learner points out sole first-aider on holiday without deputy cover and locked first-aid kit inside Tom’s car.',
        sampleAnswer: 'The site relied on a single first-aider with zero deputy cover during holidays, and locked the first-aid kit inside Tom’s personal car. A proper First-Aid Needs Assessment must cover shift patterns, holidays, high-risk construction injuries, and accessible unlocked kits in signed locations.',
      },
    ],
  },

  // ================= SCENARIO 3: CHEMICAL STORAGE & MAINTENANCE WORKSHOP =================
  {
    id: 'scen-chemical-workshop',
    title: 'Gulf Petro-Chem Maintenance & Storage Facility (Vanguard Site)',
    sector: 'Gulf Petro-Chem Maintenance & Storage Facility',
    difficulty: 'Exam Challenge',
    durationMinutes: 1440,
    totalMarks: 100,
    scenarioParagraphs: [
      'Vanguard Coatings blends industrial paints and solvents using 45 employees in a single-site blending plant and maintenance workshop. Managing Director Priya Nair delegates all safety duties verbally to Maintenance Lead Gary Stone, stating: "You’re hands-on, just keep the tanks running." There is no organisational chart (organogram) in the H&S Policy, and Priya has never reviewed accident figures or toured the chemical store in three years.',
      'Solvent drums containing toluene and xylene are stored inside an unventilated brick shed where the Local Exhaust Ventilation (LEV) fan broke down 16 months ago and has not been thoroughly examined since 2023—well past the 14-month statutory interval. Faded yellow chemical warning signs hang crooked on the outside door, while no Safety Data Sheets (SDS) are accessible inside the blending hall. Operators complain of headaches and nausea every afternoon; Gary handed out loose paper dust masks and told them to "open the roller door when it smells strong."',
      'On 5 December, external pipe-fitters "FlowFix Ltd" arrived to replace a corroded solvent transfer valve inside the pump pit. FlowFix was never asked for RAMS, competence certificates, or confined-space rescue equipment. Gary issued no Permit-to-Work and did not isolate or Lock-Out / Tag-Out (LOTO) the upstream electric transfer pump. At 11:20, FlowFix technician Sam descended into the pump pit alone with a non-intrinsically safe torch; residual toluene vapours overwhelmed him and he collapsed unconscious. Colleague Leo rushed into the pit without Breathing Apparatus to grab Sam and also collapsed before emergency services arrived.',
      'Both Sam and Leo were rescued alive by firefighters in full Breathing Apparatus and hospitalised with severe acute solvent toxicity. During subsequent enquiries, investigators found two previous fainting near misses from March and July had been erased from the whiteboard so "head office wouldn’t ask awkward questions." A formal external audit was ordered alongside a Prohibition Notice closing the pump pit indefinitely.',
    ],
    scenarioText: '',
    tasks: [
      {
        id: 'cw-t1',
        taskNumber: 'Task 1',
        title: 'Duties Failed by Managing Director Priya Nair',
        commandWord: 'Outline',
        marks: 10,
        prompt:
          'Outline how Managing Director Priya Nair failed her moral, legal, and organisational responsibilities at Vanguard Coatings.',
        beginnerScaffold: [
          'Cannot dump all safety verbally on Gary without training, budget, or organogram.',
          'Never toured store or reviewed stats in 3 years — zero leadership.',
          'Legal breach (Prohibition Notice, 2 hospitalisations) & moral harm to Sam/Leo.',
        ],
        rubricItems: [
          'Moral: Two contractors (Sam & Leo) suffered near-fatal acute solvent collapse',
          'Moral: Blending operators suffered recurring afternoon headaches & nausea',
          'Cannot abdicate accountability via vague verbal delegation ("keep tanks running")',
          'No organogram or defined H&S responsibilities in Policy Part 2 (Organisation)',
          'Zero visible leadership: no site tour or accident review in 3 years',
          'Failed to resource broken LEV fan for 16 months',
          'Legal: Prohibition Notice shutting pump pit & breach of ILO C155 Art. 16/17',
          'Legal: Exposure to prosecution, fines, and civil claims from FlowFix staff',
          'Financial: Indefinite pit closure, lost paint blending output, legal/audit costs',
          'Systemic tolerance of whiteboard erasure hiding March/July fainting events',
        ],
        modelAnswerBeginner:
          'Priya cannot push all safety onto Gary verbally with zero written job chart—top bosses remain accountable. She ignored the store for 3 years, left the LEV fan broken for 16 months, and never checked safety stats while staff got daily headaches. Now Sam and Leo are hospitalised, the pump pit is shut down, and Vanguard faces major fines and lost production.',
        modelAnswerPro:
          'Priya Nair breached top-level executive duties under ILO C155 and ISO 45001 Cl. 5.1/5.3. Accountability cannot be abdicated verbally to Gary Stone without formal Organisation roles, competence, and budget. Three years of zero tours or performance review left a broken LEV (16 months), absent SDS, erased fainting reports, and an unresourced pump pit—culminating in acute near-fatal hospitalisation of Sam and Leo, an indefinite Prohibition Notice, prosecution exposure, and major financial downtime.',
        linkedElements: [1, 2],
      },
      {
        id: 'cw-t2',
        taskNumber: 'Task 2',
        title: 'Insured vs. Uninsured Costs of the Pump Pit Incident',
        commandWord: 'Identify',
        marks: 9,
        prompt:
          'Identify NINE financial losses (distinguishing insured and uninsured) Vanguard Coatings faces after the 5 December incident.',
        beginnerScaffold: [
          'Separate insured payouts (civil liability claims if covered) from uninsured bills (fines, pit shutdown, repairs to LEV, investigation, client delays, reputation, premiums).',
        ],
        rubricItems: [
          'Insured Direct: Liability compensation claims for Sam and Leo (if covered)',
          'Insured Direct: Fire/emergency structural damage (if any covered)',
          'Uninsured Direct: Criminal prosecution fines and legal defence expenses',
          'Uninsured Direct: Emergency rescue response charges / clean-up consumables',
          'Uninsured Indirect: Indefinite shutdown of pump pit halting paint blending',
          'Uninsured Indirect: Cost of replacing 16-month-broken LEV system & overdue testing',
          'Uninsured Indirect: Management & Gary’s hours consumed by investigation/enquiries',
          'Uninsured Indirect: Delayed paint deliveries & lost commercial coating contracts',
          'Uninsured Indirect: Sharply increased future insurance premiums & staff turnover',
        ],
        modelAnswerBeginner:
          'Insurance may pay liability injury claims for Sam and Leo. Vanguard pays the rest directly: fines, legal defence, clean-up, replacing the broken LEV, lost blending production during the pit closure, missed customer paint orders, investigation hours, staff quitting, and higher insurance renewal bills.',
        modelAnswerPro:
          'Insured direct cover generally addresses indemnifiable injury compensation claims for Sam and Leo. Uninsured direct losses encompass criminal fines, legal fees, and emergency consumables. Uninsured indirect losses dominate: indefinite pump-pit shutdown halting blending output, expedited LEV replacement/testing, cancelled coating contracts, internal investigation labour, forced external audit expenditure, recruitment/retention costs, reputational harm, and elevated renewal premiums.',
        linkedElements: [1],
      },
      {
        id: 'cw-t3',
        taskNumber: 'Task 3',
        title: 'Contractor Management Failures with FlowFix Ltd',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline the contractor management failures that led directly to Sam and Leo collapsing inside the pump pit.',
        beginnerScaffold: [
          'Cover Selection (no RAMS, certs, confined-space rescue capability).',
          'Cover Coordination (no SDS, no warning of toluene, no PTW, pump not isolated/LOTO).',
          'Cover Monitoring (Sam allowed to descend ALONE with unsafe torch!).',
        ],
        rubricItems: [
          'No pre-selection review of FlowFix RAMS for valve replacement inside pit',
          'No verification of confined-space entry competence or BA training certificates',
          'No confirmation of pre-arranged emergency rescue equipment/team',
          'No exchange of hazard info (toluene/xylene toxic & flammable properties; no SDS)',
          'Failed to issue confined-space / valve-breaking Permit-to-Work',
          'Failed to electrically isolate & LOTO the upstream transfer pump',
          'Allowed Sam to enter pump pit ALONE without standby attendant',
          'Permitted non-intrinsically safe torch in flammable toluene vapour zone',
          'No supervision or rescue control — Leo rushed in unprotected creating double casualty',
        ],
        modelAnswerBeginner:
          'Vanguard never checked FlowFix’s RAMS, confined-space training, or rescue gear before arrival. They never shared toluene SDS warnings, never locked out the pump, and issued no Permit-to-Work. Worse, nobody watched Sam climb down alone with an ordinary spark-risk torch—causing Leo to rush in blindly right after him.',
        modelAnswerPro:
          'Vanguard failed every contractor governance stage under ILO C155 Art. 17: Selection omitted RAMS, confined-space/BA competence verification, and rescue-team validation. Planning omitted SDS chemical hazard exchange, Permit-to-Work authorisation, electrical LOTO isolation of the transfer pump, and ATEX/intrinsically safe lighting specification. Monitoring failed completely by permitting lone pit entry without atmospheric testing or standby watch, triggering an improvised double-casualty rescue.',
        linkedElements: [1, 3],
      },
      {
        id: 'cw-t4',
        taskNumber: 'Task 4',
        title: 'Missing Organisation & Arrangements in the Policy',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline the missing components across Part 2 (Organisation) and Part 3 (Arrangements) of Vanguard’s Health & Safety Policy.',
        beginnerScaffold: [
          'Organisation: missing organogram, clear MD/Gary/Worker responsibilities, deputy cover.',
          'Arrangements: missing COSHH/SDS, LEV 14-month tests, confined spaces, PTW/LOTO, contractor rules, emergencies.',
        ],
        rubricItems: [
          'Part 2: Missing organogram illustrating clear chain of accountability',
          'Part 2: Undefined statutory duties for MD Priya Nair vs. Gary Stone',
          'Part 2: Undefined worker duties and contractor liaison roles',
          'Part 2: Lack of competent safety advisor appointment/support',
          'Part 3: Missing COSHH / hazardous solvent control & SDS access procedures',
          'Part 3: Missing LEV maintenance and 14-month statutory examination schedule',
          'Part 3: Missing confined-space entry, gas testing & rescue arrangements',
          'Part 3: Missing Permit-to-Work & LOTO pump isolation procedures',
          'Part 3: Missing incident reporting/investigation rules (stopping whiteboard erasure)',
        ],
        modelAnswerBeginner:
          'Part 2 (Organisation) is missing an organogram and clear job rules showing what Priya, Gary, and operators are responsible for. Part 3 (Arrangements) is missing written how-to procedures for chemical SDS handling, 14-month LEV tests, confined-space rescue, Permit-to-Work/LOTO, contractor checks, and proper incident reporting.',
        modelAnswerPro:
          'Part 2 (Organisation) omits an organogram, documented executive accountability for Priya Nair, competency-bounded duties for Gary Stone, H&S advisor provision, and worker/contractor role clarity. Part 3 (Arrangements) lacks critical operational standards: COSHH/SDS governance, 14-month LEV thorough examination scheduling, confined-space entry/rescue protocols, PTW and LOTO isolation, contractor vetting, and auditable incident reporting.',
        linkedElements: [2],
      },
      {
        id: 'cw-t5',
        taskNumber: 'Task 5',
        title: 'Safety Culture Evidence — Whiteboard Erasure',
        commandWord: 'Explain',
        marks: 9,
        prompt:
          'Explain what erasing the March and July fainting incidents from the whiteboard reveals about Vanguard’s safety culture.',
        beginnerScaffold: [
          'Connect erasing reports → hiding truth from head office ("ask awkward questions").',
          'Explain consequence: two warning bells missed BEFORE Sam & Leo nearly died.',
          'Add executive neglect (Priya 3 years absent) & ignoring worker headaches.',
        ],
        rubricItems: [
          'Fear/defensiveness: staff hid data to avoid "awkward questions" from head office',
          'Active suppression of reactive warning signals (March & July fainting)',
          'Loss of root-cause learning — broken LEV & toxic vapour went unfixed',
          'Direct line from ignored fainting events to 5 Dec near-fatal collapses',
          'Normalised ill-health: daily afternoon headaches shrugged off ("open roller door")',
          'Paper-mask gesture signals indifference rather than proper engineering fix',
          'Executive detachment: Priya never toured or audited reports for 3 years',
          'No psychological safety or confidential reporting route for operators',
          'Systemic cover-up mindset jeopardising regulatory honesty & trust',
        ],
        modelAnswerBeginner:
          'Erasing fainting events from the whiteboard proves staff feared punishment or awkward questions from head office. Because those March and July warning bells were wiped clean, nobody fixed the broken LEV or toxic vapour—leading directly to Sam and Leo collapsing in December.',
        modelAnswerPro:
          'Erasing March and July fainting incidents demonstrates severe cultural failure: psychological unsafety and fear of headquarters scrutiny drove deliberate suppression of acute toxicological warning signals. Combined with shrugging off daily headaches, handing out paper masks, and Priya’s 3-year detachment, management severed the feedback loop needed to remediate the broken LEV—converting preventable near misses into near-fatal confined-space collapses.',
        linkedElements: [3],
      },
      {
        id: 'cw-t6',
        taskNumber: 'Task 6',
        title: 'Why Paper Dust Masks & Opening the Door Failed',
        commandWord: 'Explain',
        marks: 9,
        prompt:
          'Explain why Gary Stone’s advice to wear paper dust masks and open the roller door failed to control toluene/xylene vapour hazards.',
        beginnerScaffold: [
          'Explain paper dust masks trap SOLID dust, NOT invisible solvent vapours/gases!',
          'Explain opening a roller door gives unreliable uncontrolled airflow vs. LEV.',
          'Mention missing 14-month LEV test & need for independent Breathing Apparatus in pit.',
        ],
        rubricItems: [
          'Paper dust masks filter solid particles ONLY — zero protection against solvent vapours',
          'Loose paper masks lack proper seal or Face-Fit Testing — unfiltered air bypasses edges',
          'No organic-vapour filter cartridge / APF matched to toluene/xylene toxicity',
          'Respirators cannot protect against oxygen-deficient atmospheres inside pits',
          'Opening roller door relies on unpredictable wind/weather — does NOT capture at source',
          'Exposes passing yard workers/adjacent bays to drifting flammable vapours',
          'LEV fan was broken 16 months — failed engineering control hierarchy (Isolate)',
          'Overdue past statutory 14-month LEV thorough examination (last tested 2023)',
          'No SDS accessible to check WELs (LTEL/STEL) or correct PPE specs',
        ],
        modelAnswerBeginner:
          'Paper dust masks only stop solid dust like sawdust—they let invisible toluene fumes pass straight through! Opening a door depends on wind and pushes fumes around instead of sucking them out at source. The broken LEV fan needed repairing and testing every 14 months, and confined pits need air-supplied Breathing Apparatus.',
        modelAnswerPro:
          'Particle-filtering paper masks offer zero attenuation against organic solvent vapours (toluene/xylene), lack face-fit seals, and provide no protection against hypoxic pit atmospheres (requiring supplied-air Breathing Apparatus). Opening the roller door delivers unreliable general dilution rather than engineered source capture. Replacing/repairing the broken LEV (statutory 14-month thorough examination overdue since 2023) and referencing SDS WEL data (LTEL/STEL) are essential higher-tier ERICPD controls.',
        linkedElements: [3, 7],
      },
      {
        id: 'cw-t7',
        taskNumber: 'Task 7',
        title: 'Confined-Space Safe System of Work (SREDIM / PTW)',
        commandWord: 'Describe',
        marks: 10,
        prompt:
          'Describe the Safe System of Work and emergency rescue arrangements that should have governed FlowFix entering the pump pit.',
        beginnerScaffold: [
          'Step 1: Avoid entry if valve can be removed remotely.',
          'Step 2: PTW + Lock-Out/Tag-Out upstream pump + purge/ventilate + gas test (O₂, LEL, toluene).',
          'Step 3: Intrinsically safe (ATEX) torch + BA + standby attendant + tripod/harness rescue.',
        ],
        rubricItems: [
          'Avoid entry where reasonably practicable (remote isolation/above-ground valve relocation)',
          'Formal 4-section Confined-Space Permit-to-Work issued & signed',
          'Electrical isolation & LOTO of upstream transfer pump + draining/blanking lines',
          'Pre-entry & continuous gas testing (O₂, flammable LEL, toxic toluene vapour)',
          'Forced mechanical ventilation/purging of pit atmosphere',
          'Intrinsically safe (ATEX-rated) torch and non-sparking tools only',
          'Supplied-air Breathing Apparatus (BA) where atmosphere unsafe/unknown',
          'Dedicated competent standby person remaining outside with communications',
          'Pre-arranged rescue tripod, harness, winch & trained rescue team (no improvised entry)',
          'Briefing prohibiting untrained colleagues like Leo from rushing in unprotected',
        ],
        modelAnswerBeginner:
          'First, check if the valve can be changed without going in. If entry is needed: issue a signed Permit-to-Work, padlock the electric pump off (LOTO), drain pipes, pump fresh air in, and test gas levels. Use a spark-proof torch, Breathing Apparatus, a trained watcher at the hatch, and a rescue tripod/harness so nobody rushes in blindly like Leo.',
        modelAnswerPro:
          'First avoid entry via engineering redesign. If unavoidable: enforce 4-section Confined-Space PTW; positive electrical LOTO isolation plus pipe blanking/draining; mechanical purging and continuous atmospheric monitoring (O₂, LEL, toluene); ATEX/intrinsically safe lighting and non-sparking tools; independent Breathing Apparatus where air is non-breathable; trained exterior standby attendant with comms; and pre-rigged rescue tripod/lifeline with trained rescue personnel—explicitly forbidding improvised unprotected entry.',
        linkedElements: [3, 8],
      },
      {
        id: 'cw-t8',
        taskNumber: 'Task 8',
        title: 'Why Leo’s Improvised Rescue Failed (Human Factors)',
        commandWord: 'Explain',
        marks: 9,
        prompt:
          'Explain why Leo rushed into the pit unprotected and how emergency planning could have prevented a double casualty.',
        beginnerScaffold: [
          'Human instinct to save a friend (Individual emotion/loyalty under shock).',
          'No training drill teaching "STOP — raise alarm, never enter alone."',
          'No rescue tripod/BA staged at the hatch.',
        ],
        rubricItems: [
          'Natural human instinct/loyalty to rescue collapsed colleague Sam immediately',
          'Stress/panic impairs risk perception in acute emergency ("tunnel vision")',
          'Absence of emergency training/drills forbidding unprotected confined-space rescue',
          'No visible signage or warning barriers around pit hatch',
          'No rescue equipment (tripod, retrieval winch, spare BA) pre-staged outside',
          'Lack of dedicated standby person trained specifically in alarm escalation',
          'No agreed emergency contact/fire-service call protocol',
          'High number of historical confined-space fatalities are untrained would-be rescuers',
          'Demonstrates need for rehearsed written emergency response plans (Element 3)',
        ],
        modelAnswerBeginner:
          'Leo acted out of human instinct and panic to save his friend Sam—without training, almost anyone tries to jump in! Proper emergency planning prevents this double trap by teaching staff never to enter without Breathing Apparatus, stationing a rescue tripod and winch at the hatch, and rehearsing raising the alarm immediately for trained firefighters.',
        modelAnswerPro:
          'Under acute stress and personal loyalty, Leo experienced impaired hazard perception ("instinctive rescue reflex")—the leading cause of multiple confined-space fatalities. Robust emergency preparedness breaks this chain via pre-staged non-entry retrieval gear (tripod, harness, winch), dedicated trained standby watch, rehearsed emergency drills explicitly forbidding unprotected entry, immediate emergency-service escalation, and clear atmospheric hazard signage.',
        linkedElements: [3],
      },
      {
        id: 'cw-t9',
        taskNumber: 'Task 9',
        title: 'Active & Reactive Monitoring Failures',
        commandWord: 'Outline',
        marks: 9,
        prompt:
          'Outline the active AND reactive monitoring failures evident inside Vanguard Coatings prior to 5 December.',
        beginnerScaffold: [
          'Active failures: no 14-month LEV test, broken fan ignored 16 months, crooked faded signs, no SDS check, Priya zero tours.',
          'Reactive failures: March/July faintings erased from whiteboard, daily headaches ignored.',
        ],
        rubricItems: [
          'Active: Overdue past 14-month statutory LEV thorough examination (last done 2023)',
          'Active: Broken LEV fan ignored for 16 months with no maintenance ticket/action',
          'Active: Crooked/faded warning signs unrectified during inspections',
          'Active: Missing accessible SDS sheets inside blending hall',
          'Active: Zero management safety tours by Priya Nair in 3 years',
          'Active: Zero health surveillance monitoring for solvent-exposed staff',
          'Reactive: March & July fainting incidents erased from whiteboard',
          'Reactive: Recurring daily operator headaches & nausea not investigated',
          'Reactive: No formal incident register or trend analysis feeding management review',
        ],
        modelAnswerBeginner:
          'Active monitoring failed because the LEV fan sat broken 16 months, missed its 14-month test since 2023, signs hung crooked, SDS sheets were missing, and Priya never toured in 3 years. Reactive monitoring failed because March and July fainting incidents were wiped off the whiteboard and daily headaches were never investigated.',
        modelAnswerPro:
          'Active failures: overdue 14-month LEV statutory examination (since 2023); 16-month unaddressed fan breakdown; faded/crooked signage; absent SDS accessibility; zero executive tours over 3 years; and no solvent health surveillance. Reactive failures: deliberate erasure of March and July acute fainting events; failure to log/investigate recurring afternoon headaches/nausea; and absence of trend analysis entering management review.',
        linkedElements: [4],
      },
      {
        id: 'cw-t10',
        taskNumber: 'Task 10',
        title: 'Immediate vs. Root Cause Investigation Plan',
        commandWord: 'Describe',
        marks: 9,
        prompt:
          'Describe the 4-step HSG245 investigation into the 5 December collapses, clearly separating immediate causes from root causes.',
        beginnerScaffold: [
          'Gather facts (preserve pit/torch/valve, interview Sam/Leo/Gary/Priya, recover erased records).',
          'Immediate = toluene vapour overcame Sam; Leo entered unprotected.',
          'Root = Priya 3-yr neglect, broken LEV 16 mo, no LOTO/PTW, whiteboard erasure.',
          'Identify controls & SMART action plan.',
        ],
        rubricItems: [
          'Step 1 Gather: Seal pit, preserve non-ATEX torch, transfer valve & pump state',
          'Step 1 Gather: Interview Sam, Leo (when recovered), Gary, Priya & operators non-punitively',
          'Step 1 Gather: Check 2023 LEV cert, missing SDS, March/July witness accounts of whiteboard',
          'Step 2 Analyse (Immediate): High residual toluene vapour overcoming Sam; Leo’s unprotected entry',
          'Step 2 Analyse (Root): Unresourced broken LEV, absent PTW/LOTO/gas test/rescue gear',
          'Step 2 Analyse (Root): Verbal delegation, Priya’s 3-year detachment, fear-driven report erasure',
          'Step 3 Identify controls: Fix LEV + 14-mo schedule, PTW/LOTO, SDS bank, contractor vetting, whistleblowing log',
          'Step 4 Plan actions: SMART owners, deadlines, Prohibition Notice verification',
          'Formal communication of lessons learned across blending plant',
        ],
        modelAnswerBeginner:
          '1. Gather: Secure pit, keep the non-spark-proof torch, interview Sam, Leo, Gary, and Priya gently, and reconstruct erased March/July reports. 2. Analyse: Immediate cause = toluene vapours knocking out Sam and Leo entering unprotected; Root causes = 16-month broken LEV, no PTW/LOTO, Priya’s 3-year absence, and erasing reports. 3. Identify fixes (LEV, PTW, LOTO, SDS). 4. Plan dated SMART actions to clear the Prohibition Notice.',
        modelAnswerPro:
          'HSG245 inquiry: (1) Gather — isolate pit, retain non-ATEX torch/pump state, conduct prompt non-punitive interviews with Sam, Leo, Gary, Priya, and operators; retrieve 2023 LEV record and reconstruct erased March/July fainting evidence. (2) Analyse — Immediate causes (residual toluene vapour asphyxiation/toxicity; unprotected rescue entry) vs. Root causes (16-mo defective LEV, absent PTW/LOTO/gas testing, defective contractor vetting, verbal-only delegation, 3-yr executive detachment, suppressed reporting). (3) Identify ERICPD controls. (4) Issue SMART action plan tied to Prohibition Notice lift conditions.',
        linkedElements: [4],
      },
      {
        id: 'cw-t11',
        taskNumber: 'Task 11',
        title: 'External Audit Advantages for Rebuilding Trust',
        commandWord: 'Justify',
        marks: 8,
        prompt:
          'Justify why regulators ordered an independent EXTERNAL audit rather than allowing Priya Nair or Gary Stone to conduct an internal audit.',
        beginnerScaffold: [
          'Gary & Priya oversaw the failures & whiteboard erasure — cannot trust self-scoring!',
          'External auditor gives unbiased report, checks all 3 evidence streams, restores trust.',
        ],
        rubricItems: [
          'Severe conflict of interest: Priya & Gary allowed broken LEV, missing PTW & erased reports',
          'High likelihood of cover-up bias if audited internally',
          'Independent external auditor commands regulatory credibility after Prohibition Notice',
          'Confidential worker interviews uncover hidden March/July fainting truths safely',
          'Brings specialist chemical/confined-space/COSHH benchmarking expertise',
          'Triangulates documents (2023 LEV cert), site observations, and interviews objectively',
          'Produces binding prioritised corrective action plan for ISO 45001 readiness',
          'Helps restore trust with blending staff, FlowFix survivors, and customers',
        ],
        modelAnswerBeginner:
          'Because Priya ignored the plant for 3 years and Gary kept working with a broken LEV and erased reports, they cannot grade themselves fairly. An independent external auditor brings honest expert eyes, interviews workers safely in private, and gives regulators a trustworthy roadmap to fix everything before reopening.',
        modelAnswerPro:
          'Internal auditing is wholly compromised: leadership tolerated 16-month LEV failure, verbal abdication, and whiteboard erasure—creating fatal bias and staff distrust. An external auditor delivers impartial regulatory credibility post-Prohibition Notice, conducts safe confidential interviews to surface suppressed exposures, applies specialist COSHH/confined-space expertise, triangulates records/observations/testimony objectively, and establishes a credible roadmap for ISO 45001 recovery.',
        linkedElements: [2, 4],
      },
    ],
    closingInterviewQuestions: [
      {
        id: 'cw-ci-1',
        question: 'Explain why you marked paper dust masks as useless against toluene inside the blending hall.',
        focusArea: 'Task 6 · RPE Limits',
        verifierExpectation: 'Learner explains solid particle masks cannot trap organic solvent vapours/gases and fail completely without oxygen inside confined pits.',
        sampleAnswer: 'Paper dust masks only filter solid particles like wood or metal dust. Organic solvent vapours such as toluene and xylene pass straight through paper fibres, and no filter mask can protect a worker in an oxygen-deficient confined space.',
      },
      {
        id: 'cw-ci-2',
        question: 'Why did Priya Nair stay legally accountable even after verbally telling Gary to "keep the tanks running"?',
        focusArea: 'Task 1 · Executive Accountability',
        verifierExpectation: 'Learner explains senior leaders can delegate tasks, never overall accountability—especially without policy organogram, training, or budget.',
        sampleAnswer: 'Senior directors can delegate daily tasks, but never overall legal accountability. Priya had no written organogram, never toured the chemical store in three years, never reviewed incident data, and failed to fund the broken LEV fan for 16 months.',
      },
      {
        id: 'cw-ci-3',
        question: 'In the pump pit rescue, what single rule would have kept Leo from becoming a second casualty?',
        focusArea: 'Task 8 · Confined Space Rescue',
        verifierExpectation: 'Learner explains never enter a confined space unprotected to rescue someone—raise the alarm and use pre-staged non-entry tripod/harness or BA rescue team.',
        sampleAnswer: 'Never enter a confined space unprotected to rescue a colleague. Raising the emergency alarm immediately and using a pre-staged non-entry retrieval tripod and harness—or waiting for trained Breathing Apparatus responders—prevents a second casualty.',
      },
      {
        id: 'cw-ci-4',
        question: 'How often should the Local Exhaust Ventilation (LEV) system have been examined, and what was wrong on site?',
        focusArea: 'Task 7 · Statutory Checks',
        verifierExpectation: 'Learner cites 14-month statutory thorough examination interval and notes LEV fan was broken 16 months and unexamined since 2023.',
        sampleAnswer: 'LEV systems require statutory thorough examination at least every 14 months by a competent person. Here the fan had been broken for 16 months and last inspected in 2023, forcing operators to suffer daily toluene headaches and nausea.',
      },
      {
        id: 'cw-ci-5',
        question: 'What does erasing the March and July fainting incidents from the whiteboard prove to an examiner?',
        focusArea: 'Task 5 · Safety Culture',
        verifierExpectation: 'Learner explains active suppression of reactive data, fear of head-office scrutiny, and breakdown of safety leadership.',
        sampleAnswer: 'Erasing fainting near misses from the whiteboard proves a severe blame and cover-up culture driven by fear of head office questions. It destroys reactive monitoring data, stops root-cause investigation, and allowed December’s double hospitalisation to happen.',
      },
    ],
  },
];

// Populate joined scenarioText automatically for API graders and searches
for (const sc of EXAM_SCENARIOS) {
  if (!sc.scenarioText) {
    sc.scenarioText = sc.scenarioParagraphs.join('\n\n');
  }
}
