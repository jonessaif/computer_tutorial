import { useState } from "react";
import type { Concept } from "../types";
import { CommandLab } from "./CommandLab";
import { SqlLab } from "./SqlLab";

type PracticePanelProps = {
  concept: Concept;
  onComplete: () => void;
};

export function PracticePanel({ concept, onComplete }: PracticePanelProps) {
  const practice = concept.practice;

  if (practice.type === "sql") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">SQL Lab</p>
        <h2>{practice.prompt}</h2>
        <SqlLab onComplete={onComplete} />
      </section>
    );
  }

  if (practice.type === "command") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Command Lab</p>
        <h2>{practice.prompt}</h2>
        <CommandLab onComplete={onComplete} />
      </section>
    );
  }

  if (practice.type === "calculator") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Practice</p>
        <h2>{practice.prompt}</h2>
        <MeshCalculator onComplete={onComplete} />
      </section>
    );
  }

  if (practice.items?.length) {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Practice</p>
        <h2>{practice.prompt}</h2>
        <div className="practice-list">
          {practice.items.map((item) => (
            <div className="practice-row" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
        <button className="primary-button" onClick={onComplete} type="button">
          Mark practiced
        </button>
      </section>
    );
  }

  return (
    <section className="panel practice-panel">
      <p className="eyebrow">Practice</p>
      <h2>{practice.prompt}</h2>
      <p>This activity reinforces the current concept with quick recall.</p>
      <button className="primary-button" onClick={onComplete} type="button">
        Mark practiced
      </button>
    </section>
  );
}

function MeshCalculator({ onComplete }: { onComplete: () => void }) {
  const [nodes, setNodes] = useState(5);
  const links = (nodes * (nodes - 1)) / 2;

  return (
    <div className="calculator">
      <label htmlFor="nodes">Number of nodes</label>
      <input
        id="nodes"
        max={20}
        min={2}
        onChange={(event) => setNodes(Number(event.target.value))}
        type="number"
        value={nodes}
      />
      <p>
        <strong>{links}</strong> links using n(n-1)/2
      </p>
      <button className="primary-button" onClick={onComplete} type="button">
        Mark practiced
      </button>
    </div>
  );
}
