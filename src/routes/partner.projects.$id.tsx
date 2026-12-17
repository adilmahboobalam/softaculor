import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Download, FileText, XCircle } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import {
  formatCurrency,
  formatDateTime,
  type PartnerProject,
  type ProjectAttachment,
  type ProjectStatusHistory,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { ProjectProgressTimeline } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/partner/projects/$id")({
  head: () => ({
    meta: [{ title: "Project Details — Softaculor Partner Portal" }],
  }),
  component: PartnerProjectDetailPage,
});

function PartnerProjectDetailPage() {
  const { id } = Route.useParams();
  const { user } = useAuth();

  const { data: project, isLoading } = useQuery({
    queryKey: ["partner-project", id, user?.id],
    enabled: !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*, service_categories(name, slug)")
        .eq("id", id)
        .eq("partner_id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return data as PartnerProject | null;
    },
  });

  const { data: history = [] } = useQuery({
    queryKey: ["partner-project-history", id],
    enabled: !!project?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("project_status_history")
        .select("*")
        .eq("project_id", id)
        .order("created_at", { ascending: true });
      if (error) throw error;
      return (data ?? []) as ProjectStatusHistory[];
    },
  });

  const { data: attachments = [] } = useQuery({
    queryKey: ["partner-project-attachments", id],
    enabled: !!project?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("project_attachments")
        .select("*")
        .eq("project_id", id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as ProjectAttachment[];
    },
  });

  const handleDownload = async (att: ProjectAttachment) => {
    const { data, error } = await supabase.storage
      .from("project-attachments")
      .createSignedUrl(att.file_path, 60);
    if (error || !data?.signedUrl) {
      toast.error("Could not generate download link.");
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <DashboardShell
      mode="partner"
      title={project ? `${project.project_code} — ${project.title}` : "Project Details"}
      subtitle="Visual progress timeline, commission breakdown, and admin updates."
      actions={
        <Link
          to="/partner/projects"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground hover:border-primary"
        >
          <ArrowLeft className="size-3.5" /> Back to My Projects
        </Link>
      }
    >
      {isLoading ? (
        <div className="h-64 animate-pulse rounded-3xl bg-card" />
      ) : !project ? (
        <div className="rounded-3xl border border-border bg-card p-10 text-center">
          <h2 className="text-lg font-bold text-foreground">Project Not Found</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            This project does not exist or you do not have permission to view it.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <ProjectProgressTimeline status={project.status} />

          {project.status === "declined" && project.rejection_reason && (
            <div className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 text-sm text-rose-700 dark:text-rose-300">
              <XCircle className="mt-0.5 size-5 shrink-0" />
              <div>
                <div className="font-bold">Reason for Rejection</div>
                <p className="mt-1">{project.rejection_reason}</p>
              </div>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-extrabold text-foreground">
                  Project Brief &amp; Client Information
                </h3>
                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Client Name
                    </span>
                    <div className="font-semibold text-foreground">{project.client_name}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Client Email
                    </span>
                    <div className="font-semibold text-foreground">{project.client_email}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Client Phone / WhatsApp
                    </span>
                    <div className="font-semibold text-foreground">{project.client_phone}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Country &amp; Category
                    </span>
                    <div className="font-semibold text-foreground">
                      {project.client_country} • {project.service_categories?.name}
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <span className="text-xs font-bold uppercase text-muted-foreground">
                    Description
                  </span>
                  <p className="mt-1 whitespace-pre-line text-sm text-foreground">
                    {project.description}
                  </p>
                </div>

                {project.additional_requirements && (
                  <div className="mt-4 border-t border-border pt-4">
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Additional Requirements
                    </span>
                    <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">
                      {project.additional_requirements}
                    </p>
                  </div>
                )}

                {project.admin_remarks && (
                  <div className="mt-4 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                    <span className="text-xs font-bold uppercase text-primary">
                      Admin Remarks
                    </span>
                    <p className="mt-1 text-sm text-foreground">{project.admin_remarks}</p>
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-extrabold text-foreground">
                  Status Change History
                </h3>
                <div className="mt-4 space-y-3">
                  {history.map((h) => (
                    <div
                      key={h.id}
                      className="flex items-start justify-between gap-4 rounded-xl border border-border bg-surface/60 p-3.5 text-xs"
                    >
                      <div>
                        <div className="font-bold capitalize text-foreground">
                          {h.to_status.replace("_", " ")}
                        </div>
                        {h.remarks && (
                          <div className="mt-0.5 text-muted-foreground">{h.remarks}</div>
                        )}
                      </div>
                      <span className="shrink-0 text-muted-foreground">
                        {formatDateTime(h.created_at)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-extrabold text-foreground">
                  Commission Summary
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Estimated Value</dt>
                    <dd className="font-semibold">
                      {project.estimated_value !== null
                        ? formatCurrency(project.estimated_value, project.currency)
                        : "TBD"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Approved Value</dt>
                    <dd className="font-semibold">
                      {project.approved_value !== null
                        ? formatCurrency(project.approved_value, project.currency)
                        : "Pending"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Commission Rate</dt>
                    <dd className="font-semibold">
                      {project.commission_type === "fixed"
                        ? formatCurrency(project.commission_rate, project.currency)
                        : `${project.commission_rate}%`}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3">
                    <dt className="text-muted-foreground">Expected Commission</dt>
                    <dd className="font-bold text-foreground">
                      {formatCurrency(project.expected_commission, project.currency)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Approved Commission</dt>
                    <dd className="font-extrabold text-emerald-600">
                      {project.approved_commission !== null
                        ? formatCurrency(project.approved_commission, project.currency)
                        : "Pending Approval"}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Commission Status</dt>
                    <dd className="font-bold capitalize text-primary">
                      {project.commission_status}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-extrabold text-foreground">Attachments</h3>
                {attachments.length === 0 ? (
                  <p className="mt-2 text-xs text-muted-foreground">No files attached.</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {attachments.map((att) => (
                      <li
                        key={att.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface p-3 text-xs"
                      >
                        <span className="flex items-center gap-2 truncate font-medium">
                          <FileText className="size-4 shrink-0 text-primary" />
                          <span className="truncate">{att.file_name}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDownload(att)}
                          className="inline-flex shrink-0 items-center gap-1 font-bold text-primary hover:underline"
                        >
                          <Download className="size-3.5" /> Get
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
