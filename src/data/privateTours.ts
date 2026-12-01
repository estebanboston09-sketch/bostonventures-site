// Private tours sold through USA Transfers (Esteban's affiliate link affiliate_2604).
// All facts copied from each tour's booking page, checked Nov 2026. Prices are USD BEFORE 16% tax.
// Photos are the operator's own, used with permission. Never add facts that aren't on the booking page.

export const CHECKED = '2026-11';
const BASE = 'https://booking.usa-transfers.com/affiliate_2604/cancun-tours/';
const IMG = 'https://booking.usa-transfers.com/images/gallery/tours/hd/';
const img = (...f: string[]) => f.map((x) => IMG + encodeURIComponent(x));

export type Dest =
  | 'chichen-itza' | 'ik-kil' | 'coba' | 'ek-balam' | 'valladolid' | 'tulum' | 'xel-ha' | 'xcaret' | 'xenses'
  | 'rio-secreto' | 'akumal' | 'cenotes' | 'reef' | 'isla-mujeres' | 'xoximilco' | 'downtown' | 'nightlife' | 'dinner';

export const DEST_LABELS: Record<Dest, string> = {
  'chichen-itza': 'Chichén Itzá', 'ik-kil': 'Cenote Ik Kil', coba: 'Cobá', 'ek-balam': 'Ek Balam', valladolid: 'Valladolid',
  tulum: 'Tulum ruins', 'xel-ha': 'Xel-Há', xcaret: 'Xcaret', xenses: 'Xenses', 'rio-secreto': 'Río Secreto',
  akumal: 'Akumal sea turtles', cenotes: 'Cenotes', reef: 'Reef snorkeling', 'isla-mujeres': 'Isla Mujeres',
  xoximilco: 'Xoximilco', downtown: 'Downtown Cancún', nightlife: 'Nightlife', dinner: 'Dinner',
};

// Which existing guide pages (src/data/tours.ts) cover the same places, so they can link both ways.
export const GUIDE_DESTS: Record<string, Dest[]> = {
  'chichen-itza-day-trip': ['chichen-itza'], 'xcaret-park': ['xcaret'], 'xel-ha-park': ['xel-ha'],
  'cenote-tour': ['cenotes', 'ik-kil'], 'tulum-ruins-and-beach': ['tulum'], 'isla-mujeres-day-trip': ['isla-mujeres'],
  'catamaran-isla-mujeres': ['isla-mujeres'], 'valladolid-and-cenotes': ['valladolid', 'ek-balam'],
  'mercado-23-cancun': ['downtown'], 'cancun-taco-tour': ['downtown'], 'coco-bongo-night': ['nightlife'],
  'akumal-sea-turtles': ['akumal'], 'rio-secreto': ['rio-secreto'], 'coba-ruins': ['coba'], 'xenses-park': ['xenses'],
  'xoximilco-night': ['xoximilco'], 'puerto-morelos-reef-snorkel': ['reef'],
};

export interface PrivateTour {
  slug: string; name: string; url: string; dests: Dest[]; short: string;
  days: string; duration?: string;
  price: { label: string; adult: number; kid?: number; table?: [number, number][]; note?: string };
  kidsPolicy?: string[];
  pickup: string;
  stops: { name: string; text: string }[];
  included: string[]; notIncluded: string[]; addOns?: string[]; bring: string[]; notes: string[];
  photos: string[];
  guide?: string; // matching guide/review page in src/data/tours.ts
}

const ZONES = 'Pickup at your hotel lobby in Cancún, Costa Mujeres, Puerto Morelos, Playa del Carmen, Puerto Aventuras, Akumal, Tulum and more';
const VAN = 'Max 13 people per van, any age; 14+ need two vans and a new quote.';

