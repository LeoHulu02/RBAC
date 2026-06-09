"use client";

import {
  DollarSign,
  FolderKanban,
  ListChecks,
  ShieldCheck,
  Users,
} from "lucide-react";

import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProjectTable } from "@/components/projects/ProjectTable";
import { TaskTable } from "@/components/tasks/TaskTable";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import finance from "@/data/finance.json";
import projects from "@/data/projects.json";
import tasks from "@/data/tasks.json";
import users from "@/data/users.json";
import { useAuth } from "@/lib/hooks/useAuth";
import { formatCurrency } from "@/lib/utils";
import type { FinanceSummary } from "@/types/finance";
import type { Project, Task } from "@/types/project";

const typedFinance = finance as FinanceSummary[];
const typedProjects = projects as Project[];
const typedTasks = tasks as Task[];
const latestFinance = typedFinance.at(-1) ?? typedFinance[0];

export default function DashboardPage() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const myProjects = typedProjects.filter((project) =>
    project.assignedTo.includes(user?.id ?? ""),
  );
  const myTasks = typedTasks.filter((task) => task.assigneeId === user?.id);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">
            {isAdmin ? "Administrator Dashboard" : "Employee Dashboard"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {isAdmin
              ? "Full operational visibility with access to management and finance modules."
              : "Focused workspace for assigned projects and personal tasks."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {isAdmin ? (
            <>
              <StatsCard title="Total Users" value={String(users.length)} helper="Active accounts" icon={Users} />
              <StatsCard title="Active Projects" value={String(typedProjects.length)} helper="Company-wide" icon={FolderKanban} />
              <StatsCard title="Revenue" value={formatCurrency(latestFinance.revenue)} helper={latestFinance.period} icon={DollarSign} />
              <StatsCard title="RBAC Policies" value="8" helper="Registered permissions" icon={ShieldCheck} />
            </>
          ) : (
            <>
              <StatsCard title="My Projects" value={String(myProjects.length)} helper="Assigned projects" icon={FolderKanban} />
              <StatsCard title="Pending Tasks" value={String(myTasks.filter((task) => task.status !== "done").length)} helper="Need action" icon={ListChecks} />
              <StatsCard title="Completed" value={String(myTasks.filter((task) => task.status === "done").length)} helper="This month" icon={ShieldCheck} />
              <StatsCard title="Access Level" value="Limited" helper="Employee role" icon={Users} />
            </>
          )}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <ProjectTable />
            {!isAdmin ? <TaskTable /> : null}
          </div>
          <div className="space-y-6">
            <ActivityFeed />
            <Card>
              <CardHeader>
                <CardTitle>Current Role</CardTitle>
                <CardDescription>Access is derived from role permissions.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">
                  Logged in as <strong>{user?.roleLabel}</strong>. Menus, pages, and actions are filtered using the active permission list.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
