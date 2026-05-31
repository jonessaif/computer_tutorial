import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
    expect(screen.getByText("Remember")).toBeInTheDocument();
    expect(screen.getByText(firstConcept.studyGuide.remember)).toBeInTheDocument();
    expect(screen.getByText("Exam Tip")).toBeInTheDocument();
    expect(screen.getByText(firstConcept.studyGuide.examTip)).toBeInTheDocument();
    expect(screen.getByRole("button", { current: "page", name: firstConcept.title })).toBeInTheDocument();
    expect(await screen.findByText(`1/${totalConcepts}`)).toBeInTheDocument();
  });

  it("records a visible quiz answer once", async () => {
    render(<App />);

    const correctOption = screen.getByRole("button", { name: "LAN" });
    await userEvent.click(correctOption);
    await screen.findByText("100%");
    await userEvent.click(correctOption);

    const storedProgress = JSON.parse(localStorage.getItem("cs-exam-lab-progress") ?? "{}");
    expect(storedProgress.quizAttempts).toBe(1);
    expect(storedProgress.correctQuizAnswers).toBe(1);
  });
});
