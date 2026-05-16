import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://eberhuaumjgmcdnvevaq.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_-LYULMhnWJzRW8qod9WuBQ_Dvlu-dmQ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
