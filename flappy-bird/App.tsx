import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import { createEntities } from './src/entities';
import { Physics, Pipes } from './src/systems';

export default function App() {
  return (
    <View style={styles.container}>
      <GameEngine
        style={styles.game}
        systems={[Physics, Pipes]}
        entities={createEntities()}
      />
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
