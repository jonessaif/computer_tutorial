import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { QuizQuestion } from "../types";
import { QuizPanel } from "./QuizPanel";

const question: QuizQuestion = {
  id: "q1",
  prompt: "Which command is part of DDL?",
  options: ["CREATE", "INSERT", "UPDATE", "DELETE"],
  answer: "CREATE",
  explanation: "CREATE defines database objects."
};

const nextQuestion: QuizQuestion = {
  id: "q2",
  prompt: "Which key uniquely identifies a row?",
  options: ["Primary key", "Foreign key", "Sort key", "Display key"],
  answer: "Primary key",
  explanation: "A primary key uniquely identifies each row."
};

describe("QuizPanel", () => {
  it("shows feedback after a correct answer", async () => {
    const onAnswered = vi.fn();
    render(<QuizPanel questions={[question]} onAnswered={onAnswered} />);

    await userEvent.click(screen.getByRole("button", { name: "CREATE" }));

    expect(screen.getByText("Correct")).toBeInTheDocument();
    expect(screen.getByText("CREATE defines database objects.")).toBeInTheDocument();
    expect(onAnswered).toHaveBeenCalledWith(true);
  });

  it("resets answer state when the question set changes", async () => {
    const onAnswered = vi.fn();
    const { rerender } = render(<QuizPanel questions={[question]} onAnswered={onAnswered} />);

    await userEvent.click(screen.getByRole("button", { name: "CREATE" }));
    rerender(<QuizPanel questions={[nextQuestion]} onAnswered={onAnswered} />);

    expect(screen.queryByText("Correct")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Primary key" }));
    expect(onAnswered).toHaveBeenCalledWith(true);
    expect(onAnswered).toHaveBeenCalledTimes(2);
  });
});
