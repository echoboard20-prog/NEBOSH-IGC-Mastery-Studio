import type {
  AppProgressState,
  ConfidenceLevel,
  ExamAttemptState,
  ExamScenario,
  FlashcardRating,
  InstructorLanguage,
  LearnerMode,
  RiskAssessmentDoc,
} from '../types';

export const STORAGE_KEY = 'nebosh_igc_mastery_studio_v1';
export const PASSCODE_STORAGE_KEY = 'nebosh_passcode_unlocked';
export const INSTRUCTOR_LANG_STORAGE_KEY = 'nebosh_instructor_language';
export const STUDIO_PASSCODE = '6400';

const todayISO = () => new Date().toISOString().slice(0, 10);

// ================= One-Time Passcode Gate Persistence =================

export function isPasscodeUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(PASSCODE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setPasscodeUnlocked(unlocked: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (unlocked) {
      window.localStorage.setItem(PASSCODE_STORAGE_KEY, 'true');
    } else {
      window.localStorage.removeItem(PASSCODE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getStoredInstructorLanguage(): InstructorLanguage | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(INSTRUCTOR_LANG_STORAGE_KEY);
    if (val === 'roman-urdu' || val === 'en') return val;
    return null;
  } catch {
    return null;
  }
}

export function setStoredInstructorLanguage(language: InstructorLanguage): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(INSTRUCTOR_LANG_STORAGE_KEY, language);
  } catch {
    // Ignore storage errors
  }
}

// ================= Starter Data & Defaults =================

export const starterRiskAssessment: RiskAssessmentDoc = {
  id: 'ra-starter-warehouse',
  title: 'Regional Distribution & Maintenance Hub Assessment',
  organisation: 'Northport Logistics & Assembly Ltd.',
  siteDescription:
    'Single-storey distribution warehouse with forklift loading bays, metal fabrication workshop, battery charging alcove, and upstairs office mezzanine. 42 workers across two shifts.',
  assessorName: 'Learner Practice Copy (Role)',
  assessmentDate: todayISO(),
  reviewDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  updatedAt: new Date().toISOString(),
  industry: 'Distribution & Light Metal Fabrication',
  workforceSize: '42 workers across two shifts (incl. 4 agency operatives)',
  shiftPatterns: 'Mon–Sat, 06:00–14:00 and 14:00–22:00',
  standardsReferenced: 'ILO Convention C155, ILO R164, ISO 45001, HSE Guidance',
  hazards: [
    {
      id: 'haz-1',
      elementNumber: 8,
      category: 'Workplace Transport & Driving',
      hazard:
        'Forklift trucks reversing through shared loading-bay doorway where pedestrians collect delivery notes.',
      whoHarmed: 'Full-time workers, Visitors & delivery drivers',
      existingControls:
        'Flashing amber beacon on forklifts; painted floor markings (partially faded); verbal warning expected.',
      initialLikelihood: 4,
      initialSeverity: 5,
      additionalControls:
        'Install physical steel pedestrian segregation barriers and dedicated side personnel door; implement one-way traffic system; fit reversing blue-spot projection lights and audible alarms; repaint markings quarterly.',
      ericpdTypes: ['Eliminate', 'Isolate', 'Control'],
      hierarchyControls: ['Elimination', 'Engineering', 'Administrative'],
      residualLikelihood: 2,
      residualSeverity: 4,
      actionOwner: 'Warehouse Operations Manager',
      targetDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      timescaleLabel: 'Within 14 days',
      priority: 'Immediate',
    },
    {
      id: 'haz-2',
      elementNumber: 5,
      category: 'Noise',
      hazard:
        'Pneumatic impact wrenches and angle grinders in fabrication bay producing ~91 dB(A) Lep,d during 6-hour shifts.',
      whoHarmed: 'Full-time workers, Contractors',
      existingControls: 'Foam earplugs kept in supervisor drawer (optional use).',
      initialLikelihood: 5,
      initialSeverity: 3,
      additionalControls:
        'Enforce Hearing Protection Zone signage and mandatory EN 352 earmuffs (above 85 dB(A) upper EAV); procure damped low-noise grinders; isolate bay with acoustic curtain; enrol exposed workers in audiometry health surveillance.',
      ericpdTypes: ['Reduce', 'Isolate', 'Control', 'PPE'],
      hierarchyControls: ['Substitution', 'Engineering', 'Administrative', 'PPE'],
      residualLikelihood: 2,
      residualSeverity: 3,
      actionOwner: 'Maintenance Supervisor',
      targetDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      timescaleLabel: 'Within 1 month',
      priority: 'Short-term',
    },
    {
      id: 'haz-3',
      elementNumber: 11,
      category: 'Electricity',
      hazard:
        'Damaged 230V extension lead used outdoors near damp loading dock during trailer maintenance.',
      whoHarmed: 'Full-time workers, Contractors',
      existingControls:
        'Visual check left to individual user; standard 13A plug without RCD verification.',
      initialLikelihood: 4,
      initialSeverity: 5,
      additionalControls:
        'Remove damaged lead immediately; switch portable outdoor work to 110V CTE reduced low voltage tools; install 30mA / 30ms RCD protection on remaining sockets; place all equipment on formal PAT register with pre-use check stickers.',
      ericpdTypes: ['Eliminate', 'Reduce', 'Control'],
      hierarchyControls: ['Substitution', 'Engineering', 'Administrative'],
      residualLikelihood: 1,
      residualSeverity: 4,
      actionOwner: 'Facilities Lead',
      targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
      timescaleLabel: 'Within 7 days',
      priority: 'Immediate',
    },
  ],
};

