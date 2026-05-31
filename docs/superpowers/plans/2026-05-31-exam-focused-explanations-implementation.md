# Exam-Focused Explanations Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add concise exam-focused explanations and diagram metadata to every concept, then render them through reusable study-guide and diagram components.

**Architecture:** Extend the existing topic data with a `studyGuide` object per concept. Replace the simple notes panel with a richer `StudyGuidePanel`, and upgrade `VisualAid` to render diagram kinds from structured metadata. Keep quiz, practice, progress, SQL lab, and command lab behavior unchanged.

**Tech Stack:** React 19, TypeScript, Vite, Vitest, Testing Library, CSS.

---

## File Map

- Modify `src/types.ts`: add `StudyGuide` and `ConceptDiagram` types.
- Modify `src/data/topics.ts`: add complete study-guide content to every concept.
- Modify `src/data/topics.test.ts`: require complete study-guide fields and supported diagram kinds.
- Create `src/components/StudyGuidePanel.tsx`: render definition, bullets, remember hook, exam tip, common mistake, and example.
- Modify `src/App.tsx`: use `StudyGuidePanel` instead of `ConceptPanel`.
- Modify `src/components/VisualAid.tsx`: render diagram metadata instead of generic visual placeholders.
- Create `src/components/VisualAid.test.tsx`: verify representative diagram renderers.
- Modify `src/App.test.tsx`: assert the first concept exposes study-guide content.
- Modify `src/styles.css`: add study-guide and diagram styles, preserving mobile readability.

## Study Guide Content Matrix

Use this matrix when adding `studyGuide` objects to `src/data/topics.ts`.

