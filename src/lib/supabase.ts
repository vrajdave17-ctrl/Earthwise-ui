import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL ?? '',
  import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
);

export interface StoryRow {
  id: string;
  author_name: string;
  title: string;
  content: string;
  sdg_tag: number;
  city: string | null;
  created_at: string;
}
