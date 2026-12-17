import type { ReactNode } from "react";
import { ShieldCheck, Sparkles, TrendingUp, Wallet } from "lucide-react";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-navy-gradient pt-28 pb-20 text-navy-foreground md:pt-36">
      <div className="grid-lines absolute inset-0" />
      <div className="container-x relative">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pt-6">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-navy-muted">
              {subtitle}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
                  <TrendingUp className="size-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Real-Time Project Tracking</div>
                  <p className="mt-0.5 text-xs text-navy-muted">
                    Follow every referred client project from review through completion with full status history.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
                  <Wallet className="size-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Transparent Commission Ledger</div>
                  <p className="mt-0.5 text-xs text-navy-muted">
                    Track pending, approved, and available balances with verified payout references.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Isolated &amp; Encrypted Accounts</div>
                  <p className="mt-0.5 text-xs text-navy-muted">
                    Row-level database isolation ensures your clients, earnings, and payout details stay private.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-navy-muted">
              <Sparkles className="size-3.5 text-primary" />
              Softaculor Partner Earning &amp; Commission Portal
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-card p-6 text-card-foreground shadow-card md:p-8">
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
