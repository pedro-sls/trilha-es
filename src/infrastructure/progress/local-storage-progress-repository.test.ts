import { describe, expect, it, vi } from "vitest";
import {
  LocalStorageProgressRepository,
  STORAGE_KEY,
} from "./local-storage-progress-repository";

const DATE = "2026-01-01T00:00:00.000Z";

function fakeStorage(initial?: string) {
  const data = new Map(initial === undefined ? [] : [[STORAGE_KEY, initial]]);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  } as Storage;
}

function repository(storage: Storage, events = new EventTarget()) {
  return new LocalStorageProgressRepository(() => storage, events);
}

describe("LocalStorageProgressRepository", () => {
  it("adds to what another tab already stored", async () => {
    const storage = fakeStorage();
    const first = repository(storage);
    const second = repository(storage);
    await first.save({ "topic:a/b": DATE });
    await second.save({ "topic:a/c": DATE });

    expect(await first.load()).toEqual({ "topic:a/b": DATE, "topic:a/c": DATE });
  });

  it.each(["not json", "null", "[1]", '"text"'])(
    "treats corrupted content %s as empty",
    async (raw) => {
      expect(await repository(fakeStorage(raw)).load()).toEqual({});
    },
  );

  it("drops only the invalid entries", async () => {
    const raw = JSON.stringify({
      "topic:a/b": DATE,
      "topic:a/c": "yesterday",
      "topic:a/d": 3,
      other: DATE,
    });

    expect(await repository(fakeStorage(raw)).load()).toEqual({ "topic:a/b": DATE });
  });

  it("works in memory when storage is blocked", async () => {
    const blocked = new LocalStorageProgressRepository(() => {
      throw new Error("SecurityError");
    }, new EventTarget());
    await blocked.save({ "topic:a/b": DATE });

    expect(await blocked.load()).toEqual({ "topic:a/b": DATE });
  });

  it("keeps new items in memory when storage is full", async () => {
    const storage = fakeStorage();
    storage.setItem = () => {
      throw new Error("QuotaExceededError");
    };
    const full = repository(storage);
    await full.save({ "topic:a/b": DATE });

    expect(await full.load()).toEqual({ "topic:a/b": DATE });
  });

  it("reports only changes to its own key", () => {
    const events = new EventTarget();
    const listener = vi.fn();
    const stop = repository(fakeStorage(), events).onExternalChange(listener);
    const emit = (key: string | null) =>
      events.dispatchEvent(Object.assign(new Event("storage"), { key }));
    emit("other");
    emit(STORAGE_KEY);
    emit(null);
    stop();
    emit(STORAGE_KEY);

    expect(listener).toHaveBeenCalledTimes(2);
  });
});
