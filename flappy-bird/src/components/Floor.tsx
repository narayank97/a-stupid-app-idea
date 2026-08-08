import Matter from 'matter-js';
import { StyleSheet, View } from 'react-native';
import { FLOOR_HEIGHT, SCREEN_WIDTH } from '../constants';

interface FloorProps {
  body: Matter.Body;
}

export default function Floor({ body }: FloorProps) {
  const width = SCREEN_WIDTH;
  const height = FLOOR_HEIGHT;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;

  return (
    <View style={[styles.container, { left: x, top: y, width, height }]}>
      <View style={styles.strip} />
      <View style={styles.base} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
  },
  strip: {
    height: FLOOR_HEIGHT / 10,
    backgroundColor: '#DED895',
  },
  base: {
    flex: 1,
    backgroundColor: '#8B4513',
  },
});
