"use server";

import { improveResume } from "@/lib/gemini";
import { getUserResumes } from "@/lib/services/resume-service";
import type { Resume } from "@/lib/types/resume";

export async function getLatestResumeAction(userId: string): Promise<Resume | null> {
  const resumes = await getUserResumes(userId);
  return resumes.length > 0 ? resumes[0] : null;
}

export async function improveResumeAction(resumeText: string): Promise<string> {
  return await improveResume(resumeText);
}
