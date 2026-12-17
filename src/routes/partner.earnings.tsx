import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, DollarSign, Wallet } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import {
  formatCurrency,
  formatDateTime,
  type CommissionTransaction,
  type WalletLedgerEntry,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";

export const Route = createFileRoute("/partner/earnings")({
  head: () => ({
    meta: [{ title: "Earnings & Commission — Softaculor Partner Portal" }],
  }),
  component: PartnerEarningsPage,
});

const LIFECYCLE_STEPS = [
  "Project Submitted",
  "Project Approved",
  "Project Completed",
  "Commission Approved",
  "Available for Withdrawal",
  "Withdrawal Requested",
  "Paid",
];

function PartnerEarningsPage() {
  const { user, wallet } = useAuth();
  const currency = wallet?.currency ?? "GBP";

  const { data: transactions = [], isLoading: txLoading } = useQuery({
    queryKey: ["partner-commission-tx", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("commission_transactions")
        .select("*, projects(project_code, title)")
        .eq("partner_id", user!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as CommissionTransaction[];
    },
  });

  const { data: ledger = [] } = useQuery({
    queryKey: ["partner-wallet-ledger", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("wallet_ledger")
        .select("*")
        .eq("partner_id", user!.id)
        .order("created_at", { ascending: false })
        .limit(30);
      if (error) throw error;
      return (data ?? []) as WalletLedgerEntry[];
    },
  });

  const cards = [
    {
      label: "Total Lifetime Earnings",
      value: formatCurrency(wallet?.total_earned ?? 0, currency),
    },
    {
      label: "Available Balance",
      value: formatCurrency(wallet?.available_balance ?? 0, currency),
      highlight: "text-emerald-600",
    },
    {
      label: "Pending Earnings",
      value: formatCurrency(wallet?.pending_commission ?? 0, currency),
      highlight: "text-amber-600",
    },
    {
      label: "Reserved (In Withdrawal)",
      value: formatCurrency(wallet?.reserved_balance ?? 0, currency),
    },
    {
      label: "Paid Commission",
      value: formatCurrency(wallet?.total_withdrawn ?? 0, currency),
      highlight: "text-primary",
    },
  ];

  return (
    <DashboardShell
      mode="partner"
      title="Earnings & Commissions"
      subtitle="Transparent commission lifecycle, approved payouts, and immutable wallet ledger."
      actions={
        <Link
          to="/partner/withdrawals"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-glow sm:text-sm"
        >
          <Wallet className="size-4" /> Withdraw Funds
        </Link>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <span>{c.label}</span>
              <DollarSign className="size-4 text-primary" />
            </div>
            <div className={`mt-2.5 text-xl font-extrabold ${c.highlight ?? "text-foreground"}`}>
              {c.value}
            </div>
          </div>
        ))}
      </div>

      {/* Commission Lifecycle */}
      <div className="mt-6 rounded-3xl border border-border bg-card p-6">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-foreground">
          Commission Earning Lifecycle
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Commissions only become withdrawable after project completion and Finance Admin approval.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {LIFECYCLE_STEPS.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-foreground">
                <CheckCircle2 className="size-3.5 text-primary" /> {step}
              </span>
              {i < LIFECYCLE_STEPS.length - 1 && (
                <ArrowRight className="size-3.5 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Commission History */}
      <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-card">
        <h2 className="mb-4 text-lg font-extrabold text-foreground">Commission History</h2>
        {txLoading ? (
          <div className="h-32 animate-pulse rounded-xl bg-surface" />
        ) : transactions.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            No approved commissions or adjustments recorded yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Date</th>
                  <th className="pb-3 pr-4">Type</th>
                  <th className="pb-3 pr-4">Project</th>
                  <th className="pb-3 pr-4">Reason</th>
                  <th className="pb-3 pr-4">Amount</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="py-3 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateTime(tx.created_at)}
                    </td>
                    <td className="py-3 pr-4 text-xs font-bold capitalize">
                      {tx.transaction_type.replace("_", " ")}
                    </td>
                    <td className="py-3 pr-4 text-xs font-mono text-primary">
                      {tx.projects?.project_code ?? "—"}
                    </td>
                    <td className="py-3 pr-4 text-xs text-muted-foreground">
                      {tx.reason ?? "—"}
                    </td>
                    <td
                      className={`py-3 pr-4 font-bold ${
                        tx.amount >= 0 ? "text-emerald-600" : "text-rose-600"
                      }`}
                    >
                      {tx.amount >= 0 ? "+" : ""}
                      {formatCurrency(tx.amount, tx.currency)}
                    </td>
                    <td className="py-3 text-xs font-bold capitalize">{tx.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Wallet Ledger */}
      <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-card">
        <h2 className="mb-4 text-lg font-extrabold text-foreground">Wallet Balance Ledger</h2>
        {ledger.length === 0 ? (
          <p className="text-sm text-muted-foreground">No wallet movements yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Date</th>
                  <th className="pb-3 pr-4">Description</th>
                  <th className="pb-3 pr-4">Amount</th>
                  <th className="pb-3">Balance After</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ledger.map((entry) => (
                  <tr key={entry.id}>
                    <td className="py-3 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateTime(entry.created_at)}
                    </td>
                    <td className="py-3 pr-4 text-xs text-foreground">{entry.description}</td>
                    <td
                      className={`py-3 pr-4 font-bold ${
                        entry.amount >= 0 ? "text-emerald-600" : "text-rose-600"
                      }`}
                    >
                      {entry.amount >= 0 ? "+" : ""}
                      {formatCurrency(entry.amount, currency)}
                    </td>
                    <td className="py-3 font-semibold">
                      {formatCurrency(entry.balance_after, currency)}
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
