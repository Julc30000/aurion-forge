import { Settings2 } from 'lucide-react';
import type { FeatureInput } from '../types';

interface ParameterEditorProps {
  inputs: FeatureInput[];
  onChange: (id: string, value: FeatureInput['value']) => void;
}

export function ParameterEditor({ inputs, onChange }: ParameterEditorProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Settings2 size={19} className="text-teal-600" />
          <h2 className="text-lg font-semibold">Interaktiver Parameter-Editor</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          Live Simulation
        </span>
      </div>

      <div className="space-y-5">
        {inputs.map((input) => (
          <div key={input.id} className="rounded-md border border-slate-200 p-4">
            <div className="mb-3 flex items-start justify-between gap-3">
              <label htmlFor={input.id} className="text-sm font-semibold text-slate-700">
                {input.label}
              </label>
              <span className="rounded bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">
                {formatValue(input)}
              </span>
            </div>
            {renderControl(input, onChange)}
          </div>
        ))}
      </div>
    </section>
  );
}

function renderControl(
  input: FeatureInput,
  onChange: (id: string, value: FeatureInput['value']) => void,
) {
  if (typeof input.value === 'number') {
    return (
      <input
        id={input.id}
        type="range"
        min={input.min}
        max={input.max}
        step={input.step}
        value={input.value}
        onChange={(event) => onChange(input.id, Number(event.target.value))}
        className="w-full accent-teal-600"
      />
    );
  }

  if (typeof input.value === 'boolean') {
    return (
      <button
        id={input.id}
        type="button"
        onClick={() => onChange(input.id, !input.value)}
        className={`flex h-10 w-20 items-center rounded-full p-1 transition ${
          input.value ? 'bg-teal-600' : 'bg-slate-300'
        }`}
        aria-pressed={input.value}
      >
        <span
          className={`h-8 w-8 rounded-full bg-white shadow transition ${
            input.value ? 'translate-x-10' : 'translate-x-0'
          }`}
        />
      </button>
    );
  }

  return (
    <select
      id={input.id}
      value={input.value}
      onChange={(event) => onChange(input.id, event.target.value)}
      className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-100"
    >
      {input.options?.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function formatValue(input: FeatureInput): string {
  if (typeof input.value === 'boolean') {
    return input.value ? 'Ein' : 'Aus';
  }

  return `${input.value}${input.unit ? ` ${input.unit}` : ''}`;
}
