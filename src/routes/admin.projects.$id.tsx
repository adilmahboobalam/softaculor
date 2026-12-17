import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Download, FileText, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import {
  formatCurrency,
  formatDateTime,
  PROJECT_STATUS_META,
  type CommissionType,
  type PartnerProject,
  type ProjectAttachment,
  type ProjectInternalNote,
  type ProjectStatus,
} from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";
import { ProjectProgressTimeline } from "@/components/portal/PortalBadges";

export const Route = createFileRoute("/admin/projects/$id")({
  head: () => ({
    meta: [{ title: "Manage Project — Softaculor Admin" }],
  }),
  component: AdminProjectDetailPage,
});

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary";

function AdminProjectDetailPage() {
  const { id } = Route.useParams();
  const queryClient = useQueryClient();
  const { role } = useAuth();

  const canManageProjects =
    role === "super_admin" || role === "admin" || role === "processing_manager";
  const canManageFinance =
    role === "super_admin" || role === "admin" || role === "finance_manager";

  const { data: project, isLoading } = useQuery({
    queryKey: ["admin-project", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select(
          "*, service_categories(name, slug), partner_profiles(full_name, email, partner_code, phone)",
        )
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data as PartnerProject | null;
    },
  });

  const { data: attachments = [] } = useQuery({
    queryKey: ["admin-project-attachments", id],
    enabled: !!project?.id,
    queryFn: async () => {
      const { data } = await supabase
        .from("project_attachments")
        .select("*")
        .eq("project_id", id);
      return (data ?? []) as ProjectAttachment[];
    },
  });

  const { data: internalNotes = [] } = useQuery({
    queryKey: ["admin-project-notes", id],
    enabled: !!project?.id,
    queryFn: async () => {
      const { data } = await supabase
        .from("project_internal_notes")
        .select("*")
        .eq("project_id", id)
        .order("created_at", { ascending: false });
      return (data ?? []) as ProjectInternalNote[];
    },
  });

  const [status, setStatus] = useState<ProjectStatus>("pending_review");
  const [approvedValue, setApprovedValue] = useState("");
  const [commissionType, setCommissionType] = useState<CommissionType>("percentage");
  const [commissionRate, setCommissionRate] = useState("10");
  const [overrideComm, setOverrideComm] = useState("");
  const [adminRemarks, setAdminRemarks] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const [saving, setSaving] = useState(false);

  const [approveAmount, setApproveAmount] = useState("");
  const [approveReason, setApproveReason] = useState("");
  const [approvingComm, setApprovingComm] = useState(false);

  useEffect(() => {
    if (project) {
      setStatus(project.status);
      setApprovedValue(
        project.approved_value !== null
          ? String(project.approved_value)
          : project.estimated_value !== null
            ? String(project.estimated_value)
            : "",
      );
      setCommissionType(project.commission_type);
      setCommissionRate(String(project.commission_rate));
      setAdminRemarks(project.admin_remarks ?? "");
      setRejectionReason(project.rejection_reason ?? "");
      setApproveAmount(String(project.approved_commission ?? project.expected_commission));
    }
  }, [project]);

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    if (status === "declined" && !rejectionReason.trim()) {
      toast.error("Rejection reason is required when declining a project.");
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase.rpc("admin_update_project", {
        p_project_id: project.id,
        p_status: status,
        p_approved_value: approvedValue.trim() ? Number(approvedValue) : null,
        p_commission_type: commissionType,
        p_commission_rate: commissionRate.trim() ? Number(commissionRate) : null,
        p_override_expected_commission: overrideComm.trim()
          ? Number(overrideComm)
          : null,
        p_admin_remarks: adminRemarks.trim() || null,
        p_rejection_reason: rejectionReason.trim() || null,
        p_internal_note: internalNote.trim() || null,
      });
      if (error) throw error;
      setInternalNote("");
      setOverrideComm("");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-project", id] }),
        queryClient.invalidateQueries({ queryKey: ["admin-project-notes", id] }),
        queryClient.invalidateQueries({ queryKey: ["admin-projects"] }),
      ]);
      toast.success("Project updated successfully!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update project.");
    } finally {
      setSaving(false);
    }
  };

  const handleApproveCommission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    const amt = approveAmount.trim() ? Number(approveAmount) : null;
    setApprovingComm(true);
    try {
      const { error } = await supabase.rpc("admin_approve_commission", {
        p_project_id: project.id,
        p_approved_amount: amt,
        p_reason: approveReason.trim() || null,
      });
      if (error) throw error;
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-project", id] }),
        queryClient.invalidateQueries({ queryKey: ["admin-projects"] }),
      ]);
      toast.success("Commission approved & credited to partner's available balance!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to approve commission.");
    } finally {
      setApprovingComm(false);
    }
  };

  const handleDownload = async (att: ProjectAttachment) => {
    const { data, error } = await supabase.storage
      .from("project-attachments")
      .createSignedUrl(att.file_path, 60);
    if (error || !data?.signedUrl) {
      toast.error("Failed to generate signed URL.");
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <DashboardShell
      mode="admin"
      title={project ? `${project.project_code} — ${project.title}` : "Manage Project"}
      subtitle="Review client details, update status, set commission, and approve payout."
      actions={
        <Link
          to="/admin/projects"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold hover:border-primary"
        >
          <ArrowLeft className="size-3.5" /> Back to Projects
        </Link>
      }
    >
      {isLoading ? (
        <div className="h-64 animate-pulse rounded-3xl bg-card" />
      ) : !project ? (
        <div className="rounded-3xl border border-border bg-card p-10 text-center">
          Project not found.
        </div>
      ) : (
        <div className="space-y-6">
          <ProjectProgressTimeline status={project.status} />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-extrabold text-foreground">
                  Partner &amp; Client Information
                </h3>
                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Referred By Partner
                    </span>
                    <div className="font-bold text-foreground">
                      {project.partner_profiles?.full_name} (
                      {project.partner_profiles?.partner_code})
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Service Category
                    </span>
                    <div className="font-semibold">{project.service_categories?.name}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Client Name
                    </span>
                    <div className="font-semibold">{project.client_name}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Client Email
                    </span>
                    <div className="font-semibold">{project.client_email}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Client Phone
                    </span>
                    <div className="font-semibold">{project.client_phone}</div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-muted-foreground">
                      Client Country
                    </span>
                    <div className="font-semibold">{project.client_country}</div>
                  </div>
                </div>
                <div className="mt-4 border-t border-border pt-4 text-sm">
                  <span className="text-xs font-bold uppercase text-muted-foreground">
                    Description
                  </span>
                  <p className="mt-1 whitespace-pre-line">{project.description}</p>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-extrabold text-foreground">Attachments</h3>
                {attachments.length === 0 ? (
                  <p className="mt-2 text-xs text-muted-foreground">No files uploaded.</p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {attachments.map((att) => (
                      <li
                        key={att.id}
                        className="flex items-center justify-between rounded-xl border border-border bg-surface p-3 text-xs"
                      >
                        <span className="flex items-center gap-2 truncate font-medium">
                          <FileText className="size-4 text-primary" /> {att.file_name}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDownload(att)}
                          className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                        >
                          <Download className="size-3.5" /> Download
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-base font-extrabold text-foreground">
                  Admin-Only Internal Notes
                </h3>
                <p className="text-xs text-muted-foreground">
                  Never visible to partners.
                </p>
                <div className="mt-3 space-y-2">
                  {internalNotes.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-xl border border-border bg-surface p-3 text-xs"
                    >
                      <p className="text-foreground">{n.note}</p>
                      <span className="mt-1 block text-[11px] text-muted-foreground">
                        {formatDateTime(n.created_at)}
                      </span>
                    </div>
                  ))}
                  {internalNotes.length === 0 && (
                    <p className="text-xs text-muted-foreground">No internal notes yet.</p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              {canManageProjects && (
                <form
                  onSubmit={handleSaveProject}
                  className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-card"
                >
                  <h3 className="text-base font-extrabold text-foreground">
                    Update Project &amp; Commission
                  </h3>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-muted-foreground">
                      Status
                    </label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                      className={fieldClass}
                    >
                      {(Object.keys(PROJECT_STATUS_META) as ProjectStatus[]).map((st) => (
                        <option key={st} value={st}>
                          {PROJECT_STATUS_META[st].label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {status === "declined" && (
                    <div>
                      <label className="mb-1 block text-xs font-bold text-rose-600">
                        Rejection Reason (Visible to Partner) *
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                        className={fieldClass}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-muted-foreground">
                        Project Value ({project.currency})
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={approvedValue}
                        onChange={(e) => setApprovedValue(e.target.value)}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-muted-foreground">
                        Commission Type
                      </label>
                      <select
                        value={commissionType}
                        onChange={(e) =>
                          setCommissionType(e.target.value as CommissionType)
                        }
                        className={fieldClass}
                      >
                        <option value="percentage">Percentage (%)</option>
                        <option value="fixed">Fixed ({project.currency})</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-muted-foreground">
                        Rate / Fixed Amount
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={commissionRate}
                        onChange={(e) => setCommissionRate(e.target.value)}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-muted-foreground">
                        Override Expected Comm.
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={overrideComm}
                        onChange={(e) => setOverrideComm(e.target.value)}
                        placeholder="Optional override"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-muted-foreground">
                      Partner-Visible Remarks
                    </label>
                    <textarea
                      rows={2}
                      value={adminRemarks}
                      onChange={(e) => setAdminRemarks(e.target.value)}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-muted-foreground">
                      Add Internal Note (Admin Only)
                    </label>
                    <textarea
                      rows={2}
                      value={internalNote}
                      onChange={(e) => setInternalNote(e.target.value)}
                      placeholder="Optional internal note..."
                      className={fieldClass}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-glow"
                  >
                    {saving && <Loader2 className="size-4 animate-spin" />}
                    Save Project Changes
                  </button>
                </form>
              )}

              {canManageFinance && (
                <form
                  onSubmit={handleApproveCommission}
                  className="space-y-4 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-base font-extrabold text-foreground">
                      <CheckCircle2 className="size-5 text-emerald-600" /> Approve Commission
                    </h3>
                    <span className="text-xs font-bold uppercase text-emerald-700">
                      {project.commission_status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Expected:{" "}
                    <strong>
                      {formatCurrency(project.expected_commission, project.currency)}
                    </strong>
                    . Approving credits the partner&apos;s Available Balance (requires project
                    status = Completed).
                  </p>
                  {project.commission_status === "available" ||
                  project.commission_status === "paid" ? (
                    <div className="rounded-xl bg-emerald-500/15 p-3 text-xs font-bold text-emerald-700">
                      Commission already approved (
                      {formatCurrency(project.approved_commission, project.currency)}).
                    </div>
                  ) : (
                    <>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-muted-foreground">
                          Final Commission Amount ({project.currency})
                        </label>
                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          required
                          value={approveAmount}
                          onChange={(e) => setApproveAmount(e.target.value)}
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-muted-foreground">
                          Approval Note (Optional)
                        </label>
                        <input
                          type="text"
                          value={approveReason}
                          onChange={(e) => setApproveReason(e.target.value)}
                          className={fieldClass}
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={approvingComm || project.status !== "completed"}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white disabled:opacity-50"
                      >
                        {approvingComm && <Loader2 className="size-4 animate-spin" />}
                        Approve Commission for Withdrawal
                      </button>
                    </>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
