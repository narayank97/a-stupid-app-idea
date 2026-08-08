# Step 10 — QA pass and tuning

## Goal

Verify the complete game against a checklist, tune difficulty constants, and fix anything broken. This is the final gate before calling v1 done.

## Depends on

Steps 8 and 9 (everything merged into `develop`). Work inside `flappy-bird/`.

## QA checklist

Run through each item on at least one iOS and one Android target (simulator/emulator is fine; a physical device is better for input latency):

### Flow
- [ ] Cold start → Start screen with best score.
- [ ] Tap starts the game and flaps once.
- [ ] Die by pipe, die by floor — both trigger game over.
- [ ] Ceiling does not kill.
- [ ] Play Again and Menu both work; 10 consecutive restarts cause no slowdown or crash.

### Gameplay
- [ ] Score increments exactly once per pipe pair.
- [ ] Gaps are always passable (never too close to top/floor).
- [ ] Pipe spacing/speed feels consistent; no pop-in at screen edges.
- [ ] High score persists across force-quit.

### Feel and performance
- [ ] Steady ~60 fps during play.
- [ ] Tap-to-flap latency feels immediate.
- [ ] Sounds play without delay or overlap issues (if implemented).
- [ ] No console warnings/errors in the Expo logs during a full session.

### Layout
- [ ] Safe areas respected on a notched device.
- [ ] Works on a small screen (e.g. iPhone SE size) and a tablet-sized screen without broken layout.

## Tuning

Play at least 10 runs, then adjust in `src/constants.ts` only (do not touch systems):

- Too hard → increase `PIPE_GAP` (try 210–230) or decrease `PIPE_SPEED` / `GRAVITY`.
- Too easy → decrease `PIPE_GAP` (180–190) or increase `PIPE_SPEED`.
- Flap feel: `FLAP_VELOCITY` between -7 and -9; the bird should climb roughly 1/4 screen per tap.

Record the final chosen values in the PR description.

## Bug fixing

Any checklist failure gets fixed in this step (or filed as a follow-up issue if genuinely out of scope, with a note in the PR).

## Acceptance criteria

- [ ] Every checklist item passes, or has a linked follow-up issue.
- [ ] Final constants committed with the tuning rationale in the PR description.
- [ ] `npx tsc --noEmit` exits clean.
