"use client";

import { BookOpenCheck, Loader2, Map, Target } from "lucide-react";
import { useState } from "react";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { generateCareerAdviceAction } from "./actions";

interface CareerAdviceResult {
  roadmap: string[];
  skillGap: string;
}

export default function CareerAdvisorPage() {
  const [degree, setDegree] = useState("");
  const [skills, setSkills] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CareerAdviceResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const advice = await generateCareerAdviceAction(degree, skills, targetRole);
      
      // Parse the Gemini response to extract roadmap and skill gap
      const lines = advice.split("\n").filter((line) => line.trim());
      const roadmapItems: string[] = [];
      let skillGapText = "";
      let inRoadmap = false;
      let inSkillGap = false;

      for (const line of lines) {
        const lowerLine = line.toLowerCase();
        
        if (lowerLine.includes("roadmap") || lowerLine.includes("steps") || lowerLine.includes("recommendations")) {
          inRoadmap = true;
          inSkillGap = false;
          continue;
        }
        
        if (lowerLine.includes("skill gap") || lowerLine.includes("gap") || lowerLine.includes("focus")) {
          inSkillGap = true;
          inRoadmap = false;
          continue;
        }

        // Collect roadmap items (numbered or bulleted)
        if (inRoadmap) {
          const cleaned = line.replace(/^[\d+.)\-*•]+\s*/, "").trim();
          if (cleaned && !cleaned.match(/^(summary|next steps|conclusion)/i)) {
            roadmapItems.push(cleaned);
          }
        }

        // Collect skill gap text
        if (inSkillGap) {
          skillGapText += (skillGapText ? " " : "") + line.trim();
        }
      }

      // If we didn't find structured sections, parse it differently
      if (roadmapItems.length === 0) {
        const items = advice.match(/[\d+.)\-*•]\s*[^[\d+.)\-*•]+(?=[\d+.)\-*•]|$)/g) || [];
        roadmapItems.push(
          ...items.map((item) => item.replace(/^[\d+.)\-*•]+\s*/, "").trim()).filter((item) => item)
        );
      }

      if (!skillGapText) {
        skillGapText = advice.substring(0, 200);
      }

      setResult({
        roadmap: roadmapItems.length > 0 ? roadmapItems : [advice.substring(0, 100)],
        skillGap: skillGapText || "Focus on developing key skills for your target role.",
      });
    } catch (err: any) {
      setError(err?.message || "Failed to generate career advice. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const defaultRoadmap = [
    "Strengthen JavaScript and TypeScript",
    "Build two portfolio projects",
    "Practice data structures weekly",
    "Apply to internships with tailored resumes",
  ];

  return (
    <SiteShell>
      <ProtectedRoute>
        <section className="bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Career Advisor</p>
            <h1 className="mt-3 text-3xl font-bold text-slate-950">Plan your next career move</h1>
            <p className="mt-2 max-w-2xl text-slate-600">Get personalized career guidance powered by AI.</p>

            <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <Card>
                <h2 className="text-xl font-semibold text-slate-950">Profile inputs</h2>
                <form className="mt-5 grid gap-5" onSubmit={handleSubmit}>
                  <Input
                    label="Current degree"
                    name="degree"
                    placeholder="B.Tech Computer Science"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    required
                  />
                  <Input
                    label="Top skills"
                    name="skills"
                    placeholder="React, TypeScript, SQL"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    required
                  />
                  <Input
                    label="Target role"
                    name="role"
                    placeholder="Frontend Developer"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    required
                  />
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Target aria-hidden="true" size={18} />
                        Generate roadmap
                      </>
                    )}
                  </Button>
                </form>
              </Card>

              <div className="grid gap-5">
                {error && (
                  <Card className="border border-red-200 bg-red-50">
                    <p className="text-sm text-red-700">{error}</p>
                  </Card>
                )}

                <Card>
                  <div className="flex items-center gap-3">
                    <Map aria-hidden="true" className="text-blue-600" size={24} />
                    <h2 className="text-xl font-semibold text-slate-950">Learning roadmap</h2>
                  </div>
                  <div className="mt-5 grid gap-3">
                    {(result?.roadmap || defaultRoadmap).slice(0, 4).map((item, index) => (
                      <div className="flex gap-3 rounded-lg border border-slate-100 bg-white p-4" key={index}>
                        <span className="font-bold text-blue-700">{index + 1}</span>
                        <span className="text-sm text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card>
                  <div className="flex items-center gap-3">
                    <BookOpenCheck aria-hidden="true" className="text-blue-600" size={24} />
                    <h2 className="text-xl font-semibold text-slate-950">Skill gap focus</h2>
                  </div>
                  <p className="mt-4 leading-7 text-slate-600">
                    {result?.skillGap ||
                      "Improve project depth, system design basics, and interview communication before applying broadly."}
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </ProtectedRoute>
    </SiteShell>
  );
}
