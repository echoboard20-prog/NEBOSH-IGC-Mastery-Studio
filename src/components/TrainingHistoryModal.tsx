import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  History,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { EXAM_SCENARIOS } from '../data/examData';
import { evaluateIg2LiveChecks } from '../data/ig2Data';
import { computeReadinessMetrics } from '../data/masteryData';
import { SYLLABUS_ELEMENTS } from '../data/syllabusData';
import { buildExamRomanUrduFeedback } from '../services/localGraderService';
import { exportProgressJson, importProgressJson } from '../services/storageService';
import type { AppProgressState, ExamScenario, InstructorLanguage } from '../types';
import { MentorNoteBox } from './MentorNoteBox';

interface TrainingHistoryModalProps {
  open: boolean;
  onClose: () => void;
  progress: AppProgressState;
  instructorLanguage: InstructorLanguage;
  onJumpToElement: (elementId: string) => void;
  onResumeExam: (scenarioId: string) => void;
  onResumeIg2: (docId: string) => void;
  onImportProgress: (imported: AppProgressState) => void;
}

type HistoryTab = 'matrix' | 'exams' | 'ig2';

function getExamGradeBadge(score: number): {
  label: 'Distinction' | 'Credit' | 'Pass' | 'Refer';
  className: string;
} {
  if (score >= 75) {
    return {
      label: 'Distinction',
      className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    };
  }
  if (score >= 65) {
    return {
      label: 'Credit',
      className: 'bg-sky-50 text-sky-800 border-sky-200',
    };
  }
  if (score >= 45) {
    return {
      label: 'Pass',
      className: 'bg-blue-50 text-blue-800 border-blue-200',
    };
  }
  return {
    label: 'Refer',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  };
}

