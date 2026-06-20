import { useState } from 'react';
import { BrandHeader } from './components/BrandHeader';
import { InsightPanel } from './components/InsightPanel';
import { PhoneFrame } from './components/PhoneFrame';
import { ShopfloorApp } from './components/ShopfloorApp';
import { brand } from './brand';
import { seedReports } from './data/shopfloor';
import type { ProblemReport, ReportStatus } from './types';

const statusCycle: ReportStatus[] = ['Offen', 'In Bearbeitung', 'Erledigt'];

export function App() {
  const [reports, setReports] = useState<ProblemReport[]>(seedReports);

  function addReport(data: Omit<ProblemReport, 'id' | 'status' | 'createdAt'>) {
    setReports((current) => [
      {
        ...data,
        id: `r-${Date.now()}`,
        status: 'Offen',
        createdAt: Date.now(),
      },
      ...current,
    ]);
  }

  function cycleStatus(id: string) {
    setReports((current) =>
      current.map((r) =>
        r.id === id
          ? { ...r, status: statusCycle[(statusCycle.indexOf(r.status) + 1) % statusCycle.length] }
          : r,
      ),
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F8FA] text-ink">
      <BrandHeader />

      <section className="mx-auto grid max-w-5xl items-start gap-10 px-5 py-10 lg:grid-cols-[1fr_390px] lg:px-8">
        <div className="order-2 lg:order-1">
          <InsightPanel reports={reports} />
        </div>
        <div className="order-1 lg:order-2">
          <PhoneFrame title={brand.product}>
            <ShopfloorApp reports={reports} onAdd={addReport} onCycleStatus={cycleStatus} />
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
