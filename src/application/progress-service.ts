import {
  EMPTY_PROGRESS,
  isCompleted,
  mergeProgress,
  type Progress,
  type ProgressItemId,
} from "@/domain/progress";
import type {
  AuthGateway,
  LocalProgressRepository,
  ProgressRepository,
  User,
} from "./ports";

export interface AccountServices {
  readonly auth: AuthGateway;
  repositoryFor(userId: string): ProgressRepository;
}

export interface ProgressSnapshot {
  readonly status: "loading" | "ready";
  readonly progress: Progress;
  readonly user: User | null;
  readonly accountsEnabled: boolean;
  /** Message for the student, in Portuguese. */
  readonly error: string | null;
}

export const PROGRESS_ERRORS = {
  unreachable: "Não foi possível conectar à sua conta. Tente de novo mais tarde.",
  sync: "Não foi possível sincronizar seu progresso. Nada foi perdido; tentaremos de novo.",
  save: "Não foi possível salvar. A alteração foi desfeita.",
  signIn: "Não foi possível entrar com o Google. Tente de novo.",
  signOut: "Não foi possível sair da conta. Tente de novo.",
  deleteAccount: "Não foi possível excluir a conta. Tente de novo.",
} as const;

interface Change {
  readonly item: ProgressItemId;
  /** `null` marks the item as not completed. */
  readonly completedAt: string | null;
}

function applyChange(progress: Progress, { item, completedAt }: Change): Progress {
  const next = { ...progress };
  if (completedAt === null) delete next[item];
  else next[item] = completedAt;
  return next;
}

export class ProgressService {
  /** Progress confirmed by the storage that is currently the source of truth. */
  private confirmed: Progress = EMPTY_PROGRESS;
  /** Changes already shown to the student but not yet stored. */
  private pending: readonly Change[] = [];
  private user: User | null = null;
  private error: string | null = null;
  private authResolved = false;
  private syncing = false;
  /** Signing out or deleting the account: changes made now would be lost. */
  private leaving = false;
  /** Whether `confirmed` holds what the account has. */
  private synced = false;
  /** Grows on every user switch, so that late answers can be discarded. */
  private session = 0;
  /** Writes and synchronizations run one at a time, in the order requested. */
  private queue: Promise<void> = Promise.resolve();
  private started: Promise<void> | null = null;
  private readonly listeners = new Set<() => void>();
  private snapshot: ProgressSnapshot;

  constructor(
    private readonly local: LocalProgressRepository,
    private readonly account: AccountServices | null,
    private readonly now: () => Date = () => new Date(),
  ) {
    this.snapshot = this.buildSnapshot();
  }

