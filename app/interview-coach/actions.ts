"use server";

import { interviewChat } from "@/lib/gemini";

export async function sendInterviewMessage(conversation: string) {
  const assistantReply = await interviewChat(conversation);
  return { assistantReply };
}