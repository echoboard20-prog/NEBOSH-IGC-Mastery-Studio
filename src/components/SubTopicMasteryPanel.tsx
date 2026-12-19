import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  Layers,
  Lightbulb,
  PenTool,
  RotateCw,
  Scale,
  Square,
  XCircle,
} from 'lucide-react';
import { getMasteryPack } from '../data/masteryData';
import { ROMAN_URDU_SUBTOPICS } from '../data/romanUrduMentorData';
import { evaluateStudyQuestionLocal } from '../services/localGraderService';
import { MentorNoteBox } from './MentorNoteBox';
import type {
  AppProgressState,
  FlashcardRating,
  InstructorLanguage,
  LearnerMode,
  SubTopic,
} from '../types';

type StageTab = 'explainer' | 'flashcards' | 'drills' | 'scenario';

interface SubTopicMasteryPanelProps {
  subTopic: SubTopic;
  learnerMode: LearnerMode;
  instructorLanguage: InstructorLanguage;
  progress: AppProgressState;
  onRateFlashcard: (cardId: string, rating: FlashcardRating) => void;
  onSaveDrillAnswer: (questionId: string, answer: string) => void;
  onToggleDrillComplete: (questionId: string, completed: boolean) => void;
  onToggleDrillRubric: (questionId: string, index: number) => void;
  onRecordScenario: (scenarioId: string, selectedIndex: number, correct: boolean) => void;
}

