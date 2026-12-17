import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  Briefcase,
  DollarSign,
  FolderPlus,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Shield,
  Sliders,
  User,
  Users,
  Wallet,
  X,
  FileText,
  Layers,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Logo } from "@/components/site/Layout";
import { cn } from "@/lib/utils";
import { AccountStatusBadge } from "./PortalBadges";

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
}

const partnerNav: NavItem[] = [
  { to: "/partner", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/partner/submit-project", label: "Submit Project", icon: FolderPlus },
  { to: "/partner/projects", label: "My Projects", icon: Briefcase },
  { to: "/partner/earnings", label: "Earnings", icon: DollarSign },
  { to: "/partner/withdrawals", label: "Withdrawals", icon: Wallet },
  { to: "/partner/notifications", label: "Notifications", icon: Bell },
  { to: "/partner/profile", label: "Profile & Settings", icon: User },
];

const adminNav: NavItem[] = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/admin/partners", label: "Partners", icon: Users },
  { to: "/admin/projects", label: "Projects", icon: Briefcase },
  { to: "/admin/withdrawals", label: "Withdrawals", icon: Wallet },
  { to: "/admin/settings", label: "Commission Settings", icon: Sliders },
  { to: "/admin/categories", label: "Service Categories", icon: Layers },
  { to: "/admin/roles", label: "Admin Roles", icon: Shield },
  { to: "/admin/audit-logs", label: "Audit Logs", icon: FileText },
];

export function DashboardShell({
  mode,
  title,
  subtitle,
  actions,
  children,
}: {
  mode: "partner" | "admin";
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, profile, role, isAdmin, unreadNotifications, loading, signOut } =
    useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate({ to: "/login", replace: true });
      return;
    }
    if (mode === "admin" && !isAdmin) {
      navigate({ to: "/partner", replace: true });
    }
  }, [loading, user, isAdmin, mode, navigate]);

  if (loading || !user || (mode === "admin" && !isAdmin)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface">
        <div className="space-y-3 text-center">
          <div className="mx-auto size-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm font-medium text-muted-foreground">
            Loading {mode === "admin" ? "Admin" : "Partner"} Portal...
          </p>
        </div>
      </div>
    );
  }

  const navItems = mode === "admin" ? adminNav : partnerNav;
  const displayName = profile?.full_name || user.email || "User";

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/login", replace: true });
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-navy-gradient text-navy-foreground">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <Logo light />
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 lg:hidden"
          aria-label="Close menu"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="border-b border-white/10 px-5 py-4">
        <div className="text-[11px] font-bold uppercase tracking-widest text-primary">
          {mode === "admin" ? "Admin Control Center" : "Partner Portal"}
        </div>
        <div className="mt-1 truncate text-sm font-bold text-white">{displayName}</div>
        <div className="mt-1 flex items-center gap-2 text-xs text-navy-muted">
          <span className="truncate">
            {mode === "admin"
              ? (role ?? "admin").replace("_", " ").toUpperCase()
              : profile?.partner_code || "Partner"}
          </span>
          {mode === "partner" && profile && (
            <AccountStatusBadge status={profile.account_status} />
          )}
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.to
            : pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all",
                isActive
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "text-white/75 hover:bg-white/10 hover:text-white",
              )}
            >
              <span className="flex items-center gap-3">
                <item.icon className="size-4 shrink-0" />
                {item.label}
              </span>
              {item.to === "/partner/notifications" && unreadNotifications > 0 && (
                <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">
                  {unreadNotifications}
                </span>
              )}
            </Link>
          );
        })}

        {isAdmin && (
          <div className="pt-4">
            <div className="px-3.5 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-white/40">
              Switch Workspace
            </div>
            <Link
              to={mode === "admin" ? "/partner" : "/admin"}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10"
            >
              <Settings className="size-4 text-primary" />
              {mode === "admin" ? "View Partner Portal" : "Open Admin Dashboard"}
            </Link>
          </div>
        )}
      </nav>

      <div className="space-y-2 border-t border-white/10 p-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-navy-muted transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="size-4" /> Back to Main Website
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/15 hover:text-rose-200"
        >
          <LogOut className="size-4" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-surface text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden w-68 shrink-0 border-r border-border lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 h-full w-72 max-w-[85vw]">{sidebarContent}</div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-background/90 px-4 py-4 backdrop-blur-md sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="rounded-xl border border-border p-2 text-foreground hover:bg-surface lg:hidden"
                aria-label="Open navigation"
              >
                <Menu className="size-5" />
              </button>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-muted-foreground sm:text-sm">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {actions}
              <Link
                to="/partner/notifications"
                className="relative flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
                aria-label="Notifications"
              >
                <Bell className="size-4" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                    {unreadNotifications > 9 ? "9+" : unreadNotifications}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </header>

        {mode === "partner" && profile && profile.account_status !== "active" && (
          <div className="mx-4 mt-4 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-700 sm:mx-8 dark:text-rose-300">
            <AlertTriangle className="mt-0.5 size-5 shrink-0" />
            <div>
              <strong className="font-bold capitalize">
                Account {profile.account_status}:
              </strong>{" "}
              {profile.account_status === "suspended"
                ? "Your partner account is currently suspended. Project submissions and withdrawals are disabled. Please contact support."
                : "Your account has administrative restrictions. Some actions (project submissions or withdrawals) may be limited."}
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
