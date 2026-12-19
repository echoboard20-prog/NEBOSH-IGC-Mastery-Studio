import type {
  HierarchyControlType,
  Ig2PriorityAction,
  RiskAssessmentDoc,
  RiskHazardRow,
} from '../types';

export interface Ig2HazardCategoryOption {
  id: string;
  elementNumber: number;
  label: string;
  hint: string;
}

/** Official 20 NEBOSH GIC2 / IG2 Hazard Categories spanning Elements 5–11 */
export const IG2_HAZARD_CATEGORIES: Ig2HazardCategoryOption[] = [
  { id: 'noise', elementNumber: 5, label: 'Noise', hint: '80 / 85 / 87 dB(A) EAVs & ELV, machinery, grinders, alarms' },
  { id: 'vibration', elementNumber: 5, label: 'Vibration (HAV / WBV)', hint: 'HAV 2.5/5.0 m/s², WBV 0.5/1.15 m/s², drills, forklifts' },
  { id: 'radiation', elementNumber: 5, label: 'Radiation (Ionising & Non-Ionising)', hint: 'UV welding arcs, lasers, X-ray, microwave, solar UV' },
  { id: 'stress', elementNumber: 5, label: 'Mental Ill-Health & Stress', hint: '6 HSE Stress Standards: demands, control, support, role' },
  { id: 'violence', elementNumber: 5, label: 'Violence & Aggression', hint: 'Customer-facing, late shifts, cash handling, lone disputes' },
  { id: 'substance', elementNumber: 5, label: 'Substance Abuse at Work', hint: 'Alcohol/drug impairment, safety-critical driving or plant' },
  { id: 'manual-handling', elementNumber: 6, label: 'Manual Handling (TILE)', hint: 'Heavy, awkward, repetitive lifting, pushing or pulling' },
  { id: 'ergonomics', elementNumber: 6, label: 'Ergonomics & WRULDs', hint: 'DSE workstations, awkward postures, repetitive assembly' },
  { id: 'hazardous-substances', elementNumber: 7, label: 'Hazardous Substances (COSHH)', hint: 'Solvents, welding fumes, dusts, silica, asbestos, WELs' },
  { id: 'biological', elementNumber: 7, label: 'Biological Agents', hint: 'Legionella, sharps/BBV, mould, clinical waste, zoonoses' },
  { id: 'welfare-env', elementNumber: 8, label: 'Health, Welfare & Work Environment', hint: 'Ventilation, temperature, lighting, toilets, drinking water' },
  { id: 'work-at-height', elementNumber: 8, label: 'Working at Height', hint: 'Ladders, scaffolds, MEWPs, fragile roofs, mezzanines' },
  { id: 'confined-spaces', elementNumber: 8, label: 'Confined Spaces', hint: 'Tanks, pits, silos, sewers, oxygen depletion, rescue plan' },
  { id: 'lone-working', elementNumber: 8, label: 'Lone Working', hint: 'Night security, remote engineers, check-in failure, medical emergency' },
  { id: 'slips-trips', elementNumber: 8, label: 'Slips, Trips & Falls (Same Level)', hint: 'Spills, trailing cables, damaged flooring, poor housekeeping' },
  { id: 'transport', elementNumber: 8, label: 'Workplace Transport & Driving', hint: 'Forklifts, HGVs, reversing, pedestrian segregation, road driving' },
  { id: 'work-equipment', elementNumber: 9, label: 'Work Equipment & Machinery', hint: 'Entanglement, trapping, guards, LOTO, hand-held power tools' },
  { id: 'lifting-ops', elementNumber: 9, label: 'Lifting Operations & LOLER', hint: 'Cranes, hoists, slings, 6/12-month thorough examinations' },
  { id: 'fire', elementNumber: 10, label: 'Fire & Explosion', hint: 'Ignition/fuel sources, storage, exits, alarms, extinguishers' },
  { id: 'electricity', elementNumber: 11, label: 'Electricity', hint: '230V/415V shock, burns, 110V CTE, RCD 30mA/30ms, PAT' },
];

