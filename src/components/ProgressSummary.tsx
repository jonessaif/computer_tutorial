import type { ProgressState } from "../utils/progress";

type ProgressSummaryProps = {
  progress: ProgressState;
  totalConcepts: number;
};

export function ProgressSummary({ progress, totalConcepts }: ProgressSummaryProps) {
  const studied = progress.studiedConceptIds.length;
  const practiced = progress.completedPracticeIds.length;
  const quizScore =
    progress.quizAttempts === 0
      ? "0%"
      : `${Math.round((progress.correctQuizAnswers / progress.quizAttempts) * 100)}%`;

  return (
    <section className="progress-strip" aria-label="Progress summary">
      <div>
        <strong>
          {studied}/{totalConcepts}
        </strong>
        <span>Studied</span>
      </div>
      <div>
        <strong>
          {practiced}/{totalConcepts}
        </strong>
        <span>Practiced</span>
      </div>
      <div>
        <strong>{quizScore}</strong>
        <span>Quiz accuracy</span>
      </div>
    </section>
  );
}
