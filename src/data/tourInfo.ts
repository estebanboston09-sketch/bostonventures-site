// Extra, researched info for each tour guide page (src/data/tours.ts).
// Ratings and review themes come from each place's TripAdvisor page, checked on the date in `checked`.
// Review themes are summarized in our own words, never copied. Leave out anything you can't confirm.
// Prices are deliberately left out (they change constantly); fees are only "about" figures travelers reported.

export interface TourRating { site: 'TripAdvisor' | 'Google'; label: string; score: number; count: number; url: string }
export interface TourInfo {
  checked: string; // YYYY-MM
  ratings?: TourRating[];
  timeNeeded?: string;
  hours?: string;
  love?: string[]; // what travelers love
  watch?: string[]; // common complaints
  tips?: string[]; // practical tips from reviews
  bring?: string[];
}

const TA = 'https://www.tripadvisor.com/';
const ta = (label: string, score: number, count: number, path: string): TourRating => ({ site: 'TripAdvisor', label, score, count, url: TA + path });

export const TOUR_INFO: Record<string, TourInfo> = {
  'chichen-itza-day-trip': {
    checked: '2026-11',
    ratings: [ta('Chichén Itzá', 4.6, 26814, 'Attraction_Review-g150807-d153407-Reviews-Chichen_Itza_Yucatan-Cancun_Yucatan_Peninsula.html')],
    timeNeeded: '2–3 hours at the site, plus about 2.5–3 hours each way from Cancún',
    hours: 'Listed as 8:00 a.m. to 4:30 p.m.',
    love: ['The sheer size and history of the site, especially El Castillo, which most people say is more impressive in person', 'Quieter corners like the Temple of the Warriors and the Sacred Cenote', 'Good guides who bring the history to life', 'Well-kept grounds and a modern visitor center'],
    watch: ['Entry fees have gone up a lot', 'Crowds build fast from mid-morning', 'Lots of persistent vendors along the paths', 'Very little shade and serious heat', 'Some guides lean on legends more than history'],
    tips: ['Arrive at opening: it is cooler and the tour buses arrive mid-morning', 'You can no longer climb the pyramids', 'Food, drones, pets and large bags are not allowed inside', 'Bargain with vendors, since first prices are high', 'If you hire a guide at the gate, agree on the price first', 'Paths are mostly crushed stone with gentle slopes, so it is manageable for most strollers and wheelchairs'],
    bring: ['Water', 'A hat with a brim', 'Sunscreen', 'Comfortable walking shoes'],
  },
  'isla-mujeres-day-trip': {
    checked: '2026-11',
    ratings: [ta('Playa Norte, Isla Mujeres', 4.6, 8353, 'Attraction_Review-g150810-d543150-Reviews-Playa_Norte-Isla_Mujeres_Yucatan_Peninsula.html')],
    timeNeeded: 'A full day; the ferry from Cancún is short',
    love: ['Clear, calm, shallow water that stays shallow far from shore, great for kids', 'Soft white sand and palm trees', 'A free public section next to the paid beach clubs', 'Sunsets and a small, walkable island'],
    watch: ['Loud music from tour boats and beach bars, especially on busy weekends', 'Crowds later in the day', 'Most loungers belong to beach clubs that charge', 'Food and drinks are pricey'],
    tips: ['Get to Playa Norte before about 10 a.m. for a quiet beach', 'Walk away from the busiest clubs for more space', 'Some beach clubs waive the lounger fee if you eat or drink there', 'A golf cart is the easiest way to see the rest of the island'],
    bring: ['Sunscreen (reef-safe)', 'Cash for small vendors'],
  },
  'xcaret-park': {
    checked: '2026-11',
    ratings: [ta('Xcaret', 4.4, 50237, 'Attraction_Review-g150812-d152777-Reviews-Xcaret-Playa_del_Carmen_Yucatan_Peninsula.html')],
    timeNeeded: 'A full day, including the evening show',
    love: ['The underground rivers', 'The evening show, Xcaret México Espectacular', 'Animals: sea turtles, butterflies, birds and the aquarium', 'Beaches, scenery and how clean it is'],
    watch: ['High prices, especially extras like dolphin swims and photo packages', 'Getting food and drinks over a long day if your ticket has no meals', 'Some activities close in bad weather', 'Lots of walking'],
    tips: ['Buying online in advance is cheaper, with bigger discounts about three weeks out', 'Arrive at opening and save seats for the night show early', 'The Plus ticket adds lunch and a locker', 'Kids 4 and under go free; ages 5–11 pay a kids price', 'Most of the park works for strollers and wheelchairs'],
    bring: ['Shoes that work in and out of water', 'Reef-safe sunscreen (reviewers say it avoids fines)', 'A towel and a cover-up', 'A waterproof phone case'],
  },
  'xel-ha-park': {
    checked: '2026-11',
    ratings: [ta('Xel-Há Park', 4.5, 20073, 'Attraction_Review-g12900715-d275031-Reviews-Xel_Ha_Park_by_Xcaret-Solidaridad_Yucatan_Peninsula.html')],
    timeNeeded: 'A full day',
    love: ['A beautiful natural inlet with a river float through the mangroves', 'Lots to do for every age, from the lazy river to the lighthouse slide', 'Good food and drinks on the all-inclusive ticket', 'Crowds feel manageable, especially in the morning'],
    watch: ['The ticket is pricey and some activities cost extra', 'Water is not always clear, and the sea life can feel less wild than expected', 'Dolphin and captive-animal experiences bother some visitors', 'Some steps into the water are hard for people with limited mobility'],
    tips: ['Booking about a week ahead is cheaper, three weeks ahead cheaper still', 'Speedboat, zip-bike and photo packages are extras', 'Towels and lockers are included', 'Outside food and drinks are not allowed; refill a bottle at the water fountains', 'Wheelchairs can be rented at the ticket office'],
    bring: ['Swimsuit', 'Biodegradable sunscreen', 'Water shoes', 'A hat and sunglasses', 'A waterproof phone case'],
  },
  'xplor-park': {
    checked: '2026-11',
    ratings: [ta('Xplor Park', 4.7, 19673, 'Attraction_Review-g150812-d4882791-Reviews-Xplor_Park_by_Xcaret-Playa_del_Carmen_Yucatan_Peninsula.html')],
    timeNeeded: 'About 6 hours; most people make a full day of it',
    hours: 'Listed as Monday to Saturday, 9:00 a.m. to 5:00 p.m. (closed Sunday)',
    love: ['The ziplines, amphibious vehicles and underground rafting and swimming', 'Caves and cenotes', 'An all-you-can-eat buffet with allergen labels', 'Friendly staff and a strong sense of safety'],
    watch: ['Very physical: lots of stairs and walking', 'Expensive, and the photo package adds more', 'Long waits for the big water slide at times', 'Not enough time to do everything in one day'],
    tips: ['Arrive at opening and do the ziplines first, before lines build', 'The big slide needs an even number of riders (2 or 4)', 'Check height limits for kids before you go', 'Lockers and changing rooms are included'],
    bring: ['Closed water shoes (flip-flops are not allowed on some activities)', 'Swimsuit'],
  },
  'tulum-ruins-and-beach': {
    checked: '2026-11',
    ratings: [ta('Tulum archaeological site', 4.5, 30612, 'Attraction_Review-g150813-d153186-Reviews-Tulum-Tulum_Yucatan_Peninsula.html')],
    timeNeeded: '1–2 hours at the ruins',
    hours: 'Listed as 8:00 a.m. to 5:00 p.m.',
    love: ['Ruins on a cliff over the Caribbean: the views are the star', 'Compact and easy to see without a guide (there are signs)', 'Good guides if you want the history', 'Clean facilities'],
    watch: ['Pushy vendors and unofficial parking touts flagging cars down', 'Fake or overpriced tickets sold outside the official window', 'Very little shade at midday', 'The beach below the ruins is sometimes closed for seaweed'],
    tips: ['Go early in the morning or late afternoon, before or after the tour buses', 'Buy tickets only at the official window; guides at the entrance are optional', 'Follow the signs to the official parking, not the people waving flags', 'Single-use plastic bottles and bags are banned, and bags may be checked'],
    bring: ['A sun hat and sunscreen', 'A reusable water bottle', 'Shoes you don\'t mind getting muddy after rain'],
  },
  'holbox-day-trip': {
    checked: '2026-11',
    ratings: [ta('Isla Holbox', 4.0, 1222, 'Attraction_Review-g616319-d14049683-Reviews-Isla_Holbox-Holbox_Island_Yucatan_Peninsula.html')],
    timeNeeded: 'Best as an overnight; a day trip is mostly travel',
    love: ['Wide beaches with warm water', 'Sandy streets with no cars, just golf carts and bikes', 'Sunsets and laid-back open-air restaurants', 'Whale shark swims in season'],
    watch: ['High prices for food and drinks', 'Few places with air conditioning', 'Standing water on the sandy roads after rain, and some sargassum', 'Water clarity varies, and there are mosquitoes'],
    tips: ['Ferries from Chiquilá run about every 30 minutes', 'Bring plenty of pesos', 'Bioluminescence is best on new-moon nights in summer'],
    bring: ['Cash in pesos', 'Insect repellent', 'Sunscreen'],
  },
  'valladolid-and-cenotes': {
    checked: '2026-11',
    ratings: [ta('Ek Balam ruins (near Valladolid)', 4.7, 4221, 'Attraction_Review-g2093488-d3518917-Reviews-Ek_Balam-Ek_Balam_Village_Yucatan_Peninsula.html')],
    timeNeeded: 'A full day; Ek Balam itself takes 60–90 minutes',
    love: ['Ek Balam is much quieter than Chichén Itzá', 'You can still climb the Acropolis for a view over the jungle', 'Very well-preserved carvings near the top', 'A cenote right next to the site'],
    watch: ['Smaller than the big-name sites', 'The steep steps have no handrail', 'Separate fees for parking, entry and the cenote'],
    tips: ['Bring cash for tickets', 'Ignore people on the access road who wave you over to "check in"; go to the official parking', 'There are signs in English and Spanish if you skip the guide'],
    bring: ['Cash in pesos', 'Water', 'Shoes with grip for the climb'],
  },
  'musa-underwater-museum': {
    checked: '2026-11',
    ratings: [ta('MUSA underwater museum', 4.2, 839, 'Attraction_Review-g1575485-d2304581-Reviews-Museo_Subacuatico_de_Arte-Quintana_Roo_Yucatan_Peninsula.html')],
    timeNeeded: 'About 3 hours with the boat ride',
    love: ['Striking sculptures with coral growing on them', 'Clear water and lots of fish', 'Easy snorkeling, even for weak swimmers, with attentive guides', 'A scenic boat ride'],
    watch: ['No signs explaining the sculptures', 'Glass-bottom boat tours feel rushed', 'Some people only see a few statues', 'Confusing bookings through some resellers, and lost fees on weather cancellations'],
    tips: ['The main sculptures sit about 30 feet down, so certified divers see the most; snorkelers see less detail', 'Check the weather cancellation policy before you pay', 'Book with the operator or a well-reviewed seller and keep your confirmation'],
  },
  'crococun-zoo': {
    checked: '2026-11',
    ratings: [ta('Croco Cun Zoo', 4.7, 2633, 'Attraction_Review-g240327-d669778-Reviews-Croco_Cun_Zoo-Puerto_Morelos_Yucatan_Peninsula.html')],
    timeNeeded: 'About 1–1.5 hours with a guide',
    love: ['Hands-on: you can hold and feed many of the animals', 'Excellent, patient guides', 'A rescue focus', 'Great with young kids'],
    watch: ['Some feel the entry fee is high for the size', 'Mosquitoes'],
    tips: ['Go in the morning when it is cooler and quieter', 'Animal food is sold separately', 'There is a small café and restaurant on site'],
    bring: ['Insect repellent', 'Comfortable shoes'],
  },
  'mercado-23-cancun': {
    checked: '2026-11',
    ratings: [ta('Mercado 23', 3.9, 302, 'Attraction_Review-g150807-d504535-Reviews-Mercado_23-Cancun_Yucatan_Peninsula.html')],
    timeNeeded: '1–2 hours',
    hours: 'Listed as 6:00 a.m. to 10:00 p.m.',
    love: ['A real local market, not a tourist trap', 'Cheap, tasty comida corrida and street food', 'Fresh tropical fruit, cheese and spices', 'Vendors don\'t chase you'],
    watch: ['Little English spoken', 'Smaller and simpler than Mercado 28', 'Raw meat and fish stalls aren\'t for everyone', 'Paid restrooms'],
    tips: ['Hotel Zone buses R-1 and R-2 get you close; ask for "Mercado 23"', 'Negotiate on souvenirs and compare stalls', 'Bring pesos rather than dollars'],
    bring: ['Cash in pesos', 'A few Spanish phrases'],
  },
  'coco-bongo-night': {
    checked: '2026-11',
    ratings: [ta('Coco Bongo Cancún', 4.2, 19497, 'Attraction_Review-g150807-d153192-Reviews-Coco_Bongo_Cancun-Cancun_Yucatan_Peninsula.html')],
    timeNeeded: 'A long night (the show and party run for hours)',
    love: ['A real show: acrobats, impersonators, lights and effects', 'Music that keeps people dancing', 'Open bar included with the ticket'],
    watch: ['Expensive, and the drinks are not premium', 'Very crowded; standing areas can block your view', 'Long, hot lines to get in', 'Some reports of harassment and pushy photo sales'],
    tips: ['Front-row or seated tickets matter if you want to see the show', 'Arrive early even with a "Gold" ticket', 'Eat before you go'],
    bring: ['A card to pay for extras inside'],
  },
  'whale-shark-tour-cancun': {
    checked: '2026-11',
    timeNeeded: 'Most of the day: about 1 hour by boat each way, plus your time in the water',
    tips: ['Book a small or semi-private group: only two people swim at a time, so fewer people means more time with the sharks', 'Take seasickness medicine before you board if you are prone to it', 'The rules are enforced: no touching, keep 2–3 meters away, always swim with your guide'],
    bring: ['Biodegradable sunscreen, or a guard that covers your face (regular sunscreen is not allowed)', 'Seasickness medicine', 'A towel and a change of clothes'],
  },
  // New tours
  'akumal-sea-turtles': {
    checked: '2026-11',
    ratings: [ta('Akumal Beach', 4.4, 15605, 'Attraction_Review-g499445-d153287-Reviews-Akumal_Beach-Akumal_Tulum_Yucatan_Peninsula.html')],
    timeNeeded: 'About 1–1.5 hours in the water, half a day with the drive',
    love: ['Swimming next to wild sea turtles', 'Calm, clear water that works for families', 'Knowledgeable guides', 'Lockers, restrooms and food on the beach'],
    watch: ['Busy and commercial, with lots of tour sellers', 'Tours and parking feel pricey', 'Some pushy or misleading sellers', 'Water can get cloudy later in the day; sargassum some months'],
    tips: ['The turtle area needs a guide, and life vests are required on guided snorkels', 'There is a reef fee of about 100 pesos per person, plus parking', 'Go early for clearer water and fewer people', 'Confirm exactly what is included before you pay anyone on the beach'],
    bring: ['Reef-safe sunscreen (or a rash guard instead)', 'Cash in pesos', 'A towel'],
  },
  'rio-secreto': {
    checked: '2026-11',
    ratings: [ta('Río Secreto', 4.7, 9935, 'Attraction_Review-g150812-d1075137-Reviews-Rio_Secreto-Playa_del_Carmen_Yucatan_Peninsula.html')],
    timeNeeded: 'About 3.5 hours for the classic tour; 5–6 hours for the "Plus" tours',
    love: ['A spectacular underground river cave', 'Excellent guides', 'Small groups of about 10–12 with all the gear provided', 'A good buffet afterwards'],
    watch: ['No phones or cameras inside, and the photo packages are expensive', 'A long, bumpy access road', 'Uneven ground, water crossings and some swimming: not for limited mobility'],
    tips: ['You don\'t need to be a strong swimmer: a life vest is provided', 'Wetsuit, helmet, headlamp, water shoes and lockers are included', 'The water is about 69–75°F (21–24°C)', 'Arrive about 15 minutes before your time slot'],
    bring: ['Swimsuit', 'A change of clothes', 'Your own water shoes if you prefer'],
  },
  'coba-ruins': {
    checked: '2026-11',
    ratings: [ta('Cobá archaeological zone', 4.7, 8625, 'Attraction_Review-g499447-d152724-Reviews-or10-Zona_Arqueologica_de_Coba-Coba_Yucatan_Peninsula.html')],
    timeNeeded: '2–3 hours, or half a day',
    hours: 'Listed as 8:00 a.m. to 5:00 p.m.',
    love: ['Ruins hidden in real jungle, less restored and less crowded', 'Riding a bike or bike-taxi between the groups of ruins', 'Local guides with good stories', 'Shade along most of the paths'],
    watch: ['Separate fees for parking and entry', 'Restoration work and closed areas', 'Few signs', 'Heat and mosquitoes'],
    tips: ['Rent a bike or take a tricycle taxi: the big pyramid is far from the entrance', 'Climbing Nohoch Mul has been opened and closed over the years, so check before you go', 'Go early to beat the heat', 'Bring cash for the fees'],
    bring: ['Insect repellent', 'Water', 'Light clothes', 'Cash in pesos'],
  },
  'xenses-park': {
    checked: '2026-11',
    ratings: [ta('Xenses Park', 4.5, 2064, 'AttractionProductReview-g150812-d18911476-XENSES_Admission_Official_Product-Playa_del_Carmen_Yucatan_Peninsula.html')],
    timeNeeded: 'Half a day (about 4–6 hours)',
    love: ['Unique, mind-bending illusions like the upside-down town', 'The salt river and cave float', 'Fun for families with kids', 'Clean and well kept'],
    watch: ['Many attractions are built for photos, so it feels flat without the photo pack or your phone', 'Lines for the sensory tunnel and slide', 'Signage can be confusing', 'Some transport complaints'],
    tips: ['Buying about a week ahead is cheaper', 'It pairs well with a half day somewhere else'],
  },
  'xoximilco-night': {
    checked: '2026-11',
    ratings: [ta('Xoximilco Cancún', 4.6, 3322, 'Attraction_Review-g150807-d5892254-Reviews-or40-Xoximilco_Cancun_by_Xcaret-Cancun_Yucatan_Peninsula.html')],
    timeNeeded: 'About 4–5 hours in the evening',
    love: ['A Mexican fiesta on colorful boats with live bands along the canals', 'Fun hosts who get everyone dancing', 'Dinner and drinks included'],
    watch: ['It is a party with lots of tequila, so it is not for everyone', 'Food is hit or miss, and limited for vegetarians', 'Mosquitoes', 'Hot and humid'],
    tips: ['Tell them about dietary needs when you book', 'Go ready to dance and sing along'],
    bring: ['Insect repellent', 'Light clothes'],
  },
  'isla-contoy': {
    checked: '2026-11',
    ratings: [ta('Isla Contoy National Park', 4.7, 133, 'Attraction_Review-g5482638-d12666917-Reviews-Isla_Contoy_National_Park-Isla_Contoy_Yucatan_Peninsula.html')],
    timeNeeded: 'A full day, usually combined with Isla Mujeres',
    love: ['A protected national park island with a quiet, unspoiled beach', 'Far fewer people than Isla Mujeres'],
    watch: ['Pricier than a regular Isla Mujeres trip', 'Quality varies a lot between tour companies', 'Strict rules on the island limit what you can do'],
    tips: ['Visitor numbers are capped each day, so book ahead', 'Pick a well-reviewed operator: ratings for different Contoy tours range from poor to excellent'],
    bring: ['Sunscreen', 'A hat', 'A towel'],
  },
  'puerto-morelos-reef-snorkel': {
    checked: '2026-11',
    timeNeeded: 'About 2 hours on the water, half a day with the drive',
    love: ['Real coral reef just a short boat ride from the beach', 'Shallow water (around 12 feet at the deepest)', 'Lots of fish, rays and sometimes nurse sharks'],
    watch: ['Visibility varies; some days the water is murky'],
    tips: ['There is a small national park fee, usually paid in cash'],
    bring: ['Reef-safe sunscreen', 'A towel', 'Cash for the park fee'],
  },
};

// Neutral, non-factual advice shown on every tour page, picked by interest.
export const BEFORE_YOU_BOOK: Record<string, string[]> = {
  'sea-life': ['Ask what happens if the boat is cancelled for weather (refund or new date)', 'Use reef-safe sunscreen or a rash guard', 'Ask whether park or reef fees are included'],
  'theme-parks': ['Buy online ahead of time: it is usually cheaper than at the gate', 'Check which activities cost extra before you choose a ticket', 'Get there at opening'],
  ruins: ['Ask how long you get at the site itself, not just the total trip time', 'Check whether entry fees are included', 'Bring cash for parking, guides or extra fees'],
  cenotes: ['Expect to shower before swimming and to skip sunscreen in the water', 'Life vests are usually provided; ask if you are a weak swimmer'],
  party: ['Check what drinks and food are actually included', 'Plan your ride back to the hotel'],
};
