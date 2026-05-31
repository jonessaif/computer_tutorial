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

  it("resets to a shorter question set after advancing past its length", async () => {
    const onAnswered = vi.fn();
    const { rerender } = render(<QuizPanel questions={[question, nextQuestion]} onAnswered={onAnswered} />);

    await userEvent.click(screen.getByRole("button", { name: "CREATE" }));
    await userEvent.click(screen.getByRole("button", { name: "Try another" }));
    expect(screen.getByRole("heading", { name: nextQuestion.prompt })).toBeInTheDocument();

    rerender(<QuizPanel questions={[question]} onAnswered={onAnswered} />);

    expect(screen.getByRole("heading", { name: question.prompt })).toBeInTheDocument();
    expect(screen.queryByText("Correct")).not.toBeInTheDocument();
  });

  it("does not show try another for a single-question quiz", async () => {
    const onAnswered = vi.fn();
    render(<QuizPanel questions={[question]} onAnswered={onAnswered} />);

    await userEvent.click(screen.getByRole("button", { name: "CREATE" }));

    expect(screen.queryByRole("button", { name: "Try another" })).not.toBeInTheDocument();
  });

  it("disables options after an answer and announces feedback", async () => {
    const onAnswered = vi.fn();
    render(<QuizPanel questions={[question]} onAnswered={onAnswered} />);

    await userEvent.click(screen.getByRole("button", { name: "CREATE" }));

    for (const option of question.options) {
      expect(screen.getByRole("button", { name: option })).toBeDisabled();
    }
    expect(screen.getByRole("status")).toHaveTextContent("Correct");
    expect(screen.getByRole("status")).toHaveTextContent("CREATE defines database objects.");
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
