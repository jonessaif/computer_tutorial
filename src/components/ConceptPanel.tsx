import type { Concept } from "../types";

type ConceptPanelProps = {
  concept: Concept;
};

export function ConceptPanel({ concept }: ConceptPanelProps) {
  return (
    <section className="panel concept-panel">
      <p className="eyebrow">Short Notes</p>
      <h1>{concept.title}</h1>
      <p className="summary">{concept.summary}</p>
      <ul className="key-points">
        {concept.keyPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="example-box">
        <span>Example</span>
        <p>{concept.example}</p>
      </div>
    </section>
  );
}
