export type LearnerMode = 'beginner' | 'pro';

export type InstructorLanguage = 'en' | 'roman-urdu';

export type NavTab = 'dashboard' | 'syllabus' | 'video' | 'exam' | 'risk' | 'vault';

export type ConfidenceLevel = 'none' | 'low' | 'medium' | 'high';

export type UnitCode = 'GIC1' | 'GIC2';

export interface SubTopic {
  id: string;
  code: string;
  title: string;
  beginnerExplanation: string;
  beginnerAnalogy: string;
  beginnerHint: string;
  proDefinition: string;
  proKeyPoints: string[];
  legalRefs: string[];
  keyLimits?: { label: string; value: string; note?: string }[];
  examCommandTip: string;
}

export interface QuickCheckQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  beginnerFeedback: string;
  proFeedback: string;
}

export interface SyllabusElement {
  id: string;
  number: number;
  unit: UnitCode;
  unitLabel: string;
  title: string;
  summaryBeginner: string;
  summaryPro: string;
  estimatedMinutes: number;
  examWeightLabel: string;
  diagramType?: 'pdca' | 'ericpd' | 'ptw' | 'exposure' | 'fireTriangle' | 'manualHandling';
  subTopics: SubTopic[];
  quickCheck: QuickCheckQuestion[];
}

export type EvidenceTagCategory = 'Name' | 'Date' | 'Equipment' | 'Lapse';

export interface EvidenceTag {
  id: string;
  text: string;
  category: EvidenceTagCategory;
  note?: string;
}

export interface AiGradeResult {
  marksAwarded: number;
  maxMarks: number;
  copyPasteFlag: boolean;
  copyPasteReason: string;
  whatYouGotRight: string[];
  missedPoints: string[];
  distinctionModelAnswer: string;
  romanUrduFeedback?: string;
  gradedAt: string;
}

export interface ClosingInterviewQuestion {
  id: string;
  question: string;
  focusArea: string;
  verifierExpectation: string;
  sampleAnswer?: string;
}

export interface ExamTask {
  id: string;
  taskNumber: string;
  title: string;
  commandWord: 'Outline' | 'Explain' | 'Identify' | 'Describe' | 'Justify' | 'Comment' | 'Assess';
  marks: number;
  prompt: string;
  beginnerScaffold: string[];
  rubricItems: string[];
  requiredConceptKeywords?: string[][];
  scenarioAnchorKeywords?: string[];
  modelAnswerBeginner: string;
  modelAnswerPro: string;
  mentorFeedbackRomanUrdu?: string;
  linkedElements: number[];
}

export interface ExamScenario {
  id: string;
  title: string;
  sector: string;
  difficulty: 'Foundation' | 'Standard' | 'Exam Challenge';
  durationMinutes: number;
  totalMarks: number;
  scenarioParagraphs: string[];
  scenarioText: string;
  tasks: ExamTask[];
  closingInterviewQuestions: ClosingInterviewQuestion[];
  isGenerated?: boolean;
}

export type EricpdCategory =
  | 'Eliminate'
  | 'Reduce'
  | 'Isolate'
  | 'Control'
  | 'PPE'
  | 'Discipline';

export type HierarchyControlType =
  | 'Elimination'
  | 'Substitution'
  | 'Engineering'
  | 'Administrative'
  | 'PPE';

export interface Ig2PriorityAction {
  id: string;
  hazardId: string;
  actionTitle: string;
  responsibleRole: string;
  targetTimescale: string;
  moralArgument: string;
  legalArgument: string;
  financialArgument: string;
  likelihoodSeverityJustification: string;
}

export interface Ig2AuditSectionScore {
  part: string;
  score: number;
  maxScore: number;
  comment: string;
}

export interface Ig2AuditResult {
  totalScore: number;
  maxScore: number;
  predictedOutcome: 'Pass' | 'Refer';
  referralRisks: string[];
  sectionScores: Ig2AuditSectionScore[];
  strengths: string[];
  priorityFixes: string[];
  summaryFeedback: string;
  romanUrduFeedback?: string;
  auditedAt: string;
}

export interface RiskHazardRow {
  id: string;
  elementNumber: number;
  category: string;
  hazard: string;
  whoHarmed: string;
  existingControls: string;
  initialLikelihood: number; // 1-5
  initialSeverity: number; // 1-5
  additionalControls: string;
  ericpdTypes: EricpdCategory[];
  hierarchyControls?: HierarchyControlType[];
  residualLikelihood: number; // 1-5
  residualSeverity: number; // 1-5
  actionOwner: string;
  targetDate: string;
  timescaleLabel?: string;
  priority: 'Immediate' | 'Short-term' | 'Medium-term' | 'Ongoing';
}

