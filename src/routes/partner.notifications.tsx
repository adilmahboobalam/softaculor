import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, CheckCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import { formatDateTime, type AppNotification } from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/partner/notifications")({
  head: () => ({
    meta: [{ title: "Notifications — Softaculor Partner Portal" }],
  }),
  component: PartnerNotificationsPage,
});

function PartnerNotificationsPage() {
  const queryClient = useQueryClient();
  const { user, refreshAccount } = useAuth();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["partner-notifications", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("partner_notifications")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      return (data ?? []) as AppNotification[];
    },
  });

  const markRead = async (id: string) => {
    await supabase
      .from("partner_notifications")
      .update({ is_read: true })
      .eq("id", id);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["partner-notifications"] }),
      refreshAccount(),
    ]);
  };

  const markAllRead = async () => {
    if (!user) return;
    await supabase
      .from("partner_notifications")
      .update({ is_read: true })
      .eq("user_id", user.id)
      .eq("is_read", false);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["partner-notifications"] }),
      refreshAccount(),
    ]);
    toast.success("All notifications marked as read.");
  };

  return (
    <DashboardShell
      mode="partner"
      title="Notifications"
      subtitle="Real-time updates for projects, commission approvals, and withdrawal payouts."
      actions={
        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground hover:border-primary hover:text-primary"
        >
          <CheckCheck className="size-4" /> Mark All Read
        </button>
      }
    >
      <div className="mx-auto max-w-4xl space-y-3">
        {isLoading ? (
          <div className="h-32 animate-pulse rounded-2xl bg-card" />
        ) : items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <Bell className="mx-auto size-10 text-muted-foreground/40" />
            <p className="mt-3 text-sm text-muted-foreground">No notifications yet.</p>
          </div>
        ) : (
          items.map((n) => (
            <div
              key={n.id}
              onClick={() => !n.is_read && markRead(n.id)}
              className={cn(
                "flex items-start justify-between gap-4 rounded-2xl border p-5 transition-all",
                n.is_read
                  ? "border-border bg-card"
                  : "cursor-pointer border-primary/40 bg-primary/5 shadow-card",
              )}
            >
              <div>
                <div className="flex items-center gap-2">
                  {!n.is_read && (
                    <span className="size-2 rounded-full bg-primary" />
                  )}
                  <h3 className="text-sm font-extrabold text-foreground">{n.title}</h3>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
                {n.link && (
                  <Link
                    to={n.link}
                    className="mt-2 inline-block text-xs font-bold text-primary hover:underline"
                  >
                    Open details →
                  </Link>
                )}
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {formatDateTime(n.created_at)}
              </span>
            </div>
          ))
        )}
      </div>
    </DashboardShell>
  );
}
