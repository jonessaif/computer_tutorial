# Computer Science Exam Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a beginner-friendly interactive exam preparation web app covering networking, operating systems, DBMS, SQL, DOS, Windows tools, I/O devices, Linux, and Unix basics.

**Architecture:** Use a React + Vite single-page app with structured topic data, reusable learning panels, browser local storage for progress, a safe command simulator, and an in-browser SQLite lab. Keep the first screen as the learning workspace with a sidebar and concept-focused main area.

**Tech Stack:** React, Vite, TypeScript, Vitest, Testing Library, plain CSS, `sql.js`, local storage.

---

## File Structure

- Create `package.json`: scripts and dependencies for React, Vite, Vitest, Testing Library, and SQLite.
- Create `index.html`: Vite app mount point.
- Create `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`: TypeScript and Vite configuration.
- Create `src/main.tsx`: React entry point.
- Create `src/App.tsx`: top-level app state, layout, and selected concept routing.
- Create `src/styles.css`: complete app styling.
- Create `src/data/topics.ts`: full syllabus topic data.
- Create `src/types.ts`: shared unit, concept, quiz, and practice types.
- Create `src/utils/progress.ts`: local storage progress helpers.
- Create `src/utils/commandSimulator.ts`: safe DOS/Linux/Unix command simulator.
- Create `src/components/Sidebar.tsx`: unit and concept navigation.
- Create `src/components/ConceptPanel.tsx`: notes and examples.
- Create `src/components/VisualAid.tsx`: diagrams, cards, tables, timelines, and calculators.
- Create `src/components/PracticePanel.tsx`: routes practice types to interactive modules.
- Create `src/components/QuizPanel.tsx`: answer checking and feedback.
- Create `src/components/ProgressSummary.tsx`: studied/practiced/quiz progress display.
- Create `src/components/SqlLab.tsx`: in-browser SQLite editor and results.
- Create `src/components/CommandLab.tsx`: safe terminal-style command practice.
- Create `src/test/setup.ts`: Vitest DOM matcher setup.
- Create focused tests in `src/data/topics.test.ts`, `src/utils/progress.test.ts`, `src/utils/commandSimulator.test.ts`, and `src/components/QuizPanel.test.tsx`.

---

### Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `src/main.tsx`
- Create: `src/test/setup.ts`

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "cs-exam-lab",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "sql.js": "^1.12.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.0",
    "@testing-library/react": "^16.2.0",
    "@testing-library/user-event": "^14.6.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@types/sql.js": "^1.4.9",
    "@vitejs/plugin-react": "^5.0.0",
    "jsdom": "^26.0.0",
    "typescript": "^5.8.0",
    "vite": "^6.0.0",
    "vitest": "^3.0.0"
  }
}
```

- [ ] **Step 2: Create `index.html`**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Computer Science Exam Lab</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 3: Create TypeScript and Vite config files**

`tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ES2020"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

`tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "composite": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

`vite.config.ts`:

```ts
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    globals: true
  }
});
```

- [ ] **Step 4: Create entry files**

`src/main.tsx`:

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

`src/test/setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 5: Install dependencies**

Run: `npm install`

Expected: dependencies install and `package-lock.json` is created.

- [ ] **Step 6: Commit scaffold**

```bash
git add package.json package-lock.json index.html tsconfig.json tsconfig.node.json vite.config.ts src/main.tsx src/test/setup.ts
git commit -m "chore: scaffold React exam lab"
```

---

### Task 2: Shared Types And Syllabus Data

**Files:**
- Create: `src/types.ts`
- Create: `src/data/topics.ts`
- Create: `src/data/topics.test.ts`

- [ ] **Step 1: Create failing coverage test**

`src/data/topics.test.ts`:

```ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/data/topics.test.ts`

Expected: FAIL because `src/data/topics.ts` does not exist.

- [ ] **Step 3: Add shared types**

`src/types.ts`:

```ts
export type VisualType = "cards" | "diagram" | "timeline" | "table" | "simulator" | "sql" | "calculator";

export type PracticeType = "flashcards" | "matching" | "calculator" | "sql" | "command" | "classification";

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
};

export type Practice = {
  type: PracticeType;
  prompt: string;
  items?: { label: string; value: string }[];
};

export type Concept = {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  visualType: VisualType;
  example: string;
  practice: Practice;
  quiz: QuizQuestion[];
};

export type TopicUnit = {
  id: string;
  title: string;
  summary: string;
  concepts: Concept[];
};
```

- [ ] **Step 4: Add syllabus data**

`src/data/topics.ts`:

