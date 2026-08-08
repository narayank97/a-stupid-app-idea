import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { BIRD_HEIGHT, BIRD_WIDTH, WING_FLAP_MS } from '../constants';

interface BirdGraphicProps {
  width?: number;
  height?: number;
  rotation?: number;
  flapTick?: number;
}

export default function BirdGraphic({
  width = BIRD_WIDTH,
  height = BIRD_HEIGHT,
  rotation = 0,
  flapTick = 0,
}: BirdGraphicProps) {
  const wingScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (flapTick <= 0) {
      return;
    }
    wingScale.setValue(1);
    Animated.sequence([
      Animated.timing(wingScale, {
        toValue: 0.55,
        duration: WING_FLAP_MS / 2,
        useNativeDriver: true,
      }),
      Animated.timing(wingScale, {
        toValue: 1,
        duration: WING_FLAP_MS / 2,
        useNativeDriver: true,
      }),
    ]).start();
  }, [flapTick, wingScale]);

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          transform: [{ rotate: `${rotation}deg` }],
        },
      ]}
    >
      <View style={styles.body} />
      <Animated.View
        style={[
          styles.wing,
          {
            transform: [{ scaleY: wingScale }],
          },
        ]}
      />
      <View style={styles.eye}>
        <View style={styles.pupil} />
      </View>
      <View style={styles.beak} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  body: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#FFD700',
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#E6C200',
  },
  wing: {
    position: 'absolute',
    left: 4,
    top: '35%',
    width: '45%',
    height: '35%',
    backgroundColor: '#FFA500',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#E69500',
  },
  eye: {
    position: 'absolute',
    right: 6,
    top: '22%',
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pupil: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#000',
  },
  beak: {
    position: 'absolute',
    right: -4,
    top: '45%',
    width: 8,
    height: 6,
    backgroundColor: '#FF6347',
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
  },
});
