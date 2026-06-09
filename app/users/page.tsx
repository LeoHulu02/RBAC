import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { UserTable } from "@/components/users/UserTable";

export default function UsersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">User Management</h2>
          <p className="mt-1 text-sm text-slate-500">
            Administrator-only area for managing accounts and role assignments.
          </p>
        </div>
        <UserTable />
      </div>
    </DashboardLayout>
  );
}