export const HIERARCHY_CONTROLS: Array<{
  type: HierarchyControlType;
  shortDesc: string;
  example: string;
}> = [
  {
    type: 'Elimination',
    shortDesc: 'Remove the hazard completely',
    example: 'Eliminate working at height using telescopic ground-level cleaning poles',
  },
  {
    type: 'Substitution',
    shortDesc: 'Replace with safer alternative',
    example: 'Swap solvent-based degreaser for water-based formula or 230V for 110V CTE',
  },
  {
    type: 'Engineering',
    shortDesc: 'Isolate or guard people from hazard',
    example: 'Fixed interlocked guards, LEV extraction, steel pedestrian barriers, RCD',
  },
  {
    type: 'Administrative',
    shortDesc: 'Safe systems, rotation & training',
    example: 'Permit-to-Work, LOTO procedure, job rotation, signage, supervision',
  },
  {
    type: 'PPE',
    shortDesc: 'Last resort personal protection',
    example: 'EN 352 earmuffs, P3/ABEK respirators, steel-toe boots, safety harness',
  },
];

export const WHO_HARMED_PRESETS = [
  'Full-time workers',
  'Agency / temporary workers',
  'Contractors',
  'Visitors & delivery drivers',
  'Young persons (<18)',
  'New or expectant mothers',
  'Disabled workers',
  'Lone / night-shift workers',
  'Members of the public',
];

export const REVIEW_TRIGGER_OPTIONS = [
  'Following any reportable incident, injury, or serious near miss',
  'Changes to machinery, equipment, or substances used on site',
  'Significant changes to staffing, shift patterns, or vulnerable groups',
  'Updates to national legislation, ILO standards, or HSE guidance',
  'Concerns or suggestions raised by workers or safety representatives',
  'Findings from internal/external audits or regulator inspection visits',
];

export const COMMUNICATION_CHANNEL_OPTIONS = [
  'Toolbox talks & pre-shift safety huddles',
  'Staff noticeboards in break rooms & workshop entrances',
  'New-starter & agency site inductions',
  'Contractor briefings & signed RAMS reviews',
  'Email / intranet / digital team bulletin alerts',
  'Health & Safety Committee meetings with worker reps',
  'Translated visual posters & safe-system-of-work sheets at point of use',
  'Supervisor 1-to-1 coaching & walkaround discussions',
];

export const VERIFICATION_METHOD_OPTIONS = [
  'Unannounced supervisor spot checks & floor walkarounds',
  'Scheduled monthly workplace safety inspections',
  'Statutory examination & maintenance logs (LOLER 6/12 mo, LEV 14 mo, PAT)',
  'Confidential worker interviews checking understanding & compliance',
  'Near-miss, incident & sickness-absence trend reviews',
  'Occupational health surveillance (audiometry, HAVS, spirometry)',
  'Contractor permit-to-work & close-out record audits',
  'Formal progress tracking at quarterly senior leadership meetings',
];

export const LIKELIHOOD_LABELS: Record<number, string> = {
  1: 'Rare',
  2: 'Unlikely',
  3: 'Possible',
  4: 'Likely',
  5: 'Almost Certain',
};

export const SEVERITY_LABELS: Record<number, string> = {
  1: 'Insignificant',
  2: 'Minor',
  3: 'Moderate',
  4: 'Major',
  5: 'Catastrophic',
};

export function getRiskBand(score: number) {
  if (score >= 17) {
    return {
      label: 'Very High',
      bg: 'bg-rose-700 text-white',
      soft: 'bg-rose-50 text-rose-800 border-rose-200',
      cell: 'bg-rose-100 text-rose-950 border-rose-300',
      hex: '#BE123C',
    };
  }
  if (score >= 10) {
    return {
      label: 'High',
      bg: 'bg-amber-600 text-white',
      soft: 'bg-amber-50 text-amber-900 border-amber-200',
      cell: 'bg-amber-100 text-amber-950 border-amber-300',
      hex: '#D97706',
    };
  }
  if (score >= 5) {
    return {
      label: 'Medium',
      bg: 'bg-[#0284C7] text-white',
      soft: 'bg-sky-50 text-sky-900 border-sky-200',
      cell: 'bg-sky-100 text-sky-950 border-sky-300',
      hex: '#0284C7',
    };
  }
  return {
    label: 'Low',
    bg: 'bg-emerald-600 text-white',
    soft: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    cell: 'bg-emerald-100 text-emerald-950 border-emerald-300',
    hex: '#059669',
  };
}

