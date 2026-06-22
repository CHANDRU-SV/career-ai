"use server";

import { generateCareerAdvice } from "@/lib/gemini";

export async function generateCareerAdviceAction(
  degree: string,
  skills: string,
  targetRole: string
): Promise<string> {
  const profileData = `Degree: ${degree}\nSkills: ${skills}\nTarget Role: ${targetRole}`;
  return await generateCareerAdvice(profileData);
}