export function SubTopicMasteryPanel({
  subTopic,
  learnerMode,
  instructorLanguage,
  progress,
  onRateFlashcard,
  onSaveDrillAnswer,
  onToggleDrillComplete,
  onToggleDrillRubric,
  onRecordScenario,
}: SubTopicMasteryPanelProps) {
  const pack = getMasteryPack(subTopic.id);
  const mentorNote = ROMAN_URDU_SUBTOPICS[subTopic.id];
  const [activeTab, setActiveTab] = useState<StageTab>('explainer');

  // Flashcard deck state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Study drill reveal states
  const [revealedDrills, setRevealedDrills] = useState<Record<string, boolean>>({});

  const masteredCardsInTopic = pack.flashcards.filter(
    (c) => progress.flashcardRatings[c.id] === 'mastered'
  ).length;
  const completedDrillsInTopic = pack.studyQuestions.filter((q) =>
    progress.studyDrillCompleted.includes(q.id)
  ).length;
  const correctScenariosInTopic = pack.scenarios.filter(
    (s) => progress.scenarioSpotterResults[s.id]?.correct
  ).length;

  const currentCard = pack.flashcards[cardIndex] ?? pack.flashcards[0];
  const currentCardRating = currentCard ? progress.flashcardRatings[currentCard.id] : undefined;

  const handleSelectTab = (tab: StageTab) => {
    setActiveTab(tab);
    setFlipped(false);
  };

  const handleNextCard = () => {
    setFlipped(false);
    setCardIndex((prev) => (prev + 1) % pack.flashcards.length);
  };

  const handlePrevCard = () => {
    setFlipped(false);
    setCardIndex((prev) => (prev - 1 + pack.flashcards.length) % pack.flashcards.length);
  };

  return (
    <div className="mt-4 sm:pl-8 space-y-4">
      {/* 4-Stage Tab Strip */}
      <div
        role="tablist"
        aria-label={`4-Stage Mastery Tabs for ${subTopic.code}`}
        className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 border border-slate-200"
      >
        {(
          [
            {
              id: 'explainer' as const,
              label: '1. Explainer',
              icon: BookOpen,
              count: null,
            },
            {
              id: 'flashcards' as const,
              label: '2. Flashcards',
              icon: Layers,
              count: `${masteredCardsInTopic}/${pack.flashcards.length}`,
            },
            {
              id: 'drills' as const,
              label: '3. Study Questions',
              icon: PenTool,
              count: `${completedDrillsInTopic}/${pack.studyQuestions.length}`,
            },
            {
              id: 'scenario' as const,
              label: '4. Scenario Spotter',
              icon: Compass,
              count: `${correctScenariosInTopic}/${pack.scenarios.length}`,
            },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#0284C7]' : 'text-slate-400'}`}
                aria-hidden="true"
              />
              <span>{tab.label}</span>
              {tab.count && (
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#0284C7]' : 'text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: PLAIN-ENGLISH VISUAL EXPLAINER */}
      {activeTab === 'explainer' && (
        <div className="space-y-4">
          {learnerMode === 'beginner' ? (
            <>
              <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">
                {subTopic.beginnerExplanation}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-sky-50/80 rounded-lg border border-sky-100 p-4 text-sm text-slate-700">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0369A1] mb-1.5">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    Real-World Workplace Analogy
                  </div>
                  <p className="leading-relaxed">{subTopic.beginnerAnalogy}</p>
                </div>
                <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 text-sm text-slate-700">
                  <div className="text-xs font-semibold text-[#0F172A] mb-1.5">
                    Step-by-Step Exam Hint
                  </div>
                  <p className="leading-relaxed">{subTopic.beginnerHint}</p>
                </div>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-slate-800 leading-relaxed font-medium max-w-3xl">
                {subTopic.proDefinition}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <Scale className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                <span className="font-semibold text-[#1E3A8A]">Statutory & Standard References:</span>
                <span>{subTopic.legalRefs.join(' · ')}</span>
              </div>
            </>
          )}

          {/* Crisp Exam Key Points Summary Box */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#0F172A]">Exam Key Points Summary</div>
              <span className="text-xs text-[#0284C7] font-medium">
                {subTopic.examCommandTip}
              </span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5">
              {subTopic.proKeyPoints.map((pt) => (
                <li key={pt} className="leading-relaxed">
                  {pt}
                </li>
              ))}
            </ul>
          </div>

          {subTopic.keyLimits && subTopic.keyLimits.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              {subTopic.keyLimits.map((lim) => (
                <div
                  key={lim.label}
                  className="rounded-lg bg-slate-50 px-3.5 py-2.5 border border-slate-200"
                >
                  <div className="text-xs text-slate-500">{lim.label}</div>
                  <div className="font-mono text-sm font-bold tabular-nums text-[#0F172A] mt-0.5">
                    {lim.value}
                  </div>
                  {lim.note && (
                    <div className="text-xs text-slate-500 mt-0.5">{lim.note}</div>
                  )}
                </div>
              ))}
            </div>
          )}
          {mentorNote && (
            <MentorNoteBox
              language={instructorLanguage}
              title={`Ustad / HSE Mentor Note (Roman Urdu) · ${subTopic.code}`}
              note={mentorNote.explainerNote}
            />
          )}
        </div>
      )}

      {/* TAB 2: INTERACTIVE FLASHCARDS & MEMORY TRIGGERS */}
      {activeTab === 'flashcards' && currentCard && (
        <div className="space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Card <strong className="font-mono tabular-nums text-[#0F172A]">{cardIndex + 1}</strong> of{' '}
              <span className="font-mono tabular-nums">{pack.flashcards.length}</span> · {currentCard.category}
            </span>
            <span className="font-mono tabular-nums">
              {masteredCardsInTopic} mastered
            </span>
          </div>

          {!flipped && mentorNote && (
            <MentorNoteBox
              language={instructorLanguage}
              title={`Ustad Flashcard Hint (Roman Urdu) · ${subTopic.code}`}
              note="Card click karke jawab aur Roman Urdu shortcut dekhein — official English keyword lazmi yaad rakhein."
              compact
            />
          )}

          {/* Flip Card Surface */}
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-pressed={flipped}
            className={`w-full rounded-xl border p-6 text-left min-h-[170px] flex flex-col justify-between transition-all duration-150 cursor-pointer ${
              flipped
                ? 'border-[#0284C7] bg-sky-50/70'
                : 'border-slate-300 bg-white hover:border-[#0284C7]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs font-semibold">
              <span className={flipped ? 'text-[#0369A1]' : 'text-slate-500'}>
                {flipped ? 'Answer & Memory Trigger' : 'Question Prompt'}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                {flipped ? 'Click to flip back' : 'Click to reveal answer'}
              </span>
            </div>

            <div className="my-4">
              {!flipped ? (
                <p className="font-display text-base sm:text-lg font-bold text-[#0F172A] leading-snug">
                  {currentCard.front}
                </p>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm sm:text-base font-medium text-[#0F172A] leading-relaxed">
                    {currentCard.back}
                  </p>
                  <div className="rounded-lg bg-white border border-sky-200 px-3.5 py-2.5 text-xs text-[#0369A1]">
                    <strong>Memory Trigger:</strong> {currentCard.memoryTrigger}
                  </div>
                  {mentorNote && (
                    <MentorNoteBox
                      language={instructorLanguage}
                      title="Ustad Flashcard Shortcut (Roman Urdu)"
                      note={mentorNote.flashcardTip}
                      compact
                    />
                  )}
                </div>
              )}
            </div>

            <div className="text-xs text-slate-400">
              {currentCardRating === 'mastered'
                ? 'Rated: Mastered'
                : currentCardRating === 'practice'
                ? 'Rated: Need Practice'
                : 'Not rated yet'}
            </div>
          </button>

          {/* Controls & Rating Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevCard}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Prev
              </button>
              <button
                type="button"
                onClick={handleNextCard}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onRateFlashcard(currentCard.id, 'practice')}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  currentCardRating === 'practice'
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100'
                }`}
              >
                Need Practice
              </button>
              <button
                type="button"
                onClick={() => {
                  onRateFlashcard(currentCard.id, 'mastered');
                  if (cardIndex < pack.flashcards.length - 1) {
                    setFlipped(false);
                    setCardIndex(cardIndex + 1);
                  }
                }}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  currentCardRating === 'mastered'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                Mastered
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: RRC TEXTBOOK STUDY QUESTIONS TRAINER */}
      {activeTab === 'drills' && (
        <div className="space-y-5 max-w-3xl">
          <div className="text-xs text-slate-600">
            Write your bullet-point answer first, then reveal the RRC model answer and tick each rubric point you matched.
          </div>
          {mentorNote && (
            <MentorNoteBox
              language={instructorLanguage}
              title={`Ustad Study Question Tip (Roman Urdu) · ${subTopic.code}`}
              note={mentorNote.rubricTip}
              compact
            />
          )}
          {pack.studyQuestions.map((sq, idx) => {
            const answer = progress.studyDrillAnswers[sq.id] ?? '';
            const revealed = Boolean(revealedDrills[sq.id]);
            const ticked = progress.studyDrillRubrics[sq.id] ?? [];
            const isCompleted = progress.studyDrillCompleted.includes(sq.id);

            return (
              <div
                key={sq.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-xs font-semibold text-[#0284C7]">
                    Question {idx + 1} · {sq.commandWord} ({sq.marks} marks)
                  </div>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Completed ({ticked.length}/{sq.rubricPoints.length} pts)
                    </span>
                  )}
                </div>

                <p className="text-sm font-semibold text-[#0F172A] leading-relaxed">
                  {sq.question}
                </p>

                <textarea
                  rows={3}
                  value={answer}
                  onChange={(e) => onSaveDrillAnswer(sq.id, e.target.value)}
                  placeholder="Type your bullet-point answer here before revealing the model answer..."
                  aria-label={`Your answer for question ${idx + 1}`}
                  className="w-full rounded-lg border border-slate-300 bg-slate-50/60 p-3 text-sm text-[#0F172A] focus:bg-white focus:border-[#0284C7] focus:outline-none"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const nextReveal = !revealed;
                      setRevealedDrills((prev) => ({ ...prev, [sq.id]: nextReveal }));
                      if (nextReveal && !isCompleted) {
                        onToggleDrillComplete(sq.id, true);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A] cursor-pointer whitespace-nowrap"
                  >
                    {revealed ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Hide Model Answer & Rubric
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Check My Answer & View Model Rubric
                      </>
                    )}
                  </button>

                  {answer.trim().length > 0 && (
                    <span className="text-xs text-slate-400">Draft auto-saved</span>
                  )}
                </div>

                {revealed && (() => {
                  const localEval = evaluateStudyQuestionLocal(sq, answer, subTopic.id);
                  return (
                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      {/* Instant Offline Concept Coverage Score */}
                      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-[#0F172A]">
                            Instant Local Rubric Check (Zero-API)
                          </span>
                          <span
                            className={`font-mono font-bold tabular-nums ${
                              localEval.coveragePct >= 75
                                ? 'text-emerald-700'
                                : localEval.coveragePct >= 40
                                ? 'text-[#0284C7]'
                                : 'text-amber-700'
                            }`}
                          >
                            {localEval.matchedIndices.length}/{sq.rubricPoints.length} concepts matched ({localEval.coveragePct}%) · ~{localEval.estimatedMarks}/{sq.marks} marks
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              localEval.coveragePct >= 75
                                ? 'bg-emerald-600'
                                : localEval.coveragePct >= 40
                                ? 'bg-[#0284C7]'
                                : 'bg-amber-500'
                            }`}
                            style={{ width: `${localEval.coveragePct}%` }}
                          />
                        </div>
                      </div>

                      <div className="rounded-lg bg-sky-50/70 p-3.5 text-sm text-slate-800 leading-relaxed">
                        <div className="text-xs font-bold text-[#0369A1] mb-1">
                          Distinction-Level English Model Answer
                        </div>
                        {sq.modelAnswer}
                      </div>

                      <div className="space-y-1">
                        <div className="text-xs font-semibold text-[#0F172A] mb-1">
                          Point-by-Point NEBOSH Marking Scheme (auto-detected + tick manually):
                        </div>
                        {sq.rubricPoints.map((pt, rIdx) => {
                          const checked = ticked.includes(rIdx);
                          const autoHit = localEval.matchedIndices.includes(rIdx);
                          return (
                            <button
                              key={pt}
                              type="button"
                              onClick={() => onToggleDrillRubric(sq.id, rIdx)}
                              className={`w-full py-1.5 text-left flex items-start gap-2 rounded px-2 cursor-pointer transition-colors ${
                                autoHit ? 'bg-emerald-50/70 hover:bg-emerald-50' : 'hover:bg-slate-50'
                              }`}
                            >
                              {checked || autoHit ? (
                                <CheckSquare
                                  className={`h-4 w-4 shrink-0 mt-0.5 ${
                                    checked ? 'text-emerald-600' : 'text-sky-600'
                                  }`}
                                />
                              ) : (
                                <Square className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                              )}
                              <span
                                className={`text-xs sm:text-sm flex-1 ${
                                  checked || autoHit ? 'text-[#0F172A] font-medium' : 'text-slate-600'
                                }`}
                              >
                                {pt}
                              </span>
                              {autoHit && (
                                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 shrink-0 mt-0.5">
                                  Matched
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <MentorNoteBox
                        language={instructorLanguage}
                        title="Ustad / HSE Mentor Feedback (Roman Urdu)"
                        note={localEval.romanUrduFeedback}
                        compact
                      />
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: MINI-SCENARIO SPOTTER (FRESHER BRIDGE) */}
      {activeTab === 'scenario' && (
        <div className="space-y-5 max-w-3xl">
          {mentorNote && (
            <MentorNoteBox
              language={instructorLanguage}
              title={`Ustad Spotter Tip (Roman Urdu) · ${subTopic.code}`}
              note="Scenario ko ghaur se parhein, phir sahi option chunein — neeche Ustad ki Roman Urdu explanation khud aa jayegi."
              compact
            />
          )}
          {pack.scenarios.map((sc) => {
            const result = progress.scenarioSpotterResults[sc.id];
            const picked = result?.selectedIndex;

            return (
              <div
                key={sc.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#0284C7]">
                    Workplace Spotter · {sc.siteType}
                  </span>
                  {result && (
                    <span
                      className={`font-semibold ${
                        result.correct ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {result.correct ? 'Correctly Spotted' : 'Try Reviewing Explanation'}
                    </span>
                  )}
                </div>

                <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                  {sc.scenarioLines.map((line) => (
                    <p key={line} className="text-sm text-slate-800 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>

                <p className="text-sm font-bold text-[#0F172A]">{sc.question}</p>

                <div className="space-y-2">
                  {sc.options.map((opt, oIdx) => {
                    const isPicked = picked === oIdx;
                    const isCorrect = oIdx === sc.correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-700 hover:border-[#0284C7] hover:bg-sky-50/40';
                    if (result !== undefined) {
                      if (isCorrect) {
                        cls = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-medium';
                      } else if (isPicked && !isCorrect) {
                        cls = 'border-red-500 bg-red-50 text-red-950';
                      } else {
                        cls = 'border-slate-200 bg-slate-50/70 text-slate-600';
                      }
                    }

                    return (
                      <div key={opt} className="space-y-1">
                        <button
                          type="button"
                          onClick={() => onRecordScenario(sc.id, oIdx, oIdx === sc.correctIndex)}
                          className={`w-full rounded-lg border px-4 py-3 text-left text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${cls}`}
                        >
                          {result !== undefined && isCorrect && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          )}
                          {result !== undefined && isPicked && !isCorrect && (
                            <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                          )}
                          <span className="leading-relaxed">{opt}</span>
                        </button>
                        {result !== undefined && !isCorrect && sc.whyWrong[oIdx] && (
                          <p className="text-xs text-slate-500 pl-3">
                            Why wrong: {sc.whyWrong[oIdx]}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {result !== undefined && (
                  <div className="space-y-2.5">
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                      <strong>Why the correct answer wins:</strong> {sc.whyCorrect}
                    </div>
                    {mentorNote && (
                      <MentorNoteBox
                        language={instructorLanguage}
                        title="Ustad / HSE Mentor Explanation (Roman Urdu)"
                        note={
                          result.correct
                            ? `Bilkul sahi! ${mentorNote.explainerNote}`
                            : `Ghabrayein nahi — galti se hi seekhte hain. ${mentorNote.explainerNote}`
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
}
