# Flappy Bird Clone — React Native Build Plan

A step-by-step plan for building a Flappy Bird clone in React Native. Each step lives in its own file and is written as a **self-contained brief** that can be delegated to a separate (cheaper) agent without extra context.

## Tech stack

| Concern | Choice | Why |
|---|---|---|
| Framework | React Native via **Expo** (managed workflow) | Fastest setup, easy device testing with Expo Go |
| Language | **TypeScript** | Catches errors early; cheaper agents make fewer mistakes with types |
| Game loop | **react-native-game-engine** | Simple entity/system model, well documented |
| Physics | **matter-js** | 2D physics (gravity, velocity, collision events), pairs with RNGE |
| Persistence | **@react-native-async-storage/async-storage** | High score storage |
| Sound (optional) | **expo-av** | Flap/score/hit sound effects |

## Architecture overview

```
app-root/
├── App.tsx                  # Screen switching: Start -> Playing -> GameOver
├── src/
│   ├── constants.ts         # All tunable numbers (gravity, gap size, speeds)
│   ├── types.ts             # Shared TypeScript types
│   ├── entities/
│   │   └── index.ts         # Builds the initial entity set (bird, pipes, floor)
│   ├── systems/
│   │   ├── Physics.ts       # Steps matter-js engine, handles tap-to-flap
│   │   ├── Pipes.ts         # Moves pipes left, recycles them, emits score events
│   │   └── index.ts
│   ├── components/          # Renderers: Bird, Pipe, Floor + UI: HUD, screens
│   └── utils/
│       └── storage.ts       # High score persistence
```

**Data flow:** `react-native-game-engine` runs systems every frame. Systems mutate matter-js bodies; entity renderers read body positions and draw. Game events (score, game over) are dispatched through RNGE's event system up to `App.tsx`, which owns screen state.

## Step order and dependencies

| Step | File | Depends on |
|---|---|---|
| 1 | `step-01-project-setup.md` | — |
| 2 | `step-02-constants-and-types.md` | 1 |
| 3 | `step-03-bird-and-physics.md` | 2 |
| 4 | `step-04-pipes.md` | 3 |
| 5 | `step-05-collisions-and-game-over.md` | 4 |
| 6 | `step-06-scoring.md` | 5 |
| 7 | `step-07-screens-and-hud.md` | 6 |
| 8 | `step-08-high-score-persistence.md` | 7 |
| 9 | `step-09-polish-assets-sound.md` | 7 (8 can run in parallel) |
| 10 | `step-10-qa-checklist.md` | 9 |

Steps 8 and 9 are independent of each other and can be delegated in parallel.

## How to delegate a step

Give the agent:

1. The step file contents (the full brief).
2. This README (for architecture context).
3. Access to the repo on a fresh feature branch, e.g. `feature/step-03-bird`.

Standing instructions for every delegated agent:

- Follow the brief exactly; do not add features beyond the acceptance criteria.
- All game constants go in `src/constants.ts` — never hardcode magic numbers in systems or components.
- TypeScript must compile with no errors (`npx tsc --noEmit`).
- Verify the acceptance criteria before finishing (run the app in Expo where applicable).
- Commit on the feature branch; open PRs to `develop` only (never `main`).
