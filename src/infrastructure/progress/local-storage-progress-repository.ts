import type { LocalProgressRepository } from "@/application/progress-service";
import { EMPTY_PROGRESS, type Progress, type ProgressItemId } from "@/domain/progress";

export const STORAGE_KEY = "trilha-es:progress";

/** Same format the database accepts, so bad data cannot block the upload. */
const ITEM_ID =
  /^(topic:[a-z0-9-]+\/[a-z0-9-]+|exercise:[a-z0-9-]+\/[a-z0-9-]+#[a-z0-9-]+)$/;
const ISO_INSTANT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;

function isEntry([item, completedAt]: [string, unknown]): boolean {
  return (
    ITEM_ID.test(item) &&
    typeof completedAt === "string" &&
    ISO_INSTANT.test(completedAt) &&
    !Number.isNaN(Date.parse(completedAt))
  );
}

/** Keeps the valid entries of whatever is stored; anything else is dropped. */
function parse(raw: string | null): Progress {
  try {
    const data: unknown = JSON.parse(raw ?? "{}");
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      return EMPTY_PROGRESS;
    }
    return Object.fromEntries(Object.entries(data).filter(isEntry)) as Progress;
  } catch {
    return EMPTY_PROGRESS;
  }
}

/**
 * Falls back to memory when the browser blocks or fills up storage, so the
 * visit keeps working.
 */
export class LocalStorageProgressRepository implements LocalProgressRepository {
  private memory: Progress = EMPTY_PROGRESS;
  private blocked = false;

  constructor(
    /** A function because merely reading `localStorage` may throw. */
    private readonly storage: () => Storage = () => window.localStorage,
    private readonly events: EventTarget = window,
  ) {}

  async load(): Promise<Progress> {
    return this.read();
  }

  async save(progress: Progress): Promise<void> {
    this.write({ ...this.read(), ...progress });
  }

  async remove(item: ProgressItemId): Promise<void> {
    const next = { ...this.read() };
    delete next[item];
    this.write(next);
  }

  async clear(): Promise<void> {
    this.write(EMPTY_PROGRESS);
  }

  onExternalChange(listener: () => void): () => void {
    const handle = (event: Event) => {
      const { key } = event as StorageEvent;
      // A null key means another tab cleared the whole storage.
      if (key === STORAGE_KEY || key === null) listener();
    };
    this.events.addEventListener("storage", handle);
    return () => this.events.removeEventListener("storage", handle);
  }

  private read(): Progress {
    if (this.blocked) return this.memory;
    try {
      return parse(this.storage().getItem(STORAGE_KEY));
    } catch {
      this.blocked = true;
      return this.memory;
    }
  }

  private write(progress: Progress): void {
    this.memory = progress;
    try {
      this.storage().setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      this.blocked = true;
    }
  }
}
