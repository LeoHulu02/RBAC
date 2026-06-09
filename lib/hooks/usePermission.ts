"use client";

import { hasPermission } from "@/lib/rbac";
import type { PermissionKey } from "@/types/rbac";

import { useAuth } from "./useAuth";

export function usePermission() {
  const { user, isLoading } = useAuth();

  return {
    user,
    isLoading,
    hasPermission: (permission: PermissionKey) =>
      hasPermission(user?.permissions, permission),
  };
}
