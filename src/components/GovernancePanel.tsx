import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  Circle,
  FileClock,
  Lock,
  ScrollText,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { ComplianceCheck, ComplianceStatus, ReviewerRole } from '../types';

interface GovernancePanelProps {
  featureName: string;
  confidence: number;
}

const maturityStages = [
  'Konzept',
  'Klickbarer Prototyp',
  'Fachliche Validierung',
  'Sicherheitsfreigabe',
  'Serienreif',
];
const currentStageIndex = 1; // AI agent output lands here by design

const baseChecks: ComplianceCheck[] = [
  {
    id: 'aiact',
    label: 'KI-Kennzeichnung & Transparenz',
    standard: 'EU AI Act',
    status: 'pass',
    note: 'Artefakt sichtbar als KI-generiert markiert.',
  },
  {
    id: 'gdpr',
    label: 'Datenschutz & Datenminimierung',
    standard: 'DSGVO',
    status: 'review',
    note: 'Datenflüsse des Features noch nicht bewertet.',
  },
  {
    id: 'iso26262',
    label: 'Funktionale Sicherheit',
    standard: 'ISO 26262',
    status: 'open',
    note: 'ASIL-Einstufung & Safety-Case ausstehend.',
  },
  {
    id: 'iso21434',
    label: 'Cybersecurity Engineering',
    standard: 'ISO/SAE 21434',
    status: 'open',
    note: 'Threat-Analyse (TARA) noch nicht durchgeführt.',
  },
  {
    id: 'bias',
    label: 'Fairness & Halluzinations-Check',
    standard: 'Interne KI-Richtlinie',
    status: 'review',
    note: 'Fachliche Annahmen sind Mock-Logik — manuell prüfen.',
  },
];

const reviewers: ReviewerRole[] = [
  { id: 'product', role: 'Fachbereich / Product Owner', owner: 'Digital Cockpit', mandatory: true },
  { id: 'safety', role: 'Funktionale Sicherheit', owner: 'Safety & Homologation', mandatory: true },
  { id: 'engineering', role: 'Engineering Lead', owner: 'Platform Software', mandatory: true },
];

