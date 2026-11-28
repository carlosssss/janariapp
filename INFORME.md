# Informe del código — Janariapp

> Resumen del código del proyecto, organizado por archivos.
> El proyecto es una app Cordova (Android) con jQuery Mobile: una app educativa/juego
> sobre alimentación saludable, bilingüe (español/euskera), con 3 juegos, ranking,
> cámara y blog en grupo.

**Fecha:** 2026-11-28
**Stack:** Cordova + jQuery Mobile 1.4.5 + Firebase (Auth, Firestore, Realtime Database) + Supabase (Storage)

## Estructura general

```
janariapp/
├── config.xml              # Configuración Cordova (app label, ícono, Android manifest)
├── package.json            # Dependencias Cordova (cordova-android, plugin-file, plugin-media-capture)
├── README.md               # Solo "# janariapp"
├── TASK.md                 # Tarea previa (no es código)
├── android.txt / www.zip   # Notas/artefactos auxiliares
├── www/
│   ├── index.html          # Todas las pantallas (jQuery Mobile)
│   ├── css/style.css       # Estilos propios
│   ├── js/object.js        # Datos, constantes, traducciones y estado global
│   ├── js/functions.js     # Lógica de i18n, juegos, render, blog/cámara y Firebase
│   ├── js/scripts.js       # Inicialización, eventos de UI y ciclo de vida
│   ├── js/firebase.js      # Configuración e inicialización de Firebase
│   ├── js/supabase.js      # Configuración de Supabase (blog)
│   ├── js/android.txt      # Comando pendiente de instalar plugin media-capture (ya instalado)
│   ├── img/                # imagen.png (logo/ícono), logo.png
│   ├── audio/descripcion.mp3  # Audio de explicación (~350 KB)
│   └── video/video_juego.mp4  # Video de "cómo jugar" (~5 MB)
├── platforms/android/      # Build Android
└── plugins/                # cordova-plugin-file, cordova-plugin-media-capture
```

---

## `www/index.html` (436 líneas)

**Propósito:** todas las pantallas de la app como `div[data-role="page"]`, con jQuery Mobile 1.4.5 (CDN) y Firebase 10.12.2 (CDN). Incluye CSP meta.

**Pantallas:**

1. **Portada** — portada con fondo de emojis cayendo; selector de idioma ES/EU.
2. **Explicación** — audio `audio/descripcion.mp3` + botones anterior/siguiente.
3. **Identificación** — elegir "Iniciar sesión" o "Crear cuenta".
4. **Crear cuenta** — colectivo (profesorado/alumnado), usuario, contraseña, fecha de nacimiento.
5. **Iniciar sesión** — usuario + contraseña.
6. **Desbloqueo** — reautenticar con la contraseña para continuar con sesión activa.
7. **Menú principal** — bienvenida + accesos: ranking, juego pirámide, crear menú, alimentos sanos, compartir menú.
8. **Ajustes** — cambiar contraseña, cerrar sesión.
9. **Cambiar contraseña** — contraseña actual + nueva.
10. **Ranking** — pestañas Total / Pirámide / Menú / Sanos.
11. **Crear menú (cómo jugar)** — video `video/video_juego.mp4`.
12. **Elegir alimentos** — grid de 10 alimentos, selecciona 5.
13. **Puntuación menú** — resultado en puntos y con tiempo.
14. **Juego pirámide** — 5 alimentos, el jugador escribe su nivel (1-3).
15. **Resultado pirámide** — puntos, tiempo y fallos.
16. **Alimentos sanos** — 8 alimentos, el jugador pulse los sanos.
17. **Resultado alimentos sanos** — puntos, tiempo y solución.
18. **Compartir menú** — subir archivo (imagen/vídeo/audio) + texto, cámara, galería.
19. **Cámara** — cámara webview (getUserMedia) o nativa (cordova-plugin-media-capture).
20. **Fotos y vídeos de amigos** — galería de publicaciones del grupo con visor de imagen.

**Detalles:** todas las pantallas llevan selector de idioma ES/EU en el header (radios sincronizados); los textos se renderizan con `data-i18n` / `data-i18n-placeholder`. El orden de scripts al final del body es: `cordova.js`, jQuery, jQuery Mobile, Firebase (app/auth/firestore/database), `firebase.js`, `supabase.js`, `object.js`, `functions.js`, `scripts.js`.

## `www/js/object.js` (451 líneas)

**Propósito:** datos y constantes, sin lógica.

