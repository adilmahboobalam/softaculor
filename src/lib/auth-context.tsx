import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import {
  type AppRole,
  type PartnerProfile,
  type PartnerWallet,
  isAdminRole,
} from "./partner-types";

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  role: AppRole | null;
  profile: PartnerProfile | null;
  wallet: PartnerWallet | null;
  unreadNotifications: number;
  loading: boolean;
  isAdmin: boolean;
  refreshAccount: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [profile, setProfile] = useState<PartnerProfile | null>(null);
  const [wallet, setWallet] = useState<PartnerWallet | null>(null);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadAccountData = useCallback(async (uid: string) => {
    try {
      const [roleRes, profileRes, walletRes, notifRes] = await Promise.all([
        supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", uid)
          .maybeSingle(),
        supabase
          .from("partner_profiles")
          .select("*")
          .eq("id", uid)
          .maybeSingle(),
        supabase
          .from("partner_wallets")
          .select("*")
          .eq("partner_id", uid)
          .maybeSingle(),
        supabase
          .from("partner_notifications")
          .select("id", { count: "exact", head: true })
          .eq("user_id", uid)
          .eq("is_read", false),
      ]);

      setRole((roleRes.data?.role as AppRole | undefined) ?? "partner");
      setProfile((profileRes.data as PartnerProfile | null) ?? null);
      setWallet((walletRes.data as PartnerWallet | null) ?? null);
      setUnreadNotifications(notifRes.count ?? 0);
    } catch (err) {
      console.error("Failed to load account data:", err);
    }
  }, []);

  const refreshAccount = useCallback(async () => {
    if (session?.user?.id) {
      await loadAccountData(session.user.id);
    }
  }, [session?.user?.id, loadAccountData]);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      setSession(data.session);
      if (data.session?.user?.id) {
        await loadAccountData(data.session.user.id);
      }
      if (active) setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, newSession) => {
        if (!active) return;
        setSession(newSession);
        if (newSession?.user?.id) {
          await loadAccountData(newSession.user.id);
        } else {
          setRole(null);
          setProfile(null);
          setWallet(null);
          setUnreadNotifications(0);
        }
        if (active) setLoading(false);
      },
    );

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [loadAccountData]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setSession(null);
    setRole(null);
    setProfile(null);
    setWallet(null);
    setUnreadNotifications(0);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        role,
        profile,
        wallet,
        unreadNotifications,
        loading,
        isAdmin: isAdminRole(role),
        refreshAccount,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
