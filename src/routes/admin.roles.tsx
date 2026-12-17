import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Shield } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth-context";
import { type AppRole, type PartnerProfile } from "@/lib/partner-types";
import { DashboardShell } from "@/components/portal/DashboardShell";

export const Route = createFileRoute("/admin/roles")({
  head: () => ({
    meta: [{ title: "Admin Roles & Permissions — Softaculor Admin" }],
  }),
  component: AdminRolesPage,
});

interface UserRoleRow {
  user_id: string;
  role: AppRole;
  profile?: PartnerProfile;
}

const ROLE_OPTIONS: { value: AppRole; label: string; desc: string }[] = [
  { value: "partner", label: "Partner", desc: "Standard partner account" },
  {
    value: "processing_manager",
    label: "Processing Manager",
    desc: "Manages projects & project statuses",
  },
  {
    value: "finance_manager",
    label: "Finance Manager",
    desc: "Manages commissions & withdrawals",
  },
  { value: "admin", label: "Admin", desc: "Full operational & financial management" },
  {
    value: "super_admin",
    label: "Super Admin",
    desc: "Complete control including role assignment",
  },
];

function AdminRolesPage() {
  const queryClient = useQueryClient();
  const { role: myRole } = useAuth();
  const isSuper = myRole === "super_admin";

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin-user-roles"],
    queryFn: async () => {
      const [rolesRes, profRes] = await Promise.all([
        supabase.from("user_roles").select("user_id, role"),
        supabase.from("partner_profiles").select("*"),
      ]);
      const profMap = new Map<string, PartnerProfile>();
      for (const p of (profRes.data ?? []) as PartnerProfile[]) {
        profMap.set(p.id, p);
      }
      return ((rolesRes.data ?? []) as { user_id: string; role: AppRole }[]).map((r) => ({
        ...r,
        profile: profMap.get(r.user_id),
      })) as UserRoleRow[];
    },
  });

  const handleRoleChange = async (userId: string, newRole: AppRole) => {
    try {
      const { error } = await supabase.rpc("admin_set_user_role", {
        p_target_user_id: userId,
        p_new_role: newRole,
      });
      if (error) throw error;
      await queryClient.invalidateQueries({ queryKey: ["admin-user-roles"] });
      toast.success("Role updated!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to update role.");
    }
  };

  return (
    <DashboardShell
      mode="admin"
      title="Admin Roles & Permissions"
      subtitle="Role-based access control enforced at the database layer. Only Super Admins can assign roles."
    >
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {ROLE_OPTIONS.map((r) => (
          <div key={r.value} className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-primary">
              <Shield className="size-3.5" /> {r.label}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{r.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
        {isLoading ? (
          <div className="h-40 animate-pulse rounded-xl bg-surface" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <th className="pb-3 pr-4">User</th>
                  <th className="pb-3 pr-4">Email</th>
                  <th className="pb-3 pr-4">Current Role</th>
                  <th className="pb-3">Assign Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((r) => (
                  <tr key={r.user_id}>
                    <td className="py-3.5 pr-4 font-bold">
                      {r.profile?.full_name ?? r.user_id.slice(0, 8)}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-muted-foreground">
                      {r.profile?.email ?? "—"}
                    </td>
                    <td className="py-3.5 pr-4 text-xs font-bold uppercase text-primary">
                      {r.role.replace("_", " ")}
                    </td>
                    <td className="py-3.5">
                      <select
                        disabled={!isSuper}
                        value={r.role}
                        onChange={(e) =>
                          handleRoleChange(r.user_id, e.target.value as AppRole)
                        }
                        className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                      >
                        {ROLE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
