import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const rawSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function getSupabaseUrl(): string {
  if (!rawSupabaseUrl) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL in .env.local");
  }

  const trimmedUrl = rawSupabaseUrl.trim();

  if (trimmedUrl.startsWith("http")) {
    return trimmedUrl;
  }

  return `https://${trimmedUrl}.supabase.co`;
}

if (!supabaseAnonKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local");
}

export const supabase: SupabaseClient = createClient(
  getSupabaseUrl(),
  supabaseAnonKey.trim(),
  {
  auth: {
    autoRefreshToken: true,
    detectSessionInUrl: true,
    persistSession: true,
  },
  },
);
