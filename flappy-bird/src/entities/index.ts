import Matter from 'matter-js';
import Bird from '../components/Bird';
import Floor from '../components/Floor';
import {
  BIRD_HEIGHT,
  BIRD_START_X,
  BIRD_START_Y,
  BIRD_WIDTH,
  FLOOR_HEIGHT,
  GRAVITY,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '../constants';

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

  Matter.World.add(world, [bird, floor, ceiling]);

  return {
    physics: { engine, world },
    bird: { body: bird, renderer: Bird },
    floor: { body: floor, renderer: Floor },
    ceiling: { body: ceiling },
  };
}
