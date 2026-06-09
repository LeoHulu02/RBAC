import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { TaskTable } from "@/components/tasks/TaskTable";

export default function TasksPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">My Tasks</h2>
          <p className="mt-1 text-sm text-slate-500">
            Employee task information scoped by the active session user.
          </p>
        </div>
        <TaskTable />
      </div>
    </DashboardLayout>
  );
}
