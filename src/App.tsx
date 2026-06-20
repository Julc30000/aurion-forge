import { useMemo, useState } from 'react';
import { Sparkles, Wand2 } from 'lucide-react';
import { BrandHeader } from './components/BrandHeader';
import { ExamplePrompts } from './components/ExamplePrompts';
import { FeatureStructure } from './components/FeatureStructure';
import { GovernancePanel } from './components/GovernancePanel';
import { ParameterEditor } from './components/ParameterEditor';
import { PrototypePreview } from './components/PrototypePreview';
import { brand } from './brand';
import { examplePrompts } from './data/examples';
import { promptToFeature } from './logic/parser';
import { simulateFeature } from './logic/simulation';
import type { FeatureInput, FeatureSpec } from './types';

const initialPrompt = examplePrompts[0];

export function App() {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [feature, setFeature] = useState<FeatureSpec>(() => promptToFeature(initialPrompt));
  const [isGenerated, setIsGenerated] = useState(true);

  const simulation = useMemo(() => simulateFeature(feature), [feature]);

  function generatePrototype(nextPrompt = prompt) {
    setPrompt(nextPrompt);
    setFeature(promptToFeature(nextPrompt));
    setIsGenerated(true);
  }

  function updateInput(inputId: string, value: FeatureInput['value']) {
    setFeature((current) => ({
      ...current,
      inputs: current.inputs.map((input) =>
        input.id === inputId ? { ...input, value } : input,
      ),
    }));
  }

  return (
    <main className="min-h-screen bg-[#F6F8FA] text-ink">
      <BrandHeader />
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="flex flex-col justify-center gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">
                <Sparkles size={16} />
                Live Pitch Demo
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                {brand.productClaim}
              </span>
            </div>
            <div>
              <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.28em] text-aurion-600">
                {brand.product}
              </p>
              <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-normal text-ink md:text-6xl">
                Vom Satz zum fahrzeugfertigen Feature-Prototyp
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                Ein Fachbereich bei {brand.companyLong} beschreibt ein Fahrzeugfeature in
                natürlicher Sprache — der LLM-Entwicklungsagent erzeugt sofort einen klickbaren
                UI-Prototyp inklusive Governance-Gate.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-panel">
            <label htmlFor="featurePrompt" className="text-sm font-semibold text-slate-700">
              Feature-Idee
            </label>
            <textarea
              id="featurePrompt"
              value={prompt}
              onChange={(event) => {
                setPrompt(event.target.value);
                setIsGenerated(false);
              }}
              className="mt-3 min-h-40 w-full resize-none rounded-md border border-slate-300 bg-white p-4 text-base leading-7 outline-none transition focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
              placeholder="Beschreibe ein Fahrzeugfeature..."
            />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => generatePrototype()}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-graphite"
              >
                <Wand2 size={18} />
                Prototyp generieren
              </button>
              <span className="flex items-center text-sm font-medium text-slate-500">
                {isGenerated ? 'Live-Prototyp aktualisiert' : 'Aenderungen bereit zur Generierung'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-6 lg:grid-cols-[320px_1fr] lg:px-8">
        <aside className="space-y-5">
          <ExamplePrompts prompts={examplePrompts} onSelect={generatePrototype} />
          <FeatureStructure feature={feature} />
        </aside>

        <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <ParameterEditor inputs={feature.inputs} onChange={updateInput} />
          <PrototypePreview feature={feature} simulation={simulation} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
        <GovernancePanel featureName={feature.name} confidence={simulation.confidence} />
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-6 text-xs text-slate-500 lg:px-8">
          <p className="font-semibold text-slate-600">
            {brand.companyLong} · {brand.product} — {brand.agentModel}
          </p>
          <p>{brand.disclaimer}</p>
        </div>
      </footer>
    </main>
  );
}