- **i18n:** diccionario `es` y `eu` con ~80 claves: textos de UI, mensajes de error y nombres de alimentos para los 3 juegos (menú, pirámide, sanos).
- **Estado global:** `langActual` (default `"es"`).
- **Juegos — menú:** `ALIMENTOS_MENU` (20 alimentos con color verde/naranja/rojo), `PUNTOS_COLOR` (verde=3, naranja=1, rojo=0), `MAX_ALIMENTOS = 5`, `MENU_MOSTRADOS = 10`; estado de ronda (`menuRonda`, `seleccionados`).
- **Juegos — pirámide:** `ALIMENTOS_PIRAMIDE` (12 alimentos con nivel 1/2/3), `PIRAMIDE_MOSTRADOS = 5`; estado (`piramideRonda`).
- **Juegos — sanos:** `ALIMENTOS_SANOS` (16 alimentos con flag `sano`), `SANOS_MOSTRADOS = 8`; estado (`sanosRonda`, `sanosPulsados`).
- **Puntuación:** `PUNTUACION_MAXIMA = 9.9`, `TIEMPO_GRACIA_SEGUNDOS = 1.5`, `TIEMPO_CASTIGO_SEGUNDOS = 10`, estado de cronómetros (`iniciosPartida`) y flags de registro (`menuSumado`, `piramideSumada`, `sanosSumados`).
- **Cámara / auth / portada:** `fotoCapturada`, `DOMINIO_EMAIL = "janariapp.app"` (los usuarios se convierten en emails internos), `PAGINAS_PROTEGIDAS` (lista de páginas que requieren sesión), `usuarioRTDB`, `sesionRecienIniciada`, `rankingActivo`, `rankingUsuarios`, `rankingCargando`, `EMOJIS_FONDO` (animación de portada), `intervaloEmojis`.

## `www/js/functions.js` (510 líneas)

**Propósito:** toda la lógica de negocio.

- **i18n:** `t(key)`, `sincronizarSelectoresIdioma()`, `aplicarIdioma(lang)` (re-renderiza toda la app tras el cambio de idioma), `idiomaGuardado()`.
- **Utilidades y juegos:** `barajar()` (Fisher-Yates), `maxMenuPosible()` (suma de las 5 mejores puntuaciones de la ronda), `calcularPuntuacionTiempo()` (penaliza el tiempo tras los 1,5 s de gracia; `puntos × (10/(10+segundosPenalizados))`, cap 9,9), `nuevaRondaMenu()` / `nuevaRondaPiramide()` / `nuevaRondaSanos()`, `limitarPuntuacion()`, `puntosBest()` (suma de la mejor puntuación de cada juego, máx. 29,7), `puntosJuego()`.
- **Render:** `renderAlimentosMenu()`, `renderPiramide()`, `renderSanos()`, `renderListaRanking()` + `configRanking()` / `mostrarRankingActivo()` / `renderRankings()` (lee `users` en RTDB y ordena; pestañas total/pirámide/menú/sanos), `renderGaleriaAmigos()` (lee `groups/<groupID>/blog` + usuarios y renderiza imágenes/audio/vídeo/texto), `abrirVisorImagen()` / `cerrarVisorImagen()`, `renderBienvenida()`, `lanzarEmoji()` (animación de portada).
- **Blog / cámara:** `subirArchivoSupabase()` (POST a Supabase Storage con cabeceras `apikey`/`Authorization`, publica URL pública), `publicarEnBlog()` (sube archivo y añade entrada a `groups/<groupID>/blog`; notifica éxito y limpia los campos), `limpiarFotoCapturada()` / `mostrarFotoCapturada()`, `mediaFileAArchivo()` (lectura nativa del archivo Cordova) y `capturarNativo()` (cordova-plugin-media-capture).
- **Firebase:** `emailDeUsuario()`, `mensajeErrorAuth()` (mapas de errores Auth en ES/EU), `listaUsuarios()` (normaliza la RTDB a array), `buscarUsuarioRTDB()` (con 3 reintentos), `guardarUsuarioRTDB()` (transacción sobre `users/<nuevoID>`, hasta 5 reintentos refrescando el token), `registrarPartida()` (transacción que guarda la mejor puntuación de cada juego), `limpiarContrasenaLogin()`.

## `www/js/scripts.js` (396 líneas)

**Propósito:** eventos, enrutado y ciclo de vida (capa de "controlador").

- **Inicialización de rondas:** barajado inicial de los 3 juegos al cargar.
- **Selector de idioma:** cambia idioma al cambiar los radios, sincroniza selectores en `pagebeforeshow` y persiste en `localStorage`.
- **Ciclo de páginas:** en `pageshow` de `#elegir-alimentos` / `#juego-piramide` / `#alimentos-sanos` reinicia la ronda y el cronómetro; en `#ranking` y `#fotos-amigos` renderiza; en `#camara` muestra la capa nativa vs webview; en `#portada` inicia la animación de emojis; cierra el stream de cámara en `pagehide`.
- **Juegos — lógica:**
  - Menú: valida que se hayan seleccionado exactamente 5; suma puntos por color, normaliza a /10, guarda mejor puntuación con tiempo.
  - Pirámide: +2 pts por acierto (nivel correcto), normaliza a /10.
  - Sanos: % de alimentos sanos pulsados → /10.
  - Cada juego registra su partida una sola vez por ronda (flags `*Sumado`).
