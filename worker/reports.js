// Visitor seaweed reports for the seaweed map (/tools/seaweed-map).
// Stored in a free Cloudflare D1 database (binding DB). Cloudflare creates it on the first deploy.
// A report only counts if the visitor's phone is within 10 km of the beach they pick.
// Seaweed levels go live right away; photos and notes wait until Esteban approves them at /admin/reports.
// Approving needs the ADMIN_KEY secret, which Esteban sets himself in the Cloudflare dashboard.

const LEVELS = ['clear', 'some', 'lots'];
const MAX_KM = 10; // how close the phone must be to the beach pin (Esteban: 10 km, so a photo taken earlier nearby still counts)
const SHOW_HOURS = 24; // reports older than this are not shown as "now"
const MAX_PHOTO = 450_000; // bytes of the base64 photo (the page shrinks photos before sending)

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

let ready = false;
async function setup(db) {
  if (ready) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      beach TEXT NOT NULL, level TEXT NOT NULL, note TEXT, photo TEXT,
      extra_status TEXT, created INTEGER NOT NULL, who TEXT NOT NULL, dist_m INTEGER, hidden INTEGER NOT NULL DEFAULT 0)`),
    db.prepare('CREATE INDEX IF NOT EXISTS reports_created ON reports(created)'),
  ]);
  ready = true;
}

let beachCache = null;
async function beaches(env, url) {
  if (beachCache) return beachCache;
  const r = await env.ASSETS.fetch(new URL('/beach-list.json', url));
  beachCache = new Map((await r.json()).map((b) => [b.id, b]));
  return beachCache;
}

function km([lat1, lng1], [lat2, lng2]) {
  const R = 6371, dLat = ((lat2 - lat1) * Math.PI) / 180, dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// Daily-rotating hash of the visitor's IP: lets us limit spam without storing the IP itself.
async function who(request) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const day = new Date().toISOString().slice(0, 10);
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`bv-reports|${day}|${ip}`));
  return [...new Uint8Array(buf)].slice(0, 12).map((b) => b.toString(16).padStart(2, '0')).join('');
}

const isAdmin = (request, env) => {
  const key = request.headers.get('x-admin-key') || '';
  return Boolean(env.ADMIN_KEY) && key.length > 0 && key === env.ADMIN_KEY;
};

const clean = (s, max) => (typeof s === 'string' ? s.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max) : '');

export async function handleReports(request, env, url) {
  if (!env.DB) return json({ error: 'Reports are not switched on yet.' }, 503);
  const db = env.DB;
  await setup(db);
  const path = url.pathname.replace(/\/+$/, '');
  const now = Date.now();

  // Public: latest reports for the map.
  if (path === '/api/beach-reports' && request.method === 'GET') {
    const since = now - SHOW_HOURS * 3600_000;
    const { results } = await db.prepare(
      `SELECT id, beach, level, created, CASE WHEN extra_status='approved' THEN note END AS note,
              CASE WHEN extra_status='approved' AND photo IS NOT NULL THEN 1 ELSE 0 END AS has_photo
       FROM reports WHERE hidden=0 AND created > ? ORDER BY created DESC LIMIT 300`,
    ).bind(since).all();
    const byBeach = {};
    for (const r of results) {
      const b = (byBeach[r.beach] ??= { beach: r.beach, latest: r.level, at: r.created, count: 0, levels: { clear: 0, some: 0, lots: 0 } });
      b.count++;
      b.levels[r.level]++;
    }
    const { results: photos } = await db.prepare(
      `SELECT id, beach, level, created, note FROM reports
       WHERE hidden=0 AND extra_status='approved' AND photo IS NOT NULL ORDER BY created DESC LIMIT 12`,
    ).all();
    return new Response(JSON.stringify({ now, beaches: Object.values(byBeach), photos }), {
      headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=60' },
    });
  }

  // Public: an approved photo (admins can see pending ones too).
  const photoMatch = path.match(/^\/api\/beach-reports\/photo\/(\d+)$/);
  if (photoMatch && request.method === 'GET') {
    const admin = isAdmin(request, env);
    const row = await db.prepare('SELECT photo, extra_status, hidden FROM reports WHERE id=?').bind(Number(photoMatch[1])).first();
    if (!row || !row.photo || (!admin && (row.extra_status !== 'approved' || row.hidden))) return new Response('Not found', { status: 404 });
    const b64 = row.photo.split(',')[1] || '';
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    return new Response(bytes, { headers: { 'content-type': 'image/jpeg', 'cache-control': admin ? 'no-store' : 'public, max-age=86400' } });
  }

  // Public: send a report.
  if (path === '/api/beach-reports' && request.method === 'POST') {
    const origin = request.headers.get('origin') || '';
    if (origin && !/bostonventurestravel\.com$|workers\.dev$|localhost|127\.0\.0\.1/.test(new URL(origin).hostname)) return json({ error: 'Forbidden' }, 403);
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }
    const list = await beaches(env, request.url);
    const beach = list.get(String(body.beach || ''));
    const level = String(body.level || '');
    const lat = Number(body.lat), lng = Number(body.lng), acc = Math.max(0, Number(body.acc) || 0);
    if (!beach || !LEVELS.includes(level) || !Number.isFinite(lat) || !Number.isFinite(lng)) return json({ error: 'Pick a beach and a seaweed level.' }, 400);
    const dist = km([lat, lng], beach.at);
    if (dist - Math.min(acc, 500) / 1000 > MAX_KM) return json({ error: `You need to be within 10 km of ${beach.name} to report it. Your phone says you're about ${dist.toFixed(0)} km away.`, far: true }, 400);

    const id = await who(request);
    const recent = await db.prepare('SELECT beach, created FROM reports WHERE who=? AND created > ?').bind(id, now - 24 * 3600_000).all();
    if (recent.results.length >= 8) return json({ error: "You've sent a lot of reports today. Thank you! Try again tomorrow." }, 429);
    if (recent.results.some((r) => r.beach === beach.id && r.created > now - 30 * 60_000)) return json({ error: 'You already reported this beach in the last 30 minutes. Thanks!' }, 429);

    const note = clean(body.note, 140) || null;
    let photo = typeof body.photo === 'string' && body.photo.startsWith('data:image/jpeg;base64,') ? body.photo : null;
    if (photo && photo.length > MAX_PHOTO) photo = null;
    const extra = note || photo ? 'pending' : null;
    await db.prepare('INSERT INTO reports (beach, level, note, photo, extra_status, created, who, dist_m) VALUES (?,?,?,?,?,?,?,?)')
      .bind(beach.id, level, note, photo, extra, now, id, Math.round(dist * 1000)).run();
    return json({ ok: true, beach: beach.name, extraPending: Boolean(extra) });
  }

  // Admin: list reports waiting for approval (and recent ones, to hide spam).
  if (path === '/api/beach-reports/admin' && request.method === 'GET') {
    if (!env.ADMIN_KEY) return json({ error: 'ADMIN_KEY is not set in Cloudflare yet.' }, 503);
    if (!isAdmin(request, env)) return json({ error: 'Wrong key' }, 401);
    const { results: pending } = await db.prepare(
      `SELECT id, beach, level, note, created, dist_m, photo IS NOT NULL AS has_photo FROM reports WHERE extra_status='pending' AND hidden=0 ORDER BY created DESC LIMIT 100`,
    ).all();
    const { results: recent } = await db.prepare(
      'SELECT id, beach, level, note, extra_status, created, dist_m, hidden, who FROM reports ORDER BY created DESC LIMIT 100',
    ).all();
    return json({ pending, recent });
  }

  // Admin: approve or reject a photo/note, or hide a whole report.
  if (path === '/api/beach-reports/admin' && request.method === 'POST') {
    if (!env.ADMIN_KEY) return json({ error: 'ADMIN_KEY is not set in Cloudflare yet.' }, 503);
    if (!isAdmin(request, env)) return json({ error: 'Wrong key' }, 401);
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }
    const rid = Number(body.id);
    if (body.action === 'approve') await db.prepare("UPDATE reports SET extra_status='approved' WHERE id=?").bind(rid).run();
    else if (body.action === 'reject') await db.prepare("UPDATE reports SET extra_status='rejected', photo=NULL, note=NULL WHERE id=?").bind(rid).run();
    else if (body.action === 'hide') await db.prepare('UPDATE reports SET hidden=1 WHERE id=?').bind(rid).run();
    else if (body.action === 'unhide') await db.prepare('UPDATE reports SET hidden=0 WHERE id=?').bind(rid).run();
    else return json({ error: 'Unknown action' }, 400);
    return json({ ok: true });
  }

  return json({ error: 'Not found' }, 404);
}
