// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

// Read Supabase credentials from environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Check if the environment variables are set
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and/or Anon Key are missing from environment variables.');
}

// Initialize the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// As a good practice, you might want to create a dedicated bucket
// for your app's images in the Supabase dashboard.
// For this example, we will assume a bucket named 'ua-academy-images' exists.
export const IMAGE_BUCKET_NAME = 'ua-academy-images';
