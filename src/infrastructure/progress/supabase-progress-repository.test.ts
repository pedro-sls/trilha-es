import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";
import { SupabaseProgressRepository } from "./supabase-progress-repository";

function repository(respond: (request: Request) => Response) {
  const requests: Request[] = [];
  const client = createClient("http://supabase.test", "key", {
    global: {
      fetch: async (input, init) => {
        const request = new Request(input, init);
        requests.push(request.clone());
        return respond(request);
      },
    },
  });
  return { requests, repository: new SupabaseProgressRepository(client, "user-1") };
}

const rows = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    item_id: `topic:a/t${index}`,
    completed_at: "2026-01-01T00:00:00+00:00",
  }));

describe("SupabaseProgressRepository", () => {
  it("reads every page of the signed-in user", async () => {
    const pages = [rows(1000), [{ ...rows(1)[0], item_id: "topic:a/last" }]];
    const setup = repository(() => Response.json(pages.shift()));
    const progress = await setup.repository.load();

    expect(Object.keys(progress)).toHaveLength(1001);
    expect(progress["topic:a/last"]).toBe("2026-01-01T00:00:00.000Z");
    expect(setup.requests[0].url).toContain("user_id=eq.user-1");
    expect(setup.requests[1].url).toContain("offset=1000");
  });

  it("inserts without overwriting what the account has", async () => {
    const setup = repository(() => new Response(null, { status: 201 }));
    await setup.repository.save({ "topic:a/b": "2026-01-01T00:00:00.000Z" });
    const [request] = setup.requests;

    expect(request.headers.get("prefer")).toContain("resolution=ignore-duplicates");
    expect(await request.json()).toEqual([
      {
        user_id: "user-1",
        item_id: "topic:a/b",
        completed_at: "2026-01-01T00:00:00.000Z",
      },
    ]);
  });

  it("deletes one item of the signed-in user", async () => {
    const setup = repository(() => new Response(null, { status: 204 }));
    await setup.repository.remove("topic:a/b");
    const url = new URL(setup.requests[0].url);

    expect(url.searchParams.get("user_id")).toBe("eq.user-1");
    expect(url.searchParams.get("item_id")).toBe("eq.topic:a/b");
  });

  it("rejects when the server refuses", async () => {
    const setup = repository(() =>
      Response.json({ message: "denied" }, { status: 403 }),
    );

    await expect(setup.repository.remove("topic:a/b")).rejects.toMatchObject({
      message: "denied",
    });
  });
});
