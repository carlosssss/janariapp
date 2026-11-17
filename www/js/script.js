// script.js — Janappria (jQuery Mobile + i18n ES/EU)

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
// 2. ESTADO
// ================================================================
var langActual = "es";

function t(key) {
  return (i18n[langActual] && i18n[langActual][key]) || key;
}

// ================================================================
// 3. APLICAR TRADUCCIÓN AL DOM
// ================================================================
function aplicarIdioma(lang) {
  langActual = lang;
  document.documentElement.lang = (lang === "eu") ? "eu" : "es";

  // Elementos con data-i18n → text
  $("[data-i18n]").each(function () {
    var key = $(this).attr("data-i18n");
    if (i18n[lang][key]) {
      $(this).text(i18n[lang][key]);
    }
  });

  // Placeholders
  $("[data-i18n-placeholder]").each(function () {
    var key = $(this).attr("data-i18n-placeholder");
    if (i18n[lang][key]) {
      $(this).attr("placeholder", i18n[lang][key]);
    }
  });

  // Re-render dinámico
  renderAlimentosMenu();
  renderPiramide();
  renderSanos();
  renderRankings();
  renderGaleriaAmigos();
}

// Selector de idioma (presente en el header de todas las pantallas)
$(document).on("change", "input[name=idioma]", function () {
  aplicarIdioma($(this).val());
});

