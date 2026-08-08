import { StatusBar } from 'expo-status-bar';
import { useCallback, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import GameOverScreen from './src/components/GameOverScreen';
import Score from './src/components/Score';
import StartScreen from './src/components/StartScreen';
import { createEntities } from './src/entities';
import { Physics, Pipes } from './src/systems';
import { GameStatus } from './src/types';

type GameEngineRef = GameEngine & {
  swap: (entities: Record<string, unknown>) => Promise<void>;
};

export default function App() {
  const engineRef = useRef<GameEngineRef>(null);
  const [entities] = useState(() => createEntities());
  const [gameStatus, setGameStatus] = useState<GameStatus>('ready');
  const [score, setScore] = useState(0);

  const setStatus = useCallback(
    (status: GameStatus, options?: { pendingFlap?: boolean }) => {
      if (status === 'ready' || status === 'playing') {
        const nextEntities = createEntities();
        if (options?.pendingFlap) {
          nextEntities.physics.pendingFlap = true;
        }
        engineRef.current?.swap(nextEntities);
        setScore(0);
      }
      setGameStatus(status);
    },
    []
  );

  const handleEvent = useCallback((event: { type: string }) => {
    if (event.type === 'game-over') {
      setGameStatus('gameOver');
    } else if (event.type === 'score') {
      setScore((current) => current + 1);
    }
  }, []);

  return (
    <View style={styles.container}>
      <GameEngine
        ref={engineRef}
        style={styles.game}
        systems={[Physics, Pipes]}
        entities={entities}
        running={gameStatus === 'playing'}
        onEvent={handleEvent}
      />
      {gameStatus === 'playing' && <Score value={score} />}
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
    backgroundColor: '#87CEEB',
  },
});
