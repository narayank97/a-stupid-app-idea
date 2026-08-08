import Matter from 'matter-js';
import { StyleSheet, View } from 'react-native';
import { FLOOR_HEIGHT, FLOOR_STRIPE_WIDTH, SCREEN_WIDTH } from '../constants';

interface FloorProps {
  body: Matter.Body;
  scrollX?: number;
}

export default function Floor({ body, scrollX = 0 }: FloorProps) {
  const width = SCREEN_WIDTH;
  const height = FLOOR_HEIGHT;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;
  const offset = ((scrollX % FLOOR_STRIPE_WIDTH) + FLOOR_STRIPE_WIDTH) % FLOOR_STRIPE_WIDTH;
  const stripeCount = Math.ceil(width / FLOOR_STRIPE_WIDTH) + 2;

  return (
    <View style={[styles.container, { left: x, top: y, width, height }]}>
      <View style={[styles.strip, { transform: [{ translateX: -offset }] }]}>
        {Array.from({ length: stripeCount }, (_, index) => (
          <View
            key={index}
            style={[
              styles.stripe,
              index % 2 === 0 ? styles.stripeLight : styles.stripeDark,
            ]}
          />
        ))}
      </View>
      <View style={styles.base} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    overflow: 'hidden',
  },
  strip: {
    flexDirection: 'row',
    height: FLOOR_HEIGHT / 5,
  },
  stripe: {
    width: FLOOR_STRIPE_WIDTH,
    height: '100%',
  },
  stripeLight: {
    backgroundColor: '#DED895',
  },
  stripeDark: {
    backgroundColor: '#C4B87A',
  },
  base: {
    flex: 1,
    backgroundColor: '#8B4513',
  },
});
