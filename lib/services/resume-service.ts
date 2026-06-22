import { supabase } from "@/lib/supabase";
import type { Resume, ResumeContent } from "@/lib/types/resume";

/**
 * Fetch all resumes for the current user
 */
export async function getUserResumes(userId: string) {
  const { data, error } = await supabase
    .from("resumes")
    .select("id, user_id, title, content, created_at, updated_at")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch resumes: ${error.message}`);
  }

  return data as Resume[];
}

/**
 * Fetch a single resume by ID
 */
export async function getResume(resumeId: string, userId: string) {
  const { data, error } = await supabase
    .from("resumes")
    .select("id, user_id, title, content, created_at, updated_at")
    .eq("id", resumeId)
    .eq("user_id", userId)
    .single();

  if (error) {
    throw new Error(`Failed to fetch resume: ${error.message}`);
  }

  return data as Resume;
}

/**
 * Create a new resume (save as draft)
 */
export async function createResume(
  userId: string,
  title: string,
  content: ResumeContent,
) {
  const { data, error } = await supabase
    .from("resumes")
    .insert([
      {
        user_id: userId,
        title,
        content,
      },
    ])
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create resume: ${error.message}`);
  }

  return data as Resume;
}

/**
 * Update an existing resume
 */
export async function updateResume(
  resumeId: string,
  userId: string,
  title: string,
  content: ResumeContent,
) {
  const { data, error } = await supabase
    .from("resumes")
    .update({
      title,
      content,
      updated_at: new Date().toISOString(),
    })
    .eq("id", resumeId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update resume: ${error.message}`);
  }

  return data as Resume;
}

/**
 * Delete a resume
 */
export async function deleteResume(resumeId: string, userId: string) {
  const { error } = await supabase
    .from("resumes")
    .delete()
    .eq("id", resumeId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Failed to delete resume: ${error.message}`);
  }
}
