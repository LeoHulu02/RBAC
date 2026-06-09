"use client";

import { LockKeyhole } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/hooks/useAuth";

export default function AccessDeniedPage() {
  const { user } = useAuth();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <Card className="w-full max-w-lg">
        <CardContent className="p-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
            <LockKeyhole className="h-8 w-8" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-600">
            403
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Access Denied</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            You do not have permission to view this page. Current role:{" "}
            <strong>{user?.roleLabel ?? "Unauthenticated"}</strong>.
          </p>
          <Button asChild className="mt-6">
            <Link href="/dashboard">Return to Dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
