// object.js — Datos, constantes, traducciones y estado global (JanariApp)

// ================================================================
// 1. TRADUCCIONES
// ================================================================
var i18n = {
  es: {
    // Portada
    fondo_nota: "(Fondo: comidas saludables cayendo – animación pendiente)",
    entrar: "Entrar",
    elige_idioma: "Elige idioma",

    // Explicación
    explicacion: "Explicación",
    siguiente: "Siguiente",
    anterior: "Anterior",

    // Identificación
    identificacion: "Identificación",
    iniciar_sesion: "Iniciar sesión",
    crear_cuenta: "Crear cuenta",

    // Crear cuenta
    colectivo: "Colectivo al que perteneces:",
    grupo: "Grupo:",
    profesorado: "Profesorado",
    alumnado: "Alumnado",
    padre_madre: "Padre/Madre",
    profesor: "Profesor/a",
    alumno: "Alumno/a",
    otro: "Otro",
    crear_cuenta_btn: "Crear cuenta",

    // Iniciar sesión
    usuario: "Usuario",
    contrasena: "Contraseña",

    // Desbloqueo
    desbloqueo: "Desbloqueo",
    desbloqueo_msg: "Introduce tu contraseña para continuar",
    desbloquear: "Desbloquear",

    // Menú principal
    menu_principal: "Menú principal",
    bienvenida: "Bienvenido",
    ajustes: "Ajustes",
    juego_piramide: "▲ Juego pirámide",
    ranking: "🏆 Ranking",
    crear_menu: "👩🍳 Crear menú",
    alimentos_sanos: "🍙 Alimentos sanos",
    compartir_menu: "📷 Compartir menú",
    inicio: "Inicio",
    menu: "Menú",
    atras: "Atrás",

    // Ajustes
    cambiar_contrasena: "Cambiar contraseña",
    cerrar_sesion: "Cerrar sesión",
    nueva_contrasena: "Nueva contraseña",
    guardar: "✓ Guardar",

    // Ranking
    ranking_total: "Ranking total",
    ranking_tab_total: "Total",
    ranking_tab_piramide: "Pirámide",
    ranking_tab_menu: "Menú",
    ranking_tab_sanos: "Sanos",
    pts: " pts",
    cargando: "Cargando…",
    sin_usuarios: "No hay usuarios.",
    tu: "tú",

    // Crear menú
    como_jugar: "Cómo jugar",
    empezar: "✓ Empezar",

    // Elegir alimentos
    elige_5: "Elige 5 alimentos",
    seleccionados: "Seleccionados",
    reiniciar: "Reiniciar",
    calcular: "✓ Calcular",
    seleccionar_exacto: "Selecciona exactamente",
    alimentos_palabra: "alimentos",

    // Puntuación menú
    puntuacion_menu: "Puntuación del menú",
    puntuacion: "Puntuación",
    puntuacion_con_tiempo: "Puntuación con tiempo",
    tiempo_empleado: "Tiempo empleado",
    puntuacion_leyenda: "Verde = 3 pts, naranja = 1 pt, rojo = 0 pts",
    ok: "OK",

    // Pirámide
    nivel1: "1 (arriba, más sano)",
    nivel2: "2 (medio)",
    nivel3: "3 (abajo, menos sano)",
    piramide_instr: "Escribe el número (1-3) que corresponde a cada alimento (+2 pts por acierto):",
    resultado_piramide: "Resultado pirámide",
    en_esto_has_fallado: "En esto has fallado:",
    todo_correcto: "¡Todo correcto!",
    nivel: "nivel",

    // Alimentos sanos
    pulsa_sanos: "Pulsa los alimentos sanos",
    sanos_instr: "Elige todos los alimentos sanos. Los aciertos dan hasta 10 puntos base; el tiempo reduce la puntuación final (máximo 9,9).",
    resultado: "Resultado",
    solucion: "Solución",

    // Compartir
    compartir_tu_menu: "Compartir tu menú",
    camara: "Cámara",
    hacer_foto: "📷 Hacer foto",
    fotos_amigos: "📁 Fotos y vídeos de amigos",
    no_camara: "No se pudo acceder a la cámara.",
    camara_no_activa: "La cámara no está activa.",
    foto_nativa: "📷 Hacer foto (cámara nativa)",
    video_nativo: "🎥 Grabar vídeo (cámara nativa)",
    error_capture: "No se pudo usar la cámara nativa.",
    foto_de: "Foto de",
    video_de: "Vídeo de",
    pulsar_reproducir: "– pulsar para reproducir",
    sin_publicaciones: "No hay publicaciones en tu grupo.",

    // Blog
    texto_opcional: "Texto (opcional):",
    publicar: "⬆ Publicar en el blog",
    publicado_ok: "Publicado en el blog.",
    error_sin_archivo: "Selecciona una foto, un vídeo o un audio primero.",
    error_subida: "No se pudo subir el archivo. Inténtalo de nuevo.",
    error_rtdb_usuario: "No se encuentra tu usuario en la base de datos. Vuelve a iniciar sesión.",

    // Alerts
    contrasena_cambiada: "Contraseña cambiada.",
    contrasena_actual: "Contraseña actual",
    fecha_nac: "Fecha de nacimiento",
    error_usuario_vacio: "Escribe un usuario.",
    error_usuario_largo: "El usuario no puede superar 15 caracteres.",
    error_contrasena_corta: "La contraseña debe tener al menos 6 caracteres.",
    error_colectivo: "Elige un colectivo.",
    error_fecha_vacia: "Indica la fecha de nacimiento.",
    error_edad_minima: "Debes ser mayor de 18 años para registrarte.",
    error_guardar: "No se pudo guardar en la base de datos. Inténtalo de nuevo.",
    error_cerrar_sesion: "No se pudo cerrar la sesión. Inténtalo de nuevo.",
    error_credenciales_vacias: "Rellena usuario y contraseña.",

    // Alimentos (menú)
    al_ensalada: "Ensalada",
    al_lentejas: "Lentejas",
    al_macedonia: "Macedonia",
    al_agua: "Agua",
    al_pez: "Pescado",
    al_verduras: "Verduras",
    al_fruta: "Fruta",
    al_yogur: "Yogur",
    al_pasta_arroz: "Pasta/Arroz",
    al_carne: "Carne",
    al_huevos_fritos: "Huevos fritos",
    al_huevos_cocidos: "Huevos cocidos",
    al_queso: "Queso",
    al_pan: "Pan",
    al_zumo: "Zumo (brik)",
    al_bolleria: "Bollería",
    al_refrescos: "Refrescos",
    al_chocolate: "Chocolate",
    al_chicles: "Chicles",
    al_nuggets: "Nuggets",

    // Alimentos (pirámide)
    pir_refresco: "Refresco",
    pir_arroz: "Arroz",
    pir_macedonia: "Macedonia",
    pir_fruta: "Fruta",
    pir_pescado: "Pescado",
    pir_verduras: "Verduras",
    pir_agua: "Agua",
    pir_pasta: "Pasta",
    pir_pan: "Pan",
    pir_huevos: "Huevos",
    pir_chocolate: "Chocolate",
    pir_patatas: "Patatas fritas",

    // Alimentos (sanos)
    san_patatas: "Patatas fritas",
    san_brocoli: "Brócoli",
    san_cocacola: "Coca cola",
    san_manzana: "Manzana",
    san_pescado: "Pescado",
    san_tarta: "Tarta",
    san_chupachups: "Chupa-chups",
    san_gazpacho: "Gazpacho",
    san_verduras: "Verduras",
    san_fruta: "Fruta",
    san_yogur: "Yogur",
    san_pan_integral: "Pan integral",
    san_hamburguesa: "Hamburguesa",
    san_pizza: "Pizza",
    san_donut: "Donut",
    san_bacon: "Bacon"
  },

  eu: {
    // Portada
    fondo_nota: "(Atzeko planoa: elikagai osasungarriak erortzen – animazioa bidean)",
    entrar: "Sartu",
    elige_idioma: "Hizkuntza aukeratu",

    // Explicación
    explicacion: "Azalpena",
    siguiente: "Hurrengoa",
    anterior: "Aurrekoa",

    // Identificación
    identificacion: "Identifikazioa",
    iniciar_sesion: "Hasi saioa",
    crear_cuenta: "Sortu kontua",

    // Crear cuenta
    colectivo: "Zer kolektibotakoa zara:",
    grupo: "Taldea:",
    profesorado: "Irakasleak",
    alumnado: "Ikasleak",
    padre_madre: "Gurasoak",
    profesor: "Irakaslea",
    alumno: "Ikaslea",
    otro: "Beste bat",
    crear_cuenta_btn: "Sortu kontua",

    // Iniciar sesión
    usuario: "Erabiltzailea",
    contrasena: "Pasahitza",

    // Desbloqueo
    desbloqueo: "Desblokeatzea",
    desbloqueo_msg: "Sartu pasahitza jarraitzeko",
    desbloquear: "Desblokeatu",

    // Menú principal
    menu_principal: "Menu nagusia",
    bienvenida: "Ongi etorri",
    ajustes: "Ezarpenak",
    juego_piramide: "▲ Piramidearen jokoa",
    ranking: "🏆 Sailkapena",
    crear_menu: "👩🍳 Menua osatu",
    alimentos_sanos: "🍙 Elikagai osasungarriak",
    compartir_menu: "📷 Menua partekatu",
    inicio: "Hasiera",
    menu: "Menua",
    atras: "Atzera",

    // Ajustes
    cambiar_contrasena: "Aldatu pasahitza",
    cerrar_sesion: "Itxi saioa",
    nueva_contrasena: "Pasahitz berria",
    guardar: "✓ Gorde",

    // Ranking
    ranking_total: "Sailkapen orokorra",
    ranking_tab_total: "Orokorra",
    ranking_tab_piramide: "Piramidea",
    ranking_tab_menu: "Menua",
    ranking_tab_sanos: "Osasungarriak",
    pts: " pt",
    cargando: "Kargatzen…",
    sin_usuarios: "Ez dago erabiltzailerik.",
    tu: "zu",

    // Crear menú
    como_jugar: "Nola jokatu",
    empezar: "✓ Hasi",

    // Elegir alimentos
    elige_5: "Aukeratu 5 elikagai",
    seleccionados: "Hautatuak",
    reiniciar: "Berrezarri",
    calcular: "✓ Kalkulatu",
    seleccionar_exacto: "Aukeratu zehazki",
    alimentos_palabra: "elikagai",

    // Puntuación menú
    puntuacion_menu: "Menuaren puntuazioa",
    puntuacion: "Puntuazioa",
    puntuacion_con_tiempo: "Puntuazioa denborarekin",
    tiempo_empleado: "Erabilitako denbora",
    puntuacion_leyenda: "Berdea = 3 pt, laranja = 1 pt, gorria = 0 pt",
    ok: "Ados",

    // Pirámide
    nivel1: "1 (goian, osasungarriena)",
    nivel2: "2 (erdian)",
    nivel3: "3 (behean, gutxien osasungarria)",
    piramide_instr: "Idatzi elikagai bakoitzari dagokion zenbakia (1-3) (+2 pt asmatze bakoitzeko):",
    resultado_piramide: "Piramidearen emaitza",
    en_esto_has_fallado: "Honetan egin duzu huts:",
    todo_correcto: "Dena zuzen!",
    nivel: "maila",

    // Alimentos sanos
    pulsa_sanos: "Sakatu elikagai osasungarriak",
    sanos_instr: "Aukeratu elikagai osasungarri guztiak. Asmatzeek gehienez oinarrizko 10 puntu ematen dituzte; denborak azken puntuazioa murrizten du (gehienez 9,9).",
    resultado: "Emaitza",
    solucion: "Ebazpena",

    // Compartir
    compartir_tu_menu: "Partekatu zure menua",
    camara: "Kamera",
    hacer_foto: "📷 Atera argazkia",
    fotos_amigos: "📁 Lagunen argazkiak eta bideoak",
    no_camara: "Ezin izan da kamera atzitu.",
    camara_no_activa: "Kamera ez dago aktibatuta.",
    foto_nativa: "📷 Atera argazkia (kamera natiboa)",
    video_nativo: "🎥 Grabatu bideoa (kamera natiboa)",
    error_capture: "Ezin izan da kamera natiboa erabili.",
    foto_de: "Egilea:",
    video_de: "Bideoaren egilea:",
    pulsar_reproducir: "– sakatu erreproduzitzeko",
    sin_publicaciones: "Ez dago argitalpenik zure taldean.",

    // Blog
    texto_opcional: "Testua (aukerakoa):",
    publicar: "⬆ Argitaratu blogean",
    publicado_ok: "Blogean argitaratuta.",
    error_sin_archivo: "Hautatu lehenik argazki, bideo edo audio bat.",
    error_subida: "Ezin izan da fitxategia igo. Saiatu berriro.",
    error_rtdb_usuario: "Ez da zure erabiltzailea datu-basean aurkitu. Hasi saioa berriro.",

    // Alerts
    contrasena_cambiada: "Pasahitza aldatu da.",
    contrasena_actual: "Uneko pasahitza",
    fecha_nac: "Jaiotza-data",
    error_usuario_vacio: "Idatzi erabiltzaile-izen bat.",
    error_usuario_largo: "Erabiltzaileak ezin ditu 15 karaktere baino gehiago izan.",
    error_contrasena_corta: "Pasahitzak gutxienez 6 karaktere izan behar ditu.",
    error_colectivo: "Aukeratu kolektibo bat.",
    error_fecha_vacia: "Zehaztu jaiotza-data.",
    error_edad_minima: "18 urte baino gehiago izan behar dituzu erregistratzeko.",
    error_guardar: "Ezin izan da datu-basean gorde. Saiatu berriro.",
    error_cerrar_sesion: "Ezin izan da saioa itxi. Saiatu berriro.",
    error_credenciales_vacias: "Bete erabiltzailea eta pasahitza.",

    // Alimentos (menú)
    al_ensalada: "Entsalada",
    al_lentejas: "Lentillak",
    al_macedonia: "Fruta-mazedonia",
    al_agua: "Ura",
    al_pez: "Arraina",
    al_verduras: "Barazkiak",
    al_fruta: "Fruta",
    al_yogur: "Jogurta",
    al_pasta_arroz: "Pasta/Arroza",
    al_carne: "Haragia",
    al_huevos_fritos: "Arrautza frijituak",
    al_huevos_cocidos: "Arrautza egosiak",
    al_queso: "Gazta",
    al_pan: "Ogia",
    al_zumo: "Zukua (brik)",
    al_bolleria: "Gozogintza",
    al_refrescos: "Freskagarriak",
    al_chocolate: "Txokolatea",
    al_chicles: "Txikleak",
    al_nuggets: "Nuggetak",

    // Alimentos (pirámide)
    pir_refresco: "Freskagarria",
    pir_arroz: "Arroza",
    pir_macedonia: "Fruta-mazedonia",
    pir_fruta: "Fruta",
    pir_pescado: "Arraina",
    pir_verduras: "Barazkiak",
    pir_agua: "Ura",
    pir_pasta: "Pasta",
    pir_pan: "Ogia",
    pir_huevos: "Arrautzak",
    pir_chocolate: "Txokolatea",
    pir_patatas: "Patata frijituak",

    // Alimentos (sanos)
    san_patatas: "Patata frijituak",
    san_brocoli: "Brokolia",
    san_cocacola: "Coca-Cola",
    san_manzana: "Sagarra",
    san_pescado: "Arraina",
    san_tarta: "Tarta",
    san_chupachups: "Txupa-txupsa",
    san_gazpacho: "Gatpatxoa",
    san_verduras: "Barazkiak",
    san_fruta: "Fruta",
    san_yogur: "Jogurta",
    san_pan_integral: "Ogi integrala",
    san_hamburguesa: "Hanburgesa",
    san_pizza: "Pizza",
    san_donut: "Dona",
    san_bacon: "Bakona"
  }
};

