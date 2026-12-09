import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { SDG_COLORS } from '@/data/sdgs';

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          el.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    const node = document.getElementById('reveal-anchor-' + String(delay));
    return () => el.disconnect();
  }, [delay]);
  return (
    <div
      ref={(node) => {
        if (node && !visible) {
          const io = new IntersectionObserver(
            (entries) => {
              if (entries[0].isIntersecting) {
                setVisible(true);
                io.disconnect();
              }
            },
            { threshold: 0.12 },
          );
          io.observe(node);
        }
      }}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function SdgBadge({ id, className = '' }: { id: number; className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white ${className}`}
      style={{ backgroundColor: SDG_COLORS[id] }}
    >
      SDG {id}
    </span>
  );
}

export function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-leaf-400">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-slate-400">{description}</p>}
    </div>
  );
}
