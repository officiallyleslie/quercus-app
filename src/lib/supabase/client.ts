"use client";

import { createBrowserClient } from "@supabase/ssr";
import { isSupabaseConfigured, supabaseConfig } from "./config";

/**
 * Browser-side Supabase access point.
 *
 * Returns `null` when public Supabase env vars are missing so local development
 * can still render non-Supabase UI.
 */
export function getSupabaseBrowserClient() {
  if (!isSupabaseConfigured) {
    return null;
  }

  return createBrowserClient(supabaseConfig.url, supabaseConfig.anonKey);
}
