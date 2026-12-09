import { useState } from 'react';
import { ShieldCheck, Award, RotateCcw, Copy, Check, Download } from 'lucide-react';
import { SectionHeading, Reveal } from '@/components/ui';

const PANCH_PRAN = [
  {
    id: 1,
    title: 'Goal of a Developed India',
    desc: 'Dedicate every citizen effort toward a fully developed, self-reliant, environmentally conscious nation by 2047.',
  },
  {
    id: 2,
    title: 'Freedom from Colonial Mindset',
    desc: 'Root civic pride in indigenous wisdom — including the reverence for rivers, forests, and sacred ecologies.',
  },
  {
    id: 3,
    title: 'Conservation of Environmental Heritage',
    desc: 'Treat rivers not as waste sinks but as sacred natural arteries; eliminate single-use plastics in daily life.',
  },
  {
    id: 4,
    title: 'Unity & Solidarity of Citizens',
    desc: 'Act not as isolated spectators but as one community — every cleanup, plantation, and survey done together.',
  },
  {
    id: 5,
    title: 'Duty & Civic Responsibility of Citizens',
    desc: 'Perform duties as actively as claiming rights — RTIs, social audits, and public hearings as civic habit.',
  },
];

export function Pledge() {
  const [selected, setSelected] = useState<number[]>([]);
  const [name, setName] = useState('');
  const [pledged, setPledged] = useState(false);

  const toggle = (id: number) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const commit = () => {
    if (selected.length === 0 || !name.trim()) return;
    setPledged(true);
  };

  const copyPledge = () => {
    const text = `I, ${name.trim()}, pledge to uphold the ${selected.length} Panch Pran commitments of Mission Viksit Bharat @ 2047 through EarthWise.`;
    navigator.clipboard?.writeText(text);
  };

  return (
    <section id="pledge" className="relative overflow-hidden bg-surface-900/40 py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-leaf-500/10 blur-[120px]" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker="Viksit Bharat 2047"
            title="Mission Viksit Bharat @ 2047: Panch Pran Citizen Pledge"
            description="Take the national citizen pledge encompassing the 5 Guiding Commitments (Panch Pran) and obtain your official verifiable digital certificate."
          />
        </Reveal>

        {!pledged ? (
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Reveal delay={60}>
              <div className="flex flex-col gap-3">
                {PANCH_PRAN.map((p) => {
                  const active = selected.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => toggle(p.id)}
                      className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
                        active
                          ? 'border-leaf-400/60 bg-leaf-400/10 shadow-glow'
                          : 'border-white/10 bg-surface-900/70 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors ${
                            active
                              ? 'bg-leaf-400 text-surface-950'
                              : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {p.id}
                        </span>
                        <p className="font-display text-sm font-semibold text-white">{p.title}</p>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">{p.desc}</p>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="flex h-full flex-col justify-center rounded-2xl border border-white/10 bg-surface-900/70 p-6 sm:p-8">
                <ShieldCheck size={32} className="text-leaf-400" />
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-slate-500">
                  Selected commitments · {selected.length} of 5
                </p>
                <div className="mt-2 flex gap-1.5">
                  {PANCH_PRAN.map((p) => (
                    <span
                      key={p.id}
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                        selected.includes(p.id) ? 'bg-leaf-400' : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-6 font-display text-lg font-semibold text-white">
                  National Pledge Completion Reward
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  +50 EcoCredits and your official verifiable digital Certificate of Commitment,
                  inscribed with your name and the Panch Pran you selected.
                </p>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-6 w-full rounded-xl border border-white/10 bg-surface-850 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-leaf-400/50 focus:outline-none"
                />
                <button
                  onClick={commit}
                  disabled={selected.length === 0 || !name.trim()}
                  className="mt-4 w-full rounded-full bg-leaf-400 py-3 text-sm font-semibold text-surface-950 transition-all hover:bg-leaf-300 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Take National Pledge →
                </button>
              </div>
            </Reveal>
          </div>
        ) : (
          <Reveal>
            <div className="relative mx-auto mt-12 max-w-xl overflow-hidden rounded-3xl border-2 border-amber2-400/40 bg-gradient-to-b from-surface-850 to-surface-900 p-8 text-center shadow-card sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber2-400/15 blur-3xl" />
              <Award size={44} className="mx-auto text-amber2-400" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
                Panch Pran National Citizen Registry · EarthWise
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                National Pledge Certificate
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                This certifies that the pledge has been formally registered.
              </p>
              <p className="mt-6 border-y border-dashed border-white/15 py-5 font-display text-xl font-semibold text-amber2-400">
                {name.trim()}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Committed to {selected.length} of 5 Panch Pran —{' '}
                {PANCH_PRAN.filter((p) => selected.includes(p.id))
                  .map((p) => p.title)
                  .join(' · ')}
              </p>
              <p className="mt-4 font-mono text-xs font-bold text-leaf-300">
                Certificate Verified · +50 EcoCredits
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  onClick={copyPledge}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Copy size={15} /> Copy Pledge Statement
                </button>
                <button
                  onClick={() => setPledged(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <RotateCcw size={15} /> Update or Retake Pledge
                </button>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
