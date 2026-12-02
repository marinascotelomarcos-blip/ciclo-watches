/* CICLO · utilidades comunes: aviso de file://, modo demostración y respuestas de ejemplo.
   Se carga después de config.js. Sin dependencias. */
(function () {
  "use strict";
  var C = window.CICLO = window.CICLO || {};

  /* ---- Aviso si se abre con doble clic (file://): el navegador bloquea la lectura de data/*.json ---- */
  C.esFile = location.protocol === "file:";
  function avisoFile() {
    if (!C.esFile) return;
    var d = document.createElement("div");
    d.className = "aviso-file"; d.setAttribute("role", "alert");
    d.innerHTML = "<b>Abre esta web desde el servidor local.</b> Estás viendo el archivo directamente (file://) y el navegador bloquea los datos de stock y de lotes. " +
      "Ejecuta <code>./servir.sh</code> o <code>python3 -m http.server</code> en esta carpeta y entra en <code>http://localhost:8000</code>.";
    document.body.insertBefore(d, document.body.firstChild);
  }

  /* ---- Marca visible de «modo demostración» ---- */
  C.demo = !CONEXIONES.urlBase;      // arranca en demostración si no hay conexión configurada
  C.motivoDemo = CONEXIONES.urlBase ? "" : "Sin conexión con n8n configurada.";
  function chip() {
    var c = document.getElementById("chip-demo");
    if (!c) {
      var b = document.querySelector(".demo-banner");
      c = document.createElement("span"); c.id = "chip-demo"; c.className = "chip-demo";
      (b || document.body).appendChild(c);
    }
    c.hidden = !C.demo;
    c.textContent = C.demo ? " · Modo demostración: sin conexión con n8n, las respuestas son de ejemplo." : "";
  }
  C.activaDemo = function (motivo) { C.demo = true; C.motivoDemo = motivo || ""; chip(); };

  /* ---- POST con tiempo máximo. Devuelve {demo, ok, status, json}. Nunca lanza. ---- */
  C.post = async function (url, cuerpo) {
    if (!url) { C.activaDemo("Sin conexión con n8n configurada."); return { demo: true, ok: true, status: 0, json: null }; }
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, CONEXIONES.tiempoMaxMs || 6000);
    try {
      var r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo), signal: ctl.signal });
      // 404/405/5xx de proxy = el flujo no está activo: demostración. 400/409/422... = respuesta real del flujo.
      if (r.status === 404 || r.status === 405 || r.status >= 500) { C.activaDemo("n8n no responde (" + r.status + ")."); return { demo: true, ok: true, status: r.status, json: null }; }
      var j = null; try { j = await r.json(); } catch (e) { /* sin cuerpo JSON */ }
      return { demo: false, ok: r.ok, status: r.status, json: j };
    } catch (e) {
      C.activaDemo("n8n no responde.");
      return { demo: true, ok: true, status: 0, json: null };
    } finally { clearTimeout(t); }
  };

  /* ---- Respuestas de ejemplo (todas empiezan por «Modo demostración») ---- */
  var PREF = "Modo demostración: ";
  C.msgContacto = function (nombre) {
    return PREF + "no se ha enviado nada. Gracias, " + nombre + ". En la versión conectada, tu mensaje llegaría al equipo de CICLO y recibirías una confirmación.";
  };
  C.msgNovedades = function () {
    return PREF + "no se ha guardado tu correo. En la versión conectada quedarías apuntado a las novedades. El 10 % es un ejemplo: no hay tienda ni cupones.";
  };
  C.msgCita = function (nombre, dia, hora) {
    return PREF + "cita de ejemplo, no se ha registrado nada. Gracias, " + nombre + ": en la versión conectada te esperaríamos el " + dia + " a las " + hora + " y te llegaría un correo de confirmación.";
  };
  var PRECIOS = "Modelos: CICLO One 149 €, One Sport 169 €, CICLO Pro 229 €, CICLO Kids 89 €. Correas: algodón 19 €, neopreno 22 €, cuero vegano 25 €. Biseles de 29 a 32 €, trasera 15 €, batería 18 €, kit de reparación 15 €.";
  C.respuestaChat = function (txt) {
    var t = String(txt).toLowerCase(), r;
    if (/hola|buenas|hey/.test(t) && t.length < 25) r = "¡Hola! Soy el asistente de ejemplo de CICLO. Pregúntame por modelos, precios, piezas o reparaciones.";
    else if (/stock|dispon|quedan|agotad/.test(t)) r = "El stock que ves en el configurador es de ejemplo (data/stock.json): hoy aparecen sin stock el CICLO Pro, el bisel Bosque, la trasera Cristal, la correa de neopreno y el kit de reparación.";
    else if (/cita|repar|rot[oa]|arregl|bater/.test(t)) r = "Para reparar o cambiar una pieza puedes pedir cita con el botón «Pedir cita de reparación» o escribirnos desde «Contáctanos». Una batería de recambio cuesta 18 € y el kit de reparación 15 €.";
    else if (/precio|cuesta|cuánto|cuanto|€|euros|modelo|one|sport|pro|kids|correa|bisel|trasera/.test(t)) r = PRECIOS;
    else if (/tienda|compr|pedir|pedido|envío|envio|pag/.test(t)) r = "Todavía no hay tienda online: CICLO es un proyecto ficticio. Con el configurador puedes diseñar tu reloj y «Pedir este diseño» lo deja escrito en el formulario de contacto.";
    else if (/recicl|material|lote|traza|origen/.test(t)) r = "Cada pieza lleva un código de lote (por ejemplo CW-ALU1-0001) que puedes consultar en la página de Trazabilidad. Los datos son de ejemplo.";
    else r = "No tengo una respuesta preparada para eso. Prueba con: precios, piezas, stock, reparaciones, trazabilidad o pedidos.";
    return PREF + "respuesta de ejemplo, no es la IA conectada.\n" + r;
  };

  function listo() { avisoFile(); chip(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", listo); else listo();
})();
