
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://nlubmygamwlutuxmlidb.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_MZ3cCEauBPuLn1jQjqubeQ_ralcY8Ns";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
