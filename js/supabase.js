// Supabase connection for Dayflow HRMS

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://afjyaevkwejoxwbtzivi.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_KDEhDSNUoRN1D4gYR76K0w_9f3MUqFc';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);