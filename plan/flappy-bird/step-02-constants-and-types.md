# Step 2 — Game constants and shared types

## Goal

Define every tunable game value and shared TypeScript type in one place, so all later steps import from these files instead of hardcoding numbers.

## Depends on

Step 1 (project setup). Work inside `flappy-bird/`.

## Tasks

1. Fill in `src/constants.ts` with the following (use `Dimensions.get('window')` for screen size):

   ```ts
   import { Dimensions } from 'react-native';

   export const SCREEN_WIDTH = Dimensions.get('window').width;
   export const SCREEN_HEIGHT = Dimensions.get('window').height;

   // Bird
   export const BIRD_WIDTH = 40;
   export const BIRD_HEIGHT = 30;
   export const BIRD_START_X = SCREEN_WIDTH / 4;
   export const BIRD_START_Y = SCREEN_HEIGHT / 2;
   export const FLAP_VELOCITY = -8;        // upward impulse on tap

   // Physics
   export const GRAVITY = 0.8;

   // Pipes
   export const PIPE_WIDTH = 65;
   export const PIPE_GAP = 200;            // vertical gap the bird flies through
   export const PIPE_SPEED = 3;            // px per frame moving left
   export const PIPE_SPACING = SCREEN_WIDTH * 0.75; // horizontal distance between pipe pairs
   export const PIPE_COUNT = 3;            // pairs kept alive and recycled
   export const PIPE_MIN_EDGE = 80;        // min distance of gap center from top/bottom

   // Floor
   export const FLOOR_HEIGHT = 80;
   ```

2. Fill in `src/types.ts`:

   ```ts
   import Matter from 'matter-js';

   export type GameStatus = 'ready' | 'playing' | 'gameOver';

   export interface BirdEntity {
     body: Matter.Body;
     renderer: React.ComponentType<any>;
   }

   export interface PipePairEntity {
     topBody: Matter.Body;
     bottomBody: Matter.Body;
     scored: boolean;          // has the bird passed this pair yet
     renderer: React.ComponentType<any>;
   }

   export interface GameEvent {
     type: 'game-over' | 'score';
   }
   ```

3. Adjust field names/shapes if a later brief in this folder requires it, but keep the constant names exactly as listed — other steps reference them by name.
4. `npx tsc --noEmit` must pass.

## Acceptance criteria

- [ ] `src/constants.ts` exports every constant listed above.
- [ ] `src/types.ts` exports `GameStatus`, `BirdEntity`, `PipePairEntity`, `GameEvent`.
- [ ] No magic numbers were added anywhere else.
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

No components, systems, or entities yet.
