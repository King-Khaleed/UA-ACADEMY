// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

// IMPORTANT: These are placeholder credentials.
// You must replace them with your actual Supabase project URL and anon key.
// It is recommended to use environment variables for this.
const supabaseUrl = 'https://your-project-url.supabase.co';
const supabaseAnonKey = 'your-anon-key-here';

// Initialize the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// As a good practice, you might want to create a dedicated bucket
// for your app's images in the Supabase dashboard.
// For this example, we will assume a bucket named 'ua-academy-images' exists.
export const IMAGE_BUCKET_NAME = 'ua-academy-images';
