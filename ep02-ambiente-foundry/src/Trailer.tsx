import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import timing from './timing.json';
import {Scene01} from './scenes/Scene01';
import {Scene02} from './scenes/Scene02';
import {Scene03} from './scenes/Scene03';
import {Scene04} from './scenes/Scene04';
import {Scene05} from './scenes/Scene05';
import {Scene06} from './scenes/Scene06';

const scenes = [Scene01, Scene02, Scene03, Scene04, Scene05, Scene06];

export const Trailer: React.FC = () => {
  return (
    <>
      {timing.scenes.map((scene, i) => {
        const Scene = scenes[i];
        return (
          <Sequence key={scene.id} from={scene.fromFrame} durationInFrames={scene.durationFrames} name={scene.id}>
            <Scene />
            <Audio src={staticFile(scene.audioFile)} />
          </Sequence>
        );
      })}
    </>
  );
};