| Concept id | Diagram kind | Definition | Remember hook | Exam tip | Common mistake | Diagram content |
| --- | --- | --- | --- | --- | --- | --- |
| `network-categories` | `comparison` | A network category describes the geographic area covered by connected computers. | LAN is small, MAN is city-sized, WAN is very wide. | If the question says building, lab, or office, choose LAN. | Do not call the internet a LAN just because you access it from one room. | LAN: room/building; MAN: city/campus; WAN: country/world. |
| `topologies` | `formula` | A topology is the physical or logical arrangement of devices in a network. | Star has a center, bus has a backbone, ring has a loop, mesh has many links. | For mesh links, use `n(n-1)/2` when every device connects to every other device. | Do not confuse star and mesh; star depends on one central hub, mesh has direct links between devices. | Formula `n(n-1)/2`, example `5(5-1)/2 = 10`, notes for mesh/star/bus/ring/tree/hybrid. |
| `line-configuration` | `comparison` | Line configuration describes how communication links are shared between devices. | Point-to-point means two devices; multi-point means many share one link. | Dedicated link usually means point-to-point. | Do not confuse line configuration with topology; it describes link sharing, not the full network shape. | Point-to-point: A connected to B; Multi-point: A/B/C share one line. |
| `transmission-modes` | `flow` | Transmission mode describes the direction in which data can travel. | Simplex is one-way, half-duplex is two-way one-at-a-time, full-duplex is two-way together. | Walkie-talkie usually means half-duplex; phone call usually means full-duplex. | Do not say half-duplex cannot send both ways; it can, just not simultaneously. | Steps/cards: Simplex `A -> B`, Half-duplex `A <-> B one at a time`, Full-duplex `A <-> B together`. |
| `os-basics` | `stack` | An operating system is system software that controls hardware and provides services to programs. | User apps ask the OS; the kernel manages the hardware. | Kernel is the core part of the OS and is a common one-mark answer. | Do not call every visible window the kernel; the kernel is the internal core. | Stack: User, Application, Operating System services, Kernel, Hardware. |
| `os-types` | `flow` | OS types describe how a system schedules work and responds to users or events. | Batch queues jobs, multiprogramming keeps CPU busy, time-sharing feels interactive, real-time has deadlines. | Hard real-time means missing a deadline can be system failure; soft real-time means quality reduces. | Do not treat all real-time systems as equally strict. | Flow: No OS, Batch, Multiprogramming, Time-sharing, Real-time, Distributed/Parallel. |
| `database-dbms` | `relationship` | A database stores related data; a DBMS is software that creates, manages, and queries it. | Data is the stored facts; DBMS is the manager. | Banking, college records, booking, and inventory are common DBMS application examples. | Do not call a single table the DBMS; the DBMS is software. | Boxes: Application -> DBMS -> Database -> Tables. |
| `acid-properties` | `flow` | ACID properties explain how database transactions remain reliable. | Atomicity all-or-none, Consistency valid, Isolation separate, Durability saved. | Power failure after commit points to Durability. | Do not confuse Atomicity with Durability; one is all-or-none, the other is saved-after-commit. | Flow: Start transaction, Atomicity/Consistency, Isolation, Commit, Durability. |
| `keys-schema` | `relationship` | Schema and metadata describe structure; keys identify or constrain rows. | Schema is structure, metadata is data about data, primary key identifies, unique key prevents duplicates. | Primary key cannot be null and uniquely identifies each row. | Do not assume every unique key is the primary key; a table can have multiple unique keys. | Boxes: Schema -> Table -> Columns; Primary key -> Row identity; Unique key -> No duplicates. |
| `data-models` | `comparison` | A data model describes the logical structure used to organize data. | Relational tables, hierarchical tree, network graph, object-oriented objects. | Tables with rows and columns means relational model. | Do not mix the network data model with computer networking. | Columns/cards for relational, hierarchical, network, object-oriented. |
| `sql-basics` | `comparison` | SQL is the language used to define and manipulate relational database data. | DDL changes structure; DML changes or reads data. | CREATE/ALTER/DROP are DDL; SELECT/INSERT/UPDATE/DELETE are DML. | Do not put SELECT in DDL; SELECT is DML because it works with data. | Comparison: DDL commands and DML commands with examples. |
| `dos-commands` | `command-map` | MS-DOS commands are text commands used to manage files, folders, and system information. | Internal commands are built in; external commands are separate utilities. | DIR lists files; FORMAT prepares a disk; VER shows version. | Do not treat FORMAT as internal just because it is common. | Groups: File/folder commands, system info commands, external utilities. |
| `windows-features` | `relationship` | Windows features provide a graphical way to run apps, manage data, and combine work between programs. | GUI is visual control, multitasking runs many apps, clipboard moves data, OLE links objects. | WYSIWYG means screen output resembles final output. | Do not confuse clipboard with Recycle Bin; clipboard is temporary copied/cut data. | Boxes: GUI, Multitasking, Clipboard, OLE, WYSIWYG linked to user tasks. |
| `standard-tools` | `comparison` | Standard Windows tools are built-in utilities for text, drawing, files, and calculations. | Notepad plain text, WordPad rich text, Paint bitmap, Calculator arithmetic. | TXT is plain text; RTF supports formatting; BMP is bitmap image. | Do not say Notepad supports rich formatting like WordPad. | Cards for My Computer, Recycle Bin, Taskbar, Start Menu, Notepad, WordPad, Paint, Calculator. |
| `io-devices` | `comparison` | I/O devices let a computer receive input, produce output, or do both. | Input goes into the computer; output comes out from it. | Touchscreen is both input and output. | Do not classify a monitor as input just because users look at it. | Columns: Input devices, Output devices, Both. |
| `linux-unix-commands` | `command-map` | Linux and Unix commands are shell commands for navigating, viewing, copying, moving, and removing files. | `pwd` where am I, `ls` what is here, `cd` go there, `cp` copy, `mv` move, `rm` remove. | `pwd` means print working directory. | Do not use `rm` casually; it removes files. | Groups: Navigation, file operations, display/system info, DOS comparisons. |

---

### Task 1: Add Study Guide Types And Data Tests

**Files:**
- Modify: `src/types.ts`
- Modify: `src/data/topics.test.ts`

- [ ] **Step 1: Write failing type/data tests**

