import { useEffect, useState } from "react";
import type { QuizQuestion } from "../types";

type QuizPanelProps = {
  questions: QuizQuestion[];
  onAnswered: (isCorrect: boolean) => void;
};

export function QuizPanel({ questions, onAnswered }: QuizPanelProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const safeIndex = Math.min(index, questions.length - 1);
  const question = questions[safeIndex];
  const isCorrect = selected === question.answer;
  const hasAnotherQuestion = questions.length > 1;

  useEffect(() => {
    setIndex(0);
    setSelected(null);
  }, [questions]);

  function answer(option: string) {
    if (selected) {
      return;
    }

    setSelected(option);
    onAnswered(option === question.answer);
  }

  function nextQuestion() {
    setSelected(null);
    setIndex((current) => (current + 1) % questions.length);
  }

  return (
    <section className="panel quiz-panel">
      <p className="eyebrow">Exam Check</p>
      <h2>{question.prompt}</h2>
      <div className="quiz-options">
        {question.options.map((option) => (
          <button
            className={selected === option ? "quiz-option selected" : "quiz-option"}
            disabled={Boolean(selected)}
            key={option}
            onClick={() => answer(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
      {selected && (
        <div
          aria-live="polite"
          className={isCorrect ? "feedback correct" : "feedback incorrect"}
          role="status"
        >
          <strong>{isCorrect ? "Correct" : "Revise this"}</strong>
          <p>{question.explanation}</p>
          {hasAnotherQuestion && (
            <button className="secondary-button" onClick={nextQuestion} type="button">
              Try another
            </button>
          )}
        </div>
      )}
    </section>
  );
}
