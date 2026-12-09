import { useEffect, useState } from 'react';
import { ArrowRight, Activity, Users, Droplets, Sparkles } from 'lucide-react';
import { SDGS } from '@/data/sdgs';

const TICKER_ITEMS = [
  '28+ tons extracted from the Ajnar River',
  '1,360-acre Molai Forest planted by one man',
  '20,000+ tons of plastic cleared at Versova Beach',
  '80 Olive Ridley hatchlings returned to the Arabian Sea',
  '1,500+ volunteers mobilized across two states',
  'UN Champion of the Earth — Afroz Shah',
  'Padma Shri — Jadav Payeng, Forest Man of India',
];

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return (
    <span>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-leaf-500/15 blur-[120px]" />
        <div className="absolute right-[-200px] top-40 h-[420px] w-[420px] rounded-full bg-sky2-500/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, black 30%, transparent 75%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-leaf-400/30 bg-leaf-400/10 px-4 py-1.5 text-xs font-semibold text-leaf-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf-400" />
            </span>
            Live SDG intelligence for everyday citizens
          </div>

          <h1
            className="animate-fade-up mt-7 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]"
            style={{ animationDelay: '80ms' }}
          >
            Real-time data.
            <br />
            <span className="bg-gradient-to-r from-leaf-300 via-leaf-400 to-sky2-400 bg-clip-text text-transparent">
              Grassroots action.
            </span>
          </h1>

          <p
            className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400"
            style={{ animationDelay: '160ms' }}
          >
            EarthWise turns the 17 UN Sustainable Development Goals into tangible, measurable
            everyday actions anyone can track and execute — from river revival to neighborhood
            solar co-ops.
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href="#dashboard"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-leaf-400 px-7 py-3.5 text-sm font-semibold text-surface-950 transition-all hover:bg-leaf-300 hover:shadow-glow sm:w-auto"
            >
              Explore the Live Dashboard
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#community"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              <Sparkles size={16} className="text-amber2-400" />
              Share Your Civic Action
            </a>
          </div>

          <dl
            className="animate-fade-up mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-6"
            style={{ animationDelay: '320ms' }}
          >
            {[
              { icon: Activity, label: 'Goals tracked live', value: <CountUp target={17} /> },
              { icon: Users, label: 'Volunteers mobilized', value: <CountUp target={1500} suffix="+" /> },
              { icon: Droplets, label: 'Tons of waste removed', value: <CountUp target={48} suffix="k+" /> },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <Icon size={18} className="text-leaf-400" />
                <dd className="font-display text-2xl font-semibold text-white sm:text-3xl">{value}</dd>
                <dt className="text-center text-xs font-medium text-slate-500">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="relative border-y border-white/8 bg-surface-900/60 py-3 backdrop-blur">
        <div className="flex overflow-hidden">
          <div className="animate-ticker flex shrink-0 items-center gap-10 whitespace-nowrap px-5">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-3 font-mono text-xs text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
