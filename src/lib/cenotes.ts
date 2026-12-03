import { getCollection, type CollectionEntry } from 'astro:content';

export type Cenote = CollectionEntry<'cenotes'>;

export const km = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

export async function allCenotes() {
  return (await getCollection('cenotes')).sort((a, b) => (b.data.ratings[0]?.count ?? 0) - (a.data.ratings[0]?.count ?? 0));
}

export const nearby = (c: Cenote, all: Cenote[], n = 4) =>
  all.filter((x) => x.id !== c.id).map((x) => ({ c: x, km: km(c.data.location, x.data.location) })).sort((a, b) => a.km - b.km).slice(0, n);

// Rules most cenotes post at the entrance. Kept general on purpose; each cenote page adds what reviewers report.
export const CENOTE_RULES = [
  'Shower before you get in. Most cenotes have a rinse shower at the entrance.',
  'No sunscreen, lotion or bug spray in the water, even "biodegradable" ones at many cenotes. It damages the water. Cover up with a rash guard instead.',
  'Life jackets are mandatory at many cenotes, and usually included or cheap to rent.',
  'Bring cash in pesos. Many small cenotes do not take cards.',
  'Stairs and ladders are wet. Water shoes or sandals with a strap help.',
  'Do not touch the stalactites or the fish, and do not feed the wildlife.',
];
