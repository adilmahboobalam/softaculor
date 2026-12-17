import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import {
  PAYMENT_METHOD_LABELS,
  type CommissionSettings,
  type CommissionType,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({
    meta: [{ title: "Commission Settings — Softaculor Admin" }],
  }),
  component: AdminSettingsPage,
});

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary";

function AdminSettingsPage() {
  const queryClient = useQueryClient();
  const { data: settings, isLoading } = useQuery({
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

  const [currency, setCurrency] = useState("GBP");
  const [commType, setCommType] = useState<CommissionType>("percentage");
  const [commValue, setCommValue] = useState("10");
  const [minWithdrawal, setMinWithdrawal] = useState("50");
  const [methods, setMethods] = useState<string[]>(["bank_transfer", "paypal", "wise"]);
  const [rules, setRules] = useState("");
  const [requireApproval, setRequireApproval] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (settings) {
      setCurrency(settings.default_currency);
      setCommType(settings.global_commission_type);
      setCommValue(String(settings.global_commission_value));
      setMinWithdrawal(String(settings.min_withdrawal_amount));
      setMethods(settings.available_payment_methods);
      setRules(settings.withdrawal_processing_rules);
      setRequireApproval(settings.require_admin_commission_approval);
    }
  }, [settings]);

  const toggleMethod = (key: string) => {
    setMethods((prev) =>
      prev.includes(key) ? prev.filter((m) => m !== key) : [...prev, key],
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    if (methods.length === 0) {
      toast.error("Enable at least one payment method.");
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase
        .from("commission_settings")
        .update({
          default_currency: currency,
          global_commission_type: commType,
          global_commission_value: Number(commValue),
          min_withdrawal_amount: Number(minWithdrawal),
          available_payment_methods: methods,
          withdrawal_processing_rules: rules.trim(),
          require_admin_commission_approval: requireApproval,
          updated_at: new Date().toISOString(),
        })
        .eq("id", settings.id);
      if (error) throw error;
      await queryClient.invalidateQueries({ queryKey: ["commission-settings"] });
      toast.success("Commission & withdrawal settings saved!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardShell
      mode="admin"
      title="Commission & Withdrawal Settings"
      subtitle="Configure global default commission rates, currency, payout thresholds, and payment methods."
    >
      {isLoading ? (
        <div className="h-64 animate-pulse rounded-3xl bg-card" />
      ) : (
        <form
          onSubmit={handleSave}
          className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                Default Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className={fieldClass}
              >
                <option value="GBP">GBP (£)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="PKR">PKR (₨)</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                Global Commission Type
              </label>
              <select
                value={commType}
                onChange={(e) => setCommType(e.target.value as CommissionType)}
                className={fieldClass}
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                Global Default Rate
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                required
                value={commValue}
                onChange={(e) => setCommValue(e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
              Minimum Withdrawal Amount ({currency})
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={minWithdrawal}
              onChange={(e) => setMinWithdrawal(e.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-muted-foreground">
              Available Payment Methods
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              {Object.entries(PAYMENT_METHOD_LABELS).map(([k, label]) => (
                <label
                  key={k}
                  className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-surface p-3 text-xs font-semibold"
                >
                  <input
                    type="checkbox"
                    checked={methods.includes(k)}
                    onChange={() => toggleMethod(k)}
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
              Withdrawal Processing Rules
            </label>
            <textarea
              rows={3}
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              className={fieldClass}
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm font-semibold">
            <input
              type="checkbox"
              checked={requireApproval}
              onChange={(e) => setRequireApproval(e.target.checked)}
            />
            Require explicit Admin approval before commissions become withdrawable
          </label>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow"
            >
              {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
              Save Settings
            </button>
          </div>
        </form>
      )}
    </DashboardShell>
  );
}