// ================================================================
// 2. ESTADO GLOBAL
// ================================================================
var langActual = "es";

// ================================================================
// 3. DATOS Y ESTADO DE JUEGOS
// ================================================================
var ALIMENTOS_MENU = [
  { clave: "al_ensalada",       color: "verde" },
  { clave: "al_lentejas",       color: "verde" },
  { clave: "al_macedonia",      color: "verde" },
  { clave: "al_agua",           color: "verde" },
  { clave: "al_pez",            color: "verde" },
  { clave: "al_verduras",       color: "verde" },
  { clave: "al_fruta",          color: "verde" },
  { clave: "al_yogur",          color: "verde" },
  { clave: "al_pasta_arroz",    color: "naranja" },
  { clave: "al_carne",          color: "naranja" },
  { clave: "al_huevos_fritos",  color: "naranja" },
  { clave: "al_huevos_cocidos", color: "naranja" },
  { clave: "al_queso",          color: "naranja" },
  { clave: "al_pan",            color: "naranja" },
  { clave: "al_zumo",           color: "naranja" },
  { clave: "al_bolleria",       color: "rojo" },
  { clave: "al_refrescos",      color: "rojo" },
  { clave: "al_chocolate",      color: "rojo" },
  { clave: "al_chicles",        color: "rojo" },
  { clave: "al_nuggets",        color: "rojo" }
];
var PUNTOS_COLOR = { verde: 3, naranja: 1, rojo: 0 };
var MAX_ALIMENTOS = 5;
var MENU_MOSTRADOS = 10;
var menuRonda = [];
var seleccionados = [];

