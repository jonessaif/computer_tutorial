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

function createMemoryStorage(): Storage {
  const items = new Map<string, string>();

  return {
    get length() {
      return items.size;
    },
    clear() {
      items.clear();
    },
    getItem(key: string) {
      return items.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(items.keys())[index] ?? null;
    },
    removeItem(key: string) {
      items.delete(key);
    },
    setItem(key: string, value: string) {
      items.set(key, value);
    }
  };
}

function hasStorageApi(storage: Storage | undefined): storage is Storage {
  return (
    typeof storage?.getItem === "function" &&
    typeof storage.setItem === "function" &&
    typeof storage.clear === "function"
  );
}

function ensureLocalStorage(): Storage {
  if (hasStorageApi(globalThis.localStorage)) {
    return globalThis.localStorage;
  }

  const storage = createMemoryStorage();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: storage,
    writable: true
  });
  return storage;
}

const progressStorage = ensureLocalStorage();

export function loadProgress(): ProgressState {
  const stored = progressStorage.getItem(STORAGE_KEY);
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
  progressStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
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
