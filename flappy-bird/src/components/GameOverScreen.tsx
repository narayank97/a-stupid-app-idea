import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Score from './Score';

interface GameOverScreenProps {
  score: number;
  onPlayAgain: () => void;
  onMenu: () => void;
}

export default function GameOverScreen({
  score,
  onPlayAgain,
  onMenu,
}: GameOverScreenProps) {
  return (
    <View style={styles.overlay}>
      <View style={styles.panel}>
        <Text style={styles.title}>Game Over</Text>
        <Score value={score} variant="panel" />
        <TouchableOpacity style={styles.button} onPress={onPlayAgain}>
          <Text style={styles.buttonText}>Play Again</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.menuButton]} onPress={onMenu}>
          <Text style={styles.buttonText}>Menu</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  panel: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    minWidth: 220,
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
    marginTop: 8,
    minWidth: 160,
    alignItems: 'center',
  },
  menuButton: {
    backgroundColor: '#607D8B',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
