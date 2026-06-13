import { isSupabaseConfigured, supabaseConfig } from "./config";

/**
 * Browser-side Supabase access point (placeholder).
 *
 * When the Supabase integration is added:
 *   1. `npm install @supabase/supabase-js @supabase/ssr`
 *   2. Replace the body below with `createBrowserClient(...)`.
 *
 * Until then this returns `null` so UI can branch on availability without
 * crashing during local development.
 */
export function getSupabaseBrowserClient(): null {
  if (!isSupabaseConfigured) {
    return null;
  }

  // Placeholder: a real client will be created here once the dependency is added.
  // return createBrowserClient(supabaseConfig.url, supabaseConfig.anonKey);
  void supabaseConfig;
  return null;
}
