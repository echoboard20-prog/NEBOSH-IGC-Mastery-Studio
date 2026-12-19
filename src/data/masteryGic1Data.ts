import type { SubTopicMasteryPack } from '../types';

export const MASTERY_GIC1: Record<string, SubTopicMasteryPack> = {
  '1.1': {
    subTopicId: '1.1',
    flashcards: [
      {
        id: 'fc-1.1-1',
        category: 'Definition',
        front: 'What are the 3 main reasons an organisation should manage health & safety?',
        back: 'Moral (duty of care to prevent human suffering), Legal (obey laws, avoid fines/jail), and Financial (avoid costly accidents, downtime, and lost contracts).',
        memoryTrigger: 'M-L-F = "Make Life Fair": Moral heart, Legal rulebook, Financial wallet.',
      },
      {
        id: 'fc-1.1-2',
        category: 'Law & Duty',
        front: 'Give 3 legal consequences an employer can face after breaching safety law.',
        back: 'Preventive enforcement notices (improvement/prohibition), punitive criminal sanctions (fines/imprisonment), and compensatory civil claims by injured workers.',
        memoryTrigger: 'P-P-C = Prevent (stop notice), Punish (fine/jail), Compensate (pay victim).',
      },
      {
        id: 'fc-1.1-3',
        category: 'Definition',
        front: 'What does "moral reason" mean in a workplace safety exam answer?',
        back: 'Workers go to work to earn a living, not to be killed, injured, or made ill. Employers have an ethical duty of care to protect people and their families.',
        memoryTrigger: 'Think: Would you want your own sibling doing this job safely?',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-1.1-1',
        commandWord: 'Outline',
        marks: 6,
        question: 'Outline the moral, legal, and financial reasons why an organisation should maintain high standards of health and safety.',
        modelAnswer:
          'Moral: Every worker deserves to return home safely without pain, injury, or work-related ill-health, avoiding devastating impacts on families and communities. Legal: Governments enforce safety laws through improvement/prohibition notices, criminal fines, imprisonment, and civil compensation claims. Financial: Accidents drain cash via sick pay, repairs, downtime, fines, higher insurance premiums, and damaged reputation leading to lost business.',
        rubricPoints: [
          'Moral: Protecting workers from injury, disease, and suffering; duty of care',
          'Moral: Protecting dependants/families and wider community from harm',
          'Legal: Compliance with national laws & avoiding improvement/prohibition notices',
          'Legal: Avoiding criminal prosecution (fines/imprisonment) and civil claims',
          'Financial: Avoiding direct/indirect accident costs and downtime',
          'Financial: Protecting reputation, tenders, morale, and insurance premiums',
        ],
      },
      {
        id: 'sq-1.1-2',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR financial benefits of managing workplace health and safety effectively.',
        modelAnswer:
          '1. Reduced sick pay and medical/compensation payouts. 2. Less equipment damage and production downtime. 3. Lower employer liability insurance premiums over time. 4. Improved worker morale, retention, and stronger brand reputation helping win new contracts.',
        rubricPoints: [
          'Lower sickness absence / compensation costs',
          'Reduced plant damage & unplanned downtime',
          'Potential reduction in insurance premiums',
          'Better reputation / easier to win client tenders',
        ],
      },
      {
        id: 'sq-1.1-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain why a company’s size does NOT excuse it from the moral duty to protect workers.',
        modelAnswer:
          'Human pain, permanent disability, and death cause equal tragedy whether a worker is employed by a 5-person bakery or a 5,000-person factory. Society expects every employer who benefits from a worker’s labour to provide safe, healthy conditions regardless of turnover or headcount.',
        rubricPoints: [
          'Harm affects individuals and families identically regardless of employer size',
          'Ethical duty of care applies to every employer hiring people',
          'Small firms can often control basic hazards cheaply with simple steps',
          'Public and regulators do not accept low profit as a reason to injure staff',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-1.1-1',
        siteType: 'Packaging Factory',
        scenarioLines: [
          'A factory director skips repairing a broken machine guard to hit a Friday delivery target.',
          'The director tells supervisors: "We have insurance if anything happens—just keep running."',
          'Two hours later a packer loses two fingers, halting the line for three days.',
          'Inspectors arrive, shut the line down, and major clients cancel next month’s order.',
        ],
        question: 'Which statement BEST explains all three reasons this director’s decision failed?',
        options: [
          'Only legal reasons failed because the factory already had insurance.',
          'Moral (severe injury), Legal (shutdown/prosecution), and Financial (downtime & lost orders) all failed together.',
          'Only financial reasons failed because the machine broke down.',
          'None failed because Friday deadlines justify temporary risk.',
        ],
        correctIndex: 1,
        whyCorrect: 'Skipping a guard inflicted permanent human suffering (moral), triggered inspector enforcement (legal), and caused massive uninsured losses in downtime and cancelled contracts (financial).',
        whyWrong: [
          'Insurance does not erase human suffering, prevent prosecution, or pay for cancelled contracts.',
          '',
          'Ignoring a worker losing two fingers and regulatory shutdown misses the moral and legal failures completely.',
          'Production deadlines never legally or morally justify exposing workers to unguarded machinery.',
        ],
      },
    ],
  },
  '1.2': {
    subTopicId: '1.2',
    flashcards: [
      {
        id: 'fc-1.2-1',
        category: 'Definition',
        front: 'What is the Accident Cost Iceberg ratio (Insured vs. Uninsured)?',
        back: 'Insured costs sit above the waterline (small tip). Hidden uninsured costs sit below and are typically 8× to 36× larger than insured payouts.',
        memoryTrigger: 'Iceberg: tiny tip = insurance check; giant underwater block = real business loss.',
      },
      {
        id: 'fc-1.2-2',
        category: 'Definition',
        front: 'List 4 examples of UNINSURED indirect costs.',
        back: 'Production delays/downtime, incident investigation time, recruiting/training a replacement worker, lost customer contracts, damaged reputation.',
        memoryTrigger: 'Think of the invisible bills insurance refuses to touch.',
      },
      {
        id: 'fc-1.2-3',
        category: 'Threshold',
        front: 'Are criminal safety fines insured or uninsured?',
        back: 'ALWAYS UNINSURED (direct cost). It is illegal to insure against criminal penalties in almost every country.',
        memoryTrigger: 'Fine = paid straight from the company bank account.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-1.2-1',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR uninsured costs an employer may incur following a serious workplace injury.',
        modelAnswer:
          'Criminal fines imposed by the courts; production downtime and lost output; management time spent investigating the accident; cost of recruiting and training a temporary replacement; damage to corporate reputation and lost orders.',
        rubricPoints: [
          'Criminal fines / legal defence fees',
          'Lost production time / missed delivery deadlines',
          'Investigation & reporting administration time',
          'Hiring/training replacement staff or overtime pay',
        ],
      },
      {
        id: 'sq-1.2-2',
        commandWord: 'Outline',
        marks: 4,
        question: 'Outline the difference between direct costs and indirect costs using one workplace example for each.',
        modelAnswer:
          'Direct costs are immediate, easily measured bills directly caused by the accident (e.g., first-aid supplies or repairing a smashed forklift mast). Indirect costs are consequential knock-on business losses that ripple out afterwards (e.g., angry clients cancelling contracts due to late deliveries or staff morale dropping).',
        rubricPoints: [
          'Direct cost defined as immediate measurable expense',
          'Valid direct example (medical/repair/fine)',
          'Indirect cost defined as consequential/knock-on loss',
          'Valid indirect example (downtime/reputation/morale/retraining)',
        ],
      },
      {
        id: 'sq-1.2-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain why most workplace accident losses are NOT recovered through insurance policies.',
        modelAnswer:
          'Insurance typically covers only defined insured losses such as employee injury compensation and major insured property damage. It cannot legally pay criminal fines, nor does it reimburse lost productivity, overtime, management investigation hours, high policy deductibles/excesses, lost client goodwill, or higher future renewal premiums.',
        rubricPoints: [
          'Insurance cannot legally indemnify criminal fines',
          'Operational losses (downtime, investigation labour, retraining) are excluded',
          'Policy excesses/deductibles are paid directly by employer',
          'Future insurance renewal premiums rise after claims',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-1.2-1',
        siteType: 'Delivery Depot',
        scenarioLines: [
          'A delivery van hits a warehouse bollard; the bumper repair is covered by fleet insurance.',
          'The driver is off for 4 weeks, so the depot pays overtime to two colleagues.',
          'The safety officer spends 12 hours investigating and writing reports.',
          'A major supermarket drops the depot after two late morning deliveries.',
        ],
        question: 'Which item in this scenario is an INSURED direct cost?',
        options: [
          'The 12 hours spent writing the investigation report',
          'The supermarket cancelling its delivery contract',
          'The van bumper repair covered by fleet insurance',
          'The overtime wages paid to cover the injured driver',
        ],
        correctIndex: 2,
        whyCorrect: 'Fleet insurance pays directly to fix the physical bumper damage—making it an insured direct cost right at the tip of the iceberg.',
        whyWrong: [
          'Staff investigation hours are hidden, uninsured indirect costs.',
          'Lost customer contracts are major uninsured indirect costs.',
          '',
          'Overtime wages to cover absence are uninsured indirect costs.',
        ],
      },
    ],
  },
  '1.3': {
    subTopicId: '1.3',
    flashcards: [
      {
        id: 'fc-1.3-1',
        category: 'Law & Duty',
        front: 'What is the difference between ILO Convention C155 and Recommendation R164?',
        back: 'C155 is the binding international framework setting core duties. R164 is non-binding supplementary guidance explaining practical detail on how to apply C155.',
        memoryTrigger: 'C155 = Rulebook (law); R164 = Coaching Guide (practical advice).',
      },
      {
        id: 'fc-1.3-2',
        category: 'Law & Duty',
        front: 'Can an employer charge workers for required PPE under ILO C155?',
        back: 'NO. Article 16 states employers must provide adequate protective clothing and equipment at NO COST to workers.',
        memoryTrigger: 'Safety gear is ALWAYS free—never deducted from pay.',
      },
      {
        id: 'fc-1.3-3',
        category: 'Law & Duty',
        front: 'Name 4 core Worker Duties under ILO C155 Article 19.',
        back: 'Take reasonable care of self & others; follow safety instructions; use safety devices/PPE properly; report imminent serious danger & any accident/ill-health immediately.',
        memoryTrigger: 'C-F-U-R = Care, Follow, Use gear, Report danger.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-1.3-1',
        commandWord: 'Outline',
        marks: 6,
        question: 'Outline the main duties placed on employers by ILO Convention C155 (Article 16).',
        modelAnswer:
          'Employers must ensure workplaces, machinery, equipment, and processes under their control are safe and without risk to health. Chemical, physical, and biological substances must be handled safely. Adequate protective clothing and equipment must be provided free of charge. Employers must also provide clear information, instruction, training, supervision, and emergency/first-aid arrangements.',
        rubricPoints: [
          'Safe workplaces, plant, equipment, and processes',
          'Safe control of chemical, physical, and biological agents',
          'Provision of adequate PPE/protective clothing at no cost',
          'Information, instruction, training, and supervision',
          'Measures to deal with emergencies and accidents (including first aid)',
          'Prevent unnecessary physical or mental fatigue',
        ],
      },
      {
        id: 'sq-1.3-2',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR duties placed on workers under ILO Convention C155 (Article 19).',
        modelAnswer:
          '1. Take reasonable care of their own safety and others affected by their actions. 2. Comply with workplace safety instructions and procedures. 3. Use safety devices and PPE correctly without tampering. 4. Report immediately any situation presenting imminent and serious danger, as well as any accident or injury.',
        rubricPoints: [
          'Take reasonable care for own & others’ safety',
          'Comply with instructions/procedures',
          'Use safety devices/PPE properly',
          'Report imminent serious danger and accidents immediately',
        ],
      },
      {
        id: 'sq-1.3-3',
        commandWord: 'State',
        marks: 3,
        question: 'State THREE rights workers hold under ILO C155 and R164.',
        modelAnswer:
          '1. Right to receive adequate information and training in health and safety. 2. Right to be consulted and participate in safety decisions. 3. Right to remove themselves from imminent and serious danger without suffering retaliation or undue consequences.',
        rubricPoints: [
          'Adequate information and training',
          'Consultation and participation',
          'Removal from imminent serious danger without penalty',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-1.3-1',
        siteType: 'Food Processing Plant',
        scenarioLines: [
          'New night-shift cleaners are told to dilute strong bleach without gloves.',
          'The supervisor says: "Buy rubber gloves from the shop if you want them—we don’t supply them."',
          'When a cleaner refuses due to burning fumes, they are threatened with losing shifts.',
          'No training was ever given on mixing chemicals safely.',
        ],
        question: 'Which core ILO C155 principle is being violated when staff are told to buy their own gloves?',
        options: [
          'Workers must purchase their own PPE during probation.',
          'Employers must provide adequate protective equipment at no cost to workers.',
          'Recommendation R164 applies only to construction workers.',
          'Only supervisors are entitled to free safety gloves.',
        ],
        correctIndex: 1,
        whyCorrect: 'ILO C155 Article 16 clearly obligates employers to supply required PPE completely free of charge—plus training and chemical safety controls.',
        whyWrong: [
          'There is no probation exception; free PPE applies from day one.',
          '',
          'R164 applies across all branches of economic activity, not just construction.',
          'All exposed workers—regardless of role or shift—must receive free protective gear.',
        ],
      },
    ],
  },
  '1.4': {
    subTopicId: '1.4',
    flashcards: [
      {
        id: 'fc-1.4-1',
        category: 'Law & Duty',
        front: 'Name the 3 lifecycle stages of safe contractor management.',
        back: '1. Selection (pre-qualification checks). 2. Planning & Coordination (RAMS, induction, sharing hazards). 3. Monitoring (active site checks, stopping unsafe work, review).',
        memoryTrigger: 'Before hire → Before start → During work.',
      },
      {
        id: 'fc-1.4-2',
        category: 'Definition',
        front: 'List 5 documents to check when selecting a contractor.',
        back: 'H&S Policy, Risk Assessments/Method Statements (RAMS), competence/training certificates, accident & enforcement notice history, insurance certificates, and references.',
        memoryTrigger: 'P-R-C-A-I = Policy, RAMS, Competence, Accidents, Insurance.',
      },
      {
        id: 'fc-1.4-3',
        category: 'Law & Duty',
        front: 'Does hiring a contractor remove the client’s legal safety duty?',
        back: 'NO! Under shared-workplace duties (ILO C155 Art. 17), both the client and contractor must cooperate and protect everyone on site.',
        memoryTrigger: 'You can outsource the job, never the responsibility.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-1.4-1',
        commandWord: 'Identify',
        marks: 6,
        question: 'Identify SIX factors a client should check before selecting a contractor to work on site.',
        modelAnswer:
          '1. Copy of their H&S Policy. 2. Sample Risk Assessments and Method Statements (RAMS). 3. Worker competence, training, and licence certificates. 4. Past accident and ill-health statistics. 5. Enforcement notices or prosecutions. 6. Valid insurance certificates, references from previous clients, and membership of accredited safety schemes.',
        rubricPoints: [
          'Health & Safety Policy',
          'Risk Assessments & Method Statements (RAMS)',
          'Training/competence qualifications',
          'Accident/incident records & enforcement history',
          'Public/employer liability insurance',
          'References from similar past projects',
        ],
      },
      {
        id: 'sq-1.4-2',
        commandWord: 'Outline',
        marks: 4,
        question: 'Outline what information a client should share with a contractor during site induction.',
        modelAnswer:
          'Site-specific hazards (asbestos, overhead cables, forklifts, chemicals), emergency alarm signals and assembly points, first-aid locations, site rules/PPE zones, Permit-to-Work requirements, welfare facilities, and named site contacts for reporting issues.',
        rubricPoints: [
          'Site-specific hazards (services, asbestos, traffic, substances)',
          'Emergency procedures, alarms, exits, and assembly points',
          'Permit-to-Work and high-risk authorisation rules',
          'Welfare locations, PPE rules, and reporting contacts',
        ],
      },
      {
        id: 'sq-1.4-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain why ongoing monitoring of contractors is necessary even after passing selection checks.',
        modelAnswer:
          'Contractors may hold excellent paperwork yet still take shortcuts under time pressure, send untrained substitute workers, or ignore unfamiliar site hazards. Regular inspections, check-ins, and permit verification ensure agreed RAMS are actually followed and allow unsafe work to be stopped immediately.',
        rubricPoints: [
          'Good paperwork does not guarantee safe daily behaviour',
          'Sub-contracting or staff swaps may introduce untrained workers',
          'Site conditions change and create new interface hazards',
          'Enables early correction or stopping imminent dangerous work',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-1.4-1',
        siteType: 'Office Refurbishment',
        scenarioLines: [
          'An office manager hires the cheapest roofing team found online without checking certificates.',
          'They arrive Monday morning and climb straight onto a wet skylight roof without harnesses.',
          'No one told them which roof panels were fragile or where the fire exits are.',
          'The office manager stays inside saying, "They’re experts—not my problem."',
        ],
        question: 'Which control stage did the office manager fail to perform?',
        options: [
          'Only post-job financial invoicing',
          'All three stages: Selection checks, Planning/Induction, and Active Monitoring',
          'Only fire alarm testing inside the office',
          'None—independent roofers have sole legal responsibility',
        ],
        correctIndex: 1,
        whyCorrect: 'No competence checks (Selection), no fragile-roof briefing or RAMS (Planning/Induction), and no oversight stopping unsafe roof access (Monitoring).',
        whyWrong: [
          'Invoicing is unrelated to contractor safety duties.',
          '',
          'Alarm testing alone does not address fatal fall-from-height risks or induction.',
          'Clients retain shared responsibility on their premises under ILO C155 Art. 17.',
        ],
      },
    ],
  },
  '2.1': {
    subTopicId: '2.1',
    flashcards: [
      {
        id: 'fc-2.1-1',
        category: 'Acronym',
        front: 'What does PDCA stand for?',
        back: 'Plan – Do – Check – Act. The continuous improvement cycle used in ISO 45001 and ILO-OSH 2001.',
        memoryTrigger: 'Like coaching a team: Plan play → Do play → Check replay → Act to improve.',
      },
      {
        id: 'fc-2.1-2',
        category: 'Definition',
        front: 'Which PDCA stage contains Risk Assessments & Policy?',
        back: 'PLAN. Setting policy, identifying hazards, checking legal duties, and setting SMART goals all belong in Plan.',
        memoryTrigger: 'Think before you start = PLAN.',
      },
      {
        id: 'fc-2.1-3',
        category: 'Definition',
        front: 'Which PDCA stage contains Safety Audits & Incident Investigations?',
        back: 'CHECK. Measuring active/reactive performance, auditing, and investigating incidents test whether the plan worked.',
        memoryTrigger: 'Inspect & measure = CHECK.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-2.1-1',
        commandWord: 'Outline',
        marks: 4,
        question: 'Outline the key activities carried out at each stage of the PDCA cycle.',
        modelAnswer:
          'Plan: Set H&S policy, identify hazards/risks, legal duties, and SMART objectives. Do: Assign roles, build competence, communicate, and apply operational/emergency controls. Check: Monitor actively (inspections) and reactively (incidents), audit, and investigate. Act: Conduct management reviews and take corrective actions for continual improvement.',
        rubricPoints: [
          'Plan: Policy, planning, risk assessment, objectives',
          'Do: Organising, training, implementing controls & emergencies',
          'Check: Monitoring, audits, investigations, compliance checks',
          'Act: Management review & continual improvement actions',
        ],
      },
      {
        id: 'sq-2.1-2',
        commandWord: 'Identify',
        marks: 2,
        question: 'Identify TWO internationally recognised health and safety management system standards.',
        modelAnswer: 'ISO 45001:2018 (Occupational Health and Safety Management Systems) and ILO-OSH 2001 (Guidelines on Occupational Safety and Health Management Systems).',
        rubricPoints: [
          'ISO 45001 (2018)',
          'ILO-OSH 2001',
        ],
      },
      {
        id: 'sq-2.1-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain why "Act" is essential to prevent a safety system from becoming outdated.',
        modelAnswer:
          'Without the Act stage, findings from inspections, audits, and accident investigations sit unread in folders. Acting drives top-level management review, updates policies and risk controls, allocates fresh resources, and feeds lessons back into Plan for continual improvement.',
        rubricPoints: [
          'Closes the loop from Check findings into real changes',
          'Updates policies/procedures when laws or processes change',
          'Ensures top management reviews performance and allocates budget',
          'Prevents repeat incidents via continual improvement',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-2.1-1',
        siteType: 'Manufacturing Plant',
        scenarioLines: [
          'A plant writes a glossy ISO 45001 binder and trains staff on day one.',
          'Managers never walk the floor to verify guards stay fitted.',
          'Quarterly accident stats are filed away without anyone reviewing them.',
          'The same hand-injury pattern repeats three times in one year.',
        ],
        question: 'Which two PDCA stages broke down in this plant?',
        options: [
          'Plan and Do only',
          'Check and Act (no monitoring/audits, no review/corrective change)',
          'Only the Policy signature stage',
          'None—training on day one satisfies PDCA',
        ],
        correctIndex: 1,
        whyCorrect: 'No floor verification = failed CHECK. Filing accident stats without making fixes = failed ACT.',
        whyWrong: [
          'They created a manual (Plan) and gave initial training (Do); the loop broke later.',
          '',
          'Even a signed policy fails without monitoring and review.',
          'One-time training without checking or updating is not a living management system.',
        ],
      },
    ],
  },
  '2.2': {
    subTopicId: '2.2',
    flashcards: [
      {
        id: 'fc-2.2-1',
        category: 'Definition',
        front: 'What are the 3 mandatory parts of a Health & Safety Policy?',
        back: '1. Statement of Intent (CEO promise & SMART goals). 2. Organisation (who is responsible). 3. Arrangements (how specific hazards are controlled).',
        memoryTrigger: 'S-O-A = Say it (Intent), Own it (Organisation), Apply it (Arrangements).',
      },
      {
        id: 'fc-2.2-2',
        category: 'Law & Duty',
        front: 'Who MUST sign and date the Statement of Intent?',
        back: 'The most senior person in the organisation (e.g., CEO, Managing Director, or Owner) to demonstrate visible top-level commitment and accountability.',
        memoryTrigger: 'Signature at the very top = authority & budget behind the words.',
      },
      {
        id: 'fc-2.2-3',
        category: 'Definition',
        front: 'Give 4 triggers that force an early review of a Health & Safety Policy.',
        back: 'Serious accident/ill-health, new machinery/processes/buildings, changes in legislation, enforcement notice, organisational restructure, or audit findings.',
        memoryTrigger: 'Think: Any BIG change or BIG warning triggers a review.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-2.2-1',
        commandWord: 'Outline',
        marks: 6,
        question: 'Outline the purpose and contents of each of the THREE sections of a Health & Safety Policy.',
        modelAnswer:
          'Statement of Intent: Demonstrates senior management commitment, sets overall aims and SMART targets, signed & dated by the top executive. Organisation: Sets out roles, responsibilities, and lines of accountability (often with an organogram) from directors to workers. Arrangements: Detailed practical standards explaining how hazards and processes (fire, COSHH, manual handling, risk assessments, emergencies) are actually managed.',
        rubricPoints: [
          'Statement of Intent: commitment, aims/objectives, signed & dated by top boss',
          'Organisation: roles, responsibilities, chain of accountability, organogram',
          'Arrangements: practical hazard-specific rules & procedures',
        ],
      },
      {
        id: 'sq-2.2-2',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR circumstances that should trigger a review of an organisation’s H&S Policy.',
        modelAnswer:
          '1. Following a serious workplace accident or dangerous occurrence. 2. Introduction of new machinery, hazardous substances, or work processes. 3. Changes in health and safety legislation. 4. Receipt of an enforcement notice, poor audit result, or major restructuring/mergers.',
        rubricPoints: [
          'Serious incident/ill-health event',
          'Technological/process/equipment changes',
          'Changes in law or standards',
          'Enforcement notice, audit failure, or reorganisation',
        ],
      },
      {
        id: 'sq-2.2-3',
        commandWord: 'State',
        marks: 3,
        question: 'State THREE topics commonly covered inside the Arrangements section.',
        modelAnswer:
          'Risk assessment procedures, fire safety & emergency evacuation, manual handling, control of hazardous substances (COSHH), contractor management, first aid, training, and accident reporting/investigation.',
        rubricPoints: [
          'Specific hazard control procedures (fire, COSHH, electricity, etc.)',
          'Emergency & first-aid arrangements',
          'Training, risk assessment, or incident investigation systems',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-2.2-1',
        siteType: 'Logistics Warehouse',
        scenarioLines: [
          'A safety inspector asks to see the warehouse’s Health & Safety Policy.',
          'The binder lists who is responsible for first aid and safety inspections.',
          'However, there are NO written rules explaining how to charge forklift batteries or handle spills.',
          'The front page was signed by a Managing Director who left 5 years ago.',
        ],
        question: 'Which TWO parts of the Health & Safety Policy are defective?',
        options: [
          'Statement of Intent (outdated signature) and Arrangements (missing how-to hazard rules)',
          'Organisation only',
          'Neither—having a binder satisfies legal requirements',
          'Only the emergency telephone list',
        ],
        correctIndex: 0,
        whyCorrect: 'An old departed director’s signature invalidates the Statement of Intent, and missing battery/spill procedures leaves the Arrangements section incomplete.',
        whyWrong: [
          '',
          'Organisation (who does what) is the one part partially present here.',
          'An outdated, incomplete policy binder does not demonstrate effective safety governance.',
          'Phone lists are minor details; the missing sections are Statement of Intent and Arrangements.',
        ],
      },
    ],
  },
  '2.3': {
    subTopicId: '2.3',
    flashcards: [
      {
        id: 'fc-2.3-1',
        category: 'Acronym',
        front: 'What does SMART stand for in NEBOSH IGC?',
        back: 'Specific, Measurable, Achievable, Reasonable, Time-bound.',
        memoryTrigger: 'Notice NEBOSH prefers "Reasonable" for R (proportionate to budget & resources).',
      },
      {
        id: 'fc-2.3-2',
        category: 'Definition',
        front: 'Turn "Make warehouse safer" into a SMART objective.',
        back: '"Complete practical forklift reversing refresher training for 100% of warehouse drivers (18 staff) by 30 September."',
        memoryTrigger: 'Always include a WHO/WHAT, a NUMBER/%, and a DEADLINE.',
      },
      {
        id: 'fc-2.3-3',
        category: 'Definition',
        front: 'Why is "Achievable" different from "Reasonable"?',
        back: 'Achievable = technically possible to do. Reasonable = sensible and affordable given the company’s budget, time, and resources.',
        memoryTrigger: 'Possible (Achievable) vs. Worth the budget/time (Reasonable).',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-2.3-1',
        commandWord: 'Identify',
        marks: 5,
        question: 'Identify what each letter in the acronym SMART represents when setting health and safety objectives.',
        modelAnswer:
          'S = Specific (clearly defined goal); M = Measurable (numeric target you can verify); A = Achievable (practically possible); R = Reasonable (proportionate to time, cost, and resources); T = Time-bound (clear completion deadline).',
        rubricPoints: [
          'Specific',
          'Measurable',
          'Achievable',
          'Reasonable (or Realistic/Relevant)',
          'Time-bound',
        ],
      },
      {
        id: 'sq-2.3-2',
        commandWord: 'Outline',
        marks: 4,
        question: 'Outline why vague objectives like "reduce accidents next year" fail to drive performance.',
        modelAnswer:
          'Vague targets provide no clear action owner, no numeric benchmark to measure success, no check on whether budgets allow it, and no deadline—so managers cannot verify completion or hold teams accountable during management reviews.',
        rubricPoints: [
          'No clear scope/specific hazard targeted',
          'Cannot measure progress objectively',
          'No deadline creates endless delay',
          'Difficult to audit or review resource adequacy',
        ],
      },
      {
        id: 'sq-2.3-3',
        commandWord: 'Describe',
        marks: 4,
        question: 'Write one complete SMART safety objective for reducing noise exposure in a metal workshop.',
        modelAnswer:
          '"Install acoustic enclosure panels on all 4 CNC cutting machines in Bay 2 to reduce operator exposure below 85 dB(A) LEP,d, verified by calibrated noise survey by 31 October."',
        rubricPoints: [
          'Specific hazard & location named (Bay 2 CNC machines)',
          'Measurable metric (below 85 dB(A) / 4 machines)',
          'Achievable & reasonable engineering action',
          'Clear deadline (e.g., 31 October)',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-2.3-1',
        siteType: 'Small Bakery',
        scenarioLines: [
          'A bakery manager writes on the noticeboard: "Be more careful with hot ovens."',
          'There is no number, no equipment mentioned, and no completion date.',
          'Another manager proposes replacing all ovens next week for £200,000 when annual profit is £25,000.',
        ],
        question: 'Which SMART letters are missing from the two statements?',
        options: [
          'First lacks Specific/Measurable/Time-bound; second fails Reasonable/Achievable.',
          'Both statements are fully SMART.',
          'Both only lack a signature.',
          'First fails Legal; second fails Moral.',
        ],
        correctIndex: 0,
        whyCorrect: '"Be more careful" cannot be measured or timed. Spending 8× annual profit in one week is neither achievable nor reasonable.',
        whyWrong: [
          '',
          'Neither gives realistic, timed, measurable targets.',
          'A signature alone does not turn a vague wish into a SMART target.',
          'The question tests SMART objective criteria.',
        ],
      },
    ],
  },
  '3.1': {
    subTopicId: '3.1',
    flashcards: [
      {
        id: 'fc-3.1-1',
        category: 'Definition',
        front: 'What are the 3 groups of Human Factors (HSG48)?',
        back: 'Organisational (culture, time pressure, leadership), Job (task design, tools, environment), and Individual (competence, fatigue, attitude, perception).',
        memoryTrigger: 'O-J-I = Organisation shapes the Job, which shapes the Individual.',
      },
      {
        id: 'fc-3.1-2',
        category: 'Definition',
        front: 'Give 4 indicators of a workplace’s safety culture.',
        back: 'Accident/near-miss rates, sickness absence, staff turnover, PPE compliance levels, safety complaints, audit scores, and peer pressure norms.',
        memoryTrigger: 'Watch what people DO when no manager is standing there.',
      },
      {
        id: 'fc-3.1-3',
        category: 'Definition',
        front: 'Why does blaming only "worker attitude" fail to fix unsafe behaviour?',
        back: 'Most shortcuts are triggered by poor Job design (clunky guards) or Organisational pressure (unrealistic targets, lack of training). Fixing the system changes behaviour permanently.',
        memoryTrigger: 'Fix the workplace trap before lecturing the worker.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-3.1-1',
        commandWord: 'Identify',
        marks: 6,
        question: 'Identify SIX indicators that could show a negative safety culture inside a workplace.',
        modelAnswer:
          'High accident and injury rates; under-reporting of near misses; high sickness absence; elevated staff turnover; widespread failure to wear PPE or follow procedures; poor audit findings; workers afraid to raise safety concerns (blame culture).',
        rubricPoints: [
          'High accident / incident / ill-health rates',
          'Poor near-miss reporting / fear of blame',
          'High absenteeism / staff turnover',
          'Low compliance with rules/PPE',
          'Frequent worker complaints or poor communication',
          'Low audit scores / repeated unresolved actions',
        ],
      },
      {
        id: 'sq-3.1-2',
        commandWord: 'Outline',
        marks: 6,
        question: 'Outline TWO examples each of Organisational, Job, and Individual human factors affecting safety behaviour.',
        modelAnswer:
          'Organisational: production/time pressure, weak safety leadership, peer pressure norms. Job: awkward machine layout, poor ergonomic controls, missing or unclear procedures. Individual: fatigue/shift work, inadequate skill or competence, poor risk perception or complacency.',
        rubricPoints: [
          'Two valid Organisational factors',
          'Two valid Job factors',
          'Two valid Individual factors',
        ],
      },
      {
        id: 'sq-3.1-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain how managers can positively influence worker safety behaviour.',
        modelAnswer:
          'Lead by visible example (always wearing PPE on site), involve workers in risk assessments so controls are practical, communicate clearly, deliver engaging hands-on training, praise safe habits, enforce rules fairly and consistently, and remove time pressures that encourage shortcuts.',
        rubricPoints: [
          'Visible senior leadership & leading by example',
          'Worker consultation & involvement',
          'Practical training & clear communication',
          'Balanced discipline & positive reinforcement',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-3.1-1',
        siteType: 'Car Assembly Line',
        scenarioLines: [
          'The emergency stop button is awkward to reach behind a heavy jig.',
          'Line managers reward fastest shift output and mock workers who pause for checks.',
          'A fatigued new starter skips a guard check to keep up with veterans.',
        ],
        question: 'Which human factors are interacting here?',
        options: [
          'Individual carelessness ONLY',
          'Job factor (awkward control), Organisational factor (output pressure/peer mockery), and Individual factor (fatigue/inexperience)',
          'External weather conditions only',
          'Legal policy signature only',
        ],
        correctIndex: 1,
        whyCorrect: 'All three HSG48 layers interact: bad equipment ergonomics (Job), toxic peer/output norms (Organisational), and tired new starter (Individual).',
        whyWrong: [
          'Blaming only the individual ignores the badly placed button and manager pressure.',
          '',
          'Weather is not mentioned in this indoor assembly scenario.',
          'This scenario illustrates human factors, not policy signatures.',
        ],
      },
    ],
  },
  '3.2': {
    subTopicId: '3.2',
    flashcards: [
      {
        id: 'fc-3.2-1',
        category: 'Acronym',
        front: 'What does SREDIM stand for?',
        back: 'Select (task), Record (steps), Evaluate (hazards), Develop (safe method), Implement (safe system), Monitor (effectiveness).',
        memoryTrigger: 'SREDIM writes a Safe System of Work like a recipe: Select → Record → Evaluate → Develop → Implement → Monitor.',
      },
      {
        id: 'fc-3.2-2',
        category: 'Definition',
        front: 'What is the difference between a HAZARD and a RISK?',
        back: 'Hazard = something with the potential to cause harm (e.g., wet floor). Risk = the likelihood of harm happening multiplied by its severity (e.g., likely broken wrist).',
        memoryTrigger: 'Hazard = the shark; Risk = swimming next to it.',
      },
      {
        id: 'fc-3.2-3',
        category: 'Definition',
        front: 'List the 5 steps of a standard Risk Assessment.',
        back: '1. Identify hazards. 2. Decide who might be harmed & how. 3. Evaluate risks & controls. 4. Record significant findings. 5. Review & update regularly.',
        memoryTrigger: 'I-D-E-R-R = I Detect Every Risk Regularly.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-3.2-1',
        commandWord: 'Outline',
        marks: 5,
        question: 'Outline the five steps involved in completing a suitable and sufficient workplace risk assessment.',
        modelAnswer:
          '1. Identify hazards (walkarounds, manuals, records). 2. Identify who might be harmed and how (employees, contractors, visitors, vulnerable groups). 3. Evaluate the risks (likelihood × severity) and decide whether existing controls suffice or extra ERICPD controls are needed. 4. Record significant findings and action plan. 5. Review and update periodically or after changes/incidents.',
        rubricPoints: [
          'Step 1: Identify hazards',
          'Step 2: Identify who might be harmed & how',
          'Step 3: Evaluate risks & decide precautions',
          'Step 4: Record significant findings',
          'Step 5: Review & update',
        ],
      },
      {
        id: 'sq-3.2-2',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR vulnerable worker groups who need special consideration in Step 2 of a risk assessment.',
        modelAnswer:
          'Young/inexperienced workers; new or expectant mothers; workers with disabilities; lone workers; shift/night workers; migrant workers with language barriers.',
        rubricPoints: [
          'Young persons / apprentices',
          'New or expectant mothers',
          'Workers with disabilities',
          'Lone workers / language barriers / agency staff',
        ],
      },
      {
        id: 'sq-3.2-3',
        commandWord: 'Identify',
        marks: 6,
        question: 'List the six stages of SREDIM when developing a Safe System of Work.',
        modelAnswer:
          '1. Select the task to be analysed. 2. Record the steps/stages of the task. 3. Evaluate the risks associated with each step. 4. Develop the safe working method. 5. Implement the safe system (train/brief workers). 6. Monitor it to ensure effectiveness.',
        rubricPoints: [
          'Select',
          'Record',
          'Evaluate',
          'Develop',
          'Implement',
          'Monitor',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-3.2-1',
        siteType: 'Hotel Kitchen',
        scenarioLines: [
          'A chef spills cooking oil beside a busy doorway leading to the dining room.',
          'A 17-year-old apprentice carrying hot soup walks through twice every hour.',
          'The manager writes "Kitchen — generally safe" without checking the doorway.',
        ],
        question: 'Which statement correctly distinguishes the HAZARD from the RISK?',
        options: [
          'Hazard = spilt cooking oil; Risk = high likelihood of the apprentice slipping and suffering severe burns.',
          'Hazard = the apprentice; Risk = cooking oil.',
          'Hazard = the hotel menu; Risk = low.',
          'There is no hazard because soup is edible.',
        ],
        correctIndex: 0,
        whyCorrect: 'The oily floor is the hazard (potential source of harm); the probability and severity of scalding/fracture is the risk.',
        whyWrong: [
          '',
          'Workers are people who might be harmed, not the hazard itself.',
          'The menu cannot physically cause harm here.',
          'Hot liquid plus slippery oil poses a serious burn and fracture risk.',
        ],
      },
    ],
  },
  '3.3': {
    subTopicId: '3.3',
    flashcards: [
      {
        id: 'fc-3.3-1',
        category: 'Acronym',
        front: 'What does ERICPD stand for (in exact order)?',
        back: 'Eliminate → Reduce/Substitute → Isolate/Engineering → Control (Administrative) → PPE → Discipline.',
        memoryTrigger: 'Top fixes change the hazard; bottom fixes rely on human obedience.',
      },
      {
        id: 'fc-3.3-2',
        category: 'Definition',
        front: 'Why is PPE placed near the bottom of ERICPD?',
        back: 'It does NOT remove the hazard; it protects only ONE person; it fails if damaged, poorly fitted, or forgotten; and it can be uncomfortable.',
        memoryTrigger: 'PPE is your goalkeeper—never your only line of defence.',
      },
      {
        id: 'fc-3.3-3',
        category: 'Definition',
        front: 'Give 2 examples of "Reduce / Substitute" controls.',
        back: 'Swapping toxic solvent paint for water-based paint; using 110V CTE tools instead of 230V mains; buying low-noise/low-vibration machinery.',
        memoryTrigger: 'Less scary version of the same tool or chemical.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-3.3-1',
        commandWord: 'Outline',
        marks: 6,
        question: 'Outline the six tiers of the ERICPD hierarchy of control with ONE practical example of each.',
        modelAnswer:
          'Eliminate: Buy pre-cut timber so no saw is needed. Reduce: Swap solvent degreaser for water-based cleaner. Isolate: Fit fixed guard around belt drive. Control: Rotate workers to halve shift exposure and post signs. PPE: Issue EN 352 ear defenders. Discipline: Supervise and enforce mandatory compliance.',
        rubricPoints: [
          'Eliminate + example',
          'Reduce/Substitute + example',
          'Isolate/Engineering + example',
          'Control (Admin) + example',
          'PPE + example',
          'Discipline/Supervision + example',
        ],
      },
      {
        id: 'sq-3.3-2',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain why collective protective measures are preferred over individual protective measures (PPE).',
        modelAnswer:
          'Collective measures (such as guardrails, acoustic enclosures, or LEV extraction) protect everyone in the area automatically without depending on individual memory, correct fitting, comfort, or supervision. PPE protects only one wearer and fails immediately if removed or worn incorrectly.',
        rubricPoints: [
          'Protects all exposed workers simultaneously',
          'Does not rely on individual memory or compliance',
          'Reduces or removes hazard at source rather than blocking last inch',
          'Less prone to fit, comfort, or maintenance failures than PPE',
        ],
      },
      {
        id: 'sq-3.3-3',
        commandWord: 'List',
        marks: 4,
        question: 'List FOUR limitations of relying solely on Personal Protective Equipment (PPE).',
        modelAnswer:
          '1. Hazard remains present in the workplace. 2. Protects only the wearer, not bystanders. 3. Must fit properly and be maintained (e.g., face-fit testing). 4. May reduce comfort, vision, or dexterity, encouraging workers to remove it.',
        rubricPoints: [
          'Does not eliminate/reduce the underlying hazard',
          'Individual protection only',
          'Fit/maintenance/compatibility issues',
          'Worker discomfort or non-compliance',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-3.3-1',
        siteType: 'Joinery Workshop',
        scenarioLines: [
          'Workers breathe thick hardwood dust while sanding door frames.',
          'The owner buys cheap paper masks and puts up a poster reading "Wear Masks".',
          'Bearded workers complain the masks leak dust around their cheeks.',
        ],
        question: 'Which control sits HIGHEST on ERICPD to fix this dust problem?',
        options: [
          'Print larger posters reminding workers to shave.',
          'Install Local Exhaust Ventilation (LEV) extraction directly on the sanders or use dust-free sanding stations.',
          'Give each worker two paper masks stacked together.',
          'Send disciplinary letters to bearded staff.',
        ],
        correctIndex: 1,
        whyCorrect: 'LEV captures dust at the source (Isolate/Engineering control)—far higher and more reliable than relying on leaky masks or posters.',
        whyWrong: [
          'Posters are administrative Control—weak compared to capturing dust.',
          '',
          'Double paper masks still leak on beards and don’t fix the dusty air.',
          'Discipline sits at the very bottom of ERICPD.',
        ],
      },
    ],
  },
  '3.4': {
    subTopicId: '3.4',
    flashcards: [
      {
        id: 'fc-3.4-1',
        category: 'Definition',
        front: 'What are the 4 mandatory sections of a Permit-to-Work (PTW)?',
        back: '1. Issue (Authorised Person defines job/isolations). 2. Receipt (Competent Person accepts). 3. Clearance (work finished & area safe). 4. Cancellation (isolations removed & closed).',
        memoryTrigger: 'I-R-C-C = "I Really Check Carefully": Issue → Receipt → Clearance → Cancellation.',
      },
      {
        id: 'fc-3.4-2',
        category: 'Definition',
        front: 'Give 4 high-risk tasks that typically require a Permit-to-Work.',
        back: 'Hot work (welding/cutting near flammables), confined space entry, live high-voltage electrical work, deep excavations, working near hazardous pipelines.',
        memoryTrigger: 'Think: One tiny mistake = instant death or explosion.',
      },
      {
        id: 'fc-3.4-3',
        category: 'Definition',
        front: 'Is a Permit-to-Work the same as a Risk Assessment?',
        back: 'NO. A PTW is a formal signed permission & handover document for exceptionally hazardous, non-routine work—it sits ON TOP of the risk assessment.',
        memoryTrigger: 'PTW = air traffic control clearance slip with TWO signatures.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-3.4-1',
        commandWord: 'Outline',
        marks: 4,
        question: 'Outline the purpose of each of the FOUR sections of a Permit-to-Work form.',
        modelAnswer:
          'Issue: Authorised person states exact task, location, time window, hazards, isolations, and PPE required. Receipt: Person doing the work signs to confirm controls are understood and in place. Clearance: Same worker signs that task is finished, staff/tools removed, and area left tidy. Cancellation: Authorised person verifies completion, lifts isolations, and formally closes the permit.',
        rubricPoints: [
          'Issue: task, location, time limit, hazards, isolations, authorised signature',
          'Receipt: competent worker acceptance signature',
          'Clearance: hand-back confirmation tools/people removed',
          'Cancellation: authorised final closure & re-energisation',
        ],
      },
      {
        id: 'sq-3.4-2',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR non-routine work activities where a Permit-to-Work would normally be required.',
        modelAnswer:
          '1. Hot work (welding, brazing, grinding near combustibles). 2. Entry into confined spaces (tanks, sewers, silos). 3. Work on high-voltage or live electrical systems. 4. Breaking into pressurised chemical or steam pipework.',
        rubricPoints: [
          'Hot work',
          'Confined space entry',
          'High-voltage / electrical isolation work',
          'Chemical/pressurised line breaking or major excavations',
        ],
      },
      {
        id: 'sq-3.4-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain why a Permit-to-Work must include a strict expiry time limit.',
        modelAnswer:
          'Worksite conditions change across shifts (flammable deliveries, new contractors, fatigue). An expiry time forces re-inspection, re-testing (e.g., gas levels), and formal handover between shift supervisors so outdated permits never stay dangerously open.',
        rubricPoints: [
          'Site hazards/conditions evolve over time',
          'Forces fresh atmospheric/isolation re-check',
          'Prevents confusion during shift handovers',
          'Avoids unmonitored open permits',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-3.4-1',
        siteType: 'Petrochemical Terminal',
        scenarioLines: [
          'Welders complete pipe repairs at 16:00 and leave straight for home.',
          'They do NOT sign the permit back to the control room.',
          'The night engineer assumes the line is clear and restarts flammable fuel flow.',
          'A forgotten open bolt sprays fuel onto hot steel.',
        ],
        question: 'Which Permit-to-Work section was skipped, causing the incident?',
        options: [
          'Issue only',
          'Clearance and Cancellation (hand-back and verification before re-energising)',
          'Risk matrix printing',
          'Staff payroll sign-off',
        ],
        correctIndex: 1,
        whyCorrect: 'Skipping Clearance (workers confirming finished/safe) and Cancellation (authorised person verifying before restoring flow) led directly to restarting a live hazard.',
        whyWrong: [
          'The permit had already been issued earlier for the pipe repair.',
          '',
          'Risk matrices do not replace formal handover signatures.',
          'Payroll has nothing to do with safe energy restoration.',
        ],
      },
    ],
  },
  '3.5': {
    subTopicId: '3.5',
    flashcards: [
      {
        id: 'fc-3.5-1',
        category: 'Acronym',
        front: 'What are the 3 Ps of First Aid?',
        back: 'Preserve life, Prevent deterioration, Promote recovery.',
        memoryTrigger: 'Save them → Stabilise them → Help them heal.',
      },
      {
        id: 'fc-3.5-2',
        category: 'Definition',
        front: 'List 5 factors considered in a First-Aid Needs Assessment.',
        back: 'Level of workplace hazard, number of workers, shift patterns/holidays, lone/remote workers, vulnerable groups, past injury record, and distance from hospital/ambulance.',
        memoryTrigger: 'High risk + far from hospital = more trained first-aiders & kits.',
      },
      {
        id: 'fc-3.5-3',
        category: 'Definition',
        front: 'What key elements belong in a workplace emergency procedure?',
        back: 'Foreseeable events, alarm raising, contacting emergency services, evacuation routes/assembly point, trained marshals, shutting down plant safely, and regular drills.',
        memoryTrigger: 'Alert → Escape → Account → Assist.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-3.5-1',
        commandWord: 'Identify',
        marks: 3,
        question: 'Identify the three primary objectives (the 3 Ps) of workplace first aid.',
        modelAnswer: '1. Preserve life (e.g., CPR, stop severe bleeding). 2. Prevent deterioration (stop condition worsening until medical help arrives). 3. Promote recovery (comfort, reassurance, basic treatment).',
        rubricPoints: [
          'Preserve life',
          'Prevent deterioration',
          'Promote recovery',
        ],
      },
      {
        id: 'sq-3.5-2',
        commandWord: 'Identify',
        marks: 6,
        question: 'Identify SIX factors an employer must assess when deciding how many first-aiders and kits are needed.',
        modelAnswer:
          'Risk level/hazards of the work; total number of employees; shift patterns and leave cover; lone or remote workers; distribution across floors/buildings; presence of visitors or vulnerable people; distance to nearest emergency medical service; historical accident records.',
        rubricPoints: [
          'Nature/severity of hazards',
          'Workforce size & shift/absence cover',
          'Site layout / multiple buildings',
          'Lone/travelling workers',
          'Distance from hospital / ambulance response time',
          'History of past injuries / presence of visitors',
        ],
      },
      {
        id: 'sq-3.5-3',
        commandWord: 'Outline',
        marks: 4,
        question: 'Outline why organisations must carry out regular practice emergency evacuation drills.',
        modelAnswer:
          'Drills familiarise workers with alarm sounds and exit routes so they stay calm in real emergencies, verify everyone can hear alarms and escape promptly (including disabled staff), allow fire wardens to practise headcounts, and uncover blocked exits or broken doors.',
        rubricPoints: [
          'Tests worker familiarity with alarms/routes/assembly points',
          'Checks effectiveness for visitors & disabled staff (PEEPs)',
          'Practises warden duties & roll calls',
          'Identifies obstructions or alarm dead-spots safely',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-3.5-1',
        siteType: 'Remote Forestry Site',
        scenarioLines: [
          'Six chainsaw operators work 45 minutes from the nearest ambulance station.',
          'The company has only one first-aid kit stored locked inside the manager’s van.',
          'No worker holds an in-date first-aid certificate.',
        ],
        question: 'Which factor makes the lack of trained first-aiders especially critical here?',
        options: [
          'High-hazard machinery (chainsaws) combined with remote distance from emergency medical care.',
          'The colour of the first-aid box.',
          'The fact that trees grow outdoors.',
          'First aid is only required in offices.',
        ],
        correctIndex: 0,
        whyCorrect: 'Severe bleeding from chainsaw injuries is fatal within minutes; a 45-minute ambulance wait demands immediate trained first-aid cover and accessible trauma kits.',
        whyWrong: [
          '',
          'Access and contents matter far more than box aesthetics (though safe condition signs are green!).',
          'Outdoor work actually increases rescue complexity.',
          'Higher-hazard industrial/forestry sites need MORE first-aid capability than offices.',
        ],
      },
    ],
  },
  '4.1': {
    subTopicId: '4.1',
    flashcards: [
      {
        id: 'fc-4.1-1',
        category: 'Definition',
        front: 'Active vs. Reactive monitoring — what is the simplest test?',
        back: 'Ask: "Did anything go wrong yet?" If NO (inspections, training checks, audits, tours) = ACTIVE. If YES (accidents, near misses, fines, sick days) = REACTIVE.',
        memoryTrigger: 'Active = before harm; Reactive = after an event.',
      },
      {
        id: 'fc-4.1-2',
        category: 'Definition',
        front: 'Is a NEAR MISS active or reactive monitoring?',
        back: 'REACTIVE! Even though nobody was injured, an unwanted event already happened.',
        memoryTrigger: 'Exam trap! Near misses ALWAYS count as Reactive.',
      },
      {
        id: 'fc-4.1-3',
        category: 'Definition',
        front: 'Name 4 types of active monitoring inspections.',
        back: 'Safety inspections (physical hazards), safety sampling (targeted behaviour/PPE check), safety tours (management walkaround), safety surveys (deep single-issue study).',
        memoryTrigger: 'I-S-T-S = Inspection, Sampling, Tour, Survey.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-4.1-1',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR examples of ACTIVE (proactive) health and safety monitoring methods.',
        modelAnswer:
          '1. Workplace safety inspections. 2. Safety sampling (e.g., spot-checking PPE use). 3. Management safety tours. 4. Health surveillance / monitoring training completion / safety audits.',
        rubricPoints: [
          'Safety inspections',
          'Safety sampling or safety surveys',
          'Safety tours',
          'Audits / health surveillance / training compliance metrics',
        ],
      },
      {
        id: 'sq-4.1-2',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR examples of REACTIVE monitoring data.',
        modelAnswer:
          '1. Accident and injury statistics. 2. Near-miss reports. 3. Cases of work-related ill-health / sickness absence. 4. Enforcement notices, civil claims, and dangerous occurrences.',
        rubricPoints: [
          'Accidents / injuries / fatalities',
          'Near misses / dangerous occurrences',
          'Ill-health / sickness absence',
          'Enforcement notices / prosecutions / civil claims',
        ],
      },
      {
        id: 'sq-4.1-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain why relying purely on low accident numbers is dangerous for a company.',
        modelAnswer:
          'Low accident figures measure luck rather than safe systems—a serious fatality could be waiting behind hidden hazards. Lagging metrics suffer from under-reporting and offer zero warning before harm occurs, whereas active checks confirm controls actually work.',
        rubricPoints: [
          'Statistical luck hides serious underlying risks',
          'Under-reporting distorts true safety picture',
          'Reactive data only arrives after failure',
          'Complacency reduces investment in controls',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-4.1-1',
        siteType: 'Hospital Wing',
        scenarioLines: [
          'A supervisor checks whether all fire doors close properly every Friday.',
          'The HR team tracks annual slip-and-trip injury claims.',
          'Nurses submit three reports where wet floors nearly caused falls.',
        ],
        question: 'Which item in this scenario is ACTIVE monitoring?',
        options: [
          'Tracking annual injury claims',
          'Three near-miss reports of wet floors',
          'Weekly Friday checks on fire door self-closers',
          'All three are active monitoring',
        ],
        correctIndex: 2,
        whyCorrect: 'Testing fire doors before any fire occurs proactively verifies controls—classic Active monitoring.',
        whyWrong: [
          'Injury claims happen after harm (Reactive).',
          'Near misses are unwanted events that already happened (Reactive).',
          '',
          'Only preventive checks before failure count as Active.',
        ],
      },
    ],
  },
  '4.2': {
    subTopicId: '4.2',
    flashcards: [
      {
        id: 'fc-4.2-1',
        category: 'Definition',
        front: 'What are the 4 steps of incident investigation (HSG245)?',
        back: '1. Gather information. 2. Analyse information. 3. Identify suitable risk control measures. 4. Plan the remedial actions.',
        memoryTrigger: 'G-A-I-P = Gather, Analyse, Identify controls, Plan actions.',
      },
      {
        id: 'fc-4.2-2',
        category: 'Definition',
        front: 'Immediate cause vs. Root cause — give a crisp example.',
        back: 'Immediate: Worker slipped on spilt oil (direct unsafe act/condition). Root: No preventive maintenance budget to fix leaking seals + missing inspection schedule (system failure).',
        memoryTrigger: 'Immediate = what touched the victim; Root = why the system let it happen.',
      },
      {
        id: 'fc-4.2-3',
        category: 'Definition',
        front: 'Why should incident investigations be NON-PUNITIVE?',
        back: 'If workers fear blame or firing, they hide truth and stop reporting near misses—meaning management never discovers the real root causes.',
        memoryTrigger: 'Blame shuts mouths; curiosity uncovers fixes.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-4.2-1',
        commandWord: 'Outline',
        marks: 4,
        question: 'Outline the FOUR steps of a formal workplace incident investigation.',
        modelAnswer:
          '1. Gather information: secure scene, photograph evidence, interview witnesses privately, check training/maintenance records. 2. Analyse information: establish timeline, immediate, underlying, and root causes. 3. Identify suitable control measures addressing root causes. 4. Plan remedial actions with owners, deadlines, and review.',
        rubricPoints: [
          'Gather information (scene, witnesses, records)',
          'Analyse information (immediate vs. root causes)',
          'Identify risk control measures',
          'Plan remedial actions (SMART)',
        ],
      },
      {
        id: 'sq-4.2-2',
        commandWord: 'Identify',
        marks: 4,
        question: 'Identify FOUR sources of information an investigator should collect during Step 1.',
        modelAnswer:
          'Witness statements (interviews), physical scene evidence/photos/CCTV, risk assessments & Safe Systems of Work, training/induction logs, maintenance/inspection records, and relevant permit-to-work forms.',
        rubricPoints: [
          'Witness interviews / statements',
          'Physical evidence / photos / CCTV',
          'Risk assessments / SSoW / PTW',
          'Training or maintenance records',
        ],
      },
      {
        id: 'sq-4.2-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain why stopping an investigation at the immediate cause fails to prevent repeat accidents.',
        modelAnswer:
          'Mopping up spilt oil or disciplining one worker treats only the symptom. Unless management uncovers why the machine leaked, why no tray existed, and why inspections missed it (root causes), the exact same hazard remains and will injure another worker.',
        rubricPoints: [
          'Immediate cause is only the surface symptom',
          'Underlying management/maintenance gaps stay unresolved',
          'Repeat incidents remain highly likely',
          'Root-cause fixes permanently strengthen the system',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-4.2-1',
        siteType: 'Logistics Yard',
        scenarioLines: [
          'A forklift reverses into a stack of pallets, damaging goods.',
          'The supervisor writes: "Driver error — gave warning letter" and closes the file.',
          'In reality, yard floodlights have been broken for two months and rear mirrors were cracked.',
        ],
        question: 'Which statement accurately classifies the causes here?',
        options: [
          'Driver error is a root cause; broken lights do not matter.',
          'Hitting the pallets is the immediate event; ignoring broken floodlights and cracked mirrors for 2 months reflects root maintenance/management failures.',
          'Giving a warning letter completes HSG245 Step 4.',
          'No investigation was needed because no bones broke.',
        ],
        correctIndex: 1,
        whyCorrect: 'Focusing solely on driver blame misses the glaring systemic root causes: failed lighting maintenance and defective forklift mirrors.',
        whyWrong: [
          'Broken lights and mirrors are vital contributing systemic failures.',
          '',
          'Punishment without fixing lights/mirrors does not prevent the next crash.',
          'Serious property damage and near-fatal crashes must always be investigated.',
        ],
      },
    ],
  },
  '4.3': {
    subTopicId: '4.3',
    flashcards: [
      {
        id: 'fc-4.3-1',
        category: 'Definition',
        front: 'What 3 types of evidence do safety auditors gather (triangulation)?',
        back: '1. Documents (policies, risk assessments, training logs). 2. Interviews (talking to managers & workers). 3. Direct Observations (watching real site conditions & tasks).',
        memoryTrigger: 'Read it (Documents), Ask it (Interviews), See it (Observations).',
      },
      {
        id: 'fc-4.3-2',
        category: 'Definition',
        front: 'Main advantage vs. disadvantage of an INTERNAL audit?',
        back: 'Advantage: Cheaper, knows the site/culture well, easy to schedule. Disadvantage: Risk of bias, "blind spots" to bad habits, internal politics.',
        memoryTrigger: 'Like proofreading your own essay—fast, free, but you miss your own typos.',
      },
      {
        id: 'fc-4.3-3',
        category: 'Definition',
        front: 'Main advantage vs. disadvantage of an EXTERNAL audit?',
        back: 'Advantage: Independent, unbiased, cross-industry expertise, wins ISO 45001 certification. Disadvantage: Higher cost, snapshot in time, workers may feel nervous.',
        memoryTrigger: 'Fresh independent eyes with higher price tag.',
      },
    ],
    studyQuestions: [
      {
        id: 'sq-4.3-1',
        commandWord: 'Identify',
        marks: 3,
        question: 'Identify the THREE methods auditors use to collect objective audit evidence.',
        modelAnswer: '1. Examining relevant documentation and records. 2. Interviewing managers, supervisors, and shop-floor workers. 3. Observing physical workplace conditions and work practices directly.',
        rubricPoints: [
          'Document/record review',
          'Interviews with staff/managers',
          'Physical workplace observations',
        ],
      },
      {
        id: 'sq-4.3-2',
        commandWord: 'Outline',
        marks: 4,
        question: 'Outline TWO advantages and TWO disadvantages of using EXTERNAL auditors.',
        modelAnswer:
          'Advantages: Completely independent and free from internal bias; brings fresh cross-industry expertise and authoritative credibility (e.g., ISO 45001 certification). Disadvantages: More expensive than internal audits; limited snapshot visit may miss day-to-day issues; workers may hide truth out of anxiety.',
        rubricPoints: [
          'Pro: Independent/unbiased',
          'Pro: Specialist/cross-industry expertise or certification',
          'Con: Higher fee/cost',
          'Con: Time-limited snapshot or guarded staff',
        ],
      },
      {
        id: 'sq-4.3-3',
        commandWord: 'Explain',
        marks: 4,
        question: 'Explain the key difference between a workplace safety INSPECTION and a safety AUDIT.',
        modelAnswer:
          'An inspection is a routine, physical check of the workplace to spot immediate hazards (blocked exits, worn cables, missing guards). An audit is a much deeper, systematic, independent examination of the entire H&S management system (policies, competence, monitoring, documentation, and compliance).',
        rubricPoints: [
          'Inspection = physical condition/hazard check',
          'Inspection is frequent & relatively quick',
          'Audit = whole management system evaluation',
          'Audit checks documents + interviews + observations',
        ],
      },
    ],
    scenarios: [
      {
        id: 'sc-4.3-1',
        siteType: 'Food Packaging Group',
        scenarioLines: [
          'For 4 years, the factory manager audited his own department and always scored 98%.',
          'A supermarket client demands an independent ISO 45001 audit before renewing their contract.',
          'The independent auditor interviews night-shift staff and checks records—finding expired training and locked fire doors.',
        ],
        question: 'Why did the external audit uncover problems the internal audit missed?',
        options: [
          'Internal managers never know where fire doors are.',
          'Independent triangulation (unbiased interviews + observations + records) broke through internal complacency and self-marking bias.',
          'External auditors only check food taste.',
          'Scoring 98% automatically invalidates audits.',
        ],
        correctIndex: 1,
        whyCorrect: 'Self-auditing suffers from bias and familiarity blind spots; an independent external auditor verified reality across records, interviews, and observations.',
        whyWrong: [
          'Managers know locations—the issue was bias and complacency.',
          '',
          'ISO 45001 auditors evaluate safety management systems, not food taste.',
          'High scores are fine when objectively verified, just not when self-marked without challenge.',
        ],
      },
    ],
  },
};
