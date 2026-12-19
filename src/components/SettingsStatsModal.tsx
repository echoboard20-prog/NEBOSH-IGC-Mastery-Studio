import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  GraduationCap,
  Languages,
  Layers,
  Lock,
  RotateCcw,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { EXAM_SCENARIOS } from '../data/examData';
import { computeReadinessMetrics } from '../data/masteryData';
import { SYLLABUS_ELEMENTS } from '../data/syllabusData';
import { exportProgressJson, importProgressJson } from '../services/storageService';
import type { AppProgressState, InstructorLanguage, LearnerMode } from '../types';

interface SettingsStatsModalProps {
  open: boolean;
  onClose: () => void;
  progress: AppProgressState;
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
  onChangeMode: (mode: LearnerMode) => void;
  onChangeLanguage: (language: InstructorLanguage) => void;
  onImportProgress: (imported: AppProgressState) => void;
  onResetProgress: () => void;
  onLockAndReturnWelcome: () => void;
}

export function SettingsStatsModal({
  open,
  onClose,
  progress,
  learnerMode,
  instructorLanguage,
  onChangeMode,
  onChangeLanguage,
  onImportProgress,
  onResetProgress,
  onLockAndReturnWelcome,
}: SettingsStatsModalProps) {
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setStatusMsg(null);
    setConfirmReset(false);
  }, [open]);

  if (!open) return null;

  const readiness = computeReadinessMetrics(progress);

  const completedElementsCount = SYLLABUS_ELEMENTS.filter((el) =>
    el.subTopics.every((st) => progress.completedSubTopics.includes(st.id))
  ).length;

  const allScenarios = [...EXAM_SCENARIOS, ...(progress.customExamScenarios ?? [])];
  const examSummaries = Object.entries(progress.examAttempts ?? {})
    .map(([scenId, attempt]) => {
      const scen = allScenarios.find((s) => s.id === scenId);
      const answeredCount = Object.values(attempt.answers ?? {}).filter((a) => a.trim()).length;
      if (answeredCount === 0 && Object.keys(attempt.aiGrades ?? {}).length === 0) return null;
      let score = 0;
      const tasks = scen?.tasks ?? [];
      for (const t of tasks) {
        const ai = attempt.aiGrades?.[t.id];
        if (ai) score += Math.min(t.marks, Math.max(0, ai.marksAwarded));
        else score += Math.min(t.marks, (attempt.checkedRubrics?.[t.id] ?? []).length);
      }
      return {
        id: scenId,
        title: scen?.sector ?? scenId,
        score,
        max: scen?.totalMarks ?? 100,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const handleExportJson = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nebosh-igc-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ type: 'ok', text: 'Progress backup file (.json) downloaded successfully.' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const restored = importProgressJson(text);
      onImportProgress(restored);
      setStatusMsg({
        type: 'ok',
        text: `Backup restored: ${restored.completedSubTopics.length} sub-topics and ${restored.riskAssessments.length} IG2 draft(s) loaded.`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Could not import JSON backup file.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmReset(false);
    setStatusMsg({ type: 'ok', text: 'Study progress has been reset to defaults.' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-[2px] p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-[#0F172A] text-white shrink-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% Self-Contained • Offline-Ready Free Edition
            </p>
            <h2 id="settings-modal-title" className="text-lg font-bold">
              Settings & Study Preferences
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          {statusMsg && (
            <div
              className={`rounded-lg border px-3.5 py-2.5 text-xs flex items-center gap-2 ${
                statusMsg.type === 'ok'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              {statusMsg.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          {/* 1. Learner Mode & Instructor Language */}
          <section className="space-y-4">
            <h3 className="text-sm font-bold text-[#0F172A]">1. Study Mode & Instructor Language</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Learner Mode Toggle */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                  <GraduationCap className="h-4 w-4 text-[#0284C7]" />
                  Learner Mode
                </div>
                <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-200/70 p-1">
                  <button
                    type="button"
                    onClick={() => onChangeMode('beginner')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      learnerMode === 'beginner'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    Beginner
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeMode('pro')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      learnerMode === 'pro'
                        ? 'bg-[#1E3A8A] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    Exam Pro
                  </button>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {learnerMode === 'beginner'
                    ? 'Plain-English analogies and step-by-step hints across every topic.'
                    : 'Strict NEBOSH technical terminology and ISO/ILO references.'}
                </p>
              </div>

              {/* Instructor Language Toggle */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                  <Languages className="h-4 w-4 text-[#0284C7]" />
                  Instructor Language
                </div>
                <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-200/70 p-1">
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('en')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      instructorLanguage === 'en'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    English Only
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeLanguage('roman-urdu')}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      instructorLanguage === 'roman-urdu'
                        ? 'bg-[#0284C7] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    Roman Urdu
                  </button>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {instructorLanguage === 'roman-urdu'
                    ? 'Official English NEBOSH keywords plus warm Roman Urdu Ustad notes.'
                    : 'Standard English explanations across all study modules.'}
                </p>
              </div>
            </div>
          </section>

          {/* 2. Study Stats Overview */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-[#0F172A]">2. Study Stats Overview</h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Mastery</span>
                  <Award className="h-3.5 w-3.5 text-[#0284C7]" />
                </div>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] mt-1">
                  {readiness.overallReadinessPct}%
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">Weighted readiness</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Elements</span>
                  <Layers className="h-3.5 w-3.5 text-[#1E3A8A]" />
                </div>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] mt-1">
                  {completedElementsCount} / {SYLLABUS_ELEMENTS.length}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                  {readiness.subTopicsDone}/{readiness.subTopicsTotal} sub-topics
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Flashcards</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                </div>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] mt-1">
                  {readiness.flashcardsMastered}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                  of {readiness.flashcardsTotal} mastered
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>IG2 Drafts</span>
                  <FileSpreadsheet className="h-3.5 w-3.5 text-[#0284C7]" />
                </div>
                <p className="font-mono tabular-nums text-2xl font-bold text-[#0F172A] mt-1">
                  {progress.riskAssessments.length}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                  {examSummaries.length} mock attempt(s)
                </p>
              </div>
            </div>

            {examSummaries.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  GIC1 / IG1 Mock Exam Scores
                </p>
                <div className="divide-y divide-slate-100">
                  {examSummaries.map((ex) => (
                    <div
                      key={ex.id}
                      className="py-1.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-medium text-[#0F172A] truncate">{ex.title}</span>
                      <span className="font-mono tabular-nums font-bold text-[#0284C7] shrink-0">
                        {ex.score}/{ex.max}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 3. Portable Backup, Reset & Return to Welcome Page */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-[#0F172A]">
              3. Cross-Device Backup & Reset
            </h3>
            <p className="text-xs text-slate-600">
              All syllabus packs, exams, rubrics, and progress run 100% offline with zero external
              API fees. Export a <code className="font-mono text-[11px]">.json</code> file anytime
              to back up or restore on another device.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={(e) => {
                void handleImportFile(e);
              }}
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] hover:bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Export Progress File (.json)
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 px-3.5 py-2 text-xs font-semibold text-[#0284C7] whitespace-nowrap cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                Import Progress File (.json)
              </button>

              <button
                type="button"
                onClick={onLockAndReturnWelcome}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
              >
                <Lock className="h-4 w-4 text-[#1E3A8A]" />
                Return to Fahad Chaudhry Welcome Page
              </button>

              {!confirmReset && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset Progress
                </button>
              )}
            </div>

            {confirmReset && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />
                  Reset all saved progress, flashcards, exams, and IG2 drafts?
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="rounded-md bg-rose-600 hover:bg-rose-700 px-2.5 py-1 font-semibold text-white cursor-pointer"
                  >
                    Yes, Reset
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