export const PRIVATE_TOURS: PrivateTour[] = [
  {
    slug: 'private-chichen-itza', name: 'Private Chichén Itzá tour', url: BASE + 'private-chichen-itza', dests: ['chichen-itza', 'valladolid'], guide: 'chichen-itza-day-trip',
    short: 'Your own van and driver to Chichén Itzá: leave early, beat the tour buses, and stop in Valladolid on the way back if you like.',
    days: 'Daily', duration: 'Full day · about 2½ hours each way, 2½–3 hours at the ruins',
    price: { label: 'per adult', adult: 92.24, kid: 42.24, table: [[1, 422.41], [2, 232.76], [4, 146.55], [6, 111.21], [10, 92.24]] },
    pickup: `${ZONES}. Pickup times 7:00 am–12:00 pm; 7–8 am is suggested because the tour buses arrive around noon.`,
    stops: [
      { name: 'Chichén Itzá', text: '2½ to 3 hours to explore, including the main pyramid and the Great Ball Court.' },
      { name: 'Valladolid (optional)', text: 'Walk the colonial town and have lunch, or a quick 30-minute photo stop in the park.' },
    ],
    included: ['Private air-conditioned van for your group only', 'English-speaking driver', 'Chichén Itzá entrance fees and taxes', 'Tolls and parking', 'Lunch stop (Valladolid suggested)'],
    notIncluded: ['Food and drinks', 'Tips', 'A certified guide inside the ruins (hire one at the entrance and agree the price first)', 'Extra stops not booked'],
    addOns: ['Cenote Ik Kil swim + buffet lunch', 'Ek Balam ruins', 'Cobá ruins entrance ($18 adult, $10 child)', 'Area surcharges apply for some add-ons'],
    bring: ['Biodegradable sunscreen and insect repellent', 'Water, hat, sunglasses', 'Walking shoes', 'Cash for extras'],
    notes: ['All ruins close at 5 pm.', 'A small federal fee applies to film video inside the ruins.', VAN],
    photos: img('private_chichen_itza_1566403421_7779.jpg', 'private_chichen_itza_1566403452_5671.jpg', 'private_chichen_itza_1566403495_8487.jpg', 'private_chichen_itza_1566403594_5249.jpg', 'private_chichen_itza_1566403917_8698.jpg'),
  },
  {
    slug: 'private-chichen-itza-cenote-ik-kil', name: 'Private Chichén Itzá & Cenote Ik Kil', url: BASE + 'private-chichen-itza-cenote-ik-kil', dests: ['chichen-itza', 'ik-kil', 'cenotes', 'valladolid'], guide: 'chichen-itza-day-trip',
    short: 'Chichén Itzá plus a swim in the famous Ik Kil cenote and a buffet lunch, with your own van and driver.',
    days: 'Daily', duration: 'Full day · about 2½ hours each way',
    price: { label: 'per adult', adult: 107.76, kid: 64.66, table: [[1, 465.52], [2, 257.76], [4, 172.41], [6, 131.9], [10, 107.76]] },
    pickup: `${ZONES}. Pickup times 7:00 am–12:00 pm; 7–8 am suggested.`,
    stops: [
      { name: 'Chichén Itzá', text: 'Explore the ruins at your own pace (the site closes at 5 pm).' },
      { name: 'Cenote Ik Kil', text: 'Swim in the open cenote, then a buffet lunch with one drink.' },
      { name: 'Valladolid (optional)', text: '30-minute stop to see the small colonial town.' },
    ],
    included: ['Private air-conditioned van for your group only', 'English-speaking driver', 'Chichén Itzá entrance', 'Cenote Ik Kil entrance', 'Buffet lunch with one drink (salads, rice and beans, grilled fish, chicken, Mayan-style pork, pasta, fruit, desserts)', 'Tolls and parking'],
    notIncluded: ['Extra drinks', 'Tips', 'A certified guide inside the ruins', 'Extra stops not booked'],
    addOns: ['Ek Balam ruins ($50 per person, from Cancún-area hotels)', 'Cobá ruins ($18 adult, $10 child, from Playa del Carmen to Tulum)', 'Isla Blanca pickup: $50 per van'],
    bring: ['Biodegradable sunscreen and insect repellent (only these are allowed in cenotes)', 'Swimsuit and towel', 'Water, hat, walking shoes', 'Cash for extras'],
    notes: ['All ruins close at 5 pm.', 'A small federal fee applies to film video inside Chichén Itzá.', VAN],
    photos: img('private_chichen_itza_and_cenote_ik_kil_1567460136_7071.jpg', 'private_chichen_itza_and_cenote_ik_kil_1567460155_8825.jpg', 'private_chichen_itza_and_cenote_ik_kil_1567460174_2789.jpg', 'private_chichen_itza_and_cenote_ik_kil_1567460200_2672.jpg', 'private_chichen_itza_and_cenote_ik_kil_1567460335_6977.jpg', 'private_chichen_itza_and_cenote_ik_kil_1567460406_2277.jpg'),
  },
  {
    slug: 'private-chichen-itza-cenote-ik-kil-coba', name: 'Private Chichén Itzá, Ik Kil & Cobá', url: BASE + 'private-chichen-itza-cenote-ik-kil-coba', dests: ['chichen-itza', 'ik-kil', 'coba', 'cenotes'], guide: 'chichen-itza-day-trip',
    short: 'Two Mayan cities in one day: Chichén Itzá, a swim and buffet at Cenote Ik Kil, then Cobá, where you can climb the pyramid.',
    days: 'Daily', duration: 'Long full day · about 2½ hours to Chichén Itzá',
    price: { label: 'per adult', adult: 133.62, kid: 60.34, table: [[1, 499.14], [2, 271.55], [4, 189.66], [6, 150.86], [10, 133.62]] },
    kidsPolicy: ['Ages 4–10 pay the child price; over 10 pay adult; under 4 free.', 'Kids need ID (a passport copy is fine).'],
    pickup: `${ZONES}. Pickup times 7:00–9:00 am; 7–8 am suggested.`,
    stops: [
      { name: 'Chichén Itzá', text: 'Go straight there to avoid the crowds; about 1½ hours at the ruins.' },
      { name: 'Cenote Ik Kil', text: 'Swim, then a traditional buffet lunch.' },
      { name: 'Cobá', text: 'Arrive before 4 pm to explore and climb the pyramid.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Chichén Itzá, Ik Kil and Cobá entrances', 'Buffet lunch with tea or coffee'],
    notIncluded: ['Drinks', 'Tips', 'Certified guides inside the ruins', 'Bike and tricycle rental at Cobá', 'Federal video fee inside the ruins'],
    addOns: ['$50 per van surcharge from Cancún-area hotels (Cobá)'],
    bring: ['ID matching the voucher', 'Comfortable shoes, hat, sunglasses', 'Change of clothes (no wet passengers in the van)', 'Biodegradable sunscreen and repellent', 'Cash'],
    notes: ['All ruins close at 5 pm, so this is a tight, early-start day.', VAN],
    photos: img('private_chichen_itza,_cenote_ik_kil_and_coba_1570030852_7324.jpg', 'private_chichen_itza,_cenote_ik_kil_and_coba_1570030911_5914.jpg', 'private_chichen_itza,_cenote_ik_kil_and_coba_1570031005_9062.jpg', 'private_chichen_itza,_cenote_ik_kil_and_coba_1570031033_7718.jpg', 'private_chichen_itza,_cenote_ik_kil_and_coba_1570031658_7571.jpg'),
  },
  {
    slug: 'private-chichen-itza-cenote-ik-kil-ek-balam', name: 'Private Chichén Itzá, Ik Kil & Ek Balam', url: BASE + 'private-chichen-itza-cenote-ik-kil-ek-balam', dests: ['chichen-itza', 'ik-kil', 'ek-balam', 'cenotes'], guide: 'chichen-itza-day-trip',
    short: 'The most complete Mayan day they offer: Chichén Itzá before the heat, Cenote Ik Kil with lunch, then Ek Balam, where you can climb the pyramid.',
    days: 'Daily', duration: 'Long full day · back in Cancún around 5:30–6:30 pm',
    price: { label: 'per adult', adult: 185.34, kid: 85.34, table: [[1, 530.17], [2, 331.9], [4, 241.38], [6, 206.03], [10, 185.34]] },
    pickup: `${ZONES}. Leave at 7 am (no later than 8 am) to reach Chichén Itzá around 9:30.`,
    stops: [
      { name: 'Chichén Itzá', text: 'Arrive around 9:30 am, before the crowds and the heat; about 1½ hours.' },
      { name: 'Cenote Ik Kil', text: 'Swim in the fresh water and have a buffet lunch.' },
      { name: 'Ek Balam', text: 'Visit the ruins and climb the pyramid; leave before 4 pm.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Chichén Itzá, Ik Kil and Ek Balam entrances', 'Buffet lunch with tea or coffee', 'Tolls and parking'],
    notIncluded: ['Drinks', 'Tips', 'Certified guides inside the ruins', 'Federal video fee'],
    addOns: ['Extra fee for hotels in Playa del Carmen and farther south (confirm the amount when booking)', 'Isla Blanca pickup: $50 per van'],
    bring: ['Biodegradable sunscreen and repellent', 'Swimsuit, towel, water, hat', 'Cash'],
    notes: ['Best for hotels north of Playa del Carmen.', 'All ruins close at 5 pm.', VAN],
    photos: img('Ek Balam1.jpg', 'Cenote Ik Kil5.jpg', 'Ek Balam2.jpg', 'Ek Balam3.jpg', 'Chichen Itza4.jpg'),
  },
  {
    slug: 'private-ek-balam-ruins', name: 'Private Ek Balam & Cenote Xcanché', url: BASE + 'private-ek-balam-ruins', dests: ['ek-balam', 'cenotes', 'valladolid'], guide: 'valladolid-and-cenotes',
    short: 'Off the beaten path: climb Ek Balam, bike to Cenote Xcanché for the zipline, rappel and rope swing, and see Valladolid.',
    days: 'Daily', duration: 'Full day · about 2½ hours each way',
    price: { label: 'per adult', adult: 137.93, kid: 60.34, table: [[1, 344.83], [2, 250], [4, 168.97], [6, 151.72], [10, 137.93]] },
    pickup: `${ZONES}. Pickup 7–10 am; leave by 8 am to avoid the crowds.`,
    stops: [
      { name: 'Ek Balam', text: 'Climb the structures and see the carvings, as long as you like.' },
      { name: 'Cenote Xcanché', text: 'Bike to the open cenote: zipline over the water, rappel and rope swing (unlimited).' },
      { name: 'Valladolid (optional)', text: 'Stop downtown to see the cathedral.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Ek Balam entrance', 'Xcanché cenote with unlimited zipline, swimming and rappel', 'Tolls and parking'],
    notIncluded: ['Food and drinks', 'Tips', 'A guide inside Ek Balam', 'Federal video fee'],
    addOns: ['Akumal or Tulum hotels: $50 per van', 'Playa Paraíso: $40 per van', 'Isla Blanca: $50 per van'],
    bring: ['Biodegradable sunscreen and repellent', 'Swimsuit, towel, hat, walking shoes', 'Change of clothes', 'Cash'],
    notes: ['Loose stones at the ruins: watch your step.', 'Ruins close at 5 pm.', 'Best from Cancún, Puerto Morelos and Playa Paraíso hotels.', VAN],
    photos: img('Ek Balam1.jpg', 'Ek Balam2.jpg', 'Ek Balam3.jpg', 'Ek Balam4.jpg', 'Ek Balam5.jpg'),
  },
  {
    slug: 'private-coba-ruins', name: 'Private Cobá ruins tour', url: BASE + 'private-coba-ruins', dests: ['coba'], guide: 'coba-ruins',
    short: 'Climb Nohoch Mul, one of the few Mayan pyramids you can still climb (120 steps, 42 m), in your own van.',
    days: 'Daily', duration: 'Full day · about 3 hours each way from Cancún',
    price: { label: 'per adult', adult: 54.31, kid: 44.83, table: [[1, 300.86], [2, 162.07], [4, 94.83], [6, 67.24], [10, 54.31]] },
    pickup: `${ZONES}. Pickup 7–10 am; 7–8 am suggested.`,
    stops: [
      { name: 'On the road', text: 'Handicraft stands and cenotes where you can stop to swim.' },
      { name: 'Cobá', text: 'The buildings are far apart: walk, rent a bike or take a bike-taxi. Climb Nohoch Mul (the stones can be slippery).' },
      { name: 'Lunch', text: 'The driver can suggest local restaurants.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Cobá entrance', 'Tolls and parking'],
    notIncluded: ['A guide inside Cobá', 'Food and drinks', 'Tips', 'Federal video fee'],
    addOns: ['Gran Cenote ($30 per person)', 'Isla Blanca: $50 per van'],
    bring: ['Comfortable shoes, hat, sunglasses', 'Biodegradable sunscreen and repellent', 'Cash'],
    notes: ['All ruins close at 5 pm.', VAN],
    photos: img('private_coba_express_1574435750_7917.jpg', 'private_coba_express_1574435773_6499.jpg', 'private_coba_express_1574435795_2134.jpg', 'private_coba_express_1574435841_5966.jpg', 'private_coba_express_1574435857_1584.jpg'),
  },
  {
    slug: 'private-tulum-ruins', name: 'Private Tulum ruins tour', url: BASE + 'private-tulum-ruins', dests: ['tulum'], guide: 'tulum-ruins-and-beach',
    short: 'The only Mayan city built on the coast, with your own van and driver and a lunch stop near Tulum.',
    days: 'Daily', duration: 'Full day',
    price: { label: 'per adult', adult: 69.83, kid: 48.28, table: [[1, 173.28], [2, 155.17], [4, 97.41], [6, 82.76], [10, 69.83]] },
    pickup: `${ZONES}. Pickup 7–10 am; 7–8 am suggested.`,
    stops: [
      { name: 'Tulum ruins', text: 'Explore the cliff-top ruins over the Caribbean at your own pace.' },
      { name: 'Lunch', text: 'Traditional Mexican restaurant near Tulum (the driver can suggest one).' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Tulum entrance', 'Tolls and parking', 'Time for lunch'],
    notIncluded: ['A guide in Tulum', 'Food and drinks', 'Tips', 'Tram from the parking lot to the entrance (56 pesos per person; you can walk)', 'Playa del Carmen stop (extra)'],
    addOns: ['Zipline canopy, 90 min ($36 per person)', 'Gran Cenote ($30 per person)', 'Isla Blanca: $50 per van'],
    bring: ['Comfortable shoes, hat, sunglasses', 'Biodegradable sunscreen and repellent', 'Cash'],
    notes: ['Tulum currently closes at 3 pm because of construction (per the tour operator, Nov 2026); plan around it.', VAN],
    photos: img('Tulum1.jpg', 'Tulum2.jpg', 'Tulum3.jpg', 'Tulum4.jpg', 'Tulum5.jpg'),
  },
  {
    slug: 'private-tulum-coba-ruins', name: 'Private Tulum & Cobá', url: BASE + 'private-tulum-coba-ruins', dests: ['tulum', 'coba'], guide: 'tulum-ruins-and-beach',
    short: 'A full day of Mayan history: Tulum on the sea, then climb the Cobá pyramid.',
    days: 'Daily', duration: 'Full day',
    price: { label: 'per adult', adult: 80.17, kid: 50, table: [[1, 336.21], [2, 164.66], [4, 106.9], [6, 95.69], [10, 80.17]] },
    pickup: `${ZONES}. Pickup 7–10 am; 7–8 am suggested.`,
    stops: [
      { name: 'Tulum', text: 'The ruins beside the Caribbean.' },
      { name: 'Cobá', text: 'Explore by bike or on foot and climb the pyramid.' },
      { name: 'Lunch', text: 'Stop anywhere in the area; the driver can suggest places.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Tulum and Cobá entrances', 'Tolls and parking'],
    notIncluded: ['Guides at the ruins', 'Food and drinks', 'Tips', 'Federal video fee'],
    addOns: ['Gran Cenote ($30 per person)', 'Isla Blanca: $50 per van'],
    bring: ['Comfortable shoes, hat, sunglasses', 'Biodegradable sunscreen and repellent', 'Cash'],
    notes: ['Tulum closes at 3 pm due to construction; all other ruins close at 5 pm.', VAN],
    photos: img('Tulum5.jpg', 'Tulum3.jpg', 'Coba2.jpg', 'Coba1.jpg'),
  },
  {
    slug: 'private-tulum-xel-ha', name: 'Private Tulum & Xel-Há all-inclusive', url: BASE + 'private-tulum-xel-ha', dests: ['tulum', 'xel-ha'], guide: 'xel-ha-park',
    short: 'Tulum ruins first, then the rest of the day at Xel-Há with food, drinks, snorkel gear and every activity included.',
    days: 'Every day except Tuesday', duration: 'Full day · Xel-Há closes at 6 pm',
    price: { label: 'per adult', adult: 177.59, kid: 138.79, table: [[1, 327.59], [2, 255.17], [4, 194.83], [6, 189.66], [10, 177.59]] },
    kidsPolicy: ['Ages 5–11 child price; 12+ adult; under 5 free.', 'Kids need ID (a passport copy is fine).'],
    pickup: `${ZONES}. Pickup 7–10 am; 7–8 am suggested.`,
    stops: [
      { name: 'Tulum ruins', text: 'About 2 hours at the old Mayan port, done first.' },
      { name: 'Xel-Há', text: 'Snorkel the inlet, float the river, zipline, jump the 16 ft cliff, cenotes, hammocks and the 131 ft scenic tower slide.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Tulum and Xel-Há entrances', 'Xel-Há all-inclusive: food at all restaurants, ice cream, alcoholic and non-alcoholic drinks', 'Snorkel gear, life jackets, lockers, towels', 'Tolls and parking'],
    notIncluded: ['Tips', 'Tulum guide (optional)', 'Tulum tram (56 pesos; walkable)', 'Federal video fee in Tulum', 'Isla Blanca: $50 per van'],
    bring: ['ID matching the voucher (needed at Xel-Há)', 'Swimsuit, towel, hat', 'Biodegradable sunscreen only', 'Cash'],
    notes: [VAN],
    photos: img('Xel-Ha1.jpg', 'Tulum1.jpg', 'Xel-Ha2.jpg', 'Xel-Ha3.jpg', 'Tulum2.jpg', 'Xel-Ha5.jpg'),
  },
  {
    slug: 'private-xel-ha-all-inclusive', name: 'Private Xel-Há all-inclusive', url: BASE + 'private-xel-ha-all-inclusive', dests: ['xel-ha'], guide: 'xel-ha-park',
    short: 'Xel-Há with the all-inclusive ticket and your own van: breakfast, lunch, drinks, snorkel gear and every activity, and you choose when to leave.',
    days: 'Every day except Tuesday', duration: 'Full day · park open 8:30 am–6 pm',
    price: { label: 'per adult', adult: 144.83, kid: 99.14, table: [[1, 300.86], [2, 206.03], [4, 168.1], [6, 159.48], [10, 144.83]] },
    kidsPolicy: ['Ages 5–11 child price; 12+ adult; under 5 free.', 'Kids need ID (a passport copy is fine).'],
    pickup: `${ZONES}. Pickup 7:00–9:30 am, and you pick your return time.`,
    stops: [{ name: 'Xel-Há', text: 'Snorkel the inlet, river float, zipline into the water, Cliff of Courage (16 ft), rope swing, caves and cenotes, bike trails, the 131 ft scenic tower slide and buffet lunch.' }],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Park entrance and taxes', 'Food from all restaurants, ice cream, alcoholic and non-alcoholic drinks', 'Snorkel gear, life jackets, lockers, towels, showers'],
    notIncluded: ['Tips', 'Paid park extras: swim with dolphins, Sea Trek, Snuba, spa', 'Isla Blanca: $50 per van'],
    addOns: ['Tulum ruins entrance ($37 per person)'],
    bring: ['ID matching the voucher', 'Swimsuit, hat, sunglasses', 'Change of clothes', 'Biodegradable sunscreen only', 'Cash'],
    notes: ['Return your snorkel gear and release your bracelet at the end, or there is a charge.', VAN],
    photos: img('Xel-Ha1.jpg', 'Xel-Ha2.jpg', 'Xel-Ha3.jpg', 'Xel-Ha4.jpg', 'Xel-Ha5.jpg', 'Xel-Ha6.jpg', 'Xel-Ha7.jpg', 'Xel-Ha9.jpg', 'Xel-Ha10.jpg'),
  },
  {
    slug: 'private-xcaret-park', name: 'Private Xcaret park', url: BASE + 'private-xcaret-park', dests: ['xcaret'], guide: 'xcaret-park',
    short: 'Xcaret with your own van: stay as long as you want, including the big night show, and the driver brings you back.',
    days: 'Daily', duration: 'Full day · park open 8:30 am–9 pm; show at 7 pm',
    price: { label: 'per adult', adult: 154.31, kid: 99.14, table: [[1, 301.72], [2, 189.66], [4, 181.03], [6, 172.41], [10, 154.31]] },
    kidsPolicy: ['Ages 5–11 child price; 12+ adult; under 5 free.', 'Kids need ID (a passport copy is fine).'],
    pickup: `${ZONES}. Pickup 7:30–11:00 am; 7–8 am suggested.`,
    stops: [{ name: 'Xcaret', text: 'Underground river, snorkel inlet, aquarium, Mayan village, hacienda, beach, horse show, Voladores de Papantla, and the night show "Xcaret México Espectacular".' }],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Park entrance', 'Night show', 'Lounge chairs, hammocks, beach, showers'],
    notIncluded: ['Food and drinks', 'Snorkel gear, lockers and towels (rent at the park)', 'Tips', 'Paid park extras'],
    addOns: ['Xcaret Plus: buffet meal, snorkel gear and locker ($45 adult, $35 child)', 'Pickup from Tulum $50, Akumal $40, Puerto Aventuras $30 per van'],
    bring: ['ID matching the voucher', 'Swimsuit, towel, hat', 'Biodegradable sunscreen only', 'Cash'],
    notes: ['Tell the driver if you are staying for the night show and set your return time.', 'In high season there can be a second show at 9 pm.', VAN],
    photos: img('Xcaret7.jpg', 'Xcaret4.jpg', 'Xcaret3.jpg', 'Xcaret2.jpg', 'Xcaret8.jpg', 'Xcaret5.jpg'),
  },
  {
    slug: 'private-xenses-park', name: 'Private Xenses park', url: BASE + 'private-xenses-park', dests: ['xenses'], guide: 'xenses-park',
    short: 'Xcaret group\'s park of optical illusions and sensory games: bird flight, a mud river, a waterslide and an upside-down town.',
    days: 'Monday to Saturday (closed Sundays)', duration: 'About 5 hours in the park',
    price: { label: 'per adult', adult: 95.69, kid: 57.76, table: [[1, 232.76], [2, 140.52], [4, 114.66], [6, 101.72], [10, 95.69]] },
    kidsPolicy: ['Ages 5–11 child price; 12+ adult; under 5 free.', 'Kids need ID (a passport copy is fine).'],
    pickup: `${ZONES}. Pickup times 8:30 am, 10 am, 1 pm or 2 pm.`,
    stops: [{ name: 'Xenses', text: 'Two circuits with more than 50 scenarios: the Xensatorium, a "nonsensical" town, visual games, bird flight, a labyrinth, a waterslide and a mud river.' }],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Park entrance', 'Lockers, restrooms and showers'],
    notIncluded: ['Food and drinks', 'Tips', 'Shops and snacks inside the park'],
    addOns: ['Extra pickup fees: Isla Blanca $50, Tulum $50, Akumal $40, Puerto Aventuras $30 per van'],
    bring: ['ID matching the voucher', 'Hat, sunglasses', 'Change of clothes', 'Cash'],
    notes: [VAN],
    photos: img('private_xenses_park_1522704158_6286.jpg', 'private_xenses_park_1522439017_5567.jpg', 'private_xenses_park_1522439149_2043.jpg', 'private_xenses_park_1522704531_5116.jpg', 'private_xenses_park_1522704811_1149.jpg', 'private_xenses_park_1522937405_3662.jpg'),
  },
  {
    slug: 'private-tulum-xenses', name: 'Private Tulum & Xenses', url: BASE + 'private-tulum-xenses', dests: ['tulum', 'xenses'], guide: 'tulum-ruins-and-beach',
    short: 'Morning at the Tulum ruins, afternoon at Xenses park for the illusions, the lazy river, the waterslide and the zipline.',
    days: 'Monday to Saturday', duration: 'Full day · arrive at Xenses by 2 pm',
    price: { label: 'per adult', adult: 116.38, kid: 78.45, table: [[1, 275], [2, 164.66], [4, 134.48], [6, 120.69], [10, 116.38]] },
    kidsPolicy: ['Ages 5–11 child price; 12+ adult; under 5 free.', 'Kids need ID (a passport copy is fine).'],
    pickup: `${ZONES}. Pickup 6:30–10:00 am; 7–8 am suggested (Tulum opens 8:30 am).`,
    stops: [
      { name: 'Tulum ruins', text: 'The Mayan city on the cliffs over the Caribbean.' },
      { name: 'Xenses', text: 'More than 50 sensory scenarios, lazy river, waterslide and zipline.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Tulum and Xenses entrances', 'Lockers, restrooms and showers'],
    notIncluded: ['Food and drinks', 'Tips', 'Tulum guide (optional)', 'Tulum tram (56 pesos; walkable)', 'Federal video fee in Tulum'],
    addOns: ['Extra pickup fees: Isla Blanca $50, Tulum $50, Akumal $40, Puerto Aventuras $30 per van'],
    bring: ['ID matching the voucher', 'Hat, sunglasses, camera', 'Change of clothes', 'Cash'],
    notes: [VAN],
    photos: img('private_tulum_and_xenses_1522940051_5323.jpg', 'private_tulum_and_xenses_1522941376_6882.jpg', 'private_tulum_and_xenses_1522942246_7665.jpg', 'private_tulum_and_xenses_1522943415_2418.jpg', 'private_tulum_and_xenses_1522943516_3855.jpg'),
  },
  {
    slug: 'private-rio-secreto', name: 'Private Río Secreto', url: BASE + 'private-rio-secreto', dests: ['rio-secreto', 'cenotes'], guide: 'rio-secreto',
    short: 'Walk and swim through an underground river full of stalactites with a specialized guide, then a regional buffet.',
    days: 'Daily', duration: 'About 4 hours (6 hours with Río Secreto Plus)',
    price: { label: 'per adult', adult: 100.86, kid: 64.66, table: [[1, 275.86], [2, 168.1], [4, 133.62], [6, 118.97], [10, 100.86]] },
    kidsPolicy: ['Minimum age 4.', 'Kids need ID.', 'Maximum recommended weight 120 kg / 250 lb.'],
    pickup: `${ZONES}. Tour times 9 am, 11 am or 1 pm.`,
    stops: [{ name: 'Río Secreto', text: 'Explore the underground river and its rock formations with a specialized guide and equipment.' }],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Entrance, equipment, guide and lockers', 'Light regional buffet with non-alcoholic drinks', 'Tolls'],
    notIncluded: ['Tips', 'Photos inside (sold on site)', 'Extra stops'],
    addOns: ['Río Secreto Plus: dry cave and a light-and-sound show ($20 adult, $10 child)'],
    bring: ['Swimsuit, towel', 'Change of clothes', 'Biodegradable sunscreen and repellent', 'Cash for photos and tips'],
    notes: ['No personal cameras are allowed in the cave.', 'Not recommended for pregnant women, heart problems or serious mobility issues.', VAN],
    photos: img('private_rio_secreto_1523549600_5559.jpg', 'private_rio_secreto_1523549922_2959.jpg', 'private_rio_secreto_1523550129_5183.jpg', 'private_rio_secreto_1523550220_5689.jpg', 'private_rio_secreto_1523550482_4936.jpg'),
  },
  {
    slug: 'private-tulum-rio-secreto', name: 'Private Tulum & Río Secreto', url: BASE + 'private-tulum-rio-secreto', dests: ['tulum', 'rio-secreto', 'cenotes'], guide: 'tulum-ruins-and-beach',
    short: 'About two hours at the Tulum ruins and beach, then two hours swimming through Río Secreto\'s underground river, with a buffet.',
    days: 'Daily', duration: 'Full day · about 2 hours at each stop',
    price: { label: 'per adult', adult: 125, kid: 75.86, table: [[1, 281.9], [2, 178.45], [4, 145.69], [6, 134.48], [10, 125]] },
    kidsPolicy: ['Kids need ID.'],
    pickup: `${ZONES}. Pickup 6:30–10:00 am; 7–8 am suggested. Book your Río Secreto time (9 am, 11 am or 1 pm) in the booking comments.`,
    stops: [
      { name: 'Tulum ruins', text: 'The only Mayan city beside the beach, with a beach stop after.' },
      { name: 'Río Secreto', text: 'Underground river and caverns with a guide, then a regional buffet.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Tolls and entrances', 'Río Secreto equipment, guide and lockers', 'Buffet meal'],
    notIncluded: ['Tips', 'Official guide in Tulum', 'Beer or soda at Río Secreto', 'Federal video fee in Tulum'],
    addOns: ['Isla Blanca: $50 per van'],
    bring: ['Swimsuit, towel, hat', 'Change of clothes', 'Biodegradable sunscreen and repellent', 'Cash'],
    notes: [VAN],
    photos: img('Tulum1.jpg', 'Rio Secreto1.jpg', 'Tulum2.jpg', 'Rio Secreto2.jpg', 'Tulum4.jpg', 'Rio Secreto3.jpg'),
  },
  {
    slug: 'private-snorkel-sea-turtles-akumal', name: 'Private Akumal sea turtle snorkel', url: BASE + 'private-snorkel-sea-turtles-akumal', dests: ['akumal', 'reef'], guide: 'akumal-sea-turtles',
    short: 'Snorkel with wild sea turtles in Akumal Bay, with your own van and a lunch stop nearby.',
    days: 'Daily', duration: 'Half to full day',
    price: { label: 'per adult', adult: 71.55, kid: 51.72, table: [[1, 228.45], [2, 125], [4, 92.24], [6, 81.03], [10, 71.55]] },
    pickup: `${ZONES}. Pickup 7–10 am; 7–8 am suggested.`,
    stops: [
      { name: 'Akumal Bay', text: 'Snorkel with sea turtles (the area is shared with other visitors).' },
      { name: 'Lunch', text: 'The driver can suggest traditional restaurants nearby.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Entrance, tolls and parking', 'Snorkel gear, lockers and showers'],
    notIncluded: ['Lunch', 'Optional snorkel guide ($5 per person)', 'Reef tax ($20 per person, may be charged in cash on the day)', 'Tips'],
    addOns: ['Zipline canopy, 90 min ($36 per person)', 'Gran Cenote ($30 per person)', 'Isla Blanca: $50 per van'],
    bring: ['Biodegradable sunscreen only', 'Swimsuit, towel, hat', 'Change of clothes', 'Cash for the reef tax'],
    notes: [VAN],
    photos: img('Akumal-1.jpg', 'Akumal-2.jpg', 'Akumal-3.jpg', 'Akumal-4.jpg', 'Akumal-5.jpg', 'gakutur1.jpg'),
  },
  {
    slug: 'private-tulum-akumal-sea-turtles-snorkel', name: 'Private Tulum & Akumal sea turtles', url: BASE + 'private-tulum-akumal-sea-turtles-snorkel', dests: ['tulum', 'akumal', 'reef'], guide: 'tulum-ruins-and-beach',
    short: 'Tulum ruins in the morning, then snorkel with sea turtles in Akumal Bay.',
    days: 'Daily', duration: 'Full day',
    price: { label: 'per adult', adult: 100, kid: 78.45, table: [[1, 256.9], [2, 169.83], [4, 120.69], [6, 109.48], [10, 100]] },
    pickup: `${ZONES}. Pickup 6:30–10:00 am; 7–8 am suggested.`,
    stops: [
      { name: 'Tulum ruins', text: 'Hire a guide or explore on your own.' },
      { name: 'Lunch', text: 'The driver can suggest local restaurants.' },
      { name: 'Akumal Bay', text: 'Snorkel with sea turtles.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver', 'Tulum entrance', 'Tolls and parking', 'Snorkel gear, lockers and showers in Akumal'],
    notIncluded: ['Food and drinks', 'Tips', 'Official Tulum guide (about 750 pesos)', 'Snorkel guide ($5)', 'Reef tax (cash on the day)', 'Federal video fee in Tulum'],
    addOns: ['Zipline canopy, 90 min ($36 per person)', 'Isla Blanca: $50 per van'],
    bring: ['Biodegradable sunscreen only', 'Swimsuit, towel, hat, walking shoes', 'Change of clothes', 'Cash'],
    notes: ['The booking page lists the Akumal reef tax as $10 per person; the solo Akumal tour lists $20. Bring cash for either.', VAN],
    photos: img('gakutur1.jpg', 'gakutur2.jpg', 'gtulaku4.jpg', 'gtulaku5.jpg', 'gtulaku6.jpg'),
  },
  {
    slug: 'private-reef-cenote-snorkel', name: 'Private reef & cenote snorkel', url: BASE + 'snorkeling-cenote-reef', dests: ['cenotes', 'reef'], guide: 'cenote-tour',
    short: 'Two kinds of snorkeling in one trip: a crystal-clear cave cenote at Aktun Chen, then the shallow reef at Puerto Morelos.',
    days: 'Daily', duration: 'About 90 min to Aktun Chen, 45 min cenote, about 2 hours at the reef',
    price: { label: 'per adult', adult: 81.9, kid: 50.86, table: [[1, 215.52], [2, 142.24], [4, 107.76], [6, 95.69], [10, 81.9]] },
    kidsPolicy: ['Kids as young as 4 can join.'],
    pickup: `${ZONES}. Pickup 8:00–9:30 am.`,
    stops: [
      { name: 'Aktun Chen cenote', text: 'Walk through a dry cave with stalactites to a clear cenote for a 45-minute snorkel.' },
      { name: 'Puerto Morelos reef', text: 'A short boat ride to shallow, calm reef on the Mesoamerican Barrier Reef.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver and parking', 'Cenote and reef snorkel', 'Snorkel gear and guides'],
    notIncluded: ['Reef tax ($10 per person)', 'Tips', 'Extra stops'],
    bring: ['Biodegradable sunscreen and repellent', 'Swimsuit, towel, hat, walking shoes', 'Change of clothes', 'Cash'],
    notes: ['The van is private; the cenote and reef snorkel are shared with other people (boats seat 10).', 'If the port is closed, you choose a small credit or up to 3 hours in Playa del Carmen.', 'Isla Blanca: $50 per van.', VAN],
    photos: img('Cenote & Reef snorkel1.jpg', 'Cenote & Reef snorkel2.jpg', 'Cenote & Reef snorkel3.jpg', 'Cenote & Reef snorkel4.jpg', 'Cenote & Reef snorkel5.jpg'),
  },
  {
    slug: 'private-cenote-ziplines', name: 'Private cenote snorkel & ziplines', url: BASE + 'private-cenote-ziplines', dests: ['cenotes'], guide: 'cenote-tour',
    short: 'Aktun Chen park: 90 minutes of jungle ziplines (over half a mile) and 90 minutes snorkeling a cave cenote.',
    days: 'Daily', duration: 'About 90 min ride each way, 90 min ziplines, 90 min cenote',
    price: { label: 'per adult', adult: 75.86, kid: 50.86, table: [[1, 254.31], [2, 143.97], [4, 101.72], [6, 88.79], [10, 75.86]] },
    pickup: `${ZONES}. Pickup 8–10 am; 8–9 am suggested.`,
    stops: [
      { name: 'Canopy ziplines', text: 'A circuit over half a mile long above the jungle.' },
      { name: 'Jungle walk', text: 'Paths where you may see wildlife.' },
      { name: 'Cave cenote', text: 'Walk past stalactites into the cave and swim in the clear water.' },
    ],
    included: ['Private air-conditioned van', 'English-speaking driver and parking', '90-min cenote snorkel', '90-min ziplines', 'Gear and guides'],
    notIncluded: ['Food and drinks', 'Tips', 'Dry cave ($20 extra)'],
    addOns: ['Tulum ruins entrance ($37 per person)', 'Isla Blanca: $50 per van'],
    bring: ['Biodegradable sunscreen and repellent', 'Swimsuit, towel, hat, walking shoes, water', 'Change of clothes', 'Cash'],
    notes: [VAN],
    photos: img('Aktun Chen1.jpg', 'Aktun Chen2.jpg', 'Aktun Chen3.jpg', 'Aktun Chen4.jpg', 'Aktun Chen5.jpg'),
  },
  {
    slug: 'private-catamaran-isla-mujeres', name: 'Private catamaran to Isla Mujeres', url: BASE + 'private-catamaran-charter', dests: ['isla-mujeres', 'reef'], guide: 'catamaran-isla-mujeres',
    short: 'Your own catamaran to Isla Mujeres: reef snorkel, swim with nurse sharks, buffet lunch, free time on the island and an open bar.',
    days: 'Daily', duration: 'About 7 hours · check-in 9:30 am, back around 4:30–5 pm',
    price: { label: 'for 1 person', adult: 861.21, note: 'The booking page lists this rate for one adult; the price per adult drops for bigger groups and depends on the boat size.' },
    pickup: 'Leaves from a marina in Cancún. Transport to the marina is not included (a price is emailed after booking).',
    stops: [
      { name: '10:00 am · Set sail', text: 'Leave the port.' },
      { name: '10:45 am · Reef snorkel', text: '45–60 minutes on the reef (optional; you can stay on board).' },
      { name: '12:00 pm · Swim', text: 'Free swimming, or swim with nurse sharks.' },
      { name: '1:00 pm · Isla Mujeres', text: 'Buffet lunch, then explore or shop.' },
      { name: '2:45 pm · Sail back', text: 'Spinnaker sail if the weather allows; back in Cancún around 4:30–5 pm.' },
    ],
    included: ['Open bar for 4 hours (national drinks)', 'Snorkel gear and guide', 'Buffet lunch', 'Free time on the island'],
    notIncluded: ['$20 per person marine park/dock fee, cash at boarding', 'Transport to the marina', 'Tips'],
    bring: ['Biodegradable sunscreen only', 'Swimsuit and clothes for the island', 'Hat'],
    notes: ['Lunch and snorkeling may not be private.', 'Not advised for snorkelers with heart conditions, asthma, poor circulation or high blood pressure.', 'All activities depend on the weather. Boats have restrooms and shade.'],
    photos: img('Catamaran Charter1.jpg', 'Catamaran Charter2.jpg', 'Catamaran Charter3.jpg', 'Catamaran Charter4.jpg', 'Catamaran Charter5.jpg'),
  },
  {
    slug: 'private-xoximilco-dinner-cruise', name: 'Xoximilco Mexican dinner cruise (private transport)', url: BASE + 'private-dinner-cruise-xoximilco', dests: ['xoximilco', 'dinner', 'nightlife'], guide: 'xoximilco-night',
    short: 'A night party on colorful trajinera boats: Mexican dinner, tequila and beer, and live mariachi, with private transport there and back.',
    days: 'Tuesday to Saturday', duration: 'About 3 hours, from around 7:30 pm',
    price: { label: 'per adult', adult: 128.45, kid: 85.34, table: [[1, 239.66], [2, 145.69], [4, 135.34], [6, 131.03], [10, 128.45]] },
    kidsPolicy: ['Ages 5–11 child price; 12+ adult; under 5 free.', 'Kids need ID (a passport copy is fine).'],
    pickup: `${ZONES}. Evening pickup for the 7 pm schedule.`,
    stops: [{ name: 'Xoximilco', text: 'Night cruise on a trajinera with dinner, open bar and live mariachi, bolero and trio music.' }],
    included: ['Private round-trip transport', 'Xoximilco entrance', 'Trajinera cruise', 'Mexican dinner', 'Open bar: tequila, beer, fruit drinks, sodas', 'Live music'],
    notIncluded: ['Tips', 'Photos and souvenirs'],
    addOns: ['Extra pickup fees: Isla Blanca $50, Tulum $50, Akumal $40, Puerto Aventuras $30 per van'],
    bring: ['ID matching the voucher', 'Cash for tips'],
    notes: ['The transport is private but the boat is shared (a private boat needs 17+ people).', VAN],
    photos: img('Xoximilco1.jpg', 'Xoximilco2.jpg', 'Xoximilco3.jpg', 'Xoximilco5.jpg', 'Xoximilco6.jpg'),
  },
  {
    slug: 'private-cancun-city-tour', name: 'Private Cancún city tour: downtown & Market 28', url: BASE + 'downtown', dests: ['downtown'], guide: 'mercado-23-cancun',
    short: 'Four hours downtown with a bilingual driver-guide: Market 28, Plaza Bonita and Avenida Tulum, with tips on where to shop and eat.',
    days: 'Daily, start any hour 7 am–5 pm', duration: '4 hours',
    price: { label: 'for 1 person', adult: 120.69, note: 'The booking page lists this rate for one adult and says the price per adult drops for bigger groups; extra hours are charged per hour.' },
    pickup: 'Hotel lobby pickup and drop-off in Cancún only (Riviera Maya on request).',
    stops: [
      { name: 'Market 28', text: 'Crafts, souvenirs, jewelry, hair braiding and local food.' },
      { name: 'Plaza Bonita', text: 'Small, colorful plaza next to Market 28 with clothes and souvenirs.' },
      { name: 'Avenida Tulum & City Hall', text: 'Downtown\'s main avenue of restaurants, shops and markets.' },
    ],
    included: ['Private air-conditioned van', 'Bilingual driver-guide', 'Hotel pickup and drop-off'],
    notIncluded: ['Food and shopping', 'Extra hours', 'Tips'],
    bring: ['Cash in pesos for the market', 'Comfortable shoes'],
    notes: ['Up to 13 people per van.'],
    photos: img('Market 281.jpg', 'Market 282.jpg', 'Market 283.jpg', 'Market 284.jpg', 'Market 285.jpg'),
  },
  {
    slug: 'kawiil-rooftop-vip-night', name: "K'awiil rooftop VIP night (limo + table)", url: BASE + 'TheKawiilExperience', dests: ['nightlife'], guide: 'coco-bongo-night',
    short: 'Private limo with drinks on board, a VIP table near the DJ at the K\'awiil rooftop with two bottles, and a ride back at 2 am.',
    days: 'Wednesday to Saturday', duration: 'Pickup 6:30–10 pm, return at 2 am',
    price: { label: 'per adult (group of 8, Signature tier)', adult: 94.83, table: [[1, 758.62], [2, 379.31], [4, 189.66], [6, 126.44]], note: 'Premium tier from $113.15 per adult in a group of 8.' },
    pickup: 'Hotel Zone or downtown Cancún only (other areas by quote).',
    stops: [
      { name: 'Limo pickup', text: 'Whiskey, rum, beer and mixers on board.' },
      { name: "K'awiil rooftop", text: 'VIP entrance and a reserved table near the DJ booth with two bottles from your tier.' },
      { name: '2:00 am · Ride back', text: 'Private SUV or van (vans for 7+) back to your hotel.' },
    ],
    included: ['Round-trip private transport', 'Drinks in the limo', 'VIP entrance and reserved table', 'Two bottles with mixers and ice', 'All venue and transport taxes'],
    notIncluded: ['Tips', 'Upgrades beyond your tier', 'Extra stops'],
    bring: ['ID for club entry', 'Smart casual clothes (no beachwear or flip-flops)'],
    notes: ['Fully private experience.', 'No outside drinks.', 'Return time can be changed if requested in advance.'],
    photos: img('signature_tier_1752777110_5616.jpg', 'signature_tier_1752777186_8585.jpg', 'signature_tier_1752777234_4511.jpg', 'reserve_tier_1752778303_4175.jpg'),
  },
  {
    slug: 'bokka-smokehouse-express', name: 'Bokka smokehouse dinner ride', url: BASE + 'bokka-express', dests: ['dinner'],
    short: 'Private round-trip ride to Bokka, a smokehouse in Cancún that also serves steaks, seafood and pasta; you are picked up 2 hours later.',
    days: 'Daily, pickup 1–8 pm', duration: 'Return pickup 2 hours after drop-off',
    price: { label: 'per person (transport only)', adult: 25.86 },
    pickup: 'Hotel pickup in your zone; the return time can be changed.',
    stops: [{ name: 'Bokka smokehouse', text: 'Dinner at the restaurant (food paid there).' }],
    included: ['Private non-stop air-conditioned ride, both ways', 'English-speaking driver'],
    notIncluded: ['Your meal', 'Extra stops'],
    bring: ['Your belongings (check before leaving the van)'],
    notes: ['Smoke-free vehicles.'],
    photos: img('bokkaexpress_1646248456_4847.jpg', 'bokkaexpress_1646249832_8205.jpg'),
  },
];

export const COMMON = {
  tax: 'Prices are in USD before 16% Mexican tax.',
  cancel: 'Cancel at least 48 hours before by email, live chat or WhatsApp; within 24 hours you must call. Refunds usually arrive within 72 hours.',
  seats: 'Free front-facing car seats for kids up to 40 lb on request (max 2, not guaranteed); no boosters.',
  wet: "The driver won't let wet passengers into the van, so bring a change of clothes for water tours.",
  ready: 'Be at your hotel lobby, by the bellman desk, a few minutes before pickup.',
};

// Free guide pages reuse the photos and place details of the closest private tour.
// stops: false = only reuse photos (the private tour's route differs from the guide).
export const GUIDE_PRIMARY: Record<string, { slug: string; stops: boolean }> = {
  'chichen-itza-day-trip': { slug: 'private-chichen-itza', stops: true },
  'catamaran-isla-mujeres': { slug: 'private-catamaran-isla-mujeres', stops: true },
  'isla-mujeres-day-trip': { slug: 'private-catamaran-isla-mujeres', stops: false },
  'xcaret-park': { slug: 'private-xcaret-park', stops: true },
  'xel-ha-park': { slug: 'private-xel-ha-all-inclusive', stops: true },
  'cenote-tour': { slug: 'private-cenote-ziplines', stops: true },
  'tulum-ruins-and-beach': { slug: 'private-tulum-ruins', stops: true },
  'valladolid-and-cenotes': { slug: 'private-ek-balam-ruins', stops: true },
  'akumal-sea-turtles': { slug: 'private-snorkel-sea-turtles-akumal', stops: true },
  'rio-secreto': { slug: 'private-rio-secreto', stops: true },
  'coba-ruins': { slug: 'private-coba-ruins', stops: true },
  'xenses-park': { slug: 'private-xenses-park', stops: true },
  'xoximilco-night': { slug: 'private-xoximilco-dinner-cruise', stops: false },
};
// Lines about the place itself (hours, rules, fees), not about the van or booking.
const BOOKING_ONLY = /\bvan\b|private|Playa del Carmen stop|park extras|voucher|Max 13|booking page|Isla Blanca|Best (for|from)|driver|hotels|Return time|port is closed|boats seat|Fully private|transport is private|lobby/i;
export const placeFacts = (t: PrivateTour) => ({
  notes: t.notes.filter((n) => !BOOKING_ONLY.test(n)),
  bring: t.bring.filter((n) => !BOOKING_ONLY.test(n)),
  kids: (t.kidsPolicy ?? []).filter((n) => !BOOKING_ONLY.test(n)),
  fees: t.notIncluded.filter((n) => /fee|tax|tram|guide|rent|extra|\$|pesos/i.test(n) && !/Tips|Food and drinks|Extra stops|Isla Blanca|Transport/i.test(n) && !BOOKING_ONLY.test(n)),
});

export const privateBySlug = (s: string) => PRIVATE_TOURS.find((t) => t.slug === s);
export const privateForDests = (dests: Dest[], exclude?: string) => PRIVATE_TOURS.filter((t) => t.slug !== exclude && t.dests.some((d) => dests.includes(d)));
export const perPerson2 = (t: PrivateTour) => t.price.table?.find(([n]) => n === 2)?.[1];

// One photo for a tour guide page or card: our own photo, then Esteban's video thumbnail,
// then the matching private tour's photo, then any private tour to the same place.
export const tourPhoto = (t: { slug: string; photo?: string; reviewed?: { videoId?: string } }): string | undefined => {
  if (t.photo) return t.photo;
  if (t.reviewed?.videoId) return `https://i.ytimg.com/vi/${t.reviewed.videoId}/hqdefault.jpg`;
  const p = GUIDE_PRIMARY[t.slug] && privateBySlug(GUIDE_PRIMARY[t.slug].slug);
  if (p?.photos[0]) return p.photos[0];
  return privateForDests(GUIDE_DESTS[t.slug] ?? [])[0]?.photos[0];
};
