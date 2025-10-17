// Supabase client configuration
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types'; // Ensure this path is correct

// --- TEMPORARY FIX: HARDCODED KEYS TO BYPASS .env LOADING ISSUE ---
// We use your previously provided keys here.
const SUPABASE_URL = "https://rvdpuetxtkgswlkqzsge.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2ZHB1ZXR4dGtnc3dsa3F6c2dlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5Mzc3NTAsImV4cCI6MjA3NTUxMzc1MH0.lZ9DugMK1ZQ0RSGJ7iUuynyOcAwTC7VAPbY6cyzyT8s";
// Once the app is running, we can revert this back to use import.meta.env
// ------------------------------------------------------------------

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    // Note: It's usually safer and better to use cookie storage in production, 
    // but localStorage is fine for local development and simplicity here.
    storage: localStorage, 
    persistSession: true,
    autoRefreshToken: true,
    // We can't use import.meta.env.DEV if we don't trust environment loading, 
    // so we'll set debug based on the current environment variables.
    debug: false, 
    flowType: 'pkce', // Use PKCE flow for better security
  }
});
