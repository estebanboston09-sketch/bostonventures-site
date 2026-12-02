// Small list of every hotel on the site, so the chat can recognize hotel names (even misspelled) instantly.
import { getCollection } from 'astro:content';
import { AREAS } from '../lib/site';
import { guestScore, overallScore } from '../lib/score';

export async function GET() {
  const hotels = (await getCollection('hotels')).map((h) => ({
    s: h.id,
    name: h.data.name,
    k: h.data.aliases.join(' ') || undefined,
    area: AREAS[h.data.area]?.label ?? h.data.area,
    g: guestScore(h.data.ratings),
    m: overallScore(h.data.review),
  }));
  return new Response(JSON.stringify(hotels), { headers: { 'content-type': 'application/json' } });
}
