import type { UserRole } from "./auth";

export type PermissionKey =
  | "dashboard.view"
  | "user.manage"
  | "project.manage"
  | "project.view"
  | "finance.view"
  | "permission.manage"
  | "task.view"
  | "audit.view";

export interface Role {
  id: string;
  name: UserRole;
  label: string;
  description: string;
  permissions: PermissionKey[];
}

export interface Permission {
  key: PermissionKey;
  label: string;
  description: string;
  category: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  permission: PermissionKey;
}
