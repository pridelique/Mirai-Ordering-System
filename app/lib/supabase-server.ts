import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://ceyuhjgdyxsikfgozhfb.supabase.co"
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!serviceKey) {
  throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY in .env.local")
}

export const supabaseAdmin = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
})