function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatDateTime(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

interface ComputedExamLogItem {
  scenario: ExamScenario;
  answeredCount: number;
  totalTasks: number;
  totalMarksPossible: number;
  earnedMarks: number;
  gradedMarksMax: number;
  isFullyGraded: boolean;
  hasAiGrades: boolean;
  projectedScore100: number;
  lastSavedAt: string;
}

export function TrainingHistoryModal({
  open,
  onClose,
  progress,
  instructorLanguage,
  onJumpToElement,
  onResumeExam,
  onResumeIg2,
  onImportProgress,
}: TrainingHistoryModalProps) {
  const [activeTab, setActiveTab] = useState<HistoryTab>('matrix');
  const [expandedExamId, setExpandedExamId] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const readiness = useMemo(() => computeReadinessMetrics(progress), [progress]);

  const allScenarios = useMemo(
    () => [...EXAM_SCENARIOS, ...(progress.customExamScenarios ?? [])],
    [progress.customExamScenarios]
  );

  const examLogs = useMemo<ComputedExamLogItem[]>(() => {
    const items: ComputedExamLogItem[] = [];
    for (const scenario of allScenarios) {
      const attempt = progress.examAttempts[scenario.id];
      if (!attempt) continue;
      const answeredCount = scenario.tasks.filter(
        (t) => (attempt.answers[t.id] ?? '').trim().length > 0
      ).length;
      const aiGrades = attempt.aiGrades ?? {};
      const hasAiGrades = Object.keys(aiGrades).length > 0;
      const checkedRubrics = attempt.checkedRubrics ?? {};
      const hasRubricChecks = Object.values(checkedRubrics).some((arr) => arr.length > 0);

      if (answeredCount === 0 && !hasAiGrades && !hasRubricChecks) continue;

      let earnedMarks = 0;
      let gradedMarksMax = 0;
      for (const task of scenario.tasks) {
        const ai = aiGrades[task.id];
        if (ai) {
          earnedMarks += ai.marksAwarded;
          gradedMarksMax += task.marks;
        } else {
          const checks = checkedRubrics[task.id] ?? [];
          if (checks.length > 0) {
            earnedMarks += Math.min(task.marks, checks.length);
            gradedMarksMax += task.marks;
          }
        }
      }

      const projectedScore100 =
        gradedMarksMax > 0
          ? Math.round((earnedMarks / Math.max(1, scenario.totalMarks)) * 100)
          : 0;

      items.push({
        scenario,
        answeredCount,
        totalTasks: scenario.tasks.length,
        totalMarksPossible: scenario.totalMarks,
        earnedMarks,
        gradedMarksMax,
        isFullyGraded: gradedMarksMax >= scenario.totalMarks,
        hasAiGrades,
        projectedScore100,
        lastSavedAt: attempt.lastSavedAt,
      });
    }

    return items.sort(
      (a, b) => new Date(b.lastSavedAt).getTime() - new Date(a.lastSavedAt).getTime()
    );
  }, [allScenarios, progress.examAttempts]);

  const ig2Drafts = useMemo(() => {
    return [...progress.riskAssessments]
      .map((doc) => ({
        doc,
        checks: evaluateIg2LiveChecks(doc),
      }))
      .sort(
        (a, b) =>
          new Date(b.doc.updatedAt).getTime() - new Date(a.doc.updatedAt).getTime()
      );
  }, [progress.riskAssessments]);

  if (!open) return null;

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nebosh-igc-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const imported = importProgressJson(text);
      onImportProgress(imported);
    } catch (err) {
      setImportError(
        err instanceof Error
          ? err.message
          : 'Could not import progress file. Please select a valid .json backup.'
      );
    } finally {
      e.target.value = '';
    }
  };

  const elementsMasteredCount = SYLLABUS_ELEMENTS.filter((el) =>
    el.subTopics.every((s) => progress.completedSubTopics.includes(s.id))
  ).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="training-history-title"
    >
      <div className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 bg-[#0F172A] px-5 sm:px-6 py-4 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0284C7] text-white">
              <History className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="training-history-title" className="font-display text-lg font-bold leading-tight">
                My Training History & Progress Ledger
              </h2>
              <p className="text-xs text-slate-300 mt-0.5 truncate">
                {elementsMasteredCount}/11 elements mastered · {examLogs.length} exam attempt
                {examLogs.length === 1 ? '' : 's'} · {ig2Drafts.length} IG2 draft
                {ig2Drafts.length === 1 ? '' : 's'} · Streak: {progress.studyStreakDays} day
                {progress.studyStreakDays === 1 ? '' : 's'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close training history"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Portable Progress Backup Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck className="h-4 w-4 text-[#0284C7] shrink-0" aria-hidden="true" />
            <span>
              Zero-sign-up local ledger · Last active{' '}
              <strong className="text-[#0F172A]">{formatDate(progress.lastActiveDate)}</strong>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] hover:bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export Progress File (.json)
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
              Import / Restore Progress File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileSelected}
              className="hidden"
            />
          </div>
        </div>

        {importError && (
          <div className="mx-5 sm:mx-6 mt-3 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
            <span>{importError}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex items-center gap-1 border-b border-slate-200 px-5 sm:px-6 pt-3 bg-white overflow-x-auto">
          {[
            {
              id: 'matrix' as HistoryTab,
              label: 'Element Mastery Matrix',
              icon: BookOpen,
              count: `${elementsMasteredCount}/11`,
            },
            {
              id: 'exams' as HistoryTab,
              label: 'GIC1/IG1 Exam Attempts Log',
              icon: ClipboardCheck,
              count: String(examLogs.length),
            },
            {
              id: 'ig2' as HistoryTab,
              label: 'Saved GIC2/IG2 Drafts',
              icon: FileSpreadsheet,
              count: String(ig2Drafts.length),
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0284C7] text-[#0284C7]'
                    : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] tabular-nums ${
                    active ? 'bg-sky-50 text-[#0284C7]' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 bg-[#F8FAFC]">
          {/* Summary Strip inside Modal */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
              <div className="text-[11px] font-medium text-slate-500">Syllabus Sub-Topics</div>
              <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#0F172A]">
                {readiness.subTopicsDone}/{readiness.subTopicsTotal}{' '}
                <span className="text-xs font-semibold text-[#0284C7]">
                  ({readiness.subTopicsPct}%)
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
              <div className="text-[11px] font-medium text-slate-500">Flashcards Mastered</div>
              <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#0F172A]">
                {readiness.flashcardsMastered}/{readiness.flashcardsTotal}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
              <div className="text-[11px] font-medium text-slate-500">Study Drills Done</div>
              <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#0F172A]">
                {readiness.drillsCompleted}/{readiness.drillsTotal}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-3">
              <div className="text-[11px] font-medium text-slate-500">Mini-Scenarios Correct</div>
              <div className="mt-1 font-mono text-lg font-bold tabular-nums text-emerald-700">
                {readiness.scenariosCorrect}/{readiness.scenariosTotal}
              </div>
            </div>
          </div>

          {/* TAB 1: Element-by-Element Mastery Matrix */}
          {activeTab === 'matrix' && (
            <div className="space-y-2.5">
              {SYLLABUS_ELEMENTS.map((el) => {
                const done = el.subTopics.filter((s) =>
                  progress.completedSubTopics.includes(s.id)
                ).length;
                const total = el.subTopics.length;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                const quiz = progress.quizScores[el.id];
                const conf = progress.elementConfidence[el.id] ?? 'none';

                return (
                  <div
                    key={el.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#1E3A8A]/10 px-2 py-0.5 font-mono text-xs font-bold text-[#1E3A8A]">
                          {el.unit} · El. {el.number}
                        </span>
                        <h3 className="text-sm font-bold text-[#0F172A] truncate">{el.title}</h3>
                        {pct === 100 && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Mastered
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                        <div className="h-2 w-40 sm:w-52 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              pct === 100 ? 'bg-emerald-600' : 'bg-[#0284C7]'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-mono tabular-nums font-semibold text-[#0F172A]">
                          {done}/{total} ({pct}%)
                        </span>
                        {quiz && (
                          <span className="font-mono tabular-nums text-slate-500">
                            Quick check: {quiz.score}/{quiz.total}
                          </span>
                        )}
                        {conf !== 'none' && (
                          <span className="text-slate-500">
                            Confidence:{' '}
                            <strong className="text-[#0F172A]">
                              {conf === 'high'
                                ? 'Exam-Ready'
                                : conf === 'medium'
                                ? 'Developing'
                                : 'Needs Review'}
                            </strong>
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onJumpToElement(el.id);
                        onClose();
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 px-3.5 py-2 text-xs font-semibold text-[#0284C7] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      Resume Studying
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: Past GIC1/IG1 Exam Attempts Log */}
          {activeTab === 'exams' && (
            <div className="space-y-3">
              {examLogs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
                  <Award className="h-8 w-8 text-slate-300 mx-auto" />
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    No Exam Attempts Logged Yet
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Open the GIC1/IG1 Exam Simulator and answer or grade any task. Your drafts,
                    marks out of 100, and Examiner feedback are saved here automatically.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onResumeExam(EXAM_SCENARIOS[0].id);
                      onClose();
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    Start First Mock Exam
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                examLogs.map((log) => {
                  const badge = getExamGradeBadge(log.projectedScore100);
                  const isExpanded = expandedExamId === log.scenario.id;
                  const attempt = progress.examAttempts[log.scenario.id];

                  return (
                    <div
                      key={log.scenario.id}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                    >
                      <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-bold text-[#0F172A]">
                              {log.scenario.title}
                            </h3>
                            <span
                              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${badge.className}`}
                            >
                              {log.gradedMarksMax > 0
                                ? `${badge.label} (${log.earnedMarks}/${log.totalMarksPossible})`
                                : 'Draft In Progress'}
                            </span>
                            {log.hasAiGrades && (
                              <span className="rounded-md bg-sky-50 border border-sky-200 px-2 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                                Rubric Graded
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                            <span>Last saved: {formatDateTime(log.lastSavedAt)}</span>
                            <span className="font-mono tabular-nums">
                              Tasks answered: {log.answeredCount}/{log.totalTasks}
                            </span>
                            <span className="font-mono tabular-nums">
                              Marked: {log.gradedMarksMax}/{log.totalMarksPossible} marks
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedExamId(isExpanded ? null : log.scenario.id)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0F172A] cursor-pointer"
                          >
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                            Review My Script & Feedback
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onResumeExam(log.scenario.id);
                              onClose();
                            }}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] px-3 py-2 text-xs font-semibold text-white cursor-pointer"
                          >
                            Resume
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {isExpanded && attempt && (
                        <div className="border-t border-slate-200 bg-slate-50 p-4 space-y-3">
                          {log.scenario.tasks.map((task) => {
                            const answerText = (attempt.answers[task.id] ?? '').trim();
                            const aiGrade = attempt.aiGrades?.[task.id];
                            const checked = attempt.checkedRubrics?.[task.id] ?? [];
                            if (!answerText && !aiGrade && checked.length === 0) return null;

                            return (
                              <div
                                key={task.id}
                                className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="text-xs font-bold text-[#1E3A8A]">
                                    Task {task.taskNumber}: {task.title} ({task.commandWord})
                                  </div>
                                  <div className="font-mono text-xs font-bold tabular-nums text-[#0F172A]">
                                    {aiGrade
                                      ? `${aiGrade.marksAwarded}/${task.marks} marks (Graded)`
                                      : `${Math.min(task.marks, checked.length)}/${task.marks} marks (Self-check)`}
                                  </div>
                                </div>

                                {answerText && (
                                  <div className="rounded border border-slate-100 bg-slate-50 p-2.5 text-xs text-slate-700 whitespace-pre-line">
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                      Your Script
                                    </div>
                                    {answerText}
                                  </div>
                                )}

                                {aiGrade && (
                                  <div className="space-y-2 text-xs">
                                    {aiGrade.missedPoints.length > 0 && (
                                      <div className="rounded border border-amber-200 bg-amber-50/70 p-2.5">
                                        <div className="font-bold text-amber-800 mb-1">
                                          Missed Points:
                                        </div>
                                        <ul className="list-disc pl-4 space-y-0.5 text-slate-800">
                                          {aiGrade.missedPoints.map((pt, idx) => (
                                            <li key={idx}>{pt}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    )}
                                    <div className="rounded border border-blue-200 bg-blue-50/50 p-2.5 text-slate-800">
                                      <div className="font-bold text-[#1E3A8A] mb-0.5">
                                        Distinction Model Answer:
                                      </div>
                                      <p className="whitespace-pre-line leading-relaxed">
                                        {aiGrade.distinctionModelAnswer}
                                      </p>
                                    </div>
                                    {instructorLanguage === 'roman-urdu' && (
                                      <MentorNoteBox
                                        language={instructorLanguage}
                                        title="Roman Urdu Examiner Mentor Feedback"
                                        note={
                                          aiGrade.romanUrduFeedback ||
                                          buildExamRomanUrduFeedback(task, aiGrade)
                                        }
                                        compact
                                      />
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* TAB 3: Saved GIC2/IG2 Risk Assessment Drafts */}
          {activeTab === 'ig2' && (
            <div className="space-y-3">
              {ig2Drafts.map(({ doc, checks }) => {
                const isPassing = checks.estimatedRubricScore >= 36;
                const isActive = doc.id === progress.activeRiskDocId;

                return (
                  <div
                    key={doc.id}
                    className={`rounded-xl border bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isActive ? 'border-[#0284C7] ring-1 ring-[#0284C7]/20' : 'border-slate-200'
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold text-[#0F172A] truncate">
                          {doc.title || 'Untitled Risk Assessment'}
                        </h3>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                            isPassing
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border-amber-200'
                          }`}
                        >
                          {checks.estimatedRubricScore}/60 Rubric · {isPassing ? 'Pass Ready' : 'Needs Work (36+ Pass)'}
                        </span>
                        {doc.lastAiAudit && (
                          <span className="rounded-md bg-sky-50 border border-sky-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0284C7]">
                            Audit: {doc.lastAiAudit.totalScore}/{doc.lastAiAudit.maxScore}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span>{doc.organisation || 'No organisation entered'}</span>
                        <span className="font-mono tabular-nums">
                          {checks.hazardCount} hazard{checks.hazardCount === 1 ? '' : 's'} ·{' '}
                          {checks.categoryCount} categor{checks.categoryCount === 1 ? 'y' : 'ies'}
                        </span>
                        <span>Updated: {formatDateTime(doc.updatedAt)}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onResumeIg2(doc.id);
                        onClose();
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Resume Draft
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
