// Libro de visitas de la cafetería Minami-kaze.
// GET  /api/libro → últimas firmas
// POST /api/libro (nombre, mensaje, web = campo trampa antispam) → añade una firma
import { json, huella } from '../../lib/comun.js';

const MAX_MOSTRAR = 100;
const ESPERA_SEG = 60;

async function ultimas(env) {
  const { results } = await env.DB
    .prepare('SELECT nombre AS name, texto AS text, fecha AS date FROM firmas ORDER BY id DESC LIMIT ?')
    .bind(MAX_MOSTRAR)
    .all();
  return results;
}

const limpiar = (s, max) =>
  String(s || '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

export async function onRequestGet({ env }) {
  return json({ mensajes: await ultimas(env) });
}

export async function onRequestPost({ request, env }) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ error: 'Formulario no válido.' }, 400);
  }

  // Los robots rellenan el campo oculto «web»; las personas no. Se les responde como si nada.
  if (form.get('web')) return json({ mensajes: await ultimas(env) });

  const nombre = limpiar(form.get('nombre'), 40);
  const texto = limpiar(form.get('mensaje'), 500);
  if (!nombre || !texto) return json({ error: 'Escribe tu nombre y un mensaje.' }, 422);
  if (/https?:\/\/|www\./i.test(texto)) return json({ error: 'Por ahora no se permiten enlaces en las firmas.' }, 422);

  const h = await huella(request, env);
  const ahora = Math.floor(Date.now() / 1000);
  const reciente = await env.DB
    .prepare('SELECT 1 FROM firmas WHERE h = ? AND t > ? LIMIT 1')
    .bind(h, ahora - ESPERA_SEG)
    .first();
  if (reciente) return json({ error: 'Espera un minuto antes de volver a firmar.' }, 429);

  const fecha = new Date().toISOString().slice(0, 10);
  await env.DB
    .prepare('INSERT INTO firmas (nombre, texto, fecha, t, h) VALUES (?, ?, ?, ?, ?)')
    .bind(nombre, texto, fecha, ahora, h)
    .run();

  return json({ mensajes: await ultimas(env) });
}
