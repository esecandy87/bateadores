// Utilidades compartidas por las funciones de Cloudflare Pages (contador y libro de visitas).
// Los datos se guardan en la base de datos D1 enlazada como env.DB (ver wrangler.toml y schema.sql).

export function json(datos, estado = 200) {
  return new Response(JSON.stringify(datos), {
    status: estado,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

/** Huella anónima del visitante: hash de su IP con una sal secreta. La IP real nunca se guarda. */
export async function huella(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || '';
  const sal = env.SAL || 'bateadores-sal-por-defecto';
  const datos = new TextEncoder().encode(ip + sal);
  const hash = await crypto.subtle.digest('SHA-256', datos);
  return [...new Uint8Array(hash)].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function contarFirmas(env) {
  const fila = await env.DB.prepare('SELECT COUNT(*) AS n FROM firmas').first();
  return fila ? fila.n : 0;
}
