import { readdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { isProgressItemId, MAX_PROGRESS_ITEM_LENGTH } from "@/domain/progress";

const ANA = "00000000-0000-4000-8000-00000000000a";
const BIA = "00000000-0000-4000-8000-00000000000b";
const MIGRATIONS = new URL("../../supabase/migrations/", import.meta.url);

/** The parts of a Supabase project the migrations rely on. */
const SUPABASE_STUB = `
  create role anon nologin;
  create role authenticated nologin;
  create schema auth;
  create table auth.users (id uuid primary key);
  create function auth.uid() returns uuid language sql stable
    as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth, public to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  -- Supabase grants everything on new objects; the migrations must take it back.
  alter default privileges in schema public grant all on tables to anon, authenticated;
  alter default privileges in schema public grant all on functions to anon, authenticated;
`;

let db: PGlite;

async function as(role: "anon" | "authenticated", userId: string, sql: string) {
  await db.exec("reset role");
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [userId]);
  await db.exec(`set role ${role}`);
  try {
    return await db.query<Record<string, unknown>>(sql);
  } finally {
    await db.exec("reset role");
  }
}

const insert = (userId: string, item: string) =>
  `insert into public.progress (user_id, item_id) values ('${userId}', '${item}')`;

const itemsOf = async (userId: string) => {
  const { rows } = await db.query<{ item_id: string }>(
    "select item_id from public.progress where user_id = $1 order by item_id",
    [userId],
  );
  return rows.map((row) => row.item_id);
};

beforeAll(async () => {
  db = new PGlite();
  await db.exec(SUPABASE_STUB);
  for (const file of readdirSync(MIGRATIONS).sort()) {
    await db.exec(readFileSync(new URL(file, MIGRATIONS), "utf8"));
  }
  // Starting Postgres can be slow while other test files compete for the CPU.
}, 60_000);

afterAll(() => db.close());

beforeEach(async () => {
  await db.exec(`
    reset role;
    delete from auth.users;
    insert into auth.users values ('${ANA}'), ('${BIA}');
    insert into public.progress (user_id, item_id) values ('${BIA}', 'topic:a/b');
  `);
});

describe("ownership", () => {
  it("lets a student add, read and remove their own rows", async () => {
    await as("authenticated", ANA, insert(ANA, "exercise:a/b#c-1"));
    const read = await as("authenticated", ANA, "select item_id from public.progress");
    expect(read.rows).toEqual([{ item_id: "exercise:a/b#c-1" }]);

    await as("authenticated", ANA, "delete from public.progress");
    expect(await itemsOf(ANA)).toEqual([]);
  });

  it("hides the rows of others", async () => {
    const read = await as(
      "authenticated",
      ANA,
      `select * from public.progress where user_id = '${BIA}'`,
    );

    expect(read.rows).toEqual([]);
  });

  it("refuses rows written in the name of others", async () => {
    await expect(as("authenticated", ANA, insert(BIA, "topic:a/c"))).rejects.toThrow(
      /row-level security/,
    );
  });

  it("does not let anyone update rows", async () => {
    await expect(
      as("authenticated", ANA, "update public.progress set item_id = 'topic:a/x'"),
    ).rejects.toThrow(/permission denied/);
    expect(await itemsOf(BIA)).toEqual(["topic:a/b"]);
  });

  it("does not delete the rows of others", async () => {
    await as("authenticated", ANA, "delete from public.progress");

    expect(await itemsOf(BIA)).toEqual(["topic:a/b"]);
  });

  it.each([
    "select * from public.progress",
    insert(BIA, "topic:a/c"),
    "update public.progress set completed_at = now()",
    "delete from public.progress",
    "truncate public.progress",
    "select public.delete_account()",
  ])("denies anonymous visitors: %s", async (sql) => {
    await expect(as("anon", "", sql)).rejects.toThrow(/permission denied/);
  });

  it("does not let students truncate the table", async () => {
    await expect(as("authenticated", ANA, "truncate public.progress")).rejects.toThrow(
      /permission denied/,
    );
  });
});

describe("constraints", () => {
  const longest = `topic:a/${"b".repeat(MAX_PROGRESS_ITEM_LENGTH - "topic:a/".length)}`;

  it.each([
    "topic:a/b",
    "topic:introducao-a-programacao/08-strings",
    "exercise:a/b#contar-vogais",
    longest,
  ])("accepts the item id %j, as the application does", async (item) => {
    expect(isProgressItemId(item)).toBe(true);
    await as("authenticated", ANA, insert(ANA, item));
  });

  it.each([
    "",
    "topic:a",
    "topic:A/b",
    "topic:a/-b",
    "topic:a/b-",
    "topic:a/b--c",
    "topic:a/b#c",
    "exercise:a/b",
    "quiz:a/b",
    `${longest}b`,
  ])("rejects the item id %j, as the application does", async (item) => {
    expect(isProgressItemId(item)).toBe(false);
    await expect(as("authenticated", ANA, insert(ANA, item))).rejects.toThrow(
      /progress_item_id_format/,
    );
  });

  it("caps the rows of one account", async () => {
    const fill = (from: number, to: number) => `
      insert into public.progress (user_id, item_id)
      select '${ANA}', 'topic:a/t' || n from generate_series(${from}, ${to}) as n
      on conflict do nothing`;
    await as("authenticated", ANA, fill(1, 5000));
    // Sending the same items again adds nothing, so it stays within the cap.
    await as("authenticated", ANA, fill(1, 10));

    await expect(as("authenticated", ANA, fill(5001, 5001))).rejects.toThrow(
      /progress limit/,
    );
    expect(await itemsOf(ANA)).toHaveLength(5000);
  });
});

describe("delete_account", () => {
  it("removes only the caller and their progress", async () => {
    await as("authenticated", ANA, insert(ANA, "topic:a/b"));
    await as("authenticated", ANA, "select public.delete_account()");

    const users = await db.query("select id from auth.users");
    expect(users.rows).toEqual([{ id: BIA }]);
    expect(await itemsOf(ANA)).toEqual([]);
    expect(await itemsOf(BIA)).toEqual(["topic:a/b"]);
  });

  it("is a no-op without an identity", async () => {
    await as("authenticated", "", "select public.delete_account()");

    const users = await db.query("select id from auth.users");
    expect(users.rows).toHaveLength(2);
  });
});
