import { createClient } from '@supabase/supabase-js'

// 伺服器端（API route）專用，使用 service key。瀏覽器端請用 '@/lib/supabase'。
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
)
