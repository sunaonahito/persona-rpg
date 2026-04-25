import { createClient } from "@supabase/supabase-js";

// Public client — anon key, safe to use in Client Components and Server Components.
export const supabaseClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Admin client — service role key, bypasses RLS.
// SERVER SIDE ONLY. Never import this in Client Components.
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
