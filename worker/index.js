// madar-api: يتحقق من جلسة Clerk ويحفظ حالة مخطط مَدار لكل مستخدم في قاعدة MARWAN's.
// التوكن MARWANS_TOKEN سرّ على الـ Worker فقط، ولا يوصل للمتصفح.
const ISS = 'https://clerk.marwanbarbood.com';
const ORIGINS = ['https://madar.marwanbarbood.com', 'http://localhost:8080', 'http://localhost:5500'];
const MAX = 900_000;
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), c => c.charCodeAt(0));
let jwks = null, jwksAt = 0;
async function key(kid) {
  if (!jwks || Date.now() - jwksAt > 3600e3 || !jwks.some(k => k.kid === kid)) {
    const r = await fetch(ISS + '/.well-known/jwks.json'); jwks = (await r.json()).keys; jwksAt = Date.now();
  }
  const jwk = jwks.find(k => k.kid === kid); if (!jwk) throw 0;
  return crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
}
async function verify(tok, origin) {
  const [h, p, s] = tok.split('.'); if (!s) throw 0;
  const head = JSON.parse(new TextDecoder().decode(b64(h))), pay = JSON.parse(new TextDecoder().decode(b64(p)));
  if (head.alg !== 'RS256') throw 0;
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', await key(head.kid), b64(s), new TextEncoder().encode(h + '.' + p))) throw 0;
  const now = Date.now() / 1000;
  if (pay.iss !== ISS || pay.exp < now - 5 || (pay.nbf && pay.nbf > now + 5) || !pay.sub) throw 0;
  if (pay.azp && !ORIGINS.includes(pay.azp)) throw 0;
  return pay.sub;
}
async function sql(env, q, params = []) {
  const body = JSON.stringify({ sql: q, params }), init = { method: 'POST', headers: { Authorization: 'Bearer ' + env.MARWANS_TOKEN, 'Content-Type': 'application/json' }, body };
  const r = env.MARWANS ? await env.MARWANS.fetch('https://marwans/query', init) : await fetch('https://marwans.barboodmarwan.workers.dev/query', init);
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error('db ' + r.status); return j;
}
let ready = false;
async function init(env) { if (ready) return; await sql(env, 'CREATE TABLE IF NOT EXISTS madar_state (user_id TEXT PRIMARY KEY, data TEXT NOT NULL, rev INTEGER NOT NULL, updated_at INTEGER NOT NULL)'); ready = true; }
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '', ok = ORIGINS.includes(origin);
    const cors = { 'Access-Control-Allow-Origin': ok ? origin : ORIGINS[0], 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS', Vary: 'Origin' };
    const out = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const url = new URL(req.url);
    if (url.pathname === '/') return out({ app: 'madar-api', ok: true });
    if (url.pathname !== '/state' || !ok) return out({ error: 'not found' }, 404);
    let uid; try { uid = await verify((req.headers.get('Authorization') || '').replace(/^Bearer /, ''), origin); } catch { return out({ error: 'unauthorized' }, 401); }
    try {
      await init(env);
      const cur = (await sql(env, 'SELECT data, rev, updated_at FROM madar_state WHERE user_id = ?', [uid])).results?.[0];
      if (req.method === 'GET') return out(cur ? { data: JSON.parse(cur.data), rev: cur.rev, updatedAt: cur.updated_at } : { data: null, rev: 0 });
      if (req.method === 'PUT') {
        const txt = await req.text(); if (txt.length > MAX) return out({ error: 'too large' }, 413);
        const b = JSON.parse(txt); if (!b || typeof b.data !== 'object' || b.data === null) return out({ error: 'bad body' }, 400);
        const rev = cur ? cur.rev : 0;
        if ((b.rev | 0) !== rev && !b.force) return out({ conflict: true, data: cur ? JSON.parse(cur.data) : null, rev }, 409);
        const now = Date.now(), data = JSON.stringify(b.data);
        if (cur) await sql(env, 'UPDATE madar_state SET data = ?, rev = ?, updated_at = ? WHERE user_id = ?', [data, rev + 1, now, uid]);
        else await sql(env, 'INSERT INTO madar_state (user_id, data, rev, updated_at) VALUES (?, ?, 1, ?)', [uid, data, now]);
        return out({ rev: rev + 1, updatedAt: now });
      }
      return out({ error: 'method' }, 405);
    } catch (e) { return out({ error: 'server' }, 500); }
  }
};
