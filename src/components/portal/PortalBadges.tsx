import { CheckCircle2, Circle, XCircle } from "lucide-react";
import {
  ACCOUNT_STATUS_META,
  PROJECT_STATUS_META,
  WITHDRAWAL_STATUS_META,
  type AccountStatus,
  type ProjectStatus,
  type WithdrawalStatus,
} from "@/lib/partner-types";
import { cn } from "@/lib/utils";

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const meta = PROJECT_STATUS_META[status] ?? {
    label: status,
    colorClass: "bg-slate-500/15 text-slate-600 border-slate-500/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold whitespace-nowrap",
        meta.colorClass,
      )}
    >
      {meta.label}
    </span>
  );
}

export function WithdrawalStatusBadge({ status }: { status: WithdrawalStatus }) {
  const meta = WITHDRAWAL_STATUS_META[status] ?? {
    label: status,
    colorClass: "bg-slate-500/15 text-slate-600 border-slate-500/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold whitespace-nowrap",
        meta.colorClass,
      )}
    >
      {meta.label}
    </span>
  );
}

export function AccountStatusBadge({ status }: { status: AccountStatus }) {
  const meta = ACCOUNT_STATUS_META[status] ?? {
    label: status,
    colorClass: "bg-slate-500/15 text-slate-600 border-slate-500/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold whitespace-nowrap",
        meta.colorClass,
      )}
    >
      {meta.label}
    </span>
  );
}

const TIMELINE_STEPS: { key: ProjectStatus; label: string }[] = [
  { key: "pending_review", label: "Submitted" },
  { key: "under_review", label: "Under Review" },
  { key: "approved", label: "Approved" },
  { key: "in_progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
];

export function ProjectProgressTimeline({ status }: { status: ProjectStatus }) {
  const isTerminated = status === "declined" || status === "cancelled";
  const currentIdx = TIMELINE_STEPS.findIndex((s) => s.key === status);

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">Project Progress Timeline</h3>
        <ProjectStatusBadge status={status} />
      </div>

      {isTerminated ? (
        <div className="flex items-center gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300">
          <XCircle className="size-5 shrink-0" />
          <span>
            This project was marked as{" "}
            <strong className="capitalize">{status.replace("_", " ")}</strong>.
          </span>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-5">
          {TIMELINE_STEPS.map((step, idx) => {
            const completed = currentIdx >= idx;
            const current = currentIdx === idx;
            return (
              <div
                key={step.key}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border p-3 transition-all",
                  completed
                    ? "border-primary/40 bg-primary/5 text-foreground"
                    : "border-border bg-surface/60 text-muted-foreground",
                )}
              >
                {completed ? (
                  <CheckCircle2
                    className={cn(
                      "size-4 shrink-0 text-primary",
                      current && "animate-pulse",
                    )}
                  />
                ) : (
                  <Circle className="size-4 shrink-0 text-muted-foreground/50" />
                )}
                <span className="text-xs font-bold">{step.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
