import type { Concept } from "../types";

type StudyGuidePanelProps = {
  concept: Concept;
};

export function StudyGuidePanel({ concept }: StudyGuidePanelProps) {
  return (
    <section className="panel study-guide-panel">
      <p className="eyebrow">Exam Notes</p>
      <h2>{concept.title}</h2>
      <p className="definition">{concept.studyGuide.definition}</p>
      <ul className="key-points">
        {concept.keyPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="revision-strip">
        <article>
          <span>Remember</span>
          <p>{concept.studyGuide.remember}</p>
        </article>
        <article>
          <span>Exam Tip</span>
          <p>{concept.studyGuide.examTip}</p>
        </article>
        <article>
          <span>Common Mistake</span>
          <p>{concept.studyGuide.commonMistake}</p>
        </article>
        <article>
          <span>Example</span>
          <p>{concept.example}</p>
        </article>
      </div>
    </section>
  );
}
