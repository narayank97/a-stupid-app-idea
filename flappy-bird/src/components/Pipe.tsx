import Matter from 'matter-js';
import { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';

interface PipeProps {
  body: Matter.Body;
}

export function Pipe({ body }: PipeProps) {
  const { min, max } = body.bounds;
  const width = max.x - min.x;
  const height = max.y - min.y;

  return (
    <View style={[styles.pipe, { left: min.x, top: min.y, width, height }]} />
  );
}

interface PipePairProps {
  topBody: Matter.Body;
  bottomBody: Matter.Body;
}

export default function PipePair({ topBody, bottomBody }: PipePairProps) {
  return (
    <Fragment>
      <Pipe body={topBody} />
      <Pipe body={bottomBody} />
    </Fragment>
  );
}

const styles = StyleSheet.create({
  pipe: {
    position: 'absolute',
    backgroundColor: '#2E8B57',
    borderWidth: 2,
    borderColor: '#1B5E3B',
  },
});
