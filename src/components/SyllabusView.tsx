import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  HelpCircle,
  Search,
} from 'lucide-react';
import { SYLLABUS_ELEMENTS } from '../data/syllabusData';
import { ROMAN_URDU_ELEMENTS } from '../data/romanUrduMentorData';
import { InteractiveDiagram } from './InteractiveDiagrams';
import { MentorNoteBox } from './MentorNoteBox';
import { SubTopicMasteryPanel } from './SubTopicMasteryPanel';
import type {
  AppProgressState,
  ConfidenceLevel,
  FlashcardRating,
  InstructorLanguage,
  LearnerMode,
  UnitCode,
} from '../types';

interface SyllabusViewProps {
  progress: AppProgressState;
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
  focusedElementId: string | null;
  onClearFocus: () => void;
  onToggleSubTopic: (subTopicId: string) => void;
  onSetConfidence: (elementId: string, level: ConfidenceLevel) => void;
  onRecordQuiz: (elementId: string, score: number, total: number) => void;
  onRateFlashcard: (cardId: string, rating: FlashcardRating) => void;
  onSaveDrillAnswer: (questionId: string, answer: string) => void;
  onToggleDrillComplete: (questionId: string, completed: boolean) => void;
  onToggleDrillRubric: (questionId: string, index: number) => void;
  onRecordScenario: (scenarioId: string, selectedIndex: number, correct: boolean) => void;
}