```ts
import type { TopicUnit } from "../types";

export const topicUnits: TopicUnit[] = [
  {
    id: "networking",
    title: "Data Communication & Networking",
    summary: "Network categories, transmission modes, topologies, and line configuration.",
    concepts: [
      {
        id: "network-categories",
        title: "LAN, MAN, WAN",
        summary: "Networks are grouped by the area they cover.",
        keyPoints: [
          "LAN covers a small area such as a room, lab, or building.",
          "MAN covers a city or large campus area.",
          "WAN covers large geographic areas using public or leased communication links."
        ],
        visualType: "cards",
        example: "A college lab uses LAN, city cable internet can use MAN, and the internet is a WAN.",
        practice: {
          type: "matching",
          prompt: "Match each network category with its coverage area.",
          items: [
            { label: "LAN", value: "Small local area" },
            { label: "MAN", value: "City area" },
            { label: "WAN", value: "Country or world scale" }
          ]
        },
        quiz: [
          {
            id: "lan-area",
            prompt: "Which network category usually covers a building or computer lab?",
            options: ["LAN", "MAN", "WAN", "Internet backbone"],
            answer: "LAN",
            explanation: "A LAN is a Local Area Network, normally used in a limited area."
          }
        ]
      },
      {
        id: "topologies",
        title: "Network Topologies",
        summary: "Topology describes how computers and devices are connected.",
        keyPoints: [
          "Mesh connects every device to every other device and is robust.",
          "Star uses a central hub or switch and is easy to manage.",
          "Bus uses one backbone cable with terminators at both ends.",
          "Ring passes data around a closed loop and often uses token passing.",
          "Tree arranges devices in a hierarchy using active or passive hubs.",
          "Hybrid combines two or more topology types."
        ],
        visualType: "diagram",
        example: "For 5 nodes in mesh topology, links = 5(5-1)/2 = 10.",
        practice: {
          type: "calculator",
          prompt: "Use the mesh formula n(n-1)/2 to calculate links."
        },
        quiz: [
          {
            id: "star-center",
            prompt: "Which topology depends on a central hub or switch?",
            options: ["Bus", "Ring", "Star", "Mesh"],
            answer: "Star",
            explanation: "In star topology, devices connect through one central device."
          }
        ]
      },
      {
        id: "line-configuration",
        title: "Line Configuration",
        summary: "Line configuration describes how communication links connect devices.",
        keyPoints: [
          "Point-to-point connects exactly two devices using a dedicated link.",
          "Multi-point lets more than two devices share one link.",
          "Point-to-point is simple and reliable for direct communication.",
          "Multi-point is useful when several devices share the same communication path."
        ],
        visualType: "cards",
        example: "A direct cable between two computers is point-to-point; a shared bus is multi-point.",
        practice: {
          type: "classification",
          prompt: "Classify examples as point-to-point or multi-point."
        },
        quiz: [
          {
            id: "point-to-point",
            prompt: "Which line configuration uses a dedicated link between two devices?",
            options: ["Point-to-point", "Multi-point", "Hybrid", "Broadcast only"],
            answer: "Point-to-point",
            explanation: "Point-to-point communication connects exactly two devices through a dedicated link."
          }
        ]
      },
      {
        id: "transmission-modes",
        title: "Transmission Modes",
        summary: "Transmission mode describes the direction of communication.",
        keyPoints: [
          "Simplex sends data in one direction only.",
          "Half-duplex allows both directions, but not at the same time.",
          "Full-duplex allows sending and receiving at the same time."
        ],
        visualType: "cards",
        example: "Keyboard input is simplex, walkie-talkie is half-duplex, and a phone call is full-duplex.",
        practice: {
          type: "flashcards",
          prompt: "Review examples of simplex, half-duplex, and full-duplex communication."
        },
        quiz: [
          {
            id: "walkie-talkie",
            prompt: "A walkie-talkie is commonly used as an example of which mode?",
            options: ["Simplex", "Half-duplex", "Full-duplex", "Broadcast"],
            answer: "Half-duplex",
            explanation: "Both people can communicate, but only one should speak at a time."
          }
        ]
      }
    ]
  },
  {
    id: "operating-systems",
    title: "Operating Systems",
    summary: "OS basics, history, types, kernel, and core services.",
    concepts: [
      {
        id: "os-basics",
        title: "OS And Kernel",
        summary: "An operating system controls hardware and provides services to programs.",
        keyPoints: [
          "The OS works as a control program.",
          "The kernel is the core part of the OS.",
          "The OS manages processes, memory, files, and devices."
        ],
        visualType: "cards",
        example: "When an app opens a file, the OS coordinates storage access and permissions.",
        practice: {
          type: "classification",
          prompt: "Classify OS responsibilities such as process, memory, and file management."
        },
        quiz: [
          {
            id: "kernel-core",
            prompt: "What is the core part of an operating system called?",
            options: ["Shell", "Kernel", "Folder", "Compiler"],
            answer: "Kernel",
            explanation: "The kernel is the central component that manages system resources."
          }
        ]
      },
      {
        id: "os-types",
        title: "Types Of Operating Systems",
        summary: "Different OS types solve different scheduling and response needs.",
        keyPoints: [
          "Batch systems run jobs with little user interaction.",
          "Time-sharing systems provide interactive multitasking.",
          "Real-time systems respond within strict time limits.",
          "Parallel systems use tightly coupled processors.",
          "Distributed systems use loosely coupled computers connected by a network."
        ],
        visualType: "timeline",
        example: "Airbag control is a hard real-time example because late response can be dangerous.",
        practice: {
          type: "matching",
          prompt: "Match OS types with their defining features."
        },
        quiz: [
          {
            id: "spooling",
            prompt: "What does spooling help with in batch processing?",
            options: ["Printing and peripheral job handling", "Only graphics rendering", "Only file deletion", "Password encryption"],
            answer: "Printing and peripheral job handling",
            explanation: "Spooling queues jobs for peripheral devices such as printers."
          }
        ]
      }
    ]
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    summary: "Database basics, ACID, data models, schema, metadata, and keys.",
    concepts: [
      {
        id: "database-dbms",
        title: "Database vs DBMS",
        summary: "A database stores organized data, while a DBMS manages it.",
        keyPoints: [
          "A database is a collection of related data.",
          "A DBMS is software used to create, manage, and query databases.",
          "DBMS applications include banking, college records, ticket booking, and inventory."
        ],
        visualType: "cards",
        example: "Student records are data; MySQL or SQLite can be used as DBMS software.",
        practice: {
          type: "classification",
          prompt: "Classify examples as database, DBMS, or application."
        },
        quiz: [
          {
            id: "dbms-software",
            prompt: "Which option is DBMS software?",
            options: ["A student table", "SQLite", "A roll number", "A printed report"],
            answer: "SQLite",
            explanation: "SQLite is software that manages relational database data."
          }
        ]
      },
      {
        id: "acid-properties",
        title: "ACID Properties",
        summary: "ACID explains reliable database transaction behavior.",
        keyPoints: [
          "Atomicity means all operations complete or none do.",
          "Consistency keeps the database valid after a transaction.",
          "Isolation keeps concurrent transactions from interfering with each other.",
          "Durability means committed changes survive failures."
        ],
        visualType: "cards",
        example: "In a money transfer, debit and credit should both happen or both fail.",
        practice: {
          type: "flashcards",
          prompt: "Review each ACID property with a transaction example."
        },
        quiz: [
          {
            id: "acid-durability",
            prompt: "Which ACID property says committed data should not disappear after a power failure?",
            options: ["Atomicity", "Consistency", "Isolation", "Durability"],
            answer: "Durability",
            explanation: "Durability protects committed changes after system failure."
          }
        ]
      },
      {
        id: "keys-schema",
        title: "Schema, Metadata, And Keys",
        summary: "Schemas describe structure; keys identify rows.",
        keyPoints: [
          "A schema defines tables, columns, data types, and relationships.",
          "Metadata is data about data.",
          "A primary key uniquely identifies each row and cannot be null.",
          "A unique key prevents duplicate values in a column."
        ],
        visualType: "table",
        example: "In Students(id, name, email), id can be the primary key and email can be unique.",
        practice: {
          type: "classification",
          prompt: "Identify primary key, unique key, schema, and metadata examples."
        },
        quiz: [
          {
            id: "primary-key",
            prompt: "Which key is usually chosen to uniquely identify every row?",
            options: ["Foreign key", "Primary key", "Sort key", "Display key"],
            answer: "Primary key",
            explanation: "A primary key is the main unique identifier for table rows."
          }
        ]
      },
      {
        id: "data-models",
        title: "DBMS Data Models",
        summary: "A data model defines how data is logically organized.",
        keyPoints: [
          "The relational model stores data in tables with rows and columns.",
          "The hierarchical model organizes records as a tree.",
          "The network model connects records using record and set structures.",
          "The object-oriented model stores data as objects with persistence and encapsulation."
        ],
        visualType: "cards",
        example: "A student table is relational; a family tree is a simple hierarchical example.",
        practice: {
          type: "matching",
          prompt: "Match each DBMS data model with its structure."
        },
        quiz: [
          {
            id: "relational-model",
            prompt: "Which data model organizes data as tables, rows, and columns?",
            options: ["Relational", "Hierarchical", "Network", "Object-oriented"],
            answer: "Relational",
            explanation: "The relational model represents data using tables made of rows and columns."
          }
        ]
      }
    ]
  },
  {
    id: "sql-dos",
    title: "SQL & MS-DOS",
    summary: "SQL DDL/DML and common internal/external DOS commands.",
    concepts: [
      {
        id: "sql-basics",
        title: "SQL, DDL, And DML",
        summary: "SQL is used to define and manipulate relational database data.",
        keyPoints: [
          "DDL commands define database objects such as tables.",
          "DML commands insert, update, delete, and select data.",
          "CREATE, ALTER, and DROP are common DDL commands.",
          "SELECT, INSERT, UPDATE, and DELETE are common DML commands."
        ],
        visualType: "sql",
        example: "CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);",
        practice: {
          type: "sql",
          prompt: "Run SQL commands against a sample student database."
        },
        quiz: [
          {
            id: "ddl-create",
            prompt: "Which command is part of DDL?",
            options: ["CREATE", "INSERT", "UPDATE", "SELECT"],
            answer: "CREATE",
            explanation: "CREATE defines a database object, so it belongs to DDL."
          }
        ]
      },
      {
        id: "dos-commands",
        title: "MS-DOS Commands",
        summary: "DOS commands help manage files, folders, and system information.",
        keyPoints: [
          "Internal commands are built into the command interpreter.",
          "External commands are separate executable utilities.",
          "DIR lists files and folders.",
          "COPY copies files from one path to another."
        ],
        visualType: "simulator",
        example: "DIR shows directory contents; VER shows the DOS version.",
        practice: {
          type: "command",
          prompt: "Try safe DOS commands in the simulator."
        },
        quiz: [
          {
            id: "dir-command",
            prompt: "Which DOS command lists files and folders?",
            options: ["DIR", "CLS", "VER", "TYPE"],
            answer: "DIR",
            explanation: "DIR displays the contents of the current directory."
          }
        ]
      }
    ]
  },
  {
    id: "windows-office",
    title: "MS Windows & Office Tools",
    summary: "Windows features, desktop objects, standard tools, and file types.",
    concepts: [
      {
        id: "windows-features",
        title: "Windows Features",
        summary: "Windows provides a graphical environment for working with files and apps.",
        keyPoints: [
          "GUI means users interact through windows, icons, menus, and pointers.",
          "Multitasking means running multiple programs at the same time.",
          "Clipboard supports cut, copy, and paste.",
          "WYSIWYG means what you see is what you get.",
          "OLE allows objects from one application to be embedded or linked in another."
        ],
        visualType: "cards",
        example: "Copy text in WordPad and paste it into Notepad using the clipboard.",
        practice: {
          type: "flashcards",
          prompt: "Review Windows feature terms and examples."
        },
        quiz: [
          {
            id: "wysiwyg",
            prompt: "What does WYSIWYG mean?",
            options: ["What You See Is What You Get", "Windows System Graph", "Write Your System In Word", "Web Yielding System"],
            answer: "What You See Is What You Get",
            explanation: "WYSIWYG means the on-screen result resembles the final output."
          }
        ]
      },
      {
        id: "standard-tools",
        title: "Standard Tools",
        summary: "Windows includes simple tools for text, images, and calculations.",
        keyPoints: [
          "My Computer gives access to drives and files.",
          "Recycle Bin stores deleted files before permanent removal.",
          "Taskbar shows open programs and quick access controls.",
          "Start Menu gives access to programs and system options.",
          "Notepad is used for plain text files.",
          "WordPad supports richer text formatting than Notepad.",
          "MS Paint creates and edits bitmap images.",
          "Calculator performs basic and scientific calculations."
        ],
        visualType: "table",
        example: "RTF supports formatting; TXT stores plain text.",
        practice: {
          type: "matching",
          prompt: "Match each Windows tool with its use."
        },
        quiz: [
          {
            id: "paint-bmp",
            prompt: "Which tool is commonly associated with BMP image files?",
            options: ["Notepad", "MS Paint", "Calculator", "Recycle Bin"],
            answer: "MS Paint",
            explanation: "MS Paint is used to create and edit bitmap image files."
          }
        ]
      }
    ]
  },
  {
    id: "io-linux-unix",
    title: "I/O Devices, Linux & Unix",
    summary: "Input/output device classification and basic command-line commands.",
    concepts: [
      {
        id: "io-devices",
        title: "I/O Devices",
        summary: "Input devices send data to the computer; output devices show results.",
        keyPoints: [
          "Keyboard, mouse, scanner, and microphone are input devices.",
          "Monitor, printer, speaker, and projector are output devices.",
          "Some devices, such as touchscreens, can perform both input and output."
        ],
        visualType: "table",
        example: "A printer is output because it produces information from the computer.",
        practice: {
          type: "classification",
          prompt: "Classify devices as input, output, or both."
        },
        quiz: [
          {
            id: "input-device",
            prompt: "Which device is mainly an input device?",
            options: ["Keyboard", "Monitor", "Printer", "Speaker"],
            answer: "Keyboard",
            explanation: "A keyboard sends typed data into the computer."
          }
        ]
      },
      {
        id: "linux-unix-commands",
        title: "Linux And Unix Commands",
        summary: "Linux and Unix commands manage files, folders, and system information.",
        keyPoints: [
          "pwd shows the current directory.",
          "ls lists files and folders.",
          "cd changes directory.",
          "cp copies files."
        ],
        visualType: "simulator",
        example: "pwd prints the current working directory.",
        practice: {
          type: "command",
          prompt: "Try safe Linux and Unix commands in the simulator."
        },
        quiz: [
          {
            id: "pwd-command",
            prompt: "Which Linux/Unix command prints the current directory?",
            options: ["pwd", "ls", "cp", "rm"],
            answer: "pwd",
            explanation: "pwd means print working directory."
          }
        ]
      }
    ]
  }
];
```

