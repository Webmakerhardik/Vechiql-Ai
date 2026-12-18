import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Server-only client used for car image storage. Only import this from server
// actions: the service role key must never reach the browser.
export const createClient = () =>
  createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );
