import { describe, expect, it, vi } from "vitest";
import {
  exerciseItem,
  mergeProgress,
  topicItem,
  type Progress,
} from "@/domain/progress";
import type {
  AuthGateway,
  LocalProgressRepository,
  ProgressRepository,
  User,
} from "./ports";
import { PROGRESS_ERRORS, ProgressService } from "./progress-service";

const LOOPS = topicItem("programacao/lacos");
const SUM = exerciseItem("programacao/lacos", "soma");
const EARLY = "2026-01-01T00:00:00.000Z";
const NOW = new Date("2026-05-05T12:00:00.000Z");
const ANA: User = { id: "ana", displayName: "Ana" };
const BIA: User = { id: "bia", displayName: "Bia" };

class MemoryRepository implements LocalProgressRepository {
  offline = false;
  private gate: Promise<void> | null = null;
  private externalListener = (): void => undefined;

  constructor(public items: Progress = {}) {}

  /** Makes every call wait until the returned function is called. */
  hold(): () => void {
    const { promise, resolve } = Promise.withResolvers<void>();
    this.gate = promise;
    return resolve;
  }

  changeElsewhere(items: Progress): void {
    this.items = items;
    this.externalListener();
  }

  onExternalChange(listener: () => void) {
    this.externalListener = listener;
    return () => undefined;
  }

  async load() {
    await this.touch();
    return { ...this.items };
  }

  async save(progress: Progress) {
    await this.touch();
    this.items = mergeProgress(this.items, progress);
  }

  async remove(item: keyof Progress) {
    await this.touch();
    const next = { ...this.items };
    delete next[item];
    this.items = next;
  }

  private async touch() {
    await this.gate;
    if (this.offline) throw new Error("offline");
  }
}

class FakeAuth implements AuthGateway {
  private listener: (user: User | null) => void = () => undefined;
  signOutFails = false;

  constructor(public user: User | null = null) {}

  emit(user: User | null) {
    this.user = user;
    this.listener(user);
  }

  getCurrentUser = async () => this.user;

  onUserChange(listener: (user: User | null) => void) {
    this.listener = listener;
    return () => undefined;
  }

  signInWithGoogle = async () => {
    throw new Error("popup blocked");
  };

  signOut = async () => {
    if (this.signOutFails) throw new Error("offline");
    this.emit(null);
  };

  deleteAccount = async () => this.emit(null);
}

