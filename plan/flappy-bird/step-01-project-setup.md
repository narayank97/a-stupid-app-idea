# Step 1 — Project setup

## Goal

Bootstrap an Expo + TypeScript React Native project with all game dependencies installed and the folder skeleton in place, so later steps only add code.

## Depends on

Nothing. This is the first step.

## Tasks

1. From the repo root, create the Expo app in a folder named `flappy-bird`:
   ```bash
   npx create-expo-app@latest flappy-bird --template blank-typescript
   ```
2. Install game dependencies inside `flappy-bird/`:
   ```bash
   npx expo install react-native-game-engine matter-js @react-native-async-storage/async-storage expo-av
   npm install --save-dev @types/matter-js
   ```
3. Create the folder skeleton (empty placeholder files are fine, each exporting nothing yet):
   ```
   flappy-bird/src/constants.ts
   flappy-bird/src/types.ts
   flappy-bird/src/entities/index.ts
   flappy-bird/src/systems/index.ts
   flappy-bird/src/components/.gitkeep
   flappy-bird/src/utils/storage.ts
   ```
4. Replace the default `App.tsx` content with a minimal placeholder: a full-screen `View` with a sky-blue background (`#87CEEB`) and centered text "Flappy Bird". Keep the default export.
5. Confirm the app starts: `npx expo start` and load it in a simulator or Expo Go (or at minimum confirm the bundler starts with no errors).
6. Ensure `npx tsc --noEmit` passes.

## Acceptance criteria

- [ ] `flappy-bird/` contains an Expo TypeScript app.
- [ ] All dependencies above are in `package.json`.
- [ ] Folder skeleton exists exactly as listed.
- [ ] App boots to a sky-blue screen with "Flappy Bird" text.
- [ ] `npx tsc --noEmit` exits clean.

## Out of scope

Do not write any game logic, physics, or components beyond the placeholder screen.
