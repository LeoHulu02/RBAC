"use client";

import users from "@/data/users.json";
import { SESSION_KEY } from "@/lib/constants";
import { getRole, getRolePermissions } from "@/lib/rbac";
import type { Session, SessionUser, User } from "@/types/auth";

const typedUsers = users as User[];
const SESSION_DURATION_HOURS = 8;

export function login(username: string, password: string): Session | null {
  const user = typedUsers.find(
    (candidate) =>
      candidate.username === username &&
      candidate.password === password &&
      candidate.isActive,
  );

  if (!user) {
    return null;
  }

  const role = getRole(user.role);
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DURATION_HOURS * 60 * 60 * 1000);

  const sessionUser: SessionUser = {
    id: user.id,
    username: user.username,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
    avatar: user.avatar,
    isActive: user.isActive,
    createdAt: user.createdAt,
    roleLabel: role?.label ?? user.role,
    permissions: getRolePermissions(user.role),
  };

  const session: Session = {
    user: sessionUser,
    loggedInAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
  };

  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function getSession(): Session | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawSession = window.localStorage.getItem(SESSION_KEY);
  if (!rawSession) {
    return null;
  }

  try {
    const session = JSON.parse(rawSession) as Session;
    if (new Date(session.expiresAt).getTime() < Date.now()) {
      logout();
      return null;
    }

    return session;
  } catch {
    logout();
    return null;
  }
}

export function logout() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

export function isAuthenticated() {
  return Boolean(getSession());
}
