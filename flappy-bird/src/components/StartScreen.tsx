import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { BIRD_HEIGHT, BIRD_WIDTH } from '../constants';
import BirdGraphic from './BirdGraphic';

interface StartScreenProps {
  highScore: number;
  onStart: () => void;
}

export default function StartScreen({ highScore, onStart }: StartScreenProps) {
  const pulse = useRef(new Animated.Value(1)).current;
  const [flapFrame, setFlapFrame] = useState(0);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.15,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();

    const flapInterval = setInterval(() => {
      setFlapFrame((frame) => frame + 1);
    }, 600);

    return () => {
      animation.stop();
      clearInterval(flapInterval);
    };
  }, [pulse]);

  return (
    <Pressable style={styles.overlay} onPress={onStart}>
      <Text style={styles.title}>Flappy Bird</Text>
      <Text style={styles.bestScore}>Best: {highScore}</Text>
      <BirdGraphic
        width={BIRD_WIDTH}
        height={BIRD_HEIGHT}
        flapTick={flapFrame}
      />
      <Animated.Text style={[styles.hint, { transform: [{ scale: pulse }] }]}>
        Tap to Start
      </Animated.Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  bestScore: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  hint: {
    fontSize: 24,
    fontWeight: '600',
    color: '#fff',
    marginTop: 48,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