// ================================================================
// 4. DATOS (con claves i18n)
// ================================================================
function barajar(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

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
var menuRonda = barajar(ALIMENTOS_MENU).slice(0, MENU_MOSTRADOS);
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
var piramideRonda = barajar(ALIMENTOS_PIRAMIDE).slice(0, PIRAMIDE_MOSTRADOS);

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
var sanosRonda = barajar(ALIMENTOS_SANOS).slice(0, SANOS_MOSTRADOS);
var sanosPulsados = [];

// Máximo alcanzable en la ronda actual del menú (los 5 alimentos de más valor)
function maxMenuPosible(ronda) {
  return ronda.map(function (a) { return PUNTOS_COLOR[a.color]; })
    .sort(function (a, b) { return b - a; })
    .slice(0, MAX_ALIMENTOS)
    .reduce(function (s, v) { return s + v; }, 0);
}

var PUNTUACION_MAXIMA = 9.9;
var TIEMPO_CASTIGO_SEGUNDOS = 10;
var iniciosPartida = { menu: null, piramide: null, sanos: null };
var menuSumado = false;
var piramideSumada = false;
var sanosSumados = false;

function calcularPuntuacionTiempo(juego, puntosBase) {
  var inicio = iniciosPartida[juego];
  var segundos = inicio === null ? 0 : Math.max(0, (performance.now() - inicio) / 1000);
  var factor = TIEMPO_CASTIGO_SEGUNDOS / (TIEMPO_CASTIGO_SEGUNDOS + segundos);
  var puntos = Math.round(puntosBase * factor * 10) / 10;
  return {
    puntos: Math.min(PUNTUACION_MAXIMA, Math.max(0, puntos)),
    segundos: Math.round(segundos * 10) / 10
  };
}

// Cada partida baraja el pool y muestra una selección aleatoria
function nuevaRondaMenu() {
  seleccionados = [];
  menuRonda = barajar(ALIMENTOS_MENU).slice(0, MENU_MOSTRADOS);
  menuSumado = false;
  iniciosPartida.menu = performance.now();
  renderAlimentosMenu();
}
function nuevaRondaPiramide() {
  piramideRonda = barajar(ALIMENTOS_PIRAMIDE).slice(0, PIRAMIDE_MOSTRADOS);
  piramideSumada = false;
  iniciosPartida.piramide = performance.now();
  renderPiramide();
}
function nuevaRondaSanos() {
  sanosPulsados = [];
  sanosRonda = barajar(ALIMENTOS_SANOS).slice(0, SANOS_MOSTRADOS);
  sanosSumados = false;
  iniciosPartida.sanos = performance.now();
  renderSanos();
}

// ================================================================
// 5. RENDER FUNCIONES
// ================================================================
function renderAlimentosMenu() {
  var $cont = $("#lista-alimentos");
  $cont.empty();
  menuRonda.forEach(function (al, i) {
    var $btn = $("<button>")
      .addClass("alimento")
      .text(t(al.clave));
    if (seleccionados.indexOf(i) >= 0) $btn.addClass("seleccionado");
    $btn.on("click", function () {
      var pos = seleccionados.indexOf(i);
      if (pos >= 0) {
        seleccionados.splice(pos, 1);
      } else if (seleccionados.length < MAX_ALIMENTOS) {
        seleccionados.push(i);
      }
      renderAlimentosMenu();
    });
    $cont.append($btn);
  });
  $("#contador-seleccion").text(seleccionados.length);
}

function renderPiramide() {
  var $cont = $("#lista-piramide");
  $cont.empty();
  piramideRonda.forEach(function (al, i) {
    var $fila = $("<div>").addClass("fila-piramide");
    $fila.append($("<span>").text(t(al.clave)));
    $fila.append(
      $("<input>").attr({ type: "number", min: 1, max: 3, id: "piramide-" + i })
    );
    $cont.append($fila);
  });
}

function renderSanos() {
  var $cont = $("#lista-alimentos-sanos");
  $cont.empty();
  sanosRonda.forEach(function (al, i) {
    var $btn = $("<button>").addClass("alimento").text(t(al.clave));
    if (sanosPulsados.indexOf(i) >= 0) $btn.addClass("seleccionado");
    $btn.on("click", function () {
      var pos = sanosPulsados.indexOf(i);
      if (pos >= 0) sanosPulsados.splice(pos, 1);
      else sanosPulsados.push(i);
      renderSanos();
    });
    $cont.append($btn);
  });
}

function limitarPuntuacion(puntos) {
  var valor = Number(puntos);
  if (!isFinite(valor)) return 0;
  return Math.min(PUNTUACION_MAXIMA, Math.max(0, valor));
}

// Suma de las mejores puntuaciones históricas de cada juego (máx. 29,7)
function puntosBest(u) {
  var j = u.jugadas || {};
  var total = limitarPuntuacion(j.menu) + limitarPuntuacion(j.piramide) + limitarPuntuacion(j.sanos);
  return Math.round(total * 10) / 10;
}

function renderRankings() {
  var $total = $("#lista-ranking-total");
  $total.empty();
  $total.append($("<li>").text(t("cargando")));
  if ($total.hasClass("ui-listview")) $total.listview("refresh");

  database.ref("users").once("value").then(function (snap) {
    var usuarios = listaUsuarios(snap.val()).filter(function (u) { return u.nombre; });
    usuarios.sort(function (a, b) { return puntosBest(b) - puntosBest(a); });
    $total.empty();
    if (!usuarios.length) {
      $total.append($("<li>").text(t("sin_usuarios")));
    }
    usuarios.forEach(function (u, i) {
      var esTuyo = usuarioRTDB && u.userID === usuarioRTDB.userID;
      var texto = (i + 1) + ". " + u.nombre + " – " + puntosBest(u) + t("pts") + (esTuyo ? " (" + t("tu") + ")" : "");
      $total.append($("<li>").text(texto));
    });
    if ($total.hasClass("ui-listview")) $total.listview("refresh");
  }).catch(function () {
    $total.empty();
    $total.append($("<li>").text(t("sin_usuarios")));
    if ($total.hasClass("ui-listview")) $total.listview("refresh");
  });
}

function renderGaleriaAmigos() {
  var $gal = $("#galeria-amigos");
  $gal.empty();
  $gal.append($("<li>").text(t("cargando")));
  if ($gal.hasClass("ui-listview")) $gal.listview("refresh");

  if (!usuarioRTDB || !usuarioRTDB.group_groupID) {
    $gal.empty();
    $gal.append($("<li>").text(t("sin_publicaciones")));
    if ($gal.hasClass("ui-listview")) $gal.listview("refresh");
    return;
  }

  Promise.all([
    database.ref("groups/" + usuarioRTDB.group_groupID + "/blog").once("value"),
    database.ref("users").once("value")
  ]).then(function (results) {
    var blogVal = results[0].val() || {};
    var nombres = {};
    listaUsuarios(results[1].val()).forEach(function (u) { if (u.userID) nombres[u.userID] = u.nombre; });

    var posts = Object.keys(blogVal).map(function (k) { return blogVal[k]; });
    // Las entradas antiguas usan fecha/media_url; las nuevas timestamp/mediaURL
    posts = posts.filter(function (p) { return p && typeof p === "object"; });
    posts.sort(function (a, b) { return (b.timestamp || b.fecha || 0) - (a.timestamp || a.fecha || 0); });

    $gal.empty();
    if (!posts.length) {
      $gal.append($("<li>").text(t("sin_publicaciones")));
    }
    posts.forEach(function (p) {
      var mediaURL = p.mediaURL || p.media_url || "";
      var ts = p.timestamp || p.fecha || 0;
      var $li = $("<li>");
      if (mediaURL) {
        if (/\.(jpe?g|png|gif|webp)$/i.test(mediaURL)) {
          $li.append($("<img>").attr("src", mediaURL).attr("alt", "").addClass("feed-media"));
        } else if (/\.(mp3|wav|ogg|m4a)$/i.test(mediaURL)) {
          $li.append($("<audio>").attr("src", mediaURL).attr("controls", true).addClass("feed-audio"));
        } else if (/\.(mp4|webm|mov)$/i.test(mediaURL)) {
          $li.append($("<video>").attr("src", mediaURL).attr("controls", true).addClass("feed-media"));
        } else {
          $li.append($("<a>").attr("href", mediaURL).attr("target", "_blank").text(mediaURL));
        }
      }
      if (p.texto) $li.append($("<div>").addClass("feed-texto").text(p.texto));
      var autor = nombres[p.autor_userID] || "";
      var fecha = ts ? new Date(ts).toLocaleDateString() : "";
      $li.append($("<div>").addClass("feed-meta").text(autor + (fecha ? " · " + fecha : "")));
      $gal.append($li);
    });
    if ($gal.hasClass("ui-listview")) $gal.listview("refresh");
  }).catch(function () {
    $gal.empty();
    $gal.append($("<li>").text(t("sin_publicaciones")));
    if ($gal.hasClass("ui-listview")) $gal.listview("refresh");
  });
}

// ================================================================
// 6. PAGECREATE (init por pantalla)
// ================================================================
$(document).on("pageshow", "#elegir-alimentos", function () {
  nuevaRondaMenu();
});

$(document).on("pageshow", "#juego-piramide", function () {
  nuevaRondaPiramide();
});

$(document).on("pageshow", "#alimentos-sanos", function () {
  nuevaRondaSanos();
});

$(document).on("pageshow", "#ranking", function () {
  renderRankings();
});

$(document).on("pageshow", "#fotos-amigos", function () {
  renderGaleriaAmigos();
});

$(document).on("pagecreate", "#camara", function () {
  var esNativo = !!(navigator.device && navigator.device.capture);
  $("#camara-nativa").toggle(esNativo);
  $("#camara-webview").toggle(!esNativo);
  if (esNativo) return; // cámara nativa vía cordova-plugin-media-capture
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert(t("no_camara"));
    return;
  }
  var videoCamara = document.getElementById("video-camara");
  navigator.mediaDevices.getUserMedia({ video: true }).then(function (stream) {
    videoCamara.srcObject = stream;
  }).catch(function () {
    alert(t("no_camara"));
  });
});

