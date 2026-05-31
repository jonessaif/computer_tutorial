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

export type Concept = {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  visualType: VisualType;
  example: string;
  practice: Practice;
  quiz: QuizQuestion[];
  studyGuide: StudyGuide;
};

export type TopicUnit = {
  id: string;
  title: string;
  summary: string;
  concepts: Concept[];
};
