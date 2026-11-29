# Guía del proyecto

Este proyecto es una página web estática en español para presentar una historia mediante una portada, una línea del tiempo, una canción, una galería, planes y otros apartados. No necesita instalar dependencias.

> Esta guía está escrita con ejemplos genéricos y no incluye datos personales. Antes de compartir o publicar la página, revisa también el contenido de `index.html`, `js/config.js` y todos los archivos multimedia: el sitio puede contener información personal aunque esta documentación no la incluya.

## Contenido del proyecto

```text
index.html          Estructura de la página y textos escritos directamente en HTML
css/styles.css      Colores, tipografía, disposición y adaptación a pantallas
js/config.js        Textos y opciones editables que alimentan la página
js/main.js          Comportamiento de la página; normalmente no hace falta editarlo
assets/images/      Fotos de portada, galería y línea del tiempo
assets/music/       Archivo de audio opcional
assets/video/       Vídeos opcionales para la línea del tiempo
iniciador.bat       Abre el sitio en Windows usando un servidor local si hay Python
```

## Abrir la página

- **Windows:** haz doble clic en `iniciador.bat`. Si Python está instalado, inicia un servidor local (recomendado para que funcione el vídeo); si no, abre `index.html`, pero algunos navegadores pueden bloquear el vídeo.
- **Con Python:** abre una terminal en la carpeta del proyecto y ejecuta `python -m http.server 8000`. Visita `http://localhost:8000`.
- También puedes abrir `index.html` directamente en un navegador. Para evitar limitaciones del navegador con algunos recursos, se recomienda usar el iniciador o el servidor local.

Para ver el vídeo, usa `iniciador.bat` o el servidor local en vez de abrir `index.html` directamente: algunos navegadores bloquean la reproducción de vídeo desde direcciones `file://`. En iPhone o Android, publica la carpeta en un alojamiento HTTPS y abre el enlace desde el teléfono. Para probarlo en la misma red Wi-Fi, inicia el servidor en el computador y visita desde el teléfono la dirección IP local del computador con el puerto del servidor, por ejemplo `http://192.168.1.20:8000`.

La página se adapta a pantallas pequeñas, ofrece controles de reproducción táctiles y usa vídeo MP4. La reproducción móvil depende también de que el dispositivo y su navegador admitan el códec del archivo.

## Dónde cambiar el contenido

### Opciones y contenido de `js/config.js`

Edita el objeto `CONFIG` para cambiar:

| Opción | Para qué sirve |
| --- | --- |
| `startDate` | Fecha y hora desde las que se calcula el contador. Formato: `AAAA-MM-DDTHH:mm:ss`. |
| `secretWord` | Palabra que acepta el formulario para abrir la carta. Déjala vacía para desactivar la apertura. |
| `heroPhoto`, `finalPhoto` | Rutas de las fotos de portada y del cierre. |
| `song` | Título, intérprete, ruta opcional de audio y enlaces externos. |
| `timelineIntro`, `timeline` | Introducción y eventos de la línea del tiempo. Cada evento puede incluir fotos o un vídeo. |
| `fitParagraphs` | Párrafos que se muestran en “¿Por qué encajamos?”. Añade, quita o edita textos en esta lista. |
| `photos` | Fotos y pies de foto de la galería. `featured: true` destaca una imagen. |
| `details` | Tarjetas de detalles; cada elemento contiene icono, título y descripción. |
| `plans` | Planes que se pueden marcar como realizados. Cada elemento contiene icono y texto. |
| `reasons` | Frases iniciales del frasco de razones. |

Para añadir un párrafo a `fitParagraphs`, copia una línea y cambia su texto:

```js
fitParagraphs: [
  "Primer párrafo editable.",
  "Otro párrafo editable."
],
```

### Textos y secciones de `index.html`

La estructura y los textos que no están en `CONFIG` se editan directamente en `index.html`. Ahí se encuentran, por ejemplo, los nombres y frases de la portada, las tarjetas de personalidad, el poema, el contenido de la carta y los textos de cierre. Busca el texto visible que quieras cambiar y edítalo conservando las etiquetas HTML que lo rodean.

### Estilos de `css/styles.css`

Modifica este archivo para cambiar colores, fuentes, tamaños, espacios, animaciones o diseño adaptable. Si solo quieres actualizar textos, fotos o fechas, empieza por `js/config.js` o `index.html` y no hace falta tocar los estilos.

## Cambiar y añadir fotos

1. Copia las imágenes a `assets/images/`. Se recomiendan archivos `.jpg`, `.png` o `.webp` con nombres sencillos, por ejemplo `recuerdo-01.jpg`.
2. Actualiza la ruta en `js/config.js`. Por ejemplo:

   ```js
   heroPhoto: "assets/images/portada.jpg",
   finalPhoto: "assets/images/cierre.jpg",
   photos: [
     { src: "assets/images/recuerdo-01.jpg", caption: "Texto para esta foto." }
   ],
   ```

3. Para asociar una foto a un evento, añade su ruta a la lista `photos` de ese evento:

   ```js
   { date: "Fecha del evento", title: "Título", text: "Descripción.", photos: ["assets/images/recuerdo-01.jpg"] }
   ```

4. Comprueba que cada ruta coincida exactamente con el nombre y la extensión del archivo. Si una imagen no aparece, revisa primero su ruta.

La portada usa `heroPhoto`, el cierre usa `finalPhoto`, la galería usa `photos` y la línea del tiempo usa `timeline[].photos`.

## Añadir música o vídeo

- **Música:** coloca un archivo compatible, preferiblemente `.mp3`, en `assets/music/` y escribe su ruta en `song.audioSrc`. Completa también `title` y `artist`. Si `audioSrc` está vacío, se muestran los enlaces de Spotify y YouTube.
- **Vídeo:** coloca el archivo en `assets/video/` y asigna su ruta en la propiedad `video` de un evento de `timeline`. Por ejemplo: `video: "assets/video/clip.mp4"`.

## Datos guardados en el navegador

El estado de los planes marcados y las razones que se añaden al frasco se guarda en el almacenamiento local del navegador (`localStorage`). Esos cambios no actualizan los archivos del proyecto ni se sincronizan automáticamente con otros dispositivos. Si se borran los datos del sitio en el navegador, también se borrará ese estado guardado.

## Privacidad antes de compartir

Este proyecto es una página estática: los archivos que publiques, incluidos HTML, JavaScript, fotos, audio y vídeo, pueden ser accesibles para quienes visiten el sitio. Antes de publicarlo, revisa los nombres, fechas, ubicaciones, descripciones, metadatos de fotos y demás contenido, y elimina lo que no quieras compartir.

La palabra de `secretWord` solo oculta la carta en la interfaz; está incluida en JavaScript y **no es una contraseña segura ni protege información privada**. No guardes contraseñas, secretos ni datos sensibles en el proyecto.

## Publicar

Puedes alojar la carpeta completa en un servicio de alojamiento para sitios estáticos, o publicar el contenido del repositorio con GitHub Pages. Antes de hacerlo, verifica la privacidad y que todas las rutas de imágenes y multimedia funcionen en la dirección publicada.
