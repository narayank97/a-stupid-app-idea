import Matter from 'matter-js';
import { FLAP_VELOCITY } from '../constants';
import { playFlap } from '../utils/sounds';

function triggerFlap(entities: Record<string, any>): void {
  const birdEntity = entities.bird;
  birdEntity.flapTick = (birdEntity.flapTick ?? 0) + 1;
  playFlap();
}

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

  if (!physics.dying) {
    if (physics.pendingFlap) {
      Matter.Body.setVelocity(bird, { x: bird.velocity.x, y: FLAP_VELOCITY });
      physics.pendingFlap = false;
      triggerFlap(entities);
    }

    touches
      .filter((touch) => touch.type === 'press')
      .forEach(() => {
        Matter.Body.setVelocity(bird, { x: bird.velocity.x, y: FLAP_VELOCITY });
        triggerFlap(entities);
      });
  }

  Matter.Engine.update(engine, time.delta);

  if (physics.collided && !physics.dying) {
    physics.dying = true;
    dispatch({ type: 'death' });
  }

  return entities;
}