export function getDefaultState(): AppProgressState {
  return {
    learnerMode: 'beginner',
    instructorLanguage: 'en',
    completedSubTopics: ['1.1', '1.2', '2.1'],
    elementConfidence: {
      'el-1': 'medium',
      'el-2': 'low',
    },
    quizScores: {},
    flashcardRatings: {},
    studyDrillAnswers: {},
    studyDrillCompleted: [],
    studyDrillRubrics: {},
    scenarioSpotterResults: {},
    examAttempts: {},
    customExamScenarios: [],
    riskAssessments: [starterRiskAssessment],
    activeRiskDocId: starterRiskAssessment.id,
    watchedVideoChapters: [],
    videoBookmarkTimestamp: '',
    videoStudyNotes: '',
    studyStreakDays: 1,
    lastActiveDate: todayISO(),
    totalStudySessions: 1,
  };
}

function normalizeState(parsed: Partial<AppProgressState>): AppProgressState {
  const defaults = getDefaultState();
  const explicitLang = getStoredInstructorLanguage();
  const resolvedLang: InstructorLanguage =
    parsed.instructorLanguage === 'roman-urdu'
      ? 'roman-urdu'
      : parsed.instructorLanguage === 'en'
      ? 'en'
      : explicitLang ?? 'en';
  return {
    learnerMode: parsed.learnerMode === 'pro' ? 'pro' : 'beginner',
    instructorLanguage: resolvedLang,
    completedSubTopics: Array.isArray(parsed.completedSubTopics)
      ? parsed.completedSubTopics
      : defaults.completedSubTopics,
    elementConfidence:
      parsed.elementConfidence && typeof parsed.elementConfidence === 'object'
        ? parsed.elementConfidence
        : {},
    quizScores:
      parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    flashcardRatings:
      parsed.flashcardRatings && typeof parsed.flashcardRatings === 'object'
        ? parsed.flashcardRatings
        : {},
    studyDrillAnswers:
      parsed.studyDrillAnswers && typeof parsed.studyDrillAnswers === 'object'
        ? parsed.studyDrillAnswers
        : {},
    studyDrillCompleted: Array.isArray(parsed.studyDrillCompleted)
      ? parsed.studyDrillCompleted
      : [],
    studyDrillRubrics:
      parsed.studyDrillRubrics && typeof parsed.studyDrillRubrics === 'object'
        ? parsed.studyDrillRubrics
        : {},
    scenarioSpotterResults:
      parsed.scenarioSpotterResults && typeof parsed.scenarioSpotterResults === 'object'
        ? parsed.scenarioSpotterResults
        : {},
    examAttempts:
      parsed.examAttempts && typeof parsed.examAttempts === 'object' ? parsed.examAttempts : {},
    customExamScenarios: Array.isArray(parsed.customExamScenarios)
      ? parsed.customExamScenarios
      : [],
    riskAssessments:
      Array.isArray(parsed.riskAssessments) && parsed.riskAssessments.length > 0
        ? parsed.riskAssessments
        : defaults.riskAssessments,
    activeRiskDocId:
      typeof parsed.activeRiskDocId === 'string'
        ? parsed.activeRiskDocId
        : defaults.activeRiskDocId,
    watchedVideoChapters: Array.isArray(parsed.watchedVideoChapters)
      ? parsed.watchedVideoChapters.filter((id): id is string => typeof id === 'string')
      : [],
    videoBookmarkTimestamp:
      typeof parsed.videoBookmarkTimestamp === 'string'
        ? parsed.videoBookmarkTimestamp
        : '',
    videoStudyNotes:
      typeof parsed.videoStudyNotes === 'string' ? parsed.videoStudyNotes : '',
    studyStreakDays:
      typeof parsed.studyStreakDays === 'number' ? parsed.studyStreakDays : 1,
    lastActiveDate:
      typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : todayISO(),
    totalStudySessions:
      typeof parsed.totalStudySessions === 'number' ? parsed.totalStudySessions : 1,
  };
}

