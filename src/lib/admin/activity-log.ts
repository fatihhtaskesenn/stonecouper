import { localInsert, localList } from "@/lib/admin/local-store";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAdminDbClient } from "@/lib/supabase/server";

export type ActivityActionType =
  | "demo"
  | "project"
  | "vault"
  | "message"
  | "manager"
  | "login";

export interface ActivityLogInput {
  actorName: string;
  actorRole: "owner" | "manager";
  actionType: ActivityActionType;
  summary: string;
  targetLabel?: string | null;
}

export interface ActivityLogRow {
  id: string;
  actor_name: string;
  actor_role: "owner" | "manager";
  action_type: ActivityActionType;
  summary: string;
  target_label: string | null;
  created_at: string;
}

/**
 * Records an immutable admin activity event.
 * Never throws so a missing table or transient DB issue cannot block admin actions.
 */
export async function recordAdminActivity(input: ActivityLogInput): Promise<void> {
  const payload = {
    actor_name: input.actorName.trim() || "Ana Yönetici",
    actor_role: input.actorRole,
    action_type: input.actionType,
    summary: input.summary.trim(),
    target_label: input.targetLabel?.trim() || null,
  };

  try {
    if (!isSupabaseConfigured()) {
      localInsert("admin_activity_logs", payload);
      return;
    }

    const db = await getAdminDbClient();
    if (!db) return;

    await db.from("admin_activity_logs").insert(payload);
  } catch {
    // Non-blocking audit log
  }
}

export async function listAdminActivity(limit = 150): Promise<ActivityLogRow[]> {
  try {
    if (!isSupabaseConfigured()) {
      const rows = localList("admin_activity_logs") as unknown as ActivityLogRow[];
      return rows.slice(0, limit);
    }

    const db = await getAdminDbClient();
    if (!db) return [];

    const { data, error } = await db
      .from("admin_activity_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(limit)
      .returns<ActivityLogRow[]>();

    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}
