import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Highlighter,
  Lightbulb,
  Loader2,
  MessageSquareText,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { COMMAND_WORD_TRAINER, COMMAND_WORDS, EXAM_SCENARIOS } from '../data/examData';
import {
  buildExamRomanUrduFeedback,
  gradeExamAnswerLocal,
} from '../services/localGraderService';
import { ROMAN_URDU_COMMAND_WORDS } from '../data/romanUrduMentorData';
import type {
  AiGradeResult,
  AppProgressState,
  EvidenceTag,
  EvidenceTagCategory,
  ExamAttemptState,
  ExamScenario,
  ExamTask,
  InstructorLanguage,
  LearnerMode,
} from '../types';
import { MentorNoteBox } from './MentorNoteBox';

interface ExamSimulatorProps {
  progress: AppProgressState;
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
  initialScenarioId?: string | null;
  onClearInitialScenario?: () => void;
  onSaveAttempt: (scenarioId: string, attempt: ExamAttemptState) => void;
  onAddCustomScenario: (scenario: ExamScenario) => void;
  onDeleteCustomScenario: (scenarioId: string) => void;
}

const TAG_CATEGORIES: EvidenceTagCategory[] = ['Name', 'Date', 'Equipment', 'Lapse'];

const TAG_STYLE_MAP: Record<
  EvidenceTagCategory,
  { bg: string; border: string; text: string; highlight: string }
> = {
  Name: {
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-800',
    highlight: 'bg-sky-100 text-sky-950 border-b border-sky-400',
  },
  Date: {
    bg: 'bg-indigo-50',
    border: 'border-indigo-200',
    text: 'text-indigo-800',
    highlight: 'bg-indigo-100 text-indigo-950 border-b border-indigo-400',
  },
  Equipment: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-900',
    highlight: 'bg-amber-100 text-amber-950 border-b border-amber-400',
  },
  Lapse: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-800',
    highlight: 'bg-rose-100 text-rose-950 border-b border-rose-400',
  },
};

const BUILT_IN_BADGE_LABEL = 'Offline Rubric Ready';

