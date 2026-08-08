import Matter from 'matter-js';
import { StyleSheet, View } from 'react-native';
import { BIRD_HEIGHT, BIRD_WIDTH, FLAP_VELOCITY } from '../constants';

interface BirdProps {
  body: Matter.Body;
}

export default function Bird({ body }: BirdProps) {
  const width = BIRD_WIDTH;
  const height = BIRD_HEIGHT;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;
  const rotation = Math.max(
    -20,
    Math.min(60, body.velocity.y * (-20 / FLAP_VELOCITY))
  );

  return (
    <View
      style={[
        styles.bird,
        {
          left: x,
          top: y,
          width,
          height,
          transform: [{ rotate: `${rotation}deg` }],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  bird: {
    position: 'absolute',
    backgroundColor: '#FFD700',
    borderRadius: 4,
  },
});
