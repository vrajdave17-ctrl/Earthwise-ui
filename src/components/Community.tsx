import { useMemo, useState } from 'react';
import { Send, MapPin, Trash2, Newspaper, Loader2, Quote } from 'lucide-react';
import { SDGS } from '@/data/sdgs';
import { SdgBadge, SectionHeading, Reveal } from '@/components/ui';
import { useStories } from '@/hooks/useStories';

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function Community() {
  const { stories, loading, error, reload, publish } = useStories();
  const [filter, setFilter] = useState<number | null>(null);
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [sdgTag, setSdgTag] = useState(13);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const filtered = useMemo(
    () => (filter === null ? stories : stories.filter((s) => s.sdg_tag === filter)),
    [stories, filter],
  );

  const initials = (name: string) =>
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('') || '?';

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !content.trim()) {
      setNotice({ kind: 'err', text: 'Please fill in your name, a title, and your story.' });
      return;
    }
    setSubmitting(true);
    setNotice(null);
    const res = await publish({
      author_name: author.trim(),
      title: title.trim(),
      content: content.trim(),
      sdg_tag: sdgTag,
      city: city.trim() || null,
    });
    setSubmitting(false);
    if (res.ok) {
      setNotice({ kind: 'ok', text: 'Your story is live on the community wall. Thank you for sharing!' });
      setTitle('');
      setContent('');
    } else {
      setNotice({ kind: 'err', text: 'Could not publish your story. Please try again.' });
    }
  };

  return (
    <section id="community" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          kicker="Community & Feed"
          title="The Community Note Wall"
          description="Real sustainability initiatives, civic actions, and neighborhood wins — shared by citizens and stored securely. Add your voice to the collective ledger."
        />
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[400px_1fr]">
        <Reveal>
          <form
            onSubmit={submit}
            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-surface-900/70 p-6"
          >
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-white">
              <Newspaper size={18} className="text-leaf-400" />
              Share Your Civic Action
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your name *"
                className="w-full rounded-xl border border-white/10 bg-surface-850 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-leaf-400/50 focus:outline-none"
              />
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City / location"
                className="w-full rounded-xl border border-white/10 bg-surface-850 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-leaf-400/50 focus:outline-none"
              />
            </div>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Story headline (e.g. We revived our ward's dry pond in 90 days) *"
              className="w-full rounded-xl border border-white/10 bg-surface-850 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-leaf-400/50 focus:outline-none"
            />

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              placeholder="Describe your civic action, community impact, and measurable results... *"
              className="w-full resize-none rounded-xl border border-white/10 bg-surface-850 px-3.5 py-2.5 text-sm leading-relaxed text-white placeholder:text-slate-500 focus:border-leaf-400/50 focus:outline-none"
            />

            <label className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Primary focus goal
            </label>
            <select
              value={sdgTag}
              onChange={(e) => setSdgTag(Number(e.target.value))}
              className="w-full cursor-pointer rounded-xl border border-white/10 bg-surface-850 px-3 py-2.5 text-sm text-white focus:border-leaf-400/50 focus:outline-none"
            >
              {SDGS.map((s) => (
                <option key={s.id} value={s.id}>
                  SDG {s.id}: {s.title}
                </option>
              ))}
            </select>

            {notice && (
              <p
                className={`rounded-xl px-3.5 py-2.5 text-sm ${
                  notice.kind === 'ok'
                    ? 'border border-leaf-400/30 bg-leaf-400/10 text-leaf-300'
                    : 'border border-red-500/30 bg-red-500/10 text-red-300'
                }`}
              >
                {notice.text}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-leaf-400 py-3 text-sm font-semibold text-surface-950 transition-all hover:bg-leaf-300 hover:shadow-glow disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Publishing...
                </>
              ) : (
                <>
                  <Send size={15} /> Publish to the Wall
                </>
              )}
            </button>
          </form>
        </Reveal>

        <div>
          <Reveal delay={80}>
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <button
                onClick={() => setFilter(null)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-colors ${
                  filter === null
                    ? 'bg-leaf-400 text-surface-950'
                    : 'border border-white/15 text-slate-300 hover:border-white/30'
                }`}
              >
                All ({stories.length})
              </button>
              {Array.from(new Set(stories.map((s) => s.sdg_tag)))
                .sort((a, b) => a - b)
                .map((id) => (
                  <button
                    key={id}
                    onClick={() => setFilter(filter === id ? null : id)}
                    className={filter === id ? 'opacity-100' : 'opacity-60 hover:opacity-100'}
                  >
                    <SdgBadge id={id} className="!px-2.5 !py-1" />
                  </button>
                ))}
            </div>
          </Reveal>

          {loading ? (
            <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-surface-900/70 py-16 text-sm text-slate-400">
              <Loader2 size={18} className="animate-spin text-leaf-400" />
              Loading community stories...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-500/25 bg-red-500/5 p-8 text-center">
              <p className="text-sm text-red-300">Could not load the community wall right now.</p>
              <button
                onClick={reload}
                className="mt-3 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                Try again
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-surface-900/50 p-12 text-center">
              <Quote size={28} className="mx-auto text-slate-600" />
              <p className="mt-3 text-sm font-medium text-slate-300">
                {stories.length === 0
                  ? 'No community stories yet. Be the first to share your civic action!'
                  : 'No stories match this filter yet.'}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Use the composer to publish your good work directly to the wall.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.map((s) => (
                <article
                  key={s.id}
                  className="group rounded-2xl border border-white/10 bg-surface-900/70 p-5 transition-all duration-300 hover:border-white/25"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-leaf-400/40 bg-leaf-400/15 font-mono text-xs font-bold text-leaf-300">
                        {initials(s.author_name)}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{s.author_name}</p>
                        <p className="flex items-center gap-1 text-xs text-slate-500">
                          {s.city && (
                            <>
                              <MapPin size={11} /> {s.city} ·
                            </>
                          )}
                          {timeAgo(s.created_at)}
                        </p>
                      </div>
                    </div>
                    <SdgBadge id={s.sdg_tag} />
                  </div>
                  <h4 className="mt-4 font-display text-base font-semibold leading-snug text-white">
                    {s.title}
                  </h4>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-400">
                    {s.content}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
