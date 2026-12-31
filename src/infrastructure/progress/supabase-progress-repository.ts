import type { SupabaseClient } from "@supabase/supabase-js";
import type { ProgressRepository } from "@/application/ports";
import type { Progress, ProgressItemId } from "@/domain/progress";

const TABLE = "progress";
/** The API never returns more rows than this in one answer. */
const PAGE_SIZE = 1000;

interface Row {
  item_id: ProgressItemId;
  completed_at: string;
}

/** Progress of one account. Row level security enforces the ownership. */
export class SupabaseProgressRepository implements ProgressRepository {
  constructor(
    private readonly client: SupabaseClient,
    private readonly userId: string,
  ) {}

  async load(): Promise<Progress> {
    const rows: Row[] = [];
    let page: Row[];
    do {
      const { data, error } = await this.client
        .from(TABLE)
        .select("item_id, completed_at")
        .eq("user_id", this.userId)
        .order("item_id")
        .range(rows.length, rows.length + PAGE_SIZE - 1);
      if (error) throw error;
      page = data as Row[];
      rows.push(...page);
    } while (page.length === PAGE_SIZE);
    return Object.fromEntries(
      rows.map((row) => [row.item_id, new Date(row.completed_at).toISOString()]),
    );
  }

  async save(progress: Progress): Promise<void> {
    const rows = Object.entries(progress).map(([item, completedAt]) => ({
      user_id: this.userId,
      item_id: item,
      completed_at: completedAt,
    }));
    const { error } = await this.client
      .from(TABLE)
      .upsert(rows, { onConflict: "user_id,item_id", ignoreDuplicates: true });
    if (error) throw error;
  }

  async remove(item: ProgressItemId): Promise<void> {
    const { error } = await this.client
      .from(TABLE)
      .delete()
      .eq("user_id", this.userId)
      .eq("item_id", item);
    if (error) throw error;
  }

  async clear(): Promise<void> {
    const { error } = await this.client.from(TABLE).delete().eq("user_id", this.userId);
    if (error) throw error;
  }
}