- [ ] **Step 5: Run data test**

Run: `npm test -- src/data/topics.test.ts`

Expected: PASS.

- [ ] **Step 6: Commit data model**

```bash
git add src/types.ts src/data/topics.ts src/data/topics.test.ts
git commit -m "feat: add syllabus topic data"
```

---

### Task 3: Progress Tracking

**Files:**
- Create: `src/utils/progress.ts`
- Create: `src/utils/progress.test.ts`

- [ ] **Step 1: Create failing progress tests**

`src/utils/progress.test.ts`:

```ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/utils/progress.test.ts`

Expected: FAIL because `src/utils/progress.ts` does not exist.

- [ ] **Step 3: Add progress helpers**

`src/utils/progress.ts`:

```ts
const STORAGE_KEY = "cs-exam-lab-progress";

export type ProgressState = {
  studiedConceptIds: string[];
  completedPracticeIds: string[];
  quizAttempts: number;
  correctQuizAnswers: number;
};

const emptyProgress: ProgressState = {
  studiedConceptIds: [],
  completedPracticeIds: [],
  quizAttempts: 0,
  correctQuizAnswers: 0
};

export function loadProgress(): ProgressState {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return emptyProgress;
  }

  try {
    const parsed = JSON.parse(stored) as Partial<ProgressState>;
    return {
      studiedConceptIds: parsed.studiedConceptIds ?? [],
      completedPracticeIds: parsed.completedPracticeIds ?? [],
      quizAttempts: parsed.quizAttempts ?? 0,
      correctQuizAnswers: parsed.correctQuizAnswers ?? 0
    };
  } catch {
    return emptyProgress;
  }
}

function saveProgress(progress: ProgressState): ProgressState {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  return progress;
}

function addUnique(items: string[], item: string): string[] {
  return items.includes(item) ? items : [...items, item];
}

export function markConceptStudied(conceptId: string): ProgressState {
  const progress = loadProgress();
  return saveProgress({
    ...progress,
    studiedConceptIds: addUnique(progress.studiedConceptIds, conceptId)
  });
}

export function markPracticeCompleted(conceptId: string): ProgressState {
  const progress = loadProgress();
  return saveProgress({
    ...progress,
    completedPracticeIds: addUnique(progress.completedPracticeIds, conceptId)
  });
}

export function recordQuizAttempt(isCorrect: boolean): ProgressState {
  const progress = loadProgress();
  return saveProgress({
    ...progress,
    quizAttempts: progress.quizAttempts + 1,
    correctQuizAnswers: progress.correctQuizAnswers + (isCorrect ? 1 : 0)
  });
}
```

