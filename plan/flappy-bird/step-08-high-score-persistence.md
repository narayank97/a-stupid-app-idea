# Step 8 — High score persistence

## Goal

The best score survives app restarts and is displayed on the Start and Game Over screens, with a "New Best!" callout when beaten.

## Depends on

Step 7 (screens). Can run in parallel with Step 9. Work inside `flappy-bird/`.

## Tasks

1. **Storage util** — `src/utils/storage.ts`:
   ```ts
   import AsyncStorage from '@react-native-async-storage/async-storage';

   const KEY = 'flappy:highScore';

   export async function getHighScore(): Promise<number> { /* read, default 0, tolerate errors */ }
   export async function setHighScore(score: number): Promise<void> { /* write */ }
   ```
   - Both functions must never throw (wrap in try/catch, fall back to 0 / no-op) — a storage failure should never crash the game.

2. **App shell** — `App.tsx`:
   - Load the high score once on mount into state.
   - On game over: if `score > highScore`, update state and persist with `setHighScore`.

3. **UI**:
   - Start screen: show "Best: N" under the title.
   - Game Over panel: show "Best: N"; if this run set a new best, show a "New Best!" badge/text instead of or alongside it.

4. Test: score a few points, force-quit the app, relaunch — best score persists. Beat it and confirm the "New Best!" callout appears. `npx tsc --noEmit` must pass.

## Acceptance criteria

- [ ] High score persists across full app restarts.
- [ ] "New Best!" appears only when the previous best is beaten.
- [ ] Storage errors never crash or block the game.
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

No leaderboards, accounts, or cloud sync.