export function countWords(text: string | undefined): number {
  const cleaned = (text ?? '').trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).length;
}

/** Common non-name words to reduce false positives in personal-name warning */
const NON_NAME_WORDS = new Set([
  'Northport', 'Logistics', 'Assembly', 'Limited', 'Ltd', 'Health', 'Safety', 'Warehouse',
  'Operations', 'Manager', 'Director', 'Supervisor', 'Officer', 'Engineer', 'Technician',
  'Coordinator', 'Facilities', 'Maintenance', 'Human', 'Resources', 'General', 'Senior',
  'Regional', 'Distribution', 'Maintenance', 'Hub', 'Workshop', 'National', 'European',
  'British', 'United', 'Kingdom', 'London', 'Manchester', 'Leeds', 'Birmingham', 'Glasgow',
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
  'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September',
  'October', 'November', 'December', 'Risk', 'Assessment', 'Method', 'Statement', 'Safe',
  'System', 'Work', 'Permit', 'Emergency', 'Fire', 'First', 'Aid', 'Quality', 'Control',
  'Shift', 'Day', 'Night', 'Early', 'Late', 'Team', 'Lead', 'Site', 'Plant', 'Floor',
  'Bay', 'Line', 'Area', 'Zone', 'Level', 'Block', 'Building', 'Unit', 'North', 'South',
  'East', 'West', 'Central', 'Upper', 'Lower', 'Manual', 'Handling', 'Local', 'Exhaust',
  'Ventilation', 'Personal', 'Protective', 'Equipment', 'Hearing', 'Protection',
  'Convention', 'Recommendation', 'Approved', 'Code', 'Practice', 'Standard', 'Standards',
  'International', 'Labour', 'Organisation', 'Executive', 'Inspector', 'Auditor',
  'Committee', 'Board', 'Chief', 'Head', 'Managing', 'Deputy', 'Assistant', 'Agency',
  'Contractor', 'Contractors', 'Company', 'Group', 'Services', 'Solutions', 'Industries',
  'Industrial', 'Commercial', 'Engineering', 'Manufacturing', 'Construction', 'Hospital',
  'Retail', 'Food', 'Cold', 'Storage', 'Chemical', 'Chemicals', 'Steel', 'Metal', 'Paint',
  'Training', 'Department', 'Office', 'Reception', 'Loading', 'Dispatch', 'Packing',
  'Assembly', 'Testing', 'Cleaning', 'Security', 'Transport', 'Fleet', 'Driver', 'Drivers',
  'Forklift', 'Crane', 'Hoist', 'Noise', 'Vibration', 'Dust', 'Asbestos', 'Legionella',
  'Electrical', 'Electrician', 'Mechanical', 'Fabrication', 'Welding', 'Welder', 'Toolbox',
  'Talks', 'Noticeboard', 'Induction', 'Weekly', 'Monthly', 'Annual', 'Quarterly',
]);

/** Detects potential real personal names (honorifics or First Last pairs) so learners replace them with job titles. */
export function detectPossiblePersonalNames(text: string): string[] {
  if (!text || text.trim().length < 3) return [];
  const findings = new Set<string>();

  // 1. Honorific + Name pattern (Mr. John, Mrs Smith, Dr. Patel, Ms Lee)
  const honorificRegex = /\b(?:Mr|Mrs|Ms|Miss|Dr|Prof)\.?\s+[A-Z][a-z]{2,}\b/g;
  const honMatches = text.match(honorificRegex) ?? [];
  honMatches.forEach((m) => findings.add(m.trim()));

  // 2. Two capitalized words together (e.g., "John Smith", "Sarah Khan") not in allowlist
  const pairRegex = /\b([A-Z][a-z]{2,})\s+([A-Z][a-z]{2,})\b/g;
  let match: RegExpExecArray | null;
  while ((match = pairRegex.exec(text)) !== null) {
    const [, first, second] = match;
    if (!NON_NAME_WORDS.has(first) && !NON_NAME_WORDS.has(second)) {
      // Ignore obvious acronym/title continuations
      if (first.length >= 3 && second.length >= 3) {
        findings.add(`${first} ${second}`);
      }
    }
  }

  return Array.from(findings).slice(0, 6);
}

