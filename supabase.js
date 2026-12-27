
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://uqewxjwhnithonazhuqr.supabase.co'
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_MKUhUGA52RHSOvga03Z8Qw_QFTqRUln입력'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
)
