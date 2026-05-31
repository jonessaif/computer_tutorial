# Computer Science Interactive Exam Lab Design

Date: 2026-05-31
Status: Pending user spec review

## Goal

Create a beginner-friendly interactive exam preparation web app for the provided Computer Science syllabus. The app should help students revise quickly, understand core terms, practice common command and SQL tasks, and answer exam-style questions with immediate feedback.

The project is not a full textbook. It prioritizes short explanations, visual memory aids, guided practice, and quiz-based revision.

## Audience

Primary audience: beginner students preparing for a Computer Science and DBMS exam.

The app assumes little prior knowledge. It should explain terms plainly, avoid unnecessary theory depth, and make every topic scannable.

## Syllabus Scope

The app covers these areas:

1. Data Communication and Networking
2. Operating Systems
3. Database Management Systems
4. SQL and MS-DOS
5. MS Windows and Office Tools
6. I/O devices, DOS commands, Linux, and Unix basics

### Unit 1: Data Communication and Networking

Topics:

- LAN, MAN, and WAN
- Simplex, half-duplex, and full-duplex transmission
- Mesh, star, bus, ring, tree, and hybrid topologies
- Mesh link formula: `n(n-1)/2`
- Point-to-point and multi-point line configuration

Interactions:

- Topology viewer with short descriptions
- LAN/MAN/WAN comparison cards
- Transmission mode matching
- Mesh link calculator

### Unit 2: Operating Systems

Topics:

- OS as a control program
- Kernel
- Evolution from no OS to batch systems and GUI systems
- Batch processing, spooling, multiprogramming, time-sharing, real-time, parallel, and distributed systems
- Process management, memory management, and file systems
- FAT and NTFS comparison

Interactions:

- OS evolution timeline
- OS type matching
- Service cards for process, memory, and file management
- FAT vs NTFS comparison quiz

### Unit 3: Database Management Systems

Topics:

- Database vs DBMS
- DBMS applications
- ACID properties: atomicity, consistency, isolation, durability
- Relational, hierarchical, network, and object-oriented data models
- Schema and metadata
- Primary keys and unique keys

Interactions:

- ACID property cards
- Data model comparison view
- Schema and metadata examples
- Key identification practice

### Unit 4: SQL and MS-DOS

Topics:

- SQL basics
- DDL: `CREATE`, `ALTER`, `DROP`
- DML: `SELECT`, `INSERT`, `UPDATE`, `DELETE`
- Internal DOS commands: `DIR`, `CLS`, `COPY`, `CD`, `MD`, `RD`, `DEL`, `TYPE`, `VER`
- External DOS commands: `FORMAT`, `CHKDSK`, `ATTRIB`, `XCOPY`, `UNDELETE`

Interactions:

- Real in-browser SQLite practice for SQL
- Guided DDL and DML examples
- Safe command simulator for DOS command practice
- Command flashcards and quizzes

### Unit 5: MS Windows and Office Tools

Topics:

- GUI, multitasking, clipboard, OLE, and WYSIWYG
- My Computer, Recycle Bin, Taskbar, and Start Menu
- WordPad, Notepad, MS Paint, and Calculator
- RTF vs TXT
- BMP image files

Interactions:

- Desktop object identification
- Tool-purpose matching
- Windows feature flashcards
- Short quiz questions with feedback

### Extra: I/O Devices, Linux, and Unix

Topics:

- Common input and output devices
- Basic Linux and Unix concepts
- Commands such as `ls`, `cd`, `pwd`, `cp`, `mv`, `rm`, `date`, and `time`
- DOS commands such as `COPY`, `VER`, `TIME`, and `DATE`

Interactions:

- I/O device classification
- Linux/Unix command simulator
- DOS vs Linux command comparison table
- Quick recall quizzes

## Core App Shape

The app will be a single-page React learning lab. It will use a left sidebar for unit navigation and a main workspace for one selected concept at a time.

