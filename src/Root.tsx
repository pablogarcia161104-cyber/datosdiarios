import React from 'react';
import {Composition} from 'remotion';
import {DatosDiariosVideo} from './Video';

export const Root: React.FC = () => (
  <Composition
    id="DatosDiarios"
    component={DatosDiariosVideo}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      title: '¿Por qué el cielo es azul?',
      subtitle: 'La luz del Sol esconde un pequeño truco',
      fact: 'La atmósfera dispersa más la luz azul que la roja.',
      scenes: [
        'La luz del Sol parece blanca, pero contiene muchos colores.',
        'Al entrar en la atmósfera, la luz choca con moléculas del aire.',
        'La luz azul se dispersa en muchas direcciones y llega a nuestros ojos.',
        'Por eso vemos el cielo azul durante el día.'
      ],
      accent: '#72D6FF'
    }}
  />
);