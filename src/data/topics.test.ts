import { describe, expect, it } from "vitest";
import { topicUnits } from "./topics";

describe("topicUnits", () => {
  const isNonEmptyString = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

  const expectUnique = (values: string[]) => {
    expect(new Set(values).size).toBe(values.length);
  };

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

  const getConceptTeachingSegments = (unitId: string, conceptId: string) => {
    const unit = topicUnits.find((candidate) => candidate.id === unitId);
    const concept = unit?.concepts.find((candidate) => candidate.id === conceptId);

    expect(concept).toBeDefined();

    return [
      concept?.title,
      concept?.summary,
      ...(concept?.keyPoints ?? []),
      concept?.example,
      concept?.practice.prompt,
      ...(concept?.quiz ?? []).flatMap((question) => [question.prompt, question.answer, question.explanation])
    ]
      .filter(isNonEmptyString)
      .map((segment) => segment.toLowerCase());
  };

  const getConceptTeachingWords = (unitId: string, conceptId: string) => {
    const teachingText = getConceptTeachingSegments(unitId, conceptId).join(" ");

    return teachingText.match(/[a-z0-9]+/g) ?? [];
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

  it("keeps topic, concept, and quiz identifiers unique", () => {
    expectUnique(topicUnits.map((unit) => unit.id));
    expectUnique(topicUnits.flatMap((unit) => unit.concepts.map((concept) => concept.id)));
    expectUnique(
      topicUnits.flatMap((unit) => unit.concepts.flatMap((concept) => concept.quiz.map((question) => question.id)))
    );
  });

  it("keeps required display and learning text populated", () => {
    for (const unit of topicUnits) {
      expect(isNonEmptyString(unit.title)).toBe(true);
      expect(isNonEmptyString(unit.summary)).toBe(true);

      for (const concept of unit.concepts) {
        expect(isNonEmptyString(concept.title)).toBe(true);
        expect(isNonEmptyString(concept.summary)).toBe(true);
        expect(isNonEmptyString(concept.example)).toBe(true);
        expect(concept.keyPoints.every(isNonEmptyString)).toBe(true);
        expect(isNonEmptyString(concept.practice.prompt)).toBe(true);

        if (concept.practice.type === "matching") {
          expect((concept.practice.items ?? []).length).toBeGreaterThanOrEqual(1);
        }

        for (const item of concept.practice.items ?? []) {
          expect(isNonEmptyString(item.label)).toBe(true);
          expect(isNonEmptyString(item.value)).toBe(true);
        }

        for (const question of concept.quiz) {
          expect(isNonEmptyString(question.prompt)).toBe(true);
          expect(question.options.length).toBeGreaterThanOrEqual(2);
          expect(question.options.every(isNonEmptyString)).toBe(true);
          expect(isNonEmptyString(question.answer)).toBe(true);
          expect(isNonEmptyString(question.explanation)).toBe(true);
          expect(question.options).toContain(question.answer);
        }
      }
    }
  });

  it("gives every concept a complete exam-focused study guide", () => {
    const supportedDiagramKinds = new Set(["comparison", "flow", "relationship", "formula", "stack", "command-map"]);

    for (const unit of topicUnits) {
      for (const concept of unit.concepts) {
        expect(isNonEmptyString(concept.studyGuide.definition)).toBe(true);
        expect(isNonEmptyString(concept.studyGuide.remember)).toBe(true);
        expect(isNonEmptyString(concept.studyGuide.examTip)).toBe(true);
        expect(isNonEmptyString(concept.studyGuide.commonMistake)).toBe(true);
        expect(supportedDiagramKinds.has(concept.studyGuide.diagram.kind)).toBe(true);
        expect(concept.studyGuide.diagram.title.trim()).toBeTruthy();
        expect(concept.studyGuide.diagram.items.length).toBeGreaterThanOrEqual(2);

        for (const item of concept.studyGuide.diagram.items) {
          expect(isNonEmptyString(item.label)).toBe(true);
          expect(isNonEmptyString(item.detail)).toBe(true);
        }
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
    const dosCommandWords = getConceptTeachingWords("sql-dos", "dos-commands");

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
      expect(dosCommandWords).toContain(command);
    }
  });

  it("covers required Linux, Unix, and DOS comparison commands", () => {
    const commandWords = getConceptTeachingWords("io-linux-unix", "linux-unix-commands");

    for (const command of ["ls", "cd", "pwd", "cp", "mv", "rm", "date", "time"]) {
      expect(commandWords).toContain(command);
    }

    const dosComparisonText = getConceptTeachingSegments("io-linux-unix", "linux-unix-commands")
      .filter((segment) => segment.includes("dos"))
      .join(" ");
    const dosComparisonWords = dosComparisonText.match(/[a-z0-9]+/g) ?? [];

    for (const command of ["copy", "ver", "time", "date"]) {
      expect(dosComparisonWords).toContain(command);
    }
  });
});
