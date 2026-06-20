import { Clock, Gauge, Lightbulb, ListChecks, ShieldCheck, TriangleAlert } from 'lucide-react';
import type { ProblemReport } from '../types';

interface InsightPanelProps {
  reports: ProblemReport[];
}

export function InsightPanel({ reports }: InsightPanelProps) {
  const open = reports.filter((r) => r.status === 'Offen').length;
  const inProgress = reports.filter((r) => r.status === 'In Bearbeitung').length;

  return (
    <div className="space-y-4">
      <div>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-aurion-600">
          Proof of Concept
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">
          Vom Shopfloor-Problem zur App – in Stunden statt Monaten
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Thomas kennt die kleinen Störungen am Band genau. Mit einem LLM-Entwicklungsagenten
          wurde aus seiner Idee dieser klickbare Prototyp – ganz ohne Entwicklerteam.
        </p>
      </div>

      <div className="grid gap-2.5">
        <StoryRow
          icon={<TriangleAlert size={18} className="text-gold" />}
          title="Das Problem"
          text="Fehlendes Material, Qualitätsauffälligkeiten, unklare Infos – einzeln klein, in Summe teuer."
        />
        <StoryRow
          icon={<Lightbulb size={18} className="text-aurion-600" />}
          title="Die Idee"
          text="Störungen direkt vor Ort am Smartphone erfassen, kategorisieren, auswerten."
        />
        <StoryRow
          icon={<ListChecks size={18} className="text-signal" />}
          title="Der Wert"
          text="Sichtbar, testbar, diskutierbar – statt monatelang im IT-Backlog zu warten."
        />
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <Kpi icon={<Gauge size={16} />} value={String(open)} label="Offen" />
        <Kpi icon={<Clock size={16} />} value={String(inProgress)} label="In Arbeit" />
        <Kpi icon={<ListChecks size={16} />} value={String(reports.length)} label="Gesamt" />
      </div>

      <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-slate-400" />
        <span>
          <span className="font-semibold text-slate-700">Governance:</span> POC, noch nicht produktiv.
          Vor dem Einsatz bleiben Review, Datenschutz und Sicherheit entscheidend.
        </span>
      </div>
    </div>
  );
}

function StoryRow({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="mt-0.5 text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </div>
  );
}

function Kpi({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 text-center">
      <span className="mx-auto mb-1 flex w-fit items-center justify-center text-aurion-600">
        {icon}
      </span>
      <p className="text-2xl font-semibold text-ink">{value}</p>
      <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{label}</p>
    </div>
  );
}