Add this test to `src/data/topics.test.ts` after `keeps required display and learning text populated`:

```ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm test -- src/data/topics.test.ts
```

Expected: FAIL because `studyGuide` does not exist on `Concept`.

- [ ] **Step 3: Add study-guide types**

Modify `src/types.ts` to include:

```ts
export type DiagramKind = "comparison" | "flow" | "relationship" | "formula" | "stack" | "command-map";

export type DiagramItem = {
  label: string;
  detail: string;
};

export type ConceptDiagram = {
  kind: DiagramKind;
  title: string;
  items: DiagramItem[];
  formula?: string;
  example?: string;
};

export type StudyGuide = {
  definition: string;
  remember: string;
  examTip: string;
  commonMistake: string;
  diagram: ConceptDiagram;
};
```

Add `studyGuide: StudyGuide;` to `Concept`.

- [ ] **Step 4: Run test to verify it still fails for missing data**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm test -- src/data/topics.test.ts
```

Expected: FAIL because `topics.ts` concepts do not yet include `studyGuide`.

- [ ] **Step 5: Commit**

```bash
git add src/types.ts src/data/topics.test.ts
git commit -m "test: require exam study guide data"
```

---

### Task 2: Populate Study Guide Content For Every Concept

**Files:**
- Modify: `src/data/topics.ts`
- Test: `src/data/topics.test.ts`

- [ ] **Step 1: Add `studyGuide` objects to all 16 concepts**

For each concept in `src/data/topics.ts`, add a `studyGuide` object after `example`. Use the exact content from the Study Guide Content Matrix above. Shape each object like this:

```ts
studyGuide: {
  definition: "A network category describes the geographic area covered by connected computers.",
  remember: "LAN is small, MAN is city-sized, WAN is very wide.",
  examTip: "If the question says building, lab, or office, choose LAN.",
  commonMistake: "Do not call the internet a LAN just because you access it from one room.",
  diagram: {
    kind: "comparison",
    title: "LAN vs MAN vs WAN",
    items: [
      { label: "LAN", detail: "Room, lab, office, or building." },
      { label: "MAN", detail: "City or large campus area." },
      { label: "WAN", detail: "Country, world, or internet-scale connection." }
    ]
  }
},
```

For `topologies`, include:

```ts
diagram: {
  kind: "formula",
  title: "Mesh Link Formula",
  formula: "n(n-1)/2",
  example: "For 5 nodes: 5(5-1)/2 = 10 links",
  items: [
    { label: "Mesh", detail: "Every device connects to every other device." },
    { label: "Star", detail: "All devices connect through a central hub or switch." },
    { label: "Bus", detail: "Devices share one backbone cable with terminators." },
    { label: "Ring", detail: "Devices form a loop and may pass a token." },
    { label: "Tree", detail: "Devices are arranged in hierarchy." },
    { label: "Hybrid", detail: "Two or more topology types are combined." }
  ]
}
```

For `os-basics`, include a `stack` diagram with items `User`, `Application`, `OS Services`, `Kernel`, `Hardware`.

For `sql-basics`, include a `comparison` diagram with DDL and DML command groups.

For `dos-commands` and `linux-unix-commands`, include `command-map` diagrams with command groups and purposes.

- [ ] **Step 2: Run topic tests**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm test -- src/data/topics.test.ts
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
git add src/data/topics.ts
git commit -m "feat: add exam study guide content"
```

---

### Task 3: Render Study Guide Panel

**Files:**
- Create: `src/components/StudyGuidePanel.tsx`
- Modify: `src/App.tsx`
- Modify: `src/App.test.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Write failing app rendering test**

In `src/App.test.tsx`, add assertions to the first test:

```ts
    expect(screen.getByText("Remember")).toBeInTheDocument();
    expect(screen.getByText(firstConcept.studyGuide.remember)).toBeInTheDocument();
    expect(screen.getByText("Exam Tip")).toBeInTheDocument();
    expect(screen.getByText(firstConcept.studyGuide.examTip)).toBeInTheDocument();
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm test -- src/App.test.tsx
```

Expected: FAIL because the app does not render `studyGuide` content yet.

- [ ] **Step 3: Create `StudyGuidePanel`**

Create `src/components/StudyGuidePanel.tsx`:

```tsx
import type { Concept } from "../types";

