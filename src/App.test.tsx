import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "./App";
import { topicUnits } from "./data/topics";

describe("App workspace", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("marks the first visible concept studied and exposes active navigation semantics", async () => {
    const firstConcept = topicUnits[0].concepts[0];
    const totalConcepts = topicUnits.reduce((count, unit) => count + unit.concepts.length, 0);

    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: firstConcept.title })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: firstConcept.title })).toBeInTheDocument();
    expect(screen.getByRole("button", { current: "page", name: firstConcept.title })).toBeInTheDocument();
    expect(await screen.findByText(`1/${totalConcepts}`)).toBeInTheDocument();
  });
});
