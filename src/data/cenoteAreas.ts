// Cenote areas: rough drive times match the ones used on the tour pages (src/data/tours.ts).
export type CenoteArea = 'chichen-itza' | 'valladolid' | 'tulum' | 'riviera-maya' | 'ruta-de-los-cenotes' | 'cancun';

export const CENOTE_AREAS: Record<CenoteArea, { label: string; emoji: string; fromCancun: string; blurb: string; tourSlug?: string }> = {
  'ruta-de-los-cenotes': {
    label: 'Ruta de los Cenotes (Puerto Morelos)', emoji: '🌿', fromCancun: 'About 40 minutes from Cancún',
    blurb: 'A jungle road heading inland from Puerto Morelos with a string of small family-run cenote parks. The closest real cenotes to Cancún. You need a car, a taxi or a tour: there is no public bus along the road.',
    tourSlug: 'cenote-tour',
  },
  'riviera-maya': {
    label: 'Between Playa del Carmen & Tulum', emoji: '🏝️', fromCancun: 'About 1 hour 15 minutes from Cancún',
    blurb: 'Open cenotes right off Highway 307 near Puerto Aventuras. Colectivo vans that run between Playa del Carmen and Tulum can drop you at the entrance.',
  },
  tulum: {
    label: 'Tulum', emoji: '🐢', fromCancun: 'About 2 hours from Cancún',
    blurb: 'The most famous cenotes: Gran Cenote and Calavera on the road to Cobá (bikeable from Tulum town), Dos Ojos and Casa Cenote north of town.',
    tourSlug: 'tulum-ruins-and-beach',
  },
  valladolid: {
    label: 'Valladolid', emoji: '⛪', fromCancun: 'About 2 hours west of Cancún',
    blurb: 'Big cave cenotes around a colourful colonial town. Easy to add to a Chichén Itzá day, or to visit on your own if you stay a night.',
    tourSlug: 'valladolid-and-cenotes',
  },
  'chichen-itza': {
    label: 'Chichén Itzá', emoji: '🏛️', fromCancun: 'About 2.5–3 hours from Cancún',
    blurb: 'The cenote stop on almost every Chichén Itzá tour. Ik Kil is a few minutes from the ruins.',
    tourSlug: 'chichen-itza-day-trip',
  },
  cancun: {
    label: 'Cancún', emoji: '🏙️', fromCancun: 'In or near Cancún',
    blurb: 'Cenotes you can reach without a long drive.',
  },
};

export const FACILITY_LABEL: Record<string, string> = {
  'life-jackets': '🦺 Life jackets', lockers: '🔐 Lockers', showers: '🚿 Showers', 'changing-rooms': '👕 Changing rooms',
  restaurant: '🍽️ Restaurant', snacks: '🥤 Snacks & drinks', parking: '🅿️ Parking', 'snorkel-rental': '🤿 Snorkel rental',
  pool: '🏊 Pool', hotel: '🛏️ Rooms to stay', zipline: '🪂 Zipline', restrooms: '🚻 Restrooms',
};

export const GOOD_FOR_LABEL: Record<string, string> = {
  swimming: '🏊 Swimming', snorkeling: '🤿 Snorkeling', diving: '🫧 Scuba diving', jumping: '🤸 Jumping', kids: '👨‍👩‍👧 Kids',
  photos: '📸 Photos', quiet: '🤫 Fewer crowds', turtles: '🐢 Turtles', adventure: '🧗 Adventure',
};

export const TYPE_LABEL: Record<string, { label: string; text: string }> = {
  open: { label: 'Open', text: 'Open to the sky like a lake or pool: sunny, warmer, easiest for nervous swimmers.' },
  'semi-open': { label: 'Semi-open', text: 'Partly under a rock roof with a big hole letting light in: the classic photo with roots and light beams.' },
  cave: { label: 'Cave', text: 'Mostly underground, reached by stairs or ladders: dramatic and cool, but darker and colder water.' },
};