Each concept page follows the same structure:

1. Short notes
2. Visual aid
3. Practice task
4. Quiz with instant feedback

This layout keeps the app predictable for beginners. Students should not need to learn the interface before learning the syllabus.

## Technical Architecture

Recommended stack:

- React
- Vite
- TypeScript
- Plain CSS organized by component/page sections
- In-browser SQLite for SQL practice
- Local storage for lightweight progress tracking

Main modules:

- Topic data: units, concepts, notes, examples, quizzes, and practice metadata
- Sidebar navigation
- Concept notes panel
- Visual aid panel
- Practice panel
- Quiz panel
- Progress tracker
- SQL lab
- Command simulator

## Data Model

Topic content should be stored as structured data rather than hard-coded across many components.

Suggested shape:

```ts
type TopicUnit = {
  id: string;
  title: string;
  summary: string;
  concepts: Concept[];
};

type Concept = {
  id: string;
  title: string;
  keyPoints: string[];
  visualType: "cards" | "diagram" | "timeline" | "table" | "simulator" | "sql";
  example?: string;
  practice?: Practice;
  quiz: QuizQuestion[];
};
```

The exact shape can be adjusted during implementation, but content must remain data-driven.

## SQL Practice

SQL practice should use a real browser-side SQLite engine. Students should be able to run beginner-safe examples for:

- `CREATE TABLE`
- `INSERT`
- `SELECT`
- `UPDATE`
- `DELETE`
- Simple `SELECT` filtering with `WHERE`

The SQL lab should show:

- SQL editor
- Run button
- Result table
- Error message area
- Reset database button
- Sample schema and seed data

The SQL engine runs in the browser and does not connect to a real external database.

## Command Practice

DOS, Linux, and Unix practice should use a safe simulator, not the user's real shell.

The simulator should recognize a curated list of commands and return educational output. Unsupported commands should show a friendly explanation instead of executing anything.

Initial command set:

- DOS: `DIR`, `CLS`, `COPY`, `CD`, `MD`, `RD`, `DEL`, `TYPE`, `VER`, `TIME`, `DATE`
- Linux/Unix: `ls`, `clear`, `cp`, `cd`, `mkdir`, `rmdir`, `rm`, `cat`, `pwd`, `date`

## Progress

Progress can be stored in local storage.

Track:

- Studied concepts
- Completed practice tasks
- Quiz attempts
- Correct quiz count

This is enough for a local learning project. No user account or backend is required.

## Error Handling

SQL lab:

- Show syntax/runtime errors in a readable panel.
- Keep the app usable after bad SQL.
- Provide a reset button for returning to seed data.

Command simulator:

- Never execute real commands.
- Explain unsupported commands.
- Keep command history visible.

Quiz:

- Show the correct answer and explanation after submission.
- Allow retrying without resetting the whole unit.

## Visual Style

The UI should feel like a study tool, not a marketing page.

Style direction:

- Clean sidebar navigation
- Dense but readable content
- Clear status indicators
- Tables, diagrams, cards, and small interactive panels
- Responsive layout for desktop and mobile

Avoid decorative landing-page sections. The first screen should be the learning workspace.

## Verification

Before calling the project complete:

- Install project dependencies.
- Run the strongest available build check, expected to be `npm run build`.
- Open the app locally in the browser.
- Verify navigation across all units.
- Verify at least one quiz interaction.
- Verify SQL practice can run a valid query and show an error for invalid SQL.
- Verify command simulator accepts known commands and rejects unsupported commands safely.

## Out of Scope For First Build

- User accounts
- Backend server
- Real shell execution
- Full textbook-length lessons
- Admin content editor
- Cloud sync
- Grading dashboard

## Decision Summary

The approved direction is:

- Interactive single-page web app
- Beginner-focused exam prep style
- Full syllabus scope
- Real in-browser SQL practice
- Safe simulated DOS/Linux/Unix command practice
