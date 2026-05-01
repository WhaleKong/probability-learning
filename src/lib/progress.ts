import { CURRICULUM, getSectionLessons } from "./curriculum";
import type { Progress, Section } from "./types";

const STORAGE_KEY = "prob-learn-progress-v1";
const CHANGE_EVENT = "prob-learn-progress-changed";

const emptyProgress = (): Progress => ({
  version: 1,
  lessons: {},
});

let cachedRawProgress: string | null | undefined;
let cachedProgress: Progress = emptyProgress();

function hasStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function emitChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

function saveProgress(progress: Progress): void {
  try {
    if (!hasStorage()) return;
    const raw = JSON.stringify(progress);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRawProgress = raw;
    cachedProgress = progress;
    emitChange();
  } catch {
    // Ignore storage failures and keep UI usable.
  }
}

function parseProgress(raw: string | null): Progress {
  try {
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Progress;
    if (parsed?.version !== 1 || typeof parsed.lessons !== "object" || parsed.lessons === null) {
      return emptyProgress();
    }
    return parsed;
  } catch {
    return emptyProgress();
  }
}

export function getProgress(): Progress {
  try {
    if (!hasStorage()) return cachedProgress;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRawProgress) return cachedProgress;

    cachedRawProgress = raw;
    cachedProgress = parseProgress(raw);
    return cachedProgress;
  } catch {
    return cachedProgress;
  }
}

export function markQuestionAnswered(
  slug: string,
  qid: string,
  choiceIndex: number,
  isCorrect: boolean,
): void {
  const progress = getProgress();
  const lesson = progress.lessons[slug] ?? {
    completed: false,
    quizResults: {},
    bestScore: 0,
  };
  const previous = lesson.quizResults[qid];

  lesson.quizResults[qid] = {
    correct: isCorrect,
    attempts: (previous?.attempts ?? 0) + 1,
    lastChoice: choiceIndex,
  };
  progress.lessons[slug] = lesson;
  saveProgress(progress);
}

export function markLessonComplete(slug: string, score: number): void {
  const progress = getProgress();
  const lesson = progress.lessons[slug] ?? {
    completed: false,
    quizResults: {},
    bestScore: 0,
  };

  lesson.completed = true;
  lesson.completedAt = new Date().toISOString();
  lesson.bestScore = Math.max(lesson.bestScore ?? 0, score);
  progress.lessons[slug] = lesson;
  saveProgress(progress);
}

export function getLessonStatus(slug: string): "not-started" | "in-progress" | "completed" {
  const lesson = getProgress().lessons[slug];
  if (!lesson) return "not-started";
  if (lesson.completed) return "completed";
  return Object.keys(lesson.quizResults).length > 0 ? "in-progress" : "not-started";
}

export function getSectionProgress(section: Section): { completed: number; total: number } {
  const progress = getProgress();
  const lessons = getSectionLessons(section);
  const completed = lessons.filter((lesson) => progress.lessons[lesson.slug]?.completed).length;
  return { completed, total: lessons.length };
}

export function getOverallProgress(): { completed: number; total: number } {
  const progress = getProgress();
  return {
    completed: CURRICULUM.filter((lesson) => progress.lessons[lesson.slug]?.completed).length,
    total: CURRICULUM.length,
  };
}

export function resetProgress(): void {
  try {
    if (!hasStorage()) return;
    window.localStorage.removeItem(STORAGE_KEY);
    cachedRawProgress = null;
    cachedProgress = emptyProgress();
    emitChange();
  } catch {
    // Ignore storage failures and keep UI usable.
  }
}

export function subscribeProgress(listener: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, listener);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, listener);
  };
}
