import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowRight, FileUp, Loader2, ShieldCheck, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import { type ServiceCategory } from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";

export const Route = createFileRoute("/partner/submit-project")({
  head: () => ({
    meta: [{ title: "Submit New Project — Softaculor Partner Portal" }],
  }),
  component: SubmitProjectPage,
});

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-ring/30";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/zip",
];

function SubmitProjectPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, profile, refreshAccount } = useAuth();

  const { data: categories = [] } = useQuery({
    queryKey: ["service-categories-active"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("service_categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as ServiceCategory[];
    },
  });

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientCountry, setClientCountry] = useState("");
  const [serviceCategoryId, setServiceCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [estimatedValue, setEstimatedValue] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const isBlocked =
    profile?.account_status === "suspended" ||
    (profile?.account_status === "restricted" && !profile.can_submit_projects);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    const valid: File[] = [];
    for (const file of selected) {
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name} exceeds 10MB limit.`);
        continue;
      }
      if (ALLOWED_TYPES.length > 0 && !ALLOWED_TYPES.includes(file.type)) {
        toast.error(`${file.name}: unsupported file type.`);
        continue;
      }
      valid.push(file);
    }
    setFiles((prev) => [...prev, ...valid]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (isBlocked) {
      toast.error("Your account is currently restricted from submitting projects.");
      return;
    }
    if (!serviceCategoryId) {
      toast.error("Please select a service category.");
      return;
    }
    if (!consentConfirmed) {
      toast.error("Please confirm client consent before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const parsedValue = estimatedValue.trim() ? Number(estimatedValue) : null;
      if (parsedValue !== null && (Number.isNaN(parsedValue) || parsedValue < 0)) {
        throw new Error("Estimated project value must be a valid non-negative number.");
      }

      const { data: project, error } = await supabase.rpc("submit_partner_project", {
        p_client_name: clientName.trim(),
        p_client_email: clientEmail.trim(),
        p_client_phone: clientPhone.trim(),
        p_client_country: clientCountry.trim(),
        p_service_category_id: serviceCategoryId,
        p_title: title.trim(),
        p_description: description.trim(),
        p_estimated_value: parsedValue,
        p_additional_requirements: additionalRequirements.trim() || null,
        p_client_consent_confirmed: consentConfirmed,
      });

      if (error) throw error;

      // Upload attachments if any
      for (const file of files) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const path = `${user.id}/${project.id}/${Date.now()}-${safeName}`;
        const { error: uploadErr } = await supabase.storage
          .from("project-attachments")
          .upload(path, file);

        if (uploadErr) {
          toast.error(`Attachment ${file.name} failed: ${uploadErr.message}`);
          continue;
        }

        await supabase.from("project_attachments").insert({
          project_id: project.id,
          uploaded_by: user.id,
          file_name: file.name,
          file_path: path,
          file_size: file.size,
          mime_type: file.type || "application/octet-stream",
        });
      }

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["partner-projects"] }),
        refreshAccount(),
      ]);

      toast.success(`Project ${project.project_code} submitted for review!`);
      navigate({ to: "/partner/projects/$id", params: { id: project.id } });
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to submit project.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardShell
      mode="partner"
      title="Submit New Project"
      subtitle="Refer a client project to Softaculor. Our team will review it and confirm scope & commission."
    >
      <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <h2 className="text-base font-extrabold text-foreground">
              1. Client Contact Details
            </h2>
            <p className="text-xs text-muted-foreground">
              Provide accurate contact information for the referred client.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Client Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="John Smith"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Client Email *
                </label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="client@business.co.uk"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Client Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+44 7700 900123"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Client Country *
                </label>
                <input
                  type="text"
                  required
                  value={clientCountry}
                  onChange={(e) => setClientCountry(e.target.value)}
                  placeholder="United Kingdom"
                  className={fieldClass}
                />
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h2 className="text-base font-extrabold text-foreground">
              2. Project Scope &amp; Category
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Service Category *
                </label>
                <select
                  required
                  value={serviceCategoryId}
                  onChange={(e) => setServiceCategoryId(e.target.value)}
                  className={fieldClass}
                >
                  <option value="">Select a service category...</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Estimated Project Value (GBP, Optional)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={estimatedValue}
                  onChange={(e) => setEstimatedValue(e.target.value)}
                  placeholder="e.g. 1500"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Custom E-Commerce Store & Technical SEO"
                className={fieldClass}
              />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Project Description *
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the client's goals, deliverables, timeline, and key features..."
                className={fieldClass}
              />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Additional Requirements (Optional)
              </label>
              <textarea
                rows={2}
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                placeholder="Reference links, preferred tech stack, or special notes..."
                className={fieldClass}
              />
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h2 className="text-base font-extrabold text-foreground">
              3. Project Documents / Attachments
            </h2>
            <p className="text-xs text-muted-foreground">
              Upload briefs, wireframes, or specs (PDF, PNG, JPG, DOCX, ZIP — max 10MB each).
            </p>
            <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border bg-surface/60 p-6 text-center transition-colors hover:border-primary">
              <FileUp className="size-7 text-primary" />
              <span className="mt-2 text-sm font-bold text-foreground">
                Click to select files
              </span>
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {files.length > 0 && (
              <ul className="mt-3 space-y-2">
                {files.map((f, idx) => (
                  <li
                    key={`${f.name}-${idx}`}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-2 text-xs"
                  >
                    <span className="truncate font-medium text-foreground">
                      {f.name} ({(f.size / 1024).toFixed(1)} KB)
                    </span>
                    <button
                      type="button"
                      onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <label className="flex cursor-pointer items-start gap-3 text-xs">
              <input
                type="checkbox"
                checked={consentConfirmed}
                onChange={(e) => setConsentConfirmed(e.target.checked)}
                className="mt-0.5 size-4 rounded border-border text-primary"
              />
              <span className="text-foreground">
                <strong className="inline-flex items-center gap-1 font-bold text-primary">
                  <ShieldCheck className="size-3.5" /> Client Consent Confirmation:
                </strong>{" "}
                I confirm that the client has consented to sharing their contact details and
                project brief with Softaculor for evaluation and service delivery.
              </span>
            </label>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting || isBlocked}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Submitting Project...
                </>
              ) : (
                <>
                  Submit Project for Review <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}