// ================================================================
// 7. EVENTOS
// ================================================================

// --- Menú ---
$(document).on("click", "#btn-calcular-menu", function (e) {
  if (seleccionados.length !== MAX_ALIMENTOS) {
    alert(t("seleccionar_exacto") + " " + MAX_ALIMENTOS + " " + t("alimentos_palabra") + ".");
    e.preventDefault();
    return;
  }
  var puntos = seleccionados.reduce(function (sum, i) {
    return sum + PUNTOS_COLOR[menuRonda[i].color];
  }, 0);
  var maxPos = maxMenuPosible(menuRonda);
  var normalizado = maxPos > 0 ? Math.round((puntos / maxPos) * 10) : 0;
  $("#puntos-menu").text(puntos + "/" + maxPos + " → " + normalizado + "/10");
  if (!menuSumado) {
    var resultado = calcularPuntuacionTiempo("menu", normalizado);
    $("#puntos-final-menu").text(resultado.puntos.toFixed(1));
    $("#tiempo-menu").text(resultado.segundos.toFixed(1));
    registrarPartida("menu", resultado.puntos);
    menuSumado = true;
  }
});

$(document).on("click", "#btn-reiniciar-menu, #btn-reiniciar-menu2", function (e) {
  e.preventDefault();
  nuevaRondaMenu();
});

