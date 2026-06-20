# Prompt-to-Prototype for Automotive Features

Interaktive React-Webapp fuer eine Pitch-Demo: Fachbereiche beschreiben ein Automotive-Feature in natuerlicher Sprache und sehen sofort einen klickbaren UI-Prototyp.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- lucide-react Icons

## Funktionen

- Texteingabe fuer eigene Feature-Ideen
- Beispiel-Prompts, inklusive vorgefertigtem Beispiel `E-Fahrzeug Ladeplanung`
- Automatische Strukturierung in Feature Name, Inputs, Outputs und UI-Komponenten
- Live-Prototyp mit klickbarer Aktion
- Interaktiver Parameter-Editor mit Dummy-Simulation
- Mock-Daten und klar getrennte Parser-/Simulationslogik
- Responsive, pitch-taugliches Layout

## Entwicklung

```bash
npm install
npm run dev
```

Danach die lokale URL aus der Konsole im Browser oeffnen.

## Build

```bash
npm run build
```

## Projektstruktur

```text
src/
  components/
    ExamplePrompts.tsx
    FeatureStructure.tsx
    ParameterEditor.tsx
    PrototypePreview.tsx
  data/
    examples.ts
  logic/
    parser.ts
    simulation.ts
  App.tsx
  main.tsx
  styles.css
  types.ts
```

## Demo-Story

1. Beispiel `E-Fahrzeug Ladeplanung` starten.
2. Batteriestand, Distanz, Puffer und Tarif live anpassen.
3. Zeigen, wie Outputs, Timeline und Empfehlung sofort reagieren.
4. Eigenen Prompt eingeben und daraus einen neuen klickbaren Prototyp erzeugen.

Der Fokus liegt bewusst auf starker Demo-Wirkung und nachvollziehbarem State Management, nicht auf realer Automotive-Fachlogik.
