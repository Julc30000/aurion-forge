import type { Rating, TestObservation, Weather } from '../types';

export const maneuvers = [
  'Vollbremsung / ABS',
  'Ausweichtest (Elchtest)',
  'Beschleunigung 0–100',
  'Rekuperation Bergabfahrt',
  'DC-Schnellladung',
  'Kaltstart −20 °C',
  'Dauerlauf Autobahn',
] as const;

export const vehicles = [
  'AUR-EV5 · A-Muster (EP-017)',
  'AUR-EV5 · B-Muster (EP-031)',
  'AUR-SUV7 · Erlkönig (EP-008)',
] as const;

export const weatherOptions: Weather[] = ['Trocken', 'Nass', 'Schnee', 'Hitze'];
export const ratings: Rating[] = ['i.O.', 'Auffällig', 'Kritisch'];

const minutesAgo = (m: number) => Date.now() - m * 60_000;

export const seedObservations: TestObservation[] = [
  {
    id: 'obs-2208',
    vehicle: 'AUR-EV5 · B-Muster (EP-031)',
    maneuver: 'Vollbremsung / ABS',
    weather: 'Nass',
    speed: 120,
    note: 'ABS-Regelung greift sauber, jedoch leicht pulsierendes Pedalgefühl bei Nässe reproduzierbar.',
    rating: 'Auffällig',
    status: 'In Analyse',
    createdAt: minutesAgo(12),
  },
  {
    id: 'obs-2207',
    vehicle: 'AUR-EV5 · A-Muster (EP-017)',
    maneuver: 'DC-Schnellladung',
    weather: 'Hitze',
    speed: 0,
    note: 'Ladeleistung fällt ab 38 °C Batterietemperatur früher ab als spezifiziert (von 180 auf 110 kW).',
    rating: 'Kritisch',
    status: 'Neu',
    createdAt: minutesAgo(41),
  },
  {
    id: 'obs-2205',
    vehicle: 'AUR-SUV7 · Erlkönig (EP-008)',
    maneuver: 'Ausweichtest (Elchtest)',
    weather: 'Trocken',
    speed: 80,
    note: 'Fahrzeug bleibt stabil, ESP-Eingriff komfortabel abgestimmt. Keine Auffälligkeit.',
    rating: 'i.O.',
    status: 'Geklärt',
    createdAt: minutesAgo(95),
  },
];
