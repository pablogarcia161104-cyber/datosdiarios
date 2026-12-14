import React from 'react';
import {Composition} from 'remotion';
import {DatosDiariosVideo} from './Video';
import content from './content.json';

export const Root: React.FC = () => (
  <>
    <Composition id="DatosDiariosES" component={DatosDiariosVideo} durationInFrames={900} fps={30} width={1080} height={1920} defaultProps={{...content.es, audioFile:'audio-es.mp3', language:'es'}} />
    <Composition id="DatosDiariosEN" component={DatosDiariosVideo} durationInFrames={900} fps={30} width={1080} height={1920} defaultProps={{...content.en, audioFile:'audio-en.mp3', language:'en'}} />
  </>
);