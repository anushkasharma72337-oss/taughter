import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const hasValidSupabaseConfig = Boolean(
    supabaseUrl?.match(/^https?:\/\//) &&
    supabaseAnonKey &&
    !supabaseAnonKey.startsWith('your_'),
);

export const isSupabaseConfigured = hasValidSupabaseConfig;

export const supabase = createClient(
    hasValidSupabaseConfig ? supabaseUrl : 'https://placeholder.supabase.co',
    hasValidSupabaseConfig ? supabaseAnonKey : 'placeholder-anon-key',
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
        },
    },
);

export type SupabaseClient = typeof supabase;
