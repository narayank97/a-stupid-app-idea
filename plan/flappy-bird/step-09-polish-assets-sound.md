# Step 9 — Visual polish, sprites, and sound

## Goal

Replace placeholder boxes with proper visuals, add motion polish, and wire up sound effects. The game should feel finished.

## Depends on

Step 7 (screens). Can run in parallel with Step 8. Work inside `flappy-bird/`.

## Assets

Create simple assets in `flappy-bird/assets/` (generated or hand-made — no copyrighted Flappy Bird art):

- `bird.png` — simple cartoon bird, ~3:2 aspect (fallback: keep the styled View, but add a wing detail and eye with plain Views).
- `pipe.png` — optional; a styled View with a cap (wider lip at the gap end) is acceptable.
- Sounds (optional, short, royalty-free): `flap.wav`, `score.wav`, `hit.wav`.

If suitable sound files cannot be sourced, implement the sound module with a no-op fallback and note it in the PR description.

## Tasks

1. **Bird**: render the sprite (or improved View) with the existing velocity-based rotation. Add a subtle wing-flap animation on tap (scale or sprite swap).
2. **Pipes**: add the classic cap: a slightly wider rectangle at the gap-facing end of each pipe. Keep colors from the current palette.
3. **Background**: layered sky — solid sky blue plus 2–3 slow-scrolling cloud shapes (Views are fine) moving slower than pipes for parallax. Keep it cheap: `useNativeDriver` transforms, no per-frame React state.
4. **Floor**: scroll the floor texture (striped Views) left at `PIPE_SPEED` so the ground moves with the pipes; freeze it on game over.
5. **Death feedback**: brief white flash overlay (~100 ms) on collision, and let the bird fall/rotate to the floor before the Game Over panel appears (~500 ms delay).
6. **Sound module** — `src/utils/sounds.ts` using `expo-av`: `loadSounds()`, `playFlap()`, `playScore()`, `playHit()`. Load once at app start; every play call is fire-and-forget and error-tolerant. Call them from the existing tap/score/collision paths.
7. Confirm performance: steady 60 fps on a device/simulator; no dropped frames from cloud/floor animations. `npx tsc --noEmit` must pass.

## Acceptance criteria

- [ ] Bird has a face/wing (sprite or styled Views) and animates on flap.
- [ ] Pipes have caps; floor and clouds scroll (parallax), frozen on game over.
- [ ] Collision shows the flash and a short fall before the Game Over panel.
- [ ] Sounds play on flap, score, and hit (or clean no-op fallback with a note).
- [ ] No frame-rate regression versus Step 7.
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

No gameplay changes (speeds, gaps, physics stay as-is).
