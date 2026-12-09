import { useEffect, useState } from 'react';
import { Globe2, Menu, X, ArrowRight } from 'lucide-react';

const LINKS = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Community', href: '#community' },
  { label: 'Pledge', href: '#pledge' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-surface-950/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-leaf-400 to-leaf-600 shadow-glow">
            <Globe2 size={18} className="text-surface-950" strokeWidth={2.4} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Earth<span className="text-leaf-400">Wise</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#pledge"
            className="ml-3 inline-flex items-center gap-2 rounded-full bg-leaf-400 px-4 py-2 text-sm font-semibold text-surface-950 transition-all hover:bg-leaf-300 hover:shadow-glow"
          >
            Take the Pledge
            <ArrowRight size={14} />
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-surface-950/95 px-4 py-3 backdrop-blur-xl md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#pledge"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-leaf-400 px-4 py-2.5 text-center text-sm font-semibold text-surface-950"
          >
            Take the Pledge
          </a>
        </div>
      )}
    </header>
  );
}
