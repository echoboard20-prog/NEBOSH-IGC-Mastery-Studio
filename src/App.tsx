import { useCallback, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { ExamSimulator } from './components/ExamSimulator';
import { Header } from './components/Header';
import { HeroLandingPage } from './components/HeroLandingPage';
import { RiskAssessmentBuilder } from './components/RiskAssessmentBuilder';
import { SettingsStatsModal } from './components/SettingsStatsModal';
import { Sidebar } from './components/Sidebar';
import { SyllabusView } from './components/SyllabusView';
import { TrainingHistoryModal } from './components/TrainingHistoryModal';
import { VaultView } from './components/VaultView';
import { VideoCourseModule } from './components/VideoCourseModule';
import { computeReadinessMetrics } from './data/masteryData';
import {
  addCustomExamScenario,
  deleteCustomExamScenario,
  deleteRiskAssessment,
  isPasscodeUnlocked,
  loadProgress,
  recordQuizScore,
  recordScenarioSpotter,
  resetAllProgress,
  saveProgress,
  saveRiskAssessment,
  saveStudyDrillAnswer,
  setElementConfidence,
  setFlashcardRating,
  setPasscodeUnlocked,
  toggleStudyDrillCompleted,
  toggleStudyDrillRubricPoint,
  toggleSubTopicComplete,
  toggleWatchedVideoChapter,
  updateExamAttempt,
  updateInstructorLanguage,
  updateLearnerMode,
  updateVideoBookmark,
  updateVideoStudyNotes,
} from './services/storageService';
import type {
  AppProgressState,
  ConfidenceLevel,
  ExamAttemptState,
  ExamScenario,
  FlashcardRating,
  InstructorLanguage,
  LearnerMode,
  NavTab,
  RiskAssessmentDoc,
} from './types';

export default function App() {
  const [progress, setProgress] = useState<AppProgressState>(() => loadProgress());
  const [unlocked, setUnlocked] = useState<boolean>(() => isPasscodeUnlocked());
  const [viewingWelcome, setViewingWelcome] = useState<boolean>(() => !isPasscodeUnlocked());

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusedElementId, setFocusedElementId] = useState<string | null>(null);
  const [resumeExamScenarioId, setResumeExamScenarioId] = useState<string | null>(null);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const instructorLanguage: InstructorLanguage = progress.instructorLanguage ?? 'en';

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 4500);
  }, []);

  const readiness = computeReadinessMetrics(progress);

  const handleUnlockSuccess = () => {
    setPasscodeUnlocked(true);
    setUnlocked(true);
    setViewingWelcome(false);
    setActiveTab('dashboard');
    showToast('Welcome to NEBOSH IGC Mastery Studio! Full access is unlocked on this browser.');
  };

  const handleLockAndReturnWelcome = () => {
    setPasscodeUnlocked(false);
    setUnlocked(false);
    setSettingsModalOpen(false);
    setViewingWelcome(true);
  };

  const handleChangeMode = (mode: LearnerMode) => {
    setProgress((prev) => updateLearnerMode(prev, mode));
  };

  const handleChangeLanguage = (language: InstructorLanguage) => {
    setProgress((prev) => updateInstructorLanguage(prev, language));
  };

  const handleToggleSubTopic = (subTopicId: string) => {
    setProgress((prev) => toggleSubTopicComplete(prev, subTopicId));
  };

  const handleSetConfidence = (elementId: string, level: ConfidenceLevel) => {
    setProgress((prev) => setElementConfidence(prev, elementId, level));
  };

  const handleRecordQuiz = (elementId: string, score: number, total: number) => {
    setProgress((prev) => recordQuizScore(prev, elementId, score, total));
  };

  const handleRateFlashcard = (cardId: string, rating: FlashcardRating) => {
    setProgress((prev) => setFlashcardRating(prev, cardId, rating));
  };

  const handleSaveDrillAnswer = (questionId: string, answer: string) => {
    setProgress((prev) => saveStudyDrillAnswer(prev, questionId, answer));
  };

  const handleToggleDrillComplete = (questionId: string, completed: boolean) => {
    setProgress((prev) => toggleStudyDrillCompleted(prev, questionId, completed));
  };

  const handleToggleDrillRubric = (questionId: string, index: number) => {
    setProgress((prev) => toggleStudyDrillRubricPoint(prev, questionId, index));
  };

  const handleRecordScenario = (scenarioId: string, selectedIndex: number, correct: boolean) => {
    setProgress((prev) => recordScenarioSpotter(prev, scenarioId, selectedIndex, correct));
  };

  const handleSaveAttempt = (scenarioId: string, attempt: ExamAttemptState) => {
    setProgress((prev) => updateExamAttempt(prev, scenarioId, attempt));
  };

  const handleAddCustomScenario = (scenario: ExamScenario) => {
    setProgress((prev) => addCustomExamScenario(prev, scenario));
  };

  const handleDeleteCustomScenario = (scenarioId: string) => {
    setProgress((prev) => deleteCustomExamScenario(prev, scenarioId));
  };

  const handleToggleWatchedChapter = (chapterId: string) => {
    setProgress((prev) => toggleWatchedVideoChapter(prev, chapterId));
  };

  const handleUpdateVideoBookmark = (timestamp: string) => {
    setProgress((prev) => updateVideoBookmark(prev, timestamp));
  };

  const handleUpdateVideoNotes = (notes: string) => {
    setProgress((prev) => updateVideoStudyNotes(prev, notes));
  };

  const handleSaveRiskDoc = (doc: RiskAssessmentDoc) => {
    setProgress((prev) => saveRiskAssessment(prev, doc));
  };

  const handleDeleteRiskDoc = (docId: string) => {
    setProgress((prev) => deleteRiskAssessment(prev, docId));
  };

  const handleSelectRiskDoc = (docId: string) => {
    setProgress((prev) => {
      const next = { ...prev, activeRiskDocId: docId };
      saveProgress(next);
      return next;
    });
  };

  const handleImportProgress = (imported: AppProgressState) => {
    setProgress(imported);
    showToast('Backup restored successfully!');
  };

  const handleResetProgress = () => {
    const fresh = resetAllProgress();
    setProgress(fresh);
    showToast('Study progress reset to defaults.');
  };

  const handleJumpToElement = (elementId: string) => {
    setFocusedElementId(elementId);
    setActiveTab('syllabus');
  };

  const handleResumeExam = (scenarioId: string) => {
    setResumeExamScenarioId(scenarioId);
    setActiveTab('exam');
  };

  const handleResumeIg2 = (docId: string) => {
    handleSelectRiskDoc(docId);
    setActiveTab('risk');
  };

  // Show Marketing Hero Landing Page (locked OR intentionally revisited)
  if (!unlocked || viewingWelcome) {
    return (
      <HeroLandingPage
        alreadyUnlocked={unlocked}
        onUnlockSuccess={handleUnlockSuccess}
        onReturnToStudio={() => setViewingWelcome(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        completionPercent={readiness.overallReadinessPct}
        completedCount={readiness.subTopicsDone}
        totalSubTopics={readiness.subTopicsTotal}
        onOpenHistory={() => setHistoryModalOpen(true)}
        onOpenSettings={() => setSettingsModalOpen(true)}
        onViewWelcome={() => setViewingWelcome(true)}
      />

      <div className="lg:pl-[264px] flex min-h-screen flex-col">
        <Header
          activeTab={activeTab}
          learnerMode={progress.learnerMode}
          instructorLanguage={instructorLanguage}
          onChangeMode={handleChangeMode}
          onChangeLanguage={handleChangeLanguage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSettings={() => setSettingsModalOpen(true)}
        />

        {instructorLanguage === 'roman-urdu' && (
          <div className="no-print border-b border-sky-200 bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#0284C7] px-4 sm:px-6 lg:px-8 py-1.5 text-[11px] sm:text-xs text-white flex flex-wrap items-center justify-between gap-2">
            <span className="font-medium">
              <strong className="text-sky-200">Roman Urdu Mentor: ON</strong> — Official NEBOSH terms English mein rahenge, aur har screen par Ustad guide note show hoga.
            </span>
            <button
              type="button"
              onClick={() => handleChangeLanguage('en')}
              className="rounded border border-white/30 bg-white/10 hover:bg-white/20 px-2 py-0.5 text-[11px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Switch to English Only
            </button>
          </div>
        )}

        {toastMessage && (
          <div className="no-print fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-emerald-200 bg-white shadow-lg px-4 py-3 text-xs text-[#0F172A] flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="flex-1 leading-snug">{toastMessage}</p>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-[1360px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              progress={progress}
              learnerMode={progress.learnerMode}
              instructorLanguage={instructorLanguage}
              onNavigate={setActiveTab}
              onJumpToElement={handleJumpToElement}
              onOpenHistory={() => setHistoryModalOpen(true)}
            />
          )}

          {activeTab === 'syllabus' && (
            <SyllabusView
              progress={progress}
              learnerMode={progress.learnerMode}
              instructorLanguage={instructorLanguage}
              focusedElementId={focusedElementId}
              onClearFocus={() => setFocusedElementId(null)}
              onToggleSubTopic={handleToggleSubTopic}
              onSetConfidence={handleSetConfidence}
              onRecordQuiz={handleRecordQuiz}
              onRateFlashcard={handleRateFlashcard}
              onSaveDrillAnswer={handleSaveDrillAnswer}
              onToggleDrillComplete={handleToggleDrillComplete}
              onToggleDrillRubric={handleToggleDrillRubric}
              onRecordScenario={handleRecordScenario}
            />
          )}

          {activeTab === 'video' && (
            <VideoCourseModule
              progress={progress}
              learnerMode={progress.learnerMode}
              instructorLanguage={instructorLanguage}
              onToggleWatchedChapter={handleToggleWatchedChapter}
              onUpdateBookmark={handleUpdateVideoBookmark}
              onUpdateNotes={handleUpdateVideoNotes}
              onJumpToElement={handleJumpToElement}
            />
          )}

          {activeTab === 'exam' && (
            <ExamSimulator
              progress={progress}
              learnerMode={progress.learnerMode}
              instructorLanguage={instructorLanguage}
              initialScenarioId={resumeExamScenarioId}
              onClearInitialScenario={() => setResumeExamScenarioId(null)}
              onSaveAttempt={handleSaveAttempt}
              onAddCustomScenario={handleAddCustomScenario}
              onDeleteCustomScenario={handleDeleteCustomScenario}
            />
          )}

          {activeTab === 'risk' && (
            <RiskAssessmentBuilder
              progress={progress}
              learnerMode={progress.learnerMode}
              instructorLanguage={instructorLanguage}
              onSaveDoc={handleSaveRiskDoc}
              onDeleteDoc={handleDeleteRiskDoc}
              onSelectDoc={handleSelectRiskDoc}
            />
          )}

          {activeTab === 'vault' && (
            <VaultView
              learnerMode={progress.learnerMode}
              instructorLanguage={instructorLanguage}
            />
          )}
        </main>
      </div>

      <TrainingHistoryModal
        open={historyModalOpen}
        onClose={() => setHistoryModalOpen(false)}
        progress={progress}
        instructorLanguage={instructorLanguage}
        onJumpToElement={handleJumpToElement}
        onResumeExam={handleResumeExam}
        onResumeIg2={handleResumeIg2}
        onImportProgress={handleImportProgress}
      />

      <SettingsStatsModal
        open={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        progress={progress}
        learnerMode={progress.learnerMode}
        instructorLanguage={instructorLanguage}
        onChangeMode={handleChangeMode}
        onChangeLanguage={handleChangeLanguage}
        onImportProgress={handleImportProgress}
        onResetProgress={handleResetProgress}
        onLockAndReturnWelcome={handleLockAndReturnWelcome}
      />
    </div>
  );
}