// --- Pirámide ---
$(document).on("click", "#btn-calcular-piramide", function (e) {
  var puntos = 0;
  var fallos = [];
  piramideRonda.forEach(function (al, i) {
    var valor = parseInt($("#piramide-" + i).val(), 10);
    if (valor === al.nivel) {
      puntos += 2;
    } else {
      fallos.push(t(al.clave) + " → " + t("nivel") + " " + al.nivel);
    }
  });
  var max = piramideRonda.length * 2;
  var normalizado = max > 0 ? Math.round((puntos / max) * 10) : 0;
  $("#puntos-piramide").text(puntos + "/" + max + " → " + normalizado + "/10");
  $("#solucion-piramide").text(
    fallos.length ? t("en_esto_has_fallado") + " " + fallos.join(", ") : t("todo_correcto")
  );
  if (!piramideSumada) {
    var resultado = calcularPuntuacionTiempo("piramide", normalizado);
    $("#puntos-final-piramide").text(resultado.puntos.toFixed(1));
    $("#tiempo-piramide").text(resultado.segundos.toFixed(1));
    registrarPartida("piramide", resultado.puntos);
    piramideSumada = true;
  }
});

// --- Alimentos sanos ---
$(document).on("click", "#btn-calcular-sanos", function (e) {
  var totalSano = sanosRonda.filter(function (a) { return a.sano; }).length;
  var aciertos = 0;
  sanosRonda.forEach(function (al, i) {
    if (al.sano && sanosPulsados.indexOf(i) >= 0) aciertos++;
  });
  var puntos = totalSano > 0 ? Math.round((aciertos / totalSano) * 10) : 0;
  $("#puntos-sanos").text(puntos);
  $("#solucion-sanos").text(
    sanosRonda.filter(function (a) { return a.sano; })
      .map(function (a) { return t(a.clave).toLowerCase(); })
      .join(", ")
  );
  if (!sanosSumados) {
    var resultado = calcularPuntuacionTiempo("sanos", puntos);
    $("#puntos-final-sanos").text(resultado.puntos.toFixed(1));
    $("#tiempo-sanos").text(resultado.segundos.toFixed(1));
    registrarPartida("sanos", resultado.puntos);
    sanosSumados = true;
  }
});

// --- Compartir / Cámara / Blog ---
// --- Supabase: subida de archivos del blog ---
function subirArchivoSupabase(archivo) {
  var nombre = (usuarioRTDB ? usuarioRTDB.userID + "-" : "") + Date.now() + "-" +
    (archivo.name || "archivo").replace(/[^\w.\-]+/g, "_");
  var ruta = "media/photos/" + nombre;
  return fetch(SB_URL + "/storage/v1/object/" + SB_BUCKET + "/" + ruta, {
    method: "POST",
    headers: {
      "apikey": SB_KEY,
      "Authorization": "Bearer " + SB_KEY,
      "Content-Type": archivo.type || "application/octet-stream",
      "x-upsert": "true"
    },
    body: archivo
  }).then(function (resp) {
    if (!resp.ok) throw new Error("supabase-" + resp.status);
    return SB_URL + "/storage/v1/object/public/" + SB_BUCKET + "/" + ruta;
  });
}

// --- Blog: publicar una entrada en el grupo del usuario ---
function publicarEnBlog(archivo, texto) {
  if (!usuarioRTDB || !usuarioRTDB.userID || !usuarioRTDB.group_groupID) {
    alert(t("error_rtdb_usuario"));
    return;
  }
  $.mobile.loading("show", { textVisible: true });
  subirArchivoSupabase(archivo)
    .then(function (url) {
      var entrada = {
        autor_userID: usuarioRTDB.userID,
        texto: texto || "",
        mediaURL: url,
        timestamp: Date.now()
      };
      return database.ref("groups/" + usuarioRTDB.group_groupID + "/blog").push(entrada);
    })
    .then(function () {
      alert(t("publicado_ok"));
      $("#texto-publicacion").val("");
      $("#subir-archivo").val("");
      limpiarFotoCapturada();
      $.mobile.changePage("#fotos-amigos");
    })
    .catch(function () {
      alert(t("error_subida"));
    })
    .finally(function () {
      $.mobile.loading("hide");
    });
}

$(document).on("click", "#btn-publicar", function (e) {
  e.preventDefault();
  var archivo = document.getElementById("subir-archivo").files[0];
  if (!archivo) {
    alert(t("error_sin_archivo"));
    return;
  }
  publicarEnBlog(archivo, $("#texto-publicacion").val().trim());
});

var fotoCapturada = null;

function limpiarFotoCapturada() {
  fotoCapturada = null;
  $("#texto-foto").val("");
  $("#publicar-foto").hide();
  var esNativo = !!(navigator.device && navigator.device.capture);
  $("#camara-nativa").toggle(esNativo);
  $("#camara-webview").toggle(!esNativo);
}