function setup(options: { device?: Progress; user?: User | null } = {}) {
  const local = new MemoryRepository(options.device);
  const auth = new FakeAuth(options.user ?? null);
  const accounts: Record<string, MemoryRepository> = {
    ana: new MemoryRepository(),
    bia: new MemoryRepository(),
  };
  const service = new ProgressService(
    local,
    { auth, repositoryFor: (id): ProgressRepository => accounts[id] },
    () => NOW,
  );
  const progress = () => service.getSnapshot().progress;
  return { local, auth, accounts, service, progress };
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("visitor", () => {
  it("keeps progress on the device when accounts are disabled", async () => {
    const local = new MemoryRepository();
    const service = new ProgressService(local, null, () => NOW);
    await service.start();
    await service.toggle(LOOPS);

    expect(service.getSnapshot()).toMatchObject({
      status: "ready",
      accountsEnabled: false,
      user: null,
    });
    expect(local.items).toEqual({ [LOOPS]: NOW.toISOString() });
  });

  it("returns the same snapshot until something changes", async () => {
    const { service } = setup();
    await service.start();
    const listener = vi.fn();
    service.subscribe(listener);

    const before = service.getSnapshot();
    expect(service.getSnapshot()).toBe(before);
    await service.toggle(LOOPS);

    expect(service.getSnapshot()).not.toBe(before);
    expect(listener).toHaveBeenCalled();
  });

  it("applies rapid clicks in order", async () => {
    const { service, local, progress } = setup();
    await service.start();
    const release = local.hold();
    const clicks = [
      service.toggle(LOOPS),
      service.toggle(LOOPS),
      service.toggle(LOOPS),
    ];
    expect(progress()).toEqual({ [LOOPS]: NOW.toISOString() });
    release();
    await Promise.all(clicks);

    expect(local.items).toEqual({ [LOOPS]: NOW.toISOString() });
    expect(progress()).toEqual(local.items);
  });

  it("reverts and explains when saving fails", async () => {
    const { service, local, progress } = setup();
    await service.start();
    local.offline = true;
    await service.toggle(LOOPS);

    expect(progress()).toEqual({});
    expect(service.getSnapshot().error).toBe(PROGRESS_ERRORS.save);
  });

  it("follows changes made in another tab", async () => {
    const { service, local, progress } = setup();
    await service.start();
    local.changeElsewhere({ [SUM]: EARLY });
    await settle();

    expect(progress()).toEqual({ [SUM]: EARLY });
  });
});

describe("signing in", () => {
  it("unites device and account, then empties the device", async () => {
    const { service, auth, local, accounts, progress } = setup({
      device: { [LOOPS]: EARLY },
    });
    accounts.ana.items = { [SUM]: EARLY };
    await service.start();
    auth.emit(ANA);
    await settle();

    const united = { [LOOPS]: EARLY, [SUM]: EARLY };
    expect(progress()).toEqual(united);
    expect(accounts.ana.items).toEqual(united);
    expect(local.items).toEqual({});
  });

  it("keeps the device copy when the upload fails and retries later", async () => {
    const { service, auth, local, accounts, progress } = setup({
      device: { [LOOPS]: EARLY },
      user: ANA,
    });
    accounts.ana.offline = true;
    await service.start();

    expect(local.items).toEqual({ [LOOPS]: EARLY });
    expect(progress()).toEqual({ [LOOPS]: EARLY });
    expect(service.getSnapshot()).toMatchObject({
      status: "ready",
      error: PROGRESS_ERRORS.sync,
    });

    accounts.ana.offline = false;
    auth.emit(ANA);
    await settle();

    expect(accounts.ana.items).toEqual({ [LOOPS]: EARLY });
    expect(local.items).toEqual({});
    expect(service.getSnapshot().error).toBeNull();
  });

  it("keeps what reached the account when another tab changes the device", async () => {
    const { service, local, accounts, progress } = setup({ user: ANA });
    const load = vi.spyOn(accounts.ana, "load").mockRejectedValue(new Error("down"));
    await service.start();
    // The retry after this write fails too, so the account stays unsynced.
    await service.complete(LOOPS);
    await settle();
    local.changeElsewhere({ [SUM]: EARLY });
    await settle();

    expect(load).toHaveBeenCalledTimes(2);
    expect(progress()).toEqual({ [LOOPS]: NOW.toISOString(), [SUM]: EARLY });
  });

  it("does not bring back an item unmarked while the account was unsynced", async () => {
    const { service, local, accounts, progress } = setup({
      device: { [LOOPS]: EARLY },
      user: ANA,
    });
    accounts.ana.offline = true;
    await service.start();
    accounts.ana.offline = false;
    await service.toggle(LOOPS);
    await settle();

    expect(local.items).toEqual({});
    expect(accounts.ana.items).toEqual({});
    expect(progress()).toEqual({});
  });

  it("loads once when auth repeats the same user", async () => {
    const { service, auth, accounts } = setup({ user: ANA });
    const load = vi.spyOn(accounts.ana, "load");
    const started = service.start();
    auth.emit(ANA);
    auth.emit(ANA);
    await started;
    auth.emit(ANA);
    await settle();

    expect(load).toHaveBeenCalledTimes(1);
    expect(service.getSnapshot().status).toBe("ready");
  });

  it("ignores the answer of a user who is no longer signed in", async () => {
    const { service, auth, accounts, progress } = setup({
      device: { [LOOPS]: EARLY },
      user: ANA,
    });
    accounts.ana.items = { [SUM]: EARLY };
    const release = accounts.ana.hold();
    void service.start();
    await settle();
    auth.emit(BIA);
    release();
    await settle();

    expect(accounts.ana.items).toEqual({ [SUM]: EARLY });
    expect(accounts.bia.items).toEqual({ [LOOPS]: EARLY });
    expect(progress()).toEqual({ [LOOPS]: EARLY });
  });

  it("writes to the account and not to the device", async () => {
    const { service, local, accounts } = setup({ user: ANA });
    await service.start();
    await service.complete(LOOPS);
    await service.complete(LOOPS);

    expect(accounts.ana.items).toEqual({ [LOOPS]: NOW.toISOString() });
    expect(local.items).toEqual({});
  });

  it("reports a failed sign-in", async () => {
    const { service } = setup();
    await service.start();
    await service.signIn();

    expect(service.getSnapshot().error).toBe(PROGRESS_ERRORS.signIn);
  });

  it("stays usable when the session cannot be restored", async () => {
    const { service, auth } = setup({ device: { [LOOPS]: EARLY } });
    auth.getCurrentUser = async () => {
      throw new Error("offline");
    };
    await service.start();

    expect(service.getSnapshot()).toMatchObject({
      status: "ready",
      progress: { [LOOPS]: EARLY },
      error: PROGRESS_ERRORS.unreachable,
    });
  });
});

describe("leaving the account", () => {
  it.each(["signOut", "deleteAccount"] as const)(
    "%s leaves nothing from the account on screen or device",
    async (leave) => {
      const { service, local, accounts, progress } = setup({ user: ANA });
      accounts.ana.items = { [SUM]: EARLY };
      await service.start();
      await service[leave]();
      await settle();

      expect(progress()).toEqual({});
      expect(local.items).toEqual({});
      expect(service.getSnapshot().user).toBeNull();
    },
  );

  it("ignores changes while signing out", async () => {
    const { service, local, accounts } = setup({ user: ANA });
    await service.start();
    const leaving = service.signOut();
    expect(service.getSnapshot().status).toBe("loading");
    await service.toggle(LOOPS);
    await leaving;

    expect(accounts.ana.items).toEqual({});
    expect(local.items).toEqual({});
    expect(service.getSnapshot().status).toBe("ready");
  });

  it("stays signed in and explains when signing out fails", async () => {
    const { service, auth } = setup({ user: ANA });
    await service.start();
    auth.signOutFails = true;
    await service.signOut();

    expect(service.getSnapshot()).toMatchObject({
      user: ANA,
      error: PROGRESS_ERRORS.signOut,
    });
  });
});
