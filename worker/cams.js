// Automatic live-cam checker. Runs on Cloudflare (which can reach YouTube and webcamsdemexico.com),
// every hour by cron and on demand when the stored check is older than an hour.
// For each cam it reads the camera's own webcamsdemexico.com page to find the CURRENT YouTube stream ID
// (they change IDs when a stream restarts), then asks YouTube whether that stream is live right now.
// GET /api/beach-cams -> { checked, cams: [{ id, yt, live, checked, note }] }   live: true | false | null (unknown)

const STALE_MS = 60 * 60 * 1000;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const HDRS = { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9', cookie: 'CONSENT=YES+1; SOCS=CAI' };
const ID_RE = /(?:youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/g;

const json = (o, status = 200, cache = 'public, max-age=120') =>
  new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': cache } });

async function ensure(env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS cams (id TEXT PRIMARY KEY, yt TEXT, live INTEGER, checked INTEGER, note TEXT)').run();
}

async function camList(env, base) {
  const r = await env.ASSETS.fetch(new URL('/cam-list.json', base));
  return r.json();
}

async function fetchText(url, ms = 9000) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, { headers: HDRS, signal: ac.signal, redirect: 'follow' });
    return { status: r.status, text: r.ok ? await r.text() : '' };
  } catch (e) {
    return { status: 0, text: '' };
  } finally { clearTimeout(t); }
}

// The stream ID the camera's own page is embedding right now (first YouTube ID on the page).
async function pageId(page) {
  const { text } = await fetchText(page);
  if (!text) return null;
  const ids = [...text.matchAll(ID_RE)].map((m) => m[1]).filter((v) => !/^(videoseries|embed)/.test(v));
  return ids[0] ?? null;
}

// true = live now, false = offline/ended/removed, null = could not tell.
async function liveStatus(yt) {
  const { status, text } = await fetchText(`https://www.youtube.com/watch?v=${yt}`);
  if (!text) return { live: status === 404 ? false : null, note: 'youtube ' + status };
  if (/"isLiveNow":true/.test(text)) return { live: true, note: 'live' };
  const ps = text.match(/"playabilityStatus":\{"status":"([A-Z_]+)"/)?.[1];
  if (ps && ps !== 'OK' && ps !== 'LIVE_STREAM_OFFLINE') return { live: false, note: ps.toLowerCase() };
  if (ps === 'LIVE_STREAM_OFFLINE' || /"isLiveNow":false/.test(text)) return { live: false, note: 'not live' };
  return { live: null, note: 'unclear' };
}

export async function refreshCams(env, base) {
  await ensure(env);
  const list = await camList(env, base);
  const prev = Object.fromEntries((await env.DB.prepare('SELECT id, yt, live FROM cams').all()).results.map((r) => [r.id, r]));
  const now = Date.now();
  // Camera pages can be read in parallel; YouTube rate-limits (429) parallel requests from Cloudflare,
  // so those go one at a time with a pause, and a 429 keeps the last known status instead of erasing it.
  const found = await Promise.all(list.map((c) => pageId(c.page)));
  const out = [];
  let limited = false;
  for (const [i, c] of list.entries()) {
    const p = prev[c.id];
    const yt = found[i] || p?.yt || c.yt;
    let s = { live: null, note: 'skipped (YouTube busy)' };
    if (!limited) {
      s = await liveStatus(yt);
      if (/429/.test(s.note)) limited = true;
      await new Promise((r) => setTimeout(r, 700));
    }
    if (s.live === null && p && p.yt === yt && p.live !== null) s = { live: !!p.live, note: s.note + ', kept last status' };
    s.note += found[i] ? '' : ' (camera page unreadable)';
    // A camera whose own page is gone and whose stream is not live has been taken down.
    out.push({ id: c.id, yt, ...s, checked: now });
  }
  await env.DB.batch(out.map((c) => env.DB.prepare('INSERT OR REPLACE INTO cams (id, yt, live, checked, note) VALUES (?, ?, ?, ?, ?)')
    .bind(c.id, c.yt, c.live === null ? null : c.live ? 1 : 0, c.checked, c.note)));
  return out;
}

export async function handleCams(request, env, url, ctx) {
  await ensure(env);
  const rows = (await env.DB.prepare('SELECT id, yt, live, checked, note FROM cams').all()).results;
  const oldest = rows.length ? Math.min(...rows.map((r) => r.checked)) : 0;
  const fmt = (r) => ({ id: r.id, yt: r.yt, live: r.live === null ? null : !!r.live, checked: r.checked, note: r.note });
  // ?refresh=1 runs a check now (at most once every 10 minutes, so it can't be abused or trip YouTube's limits).
  if (url.searchParams.get('refresh') === '1' && Date.now() - oldest > 10 * 60 * 1000) {
    const out = await refreshCams(env, request.url);
    return json({ checked: Date.now(), cams: out.map((c) => ({ ...c })) }, 200, 'no-store');
  }
  if (Date.now() - oldest > STALE_MS) ctx.waitUntil(refreshCams(env, request.url).catch((e) => console.log('cams refresh', String(e))));
  return json({ checked: oldest || null, cams: rows.map(fmt) });
}
