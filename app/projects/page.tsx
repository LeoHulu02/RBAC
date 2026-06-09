import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProjectTable } from "@/components/projects/ProjectTable";

export default function ProjectsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Projects</h2>
          <p className="mt-1 text-sm text-slate-500">
            Admins can manage projects, while employees receive read-only access.
          </p>
        </div>
        <ProjectTable />
      </div>
    </DashboardLayout>
  );
}
