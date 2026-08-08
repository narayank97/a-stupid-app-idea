import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'flappy:highScore';

export async function getHighScore(): Promise<number> {
  try {
    const value = await AsyncStorage.getItem(KEY);
    if (value === null) {
      return 0;
    }
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

export async function setHighScore(score: number): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, String(score));
  } catch {
    // Storage failure should never crash the game.
  }
}
