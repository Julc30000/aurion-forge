import type { Priority, ProblemReport } from '../types';

export const categories = [
  'Material fehlt',
  'Qualitätsauffälligkeit',
  'Maschine / Anlage',
  'Arbeitssicherheit',
  'Information unklar',
] as const;

export const stations = [
  'Linie 1 · Karosserie',
  'Linie 1 · Türmontage',
  'Linie 2 · Cockpit',
  'Linie 2 · Finish',
  'Logistik · Wareneingang',
] as const;

export const priorities: Priority[] = ['Niedrig', 'Mittel', 'Hoch', 'Kritisch'];

const minutesAgo = (m: number) => Date.now() - m * 60_000;

export const seedReports: ProblemReport[] = [
  {
    id: 'r-1042',
    category: 'Material fehlt',
    station: 'Linie 1 · Türmontage',
    description: 'Dichtungsgummi Charge B fehlt am Regalplatz 3. Nachschub nicht angekommen.',
    priority: 'Hoch',
    status: 'Offen',
    createdAt: minutesAgo(7),
    photo: true,
  },
  {
    id: 'r-1041',
    category: 'Qualitätsauffälligkeit',
    station: 'Linie 2 · Finish',
    description: 'Lackoberfläche zeigt leichte Einschlüsse an der Heckklappe (3 von 12 Fahrzeugen).',
    priority: 'Mittel',
    status: 'In Bearbeitung',
    createdAt: minutesAgo(34),
  },
  {
    id: 'r-1039',
    category: 'Information unklar',
    station: 'Linie 2 · Cockpit',
    description: 'Arbeitsanweisung für neue Steckervariante nicht eindeutig am Terminal hinterlegt.',
    priority: 'Niedrig',
    status: 'Offen',
    createdAt: minutesAgo(82),
  },
];
