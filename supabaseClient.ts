import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Environment variables or fallback placeholders
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://axrdbbakmqdcudzdqebh.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_84jc8Rc_CvUmBmBUBk5TvA_FBhPQcIu';

export const isSupabaseConfigured = (): boolean => {
  return (
    Boolean(SUPABASE_URL) &&
    Boolean(SUPABASE_ANON_KEY) &&
    !SUPABASE_URL.includes('your-supabase-project') &&
    !SUPABASE_URL.includes('xyzcompany')
  );
};

export const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);