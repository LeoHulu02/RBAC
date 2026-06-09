import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { PermissionMatrix } from "@/components/permissions/PermissionMatrix";

export default function PermissionsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Permissions</h2>
          <p className="mt-1 text-sm text-slate-500">
            RBAC permission registry and role access comparison.
          </p>
        </div>
        <PermissionMatrix />
      </div>
    </DashboardLayout>
  );
}
