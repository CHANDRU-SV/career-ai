import { LogIn } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

import { SiteShell } from "@/components/layout/site-shell";
import { Card } from "@/components/ui/card";
import { LoginForm } from "@/app/login/login-form";

export default function LoginPage() {
  return (
    <SiteShell>
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <Card className="mx-auto max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-blue-600 text-white">
              <LogIn aria-hidden="true" size={22} />
            </div>
            <h1 className="mt-5 text-2xl font-bold text-slate-950">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-600">Log in to continue your CareerAI workspace.</p>
          </div>
          <Suspense
            fallback={
              <div className="py-8 text-center text-sm font-medium text-slate-600">
                Loading login form...
              </div>
            }
          >
            <LoginForm />
          </Suspense>
          <p className="mt-6 text-center text-sm text-slate-600">
            New to CareerAI?{" "}
            <Link className="font-semibold text-blue-700 hover:text-blue-800" href="/signup">
              Create an account
            </Link>
          </p>
        </Card>
      </section>
    </SiteShell>
  );
}
