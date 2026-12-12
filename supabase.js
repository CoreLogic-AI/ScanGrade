
import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// =====================================
// SCANGRADE - SUPABASE CONFIGURATION
// =====================================

const SUPABASE_URL = 'https://cfkczemytbxfeasdczba.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Gjd3V3wL-5JLGn0Hx52IJw_kdmliS8R';

// Initialize Supabase
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
        auth: {
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true
        }
    }
);
