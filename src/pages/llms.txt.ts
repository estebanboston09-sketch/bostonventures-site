// /llms.txt — a plain-text map of the site for AI assistants (ChatGPT, Claude, Gemini, Perplexity).
// Built automatically from the hotel, guide and tour data, so it is always up to date.
import { PRIVATE_TOURS } from '../data/privateTours';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { TOURS } from '../data/tours';
import { SITE, AREAS } from '../lib/site';
import { overallScore } from '../lib/score';

export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const hotels = (await getCollection('hotels')).filter((h) => !h.data.needsReview);
  const reviewed = hotels.filter((h) => h.data.review).sort((a, b) => (overallScore(b.data.review) ?? 0) - (overallScore(a.data.review) ?? 0));
  const others = hotels.filter((h) => !h.data.review).sort((a, b) => a.data.name.localeCompare(b.data.name));
  const guides = (await getCollection('guides')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const line = (h: any) => {
    const d = h.data; const s = overallScore(d.review);
    const bits = [AREAS[d.area]?.label, d.allInclusive ? 'all-inclusive' : null, d.adultsOnly ? 'adults-only' : 'kids welcome', s != null ? `Esteban's score ${s}/10` : null].filter(Boolean).join(', ');
    return `- [${d.name}](${u(`/hotels/${h.id}`)}): ${bits}.${d.review?.verdict ? ' ' + d.review.verdict : ''}`;
  };
  const body = `# ${SITE.name}

> Free English travel guide to Cancún and the Riviera Maya (Mexico), written by Esteban, a hotel reviewer who lives in Cancún and runs the YouTube channel ${SITE.youtube}. Honest hotel reviews with his own scores from real stays, tour advice, airport tips, safety and money guides, and free trip tools.

Scores are Esteban's own (out of 10, the average of his category scores) from stays shown in his videos. Pages marked "not reviewed yet" contain facts from official hotel sites and a summary of public guest reviews, not his opinion.

## Hotels Esteban reviewed (best score first)
${reviewed.map(line).join('\n')}

## Other hotels (facts and traveler summary)
${others.map(line).join('\n')}

## Guides
- [Cancún airport guide](${u('/guides/cancun-airport')}): terminals, transfers, taxis and tips.
${guides.map((g) => `- [${g.data.title}](${u(`/guides/${g.id}`)}): ${g.data.description}`).join('\n')}

## Tours and day trips
${TOURS.map((t) => `- [${t.name}](${u(`/tours/${t.slug}`)}): ${t.short}`).join('\n')}

## Private tours (bookable, own van and driver)
${PRIVATE_TOURS.map((t) => `- [${t.name}](${u(`/tours/private/${t.slug}`)}): ${t.short} From $${t.price.adult} ${t.price.label} + 16% tax.`).join('\n')}

## Free tools
- [Hotel matcher](${u('/tools/hotel-match')}): answer a few questions, get matching hotels.
- [Tour finder](${u('/tools/tour-finder')}): tours ranked by your interests, energy and month.
- [Cenotes](${u('/cenotes')}): every popular cenote near Cancún, Playa del Carmen, Tulum and Valladolid on a map, with prices visitors paid, hours and tips.
- [Cenote finder](${u('/tools/cenote-finder')}): cenotes ranked by where you stay, kids, car and what you want.
- [Trip planner](${u('/tools/trip-planner')}): a day-by-day plan you can share.
- [Airport transport prices](${u('/tools/fair-prices')}): fair prices for private transfers, taxis, shuttles and the ADO bus from Cancún airport to every area, and how to choose a transfer company.
- [Seaweed map](${u('/tools/seaweed-map')}): sargassum level by beach from the official Quintana Roo monitoring map, plus the seaweed season by month.
- [Best time to visit](${u('/tools/best-time')}): weather, sea temperature, hurricane season, seaweed, crowds and prices for each month.
- [Real trip cost](${u('/tools/trip-cost')}): calculator for hotel, food, airport transfers, tours, tips and the Visitax tourist tax.
- [Golf in Cancún & Riviera Maya](${u('/golf')}): every golf course from Costa Mujeres to Tulum, golf hotels, green fee inclusions, prices found and tips.
- [Compare hotels](${u('/hotels/compare')}): side-by-side scores and facts.
- [Map](${u('/map')}): hotels and tours on one map.

## About
- [About Esteban](${u('/about')})
- [How we review](${u('/review-policy')})
- [Affiliate disclosure](${u('/affiliate-disclosure')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
