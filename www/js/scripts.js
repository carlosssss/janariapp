// scripts.js — Inicialización, eventos de UI y ciclo de vida de páginas (JanariApp)

// ================================================================
// 1. INICIALIZACIÓN DE RONDAS
// ================================================================
menuRonda = barajar(ALIMENTOS_MENU).slice(0, MENU_MOSTRADOS);
piramideRonda = barajar(ALIMENTOS_PIRAMIDE).slice(0, PIRAMIDE_MOSTRADOS);
sanosRonda = barajar(ALIMENTOS_SANOS).slice(0, SANOS_MOSTRADOS);

// ================================================================
// 2. SELECTOR DE IDIOMA
// ================================================================
// Selector de idioma (presente en el header de todas las pantallas)
$(document).on("change", 'input[name^="idioma-"]', function () {
  aplicarIdioma($(this).val());
});

$(document).on("pagebeforeshow", '[data-role="page"]', function () {
  sincronizarSelectoresIdioma(langActual);
});

// ================================================================
// 3. PAGECREATE / PAGESHOW / PAGEHIDE (ciclo por pantalla)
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

$(document).on("click", "#nav-ranking a[data-ranking]", function (e) {
  e.preventDefault();
  rankingActivo = $(this).attr("data-ranking") || "total";
  mostrarRankingActivo();
});

$(document).on("pageshow", "#fotos-amigos", function () {
  renderGaleriaAmigos();
});

$(document).on("pagehide", "#fotos-amigos", function () {
  cerrarVisorImagen();
});

$(document).on("click", "#galeria-amigos img.feed-img", function () {
  var src = $(this).attr("src");
  if (!src) return;
  var texto = $(this).closest("li").find(".feed-texto").text();
  abrirVisorImagen(src, texto);
});

$(document).on("click", "#visor-imagen, #btn-cerrar-visor", function (e) {
  e.preventDefault();
  cerrarVisorImagen();
});

$(document).on("pagecreate", "#camara", function () {
  var esNativo = !!(navigator.device && navigator.device.capture);
  $("#camara-nativa").toggle(esNativo);
  $("#camara-webview").toggle(!esNativo);
});

$(document).on("pageshow", "#camara", function () {
  if (navigator.device && navigator.device.capture) return; // cámara nativa vía cordova-plugin-media-capture
  var videoCamara = document.getElementById("video-camara");
  if (videoCamara.srcObject) return; // stream ya activo
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert(t("no_camara"));
    return;
  }
  navigator.mediaDevices.getUserMedia({ video: true }).then(function (stream) {
    if (!videoCamara.srcObject) videoCamara.srcObject = stream;
  }).catch(function () {
    alert(t("no_camara"));
  });
});

$(document).on("pagehide", "#camara", function () {
  var videoCamara = document.getElementById("video-camara");
  if (videoCamara.srcObject) {
    videoCamara.srcObject.getTracks().forEach(function (track) { track.stop(); });
    videoCamara.srcObject = null;
  }
});

$(document).on("pageshow", "#menu-principal", function () {
  renderBienvenida();
});

$(document).on("pageshow", "#portada", function () {
  if (intervaloEmojis) return;
  intervaloEmojis = setInterval(lanzarEmoji, 350);
});

$(document).on("pagehide", "#portada", function () {
  clearInterval(intervaloEmojis);
  intervaloEmojis = null;
  $("#fondo-emojis").empty();
});

$(document).on("pagecreate", "#portada", function () {
  aplicarIdioma(idiomaGuardado());
});

// ================================================================
// 4. EVENTOS DE JUEGOS Y BLOG / CÁMARA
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
$(document).on("click", "#btn-publicar", function (e) {
  e.preventDefault();
  var archivo = document.getElementById("subir-archivo").files[0];
  if (!archivo) {
    alert(t("error_sin_archivo"));
    return;
  }
  publicarEnBlog(archivo, $("#texto-publicacion").val().trim());
});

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

$(document).on("click", "#btn-foto-nativa", function (e) {
  e.preventDefault();
  capturarNativo();
});

// ================================================================
// 5. EVENTOS DE AUTENTICACIÓN Y PROTECCIÓN DE PÁGINAS
// ================================================================

// --- Recordar los nombres de usuario entre aperturas de la app ---
$(function () {
  $("#usuario, #reg-usuario").each(function () {
    var campo = this;
    var clave = "janariapp:auth:" + campo.id;

    try {
      var guardado = localStorage.getItem(clave);
      if (guardado !== null) campo.value = guardado;
    } catch (err) { /* sin almacenamiento */ }

    $(campo).on("input change", function () {
      try {
        localStorage.setItem(clave, campo.value);
      } catch (err) { /* sin almacenamiento */ }
    });
  });
});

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
$(document).on("click", "#btn-cerrar-sesion, #btn-cerrar-sesion-desbloqueo", function (e) {
  e.preventDefault();
  $("#contrasena-desbloqueo").val("");
  auth.signOut().then(function () {
    $.mobile.changePage("#portada");
  }).catch(function () {
    alert(t("error_cerrar_sesion"));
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

// --- Protección de páginas: sin sesión no se entra ---
$(document).on("pagebeforechange", function (e, data) {
  var to = data.toPage;
  if (typeof to !== "string") to = (to && to.attr) ? to.attr("id") : "";
  // En navegación por ancla, toPage es la URL absoluta (file:///…#pagina)
  to = String(to).split("#").pop();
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
    } else if (["explicacion", "identificacion", "iniciar-sesion", "crear-cuenta", "desbloqueo"].indexOf(actual) < 0) {
      // Reinicio con sesión existente (se arranca en portada): pedir contraseña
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
