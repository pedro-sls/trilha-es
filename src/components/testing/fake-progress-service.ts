import { vi } from "vitest";
import type { ProgressSnapshot } from "@/application/progress-service";

const INITIAL: ProgressSnapshot = {
  status: "ready",
  progress: {},
  user: null,
  accountsEnabled: false,
  error: null,
};

/** Stands in for the service so a component test controls what the student has. */
export function createFakeProgressService() {
  let snapshot = INITIAL;
  const listeners = new Set<() => void>();

  return {
    start: vi.fn(async () => {}),
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
    set(changes: Partial<ProgressSnapshot>) {
      snapshot = { ...INITIAL, ...changes };
      listeners.forEach((listener) => listener());
    },
    toggle: vi.fn(async () => {}),
    complete: vi.fn(async () => {}),
    signIn: vi.fn(async () => {}),
    signOut: vi.fn(async () => {}),
    deleteAccount: vi.fn(async () => {}),
  };
}
