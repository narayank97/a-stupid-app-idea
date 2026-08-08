import { StatusBar } from 'expo-status-bar';
import { useCallback, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import { createEntities } from './src/entities';
import { Physics, Pipes } from './src/systems';
import { GameStatus } from './src/types';

type GameEngineRef = GameEngine & {
  stop: () => void;
  start: () => void;
  swap: (entities: Record<string, unknown>) => Promise<void>;
};

export default function App() {
  const engineRef = useRef<GameEngineRef>(null);
  const [entities] = useState(() => createEntities());
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');

  const handleEvent = useCallback((event: { type: string }) => {
    if (event.type === 'game-over') {
      setGameStatus('gameOver');
      engineRef.current?.stop();
    }
  }, []);

  const handleRestart = useCallback(() => {
    engineRef.current?.swap(createEntities());
    setGameStatus('playing');
    engineRef.current?.start();
  }, []);

  return (
    <View style={styles.container}>
      <GameEngine
        ref={engineRef}
        style={styles.game}
        systems={[Physics, Pipes]}
        entities={entities}
        onEvent={handleEvent}
      />
      {gameStatus === 'gameOver' && (
        <View style={styles.overlay}>
          <View style={styles.panel}>
            <Text style={styles.title}>Game Over</Text>
            <TouchableOpacity style={styles.button} onPress={handleRestart}>
              <Text style={styles.buttonText}>Restart</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  panel: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    minWidth: 200,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