function mostrarFotoCapturada(archivo) {
  limpiarFotoCapturada();
  fotoCapturada = archivo;
  $("#camara-nativa, #camara-webview").hide();
  $("#publicar-foto").show();
}

$(document).on("click", "#btn-publicar-foto", function (e) {
  e.preventDefault();
  if (!fotoCapturada) return;
  publicarEnBlog(fotoCapturada, $("#texto-foto").val().trim());
});

$(document).on("click", "#btn-capturar", function (e) {
  e.preventDefault();
  var videoCamara = document.getElementById("video-camara");
  if (!videoCamara.srcObject) {
    alert(t("camara_no_activa"));
    return;
  }
  var canvas = document.createElement("canvas");
  canvas.width = videoCamara.videoWidth;
  canvas.height = videoCamara.videoHeight;
  canvas.getContext("2d").drawImage(videoCamara, 0, 0);
  canvas.toBlob(function (blob) {
    if (!blob) {
      alert(t("error_subida"));
      return;
    }
    var archivo = new File([blob], "captura.jpg", { type: "image/jpeg" });
    mostrarFotoCapturada(archivo);
  }, "image/jpeg", 0.9);
});

// --- Cámara nativa: cordova-plugin-media-capture ---
// El File de Cordova solo describe el archivo: hay que leer sus bytes antes
// de subirlo, o fetch lo convierte en la cadena "[object Object]".
function mediaFileAArchivo(mediaFile, alListo) {
  var error = function () { alert(t("error_capture")); };
  window.resolveLocalFileSystemURL(mediaFile.fullPath, function (entrada) {
    entrada.file(function (archivo) {
      var reader = new FileReader();
      reader.onloadend = function () {
        if (reader.error || !reader.result) {
          error();
          return;
        }
        var blob = new Blob([reader.result], { type: archivo.type || mediaFile.type || "application/octet-stream" });
        blob.name = archivo.name || mediaFile.name || "captura";
        alListo(blob);
      };
      reader.onerror = error;
      reader.readAsArrayBuffer(archivo);
    }, error);
  }, error);
}

function capturarNativo() {
  var exito = function (mediaFiles) {
    if (mediaFiles && mediaFiles.length) {
      mediaFileAArchivo(mediaFiles[0], mostrarFotoCapturada);
    }
  };
  var fallo = function (err) {
    // Cancelar desde la app de cámara nativa no es un error
    if (!err || err.code !== CaptureError.CANCELLED_CAPTURE_ERROR) alert(t("error_capture"));
  };
  navigator.device.capture.captureImage(exito, fallo, { limit: 1 });
}

$(document).on("click", "#btn-foto-nativa", function (e) {
  e.preventDefault();
  capturarNativo();
});

// ================================================================
// 8. FIREBASE — AUTENTICACIÓN
// ================================================================
// Firebase Auth necesita email: usamos el usuario + dominio fijo
var DOMINIO_EMAIL = "janariapp.app";

var PAGINAS_PROTEGIDAS = [
  "menu-principal", "ajustes", "cambiar-contrasena", "ranking",
  "crear-menu", "elegir-alimentos", "puntuacion-menu",
  "juego-piramide", "resultado-piramide", "alimentos-sanos",
  "resultado-sanos", "compartir-menu", "camara", "fotos-amigos"
];

function emailDeUsuario(usuario) {
  return usuario.trim().toLowerCase() + "@" + DOMINIO_EMAIL;
}

function mensajeErrorAuth(code) {
  var m = {
    "auth/email-already-in-use": { es: "Ese usuario ya existe.", eu: "Erabiltzaile hori dagoeneko dago." },
    "auth/invalid-credential": { es: "Usuario o contraseña incorrectos.", eu: "Erabiltzailea edo pasahitza okerrak dira." },
    "auth/user-not-found": { es: "Usuario o contraseña incorrectos.", eu: "Erabiltzailea edo pasahitza okerrak dira." },
    "auth/wrong-password": { es: "Usuario o contraseña incorrectos.", eu: "Erabiltzailea edo pasahitza okerrak dira." },
    "auth/weak-password": { es: "La contraseña debe tener al menos 6 caracteres.", eu: "Pasahitzak gutxienez 6 karaktere izan behar ditu." },
    "auth/invalid-email": { es: "Usuario no válido.", eu: "Erabiltzaile baliogabea." },
    "auth/too-many-requests": { es: "Demasiados intentos. Inténtalo más tarde.", eu: "Saiakera gehiegi. Saiatu beranduago." },
    "auth/network-request-failed": { es: "Error de conexión. Revisa tu internet.", eu: "Konekzio-akatsa. Egiaztatu zure internet." },
    "PERMISSION_DENIED": { es: "Sin permiso para guardar en la base de datos. Revisa las reglas de Firebase.", eu: "Ez dago baimenik datu-basean gordetzeko. Egiaztatu Firebase arauak." }
  };
  var entry = m[code];
  return entry ? entry[langActual] : (langActual === "eu" ? "Errorea. Saiatu berriz." : "Error. Inténtalo de nuevo.");
}

