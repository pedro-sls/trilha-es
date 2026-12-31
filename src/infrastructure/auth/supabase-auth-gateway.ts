import type { SupabaseClient, User as SupabaseUser } from "@supabase/supabase-js";
import type { AuthGateway, User } from "@/application/ports";

const FALLBACK_NAME = "Estudante";

function displayName({ user_metadata, email }: SupabaseUser): string {
  const candidates = [
    user_metadata.full_name,
    user_metadata.name,
    email?.split("@")[0],
  ];
  const name = candidates.find(
    (value): value is string => typeof value === "string" && value.trim() !== "",
  );
  return name?.trim() ?? FALLBACK_NAME;
}

function toUser(user: SupabaseUser | undefined): User | null {
  return user ? { id: user.id, displayName: displayName(user) } : null;
}

export class SupabaseAuthGateway implements AuthGateway {
  constructor(
    private readonly client: SupabaseClient,
    private readonly returnUrl: () => string,
  ) {}

  async getCurrentUser(): Promise<User | null> {
    const { data, error } = await this.client.auth.getSession();
    if (error) throw error;
    return toUser(data.session?.user);
  }

  onUserChange(listener: (user: User | null) => void): () => void {
    const { data } = this.client.auth.onAuthStateChange((_event, session) => {
      const user = toUser(session?.user);
      // Supabase holds a lock during this callback; calling it from here hangs.
      setTimeout(() => listener(user), 0);
    });
    return () => data.subscription.unsubscribe();
  }

  async signInWithGoogle(): Promise<void> {
    const { error } = await this.client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: this.returnUrl(),
        // On a shared computer, Google could silently reuse someone else's account.
        queryParams: { prompt: "select_account" },
      },
    });
    if (error) throw error;
  }

  /** Ends the session on this device even if the server cannot be reached. */
  async signOut(): Promise<void> {
    const { error } = await this.client.auth.signOut({ scope: "local" });
    if (!error) return;
    const { data } = await this.client.auth.getSession();
    if (data.session) throw error;
  }

  async deleteAccount(): Promise<void> {
    const { error } = await this.client.rpc("delete_account");
    if (error) throw error;
    // The account is gone; failing to clear the session must not report otherwise.
    await this.signOut().catch(() => undefined);
  }
}