var ALIMENTOS_PIRAMIDE = [
  { clave: "pir_fruta",     nivel: 1 },
  { clave: "pir_macedonia", nivel: 1 },
  { clave: "pir_pescado",   nivel: 1 },
  { clave: "pir_verduras",  nivel: 1 },
  { clave: "pir_agua",      nivel: 1 },
  { clave: "pir_arroz",     nivel: 2 },
  { clave: "pir_pasta",     nivel: 2 },
  { clave: "pir_pan",       nivel: 2 },
  { clave: "pir_huevos",    nivel: 2 },
  { clave: "pir_refresco",  nivel: 3 },
  { clave: "pir_chocolate", nivel: 3 },
  { clave: "pir_patatas",   nivel: 3 }
];
var PIRAMIDE_MOSTRADOS = 5;
var piramideRonda = [];

var ALIMENTOS_SANOS = [
  { clave: "san_brocoli",      sano: true  },
  { clave: "san_manzana",      sano: true  },
  { clave: "san_pescado",      sano: true  },
  { clave: "san_gazpacho",     sano: true  },
  { clave: "san_verduras",     sano: true  },
  { clave: "san_fruta",        sano: true  },
  { clave: "san_yogur",        sano: true  },
  { clave: "san_pan_integral", sano: true  },
  { clave: "san_patatas",      sano: false },
  { clave: "san_cocacola",     sano: false },
  { clave: "san_tarta",        sano: false },
  { clave: "san_chupachups",   sano: false },
  { clave: "san_hamburguesa",  sano: false },
  { clave: "san_pizza",        sano: false },
  { clave: "san_donut",        sano: false },
  { clave: "san_bacon",        sano: false }
];
var SANOS_MOSTRADOS = 8;
var sanosRonda = [];
var sanosPulsados = [];

