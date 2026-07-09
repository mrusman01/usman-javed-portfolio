"use client"
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY

if (!supabaseKey || !supabaseUrl) {
  console.warn(
    'NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_KEY are not set — admin dashboard will not be able to reach Supabase until they are configured.'
  )
}

// Fall back to a placeholder so module import never throws (which would crash
// static generation of any page that imports this file). Real calls will
// simply fail until the env vars are set.
export const supabase = createClient(supabaseUrl || 'https://placeholder.supabase.co', supabaseKey || 'placeholder-anon-key')
