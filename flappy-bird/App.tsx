import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import Clouds from './src/components/Clouds';
import GameOverScreen from './src/components/GameOverScreen';
import Score from './src/components/Score';
import StartScreen from './src/components/StartScreen';
import { DEATH_DELAY_MS, DEATH_FLASH_MS } from './src/constants';
import { createEntities } from './src/entities';
import { Physics, Pipes } from './src/systems';
import { GameStatus } from './src/types';
import { loadSounds, playHit } from './src/utils/sounds';

type GameEngineRef = GameEngine & {
  swap: (entities: Record<string, unknown>) => Promise<void>;
};

export default function App() {
  const engineRef = useRef<GameEngineRef>(null);
  const [entities] = useState(() => createEntities());
  const [gameStatus, setGameStatus] = useState<GameStatus>('ready');
  const [score, setScore] = useState(0);
  const [showFlash, setShowFlash] = useState(false);
  const [isDying, setIsDying] = useState(false);
  const deathTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    void loadSounds();
    return () => {
      if (deathTimerRef.current) {
        clearTimeout(deathTimerRef.current);
      }
    };
  }, []);

  const setStatus = useCallback(
    (status: GameStatus, options?: { pendingFlap?: boolean }) => {
      if (status === 'ready' || status === 'playing') {
        const nextEntities = createEntities();
        if (options?.pendingFlap) {
          nextEntities.physics.pendingFlap = true;
        }
        engineRef.current?.swap(nextEntities);
        setScore(0);
        setShowFlash(false);
        setIsDying(false);
      }
      setGameStatus(status);
    },
    []
  );

  const handleEvent = useCallback((event: { type: string }) => {
    if (event.type === 'death') {
      playHit();
      setIsDying(true);
      setShowFlash(true);
      setTimeout(() => setShowFlash(false), DEATH_FLASH_MS);
      if (deathTimerRef.current) {
        clearTimeout(deathTimerRef.current);
      }
      deathTimerRef.current = setTimeout(() => {
        setIsDying(false);
        setGameStatus('gameOver');
      }, DEATH_DELAY_MS);
    } else if (event.type === 'score') {
      setScore((current) => current + 1);
    }
  }, []);

  const scrollFrozen = gameStatus !== 'playing' || isDying;

  return (
    <View style={styles.container}>
      <Clouds frozen={scrollFrozen} />
      <GameEngine
        ref={engineRef}
        style={styles.game}
        systems={[Physics, Pipes]}
        entities={entities}
        running={gameStatus === 'playing'}
        onEvent={handleEvent}
      />
      {showFlash && <View style={styles.flash} pointerEvents="none" />}
      {gameStatus === 'playing' && !isDying && <Score value={score} />}
      {gameStatus === 'ready' && (
        <StartScreen onStart={() => setStatus('playing', { pendingFlap: true })} />
      )}
      {gameStatus === 'gameOver' && (
        <GameOverScreen
          score={score}
          onPlayAgain={() => setStatus('playing')}
          onMenu={() => setStatus('ready')}
        />
      )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#87CEEB',
  },
  game: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  flash: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    zIndex: 10,
  },
});