const TRIVIAL_HAZARD_PATTERNS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\bpaper\s*cuts?\b/i, label: 'paper cut' },
  { pattern: /\bstapler\b/i, label: 'stapler pinch' },
  { pattern: /\bstub(?:bed|bing)?\s*toe\b/i, label: 'stubbed toe' },
  { pattern: /\bcold\s*coffee\b/i, label: 'cold coffee' },
  { pattern: /\bcoffee\s*spill\b/i, label: 'trivial coffee spill' },
  { pattern: /\bpencil\b/i, label: 'pencil poke' },
  { pattern: /\bbroken\s*nail\b/i, label: 'broken nail' },
  { pattern: /\bpaper\s*jam\b/i, label: 'printer paper jam' },
  { pattern: /\bdry\s*skin\b/i, label: 'dry skin' },
  { pattern: /\bblunt\s*scissors?\b/i, label: 'blunt scissors' },
];

export interface Ig2LiveCheckResult {
  hazardCount: number;
  hasTenHazards: boolean;
  categoryCount: number;
  hasFiveCategories: boolean;
  trivialMatches: Array<{ hazardId: string; term: string }>;
  hasNoTrivialHazards: boolean;
  allFiveByFive: boolean;
  distinctRatingsCount: number;
  hasRealisticVariation: boolean;
  residualNeverHigher: boolean;
  personalNameWarnings: string[];
  part1ProfileWords: number;
  part1MethodWords: number;
  part3CompleteCount: number;
  part4Complete: boolean;
  estimatedRubricScore: number; // out of 60
  passThreshold: number; // 36
}

