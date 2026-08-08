import { Platform, SafeAreaView, StatusBar, StyleSheet, Text } from 'react-native';

interface ScoreProps {
  value: number;
  variant?: 'hud' | 'panel';
}

export default function Score({ value, variant = 'hud' }: ScoreProps) {
  if (variant === 'panel') {
    return <Text style={styles.panelText}>Score: {value}</Text>;
  }

  return (
    <SafeAreaView style={styles.container} pointerEvents="none">
      <Text style={styles.score}>{value}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1,
  },
  score: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  panelText: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
});
