import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Eye, FolderPlus, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import {
  formatCurrency,
  formatDateTime,
  PROJECT_STATUS_META,
  type PartnerProject,
  type ProjectStatus,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { ProjectStatusBadge } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/partner/projects/")({
  head: () => ({
    meta: [{ title: "My Projects — Softaculor Partner Portal" }],
  }),
  component: PartnerProjectsPage,
});

const PAGE_SIZE = 10;

function PartnerProjectsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(1);

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["partner-projects", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*, service_categories(name, slug)")
        .eq("partner_id", user!.id)
        .order("submitted_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as PartnerProject[];
    },
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.project_code.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.client_name.toLowerCase().includes(q)
      );
    });
  }, [projects, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <DashboardShell
      mode="partner"
      title="My Projects"
      subtitle="Monitor every referred project, commission calculation, and admin feedback."
      actions={
        <Link
          to="/partner/submit-project"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-glow sm:text-sm"
        >
          <FolderPlus className="size-4" /> + Submit New Project
        </Link>
      }
    >
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search Project ID, title, or client..."
              className="w-full rounded-xl border border-border bg-background py-2.5 pr-4 pl-10 text-sm outline-none focus:border-primary"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="all">All Statuses</option>
            {(Object.keys(PROJECT_STATUS_META) as ProjectStatus[]).map((st) => (
              <option key={st} value={st}>
                {PROJECT_STATUS_META[st].label}
              </option>
            ))}
          </select>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 animate-pulse rounded-xl bg-surface" />
            ))}
          </div>
        ) : paginated.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            No matching projects found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Project ID</th>
                  <th className="pb-3 pr-4">Client</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Submitted</th>
                  <th className="pb-3 pr-4">Project Value</th>
                  <th className="pb-3 pr-4">Rate</th>
                  <th className="pb-3 pr-4">Expected Comm.</th>
                  <th className="pb-3 pr-4">Approved Comm.</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 pr-4">Remarks</th>
                  <th className="pb-3 pr-4">Updated</th>
                  <th className="pb-3">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginated.map((p) => (
                  <tr key={p.id} className="hover:bg-surface/60">
                    <td className="py-3.5 pr-4 font-mono text-xs font-bold text-primary">
                      {p.project_code}
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-foreground">{p.client_name}</div>
                      <div className="text-xs text-muted-foreground">{p.title}</div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground">
                      {p.service_categories?.name ?? "—"}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateTime(p.submitted_at)}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold">
                      {p.approved_value !== null
                        ? formatCurrency(p.approved_value, p.currency)
                        : p.estimated_value !== null
                          ? formatCurrency(p.estimated_value, p.currency)
                          : "TBD"}
                    </td>
                    <td className="py-3.5 pr-4 text-xs font-semibold">
                      {p.commission_type === "fixed"
                        ? formatCurrency(p.commission_rate, p.currency)
                        : `${p.commission_rate}%`}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold">
                      {formatCurrency(p.expected_commission, p.currency)}
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-emerald-600">
                      {p.approved_commission !== null
                        ? formatCurrency(p.approved_commission, p.currency)
                        : "—"}
                    </td>
                    <td className="py-3.5 pr-4">
                      <ProjectStatusBadge status={p.status} />
                    </td>
                    <td className="py-3.5 pr-4 max-w-[180px] truncate text-xs text-muted-foreground">
                      {p.rejection_reason || p.admin_remarks || "—"}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateTime(p.updated_at)}
                    </td>
                    <td className="py-3.5">
                      <Link
                        to="/partner/projects/$id"
                        params={{ id: p.id }}
                        className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-bold text-foreground hover:border-primary hover:text-primary"
                      >
                        <Eye className="size-3.5" /> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
            <span className="text-muted-foreground">
              Page {page} of {totalPages} ({filtered.length} projects)
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg border border-border px-3 py-1.5 font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-border px-3 py-1.5 font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
