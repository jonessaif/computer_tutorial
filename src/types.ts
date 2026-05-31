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
