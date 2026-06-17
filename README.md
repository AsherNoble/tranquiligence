# Tranquiligence

> `// mindfulness.for(cynical_nerds)`

Mindfulness for skeptical, technical people — grounded in neuroscience, not spirituality.
Think Calm/Headspace, re-aimed at an audience that wants mechanisms, evidence, and a terminal UI.

Built with **TypeScript + React Native (Expo)**, publishable to iOS and Android.

## Stack

- **Expo (managed)** + **Expo Router** (file-based navigation) — SDK 52 / React Native 0.76
- **TypeScript** (strict)
- **AsyncStorage** for local persistence (stats, history, streaks)
- Tokyo Night terminal aesthetic; monospace UI; zero web-only dependencies

## Getting started

```bash
npm install
npx expo install --fix   # align native package versions to the installed SDK
npx expo start           # then press i (iOS), a (Android), or scan the QR in Expo Go
```

`npm run typecheck` runs `tsc --noEmit`.

## Screens

| Route | Screen | Purpose |
| --- | --- | --- |
| `app/(tabs)/index.tsx` | Dashboard — `> system.status()` | Stats, streaks, habit-formation progress, quick start, daily science fact |
| `app/(tabs)/sessions.tsx` | Sessions — `> practice.list()` | 8 evidence-based techniques with mechanism + citation |
| `app/(tabs)/progress.tsx` | Progress — `> analytics.query()` | Daily/weekly charts, adherence, interpretation guidelines |
| `app/(tabs)/resources.tsx` | Resources — `> knowledge_base.query()` | Key studies, neuroscience FAQ, practical guidance, reading list |
| `app/session/[id].tsx` | Timer — `> session.run(...)` | Countdown, instructions, neural mechanism, completion tracking |

## Project layout

```
app/                 # expo-router routes (screens + layouts)
src/
  components/        # terminal-styled UI primitives (Card, Button, BarChart, ...)
  data/              # sessions + research library content
  store/             # Context store + AsyncStorage persistence + streak math
  theme/             # Tokyo Night palette + monospace typography tokens
design-reference/    # the original Figma Make web export (source of truth, not built)
```

## Design source

The visual design comes from a Figma Make export, preserved verbatim under `design-reference/`.
The React Native app ports it 1:1 (palette, copy, the 8 sessions, the research library).

## Roadmap (not in this milestone)

- Real guided-audio / narration per session
- JetBrains Mono bundled font (currently platform monospace)
- Branded app icon + splash screen
- Onboarding, reminders/notifications, settings (with a data reset)
- EAS Build configuration for App Store / Play Store submission
