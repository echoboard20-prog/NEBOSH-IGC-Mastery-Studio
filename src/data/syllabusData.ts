import type { SyllabusElement } from '../types';

export const SYLLABUS_ELEMENTS: SyllabusElement[] = [
  // ===================== UNIT GIC1 / IG1 =====================
  {
    id: 'el-1',
    number: 1,
    unit: 'GIC1',
    unitLabel: 'Unit GIC1 / IG1 · Management of Health & Safety',
    title: 'Why We Should Manage Workplace Health & Safety',
    summaryBeginner:
      'Learn the three big reasons companies keep workers safe (doing the right thing, obeying the law, saving money), who is responsible, and how to manage outside contractors safely.',
    summaryPro:
      'Examines the moral, legal, and financial imperatives for occupational safety and health, ILO C155/R164 duties, direct vs. indirect insured/uninsured losses, and contractor governance.',
    estimatedMinutes: 45,
    examWeightLabel: 'Core Foundation · High IG1 Frequency',
    subTopics: [
      {
        id: '1.1',
        code: '1.1',
        title: 'Moral, Legal, and Financial Reasons',
        beginnerExplanation:
          'Every workplace cares about safety for three simple reasons: nobody deserves to get hurt going to work (moral), courts can fine or jail leaders who ignore safety rules (legal), and accidents drain huge amounts of cash in repairs and lost time (financial).',
        beginnerAnalogy:
          'Think of wearing a seatbelt: you wear it because you value your life (moral), police can ticket you if you do not (legal), and a crash costs far more than the belt (financial).',
        beginnerHint:
          'When an exam question asks "Outline why an organisation should manage safety", always group your answer into Moral, Legal, and Financial headings for easy marks.',
        proDefinition:
          'The tripartite justification for OSH management comprising society’s duty of care and injury/ill-health prevention (moral), statutory compliance with preventive, punitive, and compensatory enforcement mechanisms (legal), and protection against direct/indirect financial losses (economic).',
        proKeyPoints: [
          'Moral: Scale of global work-related fatalities, injuries, and occupational diseases; duty of care to workers and their dependants.',
          'Legal: Preventive actions (improvement/prohibition notices), punitive sanctions (fines, imprisonment), and compensatory civil claims.',
          'Financial: Business continuity, reputation protection, lower insurance premiums, and improved worker morale/productivity.',
        ],
        legalRefs: ['ILO Convention C155', 'ILO Recommendation R164', 'Civil Liability Principles'],
        examCommandTip: 'Use distinct points under Moral, Legal, and Financial rather than repeating the same cost argument.',
      },
      {
        id: '1.2',
        code: '1.2',
        title: 'Direct vs. Indirect Costs (Insured & Uninsured)',
        beginnerExplanation:
          'An accident is like an iceberg. The tiny tip you see right away is the direct cost (like first aid or fixing a broken pipe). Hidden underwater are the massive indirect costs—lost orders, hiring replacements, bad press, and fines—and insurance usually does NOT cover most of them.',
        beginnerAnalogy:
          'If a delivery van crashes, insurance may fix the bumper (insured direct cost), but it rarely pays for angry customers cancelling contracts or staff overtime (uninsured indirect costs).',
        beginnerHint:
          'Remember: fines, lost production, staff turnover, and investigation time are almost ALWAYS uninsured!',
        proDefinition:
          'Quantifiable immediate expenditures directly attributable to an incident (direct costs) contrasted with consequential operational, reputational, and regulatory losses (indirect costs), classified separately by whether they are indemnifiable by insurance.',
        proKeyPoints: [
          'Insured Direct: Workers’ compensation/medical claims, damage to insured plant/vehicles, building repair.',
          'Uninsured Direct: Criminal fines, first-aid supplies, sick pay beyond statutory cover, emergency clean-up.',
          'Insured Indirect: Cumulative business liability claims (rarely covers full commercial loss).',
          'Uninsured Indirect: Lost production/downtime, incident investigation time, recruiting/training replacements, damaged corporate reputation, lost contracts.',
        ],
        legalRefs: ['HSE Accident Cost Iceberg Ratio (often 1:8 to 1:36 uninsured vs. insured)'],
        keyLimits: [
          { label: 'Uninsured Multiplier', value: '8× – 36×', note: 'Typical indirect uninsured costs compared to insured losses' },
        ],
        examCommandTip: 'Clearly distinguish "direct vs. indirect" AND "insured vs. uninsured" if asked for examples.',
      },
      {
        id: '1.3',
        code: '1.3',
        title: 'ILO Convention C155, Recommendation R164 & Duties',
        beginnerExplanation:
          'The International Labour Organization (ILO) sets global minimum safety rules. C155 is the main treaty governments agree to follow, and R164 adds extra practical advice. Employers must provide safe workplaces and training; workers must follow instructions and speak up about dangers.',
        beginnerAnalogy:
          'C155 is the rulebook of a sport; R164 is the coaching manual explaining how to play by those rules fairly.',
        beginnerHint:
          'Workers NEVER have to pay for their own required PPE—employers must provide it free of charge.',
        proDefinition:
          'ILO Occupational Safety and Health Convention C155 (1981) and supplementary Recommendation R164 establish national policy frameworks and core statutory duties for employers (Article 16) and workers (Article 19).',
        proKeyPoints: [
          'Employer Duties (C155 Art. 16 / R164 para 10): Safe workplaces, machinery, and processes; safe chemical/physical/biological handling; adequate protective clothing/equipment at no cost; information, instruction, training, and supervision.',
          'Worker Duties (C155 Art. 19 / R164 para 16): Take reasonable care of own and others’ safety; comply with instructions/procedures; properly use safety devices; immediately report imminent serious danger; report any accident or ill-health.',
          'Worker Rights: Removal from imminent and serious danger without undue consequences; consultation and participation.',
        ],
        legalRefs: ['ILO C155 (Articles 16 & 19)', 'ILO R164 (Paragraphs 10 & 16)'],
        examCommandTip: 'Anchor answers to scenario evidence—mention free PPE, training, and imminent-danger reporting.',
      },
      {
        id: '1.4',
        code: '1.4',
        title: 'Contractor Management & Shared Responsibilities',
        beginnerExplanation:
          'When you hire outside builders, cleaners, or technicians, you cannot simply wash your hands of safety. You must pick safe contractors, check their safety plans, induct them on site rules, and monitor their work while they are on your premises.',
        beginnerAnalogy:
          'Hiring a plumber does not mean letting them light a blowtorch next to your paint cans—you still oversee what happens inside your house.',
        beginnerHint:
          'Think in 3 chronological stages: Before hire (Selection), Before start (Planning & Induction), During work (Monitoring & Review).',
        proDefinition:
          'Lifecycle management of third-party contractors under shared occupational safety duties, preventing interface hazards through pre-qualification, risk assessment alignment, permit control, and active supervision.',
        proKeyPoints: [
          'Selection: Verify OSH policy, competence/training records, risk assessments/method statements (RAMS), accident history, enforcement notices, insurance, and references.',
          'Planning & Exchange of Information: Share site hazards, emergency procedures, asbestos/service drawings; agree permit-to-work requirements and segregation.',
          'Monitoring & Coordination: Regular site inspections, supervisor check-ins, reviewing deviations, stopping unsafe work, and post-job performance review.',
        ],
        legalRefs: ['ILO C155 Art. 17 (Shared Workplaces)'],
        examCommandTip: 'In IG1 scenarios, always quote what the client failed to check before awarding the contract AND during execution.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-1-1',
        question: 'Which of the following is most likely an UNINSURED indirect cost following a workplace injury?',
        options: [
          'Medical compensation payout covered by employer liability insurance',
          'Lost customer contracts and management time spent investigating',
          'Emergency repair to a fire-damaged insured warehouse roof',
          'Statutory workers’ compensation claim payment',
        ],
        correctIndex: 1,
        beginnerFeedback: 'Correct! Lost customers and manager investigation time come after the event and insurance rarely pays for them.',
        proFeedback: 'Correct. Loss of goodwill/contracts and internal investigation labour constitute uninsured consequential (indirect) losses.',
      },
      {
        id: 'qc-1-2',
        question: 'Under ILO Convention C155 Article 19, what must a worker do if they spot a situation presenting imminent and serious danger?',
        options: [
          'Continue working until the end of their shift and send an email later',
          'Report it immediately to their direct supervisor and remove themselves if necessary',
          'Purchase their own PPE before returning to the task',
          'Wait for the next annual safety audit to raise it',
        ],
        correctIndex: 1,
        beginnerFeedback: 'Spot on! Workers must warn their supervisor right away and have the right to step back from immediate danger.',
        proFeedback: 'Correct. Article 19 requires immediate reporting of imminent serious danger and protects workers who remove themselves from it.',
      },
    ],
  },
  {
    id: 'el-2',
    number: 2,
    unit: 'GIC1',
    unitLabel: 'Unit GIC1 / IG1 · Management of Health & Safety',
    title: 'How Health & Safety Management Systems Work',
    summaryBeginner:
      'Discover how organisations turn good intentions into a repeating safety system using the PDCA loop, a 3-part Health & Safety Policy, and clear SMART goals.',
    summaryPro:
      'Covers ISO 45001:2018 and ILO-OSH 2001 architecture, Plan-Do-Check-Act continual improvement, three-tier Health & Safety Policy structure, and SMART objective setting.',
    estimatedMinutes: 40,
    examWeightLabel: 'Core System · Frequent Scenario Link',
    diagramType: 'pdca',
    subTopics: [
      {
        id: '2.1',
        code: '2.1',
        title: 'ISO 45001, ILO-OSH 2001 & the PDCA Cycle',
        beginnerExplanation:
          'Good safety does not happen by luck—it runs on a repeating 4-step wheel called PDCA: Plan what you want to achieve, Do the work safely, Check if it actually worked, and Act to fix anything that went wrong.',
        beginnerAnalogy:
          'Like training for a marathon: Plan your weekly schedule (Plan), run the miles (Do), time yourself (Check), and adjust your shoes or diet (Act).',
        beginnerHint:
          'Be ready to place any workplace activity (like audits, policies, or risk assessments) into the right PDCA box.',
        proDefinition:
          'Structured Occupational Health and Safety Management Systems (OHSMS) aligned with ISO 45001:2018 and ILO-OSH 2001, governed by the Deming Plan–Do–Check–Act continual improvement cycle.',
        proKeyPoints: [
          'Plan: Context, leadership, H&S policy, identifying hazards, risk assessment, legal compliance, setting objectives.',
          'Do: Organisational roles, competence, communication, emergency readiness, operational controls.',
          'Check: Active and reactive monitoring, inspections, audits, incident investigation, compliance evaluation.',
          'Act: Management review, corrective actions, continual improvement of the system.',
        ],
        legalRefs: ['ISO 45001:2018', 'ILO-OSH 2001'],
        examCommandTip: 'In exam answers, link specific management failures to the exact PDCA stage they broke down in.',
      },
      {
        id: '2.2',
        code: '2.2',
        title: 'Health & Safety Policy: The 3 Mandatory Parts',
        beginnerExplanation:
          'A company’s safety policy is its master rulebook. It has three sections: (1) The Statement of Intent (what the boss promises), (2) Organisation (who does which safety job), and (3) Arrangements (the practical how-to rules for real hazards).',
        beginnerAnalogy:
          'Like a restaurant handbook: Mission promise on the wall (Intent), staff job chart (Organisation), and step-by-step kitchen hygiene rules (Arrangements).',
        beginnerHint:
          'The Statement of Intent must be signed and dated by the most senior person (like the CEO or MD) to prove top-level commitment.',
        proDefinition:
          'The formal documented mandate establishing corporate OSH direction, comprising the Statement of Intent, Organisation (roles and responsibilities), and Arrangements (operational standards and systems).',
        proKeyPoints: [
          'Part 1 – Statement of Intent: Demonstrates senior management commitment, sets overall aims & SMART objectives, signed and dated by the most senior executive.',
          'Part 2 – Organisation: Defines lines of responsibility and accountability from Board/MD down to line managers, H&S advisors, and workers; includes an organogram.',
          'Part 3 – Arrangements: Detailed practical standards for specific hazards (fire, manual handling, chemical safety, risk assessments, training, emergency procedures).',
          'Review triggers: Annual schedule, after serious incidents, new equipment/processes, legal changes, enforcement notices, or organisational restructures.',
        ],
        legalRefs: ['ISO 45001 Clause 5.2 (OH&S Policy)', 'ILO-OSH 2001 Section 3.1'],
        examCommandTip: 'Never mix up "who is responsible" (Organisation) with "how we control the hazard" (Arrangements).',
      },
      {
        id: '2.3',
        code: '2.3',
        title: 'Setting SMART Safety Objectives',
        beginnerExplanation:
          'Saying "we want fewer accidents" is just a wish. Turning it into a SMART target makes it real—for example: "Train 100% of warehouse forklift drivers on safe reversing by 30 June."',
        beginnerAnalogy:
          '"Get fitter" rarely works; "walk 8,000 steps every day for 6 weeks" gets done because you can measure it.',
        beginnerHint:
          'Check every letter: Specific, Measurable, Achievable, Reasonable, Time-bound.',
        proDefinition:
          'Target formulation criteria ensuring OSH objectives in the Statement of Intent are auditable, resourced, and integrated into management review cycles.',
        proKeyPoints: [
          'Specific: Clearly states the hazard, process, or department targeted.',
          'Measurable: Includes numeric metrics (e.g., %, count, audit score) to track progress.',
          'Achievable: Technically realistic given current technology and capability.',
          'Reasonable: Proportionate to budget, time, and available resources.',
          'Time-bound: Assigns a concrete completion deadline and review milestone.',
        ],
        legalRefs: ['ISO 45001 Clause 6.2'],
        examCommandTip: 'Notice NEBOSH uses "Reasonable" (or Relevant) for the R—write out the full word with a workplace example.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-2-1',
        question: 'In which part of the Health & Safety Policy would you expect to find the company’s written rules for managing asbestos and fire drills?',
        options: [
          'Statement of Intent',
          'Organisation section',
          'Arrangements section',
          'External audit certificate',
        ],
        correctIndex: 2,
        beginnerFeedback: 'Yes! Practical how-to procedures for specific hazards always live in the Arrangements section.',
        proFeedback: 'Correct. Operational standards and hazard-specific procedures form Part 3: Arrangements.',
      },
      {
        id: 'qc-2-2',
        question: 'Conducting an internal audit and analysing last quarter’s near-miss statistics belongs to which PDCA stage?',
        options: ['Plan', 'Do', 'Check', 'Act'],
        correctIndex: 2,
        beginnerFeedback: 'Correct! Inspecting, auditing, and reviewing statistics is how you CHECK whether the plan is working.',
        proFeedback: 'Correct. Performance evaluation, monitoring, and internal audits sit within the "Check" phase of PDCA.',
      },
    ],
  },
  {
    id: 'el-3',
    number: 3,
    unit: 'GIC1',
    unitLabel: 'Unit GIC1 / IG1 · Management of Health & Safety',
    title: 'Managing Risk – Understanding People and Processes',
    summaryBeginner:
      'Explore why people take shortcuts, how to build a positive safety culture, the 5 steps of risk assessment, the ERICPD control ladder, Safe Systems of Work, Permit-to-Work tickets, and emergency First Aid.',
    summaryPro:
      'Analyses safety culture indicators, human factors (organisational/job/individual), behaviour modification, 5-step risk assessment, SREDIM, ERICPD hierarchy, Permit-to-Work controls, and emergency/first-aid arrangements.',
    estimatedMinutes: 75,
    examWeightLabel: 'Highest IG1 Exam Weighting',
    diagramType: 'ericpd',
    subTopics: [
      {
        id: '3.1',
        code: '3.1',
        title: 'Safety Culture & Human Factors (O–J–I)',
        beginnerExplanation:
          'Safety culture is "how people act when the boss is not watching." What drives behaviour? Three layers: the Organisation (time pressure, resources), the Job (clunky tools, bad layout), and the Individual (tiredness, habits, training).',
        beginnerAnalogy:
          'If a company demands 100 boxes packed per hour with broken trolleys, blaming the tired worker for lifting unsafely ignores the real cause.',
        beginnerHint:
          'Always inspect all three human factor buckets: Organisational, Job, and Individual—don’t just blame worker attitude!',
        proDefinition:
          'The shared attitudes, values, beliefs, and behaviours relating to OSH, analysed through HSG48 human factors taxonomy: Organisational, Job, and Individual characteristics.',
        proKeyPoints: [
          'Culture Indicators: Accident/near-miss rates, sickness absence, staff turnover, compliance levels, complaints, audit scores, peer influence.',
          'Organisational Factors: Safety leadership, resourcing, workload/time pressure, peer group norms, communication, consultation.',
          'Job Factors: Task design, ergonomics, displays/controls, equipment reliability, working environment, procedure clarity.',
          'Individual Factors: Competence, skills, personality, attitude, motivation, fatigue, sensory perception.',
        ],
        legalRefs: ['HSE HSG48 (Reducing Error and Influencing Behaviour)'],
        examCommandTip: 'Pair culture indicators with quotes from the exam scenario (e.g., high turnover, skipped briefings, blame culture).',
      },
      {
        id: '3.2',
        code: '3.2',
        title: '5-Step Risk Assessment & SREDIM',
        beginnerExplanation:
          'Risk assessment simply asks: what could go wrong, who might get hurt, is it already safe enough, what else do we need to do, and when do we check it again? SREDIM gives 6 steps to write a safe work method (Select, Record, Evaluate, Develop, Implement, Monitor).',
        beginnerAnalogy:
          'Before crossing a busy road you look for cars (hazard), think about yourself and kids (who), judge speed (risk), pick a crosswalk (control), and keep looking as you walk (review).',
        beginnerHint:
          'Hazard = the thing with potential to cause harm (e.g. wet floor). Risk = chance it hurts someone × how badly (e.g. likely broken wrist).',
        proDefinition:
          'Structured risk evaluation following the five-step process, complemented by SREDIM Job Safety Analysis methodology to formulate robust Safe Systems of Work (SSoW).',
        proKeyPoints: [
          '5 Steps: (1) Identify hazards; (2) Decide who might be harmed & how (include vulnerable groups: young, pregnant, disabled, lone workers); (3) Evaluate risks & existing controls; (4) Record significant findings; (5) Review & update.',
          'SREDIM: Select the task, Record the steps, Evaluate the hazards, Develop the safe method, Implement the safe system, Monitor effectiveness.',
          'Safe System of Work (SSoW): Integrates People, Equipment, Materials, and Environment.',
        ],
        legalRefs: ['ISO 45001 Clause 6.1.2', 'HSE INDG163'],
        examCommandTip: 'Always specify vulnerable worker groups (new starters, agency staff, pregnant workers, lone workers) when asked who may be harmed.',
      },
      {
        id: '3.3',
        code: '3.3',
        title: 'ERICPD Hierarchy of Control',
        beginnerExplanation:
          'Fix dangers from the top down! Start by removing the hazard completely. Only drop down to warning signs, training, or safety gear (PPE) when stronger fixes aren’t possible.',
        beginnerAnalogy:
          'If your living room floor is slippery from a leaking pipe: fixing the pipe (Eliminate) beats putting up a wet-floor sign (Control) or wearing knee pads (PPE).',
        beginnerHint:
          'PPE is ALWAYS the last resort because it only protects one person and fails easily if worn wrong or forgotten.',
        proDefinition:
          'Prioritised risk mitigation sequence (ERICPD) favouring collective, inherent engineering controls over individual administrative or protective measures.',
        proKeyPoints: [
          'Eliminate: Remove hazard entirely (e.g., buy pre-cut steel to stop grinding).',
          'Reduce / Substitute: Lower severity/exposure (e.g., 110V tools instead of 230V, water-based paint instead of solvent).',
          'Isolate / Engineering: Physically separate hazard from people (e.g., fixed guards, enclosures, acoustic booths).',
          'Control (Administrative): Safe systems, permits, job rotation, signage, supervision, training.',
          'PPE: Personal protective equipment (last resort, properly selected, fitted, maintained, free).',
          'Discipline: Supervision, enforcement, and behavioural adherence to controls.',
        ],
        legalRefs: ['ISO 45001 Clause 8.1.2'],
        examCommandTip: 'For IG2 and IG1, always lead with Eliminate/Reduce/Isolate controls before mentioning signage or PPE.',
      },
      {
        id: '3.4',
        code: '3.4',
        title: 'Permit-to-Work (PTW) – The 4 Sections',
        beginnerExplanation:
          'A Permit-to-Work is a formal signed permission slip for super-dangerous jobs like welding near fuel, entering tanks, or working on live high-voltage lines. It tracks the job from start to finish in 4 clear steps.',
        beginnerAnalogy:
          'Like a pilot’s pre-flight clearance checklist signed by both the captain and air traffic control before takeoff.',
        beginnerHint:
          'Memorise the exact 4 section names: Issue → Receipt → Clearance → Cancellation.',
        proDefinition:
          'Formal documented authorisation system for high-risk, non-routine work ensuring hazards are isolated, communicated, and formally handed back.',
        proKeyPoints: [
          '1. Issue: Work description, exact location, time limits, hazards, required isolations/precautions, PPE, signed by Authorised Person.',
          '2. Receipt: Signed acknowledgement by Competent Person carrying out the work confirming precautions are understood and briefings given.',
          '3. Clearance / Hand-back: Signed confirmation that work is complete, tools/workers removed, area left safe and tidy.',
          '4. Cancellation: Authorised Person verifies completion, removes isolations, and formally closes the permit.',
          'Common PTW tasks: Hot work, confined spaces, live electrical work, working at height, major excavations.',
        ],
        legalRefs: ['HSE HSG250 (Guidance on Permit-to-Work Systems)'],
        examCommandTip: 'A permit is NOT just a checklist—it requires dual signatures and strict handover verification.',
      },
      {
        id: '3.5',
        code: '3.5',
        title: 'Emergency Procedures & First Aid (3 Ps)',
        beginnerExplanation:
          'When an emergency hits, workers must know immediately what to do—raise the alarm, escape safely, call emergency services, and gather at the assembly point. First-aiders remember the 3 Ps to keep casualties stable until professionals arrive.',
        beginnerAnalogy:
          'Fire drills are like sports rehearsals: under real smoke and stress, people fall back on what they practised calmly.',
        beginnerHint:
          'The 3 Ps of First Aid are Preserve life, Prevent deterioration, Promote recovery.',
        proDefinition:
          'Structured emergency preparedness and response arrangements covering foreseeable incidents (fire, chemical spill, structural failure, severe injury) and proportionate first-aid provision.',
        proKeyPoints: [
          'Emergency Procedure Elements: Foreseeable scenarios, alarm/contact systems, trained response personnel, evacuation/assembly procedures, regular drills, external emergency service coordination.',
          'First Aid 3 Ps: Preserve life; Prevent deterioration (keep injury from worsening); Promote recovery.',
          'First-Aid Needs Assessment factors: Hazard level, workforce size/distribution, shift patterns, remote/lone working, vulnerable groups, distance to hospital, historical injuries.',
        ],
        legalRefs: ['ILO R164', 'HSE L74 Principles'],
        examCommandTip: 'Always match first-aid cover to the distance from emergency services and shift patterns in the scenario.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-3-1',
        question: 'Replacing a toxic solvent-based adhesive with a safer water-based adhesive represents which level of ERICPD?',
        options: ['Eliminate', 'Reduce / Substitute', 'Isolate', 'Control (Administrative)'],
        correctIndex: 1,
        beginnerFeedback: 'Great job! Swapping a dangerous chemical for a gentler one is Reduce / Substitute.',
        proFeedback: 'Correct. Substituting a hazardous material for a less hazardous alternative sits at the Reduce/Substitute tier.',
      },
      {
        id: 'qc-3-2',
        question: 'What is the correct sequence of the 4 sections of a Permit-to-Work?',
        options: [
          'Plan, Do, Check, Act',
          'Issue, Receipt, Clearance, Cancellation',
          'Select, Record, Evaluate, Monitor',
          'Identify, Isolate, Inspect, Sign-off',
        ],
        correctIndex: 1,
        beginnerFeedback: 'Exact match! Issue, Receipt, Clearance, and Cancellation track a dangerous job safely from start to finish.',
        proFeedback: 'Correct. Formal PTW governance moves sequentially through Issue, Receipt, Clearance, and Cancellation.',
      },
    ],
  },
  {
    id: 'el-4',
    number: 4,
    unit: 'GIC1',
    unitLabel: 'Unit GIC1 / IG1 · Management of Health & Safety',
    title: 'Health & Safety Monitoring and Measuring',
    summaryBeginner:
      'Learn the difference between checking safety BEFORE accidents happen (active) vs. reacting AFTER (reactive), the 4 steps to investigate incidents, and how safety audits work.',
    summaryPro:
      'Evaluates active and reactive monitoring indicators, four-step incident investigation methodology, immediate vs. root cause analysis, and internal/external auditing.',
    estimatedMinutes: 50,
    examWeightLabel: 'Core IG1 Audit & Investigation Topic',
    subTopics: [
      {
        id: '4.1',
        code: '4.1',
        title: 'Active (Proactive) vs. Reactive Monitoring',
        beginnerExplanation:
          'Active monitoring checks if your safety shield is strong BEFORE anyone gets hurt—like doing safety tours or counting how many staff finished training. Reactive monitoring counts what went wrong AFTER—like injury totals, sick leave, and fines.',
        beginnerAnalogy:
          'Active is checking your car brakes before a road trip; Reactive is reading the tow-truck receipt after they fail.',
        beginnerHint:
          'Near misses can feel like a warning, so NEBOSH classifies near-miss reports as REACTIVE monitoring!',
        proDefinition:
          'Dual performance measurement strategy combining leading/active indicators measuring conformance to safety standards prior to harm, and lagging/reactive indicators recording adverse events.',
        proKeyPoints: [
          'Active Monitoring: Safety inspections, safety sampling, safety tours, safety surveys, health surveillance, benchmarking, training completion rates.',
          'Reactive Monitoring: Accidents, injuries, work-related ill-health, near misses, dangerous occurrences, civil claims, enforcement notices, sickness absence.',
          'Balanced Approach: Relying solely on low accident stats creates complacency; active checks verify controls actually work.',
        ],
        legalRefs: ['ISO 45001 Clause 9.1 (Monitoring & Measurement)'],
        examCommandTip: 'Don’t confuse inspections (quick physical hazard check) with audits (deep check of the whole management system).',
      },
      {
        id: '4.2',
        code: '4.2',
        title: 'Incident Investigation (4 Steps) & Causes',
        beginnerExplanation:
          'Investigations aren’t about pointing fingers and blaming someone—they’re about finding out why the safety barrier broke so it never happens again. Follow 4 logical steps and dig past the surface error down to the hidden root cause.',
        beginnerAnalogy:
          'If someone slips on oil (immediate cause), stopping there misses the real story: why was the machine leaking, and why wasn’t maintenance funded? (root cause).',
        beginnerHint:
          'Memorise the 4 steps: Gather information → Analyse information → Identify control measures → Plan remedial actions.',
        proDefinition:
          'Systematic non-punitive inquiry establishing immediate (direct), underlying, and root (systemic) causes of workplace incidents to drive durable corrective action.',
        proKeyPoints: [
          'Step 1 – Gather information: Preserve scene, interview witnesses privately and promptly, examine physical evidence, review documents (risk assessments, training logs, maintenance records).',
          'Step 2 – Analyse information: Distinguish Immediate causes (unsafe acts/conditions) from Underlying/Root causes (management system failures, lack of supervision, poor procurement).',
          'Step 3 – Identify suitable risk control measures addressing root causes.',
          'Step 4 – Plan the remedial actions (SMART owners, deadlines, review dates).',
        ],
        legalRefs: ['HSE HSG245 (Investigating Accidents and Incidents)'],
        examCommandTip: 'Always propose both immediate clean-up fixes AND long-term root-cause system changes.',
      },
      {
        id: '4.3',
        code: '4.3',
        title: 'Internal vs. External Auditing',
        beginnerExplanation:
          'An audit is like a full medical check-up for your whole safety system. Internal audits are run by your own company staff (cheaper, knows the site); external audits are done by independent outsiders (fresh eyes, unbiased, satisfies ISO/clients).',
        beginnerAnalogy:
          'Proofreading your own essay finds typos (internal), while a teacher grading it spots hidden weak arguments (external).',
        beginnerHint:
          'Auditors gather three types of evidence: Documents (records), Interviews (talking to staff), and Observations (watching real work).',
        proDefinition:
          'Systematic, independent, and documented process for obtaining objective audit evidence to verify the conformity and effectiveness of the OH&S Management System.',
        proKeyPoints: [
          'Internal Audits: Cost-effective, familiar with culture/site, frequent; risk of bias, complacency, or missing entrenched bad habits.',
          'External Audits: Independent, impartial, brings cross-industry expertise, essential for ISO 45001 certification; higher cost, time-limited snapshot, staff may be guarded.',
          'Triangulation of Evidence: Reviewing documentation, interviewing workers/managers, and observing workplace conditions.',
        ],
        legalRefs: ['ISO 45001 Clause 9.2', 'ISO 19011 Auditing Guidelines'],
        examCommandTip: 'In exam comparisons, give balanced pros AND cons for both internal and external audits.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-4-1',
        question: 'Which statement accurately distinguishes an immediate cause from a root cause?',
        options: [
          'An immediate cause is a missing policy; a root cause is a wet floor',
          'An immediate cause is the unsafe act/condition at the moment of harm; a root cause is the management system failure behind it',
          'Root causes can only be found by external police investigators',
          'Immediate causes never require corrective actions',
        ],
        correctIndex: 1,
        beginnerFeedback: 'Yes! Immediate causes happen right before the accident; root causes are the deeper management gaps that allowed it.',
        proFeedback: 'Correct. Immediate causes comprise direct unsafe acts/conditions; root causes represent systemic organisational failures.',
      },
    ],
  },

  // ===================== UNIT GIC2 / IG2 =====================
  {
    id: 'el-5',
    number: 5,
    unit: 'GIC2',
    unitLabel: 'Unit GIC2 / IG2 · Risk Assessment',
    title: 'Physical and Psychological Health',
    summaryBeginner:
      'Learn the exact legal danger numbers for workplace noise and vibration, how radiation affects the body, the 6 causes of work stress, and how to handle violence and substance abuse.',
    summaryPro:
      'Covers occupational noise and HAV/WBV statutory thresholds, ionising/non-ionising radiation hazards, the 6 HSE Stress Management Standards, workplace violence, and substance misuse controls.',
    estimatedMinutes: 60,
    examWeightLabel: 'High IG2 Technical & Limits Element',
    diagramType: 'exposure',
    subTopics: [
      {
        id: '5.1',
        code: '5.1',
        title: 'Noise Exposure & Action Values',
        beginnerExplanation:
          'Loud noise permanently kills tiny hairs inside your ear—once gone, hearing never grows back. Safety rules use three volume triggers: 80 dB(A) (warn & offer ear protection), 85 dB(A) (must wear ear protection + hearing tests), and 87 dB(A) (hard legal ceiling).',
        beginnerAnalogy:
          'If you have to shout at someone standing 2 metres away, noise is probably around 85 dB(A)—time for hearing protection!',
        beginnerHint:
          'Remember the 3 daily numbers: 80 / 85 / 87 dB(A). And remember Peak values: 135 / 137 / 140 dB(C).',
        proDefinition:
          'Assessment and control of Noise-Induced Hearing Loss (NIHL), tinnitus, and acoustic trauma against daily personal exposure (LEP,d) and peak sound pressure thresholds.',
        proKeyPoints: [
          'Lower EAV (80 dB(A) LEP,d / 135 dB(C) peak): Risk assessment, inform/train workers, hearing protection available on request.',
          'Upper EAV (85 dB(A) LEP,d / 137 dB(C) peak): Hearing Protection Zones, mandatory wear & signage, engineering control programme, health surveillance (audiometry).',
          'Exposure Limit Value (87 dB(A) LEP,d / 140 dB(C) peak): Absolute maximum AT the ear accounting for PPE attenuation.',
          'Controls: Elimination, damping/silencers, acoustic enclosures, isolation, maintenance, rotation, EN 352 hearing protection.',
        ],
        legalRefs: ['Control of Noise at Work Standards', 'Element 5 IG2'],
        keyLimits: [
          { label: 'Lower EAV', value: '80 dB(A)', note: '135 dB(C) peak' },
          { label: 'Upper EAV', value: '85 dB(A)', note: '137 dB(C) peak' },
          { label: 'ELV (at ear)', value: '87 dB(A)', note: '140 dB(C) peak' },
        ],
        examCommandTip: 'Note that ONLY the 87 dB(A) ELV takes hearing protection attenuation into account.',
      },
      {
        id: '5.2',
        code: '5.2',
        title: 'Vibration: HAV & WBV Limits',
        beginnerExplanation:
          'Holding vibrating tools like jackhammers damages nerves and blood vessels in your fingers (HAV / "vibration white finger"). Sitting on bouncing forklifts or excavators hurts your lower spine (WBV).',
        beginnerAnalogy:
          'Think of vibration like shaking a soda can—the longer and harder it shakes, the greater the damage over time.',
        beginnerHint:
          'Memorise these exact m/s² pairs: HAV = 2.5 EAV / 5.0 ELV; WBV = 0.5 EAV / 1.15 ELV.',
        proDefinition:
          'Control of Hand-Arm Vibration Syndrome (HAVS) and Whole-Body Vibration (WBV) spinal disorders using daily A(8) acceleration exposure metrics.',
        proKeyPoints: [
          'HAV (Hand-Arm Vibration): 2.5 m/s² A(8) EAV; 5.0 m/s² A(8) ELV. Health effects: blanching of fingers (Raynaud’s), numbness, loss of grip, carpal tunnel.',
          'WBV (Whole-Body Vibration): 0.5 m/s² A(8) EAV; 1.15 m/s² A(8) ELV. Health effects: lower back pain, disc degeneration.',
          'Controls: Low-vibration tools, sharp blades, maintenance, job rotation, trigger-time limits, keeping hands warm/dry, anti-vibration cab seating, smooth haul roads.',
        ],
        legalRefs: ['Control of Vibration at Work Standards', 'Element 5 IG2'],
        keyLimits: [
          { label: 'HAV EAV / ELV', value: '2.5 / 5.0 m/s²', note: 'A(8) daily exposure' },
          { label: 'WBV EAV / ELV', value: '0.5 / 1.15 m/s²', note: 'A(8) daily exposure' },
        ],
        examCommandTip: 'Anti-vibration gloves alone DO NOT reliably protect against HAV—always propose low-vibration tools and reduced trigger time.',
      },
      {
        id: '5.3',
        code: '5.3',
        title: 'Ionising & Non-Ionising Radiation',
        beginnerExplanation:
          'Ionising radiation (like X-rays or radioactive sources) packs enough energy to damage DNA and cause cancer. Non-ionising radiation (UV sunlight, welding arc, lasers, microwaves) causes burns, eye damage, or skin aging.',
        beginnerAnalogy:
          'UV sunlight gives a sunburn (non-ionising); medical X-rays penetrate deep into cells (ionising).',
        beginnerHint:
          'Remember the 3 golden rules for radiation protection: Time (limit), Distance (stay back), Shielding (lead/concrete/curtains).',
        proDefinition:
          'Classification and mitigation of electromagnetic and particulate radiation hazards across ionising (alpha, beta, gamma, X-ray, neutron) and non-ionising (UV, visible/laser, IR, microwave, RF) spectra.',
        proKeyPoints: [
          'Ionising Hazards: Acute radiation sickness, burns, cancer, genetic/foetal harm.',
          'Non-Ionising Hazards: UV (arc eye, skin cancer), IR (thermal burns, cataracts), Lasers (permanent retinal injury), Microwaves (deep internal heating).',
          'Core Controls: Minimise exposure Time, maximise Distance (inverse square law), apply Shielding (paper/perspex/lead/welding screens), dose badges, controlled areas.',
        ],
        legalRefs: ['IAEA Safety Standards', 'Ionising Radiations Guidance'],
        examCommandTip: 'Time, Distance, and Shielding earn rapid structured marks in any radiation scenario.',
      },
      {
        id: '5.4',
        code: '5.4',
        title: '6 HSE Stress Management Standards, Violence & Substance Abuse',
        beginnerExplanation:
          'Long-term work stress causes real physical and mental illness. The HSE lists 6 root causes of work stress to keep in balance. Workplaces must also protect staff from aggressive customers/violence and manage alcohol or drug misuse fairly.',
        beginnerAnalogy:
          'Stress is like overloading a wooden bridge—eventually the weight of demands cracks the structure unless you add support.',
        beginnerHint:
          'Remember the 6 Stress Standards: Demands, Control, Support, Relationships, Role, Change.',
        proDefinition:
          'Psychosocial hazard management encompassing the six HSE Stress Management Standards, third-party/internal violence risk mitigation, and workplace substance misuse policy.',
        proKeyPoints: [
          '6 Stress Standards: (1) Demands (workload/hours); (2) Control (autonomy over work); (3) Support (manager/peer resources); (4) Relationships (preventing bullying/conflict); (5) Role (clarity, avoiding conflict); (6) Change (consultation during reorganisation).',
          'Workplace Violence Controls: Physical screens, panic alarms, CCTV, cash reduction, well-lit exits, conflict-resolution training, lone-worker check-ins.',
          'Substance Abuse: Clear policy, awareness training, confidential support/EAP, supervision, safety-critical testing where legally justified.',
        ],
        legalRefs: ['HSE Stress Management Standards', 'ISO 45003 (Psychological Health & Safety)'],
        examCommandTip: 'Never cite "tell workers to relax" as a main control—address organisational causes like Demands, Control, and Support.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-5-1',
        question: 'At what daily Hand-Arm Vibration (HAV) exposure value must an employer implement controls and begin health surveillance?',
        options: ['0.5 m/s² A(8)', '1.15 m/s² A(8)', '2.5 m/s² A(8)', '5.0 m/s² A(8)'],
        correctIndex: 2,
        beginnerFeedback: 'Correct! 2.5 m/s² is the HAV Action Value (warning level); 5.0 m/s² is the hard legal ceiling.',
        proFeedback: 'Correct. 2.5 m/s² A(8) is the statutory Exposure Action Value (EAV) for HAV.',
      },
      {
        id: 'qc-5-2',
        question: 'Which of the following is NOT one of the 6 HSE Stress Management Standards?',
        options: ['Demands', 'Control', 'Salary Bonus', 'Relationships'],
        correctIndex: 2,
        beginnerFeedback: 'Spot on! The 6 standards are Demands, Control, Support, Relationships, Role, and Change.',
        proFeedback: 'Correct. The six HSE standards are Demands, Control, Support, Relationships, Role, and Change.',
      },
    ],
  },
  {
    id: 'el-6',
    number: 6,
    unit: 'GIC2',
    unitLabel: 'Unit GIC2 / IG2 · Risk Assessment',
    title: 'Musculoskeletal Health',
    summaryBeginner:
      'Protect backs, wrists, and shoulders by designing workspaces to fit the worker (ergonomics), spotting repetitive strain injuries (WRULDs), and checking lifts with TILE.',
    summaryPro:
      'Covers work-related upper limb disorders (WRULDs), workstation and industrial ergonomics, manual handling risk assessment via TILE, and mechanical handling aids.',
    estimatedMinutes: 35,
    examWeightLabel: 'Core IG2 Assessment Category',
    diagramType: 'manualHandling',
    subTopics: [
      {
        id: '6.1',
        code: '6.1',
        title: 'Work-Related Upper Limb Disorders (WRULDs) & Ergonomics',
        beginnerExplanation:
          'Ergonomics means fitting the job to the human body—not twisting the human body to fit a bad desk or tool. Repeating tiny movements thousands of times or sitting awkwardly causes painful arm, wrist, and neck injuries called WRULDs.',
        beginnerAnalogy:
          'Typing on a laptop on your sofa all day is like driving a car with the seat pushed flat—pain is guaranteed eventually.',
        beginnerHint:
          'Risk factors for WRULDs: Repetition, Force, Awkward posture, Vibration, Duration/lack of breaks.',
        proDefinition:
          'Prevention of musculoskeletal disorders affecting the upper limbs (e.g., carpal tunnel syndrome, tenosynovitis, tendonitis) through ergonomic task, workstation, and tool design.',
        proKeyPoints: [
          'Risk Factors: Repetitive tasks, excessive force, static/awkward posture, prolonged duration, cold temperatures, vibration, poor rest breaks.',
          'DSE/Workstation Setup: Eye-level monitor, neutral wrists, lumbar support, feet flat (or footrest), anti-glare lighting, frequent micro-breaks.',
          'Controls: Automate repetitive work, ergonomically contoured tools, adjustable bench heights, job rotation, early symptom reporting.',
        ],
        legalRefs: ['Display Screen Equipment (DSE) Principles', 'Element 6 IG2'],
        examCommandTip: 'Pair ergonomic hardware fixes (adjustable bench/chair) with administrative pacing (micro-breaks/job rotation).',
      },
      {
        id: '6.2',
        code: '6.2',
        title: 'Manual Handling: The TILE Framework',
        beginnerExplanation:
          'Before lifting, pushing, or pulling anything heavy, avoid manual lifting if you can (use a trolley or hoist!). If you must lift, check four letters: TILE—Task, Individual, Load, Environment.',
        beginnerAnalogy:
          'Moving a heavy box up dark narrow stairs requires more planning than sliding the same box on a flat cart across a bright room.',
        beginnerHint:
          'Structure EVERY manual handling risk assessment around T – I – L – E headings.',
        proDefinition:
          'Structured assessment of manual handling operations (lifting, lowering, pushing, pulling, carrying) evaluating Task, Individual, Load, and Environmental risk determinants.',
        proKeyPoints: [
          'Task: Twisting, stooping, reaching away from torso, high repetition, long carrying distances, team lifting coordination.',
          'Individual: Strength, fitness, training, prior back injury, age, pregnancy, unsuitable clothing/footwear.',
          'Load: Heavy, bulky, unbalanced/shifting contents (liquids), sharp edges, hot/cold, difficult to grip.',
          'Environment: Slippery/uneven floors, stairs, narrow doorways, cramped headroom, poor lighting, extreme heat/cold.',
        ],
        legalRefs: ['Manual Handling Operations Hierarchy', 'Element 6 IG2'],
        examCommandTip: 'Always mention eliminating manual handling FIRST (e.g., forklift, pallet truck, vacuum hoist) before talking about lifting technique.',
      },
      {
        id: '6.3',
        code: '6.3',
        title: 'Mechanical Handling Aids & Safe Operation',
        beginnerExplanation:
          'Wheels, hoists, conveyors, and forklifts save spines—but they introduce new hazards like tipping over or crushing toes. They need regular checks, trained operators, and marked weight limits.',
        beginnerAnalogy:
          'Using a pallet jack beats carrying sacks, but overloading it on a slope turns it into a runaway sled.',
        beginnerHint:
          'Always mention Safe Working Load (SWL) markings and pre-use inspections for lifting aids.',
        proDefinition:
          'Selection, inspection, and safe deployment of mechanical handling aids (hoists, sack trucks, scissor lifts, roller conveyors, pallet trucks) reducing biomechanical load.',
        proKeyPoints: [
          'Avoid-Assess-Reduce hierarchy: Eliminate manual movement via automation/conveyors; use aids for residual tasks.',
          'Safety Requirements: Clearly marked Safe Working Load (SWL), routine maintenance & statutory thorough examination for lifting equipment, operator competence, level terrain.',
          'Sacks/Trolleys: Push rather than pull where safe; secure loads against shifting; brake wheels on gradients.',
        ],
        legalRefs: ['Lifting Equipment Safety Principles (LOLER/PUWER)'],
        examCommandTip: 'Remember that mechanical aids reduce manual handling risk while requiring separate transport/equipment controls.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-6-1',
        question: 'In a TILE manual handling assessment, checking whether the floor is wet and poorly lit belongs under which heading?',
        options: ['Task', 'Individual', 'Load', 'Environment'],
        correctIndex: 3,
        beginnerFeedback: 'Yes! Floor surfaces, space, lighting, and weather are all part of the Environment.',
        proFeedback: 'Correct. Workspace geometry, flooring, lighting, and microclimate sit under Environment.',
      },
    ],
  },
  {
    id: 'el-7',
    number: 7,
    unit: 'GIC2',
    unitLabel: 'Unit GIC2 / IG2 · Risk Assessment',
    title: 'Chemical and Biological Agents',
    summaryBeginner:
      'Discover how dangerous dusts, liquids, gases, and germs enter the body, how short-term vs. long-term harm works, what Workplace Exposure Limits (WELs) mean, and how to control asbestos, Legionella, and blood-borne viruses.',
    summaryPro:
      'Addresses hazardous substance forms, routes of entry, acute/chronic toxicity, WELs (LTEL/STEL), COSHH assessment, asbestos/Legionella/BBV controls, local exhaust ventilation, and RPE.',
    estimatedMinutes: 65,
    examWeightLabel: 'High IG2 Technical Depth',
    subTopics: [
      {
        id: '7.1',
        code: '7.1',
        title: 'Forms, Routes of Entry & Acute vs. Chronic Effects',
        beginnerExplanation:
          'Hazardous substances come as dust, fumes, vapours, gases, mists, or liquids. They enter your body in 4 ways: breathing (inhalation), swallowing (ingestion), through skin (absorption), or through cuts/needles (injection). Acute illness hits fast; chronic builds up slowly over years.',
        beginnerAnalogy:
          'Splashing acid that burns instantly is Acute; breathing brick dust for 20 years causing lung disease is Chronic.',
        beginnerHint:
          'Inhalation is the #1 most common route of entry in workplaces—always check breathing risks first!',
        proDefinition:
          'Physical states of hazardous agents (dust, mist, fume, vapour, gas, liquid, biological), primary physiological entry pathways, and temporal toxicological responses.',
        proKeyPoints: [
          'Forms: Dust (solid particles), Fume (vaporised metal condensed), Mist (liquid droplets), Vapour (evaporated liquid), Gas (airborne at ambient temp).',
          'Routes of Entry: Inhalation (fastest systemic route via alveoli), Ingestion (contaminated hands/food), Skin Absorption (solvents/pesticides), Injection (sharps/high-pressure jets).',
          'Acute Effects: Immediate/short-term onset (burns, giddiness, asphyxiation, acute asthma).',
          'Chronic Effects: Long latency/repeated exposure (asbestosis, silicosis, occupational cancer, dermatitis).',
        ],
        legalRefs: ['GHS/CLP Hazard Pictograms', 'COSHH Principles'],
        examCommandTip: 'Note the distinction between a vapour (from a liquid like solvent) and a fume (condensed molten metal, e.g., welding).',
      },
      {
        id: '7.2',
        code: '7.2',
        title: 'Workplace Exposure Limits (WELs) & COSHH Assessment',
        beginnerExplanation:
          'A Workplace Exposure Limit (WEL) tells you the highest safe amount of a chemical allowed in the air workers breathe. Always read the manufacturer’s Safety Data Sheet (SDS) first to see the danger and choose safe controls.',
        beginnerAnalogy:
          'Think of a WEL like a speed limit for invisible chemicals in the air—stay well below it, never cruise right on the edge.',
        beginnerHint:
          'WELs have two clocks: 8-hour shift average (LTEL) and 15-minute short burst (STEL).',
        proDefinition:
          'Statutory airborne exposure limits (EH40 WELs) integrated into a systematic COSHH assessment driven by Safety Data Sheet (16-section SDS) hazard intelligence.',
        proKeyPoints: [
          'LTEL (Long-Term Exposure Limit): Time-weighted average over 8 hours (ppm or mg/m³).',
          'STEL (Short-Term Exposure Limit): Peak exposure reference over 15 minutes (guards against acute effects).',
          'COSHH Steps: Identify hazardous substances & gather SDS; assess exposure & routes; prevent/adequately control (ERICPD); maintain controls (e.g., LEV examined every 14 months); monitor air & health surveillance; train & emergency plan.',
          'Limitations of WELs: Do not account for skin absorption, synergistic mixtures, or individual hypersensitivity.',
        ],
        legalRefs: ['EH40 Workplace Exposure Limits', 'GHS 16-Section SDS'],
        keyLimits: [
          { label: 'LTEL Reference', value: '8-hr TWA', note: 'Long-term shift average' },
          { label: 'STEL Reference', value: '15 min', note: 'Short-term peak exposure' },
        ],
        examCommandTip: 'Never treat a WEL as a "safe line"—the legal duty is to reduce exposure as low as reasonably practicable, especially for carcinogens.',
      },
      {
        id: '7.3',
        code: '7.3',
        title: 'Asbestos, Legionella & Blood-Borne Viruses',
        beginnerExplanation:
          'Three famous biological/mineral hazards: Asbestos hides in old building insulation and causes fatal lung disease decades later; Legionella grows in lukewarm water tanks (20–45°C) and spreads via spray/mist; Blood-Borne Viruses (Hepatitis B/C, HIV) spread via needles or blood splashes.',
        beginnerAnalogy:
          'Legionella loves warm bathwater (20–45°C)—keep cold water icy (<20°C) and hot water steaming (≥60°C) to starve it.',
        beginnerHint:
          'Remember: If asbestos is in good condition and undisturbed, leaving it sealed and managing it is often safer than ripping it out!',
        proDefinition:
          'Targeted statutory risk management for high-consequence mineral fibre (asbestos) and biological pathogens (Legionella pneumophila, blood-borne viruses).',
        proKeyPoints: [
          'Asbestos: Causes mesothelioma, lung cancer, asbestosis, pleural thickening. Survey/register, label, avoid disturbing, use licensed contractors for high-risk removal, stop work if accidentally found.',
          'Legionella: Thrives 20–45°C in stagnant water/aerosols (cooling towers, showers). Control: Cold < 20°C, Hot stored ≥ 60°C (distributed ≥ 50°C), flush unused outlets, descale/biocide, eliminate dead legs.',
          'Blood-Borne Viruses (BBVs): Hepatitis B/C, HIV via sharps/splashes. Controls: Safer needle devices, rigid sharps bins, never re-sheath needles, gloves/eye shields, vaccination (Hep B), post-exposure wash/reporting.',
        ],
        legalRefs: ['HSG274 (Legionella)', 'Control of Asbestos Principles'],
        keyLimits: [
          { label: 'Cold Water Max', value: '< 20°C', note: 'Legionella control' },
          { label: 'Hot Storage Min', value: '≥ 60°C', note: 'Legionella kill temp' },
        ],
        examCommandTip: 'In older building refurbishment scenarios, ALWAYS ask whether an asbestos refurbishment/demolition survey was done first.',
      },
      {
        id: '7.4',
        code: '7.4',
        title: 'Control Hierarchy, LEV & RPE',
        beginnerExplanation:
          'To stop toxic air, don’t just hand out paper masks! Eliminate or swap the chemical, enclose the tank, use Local Exhaust Ventilation (LEV) like a fume hood to pull dust away before workers breathe it, and use face-fit tested RPE last.',
        beginnerAnalogy:
          'An extractor hood over a sizzling stove catches smoke right at the pan (LEV) instead of making the cook wear a scuba mask.',
        beginnerHint:
          'Tight-fitting dust masks require clean-shaven faces and a proper Face-Fit Test—beards break the seal!',
        proDefinition:
          'Engineering and protective controls for airborne hazards: substitution, closed processes, Local Exhaust Ventilation (capture hood, ducting, filter, fan, discharge), and Respiratory Protective Equipment selection.',
        proKeyPoints: [
          'LEV Components: Hood/capture zone, ductwork, air cleaner/filter, fan, safe exhaust discharge.',
          'RPE Categories: Respirators (filter ambient air—NEVER use in oxygen-deficient spaces!) vs. Breathing Apparatus (supplies independent clean air).',
          'RPE Factors: Assigned Protection Factor (APF), face-fit testing, compatibility with other PPE, maintenance/storage, user training.',
        ],
        legalRefs: ['HSE HSG53 (RPE at Work)', 'HSG258 (LEV)'],
        examCommandTip: 'Always specify "filter respirator vs. breathing apparatus" if oxygen deficiency is possible (e.g., confined spaces).',
      },
    ],
    quickCheck: [
      {
        id: 'qc-7-1',
        question: 'Which temperature range allows Legionella bacteria to multiply most rapidly in water systems?',
        options: ['0°C to 10°C', '20°C to 45°C', '60°C to 75°C', '80°C to 100°C'],
        correctIndex: 1,
        beginnerFeedback: 'Correct! That lukewarm 20–45°C danger zone is why cold water stays below 20°C and hot tanks stay at 60°C+.',
        proFeedback: 'Correct. Optimal Legionella proliferation occurs between 20°C and 45°C; statutory control brackets sit outside this band.',
      },
      {
        id: 'qc-7-2',
        question: 'Why must a filtering respirator NEVER be relied upon inside an oxygen-deficient confined space?',
        options: [
          'It filters out oxygen molecules',
          'It only filters contaminants—it cannot create or supply breathable oxygen',
          'It is too heavy for ladders',
          'Filters expire in 2 minutes outdoors',
        ],
        correctIndex: 1,
        beginnerFeedback: 'Right! A filter mask cleans the air around you—if there is no oxygen, you need supplied-air Breathing Apparatus.',
        proFeedback: 'Correct. Respirators purify ambient air and offer zero protection against hypoxia; independent Breathing Apparatus (BA) is mandatory.',
      },
    ],
  },
  {
    id: 'el-8',
    number: 8,
    unit: 'GIC2',
    unitLabel: 'Unit GIC2 / IG2 · Risk Assessment',
    title: 'General Workplace Issues',
    summaryBeginner:
      'Everyday big killers: working at height, confined spaces, lone workers, slips & trips, forklifts mixing with pedestrians, and driving for work—plus clean welfare basics.',
    summaryPro:
      'Covers workplace welfare standards, work at height hierarchy/scaffolding/ladders, confined spaces, lone working, slips/trips prevention, pedestrian/vehicle segregation, and work-related driving.',
    estimatedMinutes: 65,
    examWeightLabel: 'Very High IG2 Scenario Frequency',
    subTopics: [
      {
        id: '8.1',
        code: '8.1',
        title: 'Health, Welfare & Work Environment',
        beginnerExplanation:
          'Every decent workplace needs basic human essentials: clean drinking water, sanitary toilets, washing facilities, somewhere dry to eat/rest, clean fresh air, comfortable lighting, and safe room temperature.',
        beginnerAnalogy:
          'You cannot expect sharp focus from workers who don’t have clean drinking water, proper lighting, or a warm breakroom.',
        beginnerHint:
          'Think welfare checklist: Drinking water, Toilets, Washing, Changing/Lockers, Rest/Eating area, Ventilation, Temperature, Lighting.',
        proDefinition:
          'Statutory baseline welfare and environmental standards protecting physiological health, hygiene, dignity, and visual/thermal ergonomics.',
        proKeyPoints: [
          'Sanitary & Washing: Clean, ventilated, hot/cold running water, soap, drying means, sufficient ratios.',
          'Rest & Refreshment: Wholesome drinking water, hygienic area away from contaminated tasks, seating, heating food, provision for pregnant/nursing workers.',
          'Environment: Adequate ventilation, comfortable temperature (reasonable thermal comfort), natural/task lighting without glare or stroboscopic flicker.',
        ],
        legalRefs: ['Workplace Health, Safety & Welfare Principles', 'ILO C155'],
        examCommandTip: 'Don’t overlook missing welfare facilities (e.g., cold breakrooms or blocked wash basins) during IG2 site assessments.',
      },
      {
        id: '8.2',
        code: '8.2',
        title: 'Working at Height Hierarchy, Scaffolding & Ladders',
        beginnerExplanation:
          'Falls from height are a leading cause of death. Always ask 3 questions in order: (1) Can I AVOID working up high? (2) Can I PREVENT a fall (guardrails/scaffolds)? (3) Can I MINIMISE harm if a fall happens (nets/harnesses)? Ladders are for short, light jobs only!',
        beginnerAnalogy:
          'Using a telescopic brush from the ground to wash windows (Avoid) beats standing on a roof edge wearing a harness (Minimise).',
        beginnerHint:
          'Remember the 3-step ladder angle rule: 1 unit out for every 4 units up (75° angle) + 3 points of contact!',
        proDefinition:
          'Risk hierarchy for Work at Height (Avoid → Prevent → Minimise) governing collective edge protection, tube-and-fitting/tower scaffolds, MEWPs, and restricted ladder use.',
        proKeyPoints: [
          'Hierarchy: (1) Avoid work at height; (2) Prevent falls (guardrails, scaffolds, MEWPs); (3) Minimise distance/consequences (safety nets, airbags, fall-arrest harness).',
          'Scaffolding Controls: Level firm base/sole boards, standards, ledgers, transoms, bracing, ties to building, guardrails (top rail, mid-rail, toe board), safe access, weekly inspection/tag.',
          'Ladder Rules: Only short-duration, low-risk work; inspect pre-use; secure/tie top; 4:1 angle (~75°); extend 1m past landing; 3 points of contact; keep belt buckle between stiles.',
          'Fragile Roofs: Crawling boards, warning signage, permanent edge barriers.',
        ],
        legalRefs: ['Work at Height Hierarchy', 'Element 8 IG2'],
        keyLimits: [
          { label: 'Ladder Angle', value: '1 : 4 (75°)', note: '1 unit out per 4 units up' },
          { label: 'Landing Extension', value: '≥ 1 metre', note: 'Above stepping-off point' },
        ],
        examCommandTip: 'Collective protection (guardrails/nets) ALWAYS outranks personal fall-arrest harnesses in exam marking.',
      },
      {
        id: '8.3',
        code: '8.3',
        title: 'Confined Spaces & Lone Working',
        beginnerExplanation:
          'A confined space is any enclosed area (tank, sewer, silo, deep pit) where you could suffocate, drown, burn, or pass out from toxic fumes. Rule #1: avoid going in. Lone workers (security guards, remote drivers) need scheduled check-ins and panic alarms.',
        beginnerAnalogy:
          'A grain silo looks harmless from outside—one collapse or pocket of stale air inside becomes fatal in seconds.',
        beginnerHint:
          'Never rush into a confined space to rescue a collapsed mate—many rescuers die alongside the first victim! Call trained rescue teams.',
        proDefinition:
          'Management of substantially enclosed spaces presenting specified foreseeable risks (fire, explosion, loss of consciousness, asphyxiation, drowning, free-flowing solids) and isolated/lone worker vulnerability.',
        proKeyPoints: [
          'Confined Space Controls: Avoid entry (remote cameras/cleaning); Permit-to-Work; atmospheric testing (O₂, LEL, toxics); forced ventilation; mechanical/electrical isolation; intrinsically safe lighting; trained standby person; pre-arranged rescue harness/tripod/BA.',
          'Lone Working Controls: Avoid high-risk lone tasks (confined spaces, live HV); communication checks/buddy systems; GPS man-down alarms; vehicle tracking; clear escalation protocol.',
        ],
        legalRefs: ['Confined Spaces Entry Principles', 'HSE INDG73 (Lone Workers)'],
        examCommandTip: 'Always list an emergency rescue plan BEFORE entry—improvised rescues cause double fatalities.',
      },
      {
        id: '8.4',
        code: '8.4',
        title: 'Slips, Trips, Safe Movement & Work-Related Driving',
        beginnerExplanation:
          'Slips happen on wet/oily floors; trips happen over trailing cables or uneven tiles. Moving vehicles (forklifts, HGVs) are deadly around pedestrians—always keep people and machines physically separated. Driving for work requires checking the Driver, Vehicle, and Journey.',
        beginnerAnalogy:
          'Think of a busy airport: passengers walk behind steel barriers on sidewalks while planes and baggage trucks stick to painted lanes.',
        beginnerHint:
          'In vehicle safety, ALWAYS lead with physical barriers, one-way routes, and reversing elimination—painted lines alone are weak!',
        proDefinition:
          'Prevention of slip/trip injuries, workplace transport risk management (safe site, safe vehicle, safe driver), and occupational road safety controls.',
        proKeyPoints: [
          'Slips & Trips: Clean-as-you-go, slip-resistant flooring, cord management, good lighting, level walkways, appropriate footwear, immediate spill containment.',
          'Workplace Transport: Segregation (barriers, footbridges, separate doors), one-way traffic flows, speed limits/bumps, blind-spot mirrors, reversing alarms/blue-spots, banksmen (last resort), pre-use vehicle checks, certified operators.',
          'Work-Related Driving: Safe Driver (licence, health, fatigue breaks, no handheld phones); Safe Vehicle (MOT/maintenance, load security); Safe Journey (realistic schedules, route/weather checks).',
        ],
        legalRefs: ['HSE HSG136 (Workplace Transport Safety)'],
        examCommandTip: 'Don’t propose "use a banksman" as your first choice—eliminating reversing with a one-way loop is much higher up ERICPD.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-8-1',
        question: 'What is the highest priority in the Working at Height hierarchy?',
        options: [
          'Wear a full-body safety harness clipped to an anchor point',
          'Avoid working at height altogether where reasonably practicable',
          'Install safety nets directly beneath the roof trusses',
          'Use a buddy system to foot the bottom of the ladder',
        ],
        correctIndex: 1,
        beginnerFeedback: 'Spot on! If you can do the job safely from the ground (avoiding height), you eliminate the fall hazard completely.',
        proFeedback: 'Correct. Avoid → Prevent → Minimise governs all work-at-height planning.',
      },
    ],
  },
  {
    id: 'el-9',
    number: 9,
    unit: 'GIC2',
    unitLabel: 'Unit GIC2 / IG2 · Risk Assessment',
    title: 'Work Equipment',
    summaryBeginner:
      'Learn the 5 main ways machines physically injure people, how safety guards keep fingers out, safe use of hand tools, and how LOTO padlocks protect engineers during repairs.',
    summaryPro:
      'Details mechanical and non-mechanical machinery hazards, safeguarding types (fixed, interlocked, adjustable, trip), hand-held tool controls, maintenance safety, and Lock-Out / Tag-Out (LOTO).',
    estimatedMinutes: 45,
    examWeightLabel: 'Core IG2 Workshop & Maintenance Element',
    subTopics: [
      {
        id: '9.1',
        code: '9.1',
        title: 'Hand-Held Tools & Machinery Mechanical Hazards',
        beginnerExplanation:
          'Hand tools (hammers, chisels, knives) cause cuts and flying eye injuries when worn or misused. Powered machines cause severe trauma in 5 main ways: grabbing/tangling clothing, crushing/trapping fingers, hitting you, direct cutting/stabbing contact, or flinging sharp pieces out.',
        beginnerAnalogy:
          'A spinning lathe grabs a loose sleeve (entanglement); a hydraulic press squashes hands (trapping); a broken grinding wheel shoots shards (ejection).',
        beginnerHint:
          'Memorise the 5 mechanical hazard names: Entanglement, Trapping (crushing/shearing/drawing-in), Impact, Contact (cutting/puncture/friction), Ejection.',
        proDefinition:
          'Hazard taxonomy covering unpowered/powered hand tools, mechanical injury mechanisms (entanglement, trapping, impact, contact, ejection), and non-mechanical energies (noise, vibration, heat, radiation, electricity, fluids).',
        proKeyPoints: [
          'Hand-Held Tools: Mushroomed chisels, split handles, blunt blades—require correct tool selection, routine inspection, repair/replacement, eye protection.',
          'Mechanical Hazards: Entanglement (rotating shafts), Trapping (crushing/shearing/in-running nips), Impact (robotic arms/reciprocating rams), Contact (saw blades/abrasion), Ejection (swarf/bursting discs).',
          'Non-Mechanical Hazards: Electricity, high-pressure hydraulic fluid injection, thermal extremes, noise/vibration, hazardous dusts/fumes, radiation.',
        ],
        legalRefs: ['PUWER Principles', 'Element 9 IG2'],
        examCommandTip: 'Always name the EXACT mechanical hazard in IG2 scenarios (e.g., "entanglement on unguarded rotating shaft", not just "machine danger").',
      },
      {
        id: '9.2',
        code: '9.2',
        title: 'Machine Safeguarding Types',
        beginnerExplanation:
          'Different guards fit different jobs: Fixed guards bolt shut (best when you rarely open them); Interlocked guards shut off power the instant you open the door; Adjustable guards cover unused parts of a saw blade; Trip devices (like laser curtains) stop the machine if a hand breaks the beam.',
        beginnerAnalogy:
          'A microwave door is an interlocked guard—open it and the microwave stops immediately.',
        beginnerHint:
          'Fixed guards require a tool to remove them (never thumb-screws!).',
        proDefinition:
          'Engineering safeguard hierarchy protecting access to dangerous parts: fixed, interlocked, adjustable/self-adjusting guards, trip devices, and two-hand controls.',
        proKeyPoints: [
          'Fixed Guard: Physical barrier secured by fasteners requiring a tool; simple, reliable, lowest maintenance; not practical for frequent access.',
          'Interlocked Guard: Linked to machine control/power so opening halts hazardous motion; ideal for frequent access; requires periodic interlock testing.',
          'Adjustable / Self-Adjusting: Manually or spring-adjusted to expose only the necessary blade section (e.g., circular saw, wood planer).',
          'Trip Devices: Light curtains, pressure mats, probe bars—stop motion instantaneously upon breach; relies on braking/stopping time.',
          'Two-Hand Controls / Hold-to-Run: Ensures operator’s hands remain clear of danger zone (does not protect bystanders).',
        ],
        legalRefs: ['ISO 12100 / ISO 14120 Machinery Safety'],
        examCommandTip: 'Match the guard type to how often workers access the hazard (rare access = fixed; frequent = interlocked).',
      },
      {
        id: '9.3',
        code: '9.3',
        title: 'Maintenance Safety & Lock-Out / Tag-Out (LOTO)',
        beginnerExplanation:
          'More people die repairing machines than running them—because guards are taken off. LOTO stops someone accidentally flipping the switch back on: isolate the power, padlock it shut with your personal lock, add a warning tag, drain stored energy, and test it is dead!',
        beginnerAnalogy:
          'Like keeping the car keys inside your own pocket while lying underneath the engine fixing the brakes.',
        beginnerHint:
          'Don’t forget stored energy—air pressure, hydraulic fluid, heavy suspended arms, and coiled springs can still move after unplugging!',
        proDefinition:
          'Safe maintenance governance employing positive energy isolation and Lock-Out / Tag-Out (LOTO) procedures to prevent unexpected energisation or release of stored energy.',
        proKeyPoints: [
          'LOTO Sequence: (1) Inform affected staff; (2) Shut down normally; (3) Isolate all energy sources (electric, pneumatic, hydraulic, gravity); (4) Apply personal padlock & tag (multi-lock hasp for teams); (5) Dissipate/chock stored energy; (6) Verify zero-energy state ("try-out").',
          'Re-energisation: Clear tools/workers, replace ALL guards before restarting, remove own locks only, notify operators.',
          'Permit-to-Work: Used for complex, high-energy, or multi-contractor maintenance.',
        ],
        legalRefs: ['PUWER Regulation 19 (Isolation)', 'Element 9 IG2'],
        examCommandTip: 'Always include "verify dead / try-out" and "dissipate stored energy" when explaining LOTO.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-9-1',
        question: 'Which machine guard is most suitable where an operator must open the enclosure frequently to clear jams or swap workpieces?',
        options: [
          'Welded fixed guard',
          'Interlocked guard linked to power isolation',
          'Warning sticker alone',
          'Floor tape perimeter',
        ],
        correctIndex: 1,
        beginnerFeedback: 'Correct! Interlocked guards automatically stop the machine when opened so operators can safely reach inside.',
        proFeedback: 'Correct. An interlocked guard prevents access during hazardous motion while permitting frequent safe entry.',
      },
    ],
  },
  {
    id: 'el-10',
    number: 10,
    unit: 'GIC2',
    unitLabel: 'Unit GIC2 / IG2 · Risk Assessment',
    title: 'Fire',
    summaryBeginner:
      'Master the Fire Triangle (remove one side to kill the fire), how fire spreads through walls and air, the fire classes (A, B, C, D, F & Electrical) with the right extinguishers, and safe escape routes.',
    summaryPro:
      'Covers combustion chemistry (fire triangle), heat transmission modes, fire classification/extinguishers, fire risk assessment, detection/alarm systems, and means of escape design.',
    estimatedMinutes: 50,
    examWeightLabel: 'Guaranteed Exam Staple',
    diagramType: 'fireTriangle',
    subTopics: [
      {
        id: '10.1',
        code: '10.1',
        title: 'Fire Triangle & Heat Transmission',
        beginnerExplanation:
          'Fire needs three ingredients: Fuel, Oxygen, and Heat. Take any ONE away and the fire dies. Fire spreads in 4 ways: through solid metal/walls (Conduction), rising hot smoke/air (Convection), invisible heat waves across gaps (Radiation), or direct flames jumping fuel-to-fuel (Direct Burning).',
        beginnerAnalogy:
          'A metal spoon left in hot soup burns your fingers (Conduction); hot air rises to heat an upstairs ceiling (Convection); a campfire warms your face from afar (Radiation).',
        beginnerHint:
          'Always link fire spread controls to these 4 methods—like closing fire doors to block convection smoke!',
        proDefinition:
          'Combustion triangle (fuel, oxidiser, ignition energy) and the four thermodynamic/physical mechanisms of fire propagation: conduction, convection, radiation, and direct burning.',
        proKeyPoints: [
          'Fire Triangle Removal: Cooling (remove Heat), Smothering (remove Oxygen), Starvation (remove Fuel).',
          'Conduction: Heat transfer through solid materials (e.g., steel I-beams passing through fire walls).',
          'Convection: Buoyant hot gases/smoke rising into stairwells/ceiling voids, spreading laterally and igniting upper floors.',
          'Radiation: Infrared electromagnetic waves igniting nearby combustibles without direct flame contact.',
          'Direct Burning: Flame contact / burning brands / dripping plastics.',
        ],
        legalRefs: ['Element 10 IG2', 'Fire Science Fundamentals'],
        examCommandTip: 'Convection is the single fastest driver of smoke and fire spread inside multi-storey buildings.',
      },
      {
        id: '10.2',
        code: '10.2',
        title: 'Classes of Fire & Extinguisher Selection',
        beginnerExplanation:
          'Using the wrong extinguisher can cause an explosion! Water on cooking oil creates a fireball; water on live wires causes electrocution. Match the fuel class (A, B, C, D, F or Electrical) to the colour-coded cylinder.',
        beginnerAnalogy:
          'Like using the right key for a lock—red Water for wood (A), cream Foam for fuel (B), yellow Wet Chemical for fryers (F), black CO₂ for live electrics.',
        beginnerHint:
          'Note: "Class E" is NOT an official European/UK class—just call it Electrical fires and turn off power first!',
        proDefinition:
          'EN 2 fire classification governing extinguishing media compatibility, suppression mechanisms, and fatal mismatch hazards.',
        proKeyPoints: [
          'Class A (Solids): Water (red), Foam (cream), ABC Powder (blue).',
          'Class B (Flammable Liquids): Foam (cream), CO₂ (black), Powder (blue). NEVER water jet.',
          'Class C (Flammable Gases): Isolate gas supply first; specialist Powder only if safe.',
          'Class D (Metals): Specialist M28/L2 Powder. NEVER water (explosive hydrogen reaction).',
          'Class F (Cooking Oils/Fats): Wet Chemical (yellow — saponification). NEVER water.',
          'Electrical (Live Equipment): CO₂ (black) or Powder (residue). NEVER water/foam/wet chemical.',
        ],
        legalRefs: ['EN 2 / EN 3 Extinguisher Standards'],
        examCommandTip: 'Check the interactive Quick Reference Vault for a printable Class-to-Extinguisher chart.',
      },
      {
        id: '10.3',
        code: '10.3',
        title: 'Fire Risk Assessment, Detection, Alarms & Means of Escape',
        beginnerExplanation:
          'A fire risk assessment checks fuel + ignition sources, who could be trapped, how to spot smoke early, how to raise the alarm, and how everyone gets out smoothly through unlocked fire exits that swing outwards.',
        beginnerAnalogy:
          'Imagine everyone blindfolded in smoke—wide, clearly lit, outward-opening doors with zero stacked boxes save lives.',
        beginnerHint:
          'Remember: Fire doors must NEVER be wedged open—use magnetic hold-open devices wired to the fire alarm if needed!',
        proDefinition:
          'Five-step Fire Risk Assessment integrating compartmentation, automatic fire detection (optical, ionisation, heat, flame), audible/visual alarms, and engineered means of escape.',
        proKeyPoints: [
          'Detection: Ionisation/optical smoke detectors, rate-of-rise/fixed heat detectors, infrared/UV flame detectors, manual call points (break-glass).',
          'Means of Escape Criteria: Travel distance limits, adequate corridor/exit width, at least two alternative routes where possible, unlocked push-bar doors opening in direction of travel, fire-resistant enclosures (FD30/FD60 doors with self-closers), emergency lighting, photoluminescent signage, safe assembly point.',
          'Personal Emergency Evacuation Plans (PEEPs): Required for mobility, sensory, or cognitive impaired occupants.',
        ],
        legalRefs: ['Regulatory Reform (Fire Safety) Principles', 'BS 5839 Fire Alarms'],
        examCommandTip: 'Always check whether fire doors are kept unlocked, unobstructed, and opening outward in direction of escape.',
      },
    ],
    quickCheck: [
      {
        id: 'qc-10-1',
        question: 'Which fire extinguisher is specifically designed for a Class F deep-fat fryer fire?',
        options: ['Water (red)', 'Wet Chemical (yellow)', 'CO₂ (black)', 'Standard Foam (cream)'],
        correctIndex: 1,
        beginnerFeedback: 'Correct! Wet Chemical cools the hot oil and turns the top into a smothering soapy crust.',
        proFeedback: 'Correct. Wet chemical agents suppress Class F fires via saponification and sustained cooling.',
      },
      {
        id: 'qc-10-2',
        question: 'Hot smoke rising up an open stairwell and igniting papers on the third floor demonstrates which heat transfer mechanism?',
        options: ['Conduction', 'Convection', 'Radiation', 'Saponification'],
        correctIndex: 1,
        beginnerFeedback: 'Yes! Rising hot air and smoke is Convection—the #1 reason fire doors must stay shut.',
        proFeedback: 'Correct. Buoyant vertical transport of heated combustion gases constitutes convection.',
      },
    ],
  },
  {
    id: 'el-11',
    number: 11,
    unit: 'GIC2',
    unitLabel: 'Unit GIC2 / IG2 · Risk Assessment',
    title: 'Electricity',
    summaryBeginner:
      'Electricity gives zero warning—you can’t see or smell a live wire. Learn the 5 main hazards, how PAT testing checks plug-in gear, and how fuses, earthing, 110V CTE tools, and RCD switches (30mA/30ms) save lives.',
    summaryPro:
      'Examines electrical hazards (shock, burns, fire/explosion, arcing, secondary falls), Portable Appliance Testing (PAT), protective devices (fuses/MCBs, earthing, double insulation, isolation), 110V CTE reduced low voltage, and RCD protection (30mA/30ms).',
    estimatedMinutes: 45,
    examWeightLabel: 'High IG2 Technical Controls Element',
    subTopics: [
      {
        id: '11.1',
        code: '11.1',
        title: 'Electrical Hazards (Shock, Burns, Fire, Arcing, Falls)',
        beginnerExplanation:
          'Even normal 230V wall electricity can stop a human heart in less than a second. Beyond electric shock, faulty wiring causes deep burns, workplace fires, blinding arc-flashes, and secondary falls off ladders when startled.',
        beginnerAnalogy:
          'A frayed drill cord on a wet ladder creates a double trap: the shock itself, plus falling to the floor when muscles spasm.',
        beginnerHint:
          'Don’t stop at "electric shock" in exams—list Burns, Fire/Explosion, Arcing, and Secondary Falls too!',
        proDefinition:
          'Pathophysiological and energetic hazards of electricity including direct/indirect contact shock, Joule heating burns, ignition of explosive atmospheres, arc flash/blast, and secondary trauma.',
        proKeyPoints: [
          'Electric Shock: Ventricular fibrillation, respiratory arrest, muscular contraction ("cannot let go"). Severity depends on Voltage, Current, Path through body, Duration, AC vs. DC, skin wetness/resistance.',
          'Burns: Direct thermal contact burns and deep internal tissue burns along current path.',
          'Fires & Explosions: Overloaded circuits, loose terminals, sparks in flammable dust/vapour zones.',
          'Arcing: Intense UV flash burns, molten metal ejection, blinding glare.',
          'Secondary Hazards: Falling from height or recoil into moving machinery upon receiving shock.',
        ],
        legalRefs: ['Electricity at Work Principles', 'Element 11 IG2'],
        examCommandTip: 'Always state the factors determining shock severity: Voltage, Current, Path, Duration, Frequency (AC/DC), and Resistance (wetness).',
      },
      {
        id: '11.2',
        code: '11.2',
        title: 'Protective Systems: Fuses, Earthing, Isolation, 110V CTE & RCDs',
        beginnerExplanation:
          'Electricity uses layered shields: Fuses melt if too much current flows (protects wires from fire); Earthing gives leaking power a safe escape path into the ground; 110V CTE power halves shock voltage to just 55V outdoors; RCDs (30mA/30ms) snap off power faster than a heartbeat if you touch a live wire.',
        beginnerAnalogy:
          'A fuse protects the building from burning down; an RCD (30mA/30ms) protects YOU from dying.',
        beginnerHint:
          'Memorise these exact exam numbers: 110V CTE = 55V to earth; RCD = 30 mA / 30 ms.',
        proDefinition:
          'Engineering protection layers preventing fatal contact voltage and thermal faults: overcurrent protection, protective earthing, double insulation, positive isolation, reduced low voltage, and residual current devices.',
        proKeyPoints: [
          'Fuses / MCBs: Interrupt excess current to prevent overheating and fire (NOT sensitive enough to prevent fatal shock alone).',
          'Earthing: Low-impedance path sending fault current to earth, rapidly blowing the fuse/MCB.',
          'Double Insulation (Class II): Two independent layers of insulation (square-within-a-square symbol); no earth connection required.',
          'Isolation: Physical disconnection and lock-off before maintenance, verified "dead" with approved voltage indicator.',
          'Reduced Low Voltage (110V CTE): Centre-tapped transformer limits voltage to earth to 55V AC (preferred for construction/damp sites).',
          'RCD (Residual Current Device): Monitors live/neutral imbalance and trips rapidly at 30 mA within 30 ms to prevent ventricular fibrillation. Regular "TEST" button checks required.',
        ],
        legalRefs: ['BS 7671 / IEC 60364', 'HSE HSG107'],
        keyLimits: [
          { label: 'Personnel RCD', value: '30 mA / 30 ms', note: 'Sensitivity / max trip time' },
          { label: '110V CTE Fault', value: '55 V AC', note: 'Max voltage to earth' },
        ],
        examCommandTip: 'Explicitly contrast fuses (protect equipment/cables) with RCDs (protect human life).',
      },
      {
        id: '11.3',
        code: '11.3',
        title: 'Portable Appliance Testing (PAT) & User Checks',
        beginnerExplanation:
          'Checking plug-in tools takes three levels: (1) Quick look by the user BEFORE plugging in (cracked case, frayed cable?); (2) Scheduled formal visual check; (3) Instrument PAT test by a competent person measuring earth resistance and insulation.',
        beginnerAnalogy:
          'Like driving: you check your tyres before a trip (user check), and a mechanic runs computer diagnostics every year (PAT test).',
        beginnerHint:
          'Risk dictates test frequency: a dusty building-site drill needs testing far more often than an untouched office lamp!',
        proDefinition:
          'Risk-based inspection and electrical testing regime for portable and transportable equipment ensuring continued electrical integrity.',
        proKeyPoints: [
          'User Pre-Use Checks: Visually inspect plug casing, cable sheath, strain relief, burn marks, socket condition; stop use and tag faulty items immediately.',
          'Formal Visual Inspection: Internal plug wiring (correct fuse rating, tight terminals, intact cord grip), documented.',
          'Combined Inspection & Testing (PAT): Instrument tests for earth continuity, insulation resistance, and polarity.',
          'Frequency Determinants: Equipment class (Class I vs. II), operating environment (wet/construction vs. office), usage intensity, historical fault rate.',
        ],
        legalRefs: ['HSE INDG236 (Maintaining Portable Electric Equipment)'],
        examCommandTip: 'Avoid claiming "every appliance legally needs an annual sticker"—frequency must be risk-based!',
      },
    ],
    quickCheck: [
      {
        id: 'qc-11-1',
        question: 'Why does a 110V Centre-Tapped to Earth (CTE) system significantly improve safety on damp construction sites?',
        options: [
          'It eliminates all electrical current',
          'It limits the maximum fault voltage to earth to 55V AC',
          'It replaces the need for PAT testing',
          'It automatically extinguishes electrical fires',
        ],
        correctIndex: 1,
        beginnerFeedback: 'Spot on! Splitting 110V around earth means any accidental shock hits you with half the voltage (55V) instead of 230V.',
        proFeedback: 'Correct. A centre-tapped 110V secondary caps maximum touch voltage to earth at 55V AC, greatly reducing fibrillation risk.',
      },
      {
        id: 'qc-11-2',
        question: 'What is the standard sensitivity and trip-time specification for an RCD providing personal shock protection?',
        options: ['13 A / 5 seconds', '100 mA / 300 ms', '30 mA / 30 ms', '5 V / 50 ms'],
        correctIndex: 2,
        beginnerFeedback: 'Nailed it! 30 mA sensitivity tripping within 30 milliseconds cuts power faster than a heartbeat can fatally disrupt.',
        proFeedback: 'Correct. Standard personnel protection RCDs are rated at 30 mA residual current operating within 30 ms.',
      },
    ],
  },
];

export const ALL_SUBTOPIC_IDS = SYLLABUS_ELEMENTS.flatMap((el) =>
  el.subTopics.map((st) => st.id)
);