- [ ] **Step 4: Run progress tests**

Run: `npm test -- src/utils/progress.test.ts`

Expected: PASS.

- [ ] **Step 5: Commit progress helpers**

```bash
git add src/utils/progress.ts src/utils/progress.test.ts
git commit -m "feat: add local progress tracking"
```

---

### Task 4: Command Simulator

**Files:**
- Create: `src/utils/commandSimulator.ts`
- Create: `src/utils/commandSimulator.test.ts`

- [ ] **Step 1: Create failing simulator tests**

`src/utils/commandSimulator.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { runCommand } from "./commandSimulator";

describe("runCommand", () => {
  it("returns educational output for known DOS commands", () => {
    expect(runCommand("DIR").output).toContain("STUDENTS");
    expect(runCommand("ver").output).toContain("MS-DOS");
  });

  it("returns educational output for known Linux commands", () => {
    expect(runCommand("pwd").output).toBe("/home/student");
    expect(runCommand("ls").output).toContain("notes.txt");
  });

  it("rejects unsupported commands safely", () => {
    expect(runCommand("shutdown").output).toContain("not available");
    expect(runCommand("shutdown").kind).toBe("error");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/utils/commandSimulator.test.ts`

Expected: FAIL because `src/utils/commandSimulator.ts` does not exist.

- [ ] **Step 3: Add simulator**

`src/utils/commandSimulator.ts`:

```ts
export type CommandResult = {
  command: string;
  output: string;
  kind: "success" | "info" | "error";
};

const outputs: Record<string, string> = {
  DIR: " Directory of C:\\\\STUDENTS\\n\\nNOTES    TXT\\nDBMS     TXT\\nNETWORK  TXT",
  CLS: "Screen cleared in the simulator.",
  COPY: "COPY duplicates one or more files. Example: COPY NOTES.TXT BACKUP.TXT",
  CD: "CD changes the current directory. Example: CD STUDENTS",
  MD: "MD creates a new directory. Example: MD EXAM",
  RD: "RD removes an empty directory. Example: RD OLD",
  DEL: "DEL deletes files. Example: DEL TEMP.TXT",
  TYPE: "TYPE displays a text file. Example: TYPE NOTES.TXT",
  VER: "MS-DOS Version 6.22 (simulated)",
  TIME: "Current simulated time: 10:30:00",
  DATE: "Current simulated date: 31-05-2026",
  FORMAT: "FORMAT prepares a disk for use. It is shown here as theory only.",
  CHKDSK: "CHKDSK checks a disk and displays a status report.",
  ATTRIB: "ATTRIB displays or changes file attributes.",
  XCOPY: "XCOPY copies files and directory trees.",
  UNDELETE: "UNDELETE attempts to recover deleted files in older DOS systems.",
  ls: "notes.txt  dbms.txt  network.txt",
  clear: "Screen cleared in the simulator.",
  cp: "cp copies files. Example: cp notes.txt backup.txt",
  cd: "cd changes directory. Example: cd exam",
  mkdir: "mkdir creates a directory. Example: mkdir revision",
  rmdir: "rmdir removes an empty directory. Example: rmdir old",
  rm: "rm removes files. Example: rm temp.txt",
  cat: "cat displays file contents. Example: cat notes.txt",
  pwd: "/home/student",
  date: "Sun May 31 10:30:00 IST 2026"
};

export function runCommand(input: string): CommandResult {
  const command = input.trim();
  if (!command) {
    return {
      command,
      output: "Type a DOS, Linux, or Unix command to practice.",
      kind: "info"
    };
  }

  const normalized = outputs[command] ? command : command.toUpperCase();
  const output = outputs[normalized] ?? outputs[command.toLowerCase()];

  if (!output) {
    return {
      command,
      output: `"${command}" is not available in this learning simulator. Try DIR, VER, DATE, ls, pwd, or cp.`,
      kind: "error"
    };
  }

  return {
    command,
    output,
    kind: "success"
  };
}
```

- [ ] **Step 4: Run simulator tests**

Run: `npm test -- src/utils/commandSimulator.test.ts`

Expected: PASS.

- [ ] **Step 5: Commit simulator**

```bash
git add src/utils/commandSimulator.ts src/utils/commandSimulator.test.ts
git commit -m "feat: add safe command simulator"
```

---

### Task 5: Core App Layout

**Files:**
- Create: `src/App.tsx`
- Create: `src/components/Sidebar.tsx`
- Create: `src/components/ConceptPanel.tsx`
- Create: `src/components/VisualAid.tsx`
- Create: `src/components/ProgressSummary.tsx`
- Create: `src/styles.css`

- [ ] **Step 1: Add sidebar component**

`src/components/Sidebar.tsx`:

```tsx
import type { TopicUnit } from "../types";

type SidebarProps = {
  units: TopicUnit[];
  selectedConceptId: string;
  onSelectConcept: (unitId: string, conceptId: string) => void;
};

export function Sidebar({ units, selectedConceptId, onSelectConcept }: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Syllabus navigation">
      <div className="brand">
        <span className="brand-mark">CS</span>
        <div>
          <strong>Exam Lab</strong>
          <small>Interactive revision</small>
        </div>
      </div>
      <nav className="unit-list">
        {units.map((unit, index) => (
          <section className="unit-group" key={unit.id}>
            <h2>{index + 1}. {unit.title}</h2>
            {unit.concepts.map((concept) => (
              <button
                className={concept.id === selectedConceptId ? "concept-link active" : "concept-link"}
                key={concept.id}
                onClick={() => onSelectConcept(unit.id, concept.id)}
                type="button"
              >
                {concept.title}
              </button>
            ))}
          </section>
        ))}
      </nav>
    </aside>
  );
}
```

- [ ] **Step 2: Add concept panel**

`src/components/ConceptPanel.tsx`:

