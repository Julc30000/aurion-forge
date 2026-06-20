import { FlaskConical, ShieldCheck } from 'lucide-react';
import { brand } from '../brand';

export function BrandHeader() {
  return (
    <header className="relative overflow-hidden bg-midnight text-white">
      <div className="pointer-events-none absolute inset-0 bg-aurion-grid bg-[size:34px_34px] opacity-70" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-electric/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-aurion-500/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-5xl flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <BrandMark />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-[0.18em] text-white">
                {brand.company}
              </span>
              <span className="rounded bg-electric/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-electric">
                Erprobung
              </span>
            </div>
            <p className="text-xs font-medium text-slate-400">{brand.division}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200">
          <ShieldCheck size={15} className="text-signal" />
          {brand.agentNote}
        </div>
      </div>
    </header>
  );
}

function BrandMark() {
  return (
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-aurion-500 to-electric shadow-brand">
      <FlaskConical size={22} className="text-[#081320]" />
    </span>
  );
}
