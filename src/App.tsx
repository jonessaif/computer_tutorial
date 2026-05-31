import { useEffect, useMemo, useState } from "react";
import { PracticePanel } from "./components/PracticePanel";
import { ProgressSummary } from "./components/ProgressSummary";
import { QuizPanel } from "./components/QuizPanel";
import { Sidebar } from "./components/Sidebar";
import { StudyGuidePanel } from "./components/StudyGuidePanel";
import { VisualAid } from "./components/VisualAid";
import { topicUnits } from "./data/topics";
import { loadProgress, markConceptStudied, markPracticeCompleted, recordQuizAttempt } from "./utils/progress";

export default function App() {
  const firstUnit = topicUnits[0];
  const firstConcept = firstUnit.concepts[0];
  const [selectedUnitId, setSelectedUnitId] = useState(firstUnit.id);
  const [selectedConceptId, setSelectedConceptId] = useState(firstConcept.id);
  const [progress, setProgress] = useState(loadProgress);

  const selectedUnit = topicUnits.find((unit) => unit.id === selectedUnitId) ?? firstUnit;
  const selectedConcept =
    selectedUnit.concepts.find((concept) => concept.id === selectedConceptId) ?? selectedUnit.concepts[0];
  const totalConcepts = useMemo(
    () => topicUnits.reduce((count, unit) => count + unit.concepts.length, 0),
    []
  );

  useEffect(() => {
    setProgress(markConceptStudied(selectedConcept.id));
  }, [selectedConcept.id]);

  function handleSelectConcept(unitId: string, conceptId: string) {
    setSelectedUnitId(unitId);
    setSelectedConceptId(conceptId);
  }

  function handlePracticeComplete() {
    setProgress(markPracticeCompleted(selectedConcept.id));
  }

  function handleQuizAnswered(isCorrect: boolean) {
    setProgress(recordQuizAttempt(isCorrect));
  }

  return (
    <div className="app-shell">
      <Sidebar units={topicUnits} selectedConceptId={selectedConcept.id} onSelectConcept={handleSelectConcept} />
      <main className="workspace">
        <ProgressSummary progress={progress} totalConcepts={totalConcepts} />
        <div className="workspace-header">
          <p className="eyebrow">{selectedUnit.title}</p>
          <h1>{selectedConcept.title}</h1>
          <p>{selectedUnit.summary}</p>
        </div>
        <div className="learning-grid">
          <StudyGuidePanel concept={selectedConcept} />
          <VisualAid concept={selectedConcept} />
          <PracticePanel concept={selectedConcept} onComplete={handlePracticeComplete} />
          <QuizPanel questions={selectedConcept.quiz} onAnswered={handleQuizAnswered} />
        </div>
      </main>
    </div>
  );
}
