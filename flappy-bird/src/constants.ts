import { Dimensions } from 'react-native';

export const SCREEN_WIDTH = Dimensions.get('window').width;
export const SCREEN_HEIGHT = Dimensions.get('window').height;

// Bird
export const BIRD_WIDTH = 40;
export const BIRD_HEIGHT = 30;
export const BIRD_START_X = SCREEN_WIDTH / 4;
export const BIRD_START_Y = SCREEN_HEIGHT / 2;
export const FLAP_VELOCITY = -8; // upward impulse on tap (~1/4 screen climb)

// Physics
export const GRAVITY = 0.75; // slightly floatier arc for clearer tap feedback

// Pipes
export const PIPE_WIDTH = 65;
export const PIPE_GAP = 210; // vertical gap the bird flies through (tuned up from 200)
export const PIPE_SPEED = 3; // px per frame moving left
export const PIPE_SPACING = SCREEN_WIDTH * 0.75; // horizontal distance between pipe pairs
export const PIPE_COUNT = 3; // pairs kept alive and recycled
export const PIPE_MIN_EDGE = 80; // min distance of gap center from top/bottom

// Floor
export const FLOOR_HEIGHT = 80;
export const FLOOR_STRIPE_WIDTH = 24;

// Visual polish
export const SKY_COLOR = '#87CEEB';
export const PIPE_CAP_OVERHANG = 8;
export const PIPE_CAP_HEIGHT = 24;
export const CLOUD_COUNT = 3;
export const CLOUD_SPEEDS = [0.3, 0.5, 0.7]; // fraction of PIPE_SPEED
export const DEATH_FLASH_MS = 100;
export const DEATH_DELAY_MS = 500;
export const WING_FLAP_MS = 150;
