import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

export default function AuditPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Audit Log</h2>
          <p className="mt-1 text-sm text-slate-500">
            Administrator-only view of system activity and access-control events.
          </p>
        </div>
        <ActivityFeed />
      </div>
    </DashboardLayout>
  );
}
