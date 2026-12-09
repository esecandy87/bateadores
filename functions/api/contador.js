// Contador de visitas.
// GET /api/contador           → devuelve visitas y firmas
// POST /api/contador?sumar=1  → suma una visita (el navegador solo lo pide una vez al día, ver main.js)
import { json, contarFirmas } from '../../lib/comun.js';

async function leer(env) {
  const fila = await env.DB.prepare('SELECT visitas FROM contador WHERE id = 1').first();
  return fila ? fila.visitas : 0;
}

export async function onRequestGet({ env }) {
  return json({ visitas: await leer(env), firmas: await contarFirmas(env) });
}

export async function onRequestPost({ request, env }) {
  const sumar = new URL(request.url).searchParams.has('sumar');
  if (sumar) {
    // Suma atómica: no se pierden visitas aunque lleguen varias a la vez
    await env.DB.prepare('UPDATE contador SET visitas = visitas + 1 WHERE id = 1').run();
  }
  return json({ visitas: await leer(env), firmas: await contarFirmas(env) });
}
