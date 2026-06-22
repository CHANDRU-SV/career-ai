"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";

import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";

export function SignupForm() {
  const { initialLoading, session } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!initialLoading && session) {
      router.replace("/dashboard");
    }
  }, [initialLoading, router, session]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });

    setIsSubmitting(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    if (data.session) {
      router.replace("/dashboard");
      router.refresh();
      return;
    }

    setMessage("Account created. Please check your email to confirm your signup.");
  }

  if (initialLoading || session) {
    return (
      <div className="flex items-center justify-center gap-3 py-8 text-sm font-medium text-slate-600">
        <Loader2 aria-hidden="true" className="animate-spin text-blue-600" size={18} />
        Loading session...
      </div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}
      {message ? (
        <div className="rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          {message}
        </div>
      ) : null}
      <Input
        autoComplete="name"
        label="Full name"
        name="name"
        onChange={(event) => setName(event.target.value)}
        placeholder="Your name"
        required
        value={name}
      />
      <Input
        autoComplete="email"
        label="Email address"
        name="email"
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        required
        type="email"
        value={email}
      />
      <Input
        autoComplete="new-password"
        helperText="Use at least 6 characters."
        label="Password"
        minLength={6}
        name="password"
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Create a password"
        required
        type="password"
        value={password}
      />
      <Button className="w-full" disabled={isSubmitting} type="submit">
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="animate-spin" size={18} />
            Creating account...
          </>
        ) : (
          "Create account"
        )}
      </Button>
    </form>
  );
}
