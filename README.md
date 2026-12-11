# BioTycoon

**A retro pixel-art idle tycoon set inside the human body.** Grow cells, build up organ systems, run a hospital and rebirth into a superhuman organism. It plays in the browser and keeps earning while you're away.

**[Play it in your browser →](https://notacheeto.github.io/biotycoon/)**

Built by Benjamin Markway.

## How it plays

You start with a single cell and generate **ATP**, the body's energy. Spend it to grow organelles, then unlock bigger systems as you go:

| Tab | What you do there |
|---|---|
| **Cellular** | Grow 8 organelles, from Ribosome Clusters and the Mitochondria Matrix up to a Pluripotent Stem Nursery. |
| **Organs** | Build 8 organ systems (heart, lungs, brain, liver, kidneys, gut microbiome, immune system and skeleton). They produce **Vitality**. |
| **Hospital** | Open 6 specialist wards and treat patients' ailments to earn **Cure Research**. |
| **Rebirth** | Prestige with a *Mitotic Rebirth* for **DNA Codons**, then *Ascend* for **Telomerase**. Both buy permanent genetic perks. |
| **Encyclopedia** | Unlock short entries on real biology as you progress. |
| **Stats** | Lifetime totals and achievements. |

Also in the game:
- **Research upgrades** based on real biology, such as ATP Synthase Rotary Motor, Sodium-Potassium Ion Pumps and Oligodendrocyte Myelination.
- **Crisis events.** When an outbreak hits, the music switches to a crisis theme until you deal with it.
- **Offline progress.** Earnings keep coming for up to 24 hours while you're away, and upgrades and perks extend that.
- **Chiptune sound and music**, synthesized live with the Web Audio API. Volume is adjustable in Settings.
- **Achievements and a guided tutorial.** New tabs unlock at milestones, such as enough ATP or your first cured patient.
- **Autosave.** Progress is saved in the browser (localStorage).

## Run it locally

You need a current LTS release of [Node.js](https://nodejs.org). [Bun](https://bun.sh) also works, and the repo includes a `bun.lock`.

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

No API key is needed to play. `.env.example` comes from the Google AI Studio template the project started from, but the game code doesn't call any external API.

### Other scripts

| Command | What it does |
|---|---|
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Type-check with `tsc --noEmit` |

## Tech

React 19, TypeScript and Vite, styled with Tailwind CSS 4. Animation uses Motion, icons come from lucide-react, and canvas-confetti handles celebrations. The cell, anatomy and DNA visuals are drawn on HTML canvas.

## Project layout

| Path | What's in it |
|---|---|
| `src/App.tsx` | Game state, the main loop, saving and offline progress |
| `src/components/` | One view per tab, plus the canvases, banners and modals |
| `src/data/initialData.ts` | All game content: organelles, organs, wards, upgrades, perks, achievements, encyclopedia |
| `src/types/game.ts` | Type definitions for the game state |
| `src/utils/gameMath.ts` | Cost and production formulas |
| `src/services/sound.ts` | The Web Audio sound effects and chiptune music |

## Earlier version

BioTycoon started as a native Android app in Kotlin and Jetpack Compose: [BioTycoon-android](https://github.com/NotACheeto/BioTycoon-android).
