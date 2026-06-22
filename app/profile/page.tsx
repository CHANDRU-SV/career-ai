import { UserRound } from "lucide-react";

import { ProfileForm } from "@/app/profile/profile-form";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { SiteShell } from "@/components/layout/site-shell";
import { Card } from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <SiteShell>
      <ProtectedRoute>
        <section className="bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-blue-600 text-white">
                <UserRound aria-hidden="true" size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
                  Profile Setup
                </p>
                <h1 className="mt-2 text-3xl font-bold text-slate-950">
                  Complete your CareerAI profile
                </h1>
                <p className="mt-2 text-slate-600">
                  Add the core details CareerAI will use across your resume, career planning, and interview workspace.
                </p>
              </div>
            </div>
            <Card>
              <ProfileForm />
            </Card>
          </div>
        </section>
      </ProtectedRoute>
    </SiteShell>
  );
}
