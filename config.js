/* ============================================================
   CICLO · CONFIGURACIÓN DE CONEXIONES (único archivo que hay que tocar)
   ============================================================
   Cuando el equipo tenga n8n funcionando (cuenta nueva de n8n Cloud), pega
   aquí la dirección base de los webhooks de producción. Ejemplo:
     urlBase: "https://mi-cuenta.app.n8n.cloud/webhook"
   Vacía (como ahora) = MODO DEMOSTRACIÓN: el configurador usa data/stock.json y el
   asistente, el contacto, las novedades y las citas responden con mensajes de ejemplo,
   marcados como «modo demostración». No se envía nada a ningún sitio.
   Si urlBase tiene valor pero n8n no responde, la web también cae al modo demostración
   (y lo avisa en pantalla), así que la demo nunca falla en silencio.
*/
const CONEXIONES = (() => {
  const urlBase = "";   // <- AQUÍ: p. ej. "https://TU-CUENTA.app.n8n.cloud/webhook" (sin barra final)
  const ruta = r => urlBase ? urlBase.replace(/\/+$/, "") + "/" + r : "";
  return {
    urlBase,
    webhookContacto:  ruta("ciclo-contacto"),             // flujo «CICLO · Contacto web»
    webhookNovedades: ruta("ciclo-novedades"),            // flujo «CICLO · Novedades»
    webhookChat:      ruta("ciclo-asistente-web/chat"),   // flujo «CICLO · Asistente web» (Chat Trigger)
    webhookCita:      ruta("ciclo-cita"),                 // flujo «CICLO · Cita web»
    urlStock:         ruta("ciclo-stock"),                // flujo «CICLO · Stock web» (GET); vacío = data/stock.json
    tiempoMaxMs: 6000                                     // espera máxima antes de pasar a modo demostración
  };
})();
