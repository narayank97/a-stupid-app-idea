# Step 4 — Pipes: generation, movement, recycling

## Goal

Pairs of green pipes scroll from right to left with a randomized vertical gap. When a pair exits the left edge it is recycled to the right with a new random gap, creating an endless stream.

## Depends on

Step 3 (bird and physics). Work inside `flappy-bird/`.

## Tasks

1. **Gap helper** — in `src/entities/index.ts` (or a small `src/utils/pipes.ts`):
   - `randomGapCenterY()`: returns a random Y for the gap center, constrained so the gap plus `PIPE_MIN_EDGE` padding stays on screen (account for `FLOOR_HEIGHT`).
   - `pipeBodiesForGap(x, gapCenterY)`: returns `{ topBody, bottomBody }` — two static rectangles with `label: 'pipe'`. Top pipe spans from screen top to `gapCenterY - PIPE_GAP / 2`; bottom pipe spans from `gapCenterY + PIPE_GAP / 2` down to the floor.

2. **Pipe renderer** — `src/components/Pipe.tsx`:
   - Props: `{ body: Matter.Body }` (render one rectangle per body; a pair entity renders two).
   - Green fill (`#2E8B57`), darker border, absolutely positioned from body bounds.

3. **Extend `createEntities()`**:
   - Create `PIPE_COUNT` pipe pairs, the first positioned at `SCREEN_WIDTH + PIPE_SPACING` and each subsequent pair `PIPE_SPACING` further right (so pipes don't appear instantly at launch).
   - Each pair entity: `{ topBody, bottomBody, scored: false, renderer: PipePair }` keyed `pipe1`, `pipe2`, ...
   - Mark pipe bodies static; add them to the world.

4. **Pipes system** — `src/systems/Pipes.ts`:
   - Each frame, move every pipe body left by `PIPE_SPEED` using `Matter.Body.setPosition` (static bodies don't respond to velocity).
   - When a pair's right edge is fully off the left side of the screen:
     - Find the rightmost pipe pair currently alive.
     - Reposition the exited pair `PIPE_SPACING` to the right of it, with a fresh `randomGapCenterY()`.
     - Reset the pair's `scored` flag to `false`.
   - Register the system in `src/systems/index.ts` after `Physics`.

5. Run the app: pipes scroll continuously, gaps vary, spacing stays even, and nothing pops in visibly. `npx tsc --noEmit` must pass.

## Acceptance criteria

- [ ] `PIPE_COUNT` pipe pairs scroll right-to-left at `PIPE_SPEED`.
- [ ] Gap position randomizes on every recycle within safe bounds.
- [ ] Horizontal spacing between pairs stays constant (`PIPE_SPACING`).
- [ ] Pipes recycle seamlessly; no visible pop-in on screen.
- [ ] The bird still flaps and falls as before (collisions handled next step — flying through pipes may push the bird around or stop it; that is acceptable for now).
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

No collision/game-over logic, no scoring.
