import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Users,
  Wallet,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  formatCurrency,
  type PartnerProfile,
  type PartnerProject,
  type PartnerWallet,
  type WithdrawalRequest,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { ProjectStatusBadge, WithdrawalStatusBadge } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [{ title: "Admin Overview — Softaculor Partner Portal" }],
  }),
  component: AdminOverviewPage,
});

function AdminOverviewPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-overview"],
    queryFn: async () => {
      const [partnersRes, projectsRes, walletsRes, withdrawalsRes] = await Promise.all([
        supabase.from("partner_profiles").select("id, account_status"),
        supabase
          .from("projects")
          .select("id, project_code, title, client_name, status, expected_commission, currency, submitted_at")
          .order("submitted_at", { ascending: false }),
        supabase.from("partner_wallets").select("*"),
        supabase
          .from("withdrawal_requests")
          .select("*, partner_profiles(full_name, partner_code)")
          .order("requested_at", { ascending: false }),
      ]);

      return {
        partners: (partnersRes.data ?? []) as Pick<PartnerProfile, "id" | "account_status">[],
        projects: (projectsRes.data ?? []) as PartnerProject[],
        wallets: (walletsRes.data ?? []) as PartnerWallet[],
        withdrawals: (withdrawalsRes.data ?? []) as WithdrawalRequest[],
      };
    },
  });

  const partners = data?.partners ?? [];
  const projects = data?.projects ?? [];
  const wallets = data?.wallets ?? [];
  const withdrawals = data?.withdrawals ?? [];
  const currency = wallets[0]?.currency ?? "GBP";

  const totalCommissionGenerated = wallets.reduce((s, w) => s + Number(w.total_earned), 0);
  const outstandingCommission = wallets.reduce(
    (s, w) => s + Number(w.available_balance) + Number(w.reserved_balance),
    0,
  );
  const totalAmountPaid = wallets.reduce((s, w) => s + Number(w.total_withdrawn), 0);
  const pendingWithdrawals = withdrawals.filter((w) => w.status === "pending");

  const stats = [
    { label: "Total Registered Partners", value: partners.length, icon: Users },
    {
      label: "Active Partners",
      value: partners.filter((p) => p.account_status === "active").length,
      icon: CheckCircle2,
    },
    {
      label: "Suspended Partners",
      value: partners.filter((p) => p.account_status === "suspended").length,
      icon: Users,
    },
    { label: "Total Projects", value: projects.length, icon: Briefcase },
    {
      label: "Pending Projects",
      value: projects.filter(
        (p) => p.status === "pending_review" || p.status === "under_review",
      ).length,
      icon: Clock,
    },
    {
      label: "Approved Projects",
      value: projects.filter((p) => p.status === "approved").length,
      icon: CheckCircle2,
    },
    {
      label: "In Progress Projects",
      value: projects.filter((p) => p.status === "in_progress").length,
      icon: Briefcase,
    },
    {
      label: "Completed Projects",
      value: projects.filter((p) => p.status === "completed").length,
      icon: CheckCircle2,
    },
    {
      label: "Declined Projects",
      value: projects.filter((p) => p.status === "declined").length,
      icon: Briefcase,
    },
    {
      label: "Total Commission Generated",
      value: formatCurrency(totalCommissionGenerated, currency),
      icon: DollarSign,
    },
    {
      label: "Outstanding Commission",
      value: formatCurrency(outstandingCommission, currency),
      icon: DollarSign,
    },
    { label: "Total Withdrawals", value: withdrawals.length, icon: Wallet },
    {
      label: "Pending Withdrawal Requests",
      value: pendingWithdrawals.length,
      icon: Clock,
    },
    {
      label: "Total Amount Paid",
      value: formatCurrency(totalAmountPaid, currency),
      icon: Wallet,
    },
  ];

  return (
    <DashboardShell
      mode="admin"
      title="Admin Overview"
      subtitle="Complete operational & financial control over the Softaculor Partner Program."
    >
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-4 shadow-card">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
              <span>{s.label}</span>
              <s.icon className="size-4 shrink-0 text-primary" />
            </div>
            <div className="mt-2 text-xl font-extrabold text-foreground">
              {isLoading ? "—" : s.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-extrabold text-foreground">Latest Projects</h2>
            <Link
              to="/admin/projects"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              Manage All <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {projects.slice(0, 5).map((p) => (
              <Link
                key={p.id}
                to="/admin/projects/$id"
                params={{ id: p.id }}
                className="flex items-center justify-between rounded-xl border border-border bg-surface/60 p-3.5 text-sm transition-colors hover:border-primary"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-primary">
                    {p.project_code}
                  </span>{" "}
                  <span className="font-bold text-foreground">{p.title}</span>
                  <div className="text-xs text-muted-foreground">{p.client_name}</div>
                </div>
                <ProjectStatusBadge status={p.status} />
              </Link>
            ))}
            {projects.length === 0 && (
              <p className="text-sm text-muted-foreground">No projects submitted yet.</p>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-extrabold text-foreground">
              Recent Withdrawal Requests
            </h2>
            <Link
              to="/admin/withdrawals"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
            >
              Manage Payouts <ArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {withdrawals.slice(0, 5).map((w) => (
              <div
                key={w.id}
                className="flex items-center justify-between rounded-xl border border-border bg-surface/60 p-3.5 text-sm"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-primary">
                    {w.withdrawal_code}
                  </span>{" "}
                  <span className="font-bold text-foreground">
                    {formatCurrency(w.amount, w.currency)}
                  </span>
                  <div className="text-xs text-muted-foreground">
                    {w.partner_profiles?.full_name ?? "Partner"}
                  </div>
                </div>
                <WithdrawalStatusBadge status={w.status} />
              </div>
            ))}
            {withdrawals.length === 0 && (
              <p className="text-sm text-muted-foreground">No withdrawal requests yet.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
