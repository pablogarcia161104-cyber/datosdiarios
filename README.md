# DatosDiarios

Sistema automatizado de generación y renderizado de vídeos verticales para el canal @DatosDiarios26.

## Automatización actual

- GitHub Actions ejecuta el flujo diariamente a las 08:00, hora peninsular aproximada (07:00 UTC), y permite ejecución manual.
- Selecciona un tema de un catálogo editorial bilingüe con fuentes.
- Genera narración sintética en español e inglés mediante Edge TTS.
- Renderiza dos vídeos verticales 1080×1920 con Remotion.
- Si los secretos de YouTube OAuth están configurados, intenta subir y programar los vídeos automáticamente.
- Guarda los MP4 y metadatos como artefactos de GitHub Actions durante 7 días, incluso si falla la subida.

## Ejecutar localmente

Requiere Node.js 20 o superior y Python 3.11.

```bash
npm install
python -m pip install edge-tts
python scripts/generate_daily.py
npm run render:all
```

Los vídeos se guardan en `out/datosdiarios-es.mp4` y `out/datosdiarios-en.mp4`.

## Límites actuales

- El catálogo de temas está curado en el código y rota automáticamente; todavía no hay un modelo generativo investigando noticias o creando temas nuevos cada día.
- Edge TTS depende de un servicio externo y puede cambiar o dejar de estar disponible.
- YouTube aplica límites de subida que varían según la cuenta, la región y el historial del canal. Si la API responde `uploadLimitExceeded`, la subida no se ha realizado; el flujo queda marcado como fallido y conserva los vídeos como artefactos para poder descargarlos.
- No se deben repetir intentos manuales mientras siga activo el límite de YouTube. El flujo programado volverá a intentarlo en su siguiente ejecución diaria.
- Los vídeos se suben como privados y programados para las 08:00 (España) del día siguiente. Revisa el canal y la elegibilidad de funciones en YouTube Studio si el límite persiste.

## Derechos y fuentes

Cada tema incluye una fuente de referencia que se añade a los metadatos de publicación. Las voces se generan mediante TTS; no se incluyen música ni clips de terceros.

## Configurar la publicación automática

La publicación usa YouTube Data API v3 y OAuth del propietario del canal. En el repositorio de GitHub, añade estos secretos en **Settings → Secrets and variables → Actions → New repository secret**:

- `YOUTUBE_CLIENT_ID`
- `YOUTUBE_CLIENT_SECRET`
- `YOUTUBE_REFRESH_TOKEN`

Se obtienen mediante un proyecto de Google Cloud con YouTube Data API v3 y consentimiento OAuth del propietario del canal. Nunca deben añadirse al código, a archivos compartidos ni a mensajes.

Con los tres secretos configurados, la ejecución diaria genera los vídeos, intenta subirlos y los programa en privado. Si falta alguna credencial o YouTube rechaza la subida, la ejecución queda marcada como fallida y aun así conserva los MP4 y metadatos como artefactos.
