import { Clock, Gauge, Lightbulb, ListChecks, ShieldCheck, TriangleAlert } from 'lucide-react';
import type { TestObservation } from '../types';

interface InsightPanelProps {
  observations: TestObservation[];
}

export function InsightPanel({ observations }: InsightPanelProps) {
  const critical = observations.filter((o) => o.rating === 'Kritisch').length;
  const inAnalysis = observations.filter((o) => o.status === 'In Analyse').length;

  return (
    <div className="space-y-4">
      <div>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-aurion-600">
          Proof of Concept
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink md:text-4xl">
          Von der Teststrecke ins Logbuch – ohne Papier und Medienbruch
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Thomas erprobt Prototyp-Fahrzeuge und kennt jede Auffälligkeit. Mit einem
          LLM-Entwicklungsagenten wurde aus seiner Idee dieser klickbare Prototyp – ganz ohne
          Entwicklerteam.
        </p>
      </div>

      <div className="grid gap-2.5">
        <StoryRow
          icon={<TriangleAlert size={18} className="text-gold" />}
          title="Das Problem"
          text="Beobachtungen auf der Teststrecke landen auf Papier, Diktiergerät und in Köpfen – schwer auswertbar."
        />
        <StoryRow
          icon={<Lightbulb size={18} className="text-aurion-600" />}
          title="Die Idee"
          text="Manöver, Fahrzeug, Bedingungen und Bewertung direkt vor Ort strukturiert erfassen."
        />
        <StoryRow
          icon={<ListChecks size={18} className="text-signal" />}
          title="Der Wert"
          text="Auffälligkeiten sofort sichtbar, nachverfolgbar und für das Management zeigbar."
        />
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <Kpi icon={<TriangleAlert size={16} />} value={String(critical)} label="Kritisch" />
        <Kpi icon={<Clock size={16} />} value={String(inAnalysis)} label="In Analyse" />
        <Kpi icon={<Gauge size={16} />} value={String(observations.length)} label="Gesamt" />
      </div>

      <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-slate-400" />
        <span>
          <span className="font-semibold text-slate-700">Governance:</span> POC, noch nicht produktiv.
          Erprobungsdaten unterliegen Geheimhaltung – vor dem Einsatz bleiben Review, Datenschutz und
          Sicherheit entscheidend.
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
