import { Lightbulb } from 'lucide-react';

interface ExamplePromptsProps {
  prompts: string[];
  onSelect: (prompt: string) => void;
}

export function ExamplePrompts({ prompts, onSelect }: ExamplePromptsProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-4 flex items-center gap-2">
        <Lightbulb size={18} className="text-teal-600" />
        <h2 className="text-base font-semibold">Beispiel-Prompts</h2>
      </div>
      <div className="space-y-3">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onSelect(prompt)}
            className="w-full rounded-md border border-slate-200 bg-slate-50 p-3 text-left text-sm leading-6 text-slate-700 transition hover:border-teal-300 hover:bg-teal-50"
          >
            {prompt}
          </button>
        ))}
      </div>
    </section>
  );
}
