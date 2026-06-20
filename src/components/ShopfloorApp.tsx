import { useState } from 'react';
import {
  AlertTriangle,
  Boxes,
  Camera,
  CheckCircle2,
  ClipboardList,
  FileQuestion,
  HardHat,
  PlusCircle,
  Send,
  Wrench,
} from 'lucide-react';
import type { Priority, ProblemReport, ReportStatus } from '../types';
import { categories, priorities, stations } from '../data/shopfloor';

interface ShopfloorAppProps {
  reports: ProblemReport[];
  onAdd: (data: Omit<ProblemReport, 'id' | 'status' | 'createdAt'>) => void;
  onCycleStatus: (id: string) => void;
}

type Tab = 'melden' | 'meldungen';

export function ShopfloorApp({ reports, onAdd, onCycleStatus }: ShopfloorAppProps) {
  const [tab, setTab] = useState<Tab>('melden');
  const [category, setCategory] = useState<string>(categories[0]);
  const [station, setStation] = useState<string>(stations[0]);
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('Mittel');
  const [photo, setPhoto] = useState(false);
  const [toast, setToast] = useState('');

  const openCount = reports.filter((r) => r.status === 'Offen').length;

  function submit() {
    if (!description.trim()) {
      setToast('Bitte kurz beschreiben, was los ist.');
      window.setTimeout(() => setToast(''), 2200);
      return;
    }
    onAdd({ category, station, description: description.trim(), priority, photo });
    setDescription('');
    setPhoto(false);
    setPriority('Mittel');
    setTab('meldungen');
    setToast('Meldung erfasst – Team ist informiert.');
    window.setTimeout(() => setToast(''), 2600);
  }

  return (
    <div className="space-y-4">
      {/* tabs */}
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/70 p-1 text-sm font-semibold">
        <button
          type="button"
          onClick={() => setTab('melden')}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 transition ${
            tab === 'melden' ? 'bg-white text-ink shadow-sm' : 'text-slate-500'
          }`}
        >
          <PlusCircle size={16} /> Melden
        </button>
        <button
          type="button"
          onClick={() => setTab('meldungen')}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 transition ${
            tab === 'meldungen' ? 'bg-white text-ink shadow-sm' : 'text-slate-500'
          }`}
        >
          <ClipboardList size={16} /> Meldungen
          {openCount > 0 && (
            <span className="rounded-full bg-gold/20 px-1.5 text-[11px] font-bold text-gold">
              {openCount}
            </span>
          )}
        </button>
      </div>

      {/* subtle POC hint */}
      <p className="text-center text-[11px] font-medium text-slate-400">
        Proof of Concept · Demo-Daten, keine Speicherung
      </p>

      {tab === 'melden' ? (
        <div className="space-y-4">
          <Field label="Kategorie">
            <div className="grid grid-cols-1 gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition ${
                    category === c
                      ? 'border-aurion-500 bg-aurion-50 text-aurion-700'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <CategoryIcon category={c} />
                  {c}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Linie / Station">
            <select
              value={station}
              onChange={(e) => setStation(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-aurion-500 focus:ring-4 focus:ring-aurion-100"
            >
              {stations.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Was ist passiert?">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Kurz beschreiben, z. B. „Dichtungsgummi fehlt am Regalplatz 3“"
              className="min-h-24 w-full resize-none rounded-lg border border-slate-300 bg-white p-3 text-sm leading-6 outline-none focus:border-aurion-500 focus:ring-4 focus:ring-aurion-100"
            />
          </Field>

          <Field label="Priorität">
            <div className="grid grid-cols-4 gap-1.5">
              {priorities.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`rounded-lg border px-1 py-2 text-xs font-bold transition ${
                    priority === p
                      ? `${priorityActive(p)}`
                      : 'border-slate-200 bg-white text-slate-500'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </Field>

          <button
            type="button"
            onClick={() => setPhoto((v) => !v)}
            className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
              photo ? 'border-signal bg-signal/10 text-signal' : 'border-dashed border-slate-300 bg-white text-slate-500'
            }`}
          >
            <Camera size={16} />
            {photo ? 'Foto angehängt' : 'Foto hinzufügen (optional)'}
          </button>

          <button
            type="button"
            onClick={submit}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-aurion-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-aurion-700"
          >
            <Send size={17} /> Meldung absenden
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-400">
              Noch keine Meldungen.
            </p>
          )}
          {reports.map((r) => (
            <article key={r.id} className="rounded-xl border border-slate-200 bg-white p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <CategoryIcon category={r.category} />
                  {r.category}
                </div>
                <PriorityBadge priority={r.priority} />
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{r.description}</p>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-500">
                  {r.station} · {relativeTime(r.createdAt)}
                  {r.photo ? ' · 📷' : ''}
                </span>
                <button
                  type="button"
                  onClick={() => onCycleStatus(r.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${statusClass(r.status)}`}
                  title="Status weiterschalten"
                >
                  {r.status}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {toast && (
        <div className="sticky bottom-0 flex items-center gap-2 rounded-lg bg-ink px-3 py-2.5 text-sm font-medium text-white shadow-brand">
          <CheckCircle2 size={16} className="text-signal" />
          {toast}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-500">
        {label}
      </span>
      {children}
    </label>
  );
}

function CategoryIcon({ category }: { category: string }) {
  const size = 16;
  if (category === 'Material fehlt') return <Boxes size={size} className="text-aurion-600" />;
  if (category === 'Qualitätsauffälligkeit')
    return <AlertTriangle size={size} className="text-gold" />;
  if (category === 'Maschine / Anlage') return <Wrench size={size} className="text-slate-600" />;
  if (category === 'Arbeitssicherheit') return <HardHat size={size} className="text-rose-500" />;
  return <FileQuestion size={size} className="text-slate-500" />;
}

function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${priorityActive(priority)}`}>
      {priority}
    </span>
  );
}

function priorityActive(p: Priority): string {
  if (p === 'Kritisch') return 'border border-rose-300 bg-rose-50 text-rose-600';
  if (p === 'Hoch') return 'border border-gold/40 bg-gold/15 text-gold';
  if (p === 'Mittel') return 'border border-aurion-500 bg-aurion-50 text-aurion-700';
  return 'border border-slate-300 bg-slate-50 text-slate-500';
}

function statusClass(status: ReportStatus): string {
  if (status === 'Erledigt') return 'bg-signal/15 text-signal';
  if (status === 'In Bearbeitung') return 'bg-aurion-100 text-aurion-700';
  return 'bg-gold/20 text-gold';
}

function relativeTime(ts: number): string {
  const min = Math.round((Date.now() - ts) / 60_000);
  if (min < 1) return 'gerade eben';
  if (min < 60) return `vor ${min} min`;
  const h = Math.floor(min / 60);
  return `vor ${h} h`;
}
