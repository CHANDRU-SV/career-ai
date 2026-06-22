import { CalendarCheck, FileText, MessageSquareText, TrendingUp } from "lucide-react";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const stats = [
  { label: "Resumes", value: "2", icon: FileText },
  { label: "Career tasks", value: "8", icon: TrendingUp },
  { label: "Interviews", value: "5", icon: MessageSquareText },
];

const activity = [
  "Updated project section in Software Engineer resume",
  "Completed frontend roadmap review",
  "Practiced HR introduction questions",
];

export default function DashboardPage() {
  return (
    <SiteShell>
      <ProtectedRoute>
        <section className="bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Dashboard</p>
                <h1 className="mt-3 text-3xl font-bold text-slate-950">Good evening, future professional.</h1>
                <p className="mt-2 max-w-2xl text-slate-600">Track resumes, career planning, and interview preparation from one place.</p>
              </div>
              <Button href="/resume-builder">Build resume</Button>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <stat.icon aria-hidden="true" className="text-blue-600" size={24} />
                  <p className="mt-4 text-sm text-slate-500">{stat.label}</p>
                  <p className="mt-1 text-3xl font-bold text-slate-950">{stat.value}</p>
                </Card>
              ))}
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
              <Card>
                <h2 className="text-xl font-semibold text-slate-950">Activity history</h2>
                <div className="mt-5 grid gap-3">
                  {activity.map((item) => (
                    <div className="flex items-center gap-3 rounded-lg border border-slate-100 p-4" key={item}>
                      <CalendarCheck aria-hidden="true" className="text-blue-600" size={18} />
                      <span className="text-sm text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="bg-blue-600 text-white">
                <h2 className="text-xl font-semibold">Career readiness score</h2>
                <p className="mt-5 text-5xl font-bold">82%</p>
                <p className="mt-4 leading-7 text-blue-50">Your profile has a solid foundation. Add more measurable project outcomes to strengthen your resume.</p>
              </Card>
            </div>
          </div>
        </section>
      </ProtectedRoute>
    </SiteShell>
  );
}
