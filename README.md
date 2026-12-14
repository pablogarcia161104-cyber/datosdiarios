# DatosDiarios

Sistema automatizado de generación y renderizado de vídeos verticales para el canal @DatosDiarios26.

## Automatización actual

- GitHub Actions ejecuta el flujo diariamente a las 08:00, hora peninsular aproximada (07:00 UTC).
- Selecciona un tema de un catálogo editorial bilingüe con fuentes.
- Genera narración sintética en español e inglés mediante Edge TTS.
- Renderiza dos vídeos verticales 1080×1920 con Remotion.
- Guarda MP4 y metadatos como artefactos de GitHub Actions durante 7 días.

## Ejecutar localmente

Requiere Node.js 20 o superior y Python 3.11.

```bash
npm install
python -m pip install edge-tts
python scripts/generate_daily.py
npm run render:all
```

Los vídeos se guardan en `out/datosdiarios-es.mp4` y `out/datosdiarios-en.mp4`.

## Importante: límites actuales

- El catálogo de temas está curado en el código y rota automáticamente; todavía no hay un modelo generativo investigando noticias o creando temas nuevos cada día.
- Edge TTS depende de un servicio externo y puede cambiar o dejar de estar disponible.
- El flujo genera los vídeos y sus metadatos, pero **no los publica en YouTube**.
- La publicación automática requiere autorizar YouTube OAuth y guardar credenciales como secretos privados del repositorio. Nunca deben añadirse al código.
- Los vídeos deben revisarse antes de activar la publicación pública.

## Derechos y fuentes

Cada tema incluye una fuente de referencia que se añade a los metadatos de publicación. Las voces se generan mediante TTS; no se incluyen música ni clips de terceros.
