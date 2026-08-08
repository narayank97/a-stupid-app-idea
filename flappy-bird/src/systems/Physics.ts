import Matter from 'matter-js';
import { FLAP_VELOCITY } from '../constants';

export default function Physics(
  entities: Record<string, any>,
  { touches, time, dispatch }: { touches: any[]; time: { delta: number }; dispatch: (event: any) => void }
) {
  const physics = entities.physics;
  const engine = physics.engine as Matter.Engine;
  const bird = entities.bird.body as Matter.Body;

  if (physics.gameOverDispatched) {
    return entities;
  }

  if (physics.pendingFlap) {
    Matter.Body.setVelocity(bird, { x: bird.velocity.x, y: FLAP_VELOCITY });
    physics.pendingFlap = false;
  }

  touches
    .filter((touch) => touch.type === 'press')
    .forEach(() => {
      Matter.Body.setVelocity(bird, { x: bird.velocity.x, y: FLAP_VELOCITY });
    });

  Matter.Engine.update(engine, time.delta);

  if (physics.collided && !physics.gameOverDispatched) {
    physics.gameOverDispatched = true;
    dispatch({ type: 'game-over' });
  }

  return entities;
}
