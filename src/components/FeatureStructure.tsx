import { Boxes, FileText, ListChecks, SlidersHorizontal } from 'lucide-react';
import type { FeatureSpec } from '../types';

interface FeatureStructureProps {
  feature: FeatureSpec;
}

export function FeatureStructure({ feature }: FeatureStructureProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-4 flex items-center gap-2">
        <FileText size={18} className="text-teal-600" />
        <h2 className="text-base font-semibold">Automatische Struktur</h2>
      </div>

      <div className="space-y-4 text-sm">
        <StructureBlock icon={<Boxes size={16} />} title="Feature Name">
          <p className="font-semibold text-ink">{feature.name}</p>
          <p className="mt-1 leading-6 text-slate-600">{feature.summary}</p>
        </StructureBlock>

        <StructureBlock icon={<SlidersHorizontal size={16} />} title="Inputs">
          <ul className="space-y-1 text-slate-600">
            {feature.inputs.map((input) => (
              <li key={input.id}>{input.label}</li>
            ))}
          </ul>
        </StructureBlock>

        <StructureBlock icon={<ListChecks size={16} />} title="Outputs">
          <ul className="space-y-1 text-slate-600">
            {feature.outputs.map((output) => (
              <li key={output.id}>{output.label}</li>
            ))}
          </ul>
        </StructureBlock>

        <StructureBlock icon={<Boxes size={16} />} title="UI-Komponenten">
          <ul className="space-y-1 text-slate-600">
            {feature.uiComponents.map((component) => (
              <li key={component.id}>{component.label}</li>
            ))}
          </ul>
        </StructureBlock>
      </div>
    </section>
  );
}

function StructureBlock({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-normal text-slate-500">
        {icon}
        {title}
      </div>
      {children}
    </div>
  );
}
