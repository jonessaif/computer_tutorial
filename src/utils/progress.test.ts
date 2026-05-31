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

  it("deduplicates stored progress IDs while preserving first-seen order", () => {
    localStorage.setItem(
      "cs-exam-lab-progress",
      JSON.stringify({
        studiedConceptIds: ["acid-properties", "bases", "acid-properties"],
        completedPracticeIds: [
          "acid-practice",
          "acid-practice",
          "base-practice"
        ],
        quizAttempts: 2,
        correctQuizAnswers: 1
      })
    );

    expect(loadProgress()).toEqual({
      studiedConceptIds: ["acid-properties", "bases"],
      completedPracticeIds: ["acid-practice", "base-practice"],
      quizAttempts: 2,
      correctQuizAnswers: 1
    });

    expect(markConceptStudied("acid-properties").studiedConceptIds).toEqual([
      "acid-properties",
      "bases"
    ]);
    expect(markPracticeCompleted("acid-practice").completedPracticeIds).toEqual([
      "acid-practice",
      "base-practice"
    ]);
  });

  it("normalizes negative and fractional quiz counts", () => {
    localStorage.setItem(
      "cs-exam-lab-progress",
      JSON.stringify({
        studiedConceptIds: [],
        completedPracticeIds: [],
        quizAttempts: -1,
        correctQuizAnswers: 1.5
      })
    );

    expect(loadProgress()).toEqual({
      studiedConceptIds: [],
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

  it("falls back to memory storage when browser storage throws on load", () => {
    localStorage.setItem(
      "cs-exam-lab-progress",
      JSON.stringify({
        studiedConceptIds: ["acid-properties"],
        completedPracticeIds: [],
        quizAttempts: 1,
        correctQuizAnswers: 1
      })
    );
    localStorage.getItem = function getItem() {
      throw new Error("Storage is unavailable");
    };

    expect(loadProgress()).toEqual({
      studiedConceptIds: [],
      completedPracticeIds: [],
      quizAttempts: 0,
      correctQuizAnswers: 0
    });
    expect(markConceptStudied("bases").studiedConceptIds).toEqual(["bases"]);
    expect(loadProgress().studiedConceptIds).toEqual(["bases"]);
  });
});
