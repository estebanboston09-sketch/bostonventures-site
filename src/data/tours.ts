// Tours and day trips used by the Tours pages, the Tour Finder and the Trip Planner.
// Travel times are approximate one-way drives from the Cancún Hotel Zone.
// No prices here on purpose: tour prices change constantly. Add a priceFromUSD only
// with a "checked" month once Esteban (or the tour affiliate) confirms it.

export type Interest =
  | 'sea-life' | 'ruins' | 'cenotes' | 'theme-parks' | 'beach' | 'adrenaline' | 'food-culture' | 'party' | 'nature';

export interface Tour {
  slug: string;
  name: string;
  short: string;
  interests: Interest[];
  kids: 'great' | 'ok' | 'no';
  energy: 1 | 2 | 3; // 1 = easy, 3 = active
  length: 'half' | 'full';
  travel: string;
  months?: number[]; // 1–12, only for seasonal tours
  localTip: string;
  photo?: string; // free-licensed (Wikimedia Commons) or official photo; never guest photos
  photoCredit?: { text: string; url: string };
  seoTitle?: string; // page title when people search with different words than the tour name
  goodFor: string;
  skipIf: string;
  where?: [number, number]; // approximate map pin
  reviewed?: { videoId?: string; chapters?: { label: string; start: number }[]; videoDate?: string; verdict?: string; notes?: string[]; prices?: { text: string; checked: string } };
}

export const INTEREST_LABELS: Record<Interest, string> = {
  'sea-life': 'Sea life & snorkeling',
  ruins: 'Mayan ruins & history',
  cenotes: 'Cenotes (natural pools)',
  'theme-parks': 'Eco & theme parks',
  beach: 'Islands & beaches',
  adrenaline: 'Adrenaline',
  'food-culture': 'Food & local culture',
  party: 'Party & nightlife',
  nature: 'Nature & wildlife',
};

