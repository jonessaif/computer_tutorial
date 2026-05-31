import type { TopicUnit } from "../types";

type SidebarProps = {
  units: TopicUnit[];
  selectedConceptId: string;
  onSelectConcept: (unitId: string, conceptId: string) => void;
};

export function Sidebar({ units, selectedConceptId, onSelectConcept }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Syllabus navigation">
      <div className="brand">
        <span className="brand-mark">CS</span>
        <div>
          <strong>Exam Lab</strong>
          <small>Interactive revision</small>
        </div>
      </div>
      <nav className="unit-list">
        {units.map((unit, index) => (
          <section className="unit-group" key={unit.id}>
            <h2>
              {index + 1}. {unit.title}
            </h2>
            {unit.concepts.map((concept) => {
              const isSelected = concept.id === selectedConceptId;

              return (
                <button
                  aria-current={isSelected ? "page" : undefined}
                  className={isSelected ? "concept-link active" : "concept-link"}
                  key={concept.id}
                  onClick={() => onSelectConcept(unit.id, concept.id)}
                  type="button"
                >
                  {concept.title}
                </button>
              );
            })}
          </section>
        ))}
      </nav>
    </aside>
  );
}