export function SyllabusView({
  progress,
  learnerMode,
  instructorLanguage,
  focusedElementId,
  onClearFocus,
  onToggleSubTopic,
  onSetConfidence,
  onRecordQuiz,
  onRateFlashcard,
  onSaveDrillAnswer,
  onToggleDrillComplete,
  onToggleDrillRubric,
  onRecordScenario,
}: SyllabusViewProps) {
  const [unitFilter, setUnitFilter] = useState<'ALL' | UnitCode>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedElementId, setExpandedElementId] = useState<string>(
    focusedElementId ?? 'el-1'
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (focusedElementId) {
      setExpandedElementId(focusedElementId);
      setUnitFilter('ALL');
      setSearchQuery('');
      const timer = setTimeout(() => {
        const el = document.getElementById(`element-card-${focusedElementId}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        onClearFocus();
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [focusedElementId, onClearFocus]);

  const filteredElements = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYLLABUS_ELEMENTS.filter((el) => {
      if (unitFilter !== 'ALL' && el.unit !== unitFilter) return false;
      if (!q) return true;
      return (
        el.title.toLowerCase().includes(q) ||
        `element ${el.number}`.includes(q) ||
        el.subTopics.some(
          (st) =>
            st.title.toLowerCase().includes(q) ||
            st.beginnerExplanation.toLowerCase().includes(q) ||
            st.proDefinition.toLowerCase().includes(q) ||
            st.proKeyPoints.some((p) => p.toLowerCase().includes(q))
        )
      );
    });
  }, [unitFilter, searchQuery]);

  const handleSubmitQuiz = (elementId: string) => {
    const element = SYLLABUS_ELEMENTS.find((e) => e.id === elementId);
    if (!element) return;
    let score = 0;
    element.quickCheck.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) score += 1;
    });
    setQuizSubmitted((prev) => ({ ...prev, [elementId]: true }));
    onRecordQuiz(elementId, score, element.quickCheck.length);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
        <div
          role="tablist"
          aria-label="Filter syllabus by unit"
          className="inline-flex items-center rounded-lg bg-slate-100 p-1 border border-slate-200 self-start"
        >
          {(
            [
              { id: 'ALL', label: 'All (1–11)' },
              { id: 'GIC1', label: 'GIC1 / IG1 (1–4)' },
              { id: 'GIC2', label: 'GIC2 / IG2 (5–11)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={unitFilter === tab.id}
              onClick={() => setUnitFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                unitFilter === tab.id
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-md">
          <Search
            className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search noise, PTW, ILO C155, asbestos, LOTO..."
            aria-label="Search syllabus topics"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:outline-none"
          />
        </div>
      </div>

      {/* Mode Info Banner */}
      <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2 px-1">
        <span className="font-semibold text-[#0F172A]">
          4-Stage Mastery Engine · {learnerMode === 'beginner' ? 'Beginner / Non-Technical Mode' : 'Exam Pro Mode'}
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Inside every sub-topic: Explainer → Flashcards → RRC Study Questions → Mini-Scenario Spotter
        </span>
      </div>

      {/* Elements Accordion List */}
      {filteredElements.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-medium text-[#0F172A]">No syllabus topics matched “{searchQuery}”.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setUnitFilter('ALL');
            }}
            className="mt-3 text-xs font-semibold text-[#0284C7] hover:underline cursor-pointer"
          >
            Reset search & filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredElements.map((el) => {
            const isExpanded = expandedElementId === el.id;
            const completedInEl = el.subTopics.filter((s) =>
              progress.completedSubTopics.includes(s.id)
            ).length;
            const totalInEl = el.subTopics.length;
            const pct = Math.round((completedInEl / totalInEl) * 100);
            const confidence = progress.elementConfidence[el.id] ?? 'none';
            const savedQuiz = progress.quizScores[el.id];

            return (
              <article
                key={el.id}
                id={`element-card-${el.id}`}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden scroll-mt-20"
              >
                <button
                  type="button"
                  onClick={() => setExpandedElementId(isExpanded ? '' : el.id)}
                  aria-expanded={isExpanded}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
                      <span className="font-mono font-semibold text-[#0284C7]">
                        {el.unit} · Element {el.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{el.examWeightLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">~{el.estimatedMinutes} min</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A]">
                      {el.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed max-w-3xl">
                      {learnerMode === 'beginner' ? el.summaryBeginner : el.summaryPro}
                    </p>
                  </div>

                  <div className="flex flex-col items-end shrink-0 gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold tabular-nums text-[#0F172A]">
                        {completedInEl}/{totalInEl}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-5 w-5 text-slate-400" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-slate-400" aria-hidden="true" />
                      )}
                    </div>
                    <div className="w-20 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${pct === 100 ? 'bg-emerald-600' : 'bg-[#0284C7]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-slate-200 px-5 sm:px-6 pb-6 pt-5 space-y-6">
                    {/* Confidence Selector */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                      <div className="text-xs font-medium text-slate-600">
                        Rate your confidence on Element {el.number}:
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(
                          [
                            { id: 'low', label: 'Needs Review' },
                            { id: 'medium', label: 'Developing' },
                            { id: 'high', label: 'Exam-Ready' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onSetConfidence(el.id, opt.id)}
                            className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                              confidence === opt.id
                                ? opt.id === 'high'
                                  ? 'border-emerald-600 bg-emerald-600 text-white'
                                  : opt.id === 'medium'
                                  ? 'border-[#0284C7] bg-[#0284C7] text-white'
                                  : 'border-amber-600 bg-amber-600 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {ROMAN_URDU_ELEMENTS[el.id] && (
                      <MentorNoteBox
                        language={instructorLanguage}
                        title={`Ustad / HSE Mentor Overview (Roman Urdu) · Element ${el.number}`}
                        note={ROMAN_URDU_ELEMENTS[el.id]}
                      />
                    )}

                    {el.diagramType && (
                      <InteractiveDiagram type={el.diagramType} learnerMode={learnerMode} />
                    )}

                    {/* Sub-Topics with 4-Stage Mastery Engine */}
                    <div className="divide-y divide-slate-200">
                      {el.subTopics.map((st) => {
                        const isDone = progress.completedSubTopics.includes(st.id);
                        return (
                          <div key={st.id} className="py-6 first:pt-1 last:pb-1">
                            <button
                              type="button"
                              onClick={() => onToggleSubTopic(st.id)}
                              className="flex items-start gap-3 text-left group cursor-pointer"
                              aria-pressed={isDone}
                            >
                              {isDone ? (
                                <CheckCircle2
                                  className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5"
                                  aria-label="Marked complete"
                                />
                              ) : (
                                <Circle
                                  className="h-5 w-5 text-slate-300 group-hover:text-[#0284C7] shrink-0 mt-0.5"
                                  aria-label="Mark complete"
                                />
                              )}
                              <div>
                                <div className="text-xs font-mono text-slate-500 tabular-nums">
                                  Sub-topic {st.code}
                                  {isDone ? ' · Marked Complete' : ' · Click check to mark complete'}
                                </div>
                                <h4 className="font-display text-base font-bold text-[#0F172A] mt-0.5">
                                  {st.title}
                                </h4>
                              </div>
                            </button>

                            <SubTopicMasteryPanel
                              subTopic={st}
                              learnerMode={learnerMode}
                              instructorLanguage={instructorLanguage}
                              progress={progress}
                              onRateFlashcard={onRateFlashcard}
                              onSaveDrillAnswer={onSaveDrillAnswer}
                              onToggleDrillComplete={onToggleDrillComplete}
                              onToggleDrillRubric={onToggleDrillRubric}
                              onRecordScenario={onRecordScenario}
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Per-Element Quick Self-Check */}
                    {el.quickCheck.length > 0 && (
                      <div className="rounded-lg bg-slate-50 p-5 border border-slate-200">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <div className="flex items-center gap-2">
                            <HelpCircle className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                            <h4 className="font-display text-sm font-bold text-[#0F172A]">
                              End-of-Element Check · Element {el.number}
                            </h4>
                          </div>
                          {savedQuiz && (
                            <span className="font-mono text-xs tabular-nums text-slate-600">
                              Last score: {savedQuiz.score}/{savedQuiz.total}
                            </span>
                          )}
                        </div>

                        <div className="space-y-5">
                          {el.quickCheck.map((q, qIdx) => {
                            const picked = quizAnswers[q.id];
                            const submitted = quizSubmitted[el.id];
                            return (
                              <div key={q.id} className="space-y-2.5">
                                <p className="text-sm font-medium text-[#0F172A]">
                                  {qIdx + 1}. {q.question}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {q.options.map((opt, idx) => {
                                    const isSelected = picked === idx;
                                    const isCorrect = idx === q.correctIndex;
                                    let style = 'border-slate-200 bg-white text-slate-700 hover:border-sky-300';
                                    if (submitted) {
                                      if (isCorrect) style = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-medium';
                                      else if (isSelected && !isCorrect) style = 'border-red-500 bg-red-50 text-red-900';
                                    } else if (isSelected) {
                                      style = 'border-[#0284C7] bg-sky-50 text-[#0F172A] font-medium';
                                    }
                                    return (
                                      <button
                                        key={opt}
                                        type="button"
                                        onClick={() => {
                                          if (!submitted) {
                                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }));
                                          }
                                        }}
                                        className={`rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${style}`}
                                      >
                                        {opt}
                                      </button>
                                    );
                                  })}
                                </div>
                                {submitted && (
                                  <div className="space-y-2">
                                    <p
                                      className={`text-xs leading-relaxed ${
                                        picked === q.correctIndex ? 'text-emerald-700' : 'text-red-700'
                                      }`}
                                    >
                                      {picked === q.correctIndex
                                        ? learnerMode === 'beginner'
                                          ? q.beginnerFeedback
                                          : q.proFeedback
                                        : `Not quite. Correct answer: "${q.options[q.correctIndex]}". ${
                                            learnerMode === 'beginner' ? q.beginnerFeedback : q.proFeedback
                                          }`}
                                    </p>
                                    {ROMAN_URDU_ELEMENTS[el.id] && (
                                      <MentorNoteBox
                                        language={instructorLanguage}
                                        title={`Ustad Check Note (Roman Urdu) · Q${qIdx + 1}`}
                                        note={
                                          picked === q.correctIndex
                                            ? `Shabash! Bilkul sahi jawab chuna. ${ROMAN_URDU_ELEMENTS[el.id]}`
                                            : `Koi baat nahi — sahih jawab "${q.options[q.correctIndex]}" hai. ${ROMAN_URDU_ELEMENTS[el.id]}`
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

                        <div className="mt-5 flex items-center gap-3">
                          {!quizSubmitted[el.id] ? (
                            <button
                              type="button"
                              onClick={() => handleSubmitQuiz(el.id)}
                              disabled={el.quickCheck.some((q) => quizAnswers[q.id] === undefined)}
                              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A8A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            >
                              Check Answers
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setQuizSubmitted((prev) => ({ ...prev, [el.id]: false }));
                                setQuizAnswers((prev) => {
                                  const next = { ...prev };
                                  el.quickCheck.forEach((q) => delete next[q.id]);
                                  return next;
                                });
                              }}
                              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
                            >
                              Retake Check
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
