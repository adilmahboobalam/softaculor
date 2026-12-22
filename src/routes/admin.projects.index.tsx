import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Eye, Search } from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  formatCurrency,
  formatDateTime,
  PROJECT_STATUS_META,
  type PartnerProject,
  type ProjectStatus,
  type ServiceCategory,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { ProjectStatusBadge } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/admin/projects/")({
  head: () => ({
    meta: [{ title: "Project Management — Softaculor Admin" }],
  }),
  component: AdminProjectsPage,
});

function AdminProjectsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select(
          "*, service_categories(name, slug), partner_profiles(full_name, email, partner_code)",
        )
        .order("submitted_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as PartnerProject[];
    },
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const { data } = await supabase
        .from("service_categories")
        .select("*")
        .order("sort_order", { ascending: true });
      return (data ?? []) as ServiceCategory[];
    },
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (categoryFilter !== "all" && p.service_category_id !== categoryFilter)
        return false;
      if (!q) return true;
      return (
        p.project_code.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.client_name.toLowerCase().includes(q) ||
        (p.partner_profiles?.full_name ?? "").toLowerCase().includes(q)
      );
    });
  }, [projects, search, statusFilter, categoryFilter]);

  return (
    <DashboardShell
      mode="admin"
      title="Project Management"
      subtitle="Review client briefs, update statuses, set project values, and approve commissions."
    >
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Project ID, partner, or client..."
              className="w-full rounded-xl border border-border bg-background py-2.5 pr-4 pl-10 text-sm outline-none focus:border-primary"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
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
          <div className="h-40 animate-pulse rounded-xl bg-surface" />
        ) : filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            No matching projects found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Project ID</th>
                  <th className="pb-3 pr-4">Partner</th>
                  <th className="pb-3 pr-4">Client &amp; Title</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Value</th>
                  <th className="pb-3 pr-4">Commission</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 pr-4">Submitted</th>
                  <th className="pb-3">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-surface/60">
                    <td className="py-3.5 pr-4 font-mono text-xs font-bold text-primary">
                      {p.project_code}
                    </td>
                    <td className="py-3.5 pr-4 text-xs">
                      <div className="font-bold text-foreground">
                        {p.partner_profiles?.full_name ?? "—"}
                      </div>
                      <div className="text-muted-foreground">
                        {p.partner_profiles?.partner_code}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-foreground">{p.title}</div>
                      <div className="text-xs text-muted-foreground">{p.client_name}</div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground">
                      {p.service_categories?.name}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold">
                      {formatCurrency(p.approved_value ?? p.estimated_value ?? 0, p.currency)}
                    </td>
                    <td className="py-3.5 pr-4 text-xs">
                      <div className="font-bold text-foreground">
                        {formatCurrency(
                          p.approved_commission ?? p.expected_commission,
                          p.currency,
                        )}
                      </div>
                      <div className="capitalize text-muted-foreground">
                        {p.commission_status}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <ProjectStatusBadge status={p.status} />
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateTime(p.submitted_at)}
                    </td>
                    <td className="py-3.5">
                      <Link
                        to="/admin/projects/$id"
                        params={{ id: p.id }}
                        className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-bold hover:border-primary hover:text-primary"
                      >
                        <Eye className="size-3.5" /> Open
                      </Link>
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