export const TOURS: Tour[] = [
  {
    slug: 'whale-shark-tour-cancun', where: [21.2587, -86.748], name: 'Swim with whale sharks',
    seoTitle: 'Swimming With Whale Sharks in Cancún: My Honest Review',
    short: 'Boat out from Cancún to open water and snorkel next to the biggest fish on the planet. No need to go to Holbox.',
    interests: ['sea-life', 'nature', 'adrenaline'], kids: 'ok', energy: 3, length: 'full',
    travel: 'Boats leave from Cancún, right next to the Isla Mujeres ferry; about 1 hour by boat to the sharks',
    months: [5, 6, 7, 8, 9],
    localTip: 'The season officially runs May 15 to September 17, with July and August the best. Take seasickness medicine before you board, not once you feel sick.',
    goodFor: 'Confident swimmers who want a once-in-a-lifetime animal encounter.',
    skipIf: 'You get badly seasick or are not comfortable in deep open water.',
    reviewed: {
      videoId: '-9xeOy5eG6E', videoDate: '2026-11',
      chapters: [{ label: 'Where it leaves & season', start: 28 }, { label: 'Boat ride & dolphins', start: 60 }, { label: 'Seasickness', start: 82 }, { label: 'The rules', start: 113 }, { label: 'The encounter', start: 167 }, { label: 'Giant manta ray', start: 247 }, { label: 'Price & tour types', start: 281 }, { label: 'Is it worth it?', start: 344 }],
      verdict: "100% yes. Being in the water next to an animal this size takes your breath away, and you come out respecting the ocean more. Go with a responsible operator, book a small group if you can, and leave the regular sunscreen at the hotel.",
      notes: [
        "You don't have to go to Holbox: our boat left from Cancún, next to the Isla Mujeres ferry, and reached the sharks in about an hour.",
        'Be at the dock around 8–9 a.m.',
        'On the way we saw dolphins swimming by the boat, then the whale sharks, and even a giant manta ray. The dolphins and the manta were pure luck.',
        'The boat is small and bounces a bit. The sea was calm for us, but if you get seasick, take medicine before you go.',
        'The rules are real and the guides enforce them: no regular sunscreen (use biodegradable or a face-covering guard), never touch the sharks, keep about 2–3 meters away, and only two swimmers go in at a time with a guide.',
        'The boat drops you in right beside a shark and you swim alongside it. They are huge but slow and just keep feeding. Watch around you, because another one can come up behind you.',
        'Whale sharks are endangered and the area is a protected reserve.',
        'We did a semi-private tour (just our family and a group of two) and swam with the sharks for about an hour. Cheaper tours put more people on the boat, so you get less time in the water.',
      ],
      prices: { text: 'about 4,000 MXN per person (roughly $220–230 USD) for a semi-private tour', checked: '2026-11' },
    },
  },
  {
    slug: 'chichen-itza-day-trip', where: [20.6843, -88.5678], name: 'Chichén Itzá day trip',
    seoTitle: 'Chichén Itzá Day Trip From Cancún: Honest Local Guide',
    short: 'The famous pyramid of El Castillo, usually combined with a cenote swim and lunch in Valladolid.',
    interests: ['ruins', 'cenotes', 'food-culture'], kids: 'ok', energy: 2, length: 'full',
    travel: 'About 2.5–3 hours each way',
    localTip: 'Leave as early as possible. The site gets hot and crowded by late morning, and there is very little shade.',
    goodFor: 'First-timers who want to see the most famous Mayan site in Mexico.',
    skipIf: 'You hate long bus days — it is a lot of time on the road.',
  },
  {
    slug: 'isla-mujeres-day-trip', where: [21.232, -86.731], name: 'Isla Mujeres day trip',
    short: 'Ferry or catamaran to a laid-back island with calm, shallow beaches and golf carts.',
    interests: ['beach', 'sea-life', 'food-culture'], kids: 'great', energy: 1, length: 'full',
    travel: 'Short ferry ride from Puerto Juárez or the Hotel Zone',
    localTip: 'Rent a golf cart and drive to Punta Sur at the south tip, then end the day at Playa Norte for sunset.',
    goodFor: 'Anyone who wants an easy, cheap, beautiful day without a big tour.',
    skipIf: 'You want wild, empty beaches — Playa Norte gets busy.',
  },
  {
    slug: 'catamaran-isla-mujeres', where: [21.145, -86.762], name: 'Catamaran party to Isla Mujeres',
    short: 'Open bar, music and a snorkel stop on the way to the island.',
    interests: ['party', 'beach', 'sea-life'], kids: 'no', energy: 2, length: 'full',
    travel: 'Leaves from the Hotel Zone marinas',
    localTip: 'Choose a smaller boat if you care more about snorkeling than partying — the big ones are loud and crowded.',
    goodFor: 'Groups of friends and bachelor or bachelorette trips.',
    skipIf: 'You want a quiet day or are travelling with kids.',
  },
  {
    slug: 'xcaret-park', where: [20.58, -87.1197], name: 'Xcaret park',
    short: 'Huge eco-park with underground rivers, animals, beaches and a big Mexican night show.',
    interests: ['theme-parks', 'nature', 'food-culture', 'sea-life'], kids: 'great', energy: 2, length: 'full',
    travel: 'About 1 hour 15 minutes south',
    localTip: 'Stay for the evening show (Xcaret México Espectacular) — it is the best part and many people leave before it.',
    goodFor: 'Families and first-timers who want a lot in one day.',
    skipIf: 'You dislike crowds and organised attractions.',
  },
  {
    slug: 'xel-ha-park', where: [20.3186, -87.3583], name: 'Xel-Há park',
    short: 'Eco-park in a natural inlet: float down a river, cliff jumps, a rope walk, a zipline into the water and a huge waterslide tower.',
    interests: ['theme-parks', 'sea-life', 'beach', 'nature'], kids: 'great', energy: 1, length: 'full',
    travel: 'About 1 hour 20 minutes from Cancún; about 45 minutes from Playa del Carmen',
    localTip: 'Get the all-inclusive ticket — it only costs about $40 more for adults ($20 for kids) and includes three restaurants and a good open bar. Arrive at opening if you want to do everything.',
    goodFor: 'Travellers who are not staying at an all-inclusive and want a relaxed day in nature with food and drinks included.',
    skipIf: "You're already at a big all-inclusive resort, or you want real reef snorkeling or lots of adventure (pick Xplor instead).",
    reviewed: {
      videoId: 'WliNeiRTrXg', videoDate: '2026-04',
      chapters: [{ label: 'Tickets & info', start: 15 }, { label: 'Vibe', start: 97 }, { label: 'Activities', start: 266 }, { label: 'Scenic tower', start: 384 }, { label: 'Food & drinks', start: 487 }, { label: 'Is it worth it?', start: 597 }],
      verdict: "Worth it if you're not staying at an all-inclusive and want a relaxing day in nature. If your resort already has pools, a beach and unlimited food and drinks, it feels like more of the same.",
      notes: [
        'Two tickets with the same activities: Light (soft drinks only) and All-Inclusive (breakfast, lunch, three restaurants and an open bar with well-known brands).',
        'The best activities: the two cliff jumps, the rope walk, the zipline into the water and the scenic tower waterslide — one of the most fun things I have ever done.',
        'Snorkeling is mostly sand and a few fish. For real snorkeling, do a reef tour in Puerto Morelos.',
        'Even with crowds in February, the park is so big it never felt packed, and restaurant lines move fast.',
        'We arrived at 11 and finished everything around 6 p.m. Get there at opening if you also want paid extras.',
      ],
    },
  },
  {
    slug: 'xplor-park', where: [20.5905, -87.13], name: 'Xplor park',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vista_Parque_Xplor_desde_torre_escénica.JPG?width=1200', photoCredit: { text: 'Photo: Jose David Martinez Ramirez / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Vista_Parque_Xplor_desde_torre_escénica.JPG' },
    short: 'Ziplines, amphibious jeeps, underground river swims and cave rafting.',
    interests: ['adrenaline', 'theme-parks', 'cenotes'], kids: 'ok', energy: 3, length: 'full',
    travel: 'About 1 hour 15 minutes south',
    localTip: 'There are height and age limits on some rides; check them before you book with kids.',
    goodFor: 'Active travellers, teens and anyone who wants adrenaline.',
    skipIf: 'You are afraid of heights or enclosed caves.',
  },
  {
    slug: 'cenote-tour', where: [20.835, -87.05], name: 'Cenote swimming tour',
    short: 'Swim in crystal-clear natural sinkholes in the jungle — open, cave and semi-open cenotes.',
    interests: ['cenotes', 'nature', 'adrenaline'], kids: 'ok', energy: 2, length: 'half',
    travel: 'Ruta de los Cenotes near Puerto Morelos is about 40 minutes away',
    localTip: 'Most cenotes ask you to shower first and use no sunscreen, to protect the water. Bring water shoes.',
    goodFor: 'Anyone who wants something uniquely Yucatán in half a day.',
    skipIf: 'You are uncomfortable in deep or dark water.',
  },
  {
    slug: 'tulum-ruins-and-beach', where: [20.2148, -87.429], name: 'Tulum ruins & beach',
    short: 'Mayan ruins on a cliff over the Caribbean, often paired with a cenote and Tulum town.',
    interests: ['ruins', 'beach', 'cenotes', 'food-culture'], kids: 'ok', energy: 2, length: 'full',
    travel: 'About 2 hours south',
    localTip: 'The ruins are small — an hour is enough. Spend the rest of the day at the beach or a cenote.',
    goodFor: 'People who want ruins and beach in the same day.',
    skipIf: 'You only have one day for ruins and want the biggest site (pick Chichén Itzá).',
  },
  {
    slug: 'cozumel-snorkel', where: [20.5083, -86.9458], name: 'Cozumel reef snorkel',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Arrecifes_de_Cozumel_National_Park.jpg?width=1200', photoCredit: { text: 'Photo: Matthew T Rader / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Arrecifes_de_Cozumel_National_Park.jpg' },
    short: 'Some of the best reef snorkeling in Mexico, reached by ferry from Playa del Carmen.',
    interests: ['sea-life', 'beach', 'nature'], kids: 'ok', energy: 2, length: 'full',
    travel: 'About 1 hour to Playa del Carmen, then a ferry',
    localTip: 'Use reef-safe sunscreen. The current can be strong, so stick with your guide.',
    goodFor: 'Snorkelers who want real coral and lots of fish.',
    skipIf: 'You get seasick — the Cozumel ferry can be choppy.',
  },
  {
    slug: 'holbox-day-trip', where: [21.5229, -87.3794], name: 'Holbox island',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Beach_Holbox_island_Mexico_Strand_(20185025201).jpg?width=1200', photoCredit: { text: 'Photo: dronepicr / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Beach_Holbox_island_Mexico_Strand_(20185025201).jpg' },
    short: 'Car-free island with sandbars, flamingos and a slow, barefoot vibe.',
    interests: ['beach', 'nature', 'food-culture'], kids: 'ok', energy: 1, length: 'full',
    travel: 'About 2 hours to Chiquilá, then a ferry',
    localTip: 'Better as an overnight stay than a day trip — you lose most of the day in transit.',
    goodFor: 'Couples and relaxed travellers who like small, quiet places.',
    skipIf: 'You only have one or two free days.',
  },
  {
    slug: 'valladolid-and-cenotes', where: [20.6896, -88.2016], name: 'Valladolid & cenotes',
    short: 'Colourful colonial town with great Yucatecan food and cenotes nearby.',
    interests: ['food-culture', 'cenotes', 'ruins'], kids: 'ok', energy: 1, length: 'full',
    travel: 'About 2 hours west',
    localTip: 'Try cochinita pibil and a marquesita in the main square.',
    goodFor: 'Travellers who want real Mexico outside the resort bubble.',
    skipIf: 'You came only for the beach.',
  },
  {
    slug: 'jungle-tour-speedboat', where: [21.1, -86.77], name: 'Jungle tour speedboat',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nichupte_Lagoon_(13061048535).jpg?width=1200', photoCredit: { text: 'Photo: David Stanley / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Nichupte_Lagoon_(13061048535).jpg' },
    short: 'Drive your own speedboat through the mangroves of the lagoon, then snorkel the reef.',
    interests: ['adrenaline', 'sea-life', 'nature'], kids: 'ok', energy: 2, length: 'half',
    travel: 'Leaves from the Hotel Zone lagoon side',
    localTip: 'Sit in front if you want speed and spray, at the back if you want to stay dry.',
    goodFor: 'A fun half-day without leaving the Hotel Zone.',
    skipIf: 'You want a calm, slow nature trip.',
  },
  {
    slug: 'musa-underwater-museum', where: [21.031, -86.78], name: 'MUSA underwater museum',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Volkswagen_Underwater_(21722501543).jpg?width=1200', photoCredit: { text: 'Photo: Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Volkswagen_Underwater_(21722501543).jpg' },
    short: 'Snorkel or dive over hundreds of underwater sculptures that became an artificial reef.',
    interests: ['sea-life', 'nature'], kids: 'ok', energy: 2, length: 'half',
    travel: 'Boats leave from the Hotel Zone or Isla Mujeres',
    localTip: 'Visibility is best on calm days; if it is windy, ask to reschedule.',
    goodFor: 'Something different from a normal reef snorkel.',
    skipIf: 'You expect a museum on land — it is all underwater.',
  },
  {
    slug: 'crococun-zoo', where: [20.866, -86.894], name: 'Crococun Zoo',
    short: 'Small guided zoo where you feed parrots and deer, hold a snake and a baby crocodile, and walk among the crocodiles.',
    interests: ['nature', 'adrenaline'], kids: 'great', energy: 1, length: 'half',
    travel: 'Just outside Cancún on the way to Puerto Morelos',
    localTip: 'Buy the animal food bag at the entrance (about $5) — you use it from the very first stop.',
    goodFor: 'Families and anyone who wants an up-close animal experience in a short morning or afternoon.',
    skipIf: 'You expect a big, polished park like the Xcaret ones.',
    reviewed: {
      videoId: '7byIwY88o6c', videoDate: '2025-09',
      chapters: [{ label: 'Prices', start: 20 }, { label: 'Wildlife', start: 69 }, { label: 'Hands-on', start: 127 }, { label: 'Crocodiles', start: 222 }, { label: 'Verdict', start: 313 }],
      verdict: 'Absolutely worth it for the price. It is not as upscale as the Xcaret parks, but it is much cheaper, and walking among the crocodiles is something you will remember.',
      notes: [
        'The guided tour takes about 1 hour 10 minutes, in English or Spanish.',
        'You feed parrots and turtles, hold a snake and a baby crocodile, pet Mexican hairless dogs and feed deer — the baby deer come right up to you.',
        'Monkeys roam free, so they are not always there.',
        'Food and drinks are not included, but prices inside are reasonable.',
      ],
      prices: { text: 'Adults 839 MXN (~$45), kids 665 MXN (~$35), ages 0–5 free, seniors 60+ 513 MXN (~$27)', checked: '2025-09' },
    },
  },
  {
    slug: 'mercado-23-cancun', where: [21.168, -86.8277], name: 'Mercado 23 local market',
    short: "Walk Cancún's local market: crafts and luchador masks, cochinita and chicharrón, exotic fruit, chilies, Mexican candy and fresh tortillas.",
    interests: ['food-culture'], kids: 'ok', energy: 1, length: 'half',
    travel: 'Downtown Cancún, about 20–30 minutes from the Hotel Zone',
    localTip: 'Come for the variety, not the bargains: locals told us everyday groceries are often cheaper at the supermarket, but the market has things you will never find there.',
    goodFor: 'Foodies and curious travellers who want to see how locals shop and eat.',
    skipIf: "You don't like heat and crowds — there's no air conditioning.",
    reviewed: {
      videoId: '6QrZUG7GmAU', videoDate: '2023-11',
      chapters: [{ label: 'Pork snacks', start: 75 }, { label: 'Drinks & cheese', start: 305 }, { label: 'Exotic fruit', start: 418 }, { label: 'Chilies', start: 628 }, { label: 'Candy', start: 1026 }, { label: 'Tortillas', start: 1261 }, { label: 'Verdict', start: 1372 }],
      verdict: 'A fun, real slice of local life with food and fruit you will not find in a supermarket. Go for the experience, not for the cheapest prices.',
      notes: [
        'Try the pork snacks: cochinita-style pork with crispy skin was a 9/10 for me; a kilo of pork belly was about 350 pesos.',
        'Cool off with a creamy frozen bolis (coconut was great) and try horchata or tamarind water.',
        'Fruit is around 25 pesos a kilo, with exotic fruits you rarely see elsewhere.',
        'Whole stalls of dried chilies, Mexican candy like Pulparindo and Mazapán, and a tortilla shop making them fresh in the back.',
      ],
    },
  },
  {
    slug: 'cancun-taco-tour', where: [21.161, -86.827], name: 'Downtown taco & food night',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tacos_2.jpg?width=1200', photoCredit: { text: 'Photo: Popo le Chien / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Tacos_2.jpg' },
    short: 'Eat where locals eat in downtown Cancún: tacos al pastor, marquesitas, mezcal.',
    interests: ['food-culture', 'party'], kids: 'great', energy: 1, length: 'half',
    travel: 'About 20–30 minutes from the Hotel Zone',
    localTip: 'Parque de las Palapas on a weekend evening is the easy, safe place to start.',
    goodFor: 'Foodies and anyone tired of the resort buffet.',
    skipIf: 'You never want to leave the resort.',
  },
  {
    slug: 'coco-bongo-night', where: [21.1338, -86.7465], name: 'Night out in the party zone',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coco_Bongo,_puts_Vegas_nightlife_to_shame.jpg?width=1200', photoCredit: { text: 'Photo: Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Coco_Bongo,_puts_Vegas_nightlife_to_shame.jpg' },
    short: 'Coco Bongo and the clubs at Punta Cancún — shows, acrobats and big-club nights.',
    interests: ['party'], kids: 'no', energy: 2, length: 'half',
    travel: 'In the Hotel Zone, around Km 9 (Punta Cancún)',
    localTip: 'Buy tickets from official sellers only, and keep your drink in sight.',
    goodFor: 'Groups and couples who want one big night.',
    skipIf: 'Loud clubs are not your thing.',
  },
  {
    slug: 'akumal-sea-turtles', where: [20.3955, -87.3145], name: 'Akumal sea turtle snorkel',
    short: 'Snorkel a calm bay where wild green sea turtles graze on the seagrass.',
    interests: ['sea-life', 'beach', 'nature'], kids: 'great', energy: 2, length: 'half',
    travel: 'About 1 hour 30 minutes south of Cancún; about 35 minutes from Playa del Carmen',
    localTip: 'Go early: the water is clearer and the bay is quieter. Only go into the turtle area with a certified guide.',
    goodFor: 'Families and first-time snorkelers who want a real wildlife moment.',
    skipIf: 'You want a quiet, uncrowded beach — Akumal is busy.',
  },
  {
    slug: 'rio-secreto', where: [20.589, -87.134], name: 'Río Secreto underground river',
    short: 'Walk and float through a lit-up underground river cave full of stalactites, with a guide.',
    interests: ['cenotes', 'nature', 'adrenaline'], kids: 'ok', energy: 2, length: 'half',
    travel: 'About 1 hour south of Cancún, just past Playa del Carmen',
    localTip: 'Phones stay in a locker, so decide on the photo package before you go in.',
    goodFor: 'Anyone who wants the most impressive cave experience in the area.',
    skipIf: 'You have limited mobility or don\'t like dark, enclosed spaces.',
  },
  {
    slug: 'coba-ruins', where: [20.495, -87.736], name: 'Cobá ruins',
    short: 'Mayan city spread through the jungle, explored by bike, with one of the tallest pyramids in Yucatán.',
    interests: ['ruins', 'nature'], kids: 'ok', energy: 2, length: 'full',
    travel: 'About 2 hours from Cancún; about 45 minutes inland from Tulum',
    localTip: 'Rent a bike or a bike-taxi at the entrance: the main pyramid is a long walk in.',
    goodFor: 'People who want ruins with a jungle, off-the-beaten-path feel.',
    skipIf: 'You want the most famous, best-restored site (pick Chichén Itzá).',
  },
  {
    slug: 'xenses-park', where: [20.581, -87.122], name: 'Xenses park',
    short: 'A park of optical illusions, a dark sensory tunnel, a salt river and water slides.',
    interests: ['theme-parks', 'adrenaline'], kids: 'great', energy: 1, length: 'half',
    travel: 'About 1 hour 15 minutes south of Cancún, near Playa del Carmen',
    localTip: 'It is a half-day park. Pair it with Playa del Carmen or another visit.',
    goodFor: 'Families with kids and anyone who loves fun photos.',
    skipIf: 'You want nature, beach or real adventure.',
  },
  {
    slug: 'xoximilco-night', name: 'Xoximilco Mexican fiesta night',
    short: 'Evening on colorful boats along canals, with live Mexican music, dinner and tequila.',
    interests: ['food-culture', 'party'], kids: 'ok', energy: 1, length: 'half',
    travel: 'In Cancún; an evening outing',
    localTip: 'This is a party with lots of tequila and dancing. Bring bug spray.',
    goodFor: 'Groups and couples who want a fun, very Mexican night out.',
    skipIf: 'You want a quiet dinner or you are vegetarian.',
  },
  {
    slug: 'isla-contoy', where: [21.48, -86.795], name: 'Isla Contoy',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parque_Nacional_Isla_Contoy,_Quintana_Roo.jpg?width=1200', photoCredit: { text: 'Photo: Suwanosejima / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Parque_Nacional_Isla_Contoy,_Quintana_Roo.jpg' },
    short: 'A protected island national park north of Isla Mujeres, with a limited number of visitors each day.',
    interests: ['beach', 'nature', 'sea-life'], kids: 'ok', energy: 1, length: 'full',
    travel: 'By boat from Cancún or Isla Mujeres; usually combined with Isla Mujeres',
    localTip: 'Visitor numbers are capped, so book a few days ahead and pick a well-reviewed company.',
    goodFor: 'Nature lovers who want a quieter island than Isla Mujeres.',
    skipIf: 'You get seasick or want a lively beach club day.',
  },
  {
    slug: 'puerto-morelos-reef-snorkel', where: [20.85, -86.868], name: 'Puerto Morelos reef snorkel',
    photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Arrecifes_de_coral_Puerto_Morelos.jpg?width=1200', photoCredit: { text: 'Photo: Rulotrsurf / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Arrecifes_de_coral_Puerto_Morelos.jpg' },
    short: 'Short boat ride from a quiet fishing town to a shallow, protected coral reef.',
    interests: ['sea-life', 'nature'], kids: 'ok', energy: 2, length: 'half',
    travel: 'About 35 minutes south of Cancún',
    localTip: 'This is the easiest real reef snorkel near Cancún. Bring pesos for the park fee.',
    goodFor: 'Snorkelers who want real coral without the Cozumel ferry.',
    skipIf: 'You only want calm beach time.',
  },
];

export const tourBySlug = (slug: string) => TOURS.find((t) => t.slug === slug);
