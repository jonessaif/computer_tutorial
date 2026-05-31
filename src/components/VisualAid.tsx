import type { Concept } from "../types";

type VisualAidProps = {
  concept: Concept;
};

export function VisualAid({ concept }: VisualAidProps) {
  if (concept.visualType === "diagram") {
    return (
      <section className="panel">
        <p className="eyebrow">Visual Aid</p>
        <div className="topology-demo">
          <span>Mesh</span>
          <span>Star</span>
          <span>Bus</span>
          <span>Ring</span>
        </div>
      </section>
    );
  }

  if (concept.visualType === "timeline") {
    return (
      <section className="panel">
        <p className="eyebrow">Timeline</p>
        <div className="timeline">
          <span>No OS</span>
          <span>Batch</span>
          <span>Time-sharing</span>
          <span>GUI</span>
        </div>
      </section>
    );
  }

  if (concept.visualType === "table") {
    return (
      <section className="panel">
        <p className="eyebrow">Quick Table</p>
        <table>
          <tbody>
            {concept.keyPoints.slice(0, 4).map((point, index) => (
              <tr key={point}>
                <th>Point {index + 1}</th>
                <td>{point}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }

  return (
    <section className="panel">
      <p className="eyebrow">Memory Cards</p>
      <div className="card-grid">
        {concept.keyPoints.map((point) => (
          <article className="mini-card" key={point}>
            {point}
          </article>
        ))}
      </div>
    </section>
  );
}
