# Step 6 — Scoring

## Goal

The score increases by 1 each time the bird passes a pipe pair, displayed live at the top of the screen, and shown on the Game Over panel.

## Depends on

Step 5 (collisions and game over). Work inside `flappy-bird/`.

## Tasks

1. **Score detection** — `src/systems/Pipes.ts`:
   - Each frame, for every pipe pair with `scored === false`: if the pair's right edge (`topBody.bounds.max.x`) is now left of the bird's left edge, set `scored = true` and `dispatch({ type: 'score' })`.
   - When a pair recycles (Step 4), its `scored` flag already resets to `false` — verify this still happens.

2. **App shell** — `App.tsx`:
   - Add `score` state, reset to `0` on restart.
   - In `onEvent`, increment on `'score'` events.

3. **HUD** — `src/components/Score.tsx`:
   - Big white number with a dark outline/shadow, centered horizontally near the top (respect the safe area), rendered above the game canvas.
   - Show it only while playing and on the game-over panel ("Score: N").

4. Test: pass through several pipes and confirm the score increments exactly once per pair, resets to 0 on restart, and the final score shows on Game Over. `npx tsc --noEmit` must pass.

## Acceptance criteria

- [ ] +1 exactly when the bird clears a pipe pair (never double-counts, never counts on collision).
- [ ] Score displays during play and on the Game Over panel.
- [ ] Restart resets the score to 0.
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

No high-score persistence (Step 8), no sounds.
