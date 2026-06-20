import { useState } from 'react';
import {
  BatteryCharging,
  Car,
  CheckCircle2,
  ClipboardList,
  Gauge,
  OctagonAlert,
  PlusCircle,
  Route,
  Send,
  Snowflake,
  Waypoints,
  Zap,
} from 'lucide-react';
import type { ObsStatus, Rating, TestObservation, Weather } from '../types';
import { maneuvers, ratings, vehicles, weatherOptions } from '../data/testdrive';

interface TestDriveAppProps {
  observations: TestObservation[];
  onAdd: (data: Omit<TestObservation, 'id' | 'status' | 'createdAt'>) => void;
  onCycleStatus: (id: string) => void;
}

type Tab = 'erfassen' | 'beobachtungen';

export function TestDriveApp({ observations, onAdd, onCycleStatus }: TestDriveAppProps) {
  const [tab, setTab] = useState<Tab>('erfassen');
  const [maneuver, setManeuver] = useState<string>(maneuvers[0]);
  const [vehicle, setVehicle] = useState<string>(vehicles[0]);
  const [weather, setWeather] = useState<Weather>('Trocken');
  const [speed, setSpeed] = useState(100);
  const [note, setNote] = useState('');
  const [rating, setRating] = useState<Rating>('i.O.');
  const [toast, setToast] = useState('');

  const openCount = observations.filter((o) => o.status !== 'Geklärt').length;

  function submit() {
    if (!note.trim()) {
      setToast('Bitte kurz beschreiben, was beobachtet wurde.');
      window.setTimeout(() => setToast(''), 2200);
      return;
    }
    onAdd({ maneuver, vehicle, weather, speed, note: note.trim(), rating });
    setNote('');
    setRating('i.O.');
    setTab('beobachtungen');
    setToast('Beobachtung erfasst – im Logbuch gespeichert.');
    window.setTimeout(() => setToast(''), 2600);
  }

  return (
    <div className="space-y-4">
      {/* active vehicle selector — top */}
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-aurion-50 text-aurion-600">
          <Car size={20} />
        </span>
        <label className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-wide text-slate-400">
            Aktiver Prototyp
          </span>
          <select
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full cursor-pointer truncate bg-transparent text-sm font-semibold text-ink outline-none"
          >
            {vehicles.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* tabs */}
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/70 p-1 text-sm font-semibold">
        <button
          type="button"
          onClick={() => setTab('erfassen')}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 transition ${
            tab === 'erfassen' ? 'bg-white text-ink shadow-sm' : 'text-slate-500'
          }`}
        >
          <PlusCircle size={16} /> Erfassen
        </button>
        <button
          type="button"
          onClick={() => setTab('beobachtungen')}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 transition ${
            tab === 'beobachtungen' ? 'bg-white text-ink shadow-sm' : 'text-slate-500'
          }`}
        >
          <ClipboardList size={16} /> Logbuch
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

      {tab === 'erfassen' ? (
        <div className="space-y-4">
          <Field label="Manöver">
            <div className="grid grid-cols-1 gap-2">
              {maneuvers.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setManeuver(m)}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition ${
                    maneuver === m
                      ? 'border-aurion-500 bg-aurion-50 text-aurion-700'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <ManeuverIcon maneuver={m} />
                  {m}
                </button>
              ))}
            </div>
          </Field>

          <Field label={`Geschwindigkeit · ${speed} km/h`}>
            <input
              type="range"
              min={0}
              max={250}
              step={5}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-aurion-600"
            />
          </Field>

          <Field label="Witterung">
            <div className="grid grid-cols-4 gap-1.5">
              {weatherOptions.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWeather(w)}
                  className={`rounded-lg border px-1 py-2 text-xs font-bold transition ${
                    weather === w
                      ? 'border-aurion-500 bg-aurion-50 text-aurion-700'
                      : 'border-slate-200 bg-white text-slate-500'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Beobachtung">
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Kurz beschreiben, z. B. „ABS-Regelung pulsiert leicht bei Nässe“"
              className="min-h-24 w-full resize-none rounded-lg border border-slate-300 bg-white p-3 text-sm leading-6 outline-none focus:border-aurion-500 focus:ring-4 focus:ring-aurion-100"
            />
          </Field>

          <Field label="Bewertung">
            <div className="grid grid-cols-3 gap-1.5">
              {ratings.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRating(r)}
                  className={`rounded-lg border px-1 py-2 text-xs font-bold transition ${
                    rating === r ? ratingActive(r) : 'border-slate-200 bg-white text-slate-500'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </Field>

          <button
            type="button"
            onClick={submit}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-aurion-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-aurion-700"
          >
            <Send size={17} /> Beobachtung speichern
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {observations.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-400">
              Noch keine Beobachtungen.
            </p>
          )}
          {observations.map((o) => (
            <article key={o.id} className="rounded-xl border border-slate-200 bg-white p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <ManeuverIcon maneuver={o.maneuver} />
                  {o.maneuver}
                </div>
                <RatingBadge rating={o.rating} />
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{o.note}</p>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-500">
                  {o.vehicle} · {o.weather}
                  {o.speed > 0 ? ` · ${o.speed} km/h` : ''} · {relativeTime(o.createdAt)}
                </span>
                <button
                  type="button"
                  onClick={() => onCycleStatus(o.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${statusClass(o.status)}`}
                  title="Status weiterschalten"
                >
                  {o.status}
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

function ManeuverIcon({ maneuver }: { maneuver: string }) {
  const size = 16;
  if (maneuver.startsWith('Vollbremsung'))
    return <OctagonAlert size={size} className="text-rose-500" />;
  if (maneuver.startsWith('Ausweichtest'))
    return <Waypoints size={size} className="text-aurion-600" />;
  if (maneuver.startsWith('Beschleunigung'))
    return <Gauge size={size} className="text-aurion-600" />;
  if (maneuver.startsWith('Rekuperation'))
    return <BatteryCharging size={size} className="text-signal" />;
  if (maneuver.startsWith('DC-Schnellladung')) return <Zap size={size} className="text-gold" />;
  if (maneuver.startsWith('Kaltstart'))
    return <Snowflake size={size} className="text-aurion-600" />;
  return <Route size={size} className="text-slate-500" />;
}

function RatingBadge({ rating }: { rating: Rating }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${ratingActive(rating)}`}>
      {rating}
    </span>
  );
}

function ratingActive(r: Rating): string {
  if (r === 'Kritisch') return 'border border-rose-300 bg-rose-50 text-rose-600';
  if (r === 'Auffällig') return 'border border-gold/40 bg-gold/15 text-gold';
  return 'border border-signal/40 bg-signal/10 text-signal';
}

function statusClass(status: ObsStatus): string {
  if (status === 'Geklärt') return 'bg-signal/15 text-signal';
  if (status === 'In Analyse') return 'bg-aurion-100 text-aurion-700';
  return 'bg-gold/20 text-gold';
}

function relativeTime(ts: number): string {
  const min = Math.round((Date.now() - ts) / 60_000);
  if (min < 1) return 'gerade eben';
  if (min < 60) return `vor ${min} min`;
  const h = Math.floor(min / 60);
  return `vor ${h} h`;
}
