/**
 * Central place to read Supabase configuration from the environment.
 *
 * Quercus is architected for a future Supabase integration (authentication,
 * database, user profiles, journaling data, numerology and natal chart data).
 * The `@supabase/supabase-js` client is intentionally NOT installed yet — when
 * the integration lands, add the dependency and instantiate the client inside
 * `client.ts` / `server.ts` using the values exposed here.
 */

export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
} as const;

/** True once the public Supabase env vars have been provided. */
export const isSupabaseConfigured =
  supabaseConfig.url.length > 0 && supabaseConfig.anonKey.length > 0;
