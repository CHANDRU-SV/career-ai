import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function improveResume(resumeContent: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Improve this resume:\n\n${resumeContent}`,
  });

  return response.text ?? "";
}

export async function generateCareerAdvice(profileData: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Give career advice, roadmap, certifications and skill gap analysis for:\n\n${profileData}`,
  });

  return response.text ?? "";
}

export async function interviewChat(message: string) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `You are an interview coach.\n\n${message}`,
  });

  return response.text ?? "";
}