function getGradeBand(score: number): {
  label: string;
  range: string;
  colorClass: string;
  barClass: string;
  bgClass: string;
} {
  if (score >= 75) {
    return {
      label: 'Distinction',
      range: '75–100',
      colorClass: 'text-[#0284C7]',
      barClass: 'bg-[#0284C7]',
      bgClass: 'bg-sky-50 border-sky-200',
    };
  }
  if (score >= 65) {
    return {
      label: 'Credit',
      range: '65–74',
      colorClass: 'text-[#1E3A8A]',
      barClass: 'bg-[#1E3A8A]',
      bgClass: 'bg-blue-50 border-blue-200',
    };
  }
  if (score >= 45) {
    return {
      label: 'Pass',
      range: '45–64',
      colorClass: 'text-emerald-700',
      barClass: 'bg-emerald-600',
      bgClass: 'bg-emerald-50 border-emerald-200',
    };
  }
  return {
    label: 'Refer',
    range: '0–44',
    colorClass: 'text-rose-700',
    barClass: 'bg-rose-500',
    bgClass: 'bg-rose-50 border-rose-200',
  };
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function createEmptyAttempt(): ExamAttemptState {
  return {
    answers: {},
    checkedRubrics: {},
    aiGrades: {},
    evidenceTags: [],
    scratchpadNotes: '',
    interviewAnswers: {},
    lastSavedAt: new Date().toISOString(),
  };
}

/** Highlights saved evidence tags directly inside a paragraph without dangerouslySetInnerHTML */
function renderHighlightedParagraph(
  paragraph: string,
  tags: EvidenceTag[],
  onClickTag: (tagId: string) => void
): React.ReactNode {
  if (!tags.length) return paragraph;

  const validTags = tags
    .filter((t) => t.text.trim().length >= 2)
    .sort((a, b) => b.text.length - a.text.length);

  if (!validTags.length) return paragraph;

  const ranges: { start: number; end: number; tag: EvidenceTag }[] = [];
  const lowerPara = paragraph.toLowerCase();

  for (const tag of validTags) {
    const needle = tag.text.trim().toLowerCase();
    let searchFrom = 0;
    while (searchFrom < lowerPara.length) {
      const idx = lowerPara.indexOf(needle, searchFrom);
      if (idx === -1) break;
      const end = idx + needle.length;
      const overlaps = ranges.some((r) => idx < r.end && end > r.start);
      if (!overlaps) {
        ranges.push({ start: idx, end, tag });
      }
      searchFrom = end;
    }
  }

  if (!ranges.length) return paragraph;
  ranges.sort((a, b) => a.start - b.start);

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  ranges.forEach((r, i) => {
    if (r.start > cursor) {
      nodes.push(<span key={`txt-${i}`}>{paragraph.slice(cursor, r.start)}</span>);
    }
    const style = TAG_STYLE_MAP[r.tag.category];
    nodes.push(
      <mark
        key={`mk-${r.tag.id}-${i}`}
        title={`${r.tag.category}: click to remove tag`}
        onClick={() => onClickTag(r.tag.id)}
        className={`rounded-xs px-0.5 cursor-pointer transition-opacity hover:opacity-80 ${style.highlight}`}
      >
        {paragraph.slice(r.start, r.end)}
      </mark>
    );
    cursor = r.end;
  });
  if (cursor < paragraph.length) {
    nodes.push(<span key="txt-end">{paragraph.slice(cursor)}</span>);
  }
  return nodes;
}

export function ExamSimulator({
  progress,
  learnerMode,
  instructorLanguage,
  initialScenarioId,
  onClearInitialScenario,
  onSaveAttempt,
  onDeleteCustomScenario,
}: ExamSimulatorProps) {
  const allScenarios = useMemo(
    () => [...EXAM_SCENARIOS, ...(progress.customExamScenarios ?? [])],
    [progress.customExamScenarios]
  );

  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    initialScenarioId || EXAM_SCENARIOS[0].id
  );
  useEffect(() => {
    if (initialScenarioId && allScenarios.some((s) => s.id === initialScenarioId)) {
      setSelectedScenarioId(initialScenarioId);
      setSelectedTaskIndex(0);
      setRightMode('tasks');
      onClearInitialScenario?.();
    }
  }, [initialScenarioId, allScenarios, onClearInitialScenario]);
  const scenario = useMemo(
    () => allScenarios.find((s) => s.id === selectedScenarioId) ?? allScenarios[0],
    [allScenarios, selectedScenarioId]
  );

  const [selectedTaskIndex, setSelectedTaskIndex] = useState(0);
  const [rightMode, setRightMode] = useState<'tasks' | 'interview'>('tasks');
  const [leftSubTab, setLeftSubTab] = useState<'evidence' | 'notes'>('evidence');
  const [tagFilter, setTagFilter] = useState<EvidenceTagCategory | 'All'>('All');

  // Command Word Trainer state
  const [showTrainer, setShowTrainer] = useState(false);
  const [activeTrainerWord, setActiveTrainerWord] = useState<
    'Identify' | 'Outline' | 'Describe' | 'Explain'
  >('Outline');

  // Grader & Rubric toggles
  const [graderError, setGraderError] = useState<string | null>(null);
  const [showModelAnswer, setShowModelAnswer] = useState<Record<string, boolean>>({});
  const [showRubric, setShowRubric] = useState<Record<string, boolean>>({});

  // Closing Interview state
  const [revealedVerifierIds, setRevealedVerifierIds] = useState<Record<string, boolean>>({});

  // Text-selection Highlighter capture state
  const [pendingSnippet, setPendingSnippet] = useState('');
  const [manualSnippet, setManualSnippet] = useState('');
  const [manualCategory, setManualCategory] = useState<EvidenceTagCategory>('Lapse');
  const scenarioBoxRef = useRef<HTMLDivElement>(null);

  // 24-hour Open Book Exam Timer
  const [secondsLeft, setSecondsLeft] = useState(scenario.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(scenario.durationMinutes * 60);
    setTimerRunning(false);
    setSelectedTaskIndex(0);
    setPendingSnippet('');
    setGraderError(null);
  }, [scenario.id, scenario.durationMinutes]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const attempt: ExamAttemptState = progress.examAttempts[scenario.id] ?? createEmptyAttempt();
  const safeTaskIndex = Math.min(selectedTaskIndex, Math.max(0, scenario.tasks.length - 1));
  const activeTask: ExamTask = scenario.tasks[safeTaskIndex];
  const activeAnswer = attempt.answers[activeTask.id] ?? '';
  const activeRubricChecked = attempt.checkedRubrics[activeTask.id] ?? [];
  const activeAiGrade: AiGradeResult | undefined = attempt.aiGrades?.[activeTask.id];
  const evidenceTags = attempt.evidenceTags ?? [];
  const scratchpadNotes = attempt.scratchpadNotes ?? '';
  const interviewQuestions = scenario.closingInterviewQuestions;

  // Compute live score per task & total / 100
  const getTaskScore = (task: ExamTask): { score: number; source: 'ai' | 'rubric' | 'none' } => {
    const ai = attempt.aiGrades?.[task.id];
    if (ai) {
      return { score: Math.min(task.marks, Math.max(0, ai.marksAwarded)), source: 'ai' };
    }
    const checked = attempt.checkedRubrics[task.id] ?? [];
    if (checked.length > 0) {
      return { score: Math.min(task.marks, checked.length), source: 'rubric' };
    }
    return { score: 0, source: 'none' };
  };

  const scoreSummary = useMemo(() => {
    let totalScore = 0;
    let maxPossible = 0;
    let aiGradedCount = 0;
    let answeredCount = 0;
    for (const task of scenario.tasks) {
      maxPossible += task.marks;
      const res = getTaskScore(task);
      totalScore += res.score;
      if (res.source === 'ai') aiGradedCount += 1;
      if ((attempt.answers[task.id] ?? '').trim().length > 0) answeredCount += 1;
    }
    return { totalScore, maxPossible, aiGradedCount, answeredCount };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenario.tasks, attempt]);

  const gradeBand = getGradeBand(scoreSummary.totalScore);
  const commandTip =
    COMMAND_WORDS.find((c) => c.word === activeTask.commandWord)?.tip ??
    'Anchor every distinct point directly to names, dates, and events in the scenario.';

  const updateAttempt = (patch: Partial<ExamAttemptState>) => {
    const next: ExamAttemptState = {
      ...attempt,
      ...patch,
      lastSavedAt: new Date().toISOString(),
    };
    onSaveAttempt(scenario.id, next);
  };

  const handleAnswerChange = (taskId: string, value: string) => {
    updateAttempt({
      answers: {
        ...attempt.answers,
        [taskId]: value,
      },
    });
  };

  const handleToggleRubric = (taskId: string, index: number) => {
    const current = attempt.checkedRubrics[taskId] ?? [];
    const next = current.includes(index)
      ? current.filter((i) => i !== index)
      : [...current, index];
    updateAttempt({
      checkedRubrics: {
        ...attempt.checkedRubrics,
        [taskId]: next,
      },
    });
  };

  const handleTextSelect = () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    const text = sel.toString().replace(/\s+/g, ' ').trim();
    if (text.length >= 2 && text.length <= 180) {
      if (scenarioBoxRef.current && scenarioBoxRef.current.contains(sel.anchorNode)) {
        setPendingSnippet(text);
      }
    }
  };

  const handleAddEvidenceTag = (text: string, category: EvidenceTagCategory) => {
    const cleaned = text.replace(/\s+/g, ' ').trim();
    if (!cleaned) return;
    const duplicate = evidenceTags.some(
      (t) => t.text.toLowerCase() === cleaned.toLowerCase() && t.category === category
    );
    if (duplicate) {
      setPendingSnippet('');
      setManualSnippet('');
      return;
    }
    const newTag: EvidenceTag = {
      id: `tag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text: cleaned,
      category,
    };
    updateAttempt({
      evidenceTags: [newTag, ...evidenceTags],
    });
    setPendingSnippet('');
    setManualSnippet('');
    setLeftSubTab('evidence');
    window.getSelection()?.removeAllRanges();
  };

  const handleRemoveEvidenceTag = (tagId: string) => {
    updateAttempt({
      evidenceTags: evidenceTags.filter((t) => t.id !== tagId),
    });
  };

  const handleInsertEvidenceIntoAnswer = (tag: EvidenceTag) => {
    const addition = activeAnswer.trim() ? ` "${tag.text}"` : `"${tag.text}"`;
    handleAnswerChange(activeTask.id, `${activeAnswer}${addition}`);
  };

  const handleGradeLocally = () => {
    if (!activeAnswer.trim()) {
      setGraderError('Please write your response first before running the Smart Rubric Grader.');
      return;
    }
    setGraderError(null);
    const result = gradeExamAnswerLocal({
      scenario,
      task: activeTask,
      studentAnswer: activeAnswer,
      learnerMode,
      instructorLanguage,
    });
    updateAttempt({
      aiGrades: {
        ...(attempt.aiGrades ?? {}),
        [activeTask.id]: result,
      },
    });
  };

  const handleDeleteCurrentCustomScenario = () => {
    if (!scenario.isGenerated) return;
    const fallback = EXAM_SCENARIOS[0].id;
    onDeleteCustomScenario(scenario.id);
    setSelectedScenarioId(fallback);
  };

  const filteredTags =
    tagFilter === 'All' ? evidenceTags : evidenceTags.filter((t) => t.category === tagFilter);

  const activeTrainerItem =
    COMMAND_WORD_TRAINER.find((c) => c.word === activeTrainerWord) ?? COMMAND_WORD_TRAINER[0];

  const scenarioParagraphs =
    scenario.scenarioParagraphs && scenario.scenarioParagraphs.length > 0
      ? scenario.scenarioParagraphs
      : scenario.scenarioText.split(/\n\n+/).filter(Boolean);

  return (
    <div className="space-y-5">
      {/* Top Scenario Control & Live 100-Mark Scoreboard */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-xs p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
              <span className="uppercase tracking-wider text-[#0284C7] font-semibold">
                Unit GIC1 / IG1 Open Book Exam
              </span>
              <span aria-hidden="true">·</span>
              <span>24-Hour Scenario Format</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">100 Marks Total</span>
              {scenario.isGenerated && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#1E3A8A] font-semibold">AI Generated</span>
                </>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight truncate">
              {scenario.title}
            </h2>
          </div>

          {/* 24-Hour Timer & Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center gap-2 border border-slate-200 bg-slate-50 rounded-lg px-3 py-1.5">
              <Clock className="w-4 h-4 text-[#0284C7] shrink-0" />
              <span className="font-mono tabular-nums text-sm font-semibold text-[#0F172A]">
                {formatTimer(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((v) => !v)}
                className="ml-1 inline-flex items-center justify-center w-6 h-6 rounded-md bg-white border border-slate-200 text-slate-700 hover:text-[#0284C7] hover:border-sky-300 transition-colors"
                title={timerRunning ? 'Pause timer' : 'Start 24-hour exam timer'}
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(scenario.durationMinutes * 60);
                }}
                className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300 transition-colors"
                title="Reset timer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowTrainer((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                showTrainer
                  ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Command Word Trainer
              {showTrainer ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold whitespace-nowrap shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {BUILT_IN_BADGE_LABEL}
            </span>
          </div>
        </div>

        {/* Scenario Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
          {allScenarios.map((sc) => {
            const isSelected = sc.id === scenario.id;
            const scAttempt = progress.examAttempts[sc.id];
            let scScore = 0;
            if (scAttempt) {
              for (const t of sc.tasks) {
                const ai = scAttempt.aiGrades?.[t.id];
                if (ai) scScore += Math.min(t.marks, Math.max(0, ai.marksAwarded));
                else scScore += Math.min(t.marks, (scAttempt.checkedRubrics[t.id] ?? []).length);
              }
            }
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSelectedScenarioId(sc.id)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-left text-xs transition-colors ${
                  isSelected
                    ? 'bg-[#0F172A] border-[#0F172A] text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
                }`}
              >
                <span className="font-semibold truncate max-w-[200px] sm:max-w-[240px]">
                  {sc.isGenerated ? `AI: ${sc.sector}` : sc.sector}
                </span>
                <span
                  className={`font-mono tabular-nums text-[11px] ${
                    isSelected ? 'text-sky-300' : 'text-slate-500'
                  }`}
                >
                  {scScore}/100
                </span>
              </button>
            );
          })}

          {scenario.isGenerated && (
            <button
              type="button"
              onClick={handleDeleteCurrentCustomScenario}
              className="ml-auto inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete Generated
            </button>
          )}
        </div>

        {/* Grade Band Progress Bar & Stats */}
        <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#0F172A]">Projected Score</span>
                <span className={`font-mono tabular-nums font-bold text-sm ${gradeBand.colorClass}`}>
                  {scoreSummary.totalScore} / {scoreSummary.maxPossible}
                </span>
                <span className="text-slate-400">·</span>
                <span className={`font-semibold ${gradeBand.colorClass}`}>
                  {gradeBand.label} Band ({gradeBand.range})
                </span>
              </div>
              <span className="text-[11px] text-slate-500 hidden sm:inline">
                Pass 45+ · Credit 65+ · Distinction 75+
              </span>
            </div>
            <div className="relative h-2.5 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className={`h-full transition-all duration-300 ${gradeBand.barClass}`}
                style={{
                  width: `${Math.min(100, (scoreSummary.totalScore / Math.max(1, scoreSummary.maxPossible)) * 100)}%`,
                }}
              />
              {/* Band threshold ticks: 45, 65, 75 */}
              <div
                className="absolute top-0 bottom-0 w-px bg-slate-400/70"
                style={{ left: '45%' }}
                title="Pass threshold: 45 marks"
              />
              <div
                className="absolute top-0 bottom-0 w-px bg-slate-400/70"
                style={{ left: '65%' }}
                title="Credit threshold: 65 marks"
              />
              <div
                className="absolute top-0 bottom-0 w-px bg-[#0284C7]"
                style={{ left: '75%' }}
                title="Distinction threshold: 75 marks"
              />
            </div>
          </div>

          <div className="md:col-span-5 flex items-center justify-between md:justify-end gap-5 text-xs">
            <div>
              <p className="text-slate-500">Answered</p>
              <p className="font-mono tabular-nums font-bold text-[#0F172A] text-sm">
                {scoreSummary.answeredCount} / {scenario.tasks.length}
              </p>
            </div>
            <div className="h-7 w-px bg-slate-200" />
            <div>
              <p className="text-slate-500">Smart Graded</p>
              <p className="font-mono tabular-nums font-bold text-[#0284C7] text-sm">
                {scoreSummary.aiGradedCount} / {scenario.tasks.length}
              </p>
            </div>
            <div className="h-7 w-px bg-slate-200" />
            <div>
              <p className="text-slate-500">Evidence Tags</p>
              <p className="font-mono tabular-nums font-bold text-[#1E3A8A] text-sm">
                {evidenceTags.length}
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Command Word Trainer Widget */}
      {showTrainer && (
        <section className="bg-white border border-slate-200 rounded-xl shadow-xs p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0284C7]" />
                NEBOSH Command Word Trainer — Good vs. Bad Answer Guide
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Matching the exact depth of the command word prevents wasted writing and lost marks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {COMMAND_WORD_TRAINER.map((item) => {
                const active = item.word === activeTrainerWord;
                return (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => setActiveTrainerWord(item.word)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#0284C7] border-[#0284C7] text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
                    }`}
                  >
                    {item.word}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-lg font-bold text-[#1E3A8A]">{activeTrainerItem.word}</span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                Target Depth: {activeTrainerItem.depthLevel}
              </span>
            </div>
            <p className="text-sm text-slate-700">{activeTrainerItem.shortDefinition}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Good Exam Answer (Scores Marks)
                </div>
                <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                  {activeTrainerItem.goodExample}
                </p>
              </div>

              <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800 uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  Weak / Generic Answer (Loses Marks)
                </div>
                <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                  {activeTrainerItem.badExample}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs text-sky-950 flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
              <span>
                <strong>Why the Good Answer wins:</strong> {activeTrainerItem.whyGoodWins}
              </span>
            </div>

            <MentorNoteBox
              language={instructorLanguage}
              title={`Ustad Note — ${activeTrainerItem.word} Command Word (Roman Urdu)`}
              note={ROMAN_URDU_COMMAND_WORDS[activeTrainerItem.word] ?? ''}
              compact
            />
          </div>
        </section>
      )}

      {/* Main Split Workspace: Left Scenario + Highlighter | Right Tasks + AI Examiner / Interview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Scenario Case Study, Highlighter & Scratchpad */}
        <div className="xl:col-span-5 space-y-4 xl:sticky xl:top-20">
          <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-[#1E3A8A] shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A] truncate">
                  Case Study Scenario
                </span>
              </div>
              <span className="text-[11px] text-slate-500 flex items-center gap-1 shrink-0">
                <Highlighter className="w-3.5 h-3.5 text-[#0284C7]" />
                Select text to tag evidence
              </span>
            </div>

            {/* Capture bar when user highlights text */}
            {pendingSnippet && (
              <div className="px-4 py-2.5 bg-sky-50 border-b border-sky-200 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs text-[#0F172A] line-clamp-2">
                    <span className="font-semibold text-[#0284C7]">Tag snippet:</span> “
                    {pendingSnippet}”
                  </p>
                  <button
                    type="button"
                    onClick={() => setPendingSnippet('')}
                    className="text-slate-500 hover:text-slate-800"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {TAG_CATEGORIES.map((cat) => {
                    const st = TAG_STYLE_MAP[cat];
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleAddEvidenceTag(pendingSnippet, cat)}
                        className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-opacity hover:opacity-85 ${st.bg} ${st.border} ${st.text}`}
                      >
                        + {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Scenario Paragraphs with live inline highlighting */}
            <div
              ref={scenarioBoxRef}
              onMouseUp={handleTextSelect}
              className="p-4 space-y-3.5 max-h-[380px] overflow-y-auto text-[13.5px] leading-relaxed text-slate-800 selection:bg-sky-200"
            >
              {scenarioParagraphs.map((para, idx) => (
                <p key={idx}>
                  {renderHighlightedParagraph(para, evidenceTags, handleRemoveEvidenceTag)}
                </p>
              ))}
            </div>

            {/* Legend */}
            <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
              {TAG_CATEGORIES.map((cat) => (
                <span key={cat} className="inline-flex items-center gap-1.5">
                  <span
                    className={`inline-block w-2.5 h-2.5 rounded-xs border ${TAG_STYLE_MAP[cat].bg} ${TAG_STYLE_MAP[cat].border}`}
                  />
                  {cat}
                </span>
              ))}
              {evidenceTags.length > 0 && (
                <span className="ml-auto text-slate-400">Click highlight to remove</span>
              )}
            </div>
          </div>

          {/* Evidence Locker & Scratchpad Notes */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <div className="flex border-b border-slate-200 bg-slate-50">
              <button
                type="button"
                onClick={() => setLeftSubTab('evidence')}
                className={`flex-1 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                  leftSubTab === 'evidence'
                    ? 'border-[#0284C7] text-[#0284C7] bg-white'
                    : 'border-transparent text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Tagged Evidence ({evidenceTags.length})
              </button>
              <button
                type="button"
                onClick={() => setLeftSubTab('notes')}
                className={`flex-1 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                  leftSubTab === 'notes'
                    ? 'border-[#0284C7] text-[#0284C7] bg-white'
                    : 'border-transparent text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                Notes Scratchpad
              </button>
            </div>

            {leftSubTab === 'evidence' ? (
              <div className="p-4 space-y-3">
                {/* Manual quick add evidence */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAddEvidenceTag(manualSnippet, manualCategory);
                  }}
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <select
                    value={manualCategory}
                    onChange={(e) => setManualCategory(e.target.value as EvidenceTagCategory)}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-xs font-medium text-slate-800 focus:border-[#0284C7] focus:outline-none"
                  >
                    {TAG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={manualSnippet}
                    onChange={(e) => setManualSnippet(e.target.value)}
                    placeholder="Or type exact fact from text..."
                    className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#1E3A8A] hover:bg-[#0F172A] text-white px-2.5 py-1.5 text-xs font-semibold shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </form>

                {/* Filter tabs */}
                <div className="flex flex-wrap gap-1.5">
                  {(['All', ...TAG_CATEGORIES] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setTagFilter(cat)}
                      className={`px-2 py-0.5 rounded-md text-[11px] font-medium border transition-colors ${
                        tagFilter === cat
                          ? 'bg-[#0F172A] border-[#0F172A] text-white'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {filteredTags.length === 0 ? (
                  <p className="text-xs text-slate-500 py-3 text-center">
                    Highlight names, dates, equipment, or lapses in the scenario above to build your
                    evidence bank.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
                    {filteredTags.map((tag) => {
                      const st = TAG_STYLE_MAP[tag.category];
                      return (
                        <div
                          key={tag.id}
                          className={`rounded-lg border px-2.5 py-2 flex items-start gap-2 ${st.bg} ${st.border}`}
                        >
                          <span className={`text-[10px] font-bold uppercase mt-0.5 shrink-0 ${st.text}`}>
                            {tag.category}
                          </span>
                          <p className="text-xs text-slate-900 flex-1 leading-snug">{tag.text}</p>
                          <button
                            type="button"
                            onClick={() => handleInsertEvidenceIntoAnswer(tag)}
                            className="text-[10px] font-semibold text-[#0284C7] hover:underline whitespace-nowrap shrink-0"
                            title="Cite in current answer"
                          >
                            Insert
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveEvidenceTag(tag.id)}
                            className="text-slate-400 hover:text-rose-600 shrink-0"
                            aria-label="Remove tag"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 space-y-2">
                <p className="text-[11px] text-slate-500">
                  Private planning notes for this scenario. Auto-saved locally in your browser.
                </p>
                <textarea
                  value={scratchpadNotes}
                  onChange={(e) => updateAttempt({ scratchpadNotes: e.target.value })}
                  rows={8}
                  placeholder="Outline your timeline of events, key people, broken procedures, legal references, and action priorities..."
                  className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100"
                />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: 11 Exam Tasks + AI Examiner OR Closing Interview Simulator */}
        <div className="xl:col-span-7 space-y-4">
          {/* Right Workspace Switcher */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRightMode('tasks')}
              className={`flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                rightMode === 'tasks'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Award className="w-4 h-4" />
              Written Exam Tasks ({scenario.tasks.length} · 100 Marks)
            </button>
            <button
              type="button"
              onClick={() => setRightMode('interview')}
              className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                rightMode === 'interview'
                  ? 'bg-[#1E3A8A] text-white'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <MessageSquareText className="w-4 h-4" />
              Closing Interview Practice (3 Oral Qs)
            </button>
          </div>

          {rightMode === 'tasks' ? (
            <>
              {/* 11-Task Compact Navigator */}
              <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-3">
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
                  {scenario.tasks.map((task, idx) => {
                    const isActive = idx === safeTaskIndex;
                    const taskScore = getTaskScore(task);
                    const hasDraft = (attempt.answers[task.id] ?? '').trim().length > 0;
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => {
                          setSelectedTaskIndex(idx);
                          setGraderError(null);
                        }}
                        className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
                          isActive
                            ? 'bg-[#0284C7] border-[#0284C7] text-white'
                            : taskScore.source === 'ai'
                            ? 'bg-sky-50 border-sky-200 text-[#0F172A] hover:border-sky-300'
                            : hasDraft
                            ? 'bg-slate-50 border-slate-300 text-[#0F172A] hover:bg-white'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span>T{idx + 1}</span>
                          <span
                            className={`font-mono tabular-nums ${
                              isActive
                                ? 'text-sky-100'
                                : taskScore.source === 'ai'
                                ? 'text-[#0284C7]'
                                : 'text-slate-500'
                            }`}
                          >
                            {taskScore.score}/{task.marks}
                          </span>
                        </div>
                        <p
                          className={`text-[10px] truncate mt-0.5 ${
                            isActive ? 'text-sky-50' : 'text-slate-500'
                          }`}
                        >
                          {task.commandWord}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Task Card */}
              <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-5 space-y-4">
                {/* Task Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                      <span className="font-bold text-[#1E3A8A]">{activeTask.taskNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#0284C7] font-semibold">
                        Command: {activeTask.commandWord}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Elements {activeTask.linkedElements.join(', ')}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0F172A]">{activeTask.title}</h3>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                      Task Value
                    </p>
                    <p className="font-mono tabular-nums text-xl font-bold text-[#0F172A]">
                      {activeTask.marks} Marks
                    </p>
                  </div>
                </div>

                {/* Task Question Prompt */}
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <p className="text-sm sm:text-[15px] font-medium text-[#0F172A] leading-relaxed">
                    {activeTask.prompt}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    <strong>{activeTask.commandWord}:</strong> {commandTip}
                  </p>
                  <MentorNoteBox
                    language={instructorLanguage}
                    title={`Ustad Command Word Tip — ${activeTask.commandWord} (Roman Urdu)`}
                    note={ROMAN_URDU_COMMAND_WORDS[activeTask.commandWord] ?? ''}
                    compact
                  />
                </div>

                {/* Beginner Mode Scaffold Hints */}
                {learnerMode === 'beginner' && activeTask.beginnerScaffold.length > 0 && (
                  <div className="rounded-lg border border-sky-200 bg-sky-50/80 p-3.5 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0284C7]">
                      <Lightbulb className="w-4 h-4 shrink-0" />
                      Step-by-Step Hint (Beginner Mode)
                    </div>
                    <ul className="space-y-1 text-xs text-slate-800 list-disc pl-5">
                      {activeTask.beginnerScaffold.map((hint, idx) => (
                        <li key={idx}>{hint}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Answer Editor */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor={`answer-${activeTask.id}`}
                      className="text-xs font-bold text-[#0F172A] uppercase tracking-wider"
                    >
                      Your Answer Script
                    </label>
                    <span className="font-mono tabular-nums text-[11px] text-slate-500">
                      {countWords(activeAnswer)} words · Target {activeTask.marks} distinct
                      scenario-anchored points
                    </span>
                  </div>

                  <textarea
                    id={`answer-${activeTask.id}`}
                    value={activeAnswer}
                    onChange={(e) => handleAnswerChange(activeTask.id, e.target.value)}
                    rows={8}
                    placeholder={`Write ${activeTask.marks} distinct bullet points here. Anchor EVERY point to specific names, dates, equipment, or events from the scenario...`}
                    className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-100"
                  />

                  {/* Quick Cite Tagged Evidence Chips */}
                  {evidenceTags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="text-[11px] text-slate-500 font-medium">
                        Insert evidence:
                      </span>
                      {evidenceTags.slice(0, 5).map((tag) => (
                        <button
                          key={tag.id}
                          type="button"
                          onClick={() => handleInsertEvidenceIntoAnswer(tag)}
                          className="text-[11px] px-2 py-0.5 rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:bg-sky-50 hover:border-sky-200 hover:text-[#0284C7] max-w-[180px] truncate transition-colors"
                          title={`Click to insert "${tag.text}"`}
                        >
                          + {tag.text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Bar */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleGradeLocally}
                    disabled={!activeAnswer.trim()}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-50 text-white px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Evaluate with Smart Rubric Grader
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setShowRubric((prev) => ({
                        ...prev,
                        [activeTask.id]: !prev[activeTask.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {showRubric[activeTask.id] ? 'Hide Rubric' : 'Self-Check Rubric'} (
                    {activeRubricChecked.length}/{activeTask.rubricItems.length})
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setShowModelAnswer((prev) => ({
                        ...prev,
                        [activeTask.id]: !prev[activeTask.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 px-3 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    {showModelAnswer[activeTask.id] ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> Hide Model Answer
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" /> Model Answer
                      </>
                    )}
                  </button>
                </div>

                {/* Notice Banner when answer empty */}
                {graderError && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold">Answer Required</p>
                      <p className="mt-0.5">{graderError}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGraderError(null)}
                      className="text-amber-700 hover:text-amber-950"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* SMART RUBRIC GRADER RESULT PANEL */}
                {activeAiGrade && (
                  <div className="rounded-xl border border-sky-200 bg-slate-50 p-4 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                          Smart NEBOSH Rubric Evaluation (100% Offline)
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Concept coverage + scenario-anchoring check
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A]">
                          {activeAiGrade.marksAwarded} / {activeAiGrade.maxMarks}
                        </p>
                        <p className="text-[11px] font-semibold text-[#1E3A8A]">
                          {Math.round(
                            (activeAiGrade.marksAwarded / Math.max(1, activeAiGrade.maxMarks)) * 100
                          )}
                          % Task Score
                        </p>
                      </div>
                    </div>

                    {/* Generic Copy-Paste Warning */}
                    {activeAiGrade.copyPasteFlag && (
                      <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900 flex items-start gap-2.5">
                        <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold uppercase tracking-wider text-[11px]">
                            Flagged: Generic Textbook / Copy-Paste Answer
                          </p>
                          <p className="mt-0.5">{activeAiGrade.copyPasteReason}</p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="rounded-lg border border-emerald-200 bg-white p-3.5 space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          What You Got Right ({activeAiGrade.whatYouGotRight.length})
                        </h4>
                        {activeAiGrade.whatYouGotRight.length === 0 ? (
                          <p className="text-xs text-slate-500">
                            No scenario-anchored points met the marking standard yet.
                          </p>
                        ) : (
                          <ul className="space-y-1.5 text-xs text-slate-800 list-disc pl-4">
                            {activeAiGrade.whatYouGotRight.map((pt, i) => (
                              <li key={i}>{pt}</li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="rounded-lg border border-amber-200 bg-white p-3.5 space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          Missed Points to Reach 100% ({activeAiGrade.missedPoints.length})
                        </h4>
                        {activeAiGrade.missedPoints.length === 0 ? (
                          <p className="text-xs text-emerald-700 font-medium">
                            Full marks achieved! Every key point is anchored to the scenario.
                          </p>
                        ) : (
                          <ul className="space-y-1.5 text-xs text-slate-800 list-disc pl-4">
                            {activeAiGrade.missedPoints.map((pt, i) => (
                              <li key={i}>{pt}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-1.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                        Distinction-Grade Model Answer
                      </h4>
                      <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed whitespace-pre-line">
                        {activeAiGrade.distinctionModelAnswer}
                      </p>
                    </div>

                    {instructorLanguage === 'roman-urdu' && (
                      <MentorNoteBox
                        language={instructorLanguage}
                        title="Roman Urdu Examiner Mentor Feedback"
                        note={
                          activeAiGrade.romanUrduFeedback ||
                          buildExamRomanUrduFeedback(activeTask, activeAiGrade)
                        }
                      />
                    )}
                  </div>
                )}

                {/* MANUAL SELF-CHECK RUBRIC */}
                {showRubric[activeTask.id] && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                        Self-Check Marking Rubric (1 Mark per Verified Point)
                      </h4>
                      <span className="font-mono tabular-nums text-xs font-bold text-[#0284C7]">
                        {Math.min(activeTask.marks, activeRubricChecked.length)}/{activeTask.marks}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {activeTask.rubricItems.map((item, idx) => {
                        const checked = activeRubricChecked.includes(idx);
                        return (
                          <label
                            key={idx}
                            className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs cursor-pointer transition-colors ${
                              checked
                                ? 'bg-emerald-50 border-emerald-200 text-slate-900'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => handleToggleRubric(activeTask.id, idx)}
                              className="mt-0.5 accent-[#0284C7]"
                            />
                            <span className="leading-snug">{item}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* BUILT-IN MODEL ANSWER */}
                {showModelAnswer[activeTask.id] && (
                  <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                        {learnerMode === 'beginner'
                          ? 'Model Answer (Plain-English Guide)'
                          : 'Distinction Model Answer (Exam Pro Terminology)'}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-[13.5px] text-slate-800 leading-relaxed whitespace-pre-line">
                      {learnerMode === 'beginner'
                        ? activeTask.modelAnswerBeginner
                        : activeTask.modelAnswerPro}
                    </p>
                  </div>
                )}

                {/* Prev / Next Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={safeTaskIndex === 0}
                    onClick={() => {
                      setSelectedTaskIndex((i) => Math.max(0, i - 1));
                      setGraderError(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous Task
                  </button>
                  <span className="font-mono tabular-nums text-xs text-slate-500">
                    Task {safeTaskIndex + 1} of {scenario.tasks.length}
                  </span>
                  <button
                    type="button"
                    disabled={safeTaskIndex === scenario.tasks.length - 1}
                    onClick={() => {
                      setSelectedTaskIndex((i) => Math.min(scenario.tasks.length - 1, i + 1));
                      setGraderError(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E3A8A] text-white text-xs font-semibold disabled:opacity-40 whitespace-nowrap"
                  >
                    Next Task
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* CLOSING INTERVIEW PRACTICE SIMULATOR */
            <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-5 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                    Oral Script Verification
                  </p>
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    Closing Interview Practice Simulator
                  </h3>
                  <p className="text-xs text-slate-600">
                    After submitting your Open Book Exam, NEBOSH conducts a short closing interview
                    to verify you understand and authored your own answers. Practice defending all{' '}
                    {interviewQuestions.length} built-in verification questions below.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-[#0284C7] shrink-0">
                  {interviewQuestions.length} Built-In Q&As
                </span>
              </div>

              <div className="space-y-4">
                {interviewQuestions.map((iq, idx) => {
                  const ans = attempt.interviewAnswers?.[iq.id] ?? '';
                  const revealed = Boolean(revealedVerifierIds[iq.id]);
                  return (
                    <div
                      key={iq.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A8A]">
                          Interview Question {idx + 1} of {interviewQuestions.length}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">
                          {iq.focusArea}
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-[#0F172A] leading-relaxed">
                        “{iq.question}”
                      </p>

                      <textarea
                        value={ans}
                        onChange={(e) =>
                          updateAttempt({
                            interviewAnswers: {
                              ...(attempt.interviewAnswers ?? {}),
                              [iq.id]: e.target.value,
                            },
                          })
                        }
                        rows={3}
                        placeholder="Jot down how you would explain this clearly in your own words during the live interview..."
                        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-xs sm:text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-sky-100"
                      />

                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedVerifierIds((prev) => ({
                              ...prev,
                              [iq.id]: !prev[iq.id],
                            }))
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline"
                        >
                          {revealed ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" /> Hide Verifier Expectation
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" /> Reveal Verifier Expectation
                            </>
                          )}
                        </button>

                        {revealed && (
                          <div className="rounded-lg border border-sky-200 bg-white p-3.5 text-xs text-slate-800 leading-relaxed space-y-2">
                            <p>
                              <strong className="text-[#1E3A8A]">What the interviewer checks:</strong>{' '}
                              {iq.verifierExpectation}
                            </p>
                            {iq.sampleAnswer && (
                              <p className="pt-2 border-t border-slate-100">
                                <strong className="text-emerald-700">Sample Strong Oral Response:</strong>{' '}
                                {iq.sampleAnswer}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
