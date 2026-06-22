import { ResumeBuilderForm } from "@/app/resume-builder/resume-builder-form";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { SiteShell } from "@/components/layout/site-shell";

export default function ResumeBuilderPage() {
  return (
    <SiteShell>
      <ProtectedRoute>
        <section className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
                Resume Builder
              </p>
              <h1 className="mt-3 text-3xl font-bold text-slate-950">
                Create and update your professional resume
              </h1>
              <p className="mt-2 max-w-3xl text-slate-600">
                Fill each resume section, save a draft, update existing content,
                and preview the final structure before exporting in a future phase.
              </p>
            </div>
            <ResumeBuilderForm />
          </div>
        </section>
      </ProtectedRoute>
    </SiteShell>
  );
}
