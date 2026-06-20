import { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { TestDriveApp } from './components/TestDriveApp';
import { brand } from './brand';
import { seedObservations } from './data/testdrive';
import type { ObsStatus, TestObservation } from './types';

const statusCycle: ObsStatus[] = ['Neu', 'In Analyse', 'Geklärt'];

export function App() {
  const [observations, setObservations] = useState<TestObservation[]>(seedObservations);

  function addObservation(data: Omit<TestObservation, 'id' | 'status' | 'createdAt'>) {
    setObservations((current) => [
      {
        ...data,
        id: `obs-${Date.now()}`,
        status: 'Neu',
        createdAt: Date.now(),
      },
      ...current,
    ]);
  }

  function cycleStatus(id: string) {
    setObservations((current) =>
      current.map((o) =>
        o.id === id
          ? { ...o, status: statusCycle[(statusCycle.indexOf(o.status) + 1) % statusCycle.length] }
          : o,
      ),
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-midnight via-[#0c2036] to-[#0a1626] px-4 py-6 sm:py-10">
      <div className="mx-auto w-full max-w-[460px]">
        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#F6F8FB] shadow-brand">
          {/* app header */}
          <div className="relative overflow-hidden bg-midnight px-5 pb-5 pt-5 text-white">
            <div className="pointer-events-none absolute inset-0 bg-aurion-grid bg-[size:30px_30px] opacity-60" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-electric/20 blur-3xl" />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-aurion-500 to-electric shadow-brand">
                  <FlaskConical size={19} className="text-[#081320]" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-electric">
                    {brand.company}
                  </p>
                  <h1 className="font-display text-lg font-semibold leading-tight">{brand.product}</h1>
                </div>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold tracking-wide text-slate-200">
                POC
              </span>
            </div>
          </div>

          {/* app body */}
          <div className="px-4 py-4">
            <TestDriveApp
              observations={observations}
              onAdd={addObservation}
              onCycleStatus={cycleStatus}
            />
          </div>
        </div>

        <p className="mt-4 text-center text-[11px] leading-5 text-slate-400">
          {brand.companyLong} · {brand.agentNote}
          <br />
          {brand.disclaimer}
        </p>
      </div>
    </main>
  );
}