  start(): Promise<void> {
    this.started ??= this.boot();
    return this.started;
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = (): ProgressSnapshot => this.snapshot;

  toggle(item: ProgressItemId): Promise<void> {
    const done = isCompleted(this.snapshot.progress, item);
    return this.change({ item, completedAt: done ? null : this.now().toISOString() });
  }

  complete(item: ProgressItemId): Promise<void> {
    if (isCompleted(this.snapshot.progress, item)) return Promise.resolve();
    return this.change({ item, completedAt: this.now().toISOString() });
  }

  async signIn(): Promise<void> {
    if (!this.account) return;
    try {
      await this.account.auth.signInWithGoogle();
    } catch {
      this.fail(PROGRESS_ERRORS.signIn);
    }
  }

  signOut(): Promise<void> {
    return this.leaveAccount((auth) => auth.signOut(), PROGRESS_ERRORS.signOut);
  }

  deleteAccount(): Promise<void> {
    return this.leaveAccount(
      (auth) => auth.deleteAccount(),
      PROGRESS_ERRORS.deleteAccount,
    );
  }

  private async boot(): Promise<void> {
    this.local.onExternalChange(() => void this.reloadLocal());
    await this.reloadLocal();
    if (this.account) await this.restoreUser(this.account.auth);
    this.authResolved = true;
    this.publish();
    await this.queue;
  }

  private async restoreUser(auth: AuthGateway): Promise<void> {
    let changed = false;
    try {
      auth.onUserChange((user) => {
        changed = true;
        this.authResolved = true;
        this.setUser(user);
        this.publish();
      });
      const user = await auth.getCurrentUser();
      // A change reported meanwhile is newer than this answer.
      if (!changed) this.setUser(user);
    } catch {
      this.error = PROGRESS_ERRORS.unreachable;
    }
  }

  private setUser(user: User | null): void {
    if (user?.id === this.user?.id) {
      this.refreshUser(user);
      return;
    }
    this.session += 1;
    this.user = user;
    this.pending = [];
    this.confirmed = EMPTY_PROGRESS;
    this.synced = false;
    this.syncing = false;
    this.error = null;
    this.publish();
    void this.reloadLocal();
    if (user) this.queueSync(user);
  }

  /** Auth events repeat for the same user; they are a chance to retry. */
  private refreshUser(user: User | null): void {
    if (!user) return;
    if (user.displayName !== this.user?.displayName) {
      this.user = user;
      this.publish();
    }
    if (!this.synced && !this.syncing) this.queueSync(user);
  }

  private async reloadLocal(): Promise<void> {
    const session = this.session;
    const progress = await this.local.load().catch(() => EMPTY_PROGRESS);
    if (session !== this.session || this.synced) return;
    // Signed in, the device only adds to what was already written to the account.
    this.confirmed = this.user ? mergeProgress(this.confirmed, progress) : progress;
    this.publish();
  }

  private queueSync(user: User): void {
    if (!this.account) return;
    const session = this.session;
    const remote = this.account.repositoryFor(user.id);
    this.syncing = true;
    this.publish();
    this.enqueue(() => this.sync(remote, session));
  }

  /** Sends what only this device has to the account, then adopts the account. */
  private async sync(remote: ProgressRepository, session: number): Promise<void> {
    if (session !== this.session) return;
    try {
      const device = await this.local.load();
      const stored = await remote.load();
      if (session !== this.session) return;
      const missing = Object.fromEntries(
        Object.entries(device).filter(([item]) => !(item in stored)),
      );
      if (Object.keys(missing).length > 0) await remote.save(missing);
      // Confirmed by the account, even if the student has left in the meantime.
      await this.discardLocal(device);
      if (session !== this.session) return;
      this.confirmed = mergeProgress(stored, device);
      this.synced = true;
      this.error = null;
    } catch {
      if (session !== this.session) return;
      this.error = PROGRESS_ERRORS.sync;
    }
    this.syncing = false;
    this.publish();
  }

  /** Removes item by item to keep anything added after `uploaded` was read. */
  private async discardLocal(uploaded: Progress): Promise<void> {
    for (const item of Object.keys(uploaded) as ProgressItemId[]) {
      await this.local.remove(item);
    }
  }

  private change(change: Change): Promise<void> {
    if (this.leaving) return Promise.resolve();
    const session = this.session;
    const target =
      this.user && this.account ? this.account.repositoryFor(this.user.id) : this.local;
    this.pending = [...this.pending, change];
    this.error = null;
    this.publish();
    return this.enqueue(() => this.store(change, target, session));
  }

  private async store(
    change: Change,
    target: ProgressRepository,
    session: number,
  ): Promise<void> {
    let stored = true;
    try {
      await this.write(change, target);
    } catch {
      stored = false;
    }
    if (session !== this.session) return;
    this.pending = this.pending.filter((other) => other !== change);
    if (stored) this.confirmed = applyChange(this.confirmed, change);
    else this.error = PROGRESS_ERRORS.save;
    this.publish();
    // The account is reachable again, so finish a synchronization that failed.
    if (stored && this.user && !this.synced && !this.syncing) {
      this.queueSync(this.user);
    }
  }

  private async write(
    { item, completedAt }: Change,
    target: ProgressRepository,
  ): Promise<void> {
    if (completedAt !== null) {
      await target.save({ [item]: completedAt });
      return;
    }
    await target.remove(item);
    // Otherwise a copy still waiting to be uploaded would bring the item back.
    if (target !== this.local) await this.local.remove(item);
  }

  private async leaveAccount(
    leave: (auth: AuthGateway) => Promise<void>,
    failureMessage: string,
  ): Promise<void> {
    if (!this.account || this.leaving) return;
    this.leaving = true;
    this.publish();
    await this.queue;
    try {
      await leave(this.account.auth);
      this.setUser(null);
    } catch {
      this.error = failureMessage;
    }
    this.leaving = false;
    this.publish();
  }

  private enqueue(task: () => Promise<void>): Promise<void> {
    this.queue = this.queue.then(task).catch(() => undefined);
    return this.queue;
  }

  private fail(message: string): void {
    this.error = message;
    this.publish();
  }

  private buildSnapshot(): ProgressSnapshot {
    return {
      status: this.authResolved && !this.syncing && !this.leaving ? "ready" : "loading",
      progress: this.pending.reduce(applyChange, this.confirmed),
      user: this.user,
      accountsEnabled: this.account !== null,
      error: this.error,
    };
  }

  private publish(): void {
    this.snapshot = this.buildSnapshot();
    for (const listener of this.listeners) listener();
  }
}
