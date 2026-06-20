import type { FeatureSpec } from '../types';

export const examplePrompts = [
  'E-Fahrzeug Ladeplanung: Plane automatisch Ladestopps entlang der Route unter Beruecksichtigung von Batteriestand, Zielzeit und Ladetarif.',
  'Intelligenter Komfortmodus: Passe Sitzheizung, Klima und Ambient Light anhand von Wetter, Fahrerprofil und Tageszeit an.',
  'Flotten-Coach: Zeige Fahrerinnen und Fahrern live, wie sie Energie sparen und sicherer fahren koennen.',
  'Parkhaus-Assistent: Finde freie Stellplaetze, fuehre per Navigation dorthin und aktiviere Bezahlfreigabe im Fahrzeug.',
];

export const chargingPlannerExample: FeatureSpec = {
  id: 'ev-charging-planner',
  name: 'E-Fahrzeug Ladeplanung',
  summary:
    'Optimiert Ladestopps, Kosten und Ankunftszeit fuer elektrische Langstreckenfahrten.',
  inputs: [
    {
      id: 'battery',
      label: 'Aktueller Batteriestand',
      value: 38,
      unit: '%',
      min: 5,
      max: 100,
      step: 1,
    },
    {
      id: 'distance',
      label: 'Restdistanz',
      value: 420,
      unit: 'km',
      min: 40,
      max: 900,
      step: 10,
    },
    {
      id: 'arrivalBuffer',
      label: 'Ankunftspuffer',
      value: 18,
      unit: 'min',
      min: 0,
      max: 90,
      step: 5,
    },
    {
      id: 'fastCharging',
      label: 'Schnellladen bevorzugen',
      value: true,
    },
    {
      id: 'chargingTariff',
      label: 'Ladetarif',
      value: 'Balanced',
      options: ['Lowest cost', 'Balanced', 'Fastest arrival'],
    },
  ],
  outputs: [
    {
      id: 'stops',
      label: 'Empfohlene Ladestopps',
      value: '2 Stopps',
      tone: 'neutral',
    },
    {
      id: 'arrival',
      label: 'Prognostizierte Ankunft',
      value: '18:42 Uhr',
      tone: 'positive',
    },
    {
      id: 'cost',
      label: 'Geschaetzte Ladekosten',
      value: '34 EUR',
      tone: 'neutral',
    },
  ],
  uiComponents: [
    {
      id: 'route-map',
      label: 'Routenkarte mit Ladestopps',
      type: 'timeline',
      description: 'Visualisiert Etappen, Stopps und Ladefenster.',
    },
    {
      id: 'battery-slider',
      label: 'Batterie- und Distanzparameter',
      type: 'range',
      description: 'Erlaubt schnelle What-if-Anpassungen im Pitch.',
    },
    {
      id: 'tariff-selector',
      label: 'Tarifstrategie',
      type: 'select',
      description: 'Vergleicht Kosten, Geschwindigkeit und Komfort.',
    },
    {
      id: 'plan-action',
      label: 'Plan ins Fahrzeug senden',
      type: 'action',
      description: 'Macht den Prototypen direkt klickbar.',
    },
  ],
};
