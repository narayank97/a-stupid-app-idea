import Matter from 'matter-js';
import { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';
import { PIPE_CAP_HEIGHT, PIPE_CAP_OVERHANG } from '../constants';

interface PipeProps {
  body: Matter.Body;
  capPosition: 'top' | 'bottom';
}

export function Pipe({ body, capPosition }: PipeProps) {
  const { min, max } = body.bounds;
  const width = max.x - min.x;
  const height = max.y - min.y;
  const capWidth = width + PIPE_CAP_OVERHANG * 2;

  return (
    <View style={[styles.pipe, { left: min.x, top: min.y, width, height }]}>
      <View
        style={[
          styles.cap,
          {
            width: capWidth,
            height: PIPE_CAP_HEIGHT,
            left: -PIPE_CAP_OVERHANG,
            ...(capPosition === 'top'
              ? { top: 0 }
              : { bottom: 0 }),
          },
        ]}
      />
    </View>
  );
}

interface PipePairProps {
  topBody: Matter.Body;
  bottomBody: Matter.Body;
}

export default function PipePair({ topBody, bottomBody }: PipePairProps) {
  return (
    <Fragment>
      <Pipe body={topBody} capPosition="bottom" />
      <Pipe body={bottomBody} capPosition="top" />
    </Fragment>
  );
}

const styles = StyleSheet.create({
  pipe: {
    position: 'absolute',
    backgroundColor: '#2E8B57',
    borderWidth: 2,
    borderColor: '#1B5E3B',
    overflow: 'visible',
  },
  cap: {
    position: 'absolute',
    backgroundColor: '#2E8B57',
    borderWidth: 2,
    borderColor: '#1B5E3B',
  },
});
