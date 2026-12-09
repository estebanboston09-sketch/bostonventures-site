// Typo-tolerant search helpers shared by the hotel search boxes and the chat.
// "dumar", "dunbar" and "dunamar" all find Riu Dunamar; "playacr" finds Playacar.

export const norm = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

function dist(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, cur[j]);
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

/** Allowed typos for a word of this length. */
const allowed = (w: string) => (w.length <= 3 ? 0 : w.length === 4 ? 1 : 2);

/** Does one typed word match the (normalized) text? Exact substring first, then a close-enough word. */
export function wordMatches(word: string, text: string): boolean {
  if (!word) return true;
  if (text.includes(word)) return true;
  const max = allowed(word);
  if (!max) return false;
  // Two typos are only allowed when the first letter is right, to avoid silly matches.
  const ok = (a: string, b: string) => { const d = dist(a, b, max); return d <= 1 || (d <= max && a[0] === b[0] && Math.abs(a.length - b.length) <= 1); };
  return text.split(' ').some((t) => ok(word, t) || (t.length > word.length && ok(word, t.slice(0, word.length))));
}

/** Every typed word matches somewhere in the text. If that fails, generic words people add
 * ("complex", "resort", "playa", "all inclusive"…) are ignored, so "Iberostar playa Pariso complex"
 * still finds the Iberostar Paraíso hotels. At least one meaningful word must remain. */
export function fuzzyMatch(query: string, text: string): boolean {
  const words = norm(query).split(' ').filter(Boolean);
  const t = norm(text);
  if (words.every((w) => wordMatches(w, t))) return true;
  const core = words.filter((w) => !FILLER.has(w) && !SOFT.has(w));
  return core.length > 0 && core.length < words.length && core.every((w) => wordMatches(w, t));
}

// Extra generic words that only count when the strict match fails.
const SOFT = new Set(['complex', 'complejo', 'hotels', 'suites', 'suite', 'resorts', 'villas', 'club', 'grand', 'royal', 'ai']);

// Words that don't help tell hotels apart.
const FILLER = new Set(['hotel', 'hotels', 'resort', 'resorts', 'and', 'spa', 'the', 'by', 'all', 'inclusive', 'adults', 'only', 'cancun', 'beach', 'riviera', 'maya', 'playa', 'del', 'carmen', 'de', 'la', 'el', 'en', 'in', 'at', 'a', 'is', 'it', 'good', 'how', 'what', 'about', 'review', 'reviews', 'tell', 'me', 'any', 'worth']);

/**
 * Hotels that best match a short free-text question like "riu dumar", "hard rock" or "is excellence good?".
 * Returns [] unless every meaningful typed word matches a hotel's distinctive name words.
 * Several results means the name fits more than one hotel equally well (e.g. "secrets").
 */
export function findHotels<T extends { name: string; k?: string }>(query: string, hotels: T[]): T[] {
  const words = norm(query).split(' ').filter((w) => w && !FILLER.has(w));
  if (!words.length || words.length > 4) return [];
  const scored: { h: T; score: number }[] = [];
  for (const h of hotels) {
    const key = norm(`${h.name} ${h.k ?? ''}`).split(' ').filter((w) => !FILLER.has(w)).join(' ');
    if (!key || !words.every((w) => wordMatches(w, key))) continue;
    const keyWords = key.split(' ');
    const exact = words.filter((w) => keyWords.includes(w)).length;
    const covered = keyWords.filter((k) => words.some((w) => wordMatches(w, k))).length / keyWords.length;
    scored.push({ h, score: exact * 2 + covered });
  }
  if (!scored.length) return [];
  const top = Math.max(...scored.map((x) => x.score));
  return scored.filter((x) => x.score === top).map((x) => x.h);
}
