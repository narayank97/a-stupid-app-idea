import Matter from 'matter-js';
import {
  FLOOR_HEIGHT,
  PIPE_GAP,
  PIPE_MIN_EDGE,
  PIPE_WIDTH,
  SCREEN_HEIGHT,
} from '../constants';

export function randomGapCenterY(): number {
  const minY = PIPE_MIN_EDGE + PIPE_GAP / 2;
  const maxY = SCREEN_HEIGHT - FLOOR_HEIGHT - PIPE_MIN_EDGE - PIPE_GAP / 2;
  return minY + Math.random() * (maxY - minY);
}

export function pipeBodiesForGap(
  x: number,
  gapCenterY: number
): { topBody: Matter.Body; bottomBody: Matter.Body } {
  const gapTop = gapCenterY - PIPE_GAP / 2;
  const gapBottom = gapCenterY + PIPE_GAP / 2;
  const floorTop = SCREEN_HEIGHT - FLOOR_HEIGHT;

  const topHeight = gapTop;
  const topBody = Matter.Bodies.rectangle(x, topHeight / 2, PIPE_WIDTH, topHeight, {
    isStatic: true,
    label: 'pipe',
  });

  const bottomHeight = floorTop - gapBottom;
  const bottomBody = Matter.Bodies.rectangle(
    x,
    gapBottom + bottomHeight / 2,
    PIPE_WIDTH,
    bottomHeight,
    { isStatic: true, label: 'pipe' }
  );

  return { topBody, bottomBody };
}

export function repositionPipePair(
  topBody: Matter.Body,
  bottomBody: Matter.Body,
  x: number,
  gapCenterY: number
): void {
  const { topBody: newTop, bottomBody: newBottom } = pipeBodiesForGap(x, gapCenterY);
  Matter.Body.setVertices(topBody, newTop.vertices);
  Matter.Body.setVertices(bottomBody, newBottom.vertices);
  Matter.Body.setPosition(topBody, newTop.position);
  Matter.Body.setPosition(bottomBody, newBottom.position);
}
