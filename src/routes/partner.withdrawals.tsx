import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Loader2, Wallet } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import {
  formatCurrency,
  formatDateTime,
  PAYMENT_METHOD_LABELS,
  type CommissionSettings,
  type WithdrawalRequest,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { WithdrawalStatusBadge } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/partner/withdrawals")({
  head: () => ({
    meta: [{ title: "Withdrawals — Softaculor Partner Portal" }],
  }),
  component: PartnerWithdrawalsPage,
});

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30";

function PartnerWithdrawalsPage() {
  const queryClient = useQueryClient();
  const { user, profile, wallet, refreshAccount } = useAuth();

  const { data: settings } = useQuery({
    queryKey: ["commission-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("commission_settings")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data as CommissionSettings | null;
    },
  });

  const { data: withdrawals = [], isLoading } = useQuery({
    queryKey: ["partner-withdrawals", user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("withdrawal_requests")
        .select("*")
        .eq("partner_id", user!.id)
        .order("requested_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as WithdrawalRequest[];
    },
  });

  const currency = settings?.default_currency ?? wallet?.currency ?? "GBP";
  const minAmount = settings?.min_withdrawal_amount ?? 50;
  const availableMethods = settings?.available_payment_methods ?? [
    "bank_transfer",
    "paypal",
    "wise",
  ];

  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState(availableMethods[0] ?? "bank_transfer");
  const [holderName, setHolderName] = useState("");
  const [bankName, setBankName] = useState("");
  const [ibanOrAccount, setIbanOrAccount] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (profile) {
      const pd = profile.payment_details ?? {};
      if (!holderName) setHolderName(pd["account_holder_name"] || profile.full_name || "");
      if (!bankName && pd["bank_name"]) setBankName(pd["bank_name"]);
      if (!ibanOrAccount && pd["iban_or_account"]) setIbanOrAccount(pd["iban_or_account"]);
      if (!paypalEmail && pd["paypal_email"]) setPaypalEmail(pd["paypal_email"]);
      if (profile.payment_method_default && availableMethods.includes(profile.payment_method_default)) {
        setMethod(profile.payment_method_default);
      }
    }
  }, [profile, availableMethods, holderName, bankName, ibanOrAccount, paypalEmail]);

  const isBlocked =
    profile?.account_status === "suspended" ||
    (profile?.account_status === "restricted" && !profile.can_request_withdrawals);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBlocked) {
      toast.error("Your account is not permitted to request withdrawals.");
      return;
    }

    const numAmount = Number(amount);
    if (Number.isNaN(numAmount) || numAmount < minAmount) {
      toast.error(`Minimum withdrawal amount is ${formatCurrency(minAmount, currency)}.`);
      return;
    }
    if (numAmount > (wallet?.available_balance ?? 0)) {
      toast.error("Requested amount exceeds your available balance.");
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.rpc("request_partner_withdrawal", {
        p_amount: numAmount,
        p_payment_method: method,
        p_account_holder_name: holderName.trim(),
        p_bank_name: bankName.trim() || null,
        p_iban_or_account: ibanOrAccount.trim() || null,
        p_paypal_email: paypalEmail.trim() || null,
        p_additional_details: additionalDetails.trim() || null,
      });
      if (error) throw error;

      setAmount("");
      setAdditionalDetails("");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["partner-withdrawals"] }),
        refreshAccount(),
      ]);
      toast.success(`Withdrawal ${data.withdrawal_code} submitted & balance reserved!`);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to submit withdrawal.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell
      mode="partner"
      title="Withdrawals"
      subtitle="Request payouts from your available balance and track verified payment references."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Request Form */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-5">
          <div className="mb-5 flex items-center justify-between rounded-2xl bg-navy-gradient p-5 text-white">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-navy-muted">
                Available to Withdraw
              </div>
              <div className="mt-1 text-3xl font-extrabold">
                {formatCurrency(wallet?.available_balance ?? 0, currency)}
              </div>
              <div className="mt-1 text-xs text-navy-muted">
                Reserved in review: {formatCurrency(wallet?.reserved_balance ?? 0, currency)}
              </div>
            </div>
            <Wallet className="size-8 text-primary" />
          </div>

          {settings?.withdrawal_processing_rules && (
            <p className="mb-5 rounded-xl border border-border bg-surface p-3 text-xs text-muted-foreground">
              <strong className="text-foreground">Rules:</strong>{" "}
              {settings.withdrawal_processing_rules} (Minimum:{" "}
              {formatCurrency(minAmount, currency)})
            </p>
          )}

          <form onSubmit={handleRequest} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Withdrawal Amount ({currency}) *
              </label>
              <input
                type="number"
                required
                min={minAmount}
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={`Min ${minAmount}`}
                className={fieldClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Payment Method *
              </label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className={fieldClass}
              >
                {availableMethods.map((m) => (
                  <option key={m} value={m}>
                    {PAYMENT_METHOD_LABELS[m] ?? m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Account Holder Name *
              </label>
              <input
                type="text"
                required
                value={holderName}
                onChange={(e) => setHolderName(e.target.value)}
                className={fieldClass}
              />
            </div>

            {method === "bank_transfer" && (
              <>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Bank Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    IBAN / Account Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={ibanOrAccount}
                    onChange={(e) => setIbanOrAccount(e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </>
            )}

            {(method === "paypal" || method === "wise" || method === "payoneer") && (
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {PAYMENT_METHOD_LABELS[method] ?? method} Email *
                </label>
                <input
                  type="email"
                  required
                  value={paypalEmail}
                  onChange={(e) => setPaypalEmail(e.target.value)}
                  className={fieldClass}
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Additional Payment Details (Optional)
              </label>
              <textarea
                rows={2}
                value={additionalDetails}
                onChange={(e) => setAdditionalDetails(e.target.value)}
                placeholder="SWIFT/BIC, sort code, or payout notes"
                className={fieldClass}
              />
            </div>

            <button
              type="submit"
              disabled={submitting || isBlocked}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Submitting Request...
                </>
              ) : (
                "Request Withdrawal"
              )}
            </button>
          </form>
        </div>

        {/* History */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-7">
          <h2 className="mb-4 text-lg font-extrabold text-foreground">
            Withdrawal History
          </h2>
          {isLoading ? (
            <div className="h-40 animate-pulse rounded-xl bg-surface" />
          ) : withdrawals.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
              You haven&apos;t requested any withdrawals yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <th className="pb-3 pr-4">Withdrawal ID</th>
                    <th className="pb-3 pr-4">Amount</th>
                    <th className="pb-3 pr-4">Method</th>
                    <th className="pb-3 pr-4">Date</th>
                    <th className="pb-3 pr-4">Status</th>
                    <th className="pb-3 pr-4">Remarks</th>
                    <th className="pb-3">Payment Ref</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {withdrawals.map((w) => (
                    <tr key={w.id}>
                      <td className="py-3.5 pr-4 font-mono text-xs font-bold text-primary">
                        {w.withdrawal_code}
                      </td>
                      <td className="py-3.5 pr-4 font-bold">
                        {formatCurrency(w.amount, w.currency)}
                      </td>
                      <td className="py-3.5 pr-4 text-xs">
                        {PAYMENT_METHOD_LABELS[w.payment_method] ?? w.payment_method}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                        {formatDateTime(w.requested_at)}
                      </td>
                      <td className="py-3.5 pr-4">
                        <WithdrawalStatusBadge status={w.status} />
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-muted-foreground">
                        {w.rejection_reason || w.admin_remarks || "—"}
                      </td>
                      <td className="py-3.5 font-mono text-xs font-semibold text-emerald-600">
                        {w.payment_reference || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
