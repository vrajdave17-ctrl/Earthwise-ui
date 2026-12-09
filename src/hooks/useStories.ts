import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { StoryRow } from '@/lib/supabase';

export function useStories() {
  const [stories, setStories] = useState<StoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    setError(null);
    supabase
      .from('stories')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error: err }) => {
        if (err) setError(err.message);
        else setStories((data as StoryRow[]) ?? []);
        setLoading(false);
      });
  };

  useEffect(load, []);

  const publish = async (input: {
    author_name: string;
    title: string;
    content: string;
    sdg_tag: number;
    city: string | null;
  }): Promise<{ ok: boolean; error?: string }> => {
    const { error: err } = await supabase.from('stories').insert(input);
    if (err) return { ok: false, error: err.message };
    load();
    return { ok: true };
  };

  return { stories, loading, error, reload: load, publish };
}