export function GovernancePanel({ featureName, confidence }: GovernancePanelProps) {
  const [approved, setApproved] = useState<Record<string, boolean>>({});
  const [log, setLog] = useState<Array<{ time: string; text: string }>>([
    { time: stamp(), text: `FORGE-Agent hat Prototyp „${featureName}“ erzeugt (Confidence ${confidence}%).` },
  ]);

  const approvedCount = reviewers.filter((r) => approved[r.id]).length;
  const allApproved = approvedCount === reviewers.length;

  const checks = useMemo<ComplianceCheck[]>(() => {
    if (!allApproved) return baseChecks;
    return baseChecks.map((c) =>
      c.status === 'review' ? { ...c, status: 'pass', note: `${c.note} → im Review bestätigt.` } : c,
    );
  }, [allApproved]);

  function toggleReviewer(r: ReviewerRole) {
    setApproved((prev) => {
      const next = { ...prev, [r.id]: !prev[r.id] };
      return next;
    });
    setLog((prev) => [
      {
        time: stamp(),
        text: approved[r.id]
          ? `Freigabe zurückgezogen: ${r.role}.`
          : `Freigabe erteilt: ${r.role} (${r.owner}).`,
      },
      ...prev,
    ]);
  }

  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-graphite px-5 py-4 text-white">
        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="text-electric" />
          <div>
            <h2 className="text-lg font-semibold">Governance &amp; Compliance Layer</h2>
            <p className="text-xs text-slate-300">Human-in-the-loop · Audit-ready · EU AI Act</p>
          </div>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            allApproved ? 'bg-signal/20 text-signal' : 'bg-gold/20 text-gold'
          }`}
        >
          {allApproved ? 'Freigabe vollständig' : `Freigabe ${approvedCount}/${reviewers.length}`}
        </span>
      </div>

      <div className="space-y-5 p-5">
        {/* KI-generated banner */}
        <div className="flex items-start gap-3 rounded-md border border-gold/40 bg-gold/10 p-4">
          <Sparkles size={20} className="mt-0.5 shrink-0 text-gold" />
          <div>
            <p className="font-semibold text-ink">KI-generiertes Artefakt — nicht für Serie freigegeben</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Oberfläche und Fachlogik wurden vom LLM-Agenten erzeugt und sind Mock-Daten.
              Verbindlich erst nach Validierung und Sicherheitsfreigabe.
            </p>
          </div>
        </div>

        {/* Maturity gate */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">Reifegrad-Gate</p>
          <ol className="flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-1.5">
            {maturityStages.map((stage, index) => {
              const reached =
                index < currentStageIndex || (index === currentStageIndex);
              const unlockedByReview = index === currentStageIndex + 1 && allApproved;
              const isCurrent = index === currentStageIndex && !allApproved;
              const isActiveNext = unlockedByReview;
              return (
                <li
                  key={stage}
                  className={`flex flex-1 items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold ${
                    isActiveNext
                      ? 'border-signal bg-signal/10 text-signal'
                      : isCurrent
                        ? 'border-aurion-500 bg-aurion-50 text-aurion-700'
                        : reached
                          ? 'border-slate-200 bg-slate-50 text-slate-600'
                          : 'border-dashed border-slate-200 bg-white text-slate-400'
                  }`}
                >
                  {reached ? (
                    <CheckCircle2 size={14} />
                  ) : isActiveNext ? (
                    <BadgeCheck size={14} />
                  ) : (
                    <Lock size={13} />
                  )}
                  {stage}
                </li>
              );
            })}
          </ol>
        </div>

        {/* Compliance checklist */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Compliance-Checks
          </p>
          <ul className="space-y-2">
            {checks.map((check) => (
              <li
                key={check.id}
                className="flex items-start gap-3 rounded-md border border-slate-200 p-3"
              >
                <StatusIcon status={check.status} />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-ink">{check.label}</p>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                      {check.standard}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm leading-6 text-slate-600">{check.note}</p>
                </div>
                <StatusLabel status={check.status} />
              </li>
            ))}
          </ul>
        </div>

        {/* Human-in-the-loop approvals */}
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Human-in-the-loop Freigabe
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {reviewers.map((r) => {
              const ok = approved[r.id];
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => toggleReviewer(r)}
                  aria-pressed={ok}
                  className={`flex flex-col items-start gap-1 rounded-md border p-3 text-left transition ${
                    ok
                      ? 'border-signal bg-signal/10'
                      : 'border-slate-200 bg-white hover:border-aurion-500 hover:bg-aurion-50'
                  }`}
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                    {ok ? (
                      <CheckCircle2 size={16} className="text-signal" />
                    ) : (
                      <Circle size={16} className="text-slate-400" />
                    )}
                    {r.role}
                  </span>
                  <span className="text-xs text-slate-500">{r.owner}</span>
                  <span
                    className={`mt-1 text-[11px] font-bold uppercase tracking-wide ${
                      ok ? 'text-signal' : 'text-slate-400'
                    }`}
                  >
                    {ok ? 'Freigegeben' : 'Freigabe ausstehend'}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className={`mt-3 flex items-center gap-3 rounded-md border p-3 text-sm font-semibold ${
              allApproved
                ? 'border-signal/40 bg-signal/10 text-signal'
                : 'border-slate-200 bg-slate-50 text-slate-500'
            }`}
          >
            {allApproved ? <BadgeCheck size={18} /> : <Lock size={16} />}
            {allApproved
              ? 'Gate freigegeben → Übergabe an „Fachliche Validierung“ möglich.'
              : 'Stufenübergang gesperrt, bis alle Pflicht-Freigaben vorliegen.'}
          </div>
        </div>

        {/* Audit trail */}
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <ScrollText size={14} /> Audit-Trail
          </p>
          <ul className="space-y-2 rounded-md border border-slate-200 bg-[#FBFCFD] p-3">
            {log.slice(0, 5).map((entry, i) => (
              <li key={`${entry.time}-${i}`} className="flex items-start gap-2 text-sm">
                <FileClock size={15} className="mt-0.5 shrink-0 text-slate-400" />
                <span className="text-slate-600">
                  <span className="font-bold text-slate-500">{entry.time}</span> · {entry.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function StatusIcon({ status }: { status: ComplianceStatus }) {
  if (status === 'pass') return <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-signal" />;
  if (status === 'review')
    return <AlertTriangle size={18} className="mt-0.5 shrink-0 text-gold" />;
  return <Circle size={18} className="mt-0.5 shrink-0 text-slate-300" />;
}

function StatusLabel({ status }: { status: ComplianceStatus }) {
  const map: Record<ComplianceStatus, { text: string; cls: string }> = {
    pass: { text: 'erfüllt', cls: 'bg-signal/15 text-signal' },
    review: { text: 'in Prüfung', cls: 'bg-gold/15 text-gold' },
    open: { text: 'offen', cls: 'bg-slate-100 text-slate-500' },
  };
  const { text, cls } = map[status];
  return (
    <span className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${cls}`}>
      {text}
    </span>
  );
}

function stamp(): string {
  return new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}
