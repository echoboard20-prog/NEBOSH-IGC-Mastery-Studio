import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  History,
  Library,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import { SYLLABUS_ELEMENTS } from '../data/syllabusData';
import { computeReadinessMetrics } from '../data/masteryData';
import { EXAM_SCENARIOS } from '../data/examData';
import { ROMAN_URDU_DASHBOARD_NOTE } from '../data/romanUrduMentorData';
import { VIDEO_COURSE_CHAPTERS } from './VideoCourseModule';
import { MentorNoteBox } from './MentorNoteBox';
import type { AppProgressState, InstructorLanguage, LearnerMode, NavTab } from '../types';

interface DashboardViewProps {
  progress: AppProgressState;
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
  onNavigate: (tab: NavTab) => void;
  onJumpToElement: (elementId: string) => void;
  onOpenHistory: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_safety_engineering_1797707988628.jpg';

export function DashboardView({
  progress,
  learnerMode,
  instructorLanguage,
  onNavigate,
  onJumpToElement,
  onOpenHistory,
}: DashboardViewProps) {
  const readiness = computeReadinessMetrics(progress);
  const completionPct = readiness.subTopicsPct;

  const gic1Elements = SYLLABUS_ELEMENTS.filter((el) => el.unit === 'GIC1');
  const gic2Elements = SYLLABUS_ELEMENTS.filter((el) => el.unit === 'GIC2');

  const gic1Subs = gic1Elements.flatMap((el) => el.subTopics.map((s) => s.id));
  const gic1Done = gic1Subs.filter((id) => progress.completedSubTopics.includes(id)).length;
  const gic1Pct = gic1Subs.length ? Math.round((gic1Done / gic1Subs.length) * 100) : 0;

  const gic2Subs = gic2Elements.flatMap((el) => el.subTopics.map((s) => s.id));
  const gic2Done = gic2Subs.filter((id) => progress.completedSubTopics.includes(id)).length;
  const gic2Pct = gic2Subs.length ? Math.round((gic2Done / gic2Subs.length) * 100) : 0;

  const masteredElements = SYLLABUS_ELEMENTS.filter((el) =>
    el.subTopics.every((s) => progress.completedSubTopics.includes(s.id))
  ).length;

  const allScenarios = [...EXAM_SCENARIOS, ...(progress.customExamScenarios ?? [])];
  const scoredExams = allScenarios
    .map((scenario) => {
      const attempt = progress.examAttempts[scenario.id];
      if (!attempt) return null;
      const aiGrades = attempt.aiGrades ?? {};
      const checkedRubrics = attempt.checkedRubrics ?? {};
      let earned = 0;
      let gradedMax = 0;
      for (const task of scenario.tasks) {
        const ai = aiGrades[task.id];
        if (ai) {
          earned += ai.marksAwarded;
          gradedMax += task.marks;
        } else {
          const checks = checkedRubrics[task.id] ?? [];
          if (checks.length > 0) {
            earned += Math.min(task.marks, checks.length);
            gradedMax += task.marks;
          }
        }
      }
      if (gradedMax === 0) return null;
      return Math.round((earned / Math.max(1, scenario.totalMarks)) * 100);
    })
    .filter((v): v is number => v !== null);

  const mockExamAvg = scoredExams.length
    ? Math.round(scoredExams.reduce((a, b) => a + b, 0) / scoredExams.length)
    : null;
  const mockExamHighest = scoredExams.length ? Math.max(...scoredExams) : null;
  const highestGradeLabel =
    mockExamHighest === null
      ? 'No grades yet'
      : mockExamHighest >= 75
      ? 'Distinction (75+)'
      : mockExamHighest >= 65
      ? 'Credit (65+)'
      : mockExamHighest >= 45
      ? 'Pass (45+)'
      : 'Refer (<45)';

  const lastActiveFormatted = (() => {
    const d = new Date(progress.lastActiveDate);
    if (Number.isNaN(d.getTime())) return progress.lastActiveDate;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  })();

  const examPracticedCount = Object.values(progress.examAttempts).filter((a) =>
    Object.values(a.answers).some((txt) => txt.trim().length > 10)
  ).length;

  const nextFocusElement =
    SYLLABUS_ELEMENTS.find(
      (el) => !el.subTopics.every((s) => progress.completedSubTopics.includes(s.id))
    ) ?? SYLLABUS_ELEMENTS[0];

  return (
    <div className="space-y-8">
      {/* Hero Banner Split */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                <span>2026 GIC1 & GIC2 Specification</span>
                <span aria-hidden="true">·</span>
                <span>RRC IG1 / IG2 Mapped</span>
                <span aria-hidden="true">·</span>
                <span>{learnerMode === 'beginner' ? 'Plain-English Mode' : 'Exam Pro Terminology'}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] leading-tight">
                Master Workplace Health & Safety with Clarity
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {learnerMode === 'beginner'
                  ? 'Study all 11 NEBOSH elements step by step using everyday analogies, practice real open-book exam scenarios, and build a complete IG2 risk assessment—with every bit of progress saved automatically on this device.'
                  : 'Structured revision workspace covering Elements 1–11 across ISO 45001, ILO C155/R164, statutory exposure thresholds, open-book GIC1/IG1 task simulation, and GIC2/IG2 5×5 risk matrix authoring.'}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onJumpToElement(nextFocusElement.id)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Continue Element {nextFocusElement.number}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('video')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F172A] cursor-pointer whitespace-nowrap shrink-0"
              >
                <PlayCircle className="h-4 w-4 text-sky-300" aria-hidden="true" />
                12-Hour Video Course
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                Open Exam Simulator
              </button>
              <button
                type="button"
                onClick={onOpenHistory}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-semibold text-[#0284C7] transition-colors hover:bg-sky-100 cursor-pointer whitespace-nowrap shrink-0"
              >
                <History className="h-4 w-4" aria-hidden="true" />
                My History & Logs
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] bg-gradient-to-br from-[#0F172A] to-[#0284C7]">
            <img
              src={HERO_IMAGE}
              alt="Modern daylight industrial safety training facility with deep navy steel atrium"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent flex items-end p-5">
              <div className="text-white">
                <div className="text-xs font-medium text-sky-200">Recommended Next Stop</div>
                <div className="font-display text-sm sm:text-base font-semibold mt-0.5">
                  Element {nextFocusElement.number}: {nextFocusElement.title}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MentorNoteBox
        language={instructorLanguage}
        title="Ustad / HSE Mentor Note (Roman Urdu) · Study Roadmap"
        note={ROMAN_URDU_DASHBOARD_NOTE}
      />

      {/* 5-Card Progress Overview Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4" aria-label="Study progress metrics">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Syllabus Completion</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold tabular-nums text-[#0284C7]">
              {completionPct}%
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              {masteredElements}/11 el.
            </span>
          </div>
          <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#0284C7]"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <div className="mt-2 text-[11px] text-slate-500 font-mono tabular-nums">
            Readiness score: {readiness.overallReadinessPct}%
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Flashcards Mastered</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold tabular-nums text-[#0F172A]">
              {readiness.flashcardsMastered}
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              of {readiness.flashcardsTotal}
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600">
            <span className="font-mono tabular-nums font-medium text-amber-700">
              {readiness.flashcardsNeedPractice}
            </span>{' '}
            need revision
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Questions & Scenarios</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold tabular-nums text-[#0F172A]">
              {readiness.drillsCompleted + readiness.scenariosCorrect}
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              solved
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600">
            Drills {readiness.drillsCompleted}/{readiness.drillsTotal} · Spotters{' '}
            <span className="font-mono tabular-nums font-medium text-emerald-700">
              {readiness.scenariosCorrect}/{readiness.scenariosTotal}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">GIC1/IG1 Mock Exam</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold tabular-nums text-[#1E3A8A]">
              {mockExamAvg !== null ? `${mockExamAvg}` : '—'}
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              avg / 100
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600">
            Best:{' '}
            <strong className={mockExamHighest !== null && mockExamHighest >= 45 ? 'text-emerald-700' : 'text-slate-700'}>
              {highestGradeLabel}
            </strong>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Study Streak & Active</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-bold tabular-nums text-[#0F172A]">
              {progress.studyStreakDays}
            </span>
            <span className="text-xs text-slate-500">
              day{progress.studyStreakDays === 1 ? '' : 's'} streak
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600">
            Last active: <strong className="text-[#0F172A]">{lastActiveFormatted}</strong>
          </div>
        </div>
      </section>

      {/* Unit Progress Split */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {[
          {
            code: 'Unit GIC1 / IG1',
            title: 'Management of Health & Safety',
            pct: gic1Pct,
            elements: gic1Elements,
            desc: 'Elements 1–4 · Policies, culture, risk assessment, and monitoring',
          },
          {
            code: 'Unit GIC2 / IG2',
            title: 'Risk Assessment & Workplace Hazards',
            pct: gic2Pct,
            elements: gic2Elements,
            desc: 'Elements 5–11 · Health limits, chemicals, equipment, fire, and electricity',
          },
        ].map((unit) => (
          <div key={unit.code} className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <div className="text-xs font-semibold text-[#0284C7]">{unit.code}</div>
                <h3 className="font-display text-lg font-bold text-[#0F172A] mt-0.5">{unit.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{unit.desc}</p>
              </div>
              <span className="font-mono text-xl font-bold tabular-nums text-[#0F172A]">
                {unit.pct}%
              </span>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {unit.elements.map((el) => {
                const done = el.subTopics.filter((s) =>
                  progress.completedSubTopics.includes(s.id)
                ).length;
                const total = el.subTopics.length;
                const elPct = Math.round((done / total) * 100);
                const conf = progress.elementConfidence[el.id] ?? 'none';

                return (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => onJumpToElement(el.id)}
                    className="w-full py-3.5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 -mx-2 px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#1E3A8A] tabular-nums shrink-0">
                          El. {el.number}
                        </span>
                        <span className="text-sm font-medium text-[#0F172A] truncate">
                          {el.title}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="h-1.5 flex-1 max-w-[180px] rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              elPct === 100 ? 'bg-emerald-600' : 'bg-[#0EA5E9]'
                            }`}
                            style={{ width: `${elPct}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs tabular-nums text-slate-500">
                          {done}/{total}
                        </span>
                        {conf !== 'none' && (
                          <span className="text-xs text-slate-500 capitalize">
                            · {conf === 'high' ? 'Exam-Ready' : conf === 'medium' ? 'Developing' : 'Review'}
                          </span>
                        )}
                      </div>
                    </div>
                    {elPct === 100 ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-label="Completed" />
                    ) : (
                      <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* Quick Study Tools Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('video')}
          className="rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-[#0284C7] transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <PlayCircle className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold tabular-nums text-sky-700 bg-sky-50 border border-sky-200 rounded px-1.5 py-0.5">
              {(progress.watchedVideoChapters ?? []).length}/{VIDEO_COURSE_CHAPTERS.length}
            </span>
          </div>
          <h4 className="font-display text-sm font-bold text-[#0F172A]">12-Hour Video Masterclass</h4>
          <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
            Full Urdu/Hindi lecture with 17 Element 1–11 timestamp jumpers, resume bookmark, and revision notes.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('exam')}
          className="rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-[#0284C7] transition-colors cursor-pointer"
        >
          <ClipboardCheck className="h-5 w-5 text-[#0284C7] mb-3" aria-hidden="true" />
          <h4 className="font-display text-sm font-bold text-[#0F172A]">GIC1/IG1 Exam Simulator</h4>
          <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
            Timed open-book scenario tasks with command-word tips, self-marking rubrics, and examiner feedback.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('risk')}
          className="rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-[#0284C7] transition-colors cursor-pointer"
        >
          <FileSpreadsheet className="h-5 w-5 text-[#1E3A8A] mb-3" aria-hidden="true" />
          <h4 className="font-display text-sm font-bold text-[#0F172A]">GIC2/IG2 Risk Assessment Builder</h4>
          <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
            Live 5×5 likelihood × severity matrix, ERICPD tagging, printable PDF report, and CSV export.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('vault')}
          className="rounded-xl border border-slate-200 bg-white p-5 text-left hover:border-[#0284C7] transition-colors cursor-pointer"
        >
          <Library className="h-5 w-5 text-[#0284C7] mb-3" aria-hidden="true" />
          <h4 className="font-display text-sm font-bold text-[#0F172A]">Quick Reference Vault</h4>
          <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
            Instant lookup for noise/vibration thresholds, RCD ratings, fire classes, acronyms, and compliance checker.
          </p>
        </button>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-100/70 px-4 py-3 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#0284C7] shrink-0" aria-hidden="true" />
          <span>
            {examPracticedCount}/{allScenarios.length} mock exams started · {progress.riskAssessments.length} IG2 draft{progress.riskAssessments.length === 1 ? '' : 's'} saved automatically in your browser.
          </span>
        </div>
        <button
          type="button"
          onClick={onOpenHistory}
          className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] hover:underline cursor-pointer"
        >
          <History className="h-3.5 w-3.5" aria-hidden="true" />
          Open Full Training History & Export Backup
        </button>
      </div>
    </div>
  );
}
