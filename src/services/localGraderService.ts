import {
  countWords,
  evaluateIg2LiveChecks,
  IG2_HAZARD_CATEGORIES,
} from '../data/ig2Data';
import { ROMAN_URDU_COMMAND_WORDS, ROMAN_URDU_SUBTOPICS } from '../data/romanUrduMentorData';
import type {
  AiGradeResult,
  ExamScenario,
  ExamTask,
  Ig2AuditResult,
  InstructorLanguage,
  LearnerMode,
  RiskAssessmentDoc,
  StudyQuestionItem,
} from '../types';

export interface GradeExamRequest {
  scenario: ExamScenario;
  task: ExamTask;
  studentAnswer: string;
  learnerMode: LearnerMode;
  instructorLanguage?: InstructorLanguage;
}

export interface StudyQuestionEvaluation {
  matchedIndices: number[];
  missedIndices: number[];
  coveragePct: number;
  estimatedMarks: number;
  maxMarks: number;
  romanUrduFeedback: string;
}

const STOP_WORDS = new Set([
  'about', 'above', 'across', 'after', 'against', 'along', 'already', 'also', 'always',
  'among', 'around', 'because', 'before', 'being', 'below', 'between', 'both', 'brief',
  'could', 'during', 'each', 'either', 'every', 'first', 'from', 'given', 'have', 'having',
  'here', 'into', 'itself', 'just', 'like', 'made', 'make', 'many', 'more', 'most', 'must',
  'never', 'only', 'other', 'over', 'same', 'should', 'since', 'some', 'such', 'than',
  'that', 'their', 'them', 'then', 'there', 'these', 'they', 'this', 'those', 'through',
  'under', 'until', 'using', 'very', 'well', 'were', 'what', 'when', 'where', 'which',
  'while', 'will', 'with', 'within', 'without', 'would', 'your', 'zero', 'lack', 'poor',
  'full', 'must', 'need', 'needs', 'must', 'show', 'clear', 'clearly', 'high', 'risk',
]);

// Rich synonym expansions so paraphrased student answers still receive fair deterministic credit
const CONCEPT_SYNONYMS: Record<string, string[]> = {
  moral: ['moral', 'ethical', 'humanitarian', 'duty of care', 'suffering', 'pain', 'injury', 'injuries', 'harm', 'family', 'burns', 'fracture', 'death', 'fatality'],
  legal: ['legal', 'law', 'statute', 'statutory', 'ilo', 'c155', 'r164', 'hse', 'prosecution', 'fine', 'fines', 'prison', 'jail', 'court', 'criminal', 'civil', 'claim', 'claims', 'notice', 'prohibition', 'improvement', 'breach'],
  financial: ['financial', 'money', 'cost', 'costs', 'cash', 'profit', 'contract', 'contracts', 'downtime', 'shutdown', 'repair', 'insurance', 'premium', 'premiums', 'reputation', 'client', 'cancelled', 'business', 'loss', 'losses'],
  insured: ['insured', 'covered', 'policy', 'employers liability', 'public liability', 'repair'],
  uninsured: ['uninsured', 'indirect', 'hidden', 'iceberg', 'downtime', 'investigation', 'retraining', 'morale', 'reputation', 'lost contract', 'fine', 'fines', 'criminal'],
  contractor: ['contractor', 'contractors', 'sub-contractor', 'subcontractor', 'rams', 'pre-qual', 'prequal', 'vetting', 'selection', 'induction', 'monitor', 'supervis', 'permit'],
  permit: ['permit', 'ptw', 'hot work', 'hot-work', 'confined space', 'issue', 'receipt', 'clearance', 'cancellation', 'authoris', 'authoriz', 'sign-off', 'gas test', 'fire watch'],
  policy: ['policy', 'statement of intent', 'organisation', 'organization', 'arrangements', 'signature', 'signed', 'review', 'outdated', 'organogram', 'roles', 'responsibilit'],
  smart: ['smart', 'specific', 'measurable', 'achievable', 'realistic', 'relevant', 'time-bound', 'timebound', 'deadline', 'target', 'metric'],
  pdca: ['pdca', 'plan', 'do', 'check', 'act', 'audit', 'review', 'continuous improvement', 'iso 45001', 'ilo-osh'],
  culture: ['culture', 'blame', 'bonus', 'under-report', 'underreport', 'near miss', 'near-miss', 'attitude', 'morale', 'peer pressure', 'hide', 'erased', 'whiteboard', 'turnover', 'sickness'],
  human: ['human', 'organisational', 'organizational', 'job', 'individual', 'fatigue', 'training', 'competence', 'skill', 'inexperience', 'young', 'supervision', 'time pressure'],
  ericpd: ['ericpd', 'eliminate', 'elimination', 'substitute', 'substitution', 'reduce', 'isolate', 'isolation', 'guard', 'engineering', 'control', 'administrative', 'ppe', 'discipline', 'hierarchy'],
  monitor: ['active', 'proactive', 'reactive', 'inspection', 'audit', 'surveillance', 'leading', 'lagging', 'accident log', 'near miss', 'trend', 'triangulat'],
  investigate: ['preserve', 'scene', 'cctv', 'evidence', 'interview', 'witness', 'root cause', 'immediate cause', 'underlying', 'chronolog', 'timeline', 'action plan', 'lesson'],
  audit: ['external', 'independent', 'bias', 'conflict of interest', 'impartial', 'triangulat', 'documents', 'observations', 'interviews', 'credible', 'credibility', 'iso 45001'],
  firstaid: ['first aid', 'first-aid', 'first-aider', '3 ps', 'preserve', 'deterioration', 'recovery', 'deputy', 'holiday', 'kit', 'box', 'locked', 'accessible'],
  fire: ['fire', 'ignition', 'sparks', 'fuel', 'solvent', 'oxygen', 'extinguisher', 'co2', 'foam', 'water', 'alarm', 'escape', 'exit', 'evacuat', 'drill', 'peep', 'hot work'],
  lev: ['lev', 'local exhaust', 'ventilation', '14 month', '14-month', 'thorough examination', 'fume', 'vapour', 'vapor', 'toluene', 'xylene', 'dust', 'coshh', 'sds', 'wel'],
  loto: ['loto', 'lock-out', 'lockout', 'tag-out', 'tagout', 'isolate', 'isolation', 'padlock', 'stored energy', 'verify', 'zero energy'],
  electric: ['electric', '110v', 'cte', 'rcd', '30ma', '30ms', 'pat', 'shock', 'earthing', 'double insulation', 'frayed', 'damaged', 'wet', 'puddle'],
  confined: ['confined', 'pit', 'tank', 'gas test', 'atmosphere', 'oxygen', 'tripod', 'harness', 'breathing apparatus', 'ba', 'rescue', 'non-entry', 'standby'],
  scaffold: ['scaffold', '7-day', '7 day', 'gale', 'wind', 'storm', 'tie', 'toe board', 'brick-guard', 'netting', 'exclusion', 'edge protection', 'falling object', 'harness'],
  forklift: ['forklift', 'revers', 'pedestrian', 'barrier', 'segregat', 'one-way', 'blue spot', 'beacon', 'gate', 'yellow line', 'aisle', 'loading'],
};

