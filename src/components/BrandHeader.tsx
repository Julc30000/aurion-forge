import { Cpu, Gauge, ShieldCheck } from 'lucide-react';
import { brand } from '../brand';

export function BrandHeader() {
  return (
    <header className="relative overflow-hidden bg-midnight text-white">
      <div className="pointer-events-none absolute inset-0 bg-aurion-grid bg-[size:34px_34px] opacity-70" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-electric/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-aurion-500/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <BrandMark />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-[0.18em] text-white">
                {brand.company}
              </span>
              <span className="rounded bg-electric/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-electric">
                Forge
              </span>
            </div>
            <p className="text-xs font-medium text-slate-400">{brand.division}</p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <span className="flex items-center gap-2">
            <Cpu size={15} className="text-electric" />
            {brand.agentModel}
          </span>
          <span className="flex items-center gap-2">
            <Gauge size={15} className="text-electric" />
            Studio Build 2026.2
          </span>
        </nav>

        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200">
          <ShieldCheck size={15} className="text-signal" />
          Governance-Gate aktiv
        </div>
      </div>
    </header>
  );
}

function BrandMark() {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-aurion-500 to-electric shadow-brand">
      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
        <path d="M16 5l9 21h-5l-1.4-3.5h-5.2L12 26H7z" fill="#081320" />
      </svg>
    </span>
  );
}
