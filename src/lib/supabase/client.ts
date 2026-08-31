import { createBrowserClient } from "@supabase/ssr";
import { requireSupabaseConfig } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";

export function createClient() {
  const { url, publishableKey } = requireSupabaseConfig();

  return createBrowserClient<Database>(url, publishableKey);
}
