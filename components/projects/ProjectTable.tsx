"use client";

import { Edit, FolderPlus, Trash2 } from "lucide-react";

import { PermissionGate } from "@/components/auth/PermissionGate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import projects from "@/data/projects.json";
import { useAuth } from "@/lib/hooks/useAuth";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Project } from "@/types/project";

const typedProjects = projects as Project[];

const statusVariant = {
  active: "success",
  completed: "secondary",
  "on-hold": "warning",
} as const;

export function ProjectTable() {
  const { user } = useAuth();
  const visibleProjects =
    user?.role === "admin"
      ? typedProjects
      : typedProjects.filter((project) => project.assignedTo.includes(user?.id ?? ""));

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle>Projects</CardTitle>
          <CardDescription>
            {user?.role === "admin"
              ? "Administrative overview of active company projects."
              : "Read-only list of your assigned projects."}
          </CardDescription>
        </div>
        <PermissionGate permission="project.manage">
          <Button size="sm">
            <FolderPlus className="h-4 w-4" />
            New Project
          </Button>
        </PermissionGate>
      </CardHeader>
      <CardContent>
        <Table>
          <THead>
            <TR>
              <TH>Project</TH>
              <TH>Status</TH>
              <TH>Budget</TH>
              <TH>Progress</TH>
              <TH>Deadline</TH>
              <TH className="text-right">Action</TH>
            </TR>
          </THead>
          <TBody>
            {visibleProjects.map((project) => (
              <TR key={project.id}>
                <TD>
                  <p className="font-medium text-slate-950">{project.name}</p>
                  <p className="text-xs text-slate-500">{project.client}</p>
                </TD>
                <TD>
                  <Badge variant={statusVariant[project.status]}>{project.status}</Badge>
                </TD>
                <TD>{formatCurrency(project.budget)}</TD>
                <TD>
                  <div className="flex min-w-28 items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-[#1e3a5f]"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-500">{project.progress}%</span>
                  </div>
                </TD>
                <TD>{formatDate(project.deadline)}</TD>
                <TD>
                  <div className="flex justify-end gap-2">
                    <PermissionGate permission="project.manage">
                      <Button variant="outline" size="sm">
                        <Edit className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </PermissionGate>
                  </div>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </CardContent>
    </Card>
  );
}
