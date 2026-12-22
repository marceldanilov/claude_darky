/* Dárky: server synchronizace na Cloudflare Workers.
   Ukládá jediný zašifrovaný balík. Heslo ani šifrovací klíč sem nikdy nepřijdou, jen z nich odvozený
   přístupový kód, a i z něj se ukládá pouze otisk. Trezor založí první zařízení. */
const MAX_CONTENT = 1_900_000; /* řádek v D1 smí mít nejvýš 2 MB */
const TABLE = `CREATE TABLE IF NOT EXISTS vault (
  k INTEGER PRIMARY KEY CHECK (k = 1),
  id TEXT NOT NULL, salt TEXT NOT NULL, auth TEXT NOT NULL,
  rev INTEGER NOT NULL, content TEXT NOT NULL, at TEXT NOT NULL)`;

const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: {
  'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const isKey = (v, bytes) => typeof v === 'string' && /^[A-Za-z0-9+/]+={0,2}$/.test(v) && v.length === Math.ceil(bytes / 3) * 4;

async function authHash(req) {
  const m = /^Bearer (.+)$/.exec(req.headers.get('Authorization') || '');
  if (!m || !isKey(m[1], 32)) return null;
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(m[1])));
  return [...d].map(b => b.toString(16).padStart(2, '0')).join('');
}

/* Tabulka vznikne sama při prvním požadavku, databázi není třeba nic připravovat */
async function withTable(db, run) {
  try { return await run(); }
  catch (e) {
    if (!/no such table/i.test(String(e && e.message))) throw e;
    await db.prepare(TABLE).run();
    return run();
  }
}

async function getVault(db) {
  const v = await db.prepare('SELECT salt FROM vault WHERE k = 1').first();
  return v ? reply(200, { salt: v.salt }) : reply(404, { error: 'empty' });
}

async function getData(db, auth) {
  const v = await db.prepare('SELECT id, auth, rev, content FROM vault WHERE k = 1').first();
  if (!v) return reply(404, { error: 'empty' });
  if (v.auth !== auth) return reply(401, { error: 'auth' });
  return reply(200, { id: v.id, rev: v.rev, content: v.content });
}

async function putData(db, auth, body) {
  const at = new Date().toISOString();
  if (body.id == null) {
    const id = crypto.randomUUID();
    const r = await db.prepare('INSERT OR IGNORE INTO vault (k, id, salt, auth, rev, content, at) VALUES (1, ?, ?, ?, 1, ?, ?)')
      .bind(id, body.salt, auth, body.content, at).run();
    if (r.meta.changes) return reply(201, { id, rev: 1 });
  } else {
    /* Zapíše se jen nad verzi, ze které zařízení vycházelo; jinak si musí nejdřív stáhnout novější */
    const r = await db.prepare('UPDATE vault SET content = ?, at = ?, rev = rev + 1 WHERE k = 1 AND id = ? AND auth = ? AND rev = ?')
      .bind(body.content, at, body.id, auth, body.rev).run();
    if (r.meta.changes) return reply(200, { id: body.id, rev: body.rev + 1 });
  }
  const v = await db.prepare('SELECT auth FROM vault WHERE k = 1').first();
  return v && v.auth !== auth ? reply(401, { error: 'auth' }) : reply(409, { error: 'conflict' });
}

async function handle(req, env) {
  const { pathname } = new URL(req.url), db = env.DB;
  if (pathname === '/api/vault') {
    if (req.method !== 'GET') return reply(405, { error: 'method' });
    return withTable(db, () => getVault(db));
  }
  if (pathname !== '/api/data') return reply(404, { error: 'not-found' });
  if (req.method !== 'GET' && req.method !== 'PUT') return reply(405, { error: 'method' });
  const auth = await authHash(req);
  if (!auth) return reply(401, { error: 'auth' });
  if (req.method === 'GET') return withTable(db, () => getData(db, auth));

  if (Number(req.headers.get('Content-Length')) > MAX_CONTENT + 10_000) return reply(413, { error: 'big' });
  let body;
  try { body = await req.json(); } catch (e) { return reply(400, { error: 'format' }); }
  if (!body || typeof body.content !== 'string' || !body.content) return reply(400, { error: 'format' });
  if (body.content.length > MAX_CONTENT) return reply(413, { error: 'big' });
  if (body.id == null ? !isKey(body.salt, 16) : typeof body.id !== 'string' || !Number.isSafeInteger(body.rev)) return reply(400, { error: 'format' });
  return withTable(db, () => putData(db, auth, body));
}

export default {
  async fetch(req, env) {
    try { return await handle(req, env); }
    catch (e) { console.error(e); return reply(500, { error: 'server' }); }
  },
};