export function evaluateIg2LiveChecks(doc: RiskAssessmentDoc): Ig2LiveCheckResult {
  const hazards = doc.hazards ?? [];
  const hazardCount = hazards.length;
  const hasTenHazards = hazardCount >= 10;

  const uniqueCategories = new Set(hazards.map((h) => h.category.trim()).filter(Boolean));
  const categoryCount = uniqueCategories.size;
  const hasFiveCategories = categoryCount >= 5;

  const trivialMatches: Array<{ hazardId: string; term: string }> = [];
  for (const h of hazards) {
    for (const rule of TRIVIAL_HAZARD_PATTERNS) {
      if (rule.pattern.test(h.hazard)) {
        trivialMatches.push({ hazardId: h.id, term: rule.label });
      }
    }
  }
  const hasNoTrivialHazards = trivialMatches.length === 0;

  const ratings = hazards.map((h) => h.initialLikelihood * h.initialSeverity);
  const distinctRatings = new Set(ratings);
  const allFiveByFive = hazards.length >= 2 && ratings.every((r) => r === 25);
  const hasRealisticVariation =
    hazards.length === 0
      ? false
      : hazards.length <= 2
      ? !allFiveByFive
      : !allFiveByFive && distinctRatings.size >= 3;

  const residualNeverHigher = hazards.every(
    (h) => h.residualLikelihood * h.residualSeverity <= h.initialLikelihood * h.initialSeverity
  );

  const combinedTextForNames = [
    doc.siteDescription ?? '',
    doc.siteActivities ?? '',
    doc.methodology ?? '',
    ...hazards.map((h) => h.actionOwner),
    ...(doc.priorityActions ?? []).map((p) => p.responsibleRole),
    doc.followUpOwnerRole ?? '',
  ].join(' | ');
  const personalNameWarnings = detectPossiblePersonalNames(combinedTextForNames);

  const part1ProfileWords = countWords(doc.siteDescription);
  const part1MethodWords = countWords(doc.methodology);

  const actions = doc.priorityActions ?? [];
  const part3CompleteCount = actions.filter(
    (a) =>
      a.actionTitle.trim().length > 5 &&
      countWords(a.moralArgument) >= 10 &&
      countWords(a.legalArgument) >= 10 &&
      countWords(a.financialArgument) >= 10 &&
      countWords(a.likelihoodSeverityJustification) >= 10
  ).length;

  const hasReviewDate = Boolean(doc.reviewDate && doc.reviewDate.trim());
  const hasComm = (doc.communicationChannels?.length ?? 0) >= 2;
  const hasVerif = (doc.verificationMethods?.length ?? 0) >= 2;
  const part4Complete = hasReviewDate && hasComm && hasVerif;

  // Estimate readiness score / 60 aligned to NEBOSH 2026 IG2 rubric weights
  // Part 1: 10 pts | Part 2: 25 pts | Part 3: 15 pts | Part 4: 10 pts
  let p1Score = 0;
  if (part1ProfileWords >= 120) p1Score += 4;
  else if (part1ProfileWords >= 50) p1Score += 2;
  if (part1MethodWords >= 120) p1Score += 4;
  else if (part1MethodWords >= 50) p1Score += 2;
  if (personalNameWarnings.length === 0) p1Score += 2;

  let p2Score = 0;
  p2Score += Math.min(10, hazardCount); // 1 pt per hazard up to 10
  p2Score += Math.min(5, categoryCount); // 1 pt per category up to 5
  if (hasNoTrivialHazards && hazardCount > 0) p2Score += 3;
  if (hasRealisticVariation) p2Score += 4;
  const hasHierarchyDepth = hazards.filter(
    (h) => (h.hierarchyControls?.length ?? 0) >= 2 || (h.ericpdTypes?.length ?? 0) >= 2
  ).length;
  p2Score += Math.min(3, Math.floor((hasHierarchyDepth / Math.max(1, hazardCount)) * 3 + (hasHierarchyDepth > 0 ? 0.5 : 0)));

  const p3Score = part3CompleteCount * 5; // 5 pts per fully justified Top 3 action (max 15)

  let p4Score = 0;
  if (hasReviewDate) p4Score += 2;
  if ((doc.reviewTriggers?.length ?? 0) >= 2) p4Score += 2;
  if (hasComm) p4Score += 3;
  if (hasVerif) p4Score += 3;

  const estimatedRubricScore = Math.min(60, Math.round(p1Score + p2Score + p3Score + p4Score));

  return {
    hazardCount,
    hasTenHazards,
    categoryCount,
    hasFiveCategories,
    trivialMatches,
    hasNoTrivialHazards,
    allFiveByFive,
    distinctRatingsCount: distinctRatings.size,
    hasRealisticVariation,
    residualNeverHigher,
    personalNameWarnings,
    part1ProfileWords,
    part1MethodWords,
    part3CompleteCount,
    part4Complete,
    estimatedRubricScore,
    passThreshold: 36,
  };
}

export function buildTopThreePriorityActionsFromHazards(hazards: RiskHazardRow[]): Ig2PriorityAction[] {
  const sorted = [...hazards].sort(
    (a, b) =>
      b.initialLikelihood * b.initialSeverity - a.initialLikelihood * a.initialSeverity
  );
  return sorted.slice(0, 3).map((h, idx) => ({
    id: `pa-${Date.now()}-${idx + 1}`,
    hazardId: h.id,
    actionTitle: h.additionalControls.slice(0, 140) || `Control ${h.category} risk`,
    responsibleRole: h.actionOwner || 'Operations Manager',
    targetTimescale: h.targetDate || new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    moralArgument: '',
    legalArgument: '',
    financialArgument: '',
    likelihoodSeverityJustification: `Initial risk rated ${h.initialLikelihood}×${h.initialSeverity}=${h.initialLikelihood * h.initialSeverity} (${getRiskBand(h.initialLikelihood * h.initialSeverity).label}). Explain why this likelihood and severity apply on site and how quickly the control cuts residual risk to ${h.residualLikelihood}×${h.residualSeverity}=${h.residualLikelihood * h.residualSeverity}.`,
  }));
}
