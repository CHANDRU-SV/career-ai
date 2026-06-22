import { UserPlus } from "lucide-react";
import Link from "next/link";

import { SignupForm } from "@/app/signup/signup-form";
import { SiteShell } from "@/components/layout/site-shell";
import { Card } from "@/components/ui/card";

export default function SignupPage() {
  return (
    <SiteShell>
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <Card className="mx-auto max-w-lg">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-blue-600 text-white">
              <UserPlus aria-hidden="true" size={22} />
            </div>
            <h1 className="mt-5 text-2xl font-bold text-slate-950">Create your CareerAI account</h1>
            <p className="mt-2 text-sm text-slate-600">Set up your profile and start building your career workspace.</p>
          </div>
          <SignupForm />
          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link className="font-semibold text-blue-700 hover:text-blue-800" href="/login">
              Log in
            </Link>
          </p>
        </Card>
      </section>
    </SiteShell>
  );
}