type StudyGuidePanelProps = {
  concept: Concept;
};

export function StudyGuidePanel({ concept }: StudyGuidePanelProps) {
  return (
    <section className="panel study-guide-panel">
      <p className="eyebrow">Exam Notes</p>
      <h2>{concept.title}</h2>
      <p className="definition">{concept.studyGuide.definition}</p>
      <ul className="key-points">
        {concept.keyPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="revision-strip">
        <article>
          <span>Remember</span>
          <p>{concept.studyGuide.remember}</p>
        </article>
        <article>
          <span>Exam Tip</span>
          <p>{concept.studyGuide.examTip}</p>
        </article>
        <article>
          <span>Common Mistake</span>
          <p>{concept.studyGuide.commonMistake}</p>
        </article>
        <article>
          <span>Example</span>
          <p>{concept.example}</p>
        </article>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Wire `StudyGuidePanel` into `App.tsx`**

Replace:

```tsx
import { ConceptPanel } from "./components/ConceptPanel";
```

with:

```tsx
import { StudyGuidePanel } from "./components/StudyGuidePanel";
```

Replace:

```tsx
<ConceptPanel concept={selectedConcept} />
```

with:

```tsx
<StudyGuidePanel concept={selectedConcept} />
```

- [ ] **Step 5: Add study-guide styles**

Add to `src/styles.css` near the existing `.example-box` styles:

```css
.definition {
  color: #30414d;
  font-size: 1.02rem;
  margin: 8px 0 0;
}

.revision-strip {
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: 16px;
}

.revision-strip article {
  background: #f6fafb;
  border: 1px solid #dce8eb;
  border-radius: 8px;
  padding: 12px;
}

.revision-strip span {
  color: #236f65;
  display: block;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0;
  text-transform: uppercase;
}

.revision-strip p {
  margin: 6px 0 0;
}
```

Inside the existing `@media (max-width: 900px)` block, add:

```css
  .revision-strip {
    grid-template-columns: 1fr;
  }
```

- [ ] **Step 6: Run app test**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm test -- src/App.test.tsx
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/StudyGuidePanel.tsx src/App.tsx src/App.test.tsx src/styles.css
git commit -m "feat: render exam study guide panel"
```

---

### Task 4: Render Structured Diagrams

**Files:**
- Modify: `src/components/VisualAid.tsx`
- Create: `src/components/VisualAid.test.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Write failing diagram renderer tests**

Create `src/components/VisualAid.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { VisualAid } from "./VisualAid";
import { topicUnits } from "../data/topics";

const findConcept = (conceptId: string) => {
  const concept = topicUnits.flatMap((unit) => unit.concepts).find((candidate) => candidate.id === conceptId);
  if (!concept) {
    throw new Error(`Missing concept ${conceptId}`);
  }
  return concept;
};

describe("VisualAid", () => {
  it("renders formula diagrams with formula and worked example", () => {
    render(<VisualAid concept={findConcept("topologies")} />);

    expect(screen.getByText("Mesh Link Formula")).toBeInTheDocument();
    expect(screen.getByText("n(n-1)/2")).toBeInTheDocument();
    expect(screen.getByText("For 5 nodes: 5(5-1)/2 = 10 links")).toBeInTheDocument();
  });

  it("renders command-map diagrams with grouped command labels", () => {
    render(<VisualAid concept={findConcept("dos-commands")} />);

    expect(screen.getByText(/File and folder/i)).toBeInTheDocument();
    expect(screen.getByText(/DIR/i)).toBeInTheDocument();
    expect(screen.getByText(/FORMAT/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm test -- src/components/VisualAid.test.tsx
```

Expected: FAIL because the current `VisualAid` still renders generic placeholders.

- [ ] **Step 3: Replace `VisualAid` with metadata renderer**

Modify `src/components/VisualAid.tsx`:

```tsx
import type { Concept } from "../types";

type VisualAidProps = {
  concept: Concept;
};

export function VisualAid({ concept }: VisualAidProps) {
  const { diagram } = concept.studyGuide;

  return (
    <section className={`panel diagram-panel ${diagram.kind}`}>
      <p className="eyebrow">Diagram</p>
      <h2>{diagram.title}</h2>
      {diagram.formula && <p className="formula-chip">{diagram.formula}</p>}
      {diagram.example && <p className="diagram-example">{diagram.example}</p>}
      <div className="diagram-items">
        {diagram.items.map((item, index) => (
          <article className="diagram-item" key={`${item.label}-${index}`}>
            <span>{diagram.kind === "flow" ? index + 1 : item.label}</span>
            <div>
              {diagram.kind === "flow" && <strong>{item.label}</strong>}
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Add diagram styles**

Add to `src/styles.css` near the existing visual styles:

```css
.diagram-panel h2 {
  font-size: 1.2rem;
  margin: 4px 0 12px;
}

.formula-chip {
  background: #102331;
  border-radius: 8px;
  color: #ffffff;
  display: inline-block;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  font-weight: 800;
  margin: 0 0 10px;
  padding: 8px 10px;
}

.diagram-example {
  background: #eef7f5;
  border-left: 4px solid #2aa995;
  border-radius: 6px;
  margin: 0 0 12px;
  padding: 10px 12px;
}

.diagram-items {
  display: grid;
  gap: 10px;
}

.diagram-panel.comparison .diagram-items,
.diagram-panel.command-map .diagram-items {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.diagram-item {
  background: #f6fafb;
  border: 1px solid #dce8eb;
  border-radius: 8px;
  display: grid;
  gap: 8px;
  padding: 12px;
}

.diagram-item > span {
  color: #236f65;
  font-weight: 800;
}

.diagram-item p {
  margin: 0;
}

.diagram-panel.flow .diagram-item,
.diagram-panel.stack .diagram-item {
  align-items: start;
  grid-template-columns: 32px minmax(0, 1fr);
}

.diagram-panel.flow .diagram-item > span,
.diagram-panel.stack .diagram-item > span {
  background: #236f65;
  border-radius: 999px;
  color: #ffffff;
  display: grid;
  min-height: 32px;
  place-items: center;
}
```

Inside `@media (max-width: 900px)`, add:

```css
  .diagram-panel.comparison .diagram-items,
  .diagram-panel.command-map .diagram-items {
    grid-template-columns: 1fr;
  }
```

- [ ] **Step 5: Run diagram tests**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm test -- src/components/VisualAid.test.tsx
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/VisualAid.tsx src/components/VisualAid.test.tsx src/styles.css
git commit -m "feat: render structured concept diagrams"
```

---

### Task 5: Final Verification And Push

**Files:**
- Verify: all changed app files

- [ ] **Step 1: Run full tests**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm test
```

Expected: PASS with all test files passing.

- [ ] **Step 2: Run production build**

Run:

```bash
env PATH=/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin /opt/homebrew/bin/npm run build
```

Expected: PASS.

- [ ] **Step 3: Browser smoke check**

Open `http://127.0.0.1:5173/` and verify:

- First concept shows `Exam Notes`, `Remember`, `Exam Tip`, `Common Mistake`.
- Network Topologies shows formula `n(n-1)/2`.
- MS-DOS Commands shows grouped command-map content.
- SQL lab still runs `SELECT * FROM students where name = "Asha";`.
- Mobile viewport remains readable with no horizontal overflow.

- [ ] **Step 4: Commit any verification fixes**

If browser smoke finds layout issues, fix them and commit:

```bash
git add src
git commit -m "fix: polish exam study guide layout"
```

- [ ] **Step 5: Push to GitHub main**

Run:

```bash
git push origin HEAD:main
```

Expected: GitHub `main` updates successfully for Vercel.
