const STORAGE_KEY = "cs-exam-lab-progress";

export type ProgressState = {
  studiedConceptIds: string[];
  completedPracticeIds: string[];
  quizAttempts: number;
  correctQuizAnswers: number;
};

function createEmptyProgress(): ProgressState {
  return {
    studiedConceptIds: [],
    completedPracticeIds: [],
    quizAttempts: 0,
    correctQuizAnswers: 0
  };
}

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
    typeof storage.removeItem === "function" &&
    typeof storage.clear === "function"
  );
}

function isUsableStorage(storage: Storage): boolean {
  const probeKey = `${STORAGE_KEY}:probe`;

  try {
    storage.setItem(probeKey, "1");
    storage.getItem(probeKey);
    storage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

function getLocalStorage(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

function useMemoryStorage(): Storage {
  const storage = createMemoryStorage();

  try {
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: storage,
      writable: true
    });
  } catch {
    // Some hosts expose localStorage as a non-configurable property. The module
    // can still operate safely through the captured memory storage.
  }

  return storage;
}

function ensureStorage(): Storage {
  const storage = getLocalStorage();
  if (hasStorageApi(storage) && isUsableStorage(storage)) {
    return storage;
  }

  return useMemoryStorage();
}

let progressStorage = ensureStorage();

function normalizeIdList(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const seenIds = new Set<string>();
  return value.filter((item): item is string => {
    if (typeof item !== "string" || seenIds.has(item)) {
      return false;
    }

    seenIds.add(item);
    return true;
  });
}

function normalizeCount(value: unknown): number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0
    ? value
    : 0;
}

function normalizeProgress(value: unknown): ProgressState {
  if (!value || typeof value !== "object") {
    return createEmptyProgress();
  }

  const parsed = value as Partial<ProgressState>;
  return {
    studiedConceptIds: normalizeIdList(parsed.studiedConceptIds),
    completedPracticeIds: normalizeIdList(parsed.completedPracticeIds),
    quizAttempts: normalizeCount(parsed.quizAttempts),
    correctQuizAnswers: normalizeCount(parsed.correctQuizAnswers)
  };
}

export function loadProgress(): ProgressState {
  let stored: string | null;

  try {
    stored = progressStorage.getItem(STORAGE_KEY);
  } catch {
    progressStorage = useMemoryStorage();
    return createEmptyProgress();
  }

  if (!stored) {
    return createEmptyProgress();
  }

  try {
    return normalizeProgress(JSON.parse(stored));
  } catch {
    return createEmptyProgress();
  }
}

function saveProgress(progress: ProgressState): ProgressState {
  try {
    progressStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    progressStorage = useMemoryStorage();
    progressStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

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
