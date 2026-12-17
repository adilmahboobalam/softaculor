import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Camera, Loader2, Save, Shield } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import { formatDateTime, PAYMENT_METHOD_LABELS } from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { AccountStatusBadge } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/partner/profile")({
  head: () => ({
    meta: [{ title: "Profile & Settings — Softaculor Partner Portal" }],
  }),
  component: PartnerProfilePage,
});

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/30";

function PartnerProfilePage() {
  const { user, profile, refreshAccount } = useAuth();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethodDefault, setPaymentMethodDefault] = useState("bank_transfer");
  const [holderName, setHolderName] = useState("");
  const [bankName, setBankName] = useState("");
  const [ibanOrAccount, setIbanOrAccount] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPass, setSavingPass] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || "");
      setPhone(profile.phone || "");
      setCountry(profile.country || "");
      setCity(profile.city || "");
      setAddress(profile.address || "");
      setPaymentMethodDefault(profile.payment_method_default || "bank_transfer");
      const pd = profile.payment_details ?? {};
      setHolderName(pd["account_holder_name"] || "");
      setBankName(pd["bank_name"] || "");
      setIbanOrAccount(pd["iban_or_account"] || "");
      setPaypalEmail(pd["paypal_email"] || "");
    }
  }, [profile]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const { error } = await supabase.rpc("update_own_partner_profile", {
        p_full_name: fullName.trim(),
        p_phone: phone.trim(),
        p_country: country.trim(),
        p_city: city.trim(),
        p_address: address.trim() || null,
        p_avatar_url: profile?.avatar_url ?? null,
        p_payment_method_default: paymentMethodDefault,
        p_payment_details: {
          account_holder_name: holderName.trim(),
          bank_name: bankName.trim(),
          iban_or_account: ibanOrAccount.trim(),
          paypal_email: paypalEmail.trim(),
        },
      });
      if (error) throw error;
      await refreshAccount();
      toast.success("Profile and payment details updated!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to save profile.");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    if (file.size > 3 * 1024 * 1024) {
      toast.error("Profile picture must be under 3MB.");
      return;
    }
    setUploadingAvatar(true);
    try {
      const ext = file.name.split(".").pop() || "png";
      const path = `${user.id}/avatar-${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("partner-avatars")
        .upload(path, file, { upsert: true });
      if (upErr) throw upErr;

      const { data: pub } = supabase.storage.from("partner-avatars").getPublicUrl(path);

      const { error: rpcErr } = await supabase.rpc("update_own_partner_profile", {
        p_full_name: fullName.trim(),
        p_phone: phone.trim(),
        p_country: country.trim(),
        p_city: city.trim(),
        p_address: address.trim() || null,
        p_avatar_url: pub.publicUrl,
        p_payment_method_default: paymentMethodDefault,
        p_payment_details: profile?.payment_details ?? {},
      });
      if (rpcErr) throw rpcErr;

      await refreshAccount();
      toast.success("Profile picture updated!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to upload avatar.");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    setSavingPass(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password updated successfully!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update password.");
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <DashboardShell
      mode="partner"
      title="Profile & Settings"
      subtitle="Manage your personal information, saved payout details, and account security."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-card">
            <div className="relative mx-auto size-24">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  className="size-24 rounded-full border-2 border-primary/40 object-cover"
                />
              ) : (
                <div className="flex size-24 items-center justify-center rounded-full bg-navy-gradient text-2xl font-extrabold text-white">
                  {(profile?.full_name?.[0] ?? "P").toUpperCase()}
                </div>
              )}
              <label className="absolute right-0 bottom-0 flex size-8 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-md hover:bg-primary/90">
                {uploadingAvatar ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Camera className="size-4" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-foreground">
              {profile?.full_name}
            </h2>
            <p className="text-xs text-muted-foreground">{profile?.email}</p>
            <div className="mt-3 flex items-center justify-center gap-2">
              <span className="rounded-full border border-border bg-surface px-3 py-0.5 font-mono text-xs font-bold">
                {profile?.partner_code}
              </span>
              {profile && <AccountStatusBadge status={profile.account_status} />}
            </div>
            <div className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
              Registered: {formatDateTime(profile?.created_at)}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <h3 className="flex items-center gap-2 text-base font-extrabold text-foreground">
              <Shield className="size-4 text-primary" /> Change Password
            </h3>
            <form onSubmit={handlePasswordChange} className="mt-4 space-y-3">
              <input
                type="password"
                required
                minLength={8}
                placeholder="New password (min 8 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className={fieldClass}
              />
              <input
                type="password"
                required
                minLength={8}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={fieldClass}
              />
              <button
                type="submit"
                disabled={savingPass}
                className="w-full rounded-full border border-border bg-surface px-4 py-2.5 text-xs font-bold text-foreground hover:border-primary hover:text-primary disabled:opacity-50"
              >
                {savingPass ? "Updating..." : "Update Password"}
              </button>
            </form>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-8">
          <form onSubmit={handleSaveProfile} className="space-y-6">
            <div>
              <h3 className="text-base font-extrabold text-foreground">
                Personal &amp; Contact Information
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                  Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="text-base font-extrabold text-foreground">
                Default Payout Details
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    Preferred Method
                  </label>
                  <select
                    value={paymentMethodDefault}
                    onChange={(e) => setPaymentMethodDefault(e.target.value)}
                    className={fieldClass}
                  >
                    {Object.entries(PAYMENT_METHOD_LABELS).map(([k, label]) => (
                      <option key={k} value={k}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    Account Holder Name
                  </label>
                  <input
                    type="text"
                    value={holderName}
                    onChange={(e) => setHolderName(e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    IBAN / Account Number
                  </label>
                  <input
                    type="text"
                    value={ibanOrAccount}
                    onChange={(e) => setIbanOrAccount(e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-bold uppercase text-muted-foreground">
                    PayPal / Wise Email
                  </label>
                  <input
                    type="email"
                    value={paypalEmail}
                    onChange={(e) => setPaypalEmail(e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow disabled:opacity-60"
              >
                {savingProfile ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Save className="size-4" />
                )}
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardShell>
  );
}