function tokenizeText(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9£$%.-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.-]+|[.-]+$/g, ''))
    .filter((t) => t.length >= 2);
}

function extractKeywordsFromPhrase(phrase: string): string[] {
  const clean = phrase.toLowerCase();
  const baseWords = tokenizeText(clean).filter(
    (w) => (w.length >= 4 || /^\d/.test(w) || /^£/.test(w)) && !STOP_WORDS.has(w)
  );
  const expanded = new Set<string>(baseWords);

  // Add synonyms for any detected concept stem
  for (const [concept, syns] of Object.entries(CONCEPT_SYNONYMS)) {
    if (clean.includes(concept) || syns.some((s) => s.length >= 5 && clean.includes(s))) {
      for (const s of syns) {
        expanded.add(s);
      }
    }
  }
  return Array.from(expanded);
}

function extractScenarioAnchors(scenario: ExamScenario): string[] {
  const text = scenario.scenarioText || scenario.scenarioParagraphs.join(' ');
  const anchors = new Set<string>();

  // 1. Quoted phrases (e.g. "zero lost days", "RapidWeld")
  const quotes = text.match(/["“]([^"”]{3,30})["”]/g) ?? [];
  for (const q of quotes) {
    anchors.add(q.replace(/["“”]/g, '').toLowerCase());
  }

  // 2. Monetary amounts, percentages, durations/dates
  const numbers = text.match(/£[\d,]+|\$\d[\d,]*|\b\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b|\b\d+\s*(?:days?|months?|years?|hours?|litres?|m\/s|db|ma|ms|v)\b|\b20\d{2}\b|\b\d{2}:\d{2}\b/gi) ?? [];
  for (const n of numbers) {
    anchors.add(n.toLowerCase());
  }

  // 3. Proper nouns (people, companies, places) appearing after start of sentences
  const nonEntity = new Set([
    'The', 'This', 'That', 'These', 'Those', 'However', 'Meanwhile', 'During', 'After',
    'Before', 'Following', 'Within', 'Under', 'Over', 'Above', 'Below', 'Near', 'Next',
    'Health', 'Safety', 'Policy', 'Permit', 'Work', 'Risk', 'Assessment', 'Method',
    'Statement', 'Arrangements', 'Organisation', 'Operations', 'Director', 'Manager',
    'Officer', 'Supervisor', 'Project', 'Site', 'Managing', 'Maintenance', 'Lead',
    'Warehouse', 'Contractors', 'Prohibition', 'Improvement', 'Notice', 'Local',
    'Exhaust', 'Ventilation', 'Breathing', 'Apparatus', 'Safety', 'Data', 'Sheets',
    'Lock', 'Out', 'Tag', 'Convention', 'Monday', 'Tuesday', 'Wednesday', 'Thursday',
    'Friday', 'Saturday', 'Sunday', 'January', 'February', 'March', 'April', 'May',
    'June', 'July', 'August', 'September', 'October', 'November', 'December',
    'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'One',
    'First', 'Last', 'Both', 'Painted', 'External', 'Heavy', 'Solvent', 'Faded',
    'Operators', 'Colleague', 'Regulators', 'Emergency', 'Fire', 'Action', 'Task',
  ]);
  const caps = text.match(/\b[A-Z][a-z]{2,}\b/g) ?? [];
  for (const w of caps) {
    if (!nonEntity.has(w)) {
      anchors.add(w.toLowerCase());
    }
  }

  // 4. Key equipment / specific failure nouns unique to scenarios
  const equipmentTerms = [
    'mezzanine', 'acetone', 'solvent', 'degreaser', 'forklift', 'counterbalance', 'cnc',
    'hydraulic', 'rack', 'gate', 'extinguisher', 'welding', 'grinder', 'scaffold', 'gale',
    'tie-point', 'toe board', 'brick-guard', 'skylight', 'mortar', 'collarbone', 'cabin',
    'puddle', '230v', 'toluene', 'xylene', 'lev', 'whiteboard', 'pump pit', 'valve',
    'torch', 'paper dust mask', 'roller door', 'drums', 'firefighters', 'apprentice',
    'bonus', 'agency', 'head office', '2020', '2023', '16 months', '14-month', '7-day',
  ];
  const lower = text.toLowerCase();
  for (const term of equipmentTerms) {
    if (lower.includes(term)) anchors.add(term);
  }

  return Array.from(anchors);
}

function matchesKeywordGroup(answerLower: string, answerWords: Set<string>, keywords: string[]): boolean {
  let hitCount = 0;
  for (const kw of keywords) {
    if (kw.includes(' ')) {
      if (answerLower.includes(kw)) hitCount += 1;
    } else if (kw.length >= 5) {
      const stem = kw.slice(0, 5);
      if (answerLower.includes(kw) || answerLower.includes(stem)) {
        hitCount += 1;
      }
    } else if (answerWords.has(kw) || answerLower.includes(kw)) {
      hitCount += 1;
    }
  }
  return hitCount >= 1;
}

function matchesRubricItem(answerLower: string, answerWords: Set<string>, rubricText: string, explicitGroup?: string[]): boolean {
  if (explicitGroup && explicitGroup.length > 0) {
    return matchesKeywordGroup(answerLower, answerWords, explicitGroup.map((k) => k.toLowerCase()));
  }

  const kws = extractKeywordsFromPhrase(rubricText);
  if (kws.length === 0) return false;

  // Require at least 2 distinct keyword hits when rubric phrase is long, else 1
  const rawTokens = tokenizeText(rubricText).filter(
    (w) => (w.length >= 4 || /^\d/.test(w) || /^£/.test(w)) && !STOP_WORDS.has(w)
  );
  let directHits = 0;
  for (const t of rawTokens) {
    const stem = t.length >= 5 ? t.slice(0, 5) : t;
    if (answerLower.includes(t) || (stem.length >= 5 && answerLower.includes(stem))) {
      directHits += 1;
    }
  }

  let expandedHits = 0;
  for (const kw of kws) {
    if (kw.includes(' ')) {
      if (answerLower.includes(kw)) expandedHits += 1;
    } else if (kw.length >= 5) {
      if (answerLower.includes(kw.slice(0, 5))) expandedHits += 1;
    } else if (answerWords.has(kw)) {
      expandedHits += 1;
    }
  }

  if (rawTokens.length >= 4) {
    return directHits >= 2 || (directHits >= 1 && expandedHits >= 3);
  }
  return directHits >= 1 || expandedHits >= 2;
}

/**
 * 100% Local, Zero-API Deterministic NEBOSH GIC1 / IG1 Exam Grader
 */
export function gradeExamAnswerLocal(req: GradeExamRequest): AiGradeResult {
  const { scenario, task, studentAnswer, learnerMode, instructorLanguage = 'en' } = req;
  const trimmed = studentAnswer.trim();
  const answerLower = trimmed.toLowerCase();
  const answerWords = new Set(tokenizeText(answerLower));
  const wordCount = countWords(trimmed);

  const rubricItems = task.rubricItems ?? [];
  const matchedPoints: string[] = [];
  const missedPoints: string[] = [];

  rubricItems.forEach((item, idx) => {
    const explicit = task.requiredConceptKeywords?.[idx];
    if (matchesRubricItem(answerLower, answerWords, item, explicit)) {
      matchedPoints.push(item);
    } else {
      missedPoints.push(item);
    }
  });

  // Scenario anchoring check (explicit anchors first, else auto-extracted from scenarioText)
  const anchors =
    task.scenarioAnchorKeywords && task.scenarioAnchorKeywords.length > 0
      ? task.scenarioAnchorKeywords.map((a) => a.toLowerCase())
      : extractScenarioAnchors(scenario);

  const matchedAnchors = anchors.filter((a) => answerLower.includes(a));
  const anchorCount = matchedAnchors.length;

  // Detect generic textbook copy-paste lacking scenario facts
  const isShort = wordCount < 18;
  const copyPasteFlag = !isShort && anchorCount < 2;
  const copyPasteReason = copyPasteFlag
    ? `Only ${anchorCount} scenario-specific detail(s) found (${
        matchedAnchors.length ? matchedAnchors.join(', ') : 'none'
      }). NEBOSH examiners deduct heavily for generic textbook lists—anchor every point to named workers, dates, equipment, and lapses from "${scenario.title}".`
    : anchorCount >= 2
    ? `Good scenario anchoring: cited ${anchorCount} case-study fact(s) including ${matchedAnchors
        .slice(0, 5)
        .join(', ')}.`
    : 'Write a fuller answer linking syllabus rules directly to named events from the scenario.';

  // Command-word depth check for Explain/Justify
  const needsCausalLink = task.commandWord === 'Explain' || task.commandWord === 'Justify';
  const hasCausalWords =
    /\b(because|which leads to|leading to|results in|resulting in|therefore|consequently|means that|so that|due to|causes|causing)\b/i.test(
      trimmed
    );

  // Compute marks strictly out of task.marks
  const rubricMax = Math.max(1, rubricItems.length);
  let rawScore = Math.round((matchedPoints.length / rubricMax) * task.marks);

  // Gentle penalty for zero scenario anchoring on a substantial answer
  if (copyPasteFlag && rawScore > 2) {
    rawScore = Math.max(1, rawScore - Math.ceil(task.marks * 0.2));
  }
  // Slight deduction if Explain/Justify lacks cause->effect connectors
  if (needsCausalLink && !hasCausalWords && rawScore >= 3) {
    rawScore -= 1;
  }
  // Bonus credit floor if answer is rich, well-anchored, and matches all rubric items
  if (matchedPoints.length === rubricItems.length && !copyPasteFlag) {
    rawScore = task.marks;
  }
  const marksAwarded = Math.max(0, Math.min(task.marks, rawScore));

  // Add command-word coaching note to missed points when relevant
  const adjustedMissed = [...missedPoints];
  if (needsCausalLink && !hasCausalWords) {
    adjustedMissed.unshift(
      `Command word tip (${task.commandWord}): add cause-and-effect connectors ("because...", "which leads to...", "therefore...") to lock in full marks.`
    );
  }

  const distinctionModelAnswer =
    learnerMode === 'pro' ? task.modelAnswerPro : task.modelAnswerBeginner;

  // Build dynamic Roman Urdu Mentor coaching
  const romanUrduFeedback =
    instructorLanguage === 'roman-urdu'
      ? buildExamRomanUrduFeedback(task, {
          marksAwarded,
          maxMarks: task.marks,
          copyPasteFlag,
          missedPoints: adjustedMissed,
        })
      : '';

  return {
    marksAwarded,
    maxMarks: task.marks,
    copyPasteFlag,
    copyPasteReason,
    whatYouGotRight: matchedPoints,
    missedPoints: adjustedMissed,
    distinctionModelAnswer,
    romanUrduFeedback,
    gradedAt: new Date().toISOString(),
  };
}

/**
 * Generates live Roman Urdu Examiner Mentor feedback for any graded GIC1/IG1 task
 * (works even when the task was originally graded in English-only mode).
 */
export function buildExamRomanUrduFeedback(
  task: ExamTask,
  grade: Pick<AiGradeResult, 'marksAwarded' | 'maxMarks' | 'copyPasteFlag' | 'missedPoints'>
): string {
  const max = Math.max(1, grade.maxMarks || task.marks);
  const pct = Math.round((grade.marksAwarded / max) * 100);
  const cmdNote = ROMAN_URDU_COMMAND_WORDS[task.commandWord] ?? '';
  const customTaskTip = task.mentorFeedbackRomanUrdu ? ` ${task.mentorFeedbackRomanUrdu}` : '';

  if (pct >= 75) {
    return `Shabash! Aap ne "${task.title}" mein ${grade.marksAwarded}/${max} marks (${pct}% — Distinction level) haasil kiye. Aap ne scenario facts achhi tarah jore hain.${customTaskTip} ${
      grade.missedPoints.length > 0
        ? 'Bas upar wale 1–2 missing points add karein to 100% pakka ho jayega.'
        : 'Behtareen tayari — aglay task par chalte hain!'
    }`;
  }
  if (pct >= 45) {
    return `Achhi koshish! Aap ka score ${grade.marksAwarded}/${max} (${pct}% — Pass level) hai. ${
      grade.copyPasteFlag
        ? 'Sabse bada masla: jawab generic (kitabi) lag raha hai — worker ka naam, tareekh, aur equipment lazmi likhein! '
        : ''
    }${cmdNote}${customTaskTip} Upar "Missed Points" parh kar unhein bullet points mein dobara likh kar score barhayein.`;
  }
  return `Himmat na haarein! Abhi score ${grade.marksAwarded}/${max} (${pct}%) hai, magar aap asaani se Pass/Distinction tak pohanch sakte hain. ${
    grade.copyPasteFlag
      ? 'Khali textbook definitions na likhein — case study ke exact naam, incident dates, aur lapses quote karein. '
      : ''
  }${cmdNote}${customTaskTip} Neeche diya hua Distinction Model Answer parh kar 3–4 naye points apne alfaz mein dobara try karein.`;
}

/**
 * 100% Local Keyword & Concept Coverage Checker for RRC Study Questions (Tab 3)
 */
export function evaluateStudyQuestionLocal(
  sq: StudyQuestionItem,
  studentAnswer: string,
  subTopicId: string
): StudyQuestionEvaluation {
  const answerLower = studentAnswer.trim().toLowerCase();
  const answerWords = new Set(tokenizeText(answerLower));

  const matchedIndices: number[] = [];
  const missedIndices: number[] = [];

  sq.rubricPoints.forEach((pt, idx) => {
    if (answerLower.length >= 4 && matchesRubricItem(answerLower, answerWords, pt)) {
      matchedIndices.push(idx);
    } else {
      missedIndices.push(idx);
    }
  });

  const total = Math.max(1, sq.rubricPoints.length);
  const coveragePct = Math.round((matchedIndices.length / total) * 100);
  const estimatedMarks = Math.round((matchedIndices.length / total) * sq.marks);

  const subNote = ROMAN_URDU_SUBTOPICS[subTopicId]?.rubricTip ?? '';
  const romanUrduFeedback =
    coveragePct >= 75
      ? `Zabardast! Aap ne ${matchedIndices.length}/${sq.rubricPoints.length} rubric points cover kiye (${coveragePct}%). ${subNote}`
      : coveragePct >= 40
      ? `Acha start hai (${matchedIndices.length}/${sq.rubricPoints.length} points — ${coveragePct}%). Jo points reh gaye hain unhein upar tick karke revise karein. ${subNote}`
      : `Koi baat nahi! Abhi ${matchedIndices.length}/${sq.rubricPoints.length} keywords match hue. Model Answer parh kar apne alfaz mein bullet points dobara likhein. ${subNote}`;

  return {
    matchedIndices,
    missedIndices,
    coveragePct,
    estimatedMarks,
    maxMarks: sq.marks,
    romanUrduFeedback,
  };
}

/**
 * 100% Local, Zero-API NEBOSH GIC2 / IG2 60-Point Rubric & Referral Auditor
 */
export function auditIg2AssessmentLocal(
  doc: RiskAssessmentDoc,
  learnerMode: LearnerMode,
  instructorLanguage: InstructorLanguage = 'en'
): Ig2AuditResult {
  const live = evaluateIg2LiveChecks(doc);
  const hazards = doc.hazards ?? [];
  const actions = doc.priorityActions ?? [];

  const referralRisks: string[] = [];
  const strengths: string[] = [];
  const priorityFixes: string[] = [];

  // ----- PART 1: Background & Methodology (Max 10) -----
  let p1Score = 0;
  const p1Comments: string[] = [];
  const methodLower = (doc.methodology ?? '').toLowerCase();
  const hasConsultation = /\b(consult|worker|interview|staff|rep|operative|speak|spoke|feedback)\b/.test(methodLower);
  const hasStandardsRef = /\b(ilo|c155|r164|iso\s*45001|hse|acop|regulation|standard)\b/.test(
    `${doc.methodology ?? ''} ${doc.standardsReferenced ?? ''}`.toLowerCase()
  );

  if (live.part1ProfileWords >= 120) {
    p1Score += 3;
    strengths.push(`Part 1 Organisation Profile has strong detail (${live.part1ProfileWords} words).`);
  } else if (live.part1ProfileWords >= 50) {
    p1Score += 1.5;
    priorityFixes.push(`Expand Part 1 Organisation Profile from ${live.part1ProfileWords} words toward ~150–200 words (industry, workforce, shift patterns, site activities).`);
  } else {
    p1Comments.push(`Profile too brief (${live.part1ProfileWords} words; target ~150–200 words).`);
    priorityFixes.push('Write a complete 150–200 word Organisation Profile covering industry, headcount, shifts, and key site activities.');
  }

  if (live.part1MethodWords >= 120) {
    p1Score += 3;
    strengths.push(`Part 1 Methodology clearly explains the inspection process (${live.part1MethodWords} words).`);
  } else if (live.part1MethodWords >= 50) {
    p1Score += 1.5;
    priorityFixes.push(`Expand Part 1 Methodology from ${live.part1MethodWords} words toward ~150–200 words.`);
  } else {
    p1Comments.push(`Methodology too brief (${live.part1MethodWords} words; target ~200 words).`);
    priorityFixes.push('Describe your walkaround inspection, worker consultation, and risk rating steps in ~150–200 words.');
  }

  if (hasConsultation) p1Score += 1;
  else priorityFixes.push('Mention consulting workers or safety representatives during the walkaround in Part 1 Methodology.');

  if (hasStandardsRef) p1Score += 1;
  else priorityFixes.push('Reference international standards (e.g., ILO C155, ILO R164, ISO 45001, HSE guidance) in Part 1.');

  if (live.personalNameWarnings.length === 0) {
    p1Score += 2;
    strengths.push('No personal names detected — job titles are used properly throughout.');
  } else {
    const namesStr = live.personalNameWarnings.join(', ');
    referralRisks.push(`Possible personal name(s) detected: ${namesStr}. NEBOSH requires anonymised job titles (e.g., "Warehouse Supervisor") instead of real names.`);
    priorityFixes.push(`Replace possible personal name(s) (${namesStr}) with job titles across Parts 1–4.`);
  }
  p1Score = Math.min(10, Math.round(p1Score));

  // ----- PART 2: Risk Assessment Table (Max 25) -----
  let p2Score = 0;
  const p2Notes: string[] = [];

  // Hazard count (max 7)
  p2Score += Math.min(7, Math.round((hazards.length / 10) * 7));
  if (!live.hasTenHazards) {
    referralRisks.push(`Only ${hazards.length} hazard(s) recorded — NEBOSH GIC2 requires a MINIMUM of 10 significant hazards to pass.`);
    priorityFixes.push(`Add ${10 - hazards.length} more significant workplace hazard(s) to reach at least 10 rows.`);
  } else {
    strengths.push(`${hazards.length} distinct hazards documented (meets the 10+ minimum).`);
  }

  // Category diversity (max 5)
  p2Score += Math.min(5, live.categoryCount);
  if (!live.hasFiveCategories) {
    referralRisks.push(`Only ${live.categoryCount} hazard category/categories covered — NEBOSH requires at least 5 of the 20 official GIC2 categories.`);
    priorityFixes.push(`Spread hazards across at least ${5 - live.categoryCount} more official NEBOSH categories (e.g., Noise, Electricity, Manual Handling, Fire, COSHH).`);
  } else {
    strengths.push(`Covers ${live.categoryCount} of the 20 official NEBOSH hazard categories.`);
  }

  // Non-trivial hazards (max 3)
  if (hazards.length > 0 && live.hasNoTrivialHazards) {
    p2Score += 3;
  } else if (!live.hasNoTrivialHazards) {
    const terms = live.trivialMatches.map((t) => t.term).join(', ');
    referralRisks.push(`Trivial hazard wording flagged (${terms}). Trivial everyday issues can trigger a referral.`);
    priorityFixes.push(`Replace trivial hazard(s) (${terms}) with significant risks capable of serious injury or ill health.`);
  }

  // Realistic L x S variation + residual never higher (max 5)
  if (live.allFiveByFive) {
    referralRisks.push('Every hazard is rated 5×5 = 25. Examiners reject unrealistic uniform ratings — differentiate likelihood and severity honestly.');
    priorityFixes.push('Adjust Likelihood (1–5) and Severity (1–5) realistically so scores spread across Low, Medium, High, and Very High.');
  } else if (live.hasRealisticVariation) {
    p2Score += 3;
    strengths.push(`Realistic risk rating variation (${live.distinctRatingsCount} distinct L×S scores).`);
  } else if (hazards.length > 0) {
    p2Score += 1;
    p2Notes.push('Low variation in initial L×S ratings.');
  }

  if (hazards.length > 0 && live.residualNeverHigher) {
    p2Score += 2;
  } else if (!live.residualNeverHigher) {
    referralRisks.push('At least one hazard has a Residual Risk HIGHER than its Initial Risk.');
    priorityFixes.push('Ensure every row’s Residual L×S score is equal to or lower than its Initial L×S score.');
  }

  // Hierarchy of Control depth & PPE-only check (max 5)
  const ppeOnlyRows = hazards.filter((h) => {
    const hc = h.hierarchyControls ?? [];
    const ep = h.ericpdTypes ?? [];
    if (hc.length === 1 && hc[0] === 'PPE') return true;
    if (hc.length === 0 && ep.length === 1 && ep[0] === 'PPE') return true;
    return false;
  });
  const higherControlRows = hazards.filter((h) => {
    const hc = h.hierarchyControls ?? [];
    const ep = h.ericpdTypes ?? [];
    return (
      hc.some((c) => c === 'Elimination' || c === 'Substitution' || c === 'Engineering') ||
      ep.some((c) => c === 'Eliminate' || c === 'Reduce' || c === 'Isolate')
    );
  });

  if (hazards.length > 0) {
    const ratio = higherControlRows.length / hazards.length;
    p2Score += Math.min(5, Math.round(ratio * 5));
    if (ppeOnlyRows.length > 0) {
      referralRisks.push(`${ppeOnlyRows.length} hazard row(s) rely solely on PPE without higher-level controls (Elimination/Substitution/Engineering/Administrative).`);
      priorityFixes.push('Add Engineering or Administrative controls above PPE on every PPE-only row.');
    } else if (ratio >= 0.7) {
      strengths.push('Strong Hierarchy of Control quality — engineering and elimination layers applied before PPE.');
    }
  }
  p2Score = Math.min(25, Math.round(p2Score));

  // ----- PART 3: Action Prioritisation & Justification (Max 15) -----
  let p3Score = 0;
  const filledActions = actions.slice(0, 3);
  filledActions.forEach((a, idx) => {
    let actPts = 0;
    const hasTitleOwner = a.actionTitle.trim().length > 5 && a.responsibleRole.trim().length > 2 && a.targetTimescale.trim().length > 2;
    if (hasTitleOwner) actPts += 1;
    if (countWords(a.moralArgument) >= 10) actPts += 1;
    if (countWords(a.legalArgument) >= 10) actPts += 1;
    if (countWords(a.financialArgument) >= 10) actPts += 1;
    if (countWords(a.likelihoodSeverityJustification) >= 10) actPts += 1;
    p3Score += actPts;
    if (actPts < 5) {
      priorityFixes.push(
        `Complete Priority Action #${idx + 1} (${actPts}/5): include action title, job-title owner, timescale, Moral, Legal (ILO/HSE), Financial, and L×S reasoning.`
      );
    }
  });
  if (filledActions.length < 3) {
    referralRisks.push(`Only ${filledActions.length} Priority Action(s) defined in Part 3 — NEBOSH requires 3 fully justified top actions.`);
  } else if (p3Score >= 13) {
    strengths.push('Top 3 Priority Actions have strong Moral, Legal, Financial, and L×S justifications.');
  }
  p3Score = Math.min(15, Math.round(p3Score));

  // ----- PART 4: Review, Communicate & Check (Max 10) -----
  let p4Score = 0;
  const hasReviewDate = Boolean(doc.reviewDate && doc.reviewDate.trim());
  const triggerCount = doc.reviewTriggers?.length ?? 0;
  const commCount = doc.communicationChannels?.length ?? 0;
  const verifCount = doc.verificationMethods?.length ?? 0;

  if (hasReviewDate) p4Score += 2;
  else priorityFixes.push('Set a realistic Planned Annual Review Date in Part 4.');

  if (triggerCount >= 2) p4Score += 2;
  else priorityFixes.push('Select at least 2 early review triggers (e.g., after an incident, process change, or law update) in Part 4.');

  if (commCount >= 2) p4Score += 3;
  else priorityFixes.push('Select at least 2 worker communication channels (e.g., toolbox talks, inductions, noticeboards) in Part 4.');

  if (verifCount >= 2) p4Score += 3;
  else priorityFixes.push('Select at least 2 follow-up verification methods (e.g., inspections, LOLER/LEV logs, worker interviews) in Part 4.');

  if (p4Score >= 9) {
    strengths.push('Part 4 Review, Communication & Verification plan is complete and well-rounded.');
  }
  p4Score = Math.min(10, Math.round(p4Score));

  const totalScore = Math.max(0, Math.min(60, p1Score + p2Score + p3Score + p4Score));
  const majorReferralBlocker =
    !live.hasTenHazards ||
    !live.hasFiveCategories ||
    live.allFiveByFive ||
    !live.residualNeverHigher;
  const predictedOutcome: 'Pass' | 'Refer' =
    totalScore >= 36 && !majorReferralBlocker ? 'Pass' : 'Refer';

  const part1Note = p1Comments.length ? p1Comments.join(' ') : `Profile ${live.part1ProfileWords}w, Methodology ${live.part1MethodWords}w, ${live.personalNameWarnings.length} name flag(s).`;
  const part2Note = `${hazards.length} hazard(s) across ${live.categoryCount} categories (target 10+ / 5+). ${p2Notes.join(' ')}${ppeOnlyRows.length ? ` ${ppeOnlyRows.length} PPE-only row(s).` : ''}`.trim();
  const part3Note = `${live.part3CompleteCount}/3 Top Priority Actions fully justified with Moral, Legal, Financial & L×S reasoning.`;
  const part4Note = `Review date: ${hasReviewDate ? 'Set' : 'Missing'} · Triggers: ${triggerCount} · Comm channels: ${commCount} · Verification: ${verifCount}.`;

  const officialCatCheck = IG2_HAZARD_CATEGORIES.length;
  const summaryFeedback =
    predictedOutcome === 'Pass'
      ? learnerMode === 'pro'
        ? `Estimated score: ${totalScore}/60 (Pass threshold 36/60). Draft meets core GIC2/IG2 sufficiency criteria across ${live.categoryCount}/${officialCatCheck} official categories with realistic risk profiling and hierarchy application.`
        : `Great work! Your draft scores an estimated ${totalScore}/60 — safely above the 36/60 Pass mark. Complete the suggested polish fixes below to secure an even stronger verifier pass.`
      : learnerMode === 'pro'
      ? `Estimated score: ${totalScore}/60 — REFERRAL RISK identified. Resolve the flagged statutory/rubric blockers below (minimum 10 significant hazards, 5+ categories, realistic L×S variance, anonymised roles, and complete Part 3 Moral/Legal/Financial justifications) prior to submission.`
      : `Current score: ${totalScore}/60 — needs a few targeted fixes before submitting (Pass mark is 36/60 with no referral blockers). Follow the Priority Fixes list below step by step — you can re-run this instant offline check as many times as you want!`;

  const romanUrduFeedback =
    instructorLanguage === 'roman-urdu'
      ? buildIg2RomanUrduFeedback(doc, {
          totalScore,
          predictedOutcome,
          referralRisks,
        })
      : '';

  return {
    totalScore,
    maxScore: 60,
    predictedOutcome,
    referralRisks,
    sectionScores: [
      { part: 'Part 1: Background & Methodology', score: p1Score, maxScore: 10, comment: part1Note },
      { part: 'Part 2: Risk Assessment Table', score: p2Score, maxScore: 25, comment: part2Note },
      { part: 'Part 3: Action Prioritisation (Top 3)', score: p3Score, maxScore: 15, comment: part3Note },
      { part: 'Part 4: Review, Communicate & Check', score: p4Score, maxScore: 10, comment: part4Note },
    ],
    strengths:
      strengths.length > 0
        ? strengths
        : ['Draft created — add hazards and methodology details to build strengths.'],
    priorityFixes:
      priorityFixes.length > 0
        ? priorityFixes
        : ['Review wording, spell-check job titles, and export your printable Official PDF Report.'],
    summaryFeedback,
    romanUrduFeedback,
    auditedAt: new Date().toISOString(),
  };
}

/**
 * Generates live Roman Urdu Examiner Mentor feedback for any GIC2/IG2 audit
 * (works even when the audit was originally run in English-only mode).
 */
export function buildIg2RomanUrduFeedback(
  doc: RiskAssessmentDoc,
  audit: Pick<Ig2AuditResult, 'totalScore' | 'predictedOutcome' | 'referralRisks'>
): string {
  const live = evaluateIg2LiveChecks(doc);
  if (audit.predictedOutcome === 'Pass') {
    return `Shabash! Aap ka GIC2 Risk Assessment audit score ${audit.totalScore}/60 hai (Pass mark 36/60 se upar!). ${
      audit.referralRisks.length > 0
        ? `Bas ${audit.referralRisks.length} chhota sa referral warning (${audit.referralRisks[0]}) zaroor theek kar lein taake 100% safe Pass mile.`
        : 'Koi bada referral risk nahi mila — ab Official Print / PDF report nikal kar final proofread kar lein!'
    }`;
  }
  const tips: string[] = [];
  if (!live.hasTenHazards) tips.push('Sab se pehle kam az kam 10 serious hazards poore karein!');
  if (!live.hasFiveCategories) tips.push('Kam az kam 5 alag categories cover karein!');
  if (live.personalNameWarnings.length > 0) tips.push('Asli naamon ki jagah Job Titles likhein!');
  if (live.allFiveByFive) tips.push('Har row ko 5×5 = 25 mat rakhein — realistic rating dein!');
  if (!live.residualNeverHigher) tips.push('Residual L×S hamesha Initial L×S se kam ya barabar rakhein!');
  if (live.part3CompleteCount < 3) tips.push('Part 3 mein har Top 3 action ke Moral, Legal, Financial aur L×S reasons mukammal likhein.');
  return `Dhyan dein (Referral Alert): Abhi score ${audit.totalScore}/60 hai (Pass mark 36/60). ${tips.join(' ')} Upar diye gaye "Priority Fixes" complete karke dobara audit chalayein!`;
}
