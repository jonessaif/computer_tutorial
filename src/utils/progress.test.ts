import { beforeEach, describe, expect, it } from "vitest";
import { loadProgress, markConceptStudied, recordQuizAttempt } from "./progress";

beforeEach(() => {
  localStorage.clear();
});

describe("progress helpers", () => {
  it("starts with empty progress", () => {
    expect(loadProgress()).toEqual({
      studiedConceptIds: [],
      completedPracticeIds: [],
      quizAttempts: 0,
      correctQuizAnswers: 0
    });
  });

  it("marks concepts without duplicates", () => {
    markConceptStudied("acid-properties");
    markConceptStudied("acid-properties");
    expect(loadProgress().studiedConceptIds).toEqual(["acid-properties"]);
  });

  it("records quiz attempts and correct answers", () => {
    recordQuizAttempt(true);
    recordQuizAttempt(false);
    expect(loadProgress().quizAttempts).toBe(2);
    expect(loadProgress().correctQuizAnswers).toBe(1);
  });
});
