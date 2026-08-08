import Matter from 'matter-js';
import { StyleSheet, View } from 'react-native';
import { BIRD_HEIGHT, BIRD_WIDTH, FLAP_VELOCITY } from '../constants';
import BirdGraphic from './BirdGraphic';

interface BirdProps {
  body: Matter.Body;
  flapTick?: number;
}

export default function Bird({ body, flapTick = 0 }: BirdProps) {
  const width = BIRD_WIDTH;
  const height = BIRD_HEIGHT;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;
  const rotation = Math.max(
    -20,
    Math.min(60, body.velocity.y * (-20 / FLAP_VELOCITY))
  );

  return (
    <View style={[styles.wrapper, { left: x, top: y, width, height }]}>
      <BirdGraphic width={width} height={height} rotation={rotation} flapTick={flapTick} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
  },
});
