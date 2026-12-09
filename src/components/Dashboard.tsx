import { useMemo, useState } from 'react';
import { Search, TrendingUp, MinusCircle } from 'lucide-react';
import { SDGS, sdgById } from '@/data/sdgs';
import { SectionHeading, Reveal } from '@/components/ui';

function ProgressRing({ value, color }: { value: number; color: string }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" strokeWidth="5" className="stroke-white/10" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          strokeWidth="5"
          stroke={color}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-mono text-sm font-bold text-white">
        {value}
      </span>
    </div>
  );
}

export function Dashboard() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SDGS;
    return SDGS.filter(
      (s) => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q),
    );
  }, [query]);

  const selected = active !== null ? sdgById(active) : null;

  return (
    <section id="dashboard" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
      <Reveal>
        <SectionHeading
          kicker="Live SDG Dashboard"
          title="Every goal, made local and measurable"
          description="Real-time fluctuations of compliance indices across all 17 Sustainable Development Goals. Filter, search, and drill into the goals that matter to your neighborhood."
        />
      </Reveal>

      <Reveal delay={100}>
        <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/10 bg-surface-900/70 px-4 py-3 backdrop-blur transition-colors focus-within:border-leaf-400/50 sm:max-w-md">
          <Search size={18} className="shrink-0 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search goals — water, energy, climate..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((sdg, i) => {
          const isActive = active === sdg.id;
          return (
            <Reveal key={sdg.id} delay={Math.min(i, 5) * 60}>
              <button
                onClick={() => setActive(isActive ? null : sdg.id)}
                className={`group w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-leaf-400/50 bg-surface-850 shadow-glow'
                    : 'border-white/10 bg-surface-900/70 hover:border-white/25 hover:bg-surface-850'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold text-white"
                    style={{ backgroundColor: sdg.color }}
                  >
                    {sdg.id}
                  </div>
                  <ProgressRing value={sdg.progress} color={sdg.color} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-white">
                  {sdg.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                  {sdg.description}
                </p>
                <div className="mt-4 flex items-center gap-2 border-t border-white/5 pt-3 font-mono text-xs">
                  {sdg.progress >= 60 ? (
                    <TrendingUp size={13} className="text-leaf-400" />
                  ) : (
                    <MinusCircle size={13} className="text-amber2-400" />
                  )}
                  <span className="text-slate-500">{sdg.metricLabel}:</span>
                  <span className={sdg.progress >= 60 ? 'text-leaf-400' : 'text-amber2-400'}>
                    {sdg.metricValue}
                  </span>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-slate-500">
          No goals match "{query}". Try a different keyword.
        </p>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/10 bg-surface-850 p-6 shadow-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
          >
            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-display text-xl font-bold text-white"
                style={{ backgroundColor: selected.color }}
              >
                {selected.id}
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white">{selected.title}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-slate-500">
                  {selected.metricLabel} · {selected.metricValue}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">{selected.description}</p>
            <div className="mt-5">
              <div className="flex justify-between font-mono text-xs text-slate-400">
                <span>Global progress index</span>
                <span className="font-bold text-white">{selected.progress}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ width: `${selected.progress}%`, backgroundColor: selected.color }}
                />
              </div>
            </div>
            <button
              onClick={() => setActive(null)}
              className="mt-6 w-full rounded-full bg-white/10 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
