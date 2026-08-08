# Step 3 — Bird entity, physics world, and tap-to-flap

## Goal

A bird that falls under gravity and flaps upward on tap, rendered on screen inside a running `react-native-game-engine` loop. No pipes yet.

## Depends on

Step 2 (constants and types). Work inside `flappy-bird/`.

## Tasks

1. **Bird renderer** — `src/components/Bird.tsx`:
   - Props: `{ body: Matter.Body }`.
   - Render an absolutely-positioned `View` at the body's position (matter-js positions are the body center; offset by half width/height).
   - Size from `BIRD_WIDTH`/`BIRD_HEIGHT`, yellow background (`#FFD700`), slight border radius, small rotation based on `body.velocity.y` (clamp between -20° and 60°) so the bird tilts up when flapping and down when falling.

2. **Entities factory** — `src/entities/index.ts`:
   - Export a `createEntities()` function that:
     - Creates a `Matter.Engine` with `engine.gravity.y = GRAVITY` (scaled appropriately; matter default gravity y is 1, tune with the constant).
     - Creates the bird body: `Matter.Bodies.rectangle(BIRD_START_X, BIRD_START_Y, BIRD_WIDTH, BIRD_HEIGHT, { label: 'bird' })`.
     - Creates a static floor body at the bottom: full screen width, `FLOOR_HEIGHT` tall, `label: 'floor'`.
     - Creates a static ceiling body just above the screen, `label: 'ceiling'`.
     - Adds all bodies to the world.
     - Returns the entity map: `{ physics: { engine, world }, bird: { body, renderer: Bird }, floor: {...}, ceiling: {...} }`.

3. **Floor renderer** — `src/components/Floor.tsx`: absolutely-positioned green-brown (`#DED895` top strip on `#8B4513`, or a single `#8B4513` block) rectangle at the bottom of the screen. The ceiling needs no renderer.

4. **Physics system** — `src/systems/Physics.ts`:
   - Signature: `(entities, { touches, time, dispatch }) => entities`.
   - On any `press` touch: set the bird's vertical velocity to `FLAP_VELOCITY` via `Matter.Body.setVelocity`.
   - Step the engine: `Matter.Engine.update(engine, time.delta)`.
   - Export from `src/systems/index.ts`.

5. **Wire up `App.tsx`**:
   - Render `<GameEngine systems={[Physics]} entities={createEntities()} />` over the sky-blue background.
   - Wrap in a full-screen `View`; keep the status bar visible.

6. Run the app: the bird must fall, land on the floor, and flap upward on tap. `npx tsc --noEmit` must pass.

## Acceptance criteria

- [ ] Bird renders and falls under gravity on launch.
- [ ] Tapping anywhere makes the bird jump upward.
- [ ] Bird rests on the floor instead of falling off screen; ceiling stops it flying off the top.
- [ ] Bird tilts with vertical velocity.
- [ ] All numbers come from `src/constants.ts`.
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

No pipes, scoring, game-over handling, or screens.
