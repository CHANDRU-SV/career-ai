import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  ClipboardCheck,
  FileText,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: FileText,
    title: "Resume Builder",
    text: "Create structured, polished resumes with sections for education, skills, projects, and experience.",
  },
  {
    icon: BrainCircuit,
    title: "Career Advisor",
    text: "Explore career paths, skill gaps, and learning roadmaps from one focused workspace.",
  },
  {
    icon: MessageSquareText,
    title: "Interview Coach",
    text: "Prepare for technical and HR interviews with guided practice screens and session history.",
  },
];

const steps = [
  "Create your CareerAI profile",
  "Build a complete resume workspace",
  "Plan skills, roles, and interview practice",
];

const testimonials = [
  {
    quote:
      "CareerAI makes resume work feel organized instead of overwhelming. The dashboard is exactly what students need.",
    name: "Anika Sharma",
    role: "Final year engineering student",
  },
  {
    quote:
      "The career planning flow is clean, practical, and easy to scan. It feels built for real job preparation.",
    name: "Rahul Mehta",
    role: "Placement coordinator",
  },
  {
    quote:
      "I like how the interview practice area separates HR and technical preparation without clutter.",
    name: "Maya Iyer",
    role: "Product intern",
  },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_72%)]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-blue-200 bg-white px-3 py-1 text-sm font-medium text-blue-700">
              <Sparkles aria-hidden="true" size={16} />
              Phase 1 career workspace
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              Build a stronger career story with CareerAI.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Create resumes, plan career growth, and prepare for interviews in a clean professional workspace designed for students and early career professionals.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/signup" size="lg">
                Start building
                <ArrowRight aria-hidden="true" size={18} />
              </Button>
              <Button href="/dashboard" size="lg" variant="outline">
                View dashboard
              </Button>
            </div>
          </div>
          <div className="rounded-lg border border-blue-100 bg-white p-4 shadow-xl shadow-blue-100/70">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-blue-700">Career readiness</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-950">Dashboard overview</h2>
                </div>
                <div className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white">
                  82%
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {["Resume", "Roadmap", "Practice"].map((item, index) => (
                  <div className="rounded-lg bg-white p-4 shadow-sm" key={item}>
                    <p className="text-sm text-slate-500">{item}</p>
                    <p className="mt-2 text-2xl font-bold text-slate-950">{index + 2}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-3">
                {["Add internship project metrics", "Review frontend roadmap", "Practice HR introduction"].map((item) => (
                  <div className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm text-slate-700" key={item}>
                    <BadgeCheck aria-hidden="true" className="text-blue-600" size={18} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Features</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950">Everything for focused job preparation</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <feature.icon aria-hidden="true" className="text-blue-600" size={28} />
              <h3 className="mt-5 text-xl font-semibold text-slate-950">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">How it works</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-950">A simple workflow from profile to practice</h2>
            </div>
            <div className="grid gap-4">
              {steps.map((step, index) => (
                <div className="flex gap-4 rounded-lg border border-slate-200 bg-white p-5" key={step}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-blue-600 font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-950">{step}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Keep each step structured, readable, and ready for future AI and database integration.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Testimonials</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950">Built for ambitious learners</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name}>
              <p className="leading-7 text-slate-700">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="font-semibold text-slate-950">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-blue-600 px-6 py-12 text-center text-white sm:px-10">
          <ClipboardCheck aria-hidden="true" className="mx-auto" size={34} />
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold">Start organizing your career preparation today.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-50">
            CareerAI Phase 1 gives you the full frontend foundation, ready for authentication, AI, and data in later phases.
          </p>
          <div className="mt-7">
            <Button href="/signup" variant="secondary">
              Create free account
            </Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
