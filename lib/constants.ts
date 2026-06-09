import {
  ClipboardList,
  DollarSign,
  FolderKanban,
  KeyRound,
  LayoutDashboard,
  ListChecks,
  Users,
} from "lucide-react";

import type { PermissionKey } from "@/types/rbac";

export const SESSION_KEY = "abg_session";

export const ROUTE_PERMISSIONS: Record<string, PermissionKey> = {
  "/dashboard": "dashboard.view",
  "/users": "user.manage",
  "/projects": "project.view",
  "/finance": "finance.view",
  "/permissions": "permission.manage",
  "/audit": "audit.view",
  "/tasks": "task.view",
};

export const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    permission: "dashboard.view",
  },
  {
    label: "Users",
    href: "/users",
    icon: Users,
    permission: "user.manage",
  },
  {
    label: "Projects",
    href: "/projects",
    icon: FolderKanban,
    permission: "project.view",
  },
  {
    label: "Finance",
    href: "/finance",
    icon: DollarSign,
    permission: "finance.view",
  },
  {
    label: "Permissions",
    href: "/permissions",
    icon: KeyRound,
    permission: "permission.manage",
  },
  {
    label: "Audit Log",
    href: "/audit",
    icon: ClipboardList,
    permission: "audit.view",
  },
  {
    label: "My Tasks",
    href: "/tasks",
    icon: ListChecks,
    permission: "task.view",
  },
] as const;
