import Matter from 'matter-js';
import { PIPE_SPEED, PIPE_SPACING } from '../constants';
import { playScore } from '../utils/sounds';
import { randomGapCenterY, repositionPipePair } from '../utils/pipes';

function pipeKeys(entities: Record<string, unknown>): string[] {
  return Object.keys(entities).filter((key) => key.startsWith('pipe'));
}

function rightmostPipeX(entities: Record<string, any>, keys: string[]): number {
  let rightmostX = -Infinity;
  for (const key of keys) {
    const x = entities[key].topBody.position.x as number;
    if (x > rightmostX) {
      rightmostX = x;
    }
  }
  return rightmostX;
}

export default function Pipes(
  entities: Record<string, any>,
  { dispatch }: { dispatch: (event: { type: string }) => void }
) {
  const physics = entities.physics;
  if (physics.dying || physics.gameOverDispatched) {
    return entities;
  }

  const keys = pipeKeys(entities);
  const bird = entities.bird.body as Matter.Body;
  const birdLeftEdge = bird.bounds.min.x;

  for (const key of keys) {
    const pair = entities[key];
    for (const body of [pair.topBody, pair.bottomBody] as Matter.Body[]) {
      Matter.Body.setPosition(body, {
        x: body.position.x - PIPE_SPEED,
        y: body.position.y,
      });
    }
  }

  entities.floor.scrollX = ((entities.floor.scrollX ?? 0) + PIPE_SPEED) % 10000;

  for (const key of keys) {
    const pair = entities[key];
    if (!pair.scored) {
      const rightEdge = pair.topBody.bounds.max.x as number;
      if (rightEdge < birdLeftEdge) {
        pair.scored = true;
        playScore();
        dispatch({ type: 'score' });
      }
    }
  }

  for (const key of keys) {
    const pair = entities[key];
    const rightEdge = pair.topBody.bounds.max.x as number;

    if (rightEdge < 0) {
      const newX = rightmostPipeX(entities, keys) + PIPE_SPACING;
      const newGapY = randomGapCenterY();
      repositionPipePair(pair.topBody, pair.bottomBody, newX, newGapY);
      pair.scored = false;
    }
  }

  return entities;
}
