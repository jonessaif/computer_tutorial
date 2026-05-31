# Exam-Focused Explanations And Diagrams Design

## Goal

Upgrade the Computer Science Exam Lab so every concept is easier to revise quickly before exams. Each concept should explain the idea in simple language, show a visual memory aid, and highlight the exact kind of confusion students often face in exam questions.

## Chosen Direction

Use structured study-guide fields for every concept:

- Short definition
- Remember hook
- Exam tip
- Common mistake
- Diagram metadata

The default presentation is a compact one-glance concept sheet. Concepts that naturally describe a process can use a small step-flow diagram inside the same visual area.

## Scope

This expansion covers every existing concept in the current syllabus:

- LAN, MAN, WAN
- Network topologies
- Line configuration
- Transmission modes
- OS and kernel
- Types of operating systems
- Database vs DBMS
- ACID properties
- Schema, metadata, and keys
- DBMS data models
- SQL, DDL, and DML
- MS-DOS commands
- Windows features
- Standard Windows tools
- I/O devices
- Linux and Unix commands

The app remains exam-focused. It should not become a long-form textbook or a landing page.

## Data Model

Extend each `Concept` with a `studyGuide` object:

```ts
type StudyGuide = {
  definition: string;
  remember: string;
  examTip: string;
  commonMistake: string;
  diagram: ConceptDiagram;
};
```

The diagram metadata should be structured, not hard-coded JSX inside the topic data. The renderer can use a small set of diagram kinds:

- `comparison`: side-by-side concept comparisons such as LAN/MAN/WAN or DDL/DML
- `flow`: ordered process steps such as SQL execution or OS evolution
- `relationship`: linked entities such as schema, metadata, keys, tables, and DBMS models
- `formula`: visual formula explanation such as mesh topology link calculation
- `stack`: layered systems such as user, application, OS, kernel, and hardware
- `command-map`: command groups for DOS/Linux/Unix

## UI Design

Keep the existing two-column learning workspace.

Replace the current simple notes card with a richer `StudyGuidePanel`:

- Title and short definition at the top
- Existing key points kept as concise bullets
- A four-part revision strip for remember hook, exam tip, common mistake, and example
- The panel should stay readable on mobile and not become a dense wall of text

Upgrade `VisualAid` into reusable diagram renderers:

- Comparison diagrams use compact labeled columns
- Flow diagrams use numbered steps with arrows or connectors
- Relationship diagrams use connected boxes
- Formula diagrams show the formula and one worked example
- Stack diagrams show layers from user-facing to hardware-facing
- Command maps group commands by purpose

Cards remain 8px radius and visually consistent with the existing app.

## Content Guidelines

Every explanation should be beginner-friendly and exam-oriented:

- Prefer plain sentences over jargon.
- Keep each new field short enough to scan.
- Mention exam keywords students are likely to see.
- Include common confusions such as DDL vs DML, primary key vs unique key, LAN vs WAN, hard vs soft real-time, and input vs output devices.
- Use the existing syllabus wording as the source of truth.

## Testing

Add or update tests to verify:

- Every concept has complete study-guide fields.
- Every diagram kind used by topic data is supported by `VisualAid`.
- The app renders study-guide content for the selected concept.
- Existing quiz, practice, SQL lab, command lab, and progress behavior still works.

## Out Of Scope

- Adding videos, downloadable PDFs, or authentication.
- Replacing the current app layout with a lesson platform.
- Adding a full SQL parser.
- Adding real shell command execution.
- Adding AI-generated content at runtime.