function computeUpdatedStreak(state: AppProgressState): AppProgressState {
  const today = todayISO();
  if (state.lastActiveDate === today) {
    return state;
  }
  const prev = new Date(state.lastActiveDate);
  const curr = new Date(today);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
  return {
    ...state,
    lastActiveDate: today,
    studyStreakDays: diffDays === 1 ? state.studyStreakDays + 1 : 1,
    totalStudySessions: state.totalStudySessions + 1,
  };
}

export function loadProgress(): AppProgressState {
  if (typeof window === 'undefined') return getDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const explicitLang = getStoredInstructorLanguage();
    if (!raw) {
      const initial: AppProgressState = {
        ...getDefaultState(),
        instructorLanguage: explicitLang ?? 'en',
      };
      setStoredInstructorLanguage(initial.instructorLanguage ?? 'en');
      saveProgress(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    const normalized = normalizeState(parsed);
    if (explicitLang) {
      normalized.instructorLanguage = explicitLang;
    } else {
      setStoredInstructorLanguage(normalized.instructorLanguage ?? 'en');
    }
    const updated = computeUpdatedStreak(normalized);
    saveProgress(updated);
    return updated;
  } catch {
    return getDefaultState();
  }
}

export function saveProgress(state: AppProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

// ================= Automatic Progress Mutation Helpers =================

export function updateLearnerMode(state: AppProgressState, mode: LearnerMode): AppProgressState {
  const next = { ...state, learnerMode: mode };
  saveProgress(next);
  return next;
}

export function updateInstructorLanguage(
  state: AppProgressState,
  language: InstructorLanguage
): AppProgressState {
  const next = { ...state, instructorLanguage: language };
  setStoredInstructorLanguage(language);
  saveProgress(next);
  return next;
}

export function toggleSubTopicComplete(
  state: AppProgressState,
  subTopicId: string
): AppProgressState {
  const exists = state.completedSubTopics.includes(subTopicId);
  const completedSubTopics = exists
    ? state.completedSubTopics.filter((id) => id !== subTopicId)
    : [...state.completedSubTopics, subTopicId];
  const next = { ...state, completedSubTopics };
  saveProgress(next);
  return next;
}

export function setElementConfidence(
  state: AppProgressState,
  elementId: string,
  level: ConfidenceLevel
): AppProgressState {
  const next = {
    ...state,
    elementConfidence: { ...state.elementConfidence, [elementId]: level },
  };
  saveProgress(next);
  return next;
}

export function recordQuizScore(
  state: AppProgressState,
  elementId: string,
  score: number,
  total: number
): AppProgressState {
  const next = {
    ...state,
    quizScores: {
      ...state.quizScores,
      [elementId]: { score, total, answeredAt: new Date().toISOString() },
    },
  };
  saveProgress(next);
  return next;
}

export function updateExamAttempt(
  state: AppProgressState,
  scenarioId: string,
  attempt: ExamAttemptState
): AppProgressState {
  const next = {
    ...state,
    examAttempts: {
      ...state.examAttempts,
      [scenarioId]: attempt,
    },
  };
  saveProgress(next);
  return next;
}

export function saveRiskAssessment(
  state: AppProgressState,
  docItem: RiskAssessmentDoc
): AppProgressState {
  const stamped = { ...docItem, updatedAt: new Date().toISOString() };
  const exists = state.riskAssessments.some((item) => item.id === stamped.id);
  const riskAssessments = exists
    ? state.riskAssessments.map((item) => (item.id === stamped.id ? stamped : item))
    : [stamped, ...state.riskAssessments];
  const next = { ...state, riskAssessments, activeRiskDocId: stamped.id };
  saveProgress(next);
  return next;
}

export function deleteRiskAssessment(
  state: AppProgressState,
  docId: string
): AppProgressState {
  const remaining = state.riskAssessments.filter((item) => item.id !== docId);
  const next: AppProgressState = {
    ...state,
    riskAssessments: remaining.length > 0 ? remaining : [starterRiskAssessment],
    activeRiskDocId:
      remaining.length > 0
        ? state.activeRiskDocId === docId
          ? remaining[0].id
          : state.activeRiskDocId
        : starterRiskAssessment.id,
  };
  saveProgress(next);
  return next;
}

export function setFlashcardRating(
  state: AppProgressState,
  cardId: string,
  rating: FlashcardRating
): AppProgressState {
  const next = {
    ...state,
    flashcardRatings: { ...state.flashcardRatings, [cardId]: rating },
  };
  saveProgress(next);
  return next;
}

export function saveStudyDrillAnswer(
  state: AppProgressState,
  questionId: string,
  answer: string
): AppProgressState {
  const next = {
    ...state,
    studyDrillAnswers: { ...state.studyDrillAnswers, [questionId]: answer },
  };
  saveProgress(next);
  return next;
}

export function toggleStudyDrillCompleted(
  state: AppProgressState,
  questionId: string,
  completed: boolean
): AppProgressState {
  const exists = state.studyDrillCompleted.includes(questionId);
  let studyDrillCompleted = state.studyDrillCompleted;
  if (completed && !exists) {
    studyDrillCompleted = [...state.studyDrillCompleted, questionId];
  } else if (!completed && exists) {
    studyDrillCompleted = state.studyDrillCompleted.filter((id) => id !== questionId);
  }
  const next = { ...state, studyDrillCompleted };
  saveProgress(next);
  return next;
}

export function toggleStudyDrillRubricPoint(
  state: AppProgressState,
  questionId: string,
  pointIndex: number
): AppProgressState {
  const current = state.studyDrillRubrics[questionId] ?? [];
  const exists = current.includes(pointIndex);
  const nextList = exists
    ? current.filter((i) => i !== pointIndex)
    : [...current, pointIndex];
  const next = {
    ...state,
    studyDrillRubrics: { ...state.studyDrillRubrics, [questionId]: nextList },
  };
  saveProgress(next);
  return next;
}

export function recordScenarioSpotter(
  state: AppProgressState,
  scenarioId: string,
  selectedIndex: number,
  correct: boolean
): AppProgressState {
  const next = {
    ...state,
    scenarioSpotterResults: {
      ...state.scenarioSpotterResults,
      [scenarioId]: { selectedIndex, correct },
    },
  };
  saveProgress(next);
  return next;
}

export function addCustomExamScenario(
  state: AppProgressState,
  scenario: ExamScenario
): AppProgressState {
  const existing = state.customExamScenarios ?? [];
  const next = {
    ...state,
    customExamScenarios: [scenario, ...existing],
  };
  saveProgress(next);
  return next;
}

export function deleteCustomExamScenario(
  state: AppProgressState,
  scenarioId: string
): AppProgressState {
  const existing = state.customExamScenarios ?? [];
  const next = {
    ...state,
    customExamScenarios: existing.filter((s) => s.id !== scenarioId),
  };
  saveProgress(next);
  return next;
}

export function toggleWatchedVideoChapter(
  state: AppProgressState,
  chapterId: string
): AppProgressState {
  const existing = state.watchedVideoChapters ?? [];
  const exists = existing.includes(chapterId);
  const watchedVideoChapters = exists
    ? existing.filter((id) => id !== chapterId)
    : [...existing, chapterId];
  const next = { ...state, watchedVideoChapters };
  saveProgress(next);
  return next;
}

export function updateVideoBookmark(
  state: AppProgressState,
  timestamp: string
): AppProgressState {
  const next = { ...state, videoBookmarkTimestamp: timestamp };
  saveProgress(next);
  return next;
}

export function updateVideoStudyNotes(
  state: AppProgressState,
  notes: string
): AppProgressState {
  const next = { ...state, videoStudyNotes: notes };
  saveProgress(next);
  return next;
}

export function exportProgressJson(state: AppProgressState): string {
  return JSON.stringify(state, null, 2);
}

export function importProgressJson(rawJson: string): AppProgressState {
  const parsed: unknown = JSON.parse(rawJson);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Invalid backup file format. Expected a NEBOSH IGC JSON backup object.');
  }
  const normalized = normalizeState(parsed as Partial<AppProgressState>);
  setStoredInstructorLanguage(normalized.instructorLanguage ?? 'en');
  saveProgress(normalized);
  return normalized;
}

export function resetAllProgress(): AppProgressState {
  const fresh: AppProgressState = {
    learnerMode: 'beginner',
    instructorLanguage: 'en',
    completedSubTopics: [],
    elementConfidence: {},
    quizScores: {},
    flashcardRatings: {},
    studyDrillAnswers: {},
    studyDrillCompleted: [],
    studyDrillRubrics: {},
    scenarioSpotterResults: {},
    examAttempts: {},
    customExamScenarios: [],
    riskAssessments: [starterRiskAssessment],
    activeRiskDocId: starterRiskAssessment.id,
    watchedVideoChapters: [],
    videoBookmarkTimestamp: '',
    videoStudyNotes: '',
    studyStreakDays: 1,
    lastActiveDate: todayISO(),
    totalStudySessions: 1,
  };
  setStoredInstructorLanguage('en');
  saveProgress(fresh);
  return fresh;
}
