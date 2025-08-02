// src/lib/supabase.ts
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// This is the name of the bucket you created in your Supabase project.
export const IMAGE_BUCKET_NAME = 'default-bucket';

// Store the client instance.
let supabaseClient: SupabaseClient | null = null;

const getSupabase = () => {
    if (supabaseClient) {
        return supabaseClient;
    }
    
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseAnonKey) {
        console.error("Supabase credentials are not set. Please create a .env.local file and add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
        // We can't create a client without credentials, so we'll throw an error
        // or handle it gracefully depending on the use case.
        // For this app, not having Supabase is a critical failure.
        throw new Error('Supabase credentials are not configured.');
    }

    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
    return supabaseClient;
}


// Export the function to be used throughout the app
export const supabase = getSupabase();
