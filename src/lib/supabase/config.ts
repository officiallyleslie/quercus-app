/**
 * Central place to read Supabase configuration from the environment.
 *
 * Quercus uses these public values to create browser and server Supabase
 * clients for authentication and database access.
 */

export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
} as const;

/** True once the public Supabase env vars have been provided. */
export const isSupabaseConfigured =
  supabaseConfig.url.length > 0 && supabaseConfig.anonKey.length > 0;
