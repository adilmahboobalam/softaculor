import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import {
  formatCurrency,
  formatDateTime,
  PAYMENT_METHOD_LABELS,
  WITHDRAWAL_STATUS_META,
  type PaymentRecord,
  type WithdrawalRequest,
  type WithdrawalStatus,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { WithdrawalStatusBadge } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/admin/withdrawals")({
  head: () => ({
    meta: [{ title: "Withdrawal Management — Softaculor Admin" }],
  }),
  component: AdminWithdrawalsPage,
});

function AdminWithdrawalsPage() {
  const queryClient = useQueryClient();
  const { role } = useAuth();
  const canFinance =
    role === "super_admin" || role === "admin" || role === "finance_manager";

  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<WithdrawalRequest | null>(null);
  const [actionType, setActionType] = useState<
    "approve" | "processing" | "reject" | "mark_paid"
  >("approve");
  const [remarks, setRemarks] = useState("");
  const [paymentRef, setPaymentRef] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: withdrawals = [], isLoading } = useQuery({
    queryKey: ["admin-withdrawals"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("withdrawal_requests")
        .select("*, partner_profiles(full_name, email, partner_code)")
        .order("requested_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as WithdrawalRequest[];
    },
  });

  const { data: paymentRecords = [] } = useQuery({
    queryKey: ["admin-payment-records"],
    queryFn: async () => {
      const { data } = await supabase
        .from("payment_records")
        .select("*")
        .order("paid_at", { ascending: false })
        .limit(30);
      return (data ?? []) as PaymentRecord[];
    },
  });

  const filtered = useMemo(() => {
    if (statusFilter === "all") return withdrawals;
    return withdrawals.filter((w) => w.status === statusFilter);
  }, [withdrawals, statusFilter]);

  const handleProcess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    if (actionType === "reject" && !remarks.trim()) {
      toast.error("Rejection reason is required.");
      return;
    }
    if (actionType === "mark_paid" && !paymentRef.trim()) {
      toast.error("Payment reference is required.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.rpc("admin_process_withdrawal", {
        p_withdrawal_id: selected.id,
        p_action: actionType,
        p_remarks: remarks.trim() || null,
        p_payment_reference: paymentRef.trim() || null,
      });
      if (error) throw error;
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-withdrawals"] }),
        queryClient.invalidateQueries({ queryKey: ["admin-payment-records"] }),
      ]);
      toast.success(`Withdrawal ${selected.withdrawal_code} updated!`);
      setSelected(null);
      setRemarks("");
      setPaymentRef("");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to process withdrawal.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell
      mode="admin"
      title="Withdrawal Management"
      subtitle="Review partner payout requests, approve transfers, and record verified payment references."
    >
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-extrabold text-foreground">Withdrawal Requests</h2>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-border bg-background px-4 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="all">All Statuses</option>
            {(Object.keys(WITHDRAWAL_STATUS_META) as WithdrawalStatus[]).map((st) => (
              <option key={st} value={st}>
                {WITHDRAWAL_STATUS_META[st].label}
              </option>
            ))}
          </select>
        </div>

        {isLoading ? (
          <div className="h-40 animate-pulse rounded-xl bg-surface" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Withdrawal ID</th>
                  <th className="pb-3 pr-4">Partner</th>
                  <th className="pb-3 pr-4">Amount</th>
                  <th className="pb-3 pr-4">Method &amp; Account</th>
                  <th className="pb-3 pr-4">Requested</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 pr-4">Payment Ref</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((w) => (
                  <tr key={w.id} className="hover:bg-surface/60">
                    <td className="py-3.5 pr-4 font-mono text-xs font-bold text-primary">
                      {w.withdrawal_code}
                    </td>
                    <td className="py-3.5 pr-4 text-xs">
                      <div className="font-bold text-foreground">
                        {w.partner_profiles?.full_name}
                      </div>
                      <div className="text-muted-foreground">
                        {w.partner_profiles?.partner_code}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 font-extrabold">
                      {formatCurrency(w.amount, w.currency)}
                    </td>
                    <td className="py-3.5 pr-4 text-xs">
                      <div className="font-semibold">
                        {PAYMENT_METHOD_LABELS[w.payment_method] ?? w.payment_method}
                      </div>
                      <div className="text-muted-foreground">
                        {w.account_holder_name}
                        {w.iban_or_account ? ` • ${w.iban_or_account}` : ""}
                        {w.paypal_email ? ` • ${w.paypal_email}` : ""}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                      {formatDateTime(w.requested_at)}
                    </td>
                    <td className="py-3.5 pr-4">
                      <WithdrawalStatusBadge status={w.status} />
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-emerald-600">
                      {w.payment_reference || "—"}
                    </td>
                    <td className="py-3.5">
                      {canFinance && w.status !== "paid" && w.status !== "rejected" ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelected(w);
                            setActionType("approve");
                            setRemarks(w.admin_remarks ?? "");
                            setPaymentRef("");
                          }}
                          className="rounded-lg border border-border px-3 py-1.5 text-xs font-bold hover:border-primary hover:text-primary"
                        >
                          Process
                        </button>
                      ) : (
                        <span className="text-xs text-muted-foreground">Finalized</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payment Records History */}
      <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-card">
        <h2 className="mb-4 text-lg font-extrabold text-foreground">
          Verified Payment History
        </h2>
        {paymentRecords.length === 0 ? (
          <p className="text-sm text-muted-foreground">No completed payouts recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">Paid At</th>
                  <th className="pb-3 pr-4">Method</th>
                  <th className="pb-3 pr-4">Amount</th>
                  <th className="pb-3 pr-4">Payment Reference</th>
                  <th className="pb-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paymentRecords.map((pr) => (
                  <tr key={pr.id}>
                    <td className="py-3 pr-4 text-xs text-muted-foreground">
                      {formatDateTime(pr.paid_at)}
                    </td>
                    <td className="py-3 pr-4 text-xs font-semibold">
                      {PAYMENT_METHOD_LABELS[pr.payment_method] ?? pr.payment_method}
                    </td>
                    <td className="py-3 pr-4 font-bold text-emerald-600">
                      {formatCurrency(pr.amount, pr.currency)}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs font-bold">
                      {pr.payment_reference}
                    </td>
                    <td className="py-3 text-xs text-muted-foreground">{pr.notes ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-primary">
                  {selected.withdrawal_code}
                </span>
                <h3 className="text-lg font-extrabold text-foreground">
                  Process Withdrawal — {formatCurrency(selected.amount, selected.currency)}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {selected.partner_profiles?.full_name} •{" "}
                  {PAYMENT_METHOD_LABELS[selected.payment_method] ?? selected.payment_method}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-surface"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-border bg-surface p-3 text-xs space-y-1">
              <div>
                <strong>Account Holder:</strong> {selected.account_holder_name}
              </div>
              {selected.bank_name && (
                <div>
                  <strong>Bank:</strong> {selected.bank_name}
                </div>
              )}
              {selected.iban_or_account && (
                <div>
                  <strong>IBAN / Account:</strong> {selected.iban_or_account}
                </div>
              )}
              {selected.paypal_email && (
                <div>
                  <strong>PayPal / Email:</strong> {selected.paypal_email}
                </div>
              )}
              {selected.additional_details && (
                <div>
                  <strong>Notes:</strong> {selected.additional_details}
                </div>
              )}
            </div>

            <form onSubmit={handleProcess} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-muted-foreground">
                  Action
                </label>
                <select
                  value={actionType}
                  onChange={(e) =>
                    setActionType(
                      e.target.value as "approve" | "processing" | "reject" | "mark_paid",
                    )
                  }
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                >
                  <option value="approve">Approve Request</option>
                  <option value="processing">Mark as Processing</option>
                  <option value="mark_paid">Mark as Paid (Requires Reference)</option>
                  <option value="reject">Reject &amp; Release Balance</option>
                </select>
              </div>

              {actionType === "mark_paid" && (
                <div>
                  <label className="mb-1 block text-xs font-bold text-emerald-600">
                    Payment Reference / Transaction ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                    placeholder="e.g. TXN-9948102-WISE"
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-bold text-muted-foreground">
                  {actionType === "reject"
                    ? "Rejection Reason (Required) *"
                    : "Admin Remarks (Optional)"}
                </label>
                <textarea
                  rows={2}
                  required={actionType === "reject"}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow"
              >
                {submitting && <Loader2 className="size-4 animate-spin" />}
                Confirm Action
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
