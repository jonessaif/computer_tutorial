import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VisualAid } from "./VisualAid";
import { topicUnits } from "../data/topics";

const findConcept = (conceptId: string) => {
  const concept = topicUnits.flatMap((unit) => unit.concepts).find((candidate) => candidate.id === conceptId);
  if (!concept) {
    throw new Error(`Missing concept ${conceptId}`);
  }
  return concept;
};

describe("VisualAid", () => {
  it("renders formula diagrams with formula and worked example", () => {
    render(<VisualAid concept={findConcept("topologies")} />);

    expect(screen.getByText("Mesh Link Formula")).toBeInTheDocument();
    expect(screen.getByText("n(n-1)/2")).toBeInTheDocument();
    expect(screen.getByText("For 5 nodes: 5(5-1)/2 = 10 links")).toBeInTheDocument();
  });

  it("renders command-map diagrams with grouped command labels", () => {
    render(<VisualAid concept={findConcept("dos-commands")} />);

    expect(screen.getByText(/File and folder/i)).toBeInTheDocument();
    expect(screen.getByText(/DIR/i)).toBeInTheDocument();
    expect(screen.getByText(/^FORMAT,/i)).toBeInTheDocument();
  });

  it("renders flow diagrams with numbered step badges", () => {
    render(<VisualAid concept={findConcept("os-types")} />);

    expect(screen.getByText("OS Evolution And Types")).toBeInTheDocument();
    expect(screen.getByText("1")).toHaveClass("diagram-step");
    expect(screen.getByText("No OS")).toBeInTheDocument();
  });

  it("renders stack diagrams with readable layer labels", () => {
    render(<VisualAid concept={findConcept("os-basics")} />);

    expect(screen.getByText("OS Control Layers")).toBeInTheDocument();
    expect(screen.getByText("Application")).toHaveClass("diagram-label");
    expect(screen.getByText("OS Services")).toHaveClass("diagram-label");
    expect(screen.queryByText("1")).not.toBeInTheDocument();
  });

  it("renders relationship diagrams from metadata", () => {
    render(<VisualAid concept={findConcept("database-dbms")} />);

    expect(screen.getByText("Application, DBMS, And Database")).toBeInTheDocument();
    expect(screen.getByText("DBMS")).toHaveClass("diagram-label");
    expect(screen.getByText("Database")).toHaveClass("diagram-label");
    expect(screen.getByText("Software that manages database operations.")).toBeInTheDocument();
  });
});
