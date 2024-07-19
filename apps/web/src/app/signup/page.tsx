"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const form = new FormData(event.currentTarget);
    try {
      const supabase = createClient();
      const { error: signError } = await supabase.auth.signUp({
        email: String(form.get("email") || ""),
        password: String(form.get("password") || ""),
        options: { data: { full_name: String(form.get("name") || "") } },
      });
      if (signError) {
        setError(signError.message);
        return;
      }
      router.push("/home");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not register");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-4 rounded-xl bg-white p-8">
        <Link href="/" className="font-serif text-sun-ink">Sundry</Link>
        <h1 className="font-serif text-3xl">A tab</h1>
        <Input name="name" required placeholder="Full name" />
        <Input name="email" type="email" required placeholder="Email" />
        <Input name="password" type="password" minLength={8} required placeholder="Password" />
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={pending}>{pending ? "…" : "Register"}</Button>
      </form>
    </main>
  );
}
