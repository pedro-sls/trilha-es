"use client";

import { useSyncExternalStore } from "react";
import type { ProgressSnapshot } from "@/application/progress-service";
import { getProgressService } from "@/composition/browser";
import { EMPTY_PROGRESS } from "@/domain/progress";

const SERVER_SNAPSHOT: ProgressSnapshot = {
  status: "loading",
  progress: EMPTY_PROGRESS,
  user: null,
  accountsEnabled: false,
  error: null,
};

function subscribe(listener: () => void): () => void {
  const service = getProgressService();
  const unsubscribe = service.subscribe(listener);
  void service.start();
  return unsubscribe;
}

export function useProgress(): ProgressSnapshot {
  return useSyncExternalStore(
    subscribe,
    () => getProgressService().getSnapshot(),
    () => SERVER_SNAPSHOT,
  );
}
