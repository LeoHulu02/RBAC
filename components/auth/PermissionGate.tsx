"use client";

import type { ReactNode } from "react";

import { usePermission } from "@/lib/hooks/usePermission";
import type { PermissionKey } from "@/types/rbac";

interface PermissionGateProps {
  permission: PermissionKey;
  children: ReactNode;
}

export function PermissionGate({ permission, children }: PermissionGateProps) {
  const { hasPermission, isLoading } = usePermission();

  if (isLoading || !hasPermission(permission)) {
    return null;
  }

  return children;
}
