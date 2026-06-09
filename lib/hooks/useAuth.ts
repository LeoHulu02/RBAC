"use client";

import { useCallback, useEffect, useState } from "react";

import { getSession, login as loginUser, logout as logoutUser } from "@/lib/auth";
import type { Session } from "@/types/auth";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSession(getSession());
      setIsLoading(false);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const signIn = useCallback((username: string, password: string) => {
    const nextSession = loginUser(username, password);
    setSession(nextSession);
    return nextSession;
  }, []);

  const signOut = useCallback(() => {
    logoutUser();
    setSession(null);
  }, []);

  return {
    session,
    user: session?.user ?? null,
    isAuthenticated: Boolean(session),
    isLoading,
    signIn,
    signOut,
  };
}
