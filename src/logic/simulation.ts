import type { FeatureInput, FeatureOutput, FeatureSpec, SimulationResult } from '../types';

export function simulateFeature(feature: FeatureSpec): SimulationResult {
  const battery = numberValue(feature.inputs, 'battery', 60);
  const distance = numberValue(feature.inputs, 'distance', 260);
  const buffer = numberValue(feature.inputs, 'arrivalBuffer', 15);
  const priority = numberValue(feature.inputs, 'priority', 70);
  const context = numberValue(feature.inputs, 'context', 60);
  const fastCharging = booleanValue(feature.inputs, 'fastCharging', true);
  const driverControl = booleanValue(feature.inputs, 'driverControl', true);
  const tariff = stringValue(feature.inputs, 'chargingTariff', stringValue(feature.inputs, 'mode', 'Balanced'));

  if (feature.name.toLocaleLowerCase('de-DE').includes('lade')) {
    const usableRange = Math.max(80, battery * 4.7);
    const remainingAfterFirstLeg = Math.max(0, distance - usableRange);
    const stops = Math.max(0, Math.ceil(remainingAfterFirstLeg / (fastCharging ? 240 : 180)));
    const chargingMinutes = stops * (fastCharging ? 24 : 38);
    const travelMinutes = Math.round((distance / 105) * 60);
    const totalMinutes = travelMinutes + chargingMinutes + buffer;
    const costFactor = tariff === 'Lowest cost' ? 0.25 : tariff === 'Fastest arrival' ? 0.41 : 0.32;
    const cost = Math.max(8, Math.round(stops * 42 * costFactor + distance * 0.035));
    const confidence = clamp(88 - stops * 4 + (fastCharging ? 4 : -3), 62, 96);

    return {
      outputs: [
        toneOutput('stops', 'Empfohlene Ladestopps', `${stops} ${stops === 1 ? 'Stopp' : 'Stopps'}`, stops <= 2 ? 'positive' : 'warning'),
        toneOutput('arrival', 'Prognostizierte Fahrzeit', formatDuration(totalMinutes), 'positive'),
        toneOutput('cost', 'Geschaetzte Ladekosten', `${cost} EUR`, tariff === 'Lowest cost' ? 'positive' : 'neutral'),
      ],
      recommendation:
        stops === 0
          ? 'Direktfahrt moeglich. Ladeziel auf 18 Prozent Reserve setzen.'
          : `${stops} Ladestopp${stops > 1 ? 's' : ''} mit ${fastCharging ? 'HPC' : 'AC/DC'}-Priorisierung einplanen.`,
      confidence,
      timeline: [
        {
          time: 'Jetzt',
          title: 'Route analysiert',
          detail: `${distance} km Restdistanz, ${battery}% Batterie`,
        },
        {
          time: '+1h 40',
          title: stops > 0 ? 'Ladestopp vorschlagen' : 'Reserve pruefen',
          detail: stops > 0 ? `${chargingMinutes} min Ladezeit optimiert` : 'Keine Zwischenladung erforderlich',
        },
        {
          time: `+${Math.ceil(totalMinutes / 60)}h`,
          title: 'Ankunft',
          detail: `${buffer} min Puffer beruecksichtigt`,
        },
      ],
    };
  }

  const confidence = clamp(Math.round((priority + context) / 2 + (driverControl ? 6 : -4)), 45, 96);
  const automation = priority > 75 ? 'hoch' : priority > 45 ? 'mittel' : 'kontrolliert';
  const readiness = confidence > 78 ? 'pitch-ready' : confidence > 60 ? 'validierbar' : 'Needs tuning';

  return {
    outputs: [
      toneOutput('automation', 'Automationsgrad', automation, priority > 75 ? 'positive' : 'neutral'),
      toneOutput('readiness', 'Prototyp-Reife', readiness, confidence > 70 ? 'positive' : 'warning'),
      toneOutput('handover', 'Fahrerfreigabe', driverControl ? 'aktiv' : 'automatisch', driverControl ? 'positive' : 'neutral'),
    ],
    recommendation:
      confidence > 76
        ? 'Feature kann als klickbarer Fachbereichs-Prototyp praesentiert werden.'
        : 'Parameter schaerfen und Entscheidungslogik im Fachworkshop validieren.',
    confidence,
    timeline: [
      {
        time: 'Input',
        title: 'Natuerliche Sprache',
        detail: 'Feature-Idee wird strukturiert.',
      },
      {
        time: 'Analyse',
        title: 'UI-Bausteine erkannt',
        detail: `${feature.uiComponents.length} Komponenten erzeugt`,
      },
      {
        time: 'Demo',
        title: 'Interaktion bereit',
        detail: 'Parameter beeinflussen Ergebnisse live.',
      },
    ],
  };
}

function numberValue(inputs: FeatureInput[], id: string, fallback: number): number {
  const value = inputs.find((input) => input.id === id)?.value;
  return typeof value === 'number' ? value : fallback;
}

function booleanValue(inputs: FeatureInput[], id: string, fallback: boolean): boolean {
  const value = inputs.find((input) => input.id === id)?.value;
  return typeof value === 'boolean' ? value : fallback;
}

function stringValue(inputs: FeatureInput[], id: string, fallback: string): string {
  const value = inputs.find((input) => input.id === id)?.value;
  return typeof value === 'string' ? value : fallback;
}

function toneOutput(
  id: string,
  label: string,
  value: string,
  tone: FeatureOutput['tone'],
): FeatureOutput {
  return { id, label, value, tone };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return `${hours}h ${remainder.toString().padStart(2, '0')}min`;
}
