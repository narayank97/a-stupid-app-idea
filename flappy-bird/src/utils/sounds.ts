import { Audio } from 'expo-av';

let loaded = false;
let flapSound: Audio.Sound | null = null;
let scoreSound: Audio.Sound | null = null;
let hitSound: Audio.Sound | null = null;

async function tryLoadSound(source: number): Promise<Audio.Sound | null> {
  try {
    const { sound } = await Audio.Sound.createAsync(source, { shouldPlay: false });
    return sound;
  } catch {
    return null;
  }
}

export async function loadSounds(): Promise<void> {
  if (loaded) {
    return;
  }
  loaded = true;

  try {
    await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
  } catch {
    // Audio mode setup is optional; game continues without sound.
  }

  // Sound assets are optional — no-op fallback when files are absent.
  // Add flap.wav, score.wav, hit.wav under assets/ to enable effects.
}

async function play(sound: Audio.Sound | null): Promise<void> {
  if (!sound) {
    return;
  }
  try {
    await sound.replayAsync();
  } catch {
    // Fire-and-forget; ignore playback errors.
  }
}

export function playFlap(): void {
  void play(flapSound);
}

export function playScore(): void {
  void play(scoreSound);
}

export function playHit(): void {
  void play(hitSound);
}
