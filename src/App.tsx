import { useState } from 'react';
import { BrandHeader } from './components/BrandHeader';
import { InsightPanel } from './components/InsightPanel';
import { PhoneFrame } from './components/PhoneFrame';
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
    <main className="min-h-screen bg-[#F6F8FA] text-ink">
      <BrandHeader />

      <section className="mx-auto grid max-w-5xl items-start gap-10 px-5 py-10 lg:grid-cols-[1fr_390px] lg:px-8">
        <div className="order-2 lg:order-1">
          <InsightPanel observations={observations} />
        </div>
        <div className="order-1 lg:order-2">
          <PhoneFrame title={brand.product}>
            <TestDriveApp
              observations={observations}
              onAdd={addObservation}
              onCycleStatus={cycleStatus}
            />
          </PhoneFrame>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-6 text-xs text-slate-500 lg:px-8">
          <p className="font-semibold text-slate-600">
            {brand.companyLong} · {brand.product} — {brand.agentNote}
          </p>
          <p>{brand.disclaimer}</p>
        </div>
      </footer>
    </main>
  );
}
