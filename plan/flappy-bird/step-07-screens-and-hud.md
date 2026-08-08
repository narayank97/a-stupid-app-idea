# Step 7 — Start screen, game-over screen, and flow polish

## Goal

A complete game flow: Start screen → tap to play → Game Over screen → play again. Clean, centered UI consistent with the game's look.

## Depends on

Step 6 (scoring). Work inside `flappy-bird/`.

## Tasks

1. **Game status flow** — `App.tsx`:
   - Use the `GameStatus` type: `'ready' | 'playing' | 'gameOver'`. Initial state: `'ready'`.
   - `'ready'`: render the game scene frozen (engine not running) behind a start overlay.
   - `'playing'`: engine running, HUD score visible.
   - `'gameOver'`: engine stopped, game-over overlay.

2. **Start screen** — `src/components/StartScreen.tsx`:
   - Title "Flappy Bird" in large bold text, a bird graphic (reuse the yellow bird box for now), and "Tap to Start" hint text that gently pulses (simple `Animated` loop).
   - Tapping anywhere starts the game: swap fresh entities, set status `'playing'`, start the engine. The starting tap should also count as the first flap for responsive feel.

3. **Game over screen** — `src/components/GameOverScreen.tsx`:
   - Panel with "Game Over", final score, and two buttons: "Play Again" (restarts immediately) and "Menu" (returns to `'ready'`).
   - Rounded corners, semi-transparent dark backdrop behind the panel.

4. **Refactor check**: `App.tsx` should stay small — screen components live in `src/components/`, and all flow transitions go through one `setStatus`-style handler. No gameplay logic in screen components.

5. Test the full loop several times: ready → play → die → play again → die → menu → play. `npx tsc --noEmit` must pass.

## Acceptance criteria

- [ ] App opens on the Start screen; game does not run until tapped.
- [ ] Start tap begins the run and flaps once.
- [ ] Game Over shows final score with working "Play Again" and "Menu" buttons.
- [ ] No state leaks between runs (score resets, bird resets, pipes reset).
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

No sprites/sounds (Step 9), no high score display (Step 8).
