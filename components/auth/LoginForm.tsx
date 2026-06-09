"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/hooks/useAuth";

export function LoginForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const session = signIn(username.trim(), password);
    if (!session) {
      setError("Username atau password tidak valid.");
      return;
    }

    router.replace("/dashboard");
  }

  return (
    <Card className="w-full max-w-md">
      <CardContent className="p-6">
        <div className="mb-6 flex flex-col items-center text-center">
          <Image
            src="/assets/abg-logo.png"
            alt="PT. Aine Berkarya Group"
            width={220}
            height={110}
            priority
            className="mb-2 h-auto w-48"
          />
          <h1 className="text-xl font-bold text-slate-950">Portal Dashboard Internal</h1>
          <p className="mt-1 text-sm text-slate-500">
            Silakan masuk menggunakan akun perusahaan untuk mengakses sistem.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          <div className="space-y-1.5">
            <label htmlFor="username" className="text-sm font-medium text-slate-700">
              Nama Pengguna
            </label>
            <Input
              id="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Masukkan username..."
              autoComplete="off"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm font-medium text-slate-700">
              Kata Sandi
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan password..."
              autoComplete="new-password"
            />
          </div>

          {error ? (
            <div className="rounded-md border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <Button type="submit" className="w-full">
            Masuk ke Dashboard
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
