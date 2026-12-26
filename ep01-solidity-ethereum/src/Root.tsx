import React from 'react';
import {Composition} from 'remotion';
import {Trailer} from './Trailer';
import timing from './timing.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SolidityEp01"
        component={Trailer}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={timing.width}
        height={timing.height}
      />
    </>
  );
};
