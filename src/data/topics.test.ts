import { describe, expect, it } from "vitest";
import { topicUnits } from "./topics";

describe("topicUnits", () => {
  it("covers all exam syllabus units", () => {
    expect(topicUnits.map((unit) => unit.id)).toEqual([
      "networking",
      "operating-systems",
      "dbms",
      "sql-dos",
      "windows-office",
      "io-linux-unix"
    ]);
  });

  it("gives every concept notes, practice, and quiz content", () => {
    for (const unit of topicUnits) {
      expect(unit.concepts.length).toBeGreaterThanOrEqual(2);
      for (const concept of unit.concepts) {
        expect(concept.keyPoints.length).toBeGreaterThanOrEqual(3);
        expect(concept.practice).toBeDefined();
        expect(concept.quiz.length).toBeGreaterThanOrEqual(1);
      }
    }
  });
});
