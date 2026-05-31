import { describe, expect, it } from "vitest";
import { topicUnits } from "./topics";

describe("topicUnits", () => {
  const getConceptText = (unitId: string, conceptId: string) => {
    const unit = topicUnits.find((candidate) => candidate.id === unitId);
    const concept = unit?.concepts.find((candidate) => candidate.id === conceptId);

    expect(concept).toBeDefined();

    return [
      concept?.title,
      concept?.summary,
      ...(concept?.keyPoints ?? []),
      concept?.example,
      concept?.practice.prompt,
      ...(concept?.quiz ?? []).flatMap((question) => [
        question.prompt,
        question.answer,
        question.explanation,
        ...question.options
      ])
    ]
      .join(" ")
      .toLowerCase();
  };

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

  it("covers required operating system syllabus details", () => {
    const osText = [
      getConceptText("operating-systems", "os-basics"),
      getConceptText("operating-systems", "os-types")
    ].join(" ");

    for (const requiredTerm of ["evolution", "multiprogramming", "spooling", "fat", "ntfs"]) {
      expect(osText).toContain(requiredTerm);
    }
  });

  it("covers required internal and external DOS commands", () => {
    const dosText = getConceptText("sql-dos", "dos-commands");

    for (const command of [
      "dir",
      "cls",
      "copy",
      "cd",
      "md",
      "rd",
      "del",
      "type",
      "ver",
      "format",
      "chkdsk",
      "attrib",
      "xcopy",
      "undelete"
    ]) {
      expect(dosText).toContain(command);
    }
  });
});
