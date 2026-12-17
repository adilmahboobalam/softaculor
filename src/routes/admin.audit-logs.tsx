import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { formatDateTime, type AuditLog } from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";

export const Route = createFileRoute("/admin/audit-logs")({
  head: () => ({
    meta: [{ title: "Audit Logs — Softaculor Admin" }],
  }),
  component: AdminAuditLogsPage,
});

function AdminAuditLogsPage() {
  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["admin-audit-logs"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("audit_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);
      if (error) throw error;
      return (data ?? []) as AuditLog[];
    },
  });

  return (
    <DashboardShell
      mode="admin"
      title="Security & Financial Audit Logs"
      subtitle="Immutable trail of project status changes, commission approvals, withdrawals, and role updates."
    >
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
        {isLoading ? (
          <div className="h-40 animate-pulse rounded-xl bg-surface" />
        ) : logs.length === 0 ? (
          <p className="text-sm text-muted-foreground">No audit events recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Timestamp</th>
                  <th className="pb-3 pr-4">Actor Role</th>
                  <th className="pb-3 pr-4">Action</th>
                  <th className="pb-3 pr-4">Entity</th>
                  <th className="pb-3">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-3 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateTime(log.created_at)}
                    </td>
                    <td className="py-3 pr-4 text-xs font-bold uppercase text-primary">
                      {log.actor_role ?? "system"}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs font-bold">
                      {log.action}
                    </td>
                    <td className="py-3 pr-4 text-xs capitalize text-muted-foreground">
                      {log.entity_type}
                    </td>
                    <td className="py-3 font-mono text-[11px] text-muted-foreground">
                      {JSON.stringify(log.details)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
