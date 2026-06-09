import roles from "@/data/roles.json";
import type { SessionUser, UserRole } from "@/types/auth";
import type { PermissionKey, Role } from "@/types/rbac";

const typedRoles = roles as Role[];

export function getRole(roleName: UserRole) {
  return typedRoles.find((role) => role.name === roleName);
}

export function getRolePermissions(roleName: UserRole): PermissionKey[] {
  return getRole(roleName)?.permissions ?? [];
}

export function hasPermission(
  permissions: readonly string[] | undefined,
  requiredPermission: PermissionKey,
) {
  return Boolean(permissions?.includes(requiredPermission));
}

export function canAccess(user: SessionUser | null, permission: PermissionKey) {
  return hasPermission(user?.permissions, permission);
}

export function getLandingRoute(user: SessionUser | null) {
  if (!user) {
    return "/login";
  }

  return "/dashboard";
}