// --- Usuario en Realtime Database ---
var usuarioRTDB = null;

// Firebase devuelve "users" como objeto ({1: ..., 2: ...}) si falta la clave 0;
// esta helper normaliza a array con entradas no nulas
function listaUsuarios(val) {
  if (!val) return [];
  var arr = Array.isArray(val) ? val : Object.keys(val).map(function (k) { return val[k]; });
  return arr.filter(function (u) { return u && typeof u === "object"; });
}

function buscarUsuarioRTDB(uid, callback, reintentos) {
  if (reintentos === undefined) reintentos = 3;
  database.ref("users").once("value").then(function (snap) {
    var usuarios = listaUsuarios(snap.val());
    var encontrado = null;
    for (var i = 0; i < usuarios.length; i++) {
      if (usuarios[i].auth_uid === uid) { encontrado = usuarios[i]; break; }
    }
    callback(encontrado);
  }).catch(function () {
    if (reintentos > 0) {
      setTimeout(function () { buscarUsuarioRTDB(uid, callback, reintentos - 1); }, 500);
    } else {
      callback(null);
    }
  });
}

function guardarUsuarioRTDB(datos, reintentos) {
  if (reintentos === undefined) reintentos = 5;
  return database.ref("users").once("value").then(function (snap) {
    var usuarios = listaUsuarios(snap.val());
    var maxID = 0;
    usuarios.forEach(function (u) { if (typeof u.userID === "number" && u.userID > maxID) maxID = u.userID; });
    var nuevoID = maxID + 1;
    datos.userID = nuevoID;
    return database.ref("users/" + nuevoID).set(datos).then(function () { return nuevoID; });
  }).catch(function (err) {
    // Tras el alta, el token tarda en propagarse a la RTDB: lo refrescamos y reintentamos
    if (reintentos > 0 && auth.currentUser) {
      return auth.currentUser.getIdToken(true).then(function () {
        return new Promise(function (resolve) { setTimeout(resolve, 600); });
      }).then(function () {
        return guardarUsuarioRTDB(datos, reintentos - 1);
      });
    }
    throw err;
  });
}

// --- Puntuación: se guarda la MEJOR puntuación con tiempo (0-9,9) de cada juego ---
function registrarPartida(juego, puntos) {
  if (!usuarioRTDB || !usuarioRTDB.userID) return;
  database.ref("users/" + usuarioRTDB.userID + "/jugadas")
    .transaction(function (jugadas) {
      if (jugadas === null) jugadas = { menu: 0, piramide: 0, sanos: 0 };
      ["menu", "piramide", "sanos"].forEach(function (nombre) {
        jugadas[nombre] = limitarPuntuacion(jugadas[nombre]);
      });
      var puntuacionNueva = limitarPuntuacion(puntos);
      if (puntuacionNueva > jugadas[juego]) jugadas[juego] = puntuacionNueva;
      return jugadas;
    })
    .catch(function () {});
}

