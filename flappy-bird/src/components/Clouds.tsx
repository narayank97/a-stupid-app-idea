import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import {
  CLOUD_COUNT,
  CLOUD_SPEEDS,
  PIPE_SPEED,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
  SKY_COLOR,
} from '../constants';

interface CloudsProps {
  frozen?: boolean;
}

const CLOUD_LAYOUT = [
  { top: SCREEN_HEIGHT * 0.12, width: 90, height: 36, left: SCREEN_WIDTH * 0.1 },
  { top: SCREEN_HEIGHT * 0.22, width: 120, height: 44, left: SCREEN_WIDTH * 0.55 },
  { top: SCREEN_HEIGHT * 0.08, width: 70, height: 28, left: SCREEN_WIDTH * 0.35 },
];

function CloudShape({ width, height }: { width: number; height: number }) {
  const puff = height * 0.55;
  return (
    <View style={[styles.cloud, { width, height }]}>
      <View style={[styles.puff, { width: puff, height: puff, borderRadius: puff / 2, left: 0, top: height - puff }]} />
      <View style={[styles.puff, { width: puff * 1.2, height: puff * 1.1, borderRadius: puff * 0.6, left: width * 0.2, top: height - puff * 1.05 }]} />
      <View style={[styles.puff, { width: puff * 0.9, height: puff * 0.9, borderRadius: puff * 0.45, left: width * 0.55, top: height - puff * 0.95 }]} />
    </View>
  );
}

export default function Clouds({ frozen = false }: CloudsProps) {
  const animations = useRef(
    CLOUD_LAYOUT.map((_, index) => new Animated.Value(0))
  ).current;

  useEffect(() => {
    if (frozen) {
      animations.forEach((value) => value.stopAnimation());
      return;
    }

    const loops = animations.map((value, index) => {
      const speed = CLOUD_SPEEDS[index % CLOUD_SPEEDS.length] * PIPE_SPEED;
      const duration = Math.max(8000, (SCREEN_WIDTH * 2) / speed * 16);

      value.setValue(0);
      return Animated.loop(
        Animated.timing(value, {
          toValue: 1,
          duration,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );
    });

    loops.forEach((loop) => loop.start());
    return () => loops.forEach((loop) => loop.stop());
  }, [frozen, animations]);

  return (
    <View style={styles.container} pointerEvents="none">
      {CLOUD_LAYOUT.slice(0, CLOUD_COUNT).map((cloud, index) => {
        const translateX = animations[index].interpolate({
          inputRange: [0, 1],
          outputRange: [0, -(SCREEN_WIDTH + cloud.width)],
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.cloudRow,
              {
                top: cloud.top,
                left: cloud.left,
                transform: [{ translateX }],
              },
            ]}
          >
            <CloudShape width={cloud.width} height={cloud.height} />
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: SKY_COLOR,
  },
  cloudRow: {
    position: 'absolute',
  },
  cloud: {
    position: 'relative',
  },
  puff: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
});
