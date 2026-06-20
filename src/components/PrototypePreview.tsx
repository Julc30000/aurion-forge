import { BatteryCharging, CarFront, CheckCircle2, Navigation, Send, Zap } from 'lucide-react';
import type { FeatureSpec, SimulationResult } from '../types';

interface PrototypePreviewProps {
  feature: FeatureSpec;
  simulation: SimulationResult;
}

export function PrototypePreview({ feature, simulation }: PrototypePreviewProps) {
  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-panel">
      <div className="border-b border-slate-200 bg-ink p-5 text-white">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium text-teal-200">Live-Prototyp im Browser</p>
              <span className="rounded bg-gold/20 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-gold">
                KI-generiert
              </span>
            </div>
            <h2 className="mt-1 text-2xl font-semibold">{feature.name}</h2>
          </div>
          <div className="rounded-md bg-white/10 p-3">
            <CarFront size={26} />
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5">
        <div className="grid gap-3 sm:grid-cols-3">
          {simulation.outputs.map((output) => (
            <div key={output.id} className="rounded-md border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-normal text-slate-500">
                {output.label}
              </p>
              <p className={`mt-2 text-2xl font-semibold ${toneClass(output.tone)}`}>
                {output.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-md border border-slate-200 bg-[#FBFCFD] p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Navigation size={18} className="text-teal-600" />
              <h3 className="font-semibold">Prototype Flow</h3>
            </div>
            <span className="text-sm font-semibold text-slate-600">
              {simulation.confidence}% Confidence
            </span>
          </div>

          <div className="relative space-y-3">
            {simulation.timeline.map((item, index) => (
              <div key={`${item.time}-${item.title}`} className="grid grid-cols-[76px_1fr] gap-3">
                <div className="text-sm font-bold text-teal-700">{item.time}</div>
                <div className="rounded-md border border-slate-200 bg-white p-3">
                  <div className="flex items-center gap-2">
                    {index === 0 ? <Zap size={16} /> : <BatteryCharging size={16} />}
                    <p className="font-semibold">{item.title}</p>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-teal-200 bg-teal-50 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 text-teal-700" size={20} />
            <div>
              <p className="font-semibold text-teal-900">{simulation.recommendation}</p>
              <p className="mt-1 text-sm leading-6 text-teal-800">
                Fachliche Annahmen koennen links angepasst werden; der Prototyp reagiert sofort.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {feature.uiComponents.map((component) => (
            <div key={component.id} className="rounded-md border border-slate-200 p-3">
              <p className="font-semibold">{component.label}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{component.description}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => window.alert('Demo: Plan an AURION In-Car HMI gesendet (Sandbox).')}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
        >
          <Send size={18} />
          Prototyp-Aktion ausfuehren
        </button>
      </div>
    </section>
  );
}

function toneClass(tone: 'positive' | 'neutral' | 'warning'): string {
  if (tone === 'positive') {
    return 'text-teal-700';
  }

  if (tone === 'warning') {
    return 'text-amber-700';
  }

  return 'text-slate-800';
}
