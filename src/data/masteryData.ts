import { MASTERY_GIC1 } from './masteryGic1Data';
import { MASTERY_GIC2A } from './masteryGic2aData';
import { MASTERY_GIC2B } from './masteryGic2bData';
import { ALL_SUBTOPIC_IDS, SYLLABUS_ELEMENTS } from './syllabusData';
import type { AppProgressState, SubTopicMasteryPack } from '../types';

export const ALL_MASTERY_PACKS: Record<string, SubTopicMasteryPack> = {
  ...MASTERY_GIC1,
  ...MASTERY_GIC2A,
  ...MASTERY_GIC2B,
};

export function getMasteryPack(subTopicId: string): SubTopicMasteryPack {
  return (
    ALL_MASTERY_PACKS[subTopicId] ?? {
      subTopicId,
      flashcards: [],
      studyQuestions: [],
      scenarios: [],
    }
  );
}

export const ALL_FLASHCARD_IDS: string[] = Object.values(ALL_MASTERY_PACKS).flatMap((p) =>
  p.flashcards.map((c) => c.id)
);

export const ALL_DRILL_IDS: string[] = Object.values(ALL_MASTERY_PACKS).flatMap((p) =>
  p.studyQuestions.map((q) => q.id)
);

export const ALL_SCENARIO_IDS: string[] = Object.values(ALL_MASTERY_PACKS).flatMap((p) =>
  p.scenarios.map((s) => s.id)
);

export const ALL_QUICK_CHECK_TOTAL: number = SYLLABUS_ELEMENTS.reduce(
  (sum, el) => sum + el.quickCheck.length,
  0
);

export interface ReadinessMetrics {
  overallReadinessPct: number;
  subTopicsPct: number;
  subTopicsDone: number;
  subTopicsTotal: number;
  flashcardsPct: number;
  flashcardsMastered: number;
  flashcardsNeedPractice: number;
  flashcardsTotal: number;
  drillsPct: number;
  drillsCompleted: number;
  drillsTotal: number;
  scenariosPct: number;
  scenariosCorrect: number;
  scenariosAttempted: number;
  scenariosTotal: number;
  quizCorrectTotal: number;
  quizTotal: number;
}

export function computeReadinessMetrics(progress: AppProgressState): ReadinessMetrics {
  const subTopicsTotal = ALL_SUBTOPIC_IDS.length;
  const subTopicsDone = progress.completedSubTopics.filter((id) =>
    ALL_SUBTOPIC_IDS.includes(id)
  ).length;
  const subTopicsPct = subTopicsTotal ? Math.round((subTopicsDone / subTopicsTotal) * 100) : 0;

  const flashcardsTotal = ALL_FLASHCARD_IDS.length;
  let flashcardsMastered = 0;
  let flashcardsNeedPractice = 0;
  for (const id of ALL_FLASHCARD_IDS) {
    const r = progress.flashcardRatings[id];
    if (r === 'mastered') flashcardsMastered += 1;
    else if (r === 'practice') flashcardsNeedPractice += 1;
  }
  const flashcardsPct = flashcardsTotal
    ? Math.round((flashcardsMastered / flashcardsTotal) * 100)
    : 0;

  const drillsTotal = ALL_DRILL_IDS.length;
  const drillsCompleted = progress.studyDrillCompleted.filter((id) =>
    ALL_DRILL_IDS.includes(id)
  ).length;
  const drillsPct = drillsTotal ? Math.round((drillsCompleted / drillsTotal) * 100) : 0;

  const scenariosTotal = ALL_SCENARIO_IDS.length;
  let scenariosCorrect = 0;
  let scenariosAttempted = 0;
  for (const id of ALL_SCENARIO_IDS) {
    const res = progress.scenarioSpotterResults[id];
    if (res) {
      scenariosAttempted += 1;
      if (res.correct) scenariosCorrect += 1;
    }
  }
  const quizCorrectTotal = Object.values(progress.quizScores).reduce(
    (sum, item) => sum + item.score,
    0
  );
  const scenariosAndQuizTotal = scenariosTotal + ALL_QUICK_CHECK_TOTAL;
  const scenariosPct = scenariosAndQuizTotal
    ? Math.round(((scenariosCorrect + quizCorrectTotal) / scenariosAndQuizTotal) * 100)
    : 0;

  // Weighted readiness across all 4 mastery pillars
  const overallReadinessPct = Math.round(
    subTopicsPct * 0.3 + flashcardsPct * 0.25 + drillsPct * 0.25 + scenariosPct * 0.2
  );

  return {
    overallReadinessPct,
    subTopicsPct,
    subTopicsDone,
    subTopicsTotal,
    flashcardsPct,
    flashcardsMastered,
    flashcardsNeedPractice,
    flashcardsTotal,
    drillsPct,
    drillsCompleted,
    drillsTotal,
    scenariosPct,
    scenariosCorrect,
    scenariosAttempted,
    scenariosTotal,
    quizCorrectTotal,
    quizTotal: ALL_QUICK_CHECK_TOTAL,
  };
}
