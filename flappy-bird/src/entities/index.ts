import Matter from 'matter-js';
import Bird from '../components/Bird';
import Floor from '../components/Floor';
import PipePair from '../components/Pipe';
import {
  BIRD_HEIGHT,
  BIRD_START_X,
  BIRD_START_Y,
  BIRD_WIDTH,
  FLOOR_HEIGHT,
  GRAVITY,
  PIPE_COUNT,
  PIPE_SPACING,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '../constants';
import { pipeBodiesForGap, randomGapCenterY } from '../utils/pipes';

export function createEntities() {
  const engine = Matter.Engine.create({ enableSleeping: false });
  engine.gravity.y = GRAVITY;

  const world = engine.world;

  const bird = Matter.Bodies.rectangle(
    BIRD_START_X,
    BIRD_START_Y,
    BIRD_WIDTH,
    BIRD_HEIGHT,
    { label: 'bird' }
  );

  const floor = Matter.Bodies.rectangle(
    SCREEN_WIDTH / 2,
    SCREEN_HEIGHT - FLOOR_HEIGHT / 2,
    SCREEN_WIDTH,
    FLOOR_HEIGHT,
    { isStatic: true, label: 'floor' }
  );

  const ceiling = Matter.Bodies.rectangle(
    SCREEN_WIDTH / 2,
    -FLOOR_HEIGHT / 2,
    SCREEN_WIDTH,
    FLOOR_HEIGHT,
    { isStatic: true, label: 'ceiling' }
  );

  const pipeBodies: Matter.Body[] = [];
  const pipeEntities: Record<string, unknown> = {};

  for (let i = 1; i <= PIPE_COUNT; i++) {
    const x = SCREEN_WIDTH + i * PIPE_SPACING;
    const gapCenterY = randomGapCenterY();
    const { topBody, bottomBody } = pipeBodiesForGap(x, gapCenterY);
    pipeBodies.push(topBody, bottomBody);
    pipeEntities[`pipe${i}`] = {
      topBody,
      bottomBody,
      scored: false,
      renderer: PipePair,
    };
  }

  Matter.World.add(world, [bird, floor, ceiling, ...pipeBodies]);

  const physics: {
    engine: Matter.Engine;
    world: Matter.World;
    collided: boolean;
    dying: boolean;
    gameOverDispatched: boolean;
    pendingFlap: boolean;
    cleanup?: () => void;
  } = {
    engine,
    world,
    collided: false,
    dying: false,
    gameOverDispatched: false,
    pendingFlap: false,
  };

  const onCollisionStart = (event: Matter.IEventCollision<Matter.Engine>) => {
    for (const pair of event.pairs) {
      const labels = [pair.bodyA.label, pair.bodyB.label];
      const hitBird = labels.includes('bird');
      const hitPipeOrFloor = labels.includes('pipe') || labels.includes('floor');
      if (hitBird && hitPipeOrFloor) {
        physics.collided = true;
      }
    }
  };

  Matter.Events.on(engine, 'collisionStart', onCollisionStart);

  physics.cleanup = () => {
    Matter.Events.off(engine, 'collisionStart', onCollisionStart);
    Matter.Engine.clear(engine);
  };

  return {
    physics,
    bird: { body: bird, renderer: Bird, flapTick: 0 },
    floor: { body: floor, renderer: Floor, scrollX: 0 },
    ceiling: { body: ceiling },
    ...pipeEntities,
  };
}
