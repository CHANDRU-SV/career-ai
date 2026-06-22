"use client";

import { Loader2 } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { getLatestResumeAction, improveResumeAction } from "./actions";
import type { Resume } from "@/lib/types/resume";

/**
 * Format resume content to readable text
 */
function formatResumeToText(resume: Resume): string {
  const { content, title } = resume;

  const sections: string[] = [
    `Title: ${title}`,
    "",
    "PERSONAL INFORMATION",
    `Name: ${content.personalInfo?.fullName || "N/A"}`,
    `Email: ${content.personalInfo?.email || "N/A"}`,
    `Phone: ${content.personalInfo?.phone || "N/A"}`,
    `Location: ${content.personalInfo?.location || "N/A"}`,
  ];

  if (content.education && content.education.length > 0) {
    sections.push("", "EDUCATION");
    content.education.forEach((edu) => {
      sections.push(`${edu.degree}${edu.field ? ` in ${edu.field}` : ""}`);
      sections.push(`${edu.school || "N/A"}`);
      sections.push(`${edu.startDate || ""}${edu.endDate ? ` - ${edu.endDate}` : ""}`);
      if (edu.description) sections.push(edu.description);
      sections.push("");
    });
  }

  if (content.experience && content.experience.length > 0) {
    sections.push("", "EXPERIENCE");
    content.experience.forEach((exp) => {
      sections.push(exp.jobTitle || "");
      sections.push(`${exp.company || ""}${exp.location ? ` - ${exp.location}` : ""}`);
      sections.push(`${exp.startDate || ""}${exp.endDate ? ` - ${exp.endDate}` : ""}`);
      if (exp.description) sections.push(exp.description);
      sections.push("");
    });
  }

  if (content.skills && content.skills.length > 0) {
    sections.push("", "SKILLS");
    content.skills.forEach((skill) => {
      sections.push(`${skill.category || ""}: ${skill.skills || ""}`);
    });
  }

  if (content.projects && content.projects.length > 0) {
    sections.push("", "PROJECTS");
    content.projects.forEach((proj) => {
      sections.push(proj.title || "");
      sections.push(`Technologies: ${proj.technologies || ""}`);
      if (proj.description) sections.push(proj.description);
      sections.push("");
    });
  }

  if (content.certifications && content.certifications.length > 0) {
    sections.push("", "CERTIFICATIONS");
    content.certifications.forEach((cert) => {
      sections.push(`${cert.name || ""} - ${cert.issuer || ""}`);
      if (cert.issueDate) sections.push(`Issued: ${cert.issueDate}`);
    });
  }

  if (content.achievements && content.achievements.length > 0) {
    sections.push("", "ACHIEVEMENTS");
    content.achievements.forEach((ach) => {
      sections.push(ach.title || "");
      if (ach.description) sections.push(ach.description);
    });
  }

  return sections.join("\n");
}

export default function ResumeEnhancerPage() {
  const { user, initialLoading } = useAuth();
  const [resume, setResume] = useState<Resume | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [improvedResume, setImprovedResume] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isImproving, setIsImproving] = useState(false);
  const [error, setError] = useState<string>("");

  // Load latest resume on component mount
  useEffect(() => {
    let isMounted = true;

    async function loadResume() {
      if (!user) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        const latestResume = await getLatestResumeAction(user.id);
        if (!isMounted) return;

        if (latestResume) {
          setResume(latestResume);
          setResumeText(formatResumeToText(latestResume));
        } else {
          setError("No resume found. Please create one in the Resume Builder first.");
        }
      } catch (err: any) {
        if (!isMounted) return;
        setError(err?.message || "Failed to load resume");
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    if (!initialLoading) {
      loadResume();
    }

    return () => {
      isMounted = false;
    };
  }, [user, initialLoading]);

  const handleImprove = useCallback(async () => {
    setIsImproving(true);
    setError("");
    setImprovedResume("");

    try {
      const improved = await improveResumeAction(resumeText);
      setImprovedResume(improved);
    } catch (err: any) {
      setError(err?.message || "Failed to improve resume");
    } finally {
      setIsImproving(false);
    }
  }, [resumeText]);

  if (initialLoading || isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="animate-spin text-blue-600" size={24} />
          <p className="text-slate-600">Loading resume...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">Please log in to use the Resume Enhancer.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-slate-900">AI Resume Enhancer</h1>
          <p className="mt-3 text-lg text-slate-600">
            Use AI to improve your resume with better language and formatting
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* No Resume */}
        {!resume && !error && (
          <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-600">
              No resume found. Please create one in the{" "}
              <a href="/resume-builder" className="font-semibold text-blue-600 hover:underline">
                Resume Builder
              </a>{" "}
              first.
            </p>
          </div>
        )}

        {/* Main Content */}
        {resume && (
          <div className="space-y-8">
            {/* Control Panel */}
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{resume.title}</h2>
                  <p className="text-sm text-slate-500">
                    Last updated: {new Date(resume.updated_at).toLocaleDateString()}
                  </p>
                </div>
                <Button
                  onClick={handleImprove}
                  disabled={isImproving}
                  className="min-w-[150px]"
                >
                  {isImproving ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Improving...
                    </>
                  ) : (
                    "Improve Resume"
                  )}
                </Button>
              </div>
            </div>

            {/* Resume Comparison */}
            <div className="grid gap-8 lg:grid-cols-2">
              {/* Original Resume */}
              <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                  <h3 className="font-semibold text-slate-900">Original Resume</h3>
                </div>
                <div className="max-h-[600px] overflow-y-auto p-6">
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                    {resumeText}
                  </pre>
                </div>
              </div>

              {/* Improved Resume */}
              <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
                  <h3 className="font-semibold text-slate-900">Improved Resume</h3>
                </div>
                <div className="max-h-[600px] overflow-y-auto p-6">
                  {improvedResume ? (
                    <pre className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                      {improvedResume}
                    </pre>
                  ) : (
                    <p className="text-sm text-slate-500">
                      Click "Improve Resume" to see the AI-enhanced version here.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