export interface RiskAssessmentDoc {
  id: string;
  title: string;
  organisation: string;
  siteDescription: string;
  assessorName: string;
  assessmentDate: string;
  reviewDate: string;
  updatedAt: string;
  // Part 1: Background & Methodology
  industry?: string;
  workforceSize?: string;
  shiftPatterns?: string;
  siteActivities?: string;
  methodology?: string;
  standardsReferenced?: string;
  // Part 2: Risk Assessment Table
  hazards: RiskHazardRow[];
  // Part 3: Top 3 Priority Actions & Justifications
  priorityActions?: Ig2PriorityAction[];
  // Part 4: Review, Communicate & Check
  reviewTriggers?: string[];
  reviewNotes?: string;
  communicationChannels?: string[];
  communicationNotes?: string;
  verificationMethods?: string[];
  verificationNotes?: string;
  followUpOwnerRole?: string;
  // Cached AI Pre-Submission Audit
  lastAiAudit?: Ig2AuditResult;
}

export interface AcronymItem {
  acronym: string;
  expansion: string;
  unit: UnitCode | 'Both';
  element: string;
  beginnerMeaning: string;
  proUsage: string;
}

export interface LegalLimitItem {
  id: string;
  category: string;
  parameter: string;
  limitValue: string;
  unit: string;
  standardRef: string;
  actionRequired: string;
  elementNumber: number;
}

export interface FireClassItem {
  classCode: string;
  fuelType: string;
  recommended: string[];
  prohibited: string[];
  colourBand: string;
  colourHex: string;
  examNote: string;
}

export interface ExamAttemptState {
  answers: Record<string, string>;
  checkedRubrics: Record<string, number[]>;
  aiGrades?: Record<string, AiGradeResult>;
  evidenceTags?: EvidenceTag[];
  scratchpadNotes?: string;
  interviewAnswers?: Record<string, string>;
  customInterviewQuestions?: ClosingInterviewQuestion[];
  lastSavedAt: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  memoryTrigger: string;
  category: 'Definition' | 'Threshold' | 'Acronym' | 'Sign / Visual' | 'Law & Duty';
}

export interface StudyQuestionItem {
  id: string;
  commandWord: 'Identify' | 'Outline' | 'Explain' | 'List' | 'Describe' | 'State';
  marks: number;
  question: string;
  modelAnswer: string;
  rubricPoints: string[];
}

export interface ScenarioSpotterItem {
  id: string;
  siteType: string;
  scenarioLines: string[];
  question: string;
  options: string[];
  correctIndex: number;
  whyCorrect: string;
  whyWrong: string[];
}

export interface SubTopicMasteryPack {
  subTopicId: string;
  flashcards: FlashcardItem[];
  studyQuestions: StudyQuestionItem[];
  scenarios: ScenarioSpotterItem[];
}

export interface SafetySignItem {
  id: string;
  category: 'Prohibition' | 'Mandatory' | 'Warning' | 'Safe Condition' | 'Fire Equipment';
  shape: string;
  colourScheme: string;
  bgHex: string;
  borderHex: string;
  textHex: string;
  meaning: string;
  examples: string[];
  examTip: string;
}

export type FlashcardRating = 'practice' | 'mastered';

export interface AppProgressState {
  learnerMode: LearnerMode;
  instructorLanguage?: InstructorLanguage;
  completedSubTopics: string[];
  elementConfidence: Record<string, ConfidenceLevel>;
  quizScores: Record<string, { score: number; total: number; answeredAt: string }>;
  flashcardRatings: Record<string, FlashcardRating>;
  studyDrillAnswers: Record<string, string>;
  studyDrillCompleted: string[];
  studyDrillRubrics: Record<string, number[]>;
  scenarioSpotterResults: Record<string, { selectedIndex: number; correct: boolean }>;
  examAttempts: Record<string, ExamAttemptState>;
  customExamScenarios?: ExamScenario[];
  riskAssessments: RiskAssessmentDoc[];
  activeRiskDocId: string | null;
  watchedVideoChapters?: string[];
  videoBookmarkTimestamp?: string;
  videoStudyNotes?: string;
  studyStreakDays: number;
  lastActiveDate: string;
  totalStudySessions: number;
}
