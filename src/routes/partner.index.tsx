import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  FolderPlus,
  Loader2,
  Wallet,
  XCircle,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import {
  formatCurrency,
  formatDateTime,
  type PartnerProject,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { ProjectStatusBadge } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/partner/")({
  head: () => ({
    meta: [{ title: "Partner Dashboard — Softaculor" }],
  }),
  component: PartnerOverviewPage,
});

function PartnerOverviewPage() {
  const { user, wallet } = useAuth();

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

  const currency = wallet?.currency ?? "GBP";
  const totalProjects = projects.length;
  const pendingCount = projects.filter(
    (p) => p.status === "pending_review" || p.status === "under_review",
  ).length;
  const approvedCount = projects.filter((p) => p.status === "approved").length;
  const inProgressCount = projects.filter((p) => p.status === "in_progress").length;
  const completedCount = projects.filter((p) => p.status === "completed").length;
  const declinedCount = projects.filter((p) => p.status === "declined").length;

  const projectStats = [
    { label: "Total Projects Submitted", value: totalProjects, icon: Briefcase },
    { label: "Pending Projects", value: pendingCount, icon: Clock },
    { label: "Approved Projects", value: approvedCount, icon: CheckCircle2 },
    { label: "In Progress Projects", value: inProgressCount, icon: Loader2 },
    { label: "Completed Projects", value: completedCount, icon: CheckCircle2 },
    { label: "Declined Projects", value: declinedCount, icon: XCircle },
  ];

  const financeStats = [
    {
      label: "Total Commission Earned",
      value: formatCurrency(wallet?.total_earned ?? 0, currency),
      accent: "text-foreground",
    },
    {
      label: "Available Balance",
      value: formatCurrency(wallet?.available_balance ?? 0, currency),
      accent: "text-emerald-600",
    },
    {
      label: "Pending Commission",
      value: formatCurrency(wallet?.pending_commission ?? 0, currency),
      accent: "text-amber-600",
    },
    {
      label: "Total Withdrawn",
      value: formatCurrency(wallet?.total_withdrawn ?? 0, currency),
      accent: "text-primary",
    },
  ];

  return (
    <DashboardShell
      mode="partner"
      title="Partner Overview"
      subtitle="Track your submitted client projects, commission lifecycle, and available balance."
      actions={
        <Link
          to="/partner/submit-project"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 sm:text-sm"
        >
          <FolderPlus className="size-4" /> + Submit New Project
        </Link>
      }
    >
      {/* Financial KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {financeStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-5 shadow-card"
          >
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <span>{stat.label}</span>
              <DollarSign className="size-4 text-primary" />
            </div>
            <div className={`mt-3 text-2xl font-extrabold ${stat.accent}`}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Project Status KPIs */}
      <div className="mt-6 grid gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {projectStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground">
                {stat.label}
              </span>
              <stat.icon className="size-4 text-primary/70" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-foreground">
              {isLoading ? "—" : stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Projects */}
      <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-foreground">Recent Projects</h2>
            <p className="text-xs text-muted-foreground">
              Your latest client referrals and their live processing status.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/partner/withdrawals"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-bold text-foreground hover:border-primary hover:text-primary"
            >
              <Wallet className="size-3.5" /> Request Withdrawal
            </Link>
            <Link
              to="/partner/projects"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              View All <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 animate-pulse rounded-xl bg-surface" />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center">
            <Briefcase className="mx-auto size-10 text-muted-foreground/50" />
            <h3 className="mt-3 text-base font-bold text-foreground">
              No projects submitted yet
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Submit your first client project to start earning commissions.
            </p>
            <Link
              to="/partner/submit-project"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-glow"
            >
              <FolderPlus className="size-4" /> + Submit New Project
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Project ID</th>
                  <th className="pb-3 pr-4">Title &amp; Client</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Expected Comm.</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Submitted</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {projects.slice(0, 6).map((p) => (
                  <tr key={p.id} className="hover:bg-surface/60">
                    <td className="py-3.5 pr-4 font-mono text-xs font-bold text-primary">
                      <Link
                        to="/partner/projects/$id"
                        params={{ id: p.id }}
                        className="hover:underline"
                      >
                        {p.project_code}
                      </Link>
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-foreground">{p.title}</div>
                      <div className="text-xs text-muted-foreground">{p.client_name}</div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground">
                      {p.service_categories?.name ?? "—"}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold text-foreground">
                      {formatCurrency(
                        p.approved_commission ?? p.expected_commission,
                        p.currency,
                      )}
                    </td>
                    <td className="py-3.5 pr-4">
                      <ProjectStatusBadge status={p.status} />
                    </td>
                    <td className="py-3.5 text-xs text-muted-foreground">
                      {formatDateTime(p.submitted_at)}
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
