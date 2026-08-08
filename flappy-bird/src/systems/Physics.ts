import Matter from 'matter-js';
import { FLAP_VELOCITY } from '../constants';

export default function Physics(
  entities: Record<string, any>,
  { touches, time }: { touches: any[]; time: { delta: number }; dispatch: (event: any) => void }
) {
  const engine = entities.physics.engine as Matter.Engine;
  const bird = entities.bird.body as Matter.Body;

  touches
    .filter((touch) => touch.type === 'press')
    .forEach(() => {
      Matter.Body.setVelocity(bird, { x: bird.velocity.x, y: FLAP_VELOCITY });
    });

  Matter.Engine.update(engine, time.delta);

  return entities;
}
