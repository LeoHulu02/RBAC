"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { ROUTE_PERMISSIONS } from "@/lib/constants";
import { useAuth } from "@/lib/hooks/useAuth";
import { hasPermission } from "@/lib/rbac";

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    const requiredPermission = ROUTE_PERMISSIONS[pathname];
    if (
      requiredPermission &&
      user &&
      !hasPermission(user.permissions, requiredPermission)
    ) {
      router.replace("/403");
    }
  }, [isAuthenticated, isLoading, pathname, router, user]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-slate-500">
        Checking session...
      </div>
    );
  }

  const requiredPermission = ROUTE_PERMISSIONS[pathname];
  if (requiredPermission && user && !hasPermission(user.permissions, requiredPermission)) {
    return null;
  }

  return children;
}
