import { useState } from 'react';
import {
  MapPin,
  Calendar,
  Quote,
  AlertTriangle,
  Wrench,
  Flag,
  Award,
  Lightbulb,
  Leaf,
  ChevronDown,
} from 'lucide-react';
import { CASE_STUDIES } from '@/data/caseStudies';
import type { CaseStudy } from '@/data/caseStudies';
import { SdgBadge, SectionHeading, Reveal } from '@/components/ui';

function CaseCard({ cs, onOpen }: { cs: CaseStudy; onOpen: () => void }) {
  return (
    <Reveal>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface-900/70 transition-all duration-300 hover:border-white/25 hover:shadow-card">
        <div
          className="relative h-28 overflow-hidden"
          style={{
            background: `linear-gradient(120deg, rgba(28,175,104,0.25), rgba(43,143,212,0.15)), radial-gradient(circle at 20% 50%, ${cs.sdgs[0] ? `rgba(${'#0a121d'} ,0) ` : ''}, transparent), #0e1826`,
          }}
        >
          <div
            className="absolute -right-8 -top-10 h-40 w-40 rounded-full opacity-25 blur-2xl"
            style={{
              backgroundColor: cs.id.includes('01')
                ? '#26bde2'
                : cs.id.includes('02')
                  ? '#0a97d9'
                  : '#56c02b',
            }}
          />
          <div className="relative flex h-full flex-col justify-between p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold tracking-wider text-white/80">
                {cs.caseNumber}
              </span>
              <div className="flex gap-1.5">
                {cs.sdgs.slice(0, 3).map((id) => (
                  <SdgBadge key={id} id={id} />
                ))}
              </div>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
              {cs.categoryLabel}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-semibold leading-snug text-white">
            {cs.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-400">{cs.subtitle}</p>

          <div className="mt-4 flex items-center gap-3 border-t border-white/5 pt-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-leaf-400/40 bg-leaf-400/15 font-mono text-xs font-bold text-leaf-300">
              {cs.protagonist.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{cs.protagonist.alias}</p>
              <p className="truncate text-xs text-slate-500">{cs.protagonist.role}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {cs.metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="rounded-xl bg-white/5 px-3 py-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {m.label}
                </p>
                <p className="mt-0.5 font-display text-base font-semibold text-leaf-300">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={onOpen}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-leaf-400/40 bg-leaf-400/10 py-2.5 text-sm font-semibold text-leaf-300 transition-all hover:bg-leaf-400 hover:text-surface-950"
          >
            Read the full story
          </button>
        </div>
      </article>
    </Reveal>
  );
}

function CaseModal({ cs, onClose }: { cs: CaseStudy; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="mx-auto my-8 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-surface-900 shadow-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
      >
        <div className="border-b border-white/10 bg-surface-850 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs font-bold tracking-widest text-leaf-300">
              {cs.caseNumber} · {cs.categoryLabel}
            </span>
            <div className="flex gap-1.5">
              {cs.sdgs.map((id) => (
                <SdgBadge key={id} id={id} />
              ))}
            </div>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
            {cs.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">{cs.subtitle}</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} /> {cs.locationName}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} /> Since {cs.startDate}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-leaf-400/40 bg-leaf-400/15 font-mono text-sm font-bold text-leaf-300">
              {cs.protagonist.initials}
            </span>
            <div>
              <p className="font-display font-semibold text-white">
                {cs.protagonist.name}{' '}
                <span className="text-slate-500">— "{cs.protagonist.alias}"</span>
              </p>
              <p className="text-xs text-slate-500">
                {cs.protagonist.role} · {cs.protagonist.location}
              </p>
              <p className="mt-3 border-l-2 border-leaf-400/50 pl-3 text-sm italic leading-relaxed text-slate-300">
                {cs.summary}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {cs.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-white/10 bg-surface-850 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {m.label}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">{m.value}</p>
                <p className="mt-1 text-[11px] leading-snug text-slate-500">{m.subtext}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
              <h4 className="flex items-center gap-2 font-display text-base font-semibold text-red-300">
                <AlertTriangle size={16} /> The Crisis — {cs.crisis.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {cs.crisis.description}
              </p>
              <ul className="mt-3 space-y-2">
                {cs.crisis.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2 text-xs leading-relaxed text-slate-400">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-red-400" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-leaf-400/25 bg-leaf-400/5 p-5">
              <h4 className="flex items-center gap-2 font-display text-base font-semibold text-leaf-300">
                <Wrench size={16} /> The Intervention — {cs.intervention.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {cs.intervention.description}
              </p>
              <ul className="mt-3 space-y-2">
                {cs.intervention.methods.map((b, i) => (
                  <li key={i} className="flex gap-2 text-xs leading-relaxed text-slate-400">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-leaf-400" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <h4 className="flex items-center gap-2 font-display text-base font-semibold text-white">
              <Flag size={16} className="text-sky2-400" /> Milestones
            </h4>
            <ol className="relative mt-4 space-y-5 border-l border-white/10 pl-6">
              {cs.milestones.map((m, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[31px] top-1 flex h-2.5 w-2.5 rounded-full bg-sky2-400 ring-4 ring-surface-900" />
                  <p className="font-mono text-[11px] uppercase tracking-wider text-sky2-300">
                    {m.date}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{m.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{m.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-amber2-400/25 bg-amber2-400/5 p-5">
              <h4 className="flex items-center gap-2 font-display text-base font-semibold text-amber2-400">
                <Award size={16} /> Global Recognition
              </h4>
              <div className="mt-3 space-y-3">
                {cs.recognition.map((r, i) => (
                  <div key={i} className="rounded-xl bg-white/5 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-white">{r.organization}</p>
                      <span className="shrink-0 rounded-full border border-amber2-400/40 px-2 py-0.5 font-mono text-[10px] font-bold text-amber2-400">
                        {r.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{r.leader}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{r.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-surface-850 p-5">
              <h4 className="flex items-center gap-2 font-display text-base font-semibold text-white">
                <Lightbulb size={16} className="text-leaf-400" /> Policy & Civic Takeaways
              </h4>
              <div className="mt-3 space-y-3">
                {cs.learnings.map((l, i) => (
                  <div key={i}>
                    <p className="text-sm font-semibold text-leaf-300">{l.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{l.takeaway}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-leaf-400/25 bg-gradient-to-r from-leaf-400/10 to-transparent p-5 sm:flex-row sm:justify-between">
            <p className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <Leaf size={16} className="text-leaf-400" />
              Inspired by this story? Take action in your own neighborhood.
            </p>
            <button className="shrink-0 rounded-full bg-leaf-400 px-5 py-2.5 text-sm font-semibold text-surface-950 transition-all hover:bg-leaf-300 hover:shadow-glow">
              {cs.actionCta} (+{cs.ecoCredits} EcoCredits)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudies() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = CASE_STUDIES.find((c) => c.id === openId) ?? null;

  return (
    <section id="case-studies" className="relative bg-surface-900/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            kicker="Empirical Case Studies"
            title="Proof that one citizen can change everything"
            description="Deeply documented grassroots case studies — from the Ajnar River reclamation to the Molai Forest — distilled into replicable civic playbooks."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((cs) => (
            <CaseCard key={cs.id} cs={cs} onOpen={() => setOpenId(cs.id)} />
          ))}
        </div>
      </div>

      {open && <CaseModal cs={open} onClose={() => setOpenId(null)} />}
    </section>
  );
}
