import { isSupabaseConfigured, supabaseConfig } from "./config";

/**
 * Server-side Supabase access point (placeholder).
 *
 * When the Supabase integration is added, this should create a request-scoped
 * client using cookies (e.g. `createServerClient` from `@supabase/ssr`) so that
 * authentication state is available in Server Components and Route Handlers.
 */
export function getSupabaseServerClient(): null {
  if (!isSupabaseConfigured) {
    return null;
  }

  // Placeholder: a real server client will be created here once the dependency is added.
  void supabaseConfig;
  return null;
}
