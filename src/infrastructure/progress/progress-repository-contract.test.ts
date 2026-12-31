import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";
import type { ProgressRepository } from "@/application/ports";
import { LocalStorageProgressRepository } from "./local-storage-progress-repository";
import { SupabaseProgressRepository } from "./supabase-progress-repository";

const OLD = "2026-01-01T00:00:00.000Z";
const NEW = "2026-02-01T00:00:00.000Z";

interface Row {
  item_id: string;
  completed_at: string;
}

/** A table that resolves conflicts the way the request asks PostgREST to. */
function fakeApi(): typeof fetch {
  const table = new Map<string, Row>();
  return async (input, init) => {
    const request = new Request(input, init);
    if (request.method === "GET") return Response.json([...table.values()]);
    if (request.method === "DELETE") {
      const filter = new URL(request.url).searchParams.get("item_id") ?? "";
      table.delete(filter.replace("eq.", ""));
      return new Response(null, { status: 204 });
    }
    const ignore = request.headers.get("prefer")?.includes("ignore-duplicates");
    for (const row of (await request.json()) as Row[]) {
      if (!ignore || !table.has(row.item_id)) table.set(row.item_id, row);
    }
    return new Response(null, { status: 201 });
  };
}

function localRepository(): ProgressRepository {
  const data = new Map<string, string>();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  } as Storage;
  return new LocalStorageProgressRepository(() => storage, new EventTarget());
}

function supabaseRepository(): ProgressRepository {
  const client = createClient("http://supabase.test", "key", {
    global: { fetch: fakeApi() },
  });
  return new SupabaseProgressRepository(client, "user-1");
}

describe.each([
  ["localStorage", localRepository],
  ["Supabase", supabaseRepository],
])("ProgressRepository contract: %s", (_name, create) => {
  it("adds items without dropping others and keeps stored dates", async () => {
    const repository = create();
    await repository.save({ "topic:a/b": OLD });
    await repository.save({ "topic:a/b": NEW, "topic:a/c": NEW });

    expect(await repository.load()).toEqual({ "topic:a/b": OLD, "topic:a/c": NEW });
  });

  it("removes only the given item", async () => {
    const repository = create();
    await repository.save({ "topic:a/b": OLD, "topic:a/c": NEW });
    await repository.remove("topic:a/b");

    expect(await repository.load()).toEqual({ "topic:a/c": NEW });
  });
});
