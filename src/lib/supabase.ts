// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Supabase credentials are not set. Please create a .env.local file and add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
}

// Initialize the Supabase client
export const supabase = createClient(supabaseUrl!, supabaseAnonKey!);

// This is the name of the bucket you created in your Supabase project.
export const IMAGE_BUCKET_NAME = 'default-bucket';
