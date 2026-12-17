import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { DollarSign, Eye, Loader2, Search, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import {
  formatCurrency,
  formatDateTime,
  type AccountStatus,
  type CommissionType,
  type PartnerProfile,
  type PartnerProject,
  type PartnerWallet,
  type WithdrawalRequest,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { AccountStatusBadge, ProjectStatusBadge } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/admin/partners")({
  head: () => ({
    meta: [{ title: "Partners Management — Softaculor Admin" }],
  }),
  component: AdminPartnersPage,
});

interface PartnerRow extends PartnerProfile {
  wallet?: PartnerWallet | undefined;
}

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm text-foreground outline-none focus:border-primary";

function AdminPartnersPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [selected, setSelected] = useState<PartnerRow | null>(null);

  // Edit state
  const [editStatus, setEditStatus] = useState<AccountStatus>("active");
  const [canSubmit, setCanSubmit] = useState(true);
  const [canWithdraw, setCanWithdraw] = useState(true);
  const [customType, setCustomType] = useState<string>("");
  const [customValue, setCustomValue] = useState<string>("");
  const [savingAccount, setSavingAccount] = useState(false);

  // Commission adjustment state
  const [adjType, setAdjType] = useState<"manual_credit" | "manual_debit">("manual_credit");
  const [adjAmount, setAdjAmount] = useState("");
  const [adjReason, setAdjReason] = useState("");
  const [savingAdj, setSavingAdj] = useState(false);

  const { data: partners = [], isLoading } = useQuery({
    queryKey: ["admin-partners"],
    queryFn: async () => {
      const [profRes, walletRes] = await Promise.all([
        supabase
          .from("partner_profiles")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase.from("partner_wallets").select("*"),
      ]);
      if (profRes.error) throw profRes.error;
      const walletMap = new Map<string, PartnerWallet>();
      for (const w of (walletRes.data ?? []) as PartnerWallet[]) {
        walletMap.set(w.partner_id, w);
      }
      return ((profRes.data ?? []) as PartnerProfile[]).map((p) => ({
        ...p,
        wallet: walletMap.get(p.id),
      }));
    },
  });

  const { data: partnerDetails } = useQuery({
    queryKey: ["admin-partner-details", selected?.id],
    enabled: !!selected?.id,
    queryFn: async () => {
      const [projRes, wdRes] = await Promise.all([
        supabase
          .from("projects")
          .select("*")
          .eq("partner_id", selected!.id)
          .order("submitted_at", { ascending: false }),
        supabase
          .from("withdrawal_requests")
          .select("*")
          .eq("partner_id", selected!.id)
          .order("requested_at", { ascending: false }),
      ]);
      return {
        projects: (projRes.data ?? []) as PartnerProject[],
        withdrawals: (wdRes.data ?? []) as WithdrawalRequest[],
      };
    },
  });

  const openPartner = (p: PartnerRow) => {
    setSelected(p);
    setEditStatus(p.account_status);
    setCanSubmit(p.can_submit_projects);
    setCanWithdraw(p.can_request_withdrawals);
    setCustomType(p.custom_commission_type ?? "");
    setCustomValue(p.custom_commission_value !== null ? String(p.custom_commission_value) : "");
    setAdjAmount("");
    setAdjReason("");
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return partners.filter((p) => {
      if (statusFilter !== "all" && p.account_status !== statusFilter) return false;
      if (dateFrom && p.created_at.slice(0, 10) < dateFrom) return false;
      if (!q) return true;
      return (
        p.full_name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.partner_code.toLowerCase().includes(q)
      );
    });
  }, [partners, search, statusFilter, dateFrom]);

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSavingAccount(true);
    try {
      const { error } = await supabase.rpc("admin_update_partner_account", {
        p_partner_id: selected.id,
        p_full_name: selected.full_name,
        p_phone: selected.phone,
        p_country: selected.country,
        p_city: selected.city,
        p_account_status: editStatus,
        p_can_submit_projects: canSubmit,
        p_can_request_withdrawals: canWithdraw,
        p_custom_commission_type: (customType || null) as CommissionType | null,
        p_custom_commission_value: customValue.trim() ? Number(customValue) : null,
      });
      if (error) throw error;
      await queryClient.invalidateQueries({ queryKey: ["admin-partners"] });
      toast.success("Partner account updated!");
      setSelected(null);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update partner.");
    } finally {
      setSavingAccount(false);
    }
  };

  const handleAdjustment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const amt = Number(adjAmount);
    if (Number.isNaN(amt) || amt <= 0) {
      toast.error("Enter a valid positive amount.");
      return;
    }
    if (!adjReason.trim()) {
      toast.error("A mandatory reason is required.");
      return;
    }
    setSavingAdj(true);
    try {
      const { error } = await supabase.rpc("admin_adjust_partner_commission", {
        p_partner_id: selected.id,
        p_type: adjType,
        p_amount: amt,
        p_reason: adjReason.trim(),
      });
      if (error) throw error;
      await queryClient.invalidateQueries({ queryKey: ["admin-partners"] });
      toast.success("Commission adjustment recorded!");
      setAdjAmount("");
      setAdjReason("");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Adjustment failed.");
    } finally {
      setSavingAdj(false);
    }
  };

  return (
    <DashboardShell
      mode="admin"
      title="Partners Management"
      subtitle="Search, inspect, restrict/suspend accounts, and assign custom commission rates."
    >
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search partner name, email, or code..."
              className="w-full rounded-xl border border-border bg-background py-2.5 pr-4 pl-10 text-sm outline-none focus:border-primary"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="restricted">Restricted</option>
            <option value="suspended">Suspended</option>
          </select>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
            title="Registered after"
          />
        </div>

        {isLoading ? (
          <div className="h-40 animate-pulse rounded-xl bg-surface" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Partner ID</th>
                  <th className="pb-3 pr-4">Name &amp; Email</th>
                  <th className="pb-3 pr-4">Location</th>
                  <th className="pb-3 pr-4">Custom Rate</th>
                  <th className="pb-3 pr-4">Available</th>
                  <th className="pb-3 pr-4">Total Earned</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-surface/60">
                    <td className="py-3.5 pr-4 font-mono text-xs font-bold text-primary">
                      {p.partner_code}
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-foreground">{p.full_name}</div>
                      <div className="text-xs text-muted-foreground">{p.email}</div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground">
                      {p.city}, {p.country}
                    </td>
                    <td className="py-3.5 pr-4 text-xs font-semibold">
                      {p.custom_commission_value !== null
                        ? p.custom_commission_type === "fixed"
                          ? formatCurrency(p.custom_commission_value)
                          : `${p.custom_commission_value}%`
                        : "Default"}
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-emerald-600">
                      {formatCurrency(p.wallet?.available_balance ?? 0)}
                    </td>
                    <td className="py-3.5 pr-4 font-semibold">
                      {formatCurrency(p.wallet?.total_earned ?? 0)}
                    </td>
                    <td className="py-3.5 pr-4">
                      <AccountStatusBadge status={p.account_status} />
                    </td>
                    <td className="py-3.5">
                      <button
                        type="button"
                        onClick={() => openPartner(p)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-bold hover:border-primary hover:text-primary"
                      >
                        <Eye className="size-3.5" /> Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Partner Detail & Edit Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-primary">
                  {selected.partner_code}
                </span>
                <h2 className="text-xl font-extrabold text-foreground">
                  {selected.full_name}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {selected.email} • {selected.phone} • Registered{" "}
                  {formatDateTime(selected.created_at)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-surface"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <form onSubmit={handleSaveAccount} className="space-y-4">
                <h3 className="text-sm font-extrabold uppercase text-foreground">
                  Account Status &amp; Custom Commission
                </h3>
                <div>
                  <label className="mb-1 block text-xs font-bold text-muted-foreground">
                    Account Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as AccountStatus)}
                    className={fieldClass}
                  >
                    <option value="active">Active</option>
                    <option value="restricted">Restricted</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>

                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={canSubmit}
                      onChange={(e) => setCanSubmit(e.target.checked)}
                    />
                    Allow submitting new projects
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={canWithdraw}
                      onChange={(e) => setCanWithdraw(e.target.checked)}
                    />
                    Allow requesting withdrawals
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-muted-foreground">
                      Custom Rate Type
                    </label>
                    <select
                      value={customType}
                      onChange={(e) => setCustomType(e.target.value)}
                      className={fieldClass}
                    >
                      <option value="">Use Default</option>
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed (GBP)</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-muted-foreground">
                      Custom Rate Value
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={customValue}
                      onChange={(e) => setCustomValue(e.target.value)}
                      placeholder="e.g. 15"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingAccount}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
                >
                  {savingAccount && <Loader2 className="size-3.5 animate-spin" />}
                  Save Account Settings
                </button>
              </form>

              <form onSubmit={handleAdjustment} className="space-y-4">
                <h3 className="flex items-center gap-1.5 text-sm font-extrabold uppercase text-foreground">
                  <DollarSign className="size-4 text-primary" /> Commission Adjustment
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-muted-foreground">
                      Type
                    </label>
                    <select
                      value={adjType}
                      onChange={(e) =>
                        setAdjType(e.target.value as "manual_credit" | "manual_debit")
                      }
                      className={fieldClass}
                    >
                      <option value="manual_credit">Add Bonus / Credit</option>
                      <option value="manual_debit">Deduct Balance</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-muted-foreground">
                      Amount (GBP)
                    </label>
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      required
                      value={adjAmount}
                      onChange={(e) => setAdjAmount(e.target.value)}
                      className={fieldClass}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-muted-foreground">
                    Mandatory Reason *
                  </label>
                  <input
                    type="text"
                    required
                    value={adjReason}
                    onChange={(e) => setAdjReason(e.target.value)}
                    placeholder="Reason for audit log..."
                    className={fieldClass}
                  />
                </div>
                <button
                  type="submit"
                  disabled={savingAdj}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-bold text-foreground hover:border-primary hover:text-primary"
                >
                  {savingAdj && <Loader2 className="size-3.5 animate-spin" />}
                  Apply Balance Adjustment
                </button>
              </form>
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <h3 className="mb-2 text-xs font-extrabold uppercase text-muted-foreground">
                Submitted Projects ({partnerDetails?.projects.length ?? 0})
              </h3>
              <div className="max-h-40 space-y-2 overflow-y-auto">
                {(partnerDetails?.projects ?? []).map((pr) => (
                  <div
                    key={pr.id}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface/60 px-3 py-2 text-xs"
                  >
                    <span>
                      <strong className="font-mono text-primary">{pr.project_code}</strong>{" "}
                      — {pr.title}
                    </span>
                    <ProjectStatusBadge status={pr.status} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
