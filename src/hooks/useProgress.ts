import { useSyncExternalStore } from "react";
import {
  getLessonStatus,
  getProgress,
  getSectionProgress,
  subscribeProgress,
} from "../lib/progress";

export function useProgress() {
  const progress = useSyncExternalStore(subscribeProgress, getProgress, getProgress);

  return {
    progress,
    getLessonStatus,
    getSectionProgress,
  };
}
