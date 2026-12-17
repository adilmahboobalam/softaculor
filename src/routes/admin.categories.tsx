import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { type CommissionType, type ServiceCategory } from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";

export const Route = createFileRoute("/admin/categories")({
  head: () => ({
    meta: [{ title: "Service Categories — Softaculor Admin" }],
  }),
  component: AdminCategoriesPage,
});

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2 text-sm text-foreground outline-none focus:border-primary";

function AdminCategoriesPage() {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [commType, setCommType] = useState<CommissionType>("percentage");
  const [commValue, setCommValue] = useState("10");
  const [creating, setCreating] = useState(false);

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("service_categories")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as ServiceCategory[];
    },
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalSlug =
      slug.trim() ||
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");
    setCreating(true);
    try {
      const { error } = await supabase.from("service_categories").insert({
        name: name.trim(),
        slug: finalSlug,
        description: description.trim() || null,
        default_commission_type: commType,
        default_commission_value: commValue.trim() ? Number(commValue) : null,
        is_active: true,
        sort_order: categories.length + 1,
      });
      if (error) throw error;
      setName("");
      setSlug("");
      setDescription("");
      await queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
      toast.success("Service category added!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to add category.");
    } finally {
      setCreating(false);
    }
  };

  const toggleActive = async (cat: ServiceCategory) => {
    const { error } = await supabase
      .from("service_categories")
      .update({ is_active: !cat.is_active })
      .eq("id", cat.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    await queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
    toast.success(`${cat.name} ${cat.is_active ? "disabled" : "enabled"}.`);
  };

  const deleteCat = async (cat: ServiceCategory) => {
    const { error } = await supabase
      .from("service_categories")
      .delete()
      .eq("id", cat.id);
    if (error) {
      toast.error("Cannot delete category in use by existing projects. Disable it instead.");
      return;
    }
    await queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
    toast.success("Category deleted.");
  };

  return (
    <DashboardShell
      mode="admin"
      title="Service Categories"
      subtitle="Manage project service categories and service-specific commission rates."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAdd}
          className="space-y-4 rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-4"
        >
          <h2 className="text-base font-extrabold text-foreground">Add New Category</h2>
          <div>
            <label className="mb-1 block text-xs font-bold text-muted-foreground">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mobile App Development"
              className={fieldClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-muted-foreground">
              Slug (Optional)
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="mobile-app-development"
              className={fieldClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-muted-foreground">
              Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={fieldClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-muted-foreground">
                Comm. Type
              </label>
              <select
                value={commType}
                onChange={(e) => setCommType(e.target.value as CommissionType)}
                className={fieldClass}
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-muted-foreground">
                Default Rate
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={commValue}
                onChange={(e) => setCommValue(e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={creating}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-glow"
          >
            {creating ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
            Add Category
          </button>
        </form>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-card lg:col-span-8">
          <h2 className="mb-4 text-base font-extrabold text-foreground">
            Existing Categories
          </h2>
          {isLoading ? (
            <div className="h-40 animate-pulse rounded-xl bg-surface" />
          ) : (
            <div className="space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-foreground">{cat.name}</span>
                      <span className="rounded-full border border-border px-2 py-0.5 text-[11px] font-semibold">
                        {cat.default_commission_value !== null
                          ? cat.default_commission_type === "fixed"
                            ? `£${cat.default_commission_value}`
                            : `${cat.default_commission_value}%`
                          : "Global"}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          cat.is_active
                            ? "bg-emerald-500/15 text-emerald-700"
                            : "bg-slate-500/15 text-slate-600"
                        }`}
                      >
                        {cat.is_active ? "Active" : "Disabled"}
                      </span>
                    </div>
                    {cat.description && (
                      <p className="mt-1 text-xs text-muted-foreground">{cat.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleActive(cat)}
                      className="rounded-lg border border-border px-3 py-1.5 text-xs font-bold hover:border-primary"
                    >
                      {cat.is_active ? "Disable" : "Enable"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCat(cat)}
                      className="rounded-lg border border-border p-1.5 text-rose-600 hover:bg-rose-500/10"
                      aria-label="Delete category"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
