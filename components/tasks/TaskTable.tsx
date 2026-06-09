"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import projects from "@/data/projects.json";
import tasks from "@/data/tasks.json";
import { useAuth } from "@/lib/hooks/useAuth";
import { formatDate } from "@/lib/utils";
import type { Project, Task } from "@/types/project";

const typedTasks = tasks as Task[];
const typedProjects = projects as Project[];

const priorityVariant = {
  low: "secondary",
  medium: "warning",
  high: "danger",
} as const;

export function TaskTable() {
  const { user } = useAuth();
  const visibleTasks =
    user?.role === "admin"
      ? typedTasks
      : typedTasks.filter((task) => task.assigneeId === user?.id);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{user?.role === "admin" ? "Task Overview" : "My Tasks"}</CardTitle>
        <CardDescription>
          {user?.role === "admin"
            ? "All tasks across active internal projects."
            : "Personal task information for the current employee."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <THead>
            <TR>
              <TH>Task</TH>
              <TH>Project</TH>
              <TH>Priority</TH>
              <TH>Status</TH>
              <TH>Due Date</TH>
            </TR>
          </THead>
          <TBody>
            {visibleTasks.map((task) => {
              const project = typedProjects.find((item) => item.id === task.projectId);

              return (
                <TR key={task.id}>
                  <TD className="font-medium text-slate-950">{task.title}</TD>
                  <TD>{project?.name ?? "Unknown Project"}</TD>
                  <TD>
                    <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
                  </TD>
                  <TD>{task.status}</TD>
                  <TD>{formatDate(task.dueDate)}</TD>
                </TR>
              );
            })}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}
