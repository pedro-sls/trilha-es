import type { SupabaseClient } from "@supabase/supabase-js";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SupabaseAuthGateway } from "./supabase-auth-gateway";

function gateway(auth: object, rpc = vi.fn()) {
  const client = { auth, rpc } as unknown as SupabaseClient;
  return new SupabaseAuthGateway(client, () => "https://site.test/sobre/");
}

const session = (user_metadata: object, email?: string) => ({
  data: { session: { user: { id: "u1", user_metadata, email } } },
  error: null,
});

describe("SupabaseAuthGateway", () => {
  afterEach(() => vi.useRealTimers());

  it.each([
    [{ full_name: "Ana Lima" }, "ana@x.test", "Ana Lima"],
    [{ name: "Ana" }, "ana@x.test", "Ana"],
    [{ full_name: " " }, "ana@x.test", "ana"],
    [{}, undefined, "Estudante"],
  ])("names the user from %o", async (metadata, email, expected) => {
    const auth = { getSession: async () => session(metadata, email) };

    expect(await gateway(auth).getCurrentUser()).toEqual({
      id: "u1",
      displayName: expected,
    });
  });

  it("notifies outside the Supabase callback", async () => {
    vi.useFakeTimers();
    const listener = vi.fn();
    const auth = {
      onAuthStateChange: (callback: (event: string, value: null) => void) => {
        callback("SIGNED_OUT", null);
        return { data: { subscription: { unsubscribe: vi.fn() } } };
      },
    };
    gateway(auth).onUserChange(listener);

    expect(listener).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(listener).toHaveBeenCalledWith(null);
  });

  it("asks Google for an account and to return to the current page", async () => {
    const signInWithOAuth = vi.fn(async () => ({ error: null }));
    await gateway({ signInWithOAuth }).signInWithGoogle();

    expect(signInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: "https://site.test/sobre/",
        queryParams: { prompt: "select_account" },
      },
    });
  });

  it("keeps the session when deleting the account fails", async () => {
    const signOut = vi.fn();
    const rpc = vi.fn(async () => ({ error: new Error("offline") }));

    await expect(gateway({ signOut }, rpc).deleteAccount()).rejects.toThrow();
    expect(signOut).not.toHaveBeenCalled();
  });

  it("accepts a sign-out that only failed to reach the server", async () => {
    const auth = {
      signOut: async () => ({ error: new Error("offline") }),
      getSession: async () => ({ data: { session: null }, error: null }),
    };

    await expect(gateway(auth).signOut()).resolves.toBeUndefined();
  });
});