// --- Crear cuenta ---
$(document).on("click", "#btn-crear-cuenta", function (e) {
  e.preventDefault();
  var usuario = $("#reg-usuario").val().trim();
  var contrasena = $("#reg-contrasena").val();
  var colectivo = $("#reg-colectivo").val();
  var fechaNac = $("#reg-fecha-nac").val();

  if (!usuario) { alert(t("error_usuario_vacio")); return; }
  if (usuario.length > 15) { alert(t("error_usuario_largo")); return; }
  if (contrasena.length < 6) { alert(t("error_contrasena_corta")); return; }
  if (!colectivo) { alert(t("error_colectivo")); return; }
  if (!fechaNac) { alert(t("error_fecha_vacia")); return; }
  var nac = new Date(fechaNac);
  var hoy = new Date();
  var edad = hoy.getFullYear() - nac.getFullYear();
  var m = hoy.getMonth() - nac.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < nac.getDate())) edad--;
  if (edad < 18) { alert(t("error_edad_minima")); return; }

  var $btn = $(this).prop("disabled", true);
  var uidCreado = null;
  sesionRecienIniciada = true;
  auth.createUserWithEmailAndPassword(emailDeUsuario(usuario), contrasena)
    .then(function (result) {
      uidCreado = result.user.uid;
      // Firestore: no bloquea la RTDB si falla (p. ej. "client is offline")
      var datos = {
        usuario: usuario,
        colectivo: colectivo,
        fechaNac: fechaNac || null,
        puntos: 0,
        creado: firebase.firestore.FieldValue.serverTimestamp()
      };
      firestore.collection("usuarios").doc(uidCreado).set(datos).catch(function () {});
      // RTDB (con reintentos y refresco de token por timing tras el alta)
      return guardarUsuarioRTDB({
        fecha: fechaNac || "",
        group_groupID: parseInt(colectivo, 10),
        nombre: usuario,
        puntuacion: 0,
        jugadas: { menu: 0, piramide: 0, sanos: 0 },
        auth_uid: uidCreado
      });
    })
    .then(function () {
      usuarioRTDB = null;
      buscarUsuarioRTDB(uidCreado, function (u) { usuarioRTDB = u; });
      $.mobile.changePage("#menu-principal");
    })
    .catch(function (err) {
      // El alta en Auth ya se hizo pero la RTDB falló: borramos la cuenta huérfana
      if (uidCreado && auth.currentUser) {
        auth.currentUser.delete().catch(function () {});
      }
      alert((err && err.code) ? mensajeErrorAuth(err.code) : t("error_guardar"));
    })
    .finally(function () {
      $btn.prop("disabled", false);
    });
});

// --- Iniciar sesión ---
function limpiarContrasenaLogin() {
  var el = document.getElementById("contrasena");
  if (el) el.value = "";
  $("#contrasena").val("");
}
$(document).on("click", "#btn-iniciar-sesion", function (e) {
  e.preventDefault();
  var usuario = $("#usuario").val().trim();
  var contrasena = $("#contrasena").val();
  if (!usuario || !contrasena) { alert(t("error_credenciales_vacias")); return; }

  var $btn = $(this).prop("disabled", true);
  sesionRecienIniciada = true;
  auth.signInWithEmailAndPassword(emailDeUsuario(usuario), contrasena)
    .then(function () {
      limpiarContrasenaLogin();
      $.mobile.changePage("#menu-principal");
    })
    .catch(function (err) {
      alert(mensajeErrorAuth(err.code));
    })
    .finally(function () {
      $btn.prop("disabled", false);
    });
});

// --- Limpiar contraseña en transiciones y ciclo de vida ---
$(document).on("pagecreate pagebeforeshow pagehide", "#iniciar-sesion", limpiarContrasenaLogin);
document.addEventListener("deviceready", limpiarContrasenaLogin, false);
document.addEventListener("pause", limpiarContrasenaLogin, false);
window.addEventListener("pageshow", limpiarContrasenaLogin);
window.addEventListener("beforeunload", limpiarContrasenaLogin);
$(limpiarContrasenaLogin);

// --- Cerrar sesión ---
$(document).on("click", "#btn-cerrar-sesion", function (e) {
  e.preventDefault();
  auth.signOut().then(function () {
    $.mobile.changePage("#portada");
  });
});

// --- Cambiar contraseña ---
$(document).on("click", "#btn-guardar-contrasena", function (e) {
  e.preventDefault();
  var user = auth.currentUser;
  if (!user) return;
  var actual = $("#contrasena-actual").val();
  var nueva = $("#nueva-contrasena").val();
  if (!actual || !nueva) { alert(t("error_credenciales_vacias")); return; }
  if (nueva.length < 6) { alert(t("error_contrasena_corta")); return; }

  var cred = firebase.auth.EmailAuthProvider.credential(user.email, actual);
  user.reauthenticateWithCredential(cred)
    .then(function () { return user.updatePassword(nueva); })
    .then(function () {
      alert(t("contrasena_cambiada"));
      $("#contrasena-actual").val("");
      $("#nueva-contrasena").val("");
    })
    .catch(function (err) {
      alert(mensajeErrorAuth(err.code));
    });
});

var sesionRecienIniciada = false;

