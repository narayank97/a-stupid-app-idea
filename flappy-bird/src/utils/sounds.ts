// Sound is optional and not wired to assets yet.
// expo-av is intentionally not imported here so the game runs in Expo Go even
// when the native ExponentAV module isn't available (e.g. SDK mismatch).
// To enable sound later: update Expo Go to match the project SDK, then restore
// expo-av and add flap.wav / score.wav / hit.wav under assets/.

export async function loadSounds(): Promise<void> {
  // no-op
}

export function playFlap(): void {
  // no-op
}

export function playScore(): void {
  // no-op
}

export function playHit(): void {
  // no-op
}
