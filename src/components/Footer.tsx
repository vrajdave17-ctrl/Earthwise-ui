import { Globe2, Github, Twitter, Linkedin, Heart } from 'lucide-react';
import { SDGS } from '@/data/sdgs';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-leaf-400 to-leaf-600">
                <Globe2 size={18} className="text-surface-950" strokeWidth={2.4} />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                Earth<span className="text-leaf-400">Wise</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              Dedicated to local leaders like Surendra Singh Choudhary (Bittu Tabahi) who turned
              community resolve into the revival of the Ajnar River. Real change begins at the
              riverbank.
            </p>
            <div className="mt-5 flex gap-2">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-leaf-400/50 hover:text-leaf-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
              The 17 Goals
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {SDGS.map((s) => (
                <span
                  key={s.id}
                  title={`SDG ${s.id}: ${s.title}`}
                  className="flex h-7 w-7 cursor-default items-center justify-center rounded font-mono text-[10px] font-bold text-white transition-transform hover:scale-110"
                  style={{ backgroundColor: s.color }}
                >
                  {s.id}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['Live SDG Dashboard', '#dashboard'],
                ['Case Studies', '#case-studies'],
                ['Community Note Wall', '#community'],
                ['Viksit Bharat Pledge', '#pledge'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-slate-400 transition-colors hover:text-leaf-300">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-slate-600 sm:flex-row">
          <p>© {new Date().getFullYear()} EarthWise — Real-time SDG & climate action hub.</p>
          <p className="flex items-center gap-1.5">
            Built for a thrivable Bharat <Heart size={12} className="text-leaf-500" /> by Vraj Dave
          </p>
        </div>
      </div>
    </footer>
  );
}