var PUNTUACION_MAXIMA = 9.9;
var TIEMPO_GRACIA_SEGUNDOS = 1.5;
var TIEMPO_CASTIGO_SEGUNDOS = 10;
var iniciosPartida = { menu: null, piramide: null, sanos: null };
var menuSumado = false;
var piramideSumada = false;
var sanosSumados = false;

// ================================================================
// 4. CÁMARA, AUTENTICACIÓN Y PORTADA
// ================================================================
var fotoCapturada = null;

// Firebase Auth necesita email: usamos el usuario + dominio fijo
var DOMINIO_EMAIL = "janariapp.app";

var PAGINAS_PROTEGIDAS = [
  "menu-principal", "ajustes", "cambiar-contrasena", "ranking",
  "crear-menu", "elegir-alimentos", "puntuacion-menu",
  "juego-piramide", "resultado-piramide", "alimentos-sanos",
  "resultado-sanos", "compartir-menu", "camara", "fotos-amigos"
];

var usuarioRTDB = null;
var sesionRecienIniciada = false;
var rankingActivo = "total";
var rankingUsuarios = [];
var rankingCargando = false;

var EMOJIS_FONDO = ["🍎", "🍌", "🍇", "🍓", "🥕", "🥦", "🍅", "🥒", "🍊", "🍐", "🥬", "🍍", "🥑", "🫐", "🍑"];
var intervaloEmojis = null;