```tsx
import { useState } from "react";
import type { Concept } from "../types";

type ConceptPanelProps = {
  concept: Concept;
};

export function ConceptPanel({ concept }: ConceptPanelProps) {
  return (
    <section className="panel concept-panel">
      <p className="eyebrow">Short Notes</p>
      <h1>{concept.title}</h1>
      <p className="summary">{concept.summary}</p>
      <ul className="key-points">
        {concept.keyPoints.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="example-box">
        <span>Example</span>
        <p>{concept.example}</p>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add visual aid component**

`src/components/VisualAid.tsx`:

```tsx
import type { Concept } from "../types";

type VisualAidProps = {
  concept: Concept;
};

export function VisualAid({ concept }: VisualAidProps) {
  if (concept.visualType === "diagram") {
    return (
      <section className="panel">
        <p className="eyebrow">Visual Aid</p>
        <div className="topology-demo">
          <span>Mesh</span>
          <span>Star</span>
          <span>Bus</span>
          <span>Ring</span>
        </div>
      </section>
    );
  }

  if (concept.visualType === "timeline") {
    return (
      <section className="panel">
        <p className="eyebrow">Timeline</p>
        <div className="timeline">
          <span>No OS</span>
          <span>Batch</span>
          <span>Time-sharing</span>
          <span>GUI</span>
        </div>
      </section>
    );
  }

  if (concept.visualType === "table") {
    return (
      <section className="panel">
        <p className="eyebrow">Quick Table</p>
        <table>
          <tbody>
            {concept.keyPoints.slice(0, 4).map((point, index) => (
              <tr key={point}>
                <th>Point {index + 1}</th>
                <td>{point}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  }

  return (
    <section className="panel">
      <p className="eyebrow">Memory Cards</p>
      <div className="card-grid">
        {concept.keyPoints.map((point) => (
          <article className="mini-card" key={point}>{point}</article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Add progress summary**

`src/components/ProgressSummary.tsx`:

```tsx
import type { ProgressState } from "../utils/progress";

type ProgressSummaryProps = {
  progress: ProgressState;
  totalConcepts: number;
};

export function ProgressSummary({ progress, totalConcepts }: ProgressSummaryProps) {
  const studied = progress.studiedConceptIds.length;
  const practiced = progress.completedPracticeIds.length;
  const quizScore = progress.quizAttempts === 0
    ? "0%"
    : `${Math.round((progress.correctQuizAnswers / progress.quizAttempts) * 100)}%`;

  return (
    <section className="progress-strip" aria-label="Progress summary">
      <div><strong>{studied}/{totalConcepts}</strong><span>Studied</span></div>
      <div><strong>{practiced}/{totalConcepts}</strong><span>Practiced</span></div>
      <div><strong>{quizScore}</strong><span>Quiz accuracy</span></div>
    </section>
  );
}
```

- [ ] **Step 5: Add top-level app**

`src/App.tsx`:

```tsx
import { useMemo, useState } from "react";
import { ConceptPanel } from "./components/ConceptPanel";
import { ProgressSummary } from "./components/ProgressSummary";
import { Sidebar } from "./components/Sidebar";
import { VisualAid } from "./components/VisualAid";
import { topicUnits } from "./data/topics";
import { loadProgress, markConceptStudied } from "./utils/progress";

export default function App() {
  const firstUnit = topicUnits[0];
  const firstConcept = firstUnit.concepts[0];
  const [selectedUnitId, setSelectedUnitId] = useState(firstUnit.id);
  const [selectedConceptId, setSelectedConceptId] = useState(firstConcept.id);
  const [progress, setProgress] = useState(loadProgress);

  const selectedUnit = topicUnits.find((unit) => unit.id === selectedUnitId) ?? firstUnit;
  const selectedConcept = selectedUnit.concepts.find((concept) => concept.id === selectedConceptId) ?? selectedUnit.concepts[0];
  const totalConcepts = useMemo(() => topicUnits.reduce((count, unit) => count + unit.concepts.length, 0), []);

  function handleSelectConcept(unitId: string, conceptId: string) {
    setSelectedUnitId(unitId);
    setSelectedConceptId(conceptId);
    setProgress(markConceptStudied(conceptId));
  }

  return (
    <div className="app-shell">
      <Sidebar
        units={topicUnits}
        selectedConceptId={selectedConcept.id}
        onSelectConcept={handleSelectConcept}
      />
      <main className="workspace">
        <ProgressSummary progress={progress} totalConcepts={totalConcepts} />
        <div className="workspace-header">
          <p className="eyebrow">{selectedUnit.title}</p>
          <h1>{selectedConcept.title}</h1>
          <p>{selectedUnit.summary}</p>
        </div>
        <div className="learning-grid">
          <ConceptPanel concept={selectedConcept} />
          <VisualAid concept={selectedConcept} />
        </div>
      </main>
    </div>
  );
}
```

- [ ] **Step 6: Add app styles**

`src/styles.css`:

```css
:root {
  color: #16202a;
  background: #f4f7f8;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
}

button, input, textarea {
  font: inherit;
}

.app-shell {
  display: grid;
  grid-template-columns: 300px 1fr;
  min-height: 100vh;
}

.sidebar {
  background: #102331;
  color: #f7fbfc;
  padding: 24px 18px;
  overflow-y: auto;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 26px;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: #48c7b6;
  color: #102331;
  font-weight: 800;
}

.brand small,
.progress-strip span,
.eyebrow {
  display: block;
  color: #647681;
  font-size: 0.78rem;
}

.unit-group {
  border-top: 1px solid rgba(255,255,255,0.14);
  padding: 14px 0;
}

.unit-group h2 {
  font-size: 0.86rem;
  line-height: 1.35;
  margin: 0 0 10px;
  color: #c9f1ec;
}

.concept-link {
  width: 100%;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #e8f1f3;
  cursor: pointer;
  display: block;
  margin: 4px 0;
  padding: 9px 10px;
  text-align: left;
}

.concept-link:hover,
.concept-link.active {
  background: rgba(72,199,182,0.18);
  color: #ffffff;
}

.workspace {
  padding: 28px;
  overflow-x: hidden;
}

.progress-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 22px;
}

.progress-strip div,
.panel {
  background: #ffffff;
  border: 1px solid #dbe5e8;
  border-radius: 8px;
  box-shadow: 0 10px 30px rgba(20, 40, 50, 0.06);
}

.progress-strip div {
  padding: 14px 16px;
}

.progress-strip strong {
  display: block;
  font-size: 1.3rem;
}

.workspace-header {
  margin-bottom: 22px;
  max-width: 900px;
}

.workspace-header h1,
.concept-panel h1 {
  margin: 4px 0 8px;
  font-size: clamp(1.6rem, 2vw, 2.3rem);
}

.learning-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
  gap: 18px;
}

.panel {
  padding: 20px;
}

.summary {
  color: #44545f;
}

.key-points {
  margin: 18px 0;
  padding-left: 20px;
}

.key-points li {
  margin: 8px 0;
}

.example-box {
  background: #eef7f5;
  border-left: 4px solid #2aa995;
  border-radius: 6px;
  padding: 12px 14px;
}

.example-box span {
  color: #236f65;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.75rem;
}

.card-grid {
  display: grid;
  gap: 10px;
}

.mini-card,
.topology-demo span,
.timeline span {
  background: #f6fafb;
  border: 1px solid #dce8eb;
  border-radius: 8px;
  padding: 12px;
}

.topology-demo,
.timeline {
  display: grid;
  gap: 10px;
}

table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  border-bottom: 1px solid #e1eaed;
  padding: 10px;
  text-align: left;
  vertical-align: top;
}

@media (max-width: 900px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .sidebar {
    max-height: 45vh;
  }

  .learning-grid,
  .progress-strip {
    grid-template-columns: 1fr;
  }

  .workspace {
    padding: 18px;
  }
}
```

- [ ] **Step 7: Run build**

Run: `npm run build`

Expected: PASS.

- [ ] **Step 8: Commit core layout**

```bash
git add src/App.tsx src/components/Sidebar.tsx src/components/ConceptPanel.tsx src/components/VisualAid.tsx src/components/ProgressSummary.tsx src/styles.css
git commit -m "feat: add learning workspace layout"
```

---

### Task 6: Quiz And Practice Panels

**Files:**
- Create: `src/components/QuizPanel.tsx`
- Create: `src/components/QuizPanel.test.tsx`
- Create: `src/components/PracticePanel.tsx`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Create failing quiz test**

`src/components/QuizPanel.test.tsx`:

```tsx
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

describe("QuizPanel", () => {
  it("shows feedback after a correct answer", async () => {
    const onAnswered = vi.fn();
    render(<QuizPanel questions={[question]} onAnswered={onAnswered} />);

    await userEvent.click(screen.getByRole("button", { name: "CREATE" }));
    expect(screen.getByText("Correct")).toBeInTheDocument();
    expect(screen.getByText("CREATE defines database objects.")).toBeInTheDocument();
    expect(onAnswered).toHaveBeenCalledWith(true);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- src/components/QuizPanel.test.tsx`

Expected: FAIL because `QuizPanel` does not exist.

- [ ] **Step 3: Add quiz panel**

`src/components/QuizPanel.tsx`:

```tsx
import { useState } from "react";
import type { QuizQuestion } from "../types";

type QuizPanelProps = {
  questions: QuizQuestion[];
  onAnswered: (isCorrect: boolean) => void;
};

export function QuizPanel({ questions, onAnswered }: QuizPanelProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const question = questions[index];
  const isCorrect = selected === question.answer;

  function answer(option: string) {
    if (selected) {
      return;
    }
    setSelected(option);
    onAnswered(option === question.answer);
  }

  function nextQuestion() {
    setSelected(null);
    setIndex((current) => (current + 1) % questions.length);
  }

  return (
    <section className="panel quiz-panel">
      <p className="eyebrow">Exam Check</p>
      <h2>{question.prompt}</h2>
      <div className="quiz-options">
        {question.options.map((option) => (
          <button
            className={selected === option ? "quiz-option selected" : "quiz-option"}
            key={option}
            onClick={() => answer(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
      {selected && (
        <div className={isCorrect ? "feedback correct" : "feedback incorrect"}>
          <strong>{isCorrect ? "Correct" : "Revise this"}</strong>
          <p>{question.explanation}</p>
          <button className="secondary-button" onClick={nextQuestion} type="button">Try another</button>
        </div>
      )}
    </section>
  );
}
```

- [ ] **Step 4: Add practice panel**

`src/components/PracticePanel.tsx`:

```tsx
import type { Concept } from "../types";

type PracticePanelProps = {
  concept: Concept;
  onComplete: () => void;
};

export function PracticePanel({ concept, onComplete }: PracticePanelProps) {
  const practice = concept.practice;

  if (practice.type === "calculator") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Practice</p>
        <h2>Mesh Link Calculator</h2>
        <MeshCalculator onComplete={onComplete} />
      </section>
    );
  }

  if (practice.items?.length) {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Practice</p>
        <h2>{practice.prompt}</h2>
        <div className="practice-list">
          {practice.items.map((item) => (
            <div className="practice-row" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
        <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
      </section>
    );
  }

  return (
    <section className="panel practice-panel">
      <p className="eyebrow">Practice</p>
      <h2>{practice.prompt}</h2>
      <p>This activity reinforces the current concept with quick recall.</p>
      <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
    </section>
  );
}

function MeshCalculator({ onComplete }: { onComplete: () => void }) {
  const [nodes, setNodes] = useState(5);
  const links = (nodes * (nodes - 1)) / 2;

  return (
    <div className="calculator">
      <label htmlFor="nodes">Number of nodes</label>
      <input
        id="nodes"
        min={2}
        max={20}
        onChange={(event) => setNodes(Number(event.target.value))}
        type="number"
        value={nodes}
      />
      <p><strong>{links}</strong> links using n(n-1)/2</p>
      <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
    </div>
  );
}
```

- [ ] **Step 5: Wire panels into `App.tsx`**

Replace `src/App.tsx` with:

```tsx
import { useMemo, useState } from "react";
import { ConceptPanel } from "./components/ConceptPanel";
import { PracticePanel } from "./components/PracticePanel";
import { ProgressSummary } from "./components/ProgressSummary";
import { QuizPanel } from "./components/QuizPanel";
import { Sidebar } from "./components/Sidebar";
import { VisualAid } from "./components/VisualAid";
import { topicUnits } from "./data/topics";
import { loadProgress, markConceptStudied, markPracticeCompleted, recordQuizAttempt } from "./utils/progress";

export default function App() {
  const firstUnit = topicUnits[0];
  const firstConcept = firstUnit.concepts[0];
  const [selectedUnitId, setSelectedUnitId] = useState(firstUnit.id);
  const [selectedConceptId, setSelectedConceptId] = useState(firstConcept.id);
  const [progress, setProgress] = useState(loadProgress);

  const selectedUnit = topicUnits.find((unit) => unit.id === selectedUnitId) ?? firstUnit;
  const selectedConcept = selectedUnit.concepts.find((concept) => concept.id === selectedConceptId) ?? selectedUnit.concepts[0];
  const totalConcepts = useMemo(() => topicUnits.reduce((count, unit) => count + unit.concepts.length, 0), []);

  function handleSelectConcept(unitId: string, conceptId: string) {
    setSelectedUnitId(unitId);
    setSelectedConceptId(conceptId);
    setProgress(markConceptStudied(conceptId));
  }

  function handlePracticeComplete() {
    setProgress(markPracticeCompleted(selectedConcept.id));
  }

  function handleQuizAnswered(isCorrect: boolean) {
    setProgress(recordQuizAttempt(isCorrect));
  }

  return (
    <div className="app-shell">
      <Sidebar
        units={topicUnits}
        selectedConceptId={selectedConcept.id}
        onSelectConcept={handleSelectConcept}
      />
      <main className="workspace">
        <ProgressSummary progress={progress} totalConcepts={totalConcepts} />
        <div className="workspace-header">
          <p className="eyebrow">{selectedUnit.title}</p>
          <h1>{selectedConcept.title}</h1>
          <p>{selectedUnit.summary}</p>
        </div>
        <div className="learning-grid">
          <ConceptPanel concept={selectedConcept} />
          <VisualAid concept={selectedConcept} />
          <PracticePanel concept={selectedConcept} onComplete={handlePracticeComplete} />
          <QuizPanel questions={selectedConcept.quiz} onAnswered={handleQuizAnswered} />
        </div>
      </main>
    </div>
  );
}
```

- [ ] **Step 6: Add panel styles**

Append to `src/styles.css`:

```css
.quiz-panel h2,
.practice-panel h2 {
  font-size: 1.05rem;
  margin-top: 4px;
}

.quiz-options,
.practice-list {
  display: grid;
  gap: 10px;
}

.quiz-option,
.primary-button,
.secondary-button {
  border: 1px solid #c8d8dc;
  border-radius: 8px;
  cursor: pointer;
  padding: 10px 12px;
}

.quiz-option {
  background: #ffffff;
  color: #16202a;
  text-align: left;
}

.quiz-option:hover,
.quiz-option.selected {
  border-color: #2aa995;
  background: #eef8f6;
}

.primary-button {
  background: #236f65;
  color: #ffffff;
}

.secondary-button {
  background: #ffffff;
  color: #236f65;
}

.feedback {
  border-radius: 8px;
  margin-top: 12px;
  padding: 12px;
}

.feedback.correct {
  background: #ecf8ef;
  color: #1d6933;
}

.feedback.incorrect {
  background: #fff3e5;
  color: #8a4b05;
}

.practice-row {
  align-items: center;
  background: #f6fafb;
  border: 1px solid #dce8eb;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
}

.calculator {
  display: grid;
  gap: 10px;
}

.calculator input {
  border: 1px solid #c8d8dc;
  border-radius: 8px;
  padding: 10px;
  width: 100%;
}
```

- [ ] **Step 7: Run quiz test and build**

Run: `npm test -- src/components/QuizPanel.test.tsx`

Expected: PASS.

Run: `npm run build`

Expected: PASS.

- [ ] **Step 8: Commit quiz and practice**

```bash
git add src/App.tsx src/components/QuizPanel.tsx src/components/QuizPanel.test.tsx src/components/PracticePanel.tsx src/styles.css
git commit -m "feat: add quiz and practice panels"
```

---

### Task 7: SQL Lab

**Files:**
- Create: `src/components/SqlLab.tsx`
- Modify: `src/components/PracticePanel.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Add SQL lab component**

`src/components/SqlLab.tsx`:

```tsx
import { useState } from "react";
import initSqlJs, { type Database } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";

type QueryResult = {
  columns: string[];
  values: unknown[][];
};

const seedSql = `
CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  course TEXT NOT NULL
);

INSERT INTO students (name, course) VALUES
  ('Asha', 'DBMS'),
  ('Ravi', 'Networking'),
  ('Meena', 'Operating Systems');
`;

const starterQuery = "SELECT * FROM students;";

type SqlLabProps = {
  onComplete: () => void;
};

export function SqlLab({ onComplete }: SqlLabProps) {
  const [query, setQuery] = useState(starterQuery);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [message, setMessage] = useState("Run the starter query to see sample rows.");
  const [isRunning, setIsRunning] = useState(false);

  async function createDatabase(): Promise<Database> {
    const SQL = await initSqlJs({ locateFile: () => wasmUrl });
    const db = new SQL.Database();
    db.run(seedSql);
    return db;
  }

  async function runQuery() {
    setIsRunning(true);
    try {
      const db = await createDatabase();
      const results = db.exec(query);
      const first = results[0];
      setResult(first ? { columns: first.columns, values: first.values } : { columns: ["Result"], values: [["Command completed."]] });
      setMessage("SQL ran successfully.");
      onComplete();
      db.close();
    } catch (error) {
      setResult(null);
      setMessage(error instanceof Error ? error.message : "The SQL command could not run.");
    } finally {
      setIsRunning(false);
    }
  }

  function resetQuery() {
    setQuery(starterQuery);
    setResult(null);
    setMessage("Starter query restored.");
  }

  return (
    <section className="sql-lab">
      <textarea
        aria-label="SQL editor"
        onChange={(event) => setQuery(event.target.value)}
        rows={7}
        value={query}
      />
      <div className="button-row">
        <button className="primary-button" disabled={isRunning} onClick={runQuery} type="button">
          {isRunning ? "Running..." : "Run SQL"}
        </button>
        <button className="secondary-button" onClick={resetQuery} type="button">Reset</button>
      </div>
      <p className="lab-message">{message}</p>
      {result && (
        <div className="result-table">
          <table>
            <thead>
              <tr>
                {result.columns.map((column) => <th key={column}>{column}</th>)}
              </tr>
            </thead>
            <tbody>
              {result.values.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((value, cellIndex) => <td key={cellIndex}>{String(value)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
```

- [ ] **Step 2: Route SQL practice through `PracticePanel.tsx`**

Replace `src/components/PracticePanel.tsx` with:

```tsx
import { useState } from "react";
import type { Concept } from "../types";
import { SqlLab } from "./SqlLab";

type PracticePanelProps = {
  concept: Concept;
  onComplete: () => void;
};

export function PracticePanel({ concept, onComplete }: PracticePanelProps) {
  const practice = concept.practice;

  if (practice.type === "sql") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">SQL Lab</p>
        <h2>{practice.prompt}</h2>
        <SqlLab onComplete={onComplete} />
      </section>
    );
  }

  if (practice.type === "calculator") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Practice</p>
        <h2>Mesh Link Calculator</h2>
        <MeshCalculator onComplete={onComplete} />
      </section>
    );
  }

  if (practice.items?.length) {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Practice</p>
        <h2>{practice.prompt}</h2>
        <div className="practice-list">
          {practice.items.map((item) => (
            <div className="practice-row" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
        <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
      </section>
    );
  }

  return (
    <section className="panel practice-panel">
      <p className="eyebrow">Practice</p>
      <h2>{practice.prompt}</h2>
      <p>This activity reinforces the current concept with quick recall.</p>
      <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
    </section>
  );
}

function MeshCalculator({ onComplete }: { onComplete: () => void }) {
  const [nodes, setNodes] = useState(5);
  const links = (nodes * (nodes - 1)) / 2;

  return (
    <div className="calculator">
      <label htmlFor="nodes">Number of nodes</label>
      <input
        id="nodes"
        min={2}
        max={20}
        onChange={(event) => setNodes(Number(event.target.value))}
        type="number"
        value={nodes}
      />
      <p><strong>{links}</strong> links using n(n-1)/2</p>
      <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
    </div>
  );
}
```

- [ ] **Step 3: Add SQL styles**

Append to `src/styles.css`:

```css
.sql-lab {
  display: grid;
  gap: 10px;
}

.sql-lab textarea,
.command-input {
  border: 1px solid #c8d8dc;
  border-radius: 8px;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  padding: 12px;
  resize: vertical;
  width: 100%;
}

.button-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.lab-message {
  color: #44545f;
  margin: 0;
}

.result-table {
  overflow-x: auto;
}
```

- [ ] **Step 4: Run build**

Run: `npm run build`

Expected: PASS.

- [ ] **Step 5: Commit SQL lab**

```bash
git add src/components/SqlLab.tsx src/components/PracticePanel.tsx src/styles.css
git commit -m "feat: add in-browser SQL lab"
```

---

### Task 8: Command Lab

**Files:**
- Create: `src/components/CommandLab.tsx`
- Modify: `src/components/PracticePanel.tsx`
- Modify: `src/styles.css`

- [ ] **Step 1: Add command lab component**

`src/components/CommandLab.tsx`:

```tsx
import { useState } from "react";
import { runCommand, type CommandResult } from "../utils/commandSimulator";

type CommandLabProps = {
  onComplete: () => void;
};

export function CommandLab({ onComplete }: CommandLabProps) {
  const [input, setInput] = useState("DIR");
  const [history, setHistory] = useState<CommandResult[]>([]);

  function submitCommand() {
    const result = runCommand(input);
    setHistory((items) => [result, ...items].slice(0, 6));
    if (result.kind === "success") {
      onComplete();
    }
  }

  return (
    <section className="command-lab">
      <div className="command-row">
        <input
          aria-label="Command input"
          className="command-input"
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              submitCommand();
            }
          }}
          value={input}
        />
        <button className="primary-button" onClick={submitCommand} type="button">Run</button>
      </div>
      <div className="terminal-output" aria-live="polite">
        {history.length === 0 ? (
          <p>Try DIR, VER, DATE, ls, pwd, or cp.</p>
        ) : history.map((item, index) => (
          <article className={item.kind} key={`${item.command}-${index}`}>
            <strong>&gt; {item.command}</strong>
            <pre>{item.output}</pre>
          </article>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Route command practice through `PracticePanel.tsx`**

Replace `src/components/PracticePanel.tsx` with:

```tsx
import { useState } from "react";
import type { Concept } from "../types";
import { SqlLab } from "./SqlLab";
import { CommandLab } from "./CommandLab";

type PracticePanelProps = {
  concept: Concept;
  onComplete: () => void;
};

export function PracticePanel({ concept, onComplete }: PracticePanelProps) {
  const practice = concept.practice;

  if (practice.type === "sql") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">SQL Lab</p>
        <h2>{practice.prompt}</h2>
        <SqlLab onComplete={onComplete} />
      </section>
    );
  }

  if (practice.type === "command") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Command Lab</p>
        <h2>{practice.prompt}</h2>
        <CommandLab onComplete={onComplete} />
      </section>
    );
  }

  if (practice.type === "calculator") {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Practice</p>
        <h2>Mesh Link Calculator</h2>
        <MeshCalculator onComplete={onComplete} />
      </section>
    );
  }

  if (practice.items?.length) {
    return (
      <section className="panel practice-panel">
        <p className="eyebrow">Practice</p>
        <h2>{practice.prompt}</h2>
        <div className="practice-list">
          {practice.items.map((item) => (
            <div className="practice-row" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
        <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
      </section>
    );
  }

  return (
    <section className="panel practice-panel">
      <p className="eyebrow">Practice</p>
      <h2>{practice.prompt}</h2>
      <p>This activity reinforces the current concept with quick recall.</p>
      <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
    </section>
  );
}

function MeshCalculator({ onComplete }: { onComplete: () => void }) {
  const [nodes, setNodes] = useState(5);
  const links = (nodes * (nodes - 1)) / 2;

  return (
    <div className="calculator">
      <label htmlFor="nodes">Number of nodes</label>
      <input
        id="nodes"
        min={2}
        max={20}
        onChange={(event) => setNodes(Number(event.target.value))}
        type="number"
        value={nodes}
      />
      <p><strong>{links}</strong> links using n(n-1)/2</p>
      <button className="primary-button" onClick={onComplete} type="button">Mark practiced</button>
    </div>
  );
}
```

- [ ] **Step 3: Add command styles**

Append to `src/styles.css`:

```css
.command-lab {
  display: grid;
  gap: 12px;
}

.command-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 10px;
}

.terminal-output {
  background: #101820;
  border-radius: 8px;
  color: #edf6f7;
  min-height: 180px;
  padding: 14px;
}

.terminal-output article {
  border-bottom: 1px solid rgba(255,255,255,0.12);
  padding: 8px 0;
}

.terminal-output article:first-child {
  padding-top: 0;
}

.terminal-output pre {
  white-space: pre-wrap;
  margin: 6px 0 0;
}

.terminal-output .error pre {
  color: #ffd0a6;
}
```

- [ ] **Step 4: Run simulator tests and build**

Run: `npm test -- src/utils/commandSimulator.test.ts`

Expected: PASS.

Run: `npm run build`

Expected: PASS.

- [ ] **Step 5: Commit command lab**

```bash
git add src/components/CommandLab.tsx src/components/PracticePanel.tsx src/styles.css
git commit -m "feat: add command practice lab"
```

---

### Task 9: Final Verification And Browser Check

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Add README**

`README.md`:

```md
# Computer Science Exam Lab

Interactive beginner-friendly exam preparation app for Computer Science fundamentals, DBMS, SQL, MS-DOS, Windows tools, I/O devices, Linux, and Unix basics.

## Run Locally

```bash
npm install
npm run dev
```

## Verify

```bash
npm test
npm run build
```

## Features

- Unit navigation for the full syllabus
- Short notes and visual aids
- Practice cards, matching activities, and mesh topology calculator
- Quiz feedback with local progress tracking
- In-browser SQLite SQL lab
- Safe DOS/Linux/Unix command simulator
```

- [ ] **Step 2: Run full test suite**

Run: `npm test`

Expected: PASS.

- [ ] **Step 3: Run production build**

Run: `npm run build`

Expected: PASS.

- [ ] **Step 4: Start local app**

Run: `npm run dev -- --host 127.0.0.1`

Expected: Vite prints a local URL, usually `http://127.0.0.1:5173/`.

- [ ] **Step 5: Browser verification**

Open the local URL and verify:

- Sidebar shows all six units.
- Selecting a concept updates the notes and visual aid.
- A quiz answer shows immediate feedback.
- The SQL lab runs `SELECT * FROM students;`.
- The SQL lab shows an error for invalid SQL such as `SELECT FROM;`.
- The command lab returns output for `DIR` and `pwd`.
- The command lab rejects `shutdown` with a simulator message.
- The layout remains readable at a mobile-width viewport.

- [ ] **Step 6: Commit final docs and verification fixes**

```bash
git add README.md
git commit -m "docs: add project usage notes"
```

---

## Self-Review Notes

Spec coverage:

- Full syllabus units are covered in Task 2 topic data.
- Beginner exam-prep app shape is covered in Task 5.
- Progress tracking is covered in Task 3.
- Quiz feedback is covered in Task 6.
- Real browser-side SQL practice is covered in Task 7.
- Safe DOS/Linux/Unix command simulation is covered in Tasks 4 and 8.
- Final local verification is covered in Task 9.

Type consistency:

- `TopicUnit`, `Concept`, `Practice`, and `QuizQuestion` are defined in Task 2 and reused consistently.
- Progress helpers are defined in Task 3 and used in Task 5 and Task 6.
- `runCommand` returns `CommandResult`, which is used by `CommandLab`.
