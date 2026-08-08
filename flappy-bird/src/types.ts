import Matter from 'matter-js';

export type GameStatus = 'ready' | 'playing' | 'gameOver';

export interface BirdEntity {
  body: Matter.Body;
  renderer: React.ComponentType<any>;
}

export interface PipePairEntity {
  topBody: Matter.Body;
  bottomBody: Matter.Body;
  scored: boolean; // has the bird passed this pair yet
  renderer: React.ComponentType<any>;
}

export interface GameEvent {
  type: 'game-over' | 'score';
}
