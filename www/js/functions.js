// functions.js — Funciones de i18n, juegos, render, blog/cámara y Firebase (JanariApp)

// ================================================================
// 1. TRADUCCIONES E IDIOMA
// ================================================================
function t(key) {
  return (i18n[langActual] && i18n[langActual][key]) || key;
}

function sincronizarSelectoresIdioma(lang) {
  $('input[name^="idioma-"]').each(function () {
    var $input = $(this);
    var marcado = ($input.val() === lang);
    if ($input.prop("checked") !== marcado) {
      $input.prop("checked", marcado);
    }
    if ($input.data("mobile-checkboxradio")) {
      $input.checkboxradio("refresh");
    }
  });
}

function aplicarIdioma(lang) {
  langActual = lang;
  document.documentElement.lang = (lang === "eu") ? "eu" : "es";

  // Sincroniza los selectores ES/EU de todas las pantallas y persiste la elección
  sincronizarSelectoresIdioma(lang);
  try { localStorage.setItem("langActual", lang); } catch (err) { /* sin almacenamiento */ }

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
  renderBienvenida();
}

function idiomaGuardado() {
  try {
    var l = localStorage.getItem("langActual");
    return (l === "eu" || l === "es") ? l : "es";
  } catch (err) { return "es"; }
}

// ================================================================
// 2. UTILIDADES Y LÓGICA DE JUEGOS
// ================================================================
function barajar(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

// Máximo alcanzable en la ronda actual del menú (los 5 alimentos de más valor)
function maxMenuPosible(ronda) {
  return ronda.map(function (a) { return PUNTOS_COLOR[a.color]; })
    .sort(function (a, b) { return b - a; })
    .slice(0, MAX_ALIMENTOS)
    .reduce(function (s, v) { return s + v; }, 0);
}

function calcularPuntuacionTiempo(juego, puntosBase) {
  var inicio = iniciosPartida[juego];
  var segundos = inicio === null ? 0 : Math.max(0, (performance.now() - inicio) / 1000);
  var segundosPenalizados = Math.max(0, segundos - TIEMPO_GRACIA_SEGUNDOS);
  var factor = TIEMPO_CASTIGO_SEGUNDOS / (TIEMPO_CASTIGO_SEGUNDOS + segundosPenalizados);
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

function puntosJuego(u, juego) {
  var j = u.jugadas || {};
  return Math.round(limitarPuntuacion(j[juego]) * 10) / 10;
}

// ================================================================
// 3. RENDER FUNCIONES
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

function renderListaRanking($lista, usuarios, obtenerPuntos) {
  $lista.empty();
  if (!usuarios.length) {
    $lista.append($("<li>").text(t("sin_usuarios")));
    if ($lista.hasClass("ui-listview")) $lista.listview("refresh");
    return;
  }
  var ordenados = usuarios.slice().sort(function (a, b) {
    return obtenerPuntos(b) - obtenerPuntos(a);
  });
  ordenados.forEach(function (u, i) {
    var esTuyo = usuarioRTDB && u.userID === usuarioRTDB.userID;
    var texto = (i + 1) + ". " + u.nombre + " – " + obtenerPuntos(u) + t("pts") + (esTuyo ? " (" + t("tu") + ")" : "");
    $lista.append($("<li>").text(texto));
  });
  if ($lista.hasClass("ui-listview")) $lista.listview("refresh");
}

function configRanking(tipo) {
  if (tipo === "piramide") return { titulo: "juego_piramide", fn: function (u) { return puntosJuego(u, "piramide"); } };
  if (tipo === "menu") return { titulo: "crear_menu", fn: function (u) { return puntosJuego(u, "menu"); } };
  if (tipo === "sanos") return { titulo: "alimentos_sanos", fn: function (u) { return puntosJuego(u, "sanos"); } };
  return { titulo: "ranking_total", fn: puntosBest };
}

function mostrarRankingActivo() {
  var cfg = configRanking(rankingActivo);
  $("#nav-ranking a").removeClass("ui-btn-active");
  $('#nav-ranking a[data-ranking="' + rankingActivo + '"]').addClass("ui-btn-active");
  $("#titulo-ranking-activo").attr("data-i18n", cfg.titulo).text(t(cfg.titulo));

  var $lista = $("#lista-ranking");
  if (rankingCargando) {
    $lista.empty().append($("<li>").text(t("cargando")));
    if ($lista.hasClass("ui-listview")) $lista.listview("refresh");
    return;
  }
  renderListaRanking($lista, rankingUsuarios, cfg.fn);
}

function renderRankings() {
  rankingCargando = true;
  mostrarRankingActivo();

  database.ref("users").once("value").then(function (snap) {
    rankingUsuarios = listaUsuarios(snap.val()).filter(function (u) { return u.nombre; });
    rankingCargando = false;
    mostrarRankingActivo();
  }).catch(function (err) {
    console.error("[RTDB] Error en renderRankings:", err);
    rankingUsuarios = [];
    rankingCargando = false;
    mostrarRankingActivo();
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
          $li.append($("<img>").attr("src", mediaURL).attr("alt", "").addClass("feed-media feed-img"));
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
  }).catch(function (err) {
    console.error("[RTDB] Error en renderGaleriaAmigos:", err);
    $gal.empty();
    $gal.append($("<li>").text(t("sin_publicaciones")));
    if ($gal.hasClass("ui-listview")) $gal.listview("refresh");
  });
}

function abrirVisorImagen(src, texto) {
  $("#visor-imagen-img").attr("src", src);
  $("#visor-imagen-texto").text(texto || "").toggle(!!texto);
  $("#visor-imagen").css("display", "flex");
}

function cerrarVisorImagen() {
  $("#visor-imagen").hide();
  $("#visor-imagen-img").attr("src", "");
  $("#visor-imagen-texto").text("");
}

// --- Bienvenida en el menú principal con el nombre de usuario ---
function renderBienvenida() {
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
}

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

// ================================================================
// 4. COMPARTIR / CÁMARA / BLOG
// ================================================================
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
    if (!err || err.code !== CaptureError.CAPTURE_NO_MEDIA_FILES) alert(t("error_capture"));
  };
  navigator.device.capture.captureImage(exito, fallo, { limit: 1 });
}

// ================================================================
// 5. FIREBASE — AUTENTICACIÓN Y RTDB
// ================================================================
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
  }).catch(function (err) {
    console.error("[RTDB] Error en buscarUsuarioRTDB:", err);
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
    // Transacción directa sobre users/<nuevoID> (sin requerir permisos sobre /meta)
    return database.ref("users/" + nuevoID).transaction(function (actual) {
      if (actual !== null) return;
      return datos;
    }).then(function (res) {
      if (!res || !res.committed) throw new Error("id_ocupado");
      return nuevoID;
    });
  }).catch(function (err) {
    console.error("[RTDB] Error en guardarUsuarioRTDB:", err);
    // Tras el alta, el token tarda en propagarse a la RTDB o el ID colisionó: lo refrescamos y reintentamos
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
    .catch(function (err) { console.error("[RTDB] Error en registrarPartida:", err); });
}

function limpiarContrasenaLogin() {
  var el = document.getElementById("contrasena");
  if (el) el.value = "";
  $("#contrasena").val("");
}
