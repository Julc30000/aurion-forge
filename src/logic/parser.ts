import { chargingPlannerExample } from '../data/examples';
import type { FeatureInput, FeatureSpec, UiComponentSpec } from '../types';

const keywordMap = [
  {
    match: ['lade', 'charging', 'batterie', 'e-fahrzeug', 'ev'],
    name: 'E-Fahrzeug Ladeplanung',
    summary:
      'Erzeugt eine fahrzeugnahe Ladeplanung mit Route, Batterieparametern und Tariflogik.',
  },
  {
    match: ['komfort', 'klima', 'sitz', 'ambient'],
    name: 'Intelligenter Komfortmodus',
    summary:
      'Personalisierte Komfortsteuerung fuer Klima, Sitz und Licht auf Basis des Fahrerprofils.',
  },
  {
    match: ['flotte', 'coach', 'energie', 'sicher'],
    name: 'Flotten-Coach',
    summary:
      'Live-Feedback fuer effizientes, sicheres und nachvollziehbares Fahren im Flottenbetrieb.',
  },
  {
    match: ['park', 'stellplatz', 'garage'],
    name: 'Parkhaus-Assistent',
    summary:
      'Findet passende Stellplaetze, navigiert dorthin und bereitet Bezahlung oder Freigabe vor.',
  },
];

const baseInputs: FeatureInput[] = [
  {
    id: 'priority',
    label: 'Prioritaet Automatisierung',
    value: 72,
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
  },
  {
    id: 'context',
    label: 'Kontextsensitivitaet',
    value: 64,
    unit: '%',
    min: 0,
    max: 100,
    step: 1,
  },
  {
    id: 'driverControl',
    label: 'Manuelle Bestaetigung',
    value: true,
  },
  {
    id: 'mode',
    label: 'Optimierungsziel',
    value: 'Balanced',
    options: ['Comfort', 'Balanced', 'Efficiency'],
  },
];

const baseUiComponents: UiComponentSpec[] = [
  {
    id: 'status-overview',
    label: 'Status-Panel',
    type: 'metric',
    description: 'Zeigt die wichtigsten Feature-Werte auf einen Blick.',
  },
  {
    id: 'parameter-controls',
    label: 'Parameter-Editor',
    type: 'range',
    description: 'Macht Annahmen live veraenderbar.',
  },
  {
    id: 'mode-switch',
    label: 'Modus-Auswahl',
    type: 'select',
    description: 'Wechselt zwischen fachlichen Optimierungszielen.',
  },
  {
    id: 'send-action',
    label: 'Feature anwenden',
    type: 'action',
    description: 'Simuliert eine Fahrzeugaktion.',
  },
];

export function promptToFeature(prompt: string): FeatureSpec {
  const normalized = prompt.toLocaleLowerCase('de-DE');
  const hit = keywordMap.find((item) =>
    item.match.some((keyword) => normalized.includes(keyword)),
  );

  if (hit?.name === chargingPlannerExample.name) {
    return {
      ...chargingPlannerExample,
      id: `feature-${Date.now()}`,
      summary: prompt.length > 30 ? prompt : chargingPlannerExample.summary,
    };
  }

  const name = hit?.name ?? deriveFeatureName(prompt);
  const summary =
    prompt.trim().length > 0
      ? prompt.trim()
      : 'Beschreibt ein neues Automotive-Feature und erzeugt daraus einen bedienbaren UI-Prototyp.';

  return {
    id: `feature-${Date.now()}`,
    name,
    summary,
    inputs: baseInputs,
    outputs: [
      {
        id: 'impact',
        label: 'Demo-Impact',
        value: 'hoch',
        tone: 'positive',
      },
      {
        id: 'readiness',
        label: 'Prototyp-Reife',
        value: 'klickbar',
        tone: 'positive',
      },
      {
        id: 'complexity',
        label: 'Fachlogik-Komplexitaet',
        value: hit ? 'mittel' : 'offen',
        tone: hit ? 'neutral' : 'warning',
      },
    ],
    uiComponents: baseUiComponents,
  };
}

function deriveFeatureName(prompt: string): string {
  const clean = prompt
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 4)
    .join(' ');

  if (!clean) {
    return 'Automotive Feature Prototype';
  }

  return clean
    .split(' ')
    .map((word) => `${word.charAt(0).toLocaleUpperCase('de-DE')}${word.slice(1)}`)
    .join(' ');
}
