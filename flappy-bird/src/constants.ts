import { Dimensions } from 'react-native';

export const SCREEN_WIDTH = Dimensions.get('window').width;
export const SCREEN_HEIGHT = Dimensions.get('window').height;

// Bird
export const BIRD_WIDTH = 40;
export const BIRD_HEIGHT = 30;
export const BIRD_START_X = SCREEN_WIDTH / 4;
export const BIRD_START_Y = SCREEN_HEIGHT / 2;
export const FLAP_VELOCITY = -8; // upward impulse on tap

// Physics
export const GRAVITY = 0.8;

// Pipes
export const PIPE_WIDTH = 65;
export const PIPE_GAP = 200; // vertical gap the bird flies through
export const PIPE_SPEED = 3; // px per frame moving left
export const PIPE_SPACING = SCREEN_WIDTH * 0.75; // horizontal distance between pipe pairs
export const PIPE_COUNT = 3; // pairs kept alive and recycled
export const PIPE_MIN_EDGE = 80; // min distance of gap center from top/bottom

// Floor
export const FLOOR_HEIGHT = 80;
