export type Rating = 'i.O.' | 'Auffällig' | 'Kritisch';
export type Weather = 'Trocken' | 'Nass' | 'Schnee' | 'Hitze';
export type ObsStatus = 'Neu' | 'In Analyse' | 'Geklärt';

export interface TestObservation {
  id: string;
  vehicle: string;
  maneuver: string;
  weather: Weather;
  speed: number;
  note: string;
  rating: Rating;
  status: ObsStatus;
  createdAt: number;
}