// --- Protección de páginas: sin sesión no se entra ---
$(document).on("pagebeforechange", function (e, data) {
  var to = data.toPage;
  if (typeof to !== "string") to = (to && to.attr) ? to.attr("id") : "";
  if (PAGINAS_PROTEGIDAS.indexOf(to) >= 0 && !auth.currentUser) {
    e.preventDefault();
    $.mobile.changePage("#iniciar-sesion");
  }
});

// --- Estado de sesión: si ya hay sesión, ir al menú o pedir desbloqueo ---
auth.onAuthStateChanged(function (user) {
  if (user) {
    var actual = $.mobile.activePage ? $.mobile.activePage.attr("id") : "";
    if (sesionRecienIniciada) {
      sesionRecienIniciada = false;
      if (["portada", "explicacion", "identificacion", "iniciar-sesion", "crear-cuenta"].indexOf(actual) >= 0) {
        $.mobile.changePage("#menu-principal");
      }
    } else if (["portada", "explicacion", "identificacion", "iniciar-sesion", "crear-cuenta", "desbloqueo"].indexOf(actual) < 0) {
      // Reinicio con sesión existente: pedir contraseña
      $.mobile.changePage("#desbloqueo");
    }
    buscarUsuarioRTDB(user.uid, function (u) { usuarioRTDB = u; });
  } else {
    usuarioRTDB = null;
  }
});

// --- Desbloqueo: reautenticar con la contraseña ---
$(document).on("click", "#btn-desbloqueo", function (e) {
  e.preventDefault();
  var contrasena = $("#contrasena-desbloqueo").val();
  if (!contrasena) { alert(t("error_credenciales_vacias")); return; }
  var user = auth.currentUser;
  if (!user) { $.mobile.changePage("#iniciar-sesion"); return; }
  var $btn = $(this).prop("disabled", true);
  var cred = firebase.auth.EmailAuthProvider.credential(user.email, contrasena);
  user.reauthenticateWithCredential(cred)
    .then(function () {
      $("#contrasena-desbloqueo").val("");
      $.mobile.changePage("#menu-principal");
    })
    .catch(function (err) {
      alert(mensajeErrorAuth(err.code));
      $("#contrasena-desbloqueo").val("");
    })
    .finally(function () {
      $btn.prop("disabled", false);
    });
});

// --- Bienvenida en el menú principal con el nombre de usuario ---
$(document).on("pageshow", "#menu-principal", function () {
  var user = auth.currentUser;
  if (!user) return;
  var nombre = user.email ? user.email.split("@")[0] : "";
  $("#mensaje-bienvenida").text(t("bienvenida") + ", " + nombre);
  if (usuarioRTDB && usuarioRTDB.nombre) {
    $("#mensaje-bienvenida").text(t("bienvenida") + ", " + usuarioRTDB.nombre);
  } else {
    firestore.collection("usuarios").doc(user.uid).get().then(function (doc) {
      if (doc.exists && doc.get("usuario")) {
        $("#mensaje-bienvenida").text(t("bienvenida") + ", " + doc.get("usuario"));
      }
    }).catch(function () {
      // Sin conexión o error puntual: se queda el nombre extraído del email
    });
  }
});

// ================================================================
// 10. FONDO DE EMOJIS (portada)
// ================================================================
var EMOJIS_FONDO = ["🍎", "🍌", "🍇", "🍓", "🥕", "🥦", "🍅", "🥒", "🍊", "🍐", "🥬", "🍍", "🥑", "🫐", "🍑"];
var intervaloEmojis = null;

function lanzarEmoji() {
  var $e = $("<span>")
    .addClass("emoji-cayendo")
    .text(EMOJIS_FONDO[Math.floor(Math.random() * EMOJIS_FONDO.length)])
    .css({
      left: (Math.random() * 92) + "%",
      fontSize: (20 + Math.random() * 22) + "px",
      animationDuration: (4 + Math.random() * 5) + "s"
    });
  $("#fondo-emojis").append($e);
  setTimeout(function () { $e.remove(); }, 10000);
}

$(document).on("pageshow", "#portada", function () {
  if (intervaloEmojis) return;
  intervaloEmojis = setInterval(lanzarEmoji, 350);
});

$(document).on("pagehide", "#portada", function () {
  clearInterval(intervaloEmojis);
  intervaloEmojis = null;
  $("#fondo-emojis").empty();
});

// ================================================================
// 11. INIT
// ================================================================
$(document).on("pagecreate", "#portada", function () {
  aplicarIdioma("es");
});
