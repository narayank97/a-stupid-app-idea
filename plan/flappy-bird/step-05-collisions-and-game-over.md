# Step 5 — Collision detection and game over

## Goal

The run ends when the bird hits a pipe or the floor. The game engine stops and a `game-over` event is dispatched up to the app shell.

## Depends on

Step 4 (pipes). Work inside `flappy-bird/`.

## Tasks

1. **Collision listener** — in `createEntities()` (or a setup function it calls):
   - Register `Matter.Events.on(engine, 'collisionStart', handler)`.
   - In the handler, inspect each collision pair. If one body is labeled `bird` and the other is labeled `pipe` or `floor`, set a flag the physics system can read (e.g. `world` plugin field or a mutable `gameState` object stored on the `physics` entity: `physics.collided = true`).
   - Hitting the `ceiling` is NOT game over (matches original Flappy Bird behavior — the bird just can't leave the top).

2. **Physics system update** — `src/systems/Physics.ts`:
   - After stepping the engine, if the collided flag is set, call `dispatch({ type: 'game-over' })` exactly once.

3. **App shell handling** — `App.tsx`:
   - Hold a `ref` to the `GameEngine` and a `gameStatus: GameStatus` state (from `src/types.ts`), initially `'playing'` (start screen comes in Step 7).
   - Pass `onEvent={handleEvent}` to `GameEngine`. On `'game-over'`: set `gameStatus` to `'gameOver'` and call `engineRef.current.stop()`.
   - When status is `'gameOver'`, overlay a centered semi-transparent panel with "Game Over" text and a "Restart" button.
   - Restart: rebuild entities with `engineRef.current.swap(createEntities())`, set status back to `'playing'`, call `engineRef.current.start()`. Ensure the old matter engine/listeners are not leaked — `createEntities()` must build a fresh `Matter.Engine` each call and the collision listener must be attached to the new engine.

4. Test: fly into a pipe → game over; fall to the floor → game over; touch the ceiling → keeps playing; restart works repeatedly without slowdown (no listener/engine leaks). `npx tsc --noEmit` must pass.

## Acceptance criteria

- [ ] Colliding with any pipe or the floor freezes gameplay and shows the Game Over overlay.
- [ ] Ceiling contact does not end the game.
- [ ] Restart produces a fresh run (bird at start position, pipes reset, gravity working).
- [ ] Restarting 5+ times in a row causes no crash, duplicate events, or performance drop.
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

No scoring, start screen, sounds, or high-score persistence.
