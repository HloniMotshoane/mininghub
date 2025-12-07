import { createClient } from "@supabase/supabase-js";

// Use YOUR custom env variable names
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabaseProjectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;

// Validate required variables
if (!supabaseUrl || !supabaseAnonKey || !supabaseProjectId) {
    console.error("Supabase ENV values:", {
        supabaseUrl,
        supabaseAnonKey: !!supabaseAnonKey,
        supabaseProjectId,
    });

    throw new Error(
        "Missing required Supabase environment variables. Check your .env file."
    );
}

// Create the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        persistSession: true,
        autoRefreshToken: true,
    },
});
