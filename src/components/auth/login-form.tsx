"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/demo/constants";

export function LoginForm({
  searchParams,
  dbReady = true,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
  dbReady?: boolean;
}) {
  const params = use(searchParams);
  const router = useRouter();
  const [error, setError] = useState<string | null>(
    params.error ? "Invalid credentials." : null
  );
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setPending(false);

    if (result?.error) {
      setError(
        dbReady
          ? "Invalid email or password."
          : "Database not configured. Add DATABASE_URL in Vercel and redeploy."
      );
      return;
    }

    router.push(params.callbackUrl ?? "/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={DEMO_EMAIL}
          className="mt-1"
        />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          defaultValue={DEMO_PASSWORD}
          className="mt-1"
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button
        type="submit"
        disabled={pending || !dbReady}
        className="w-full"
        title={!dbReady ? "Connect a database in Vercel first" : undefined}
      >
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
