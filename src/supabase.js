
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://mccexlgkzysrhvklbquo.supabase.co";
const supabaseKey = "sb_publishable_xeLgkCXrDnC2pdNaZv75wg_NIYU7F4q";

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);
