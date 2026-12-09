/*
# Create community stories table

1. New Tables
- `stories`: community-shared sustainability stories (the Community Note Wall)
  - `id` (uuid, primary key)
  - `author_name` (text, not null) — display name of the author
  - `title` (text, not null)
  - `content` (text, not null)
  - `sdg_tag` (integer, not null) — which of the 17 SDGs the story relates to
  - `city` (text) — optional location
  - `created_at` (timestamp)

2. Security
- Enable RLS on `stories`.
- Grant SELECT, INSERT, UPDATE, DELETE to `anon` + `authenticated` (no sign-in screen in this app; stories are an intentionally shared public wall).
- 4 separate policies (select/insert/update/delete), all `TO anon, authenticated` using `true` because the wall is intentionally public/shared.
- Index on `created_at` for newest-first feed ordering.
*/

CREATE TABLE IF NOT EXISTS stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name text NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  sdg_tag integer NOT NULL CHECK (sdg_tag >= 1 AND sdg_tag <= 17),
  city text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE stories ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON stories TO anon, authenticated;

DROP POLICY IF EXISTS "stories_select" ON stories;
CREATE POLICY "stories_select" ON stories FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "stories_insert" ON stories;
CREATE POLICY "stories_insert" ON stories FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "stories_update" ON stories;
CREATE POLICY "stories_update" ON stories FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "stories_delete" ON stories;
CREATE POLICY "stories_delete" ON stories FOR DELETE
TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS stories_created_at_idx ON stories (created_at DESC);