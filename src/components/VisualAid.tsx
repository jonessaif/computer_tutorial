import type { Concept } from "../types";

type VisualAidProps = {
  concept: Concept;
};

export function VisualAid({ concept }: VisualAidProps) {
  const { diagram } = concept.studyGuide;

  return (
    <section className={`panel diagram-panel ${diagram.kind}`}>
      <p className="eyebrow">Diagram</p>
      <h2>{diagram.title}</h2>
      {diagram.formula && <p className="formula-chip">{diagram.formula}</p>}
      {diagram.example && <p className="diagram-example">{diagram.example}</p>}
      <div className="diagram-items">
        {diagram.items.map((item, index) => (
          <article className="diagram-item" key={`${item.label}-${index}`}>
            <span>{diagram.kind === "flow" ? index + 1 : item.label}</span>
            <div>
              {diagram.kind === "flow" && <strong>{item.label}</strong>}
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
