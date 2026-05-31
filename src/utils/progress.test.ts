import { beforeEach, describe, expect, it } from "vitest";
import {
  loadProgress,
  markConceptStudied,
  markPracticeCompleted,
  recordQuizAttempt
} from "./progress";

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

  it("marks completed practice without duplicates", () => {
    markPracticeCompleted("acid-properties");
    markPracticeCompleted("acid-properties");
    expect(loadProgress().completedPracticeIds).toEqual(["acid-properties"]);
  });

  it("records quiz attempts and correct answers", () => {
    recordQuizAttempt(true);
    recordQuizAttempt(false);
    expect(loadProgress().quizAttempts).toBe(2);
    expect(loadProgress().correctQuizAnswers).toBe(1);
  });

  it("normalizes malformed stored progress", () => {
    localStorage.setItem(
      "cs-exam-lab-progress",
      JSON.stringify({
        studiedConceptIds: ["acid-properties", 42, "bases"],
        completedPracticeIds: "acid-properties",
        quizAttempts: "3",
        correctQuizAnswers: Number.POSITIVE_INFINITY
      })
    );

    expect(loadProgress()).toEqual({
      studiedConceptIds: ["acid-properties", "bases"],
      completedPracticeIds: [],
      quizAttempts: 0,
      correctQuizAnswers: 0
    });
  });

  it("returns independent empty progress objects", () => {
    const first = loadProgress();
    const second = loadProgress();

    first.studiedConceptIds.push("acid-properties");
    first.completedPracticeIds.push("acid-practice");

    expect(second).toEqual({
      studiedConceptIds: [],
      completedPracticeIds: [],
      quizAttempts: 0,
      correctQuizAnswers: 0
    });
  });

  it("falls back to memory storage when browser storage throws on save", () => {
    const originalSetItem = localStorage.setItem;
    let shouldThrow = true;

    localStorage.setItem = function setItem(key: string, value: string) {
      if (shouldThrow) {
        shouldThrow = false;
        throw new Error("Storage is unavailable");
      }

      return originalSetItem.call(this, key, value);
    };

    const progress = markConceptStudied("acid-properties");

    expect(progress.studiedConceptIds).toEqual(["acid-properties"]);
    expect(loadProgress().studiedConceptIds).toEqual(["acid-properties"]);
  });
});