- **Compartir / cámara:** `btn-publicar` (archivo + texto), `btn-publicar-foto` (foto capturada), `btn-capturar` (webview → canvas → blob), `btn-foto-nativa` (cámara nativa).
- **Autenticación:** recordatorio de usuario en `localStorage` (solo el usuario, nunca la contraseña); crear cuenta (valida usuario ≤15 chars, contraseña ≥6, colectivo, fecha de nacimiento ≥18 años; alta en Auth → Firestore `usuarios/<uid>` + RTDB `users/<id>` con reintentos; borra la cuenta huérfana si RTDB falla); iniciar sesión; cerrar sesión; cambiar contraseña (reautenticar); limpieza de contraseña en todas las transiciones; protección de páginas (`pagebeforechange` → redirige a `#iniciar-sesion` si no hay sesión); `auth.onAuthStateChanged` (con sesión → menú principal o desbloqueo); pantalla de desbloqueo por reautenticación.

## `www/js/firebase.js` (14 líneas)

**Propósito:** configuración e inicialización de Firebase (SDK compat).

- Constantes `firebaseConfig` (apiKey, authDomain, databaseURL, projectId, storageBucket, messagingSenderId, appId, measurementId).
- `firebase.initializeApp(firebaseConfig)`, `auth`, `firestore`, `database`.
- **Nota de seguridad:** el archivo incluye la API key en claro.

## `www/js/supabase.js` (7 líneas)

**Propósito:** configuración de Supabase para el blog (almacenamiento de imágenes/audios).

- `SB_URL` = `https://vptpsdzeeoexnldcmwlc.supabase.co`
- `SB_KEY` = anon key pública (comentario indica que es pública por diseño y advierte del 403 "signature verification failed" si está revocada)
- `SB_BUCKET` = `blog-media`

## `www/css/style.css` (259 líneas)

**Propósito:** estilos propios sobre jQuery Mobile.

- **Portada:** logo responsivo, emojis cayendo (`@keyframes caer-emoji`), footer2 en grid.
- **Selector de idioma:** header con radios ES/EU (activo en verde `#2e7d32`).
- **Feed del blog:** media a ancho completo, visor de imagen a pantalla completa (`.visor-imagen`), audio, texto y meta (autor/fecha).
- **Bienvenida:** texto centrado en verde.
- **Grid de alimentos:** `.alimento` (borde izquierdo verde/naranja/rojo) + estado `.seleccionado`.
- **Pirámide:** niveles 1-3 (verde/naranja/rojo), filas de pirámide con input numérico.
- **Video/cámara:** `.video-normas`, `#video-camara`.
- **Rankings:** `.nav-ranking` con botones activos en verde, `.ranking-titulo`.
- **Override leve:** `.ui-page` con fondo `#f4f9f4`.

## `config.xml`

- Widget Cordova con id `org.apache.cordova.hellocordova`, version 1.0.0, **name `Janariapp`**.
- Description y author heredados del template ("A sample Apache Cordova application..." / "Apache Cordova Team").
- `<content src="index.html" />`, ícono `www/img/imagen.png`.
- `<config-file>` Android 11+ para `<intent>` `android.media.action.VIDEO_CAPTURE`.
- `<allow-intent>` http/https (para la cámara nativa y la carga de recursos).

## `package.json`

- Name/displayName heredados del template (`org.apache.cordova.hellocordova` / `Janariapp`).
- `devDependencies`: `cordova-android ^15.1.0`, `cordova-plugin-file ^8.1.3`, `cordova-plugin-media-capture ^6.0.0`.
- Scripts: solo `test` (placeholder por defecto).
- Cordova plugins: `cordova-plugin-media-capture`, `cordova-plugin-file`.

## `README.md`

Solo contiene `# janariapp` — no hay instrucciones de instalación, uso ni desarrollo.

## `TASK.md`

No es código: registra una tarea previa (ajustar timers de puntuación a 1,5 s de gracia, persistir usuario/contraseña y actualizar branding Cordova). Los subtareas están todos completados. Se recomienda borrarlo del repositorio o añadirlo a `.gitignore`.

## `android.txt` y `www.zip`

Artefactos auxiliares, no código: `www/android.txt` contiene el comando `cordova plugin add cordova-plugin-media-capture` (plugin ya instalado); `www.zip` parece una copia comprimida del `www/`.

---

## Observaciones

- **Secretos en el código:** `firebase.js` incluye la API key de Firebase en claro; `supabase.js` incluye la anon key (pública por diseño, pero también visible en el repositorio). Se recomienda gestionar ambas vía variables de entorno o build-time.
- **Branding incompleto:** `config.xml` y `package.json` aún tienen description/author del template ("Apache Cordova Team"); solo el displayName y el ícono están personalizados.
- **`www.zip`** duplica el contenido de `www/` en el repositorio; conviene eliminarlo o ignorarlo.
- **`.gitignore`:** `TASK.md` y `www.zip` no deberían versionarse.
- **Bilingüe ES/EU:** toda la app depende de las claves `data-i18n` en `index.html` mapeadas a los diccionarios de `object.js`; `aplicarIdioma()` re-renderiza toda la app al cambiar idioma.
- **Flujo de navegación:** portada → explicación → identificación → (crear cuenta | iniciar sesión) → menú principal → juegos / ranking / compartir; protección de páginas vía `pagebeforechange` + `onAuthStateChanged`.
