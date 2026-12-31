# BostonVentures SEO plan: one new guide per night

Site: https://bostonventurestravel.com. It is a guide in **English** for American and Canadian tourists (mostly aged 35–54), written in Esteban's voice as a local in Cancún.

The nightly scheduled task writes **one guide per night**. Each guide goes to its own branch, and Esteban approves it before it goes live. Pushing to `main` publishes the live site, so never push a guide straight to `main`.

## Method (follow every time)

1. **Pick tonight's guide.** Use the first row of the list below whose file `src/content/guides/<slug>.md` does not exist on `main` yet.
   - If a branch `guia/<slug>` for an earlier guide exists and was never merged, do **not** start a new one. Remind Esteban that the draft is still waiting for his OK, and send its screenshot again.
2. **Research.**
   - Use WebSearch for the target search, and read what the top results cover.
   - Open (WebFetch) every source a number, price, rule or date comes from. Prefer official sources: government, the airport, the operator's own website.
   - **Never invent** prices, laws, statistics, schedules or hotel facts. If you can't confirm something, leave it out or say "check before you go".
3. **Use Esteban's own material first.**
   - Read the hotel files in `src/content/hotels/` and the tours in `src/data/tours.ts`.
   - Quote or summarize his real verdicts and scores where they fit, and link those pages. They are the site's edge over other travel sites.
   - Never make up a personal experience he didn't have. "I" statements must come from his reviews and videos.
4. **Write `src/content/guides/<slug>.md`** using the frontmatter schema in `src/content.config.ts`:
   - **`title`:** leads with the search phrase. Plain and specific, with no clickbait.
   - **`shortAnswer`:** 2–3 sentences that fully answer the search. A reader who stops here should have the answer.
   - **Body:** 700–1,300 words. Use `##` sections a reader can scan (each becomes a jump link). Use short paragraphs, real numbers with "as of <month year>", and practical local tips.
   - **`faqs`:** 3–5 real questions people ask (check Google's "People also ask").
   - **Links:** `relatedHotels` and `relatedTours` take the slugs of existing pages only. Inside the text, link to at least 2 other pages on the site.
   - **`affiliates`:** add `transfers` and/or `esim` only where they genuinely help the reader (airport, getting around, arriving).
   - **`sources`:** every page you opened that a fact came from.
   - **`updated`:** the current month, e.g. `2026-11`.
5. **Build and check.**
   - Run `npm run build`; it must pass. The schema rejects missing fields.
   - Serve `dist/` and check the page with Playwright at 390 px and 1280 px wide: no sideways scrolling, and the short answer and FAQs show.
6. **Commit on a new branch `guia/<slug>`** and push only that branch.

## Quality checklist (all must be true before sending to Esteban)
- [ ] It answers the search better than the current top result, in fewer words.
- [ ] Every number, price or rule has a source in `sources` that was actually opened.
- [ ] Nothing is copied or closely paraphrased from another site. Guides never quote or summarize TripAdvisor or Google reviews (hotel pages have their own labelled "What other travelers say" box, see below).
- [ ] It sounds like Esteban: first person, direct, honest, no hype words ("stunning", "paradise", "hidden gem").
- [ ] It links to at least 2 existing pages (hotels, tours, tools or guides).
- [ ] No photos from other websites.
- [ ] It is not a near-copy of an existing guide. Each guide answers a different question.

## Guide list (in order)

| # | Slug | Target search | Category |
|---|------|---------------|----------|
| 1 | cancun-airport-to-hotel-zone | how to get from cancun airport to hotel zone | arrival |
| 2 | best-esim-for-mexico | best esim for mexico travel | arrival |
| 3 | is-cancun-safe | is cancun safe | safety |
| 4 | hotel-zone-vs-downtown-cancun | hotel zone vs downtown cancun | areas |
| 5 | cancun-sargassum-season | cancun sargassum season | seasons |
| 6 | cancun-vs-playa-del-carmen-vs-tulum | cancun vs playa del carmen vs tulum | areas |
| 7 | cheapest-all-inclusive-cancun | cheapest all inclusive cancun | hotels |
| 8 | best-all-inclusive-cancun-for-families | best all inclusive cancun for families | hotels |
| 9 | best-adults-only-all-inclusive-cancun | best adults only all inclusive cancun | hotels |
| 10 | pesos-or-dollars-in-cancun | should i use pesos or dollars in cancun | money |
| 11 | tipping-in-cancun | how much to tip in cancun | money |
| 12 | best-time-to-visit-cancun | best time to visit cancun | seasons |
| 13 | cancun-hurricane-season | cancun hurricane season | seasons |
| 14 | chichen-itza-from-cancun | chichen itza from cancun | day-trips |
| 14a | mexico-hotels-birth-certificate-kids | do i need a birth certificate for my child in mexico hotels | planning |
| 14b | cancun-tourist-tax-visitax | cancun tourist tax visitax | arrival |
| 15 | isla-mujeres-from-cancun | isla mujeres day trip from cancun | day-trips |
| 16 | xcaret-vs-xel-ha-vs-xplor | xcaret vs xel ha vs xplor | day-trips |
| 17 | cenotes-near-cancun | best cenotes near cancun | day-trips |
| 18 | whale-shark-season-cancun | whale shark season cancun | seasons |
| 20 | uber-and-taxis-in-cancun | is there uber in cancun | arrival |
| 21 | can-you-drink-the-water-in-cancun | can you drink the water in cancun | safety |
| 22 | cancun-airport-timeshare-scam | cancun airport timeshare scam | safety |
| 23 | renting-a-car-in-cancun | renting a car in cancun | planning |
| 24 | what-to-pack-for-cancun | what to pack for cancun | planning |
| 25 | cancun-with-kids | cancun with kids | planning |
| 26 | local-food-to-try-in-cancun | local food to try in cancun | food — published 2026-12-25 (drafted 2026-12-21) (no current street-food prices found; only Esteban's Nov 2023 Mercado 23 prices, labelled) |
| 27 | cancun-nightlife | cancun nightlife guide | planning — published 2026-12-26 (drafted 2026-12-25) |
| 28 | holbox-from-cancun | holbox from cancun | day-trips — published 2026-12-29 (drafted 2026-12-26) |
| 29 | cozumel-from-cancun | cozumel day trip from cancun | day-trips — published 2026-12-30 (drafted 2026-12-29) |
| 30 | cancun-weather-by-month | cancun weather by month | seasons — published 2026-12-31 (drafted 2026-12-30) |

### Next 2 guides (Esteban asked Dec 9, 2026): do 14a and 14b tonight, one after the other, both on their own guia/ branch for his OK

**14a: New Mexico rule: hotels can ask for your child's birth certificate.** Many travelers in Facebook groups say they haven't heard of it, so lead with "check this before you fly".
- Facts to verify again and cite: the decree published in the Diario Oficial on Nov 13, 2026 amended Article 58 of the Ley General de Turismo (new sections X Bis and X Ter); in force Nov 14, 2026; applies to all tourism providers in Mexico (hotels, rentals, tours); providers must ask for documents proving the relationship, parental authority, guardianship or custody, and can refuse service if missing. The Government of Canada added it to its Mexico travel advice on Nov 18, 2026.
- Real hotel examples (cite each): Hard Rock Hotel Cancún (PAM Hotels) policy page; Hotel NYX Cancún and Hotel Xcaret México (a parents' letter alone is not enough) as reported by Travel Noire.
- A checklist by situation: both parents; one parent (child's birth certificate + consent letter from the other parent + copy of their ID); grandparents or other relatives; different surnames; Mexican kids (acta de nacimiento + CURP). Tell readers to email their hotel before the trip and ask what they accept.
- Sources to start from: travelmarketreport.com (Nov 16, 2026), travelnoire.com/mexico-hotel-check-in-law-grandparents, visasnews.com, hotel.hardrock.com/cancun/the-code-ecpat.aspx, travelerstoday.com (Nov 20, 2026). Link /cancun-with-kids style pages and /tools/hotel-match.

**14b: Visitax, the Quintana Roo tourist fee.** Esteban lives in Cancún and his view is: it's a local fee that is barely enforced, most tourists don't pay it, nothing happens to them, and it has only brought bad reviews. Write the guide around that, in his voice, while keeping every claim true:
- Open with the plain answer: it's a Quintana Roo state fee (about 293 MXN, check visitax.gob.mx that night), not a federal or immigration fee; it is not part of your flight or hotel price.
- Esteban's local take, in first person and clearly his opinion: "I live in Cancún. Enforcement has always been patchy, most visitors never pay it, and I've never heard of anyone being fined, arrested or stopped from flying for it. It has mostly brought the state bad reviews." Back the facts with sources: the state collects only a small part of what it could (rivieramayanews.mx), outlets admit enforcement is inconsistent and penalties have never been clearly announced (openjaw.com Apr 2024, travelmexicosolo.com), Travel Off Path reports no arrests or fines at the gate.
- What can realistically happen: in 2026 some travelers were asked by uniformed staff before airport security to show payment, and were asked to pay it on the spot (thecancunsun.com, traveloffpath.com). So say: if you decide not to pay ahead, the worst reported case is paying it at the airport; keep a few minutes spare.
- Do NOT write that it's illegal to charge it, that it's a scam, or that "they can't force you": the state law makes it mandatory, and the official portal says so. Say "the fee is real; the enforcement is weak" instead.
- The scams ARE real: copycat sites and airport middlemen charging 2–3x. If you pay, use only visitax.gob.mx and keep the QR.
- The future: in Nov 2026 Gov. Mara Lezama said in-person collection at the airport should go ("lo que genera una mala experiencia, hay que quitarlo") and move online; calls to scrap it entirely have grown. Add an "Update" line to change if it is removed.
- Sources to start from: paxnews.com, grupoanimal.mx (Nov 13, 2026), travelmarketreport.com, rivieramayanews.mx, openjaw.com, thecancunsun.com, traveloffpath.com.

When the list runs out, pick the next question tourists search that no guide answers yet. Check Google's "People also ask" and autocomplete for "cancun …", and add the row here in the same commit.

## After Esteban approves
Merge `guia/<slug>` into `main` and push. The site deploys automatically and the sitemap updates itself. Then send him the live link, `https://bostonventurestravel.com/guides/<slug>`, and remind him to request indexing in Google Search Console (URL inspection → **Request indexing**).


## Hotels Esteban reviewed on video (Esteban, 2026-12-17)
When a hotel gets a new video review, write the page body from the video's own transcript, not a short summary: keep the `## Category — score` headings, and under each one cover everything he says (what's in the room, each restaurant by name, each pool, prices he mentions, tips, complaints), with bold lead-ins, in his first-person voice, so someone who only reads gets the full review. End with `## Would I recommend it?`. Never add facts he didn't say (no invented restaurant names or prices). Don't name the transfer company; it's only "the company I use for transfers". The 8 existing reviews were rewritten this way on 2026-12-17 (about 400 to 1,250 words each).

## Hotel details: restaurants & kids (20 existing hotels per night, after new hotels; Esteban asked 2026-12-21)
Visitors ask about restaurant menus, teen clubs and kids' clubs, so fill these from the hotel's **official website** (booking sites only to cross-check):
- `dining[]`: for each restaurant/bar keep `name` and set a real `type` (cuisine, e.g. "Italian à la carte", never just "Restaurant"), plus when listed: `meals` ("Dinner only"), `hours`, `reservation` ("Book in the app the day before", "No reservation"), `dressCode` ("Long pants for men"), and `menuUrl` only if the hotel itself publishes the menu. Set `diningChecked: "YYYY-MM"`.
- `kidsInfo` (skip adults-only hotels): `club`, `ages`, `hours`, `teens`, `waterPark`, `kidsPool`, `babysitting` (with price if listed), `notes[]`, `checked: "YYYY-MM"`.
- Never guess: leave a field out if the official site doesn't say it. Don't copy text; write it in our own words.
- Order (most-viewed first, from PostHog Dec 2026): dreams-riviera-cancun-resort-and-spa, breathless-riviera-cancun, atelier-playa-mujeres, hotel-xcaret-arte, haven-riviera-cancun, iberostar-selection-riviera-cancun, hilton-cancun-mar-caribe, paradisus-cancun, barcelo-maya-riviera, majestic-elegance-costa-mujeres, dreams-sapphire-resort-and-spa, excellence-playa-mujeres, grand-fiesta-americana-coral-beach, hyatt-zilara-cancun, riu-caribe, riu-palace-las-americas, occidental-costa-cancun, riu-cancun, villa-del-palmar-cancun, hyatt-vivid-grand-island, royalton-chic-cancun, wyndham-garden-cancun-downtown, hyatt-vivid-cancun, royalton-reserve-paraiso-de-la-bonita, hard-rock-hotel-cancun, grand-oasis-cancun, finest-playa-mujeres, ava-resort-cancun, privilege-aluxes-isla-mujeres, marriott-cancun-all-inclusive, hard-rock-hotel-riviera-maya, gr-solaris-caribe, hotel-xcaret-mexico, iberostar-selection-cancun, grand-palladium-costa-mujeres, fiesta-americana-condesa-cancun, amare-cancun, paradisus-playa-del-carmen, riu-latino, riu-palace-kukulkan; then every other hotel, largest first.
- Removed 2026-12-29: `cabanas-la-luna-tulum` (Esteban: permanently closed). Never re-add it.
- Mark progress here: done so far (2026-12-21): the first 20 in the order above (dreams-riviera-cancun-resort-and-spa through hyatt-vivid-grand-island). Notes: Hyatt Zilara's restaurants were re-concepted (Asiana, Maria Marie, Punta Vista gone); Mondrian Cancún (hyatt-vivid-grand-island) beach club is now ENNEA (about/highlights still say Bungalow: fix); dreams-riviera keeps El Mar Beach Bar and Wine Cellar with a note (not on the official page any more). 2026-12-22: the next 10 done (royalton-chic-cancun through marriott-cancun-all-inclusive). Notes: Hard Rock Cancún dropped Zen, Ipanema and Frida (buffet now The Market); Marriott Cancún's teppanyaki is Mikado (old Ono/Almare names removed); Hyatt Vivid Cancún Vista Taco removed; Finest's Duke's closed for improvements (Dec 2026); Marriott now sells Paraíso de la Bonita as 'a Luxury Collection Resort' without the Royalton Reserve name (name/brand not changed yet: check). Next: hard-rock-hotel-riviera-maya onward.

## Nightly hotel batch (20 hotels per night, goal: every hotel in Cancún and the Riviera Maya)

Esteban wants every major Cancún / Riviera Maya hotel on the site. Each night, **in addition to the guide**, add the next 20 hotels (Esteban, Nov 2026: finish Cancún first, then the hotels in and around Playa del Carmen) from the list below (rows marked ⭐ first: those are hotels visitors searched for and didn't find) that are not marked ✅ (and whose file does not exist on `main`). Mark each one you add with ✅ and its slug in the same commit. **Add hotels with bad reviews too** (see "Never skip a hotel" below): the site is honest, not a list of only good hotels.

**When fewer than 20 hotels are left on the list, extend the list first** (commit the new rows in the same branch): add the next most-reviewed hotels on TripAdvisor's Cancún, Costa Mujeres, Puerto Morelos, Playa del Carmen, Riviera Maya, Tulum, Isla Mujeres and Cozumel hotel lists that are not on the site yet. Order: big resorts and all-inclusives first, then boutique hotels, then downtown/budget hotels. Keep going until every hotel with a real following is covered.

1. **Facts** (official hotel website first, then big booking sites only to cross-check): name, brand, area (schema enum; Cozumel hotels use `cozumel`; airport and Alfredo V. Bonfil hotels use `airport`; never `other` — added 2026-12-31), all-inclusive, adults-only, rooms, restaurants, minutes from CUN airport, `highlights`, `goodToKnow`, approximate `location` pin, `officialUrl`, `sources`, `factsChecked`. If two sources disagree on a number, leave the number out.
2. **`about`:** 2–3 sentences in our own words. Never copy the hotel's marketing text.
3. **`amenities`:** 4–7 short chips. **`dining`:** restaurants/bars with cuisine (official site). **`practical`:** check-in/out, minimum age, pools, dress code, fees, shuttle, pets, anything a traveler must know. **`officialUrl`:** the hotel's site (powers the "official photos" button). Match the detail of the existing pages, e.g. jw-marriott-cancun.md.
4. **`travelers`:** read what public reviews say (TripAdvisor, Expedia, Oyster, Booking.com pages that actually open or appear in search). Write `summary`, 3–5 `praise` and 3–4 `complaints` **in our own words**. Never quote a review, never copy star ratings or scores, never invent a theme you didn't read. `links` = the real review page URL you found. `basedOn` = which sites + month.
5. **Photos (every hotel needs its OWN photo; never reuse another hotel's photo):** Esteban works with Booking.com and approved using hotel photos (Nov 2026). Use the hotel's **official website**: WebFetch its `officialUrl` and ask for absolute image URLs whose filename/alt shows the exterior, aerial view, pool or beach (not rooms, food, logos). Put 1–3 of them in `photos` as `{"src": "<url>", "alt": "<Hotel>: official photo", "credit": "Photo: <Hotel>", "creditUrl": "<officialUrl>"}`, best exterior/aerial first. Never use guest photos from TripAdvisor or Google reviews. Only if the official site gives no usable URL, fall back to a free Pexels/Unsplash photo of that exact hotel, or a labelled area photo (`area: true`) that no other hotel uses yet.
6. **`extras`** (see `src/content.config.ts`), from the official site first and big booking sites to cross-check, one short fact per line, never guessed:
   - `rooms`: room types, sizes, swim-up rooms, family or connecting rooms.
   - `kids`: kids' club ages, teen club, babysitting, water park.
   - `diningRules`: reservations, dress codes, which restaurants cost extra.
   - `extraCosts`: resort fees, cabanas, premium drinks, shuttle, spa.
   - `awards`: Forbes, AAA, MICHELIN, Travelers' Choice, with the year.
   - `dayPass`: whether outsiders can buy one, and the price with the month checked.
   - `accessibility`: accessible rooms, elevators, stairs to the beach.
   - `warnings`: timeshare pitches, renovations, shared beach, no service animals.
   - `pools`: how many, adults-only pool, swim-up, heated, lazy river, kids' splash area.
   - `activities`: what's included: shows, classes, kayaks, snorkel gear, gym, tennis/pickleball.
   - `spa`: hydrotherapy free or paid, age limits, rough treatment prices (with month).
   - `wifi`: free or paid, rooms or lobby only, listed speed, what guests say.
   - `built`: "Opened 1998, renovated 2024" (only if a source says so).
   - From public reviews, **in our own words, never quoted**: `beachReality` (swimmable? red flags? seaweed? lounger rush?), `walkable` (what's within a short walk), `bestRooms` and `avoidRooms` (rooms/buildings/floors guests recommend or warn about).
   - **`ratings`** (top-level, not inside extras): the public rating you actually read, e.g. `{"site":"TripAdvisor","score":4.7,"outOf":5,"count":15184,"rank":"#9 of 252 hotels in Cancún","url":"…","checked":"Nov 2026"}`, plus Expedia (x/10), Booking.com (`{"site":"Booking.com","outOf":10,…}`, url `https://www.booking.com/hotel/mx/<slug>.html`) and Google (`{"site":"Google","outOf":5,…}`, url `https://www.google.com/maps/search/?api=1&query=<hotel name>`). TripAdvisor (`/Hotel_Review-d…`) and Expedia (`…Hotel-Information`) pages open with WebFetch. Booking.com and Google usually don't open from the cloud: if a browser tool is available use it; otherwise skip them and list those hotels under "Need Booking/Google ratings" in the summary so they can be added from a browser later. Only current numbers you read on the live page — never old search-snippet numbers — and skip a site with under 50 reviews. The compare page and hotel page average every rating (each turned into /10) into the Guest score, so a wrong number shows up everywhere.
   - `dining` items can have a `note`: buffet / à la carte / reservations needed / extra cost.
   - Check that every review/booking URL is for this exact hotel (names like Royalton CHIC vs Royalton Suites get mixed up).
   Leave out anything you can't confirm, and add each page you used to `sources`. Beach type, seaweed, distances, transfer price and the FAQ are worked out automatically from `location` and `area`, so every hotel needs an accurate `location` pin.
7. **Backfill:** each night, also fill the missing `extras` fields above (including the new ones: pools, activities, spa, wifi, beachReality, walkable, bestRooms, avoidRooms, built) and `ratings` for the next 10 hotels already on the site that don't have them yet, reviewed hotels included (never touch Esteban's `review` scores or text). Commit them with the batch.
**Never skip a hotel because its reviews are poor or few** (Esteban, 2026-12-06, repeated 2026-12-15: "Our job is not to promote just the good stuff, it's an honest website where they can find any info, whether people say it's good or bad"). Low ratings, old reviews, bad complaints or a budget/basic hotel are NEVER a reason to skip. Add it like any other hotel and let the ratings, `travelers.complaints`, `avoidRooms` and `warnings` show the problems honestly. No official website is not a reason to skip either: take the facts from its TripAdvisor, Expedia or Booking.com listing (leave `officialUrl` empty and list those pages in `sources`). Only skip a hotel when it is permanently closed, not open yet, or a duplicate of a hotel already on the site, and write that reason in its row.
8. Every new hotel has `needsReview: false` (Esteban, 2026-11-28: hotels publish automatically). `bestFor` only from facts (adults-only → adults-only, kids club → families, etc.).
9. Build must pass and 2–3 new hotel pages must render (Playwright). Commit and push straight to `main`: hotels are published automatically (Esteban approved this on 2026-11-28). Leave out any hotel whose facts or URLs you could not confirm. In the nightly message, list the new hotel names with their live links and say Esteban can ask to fix or remove any.
10. If Esteban asks to fix or remove a hotel, do it on main and push.

### Hotel list (in order)
| # | Hotel | Area | Status |
|---|---|---|---|
| 1 | Le Blanc Spa Resort Cancún | hotel-zone | ✅ added as `le-blanc-spa-resort-cancun` |
| 2 | Hyatt Zilara Cancún | hotel-zone | ✅ added as `hyatt-zilara-cancun` |
| 3 | Iberostar Selection Cancún | hotel-zone | ✅ added as `iberostar-selection-cancun` |
| 4 | Nizuc Resort & Spa | hotel-zone | ✅ added as `nizuc-resort-and-spa` |
| 5 | Kempinski Hotel Cancún | hotel-zone | ✅ added as `kempinski-hotel-cancun` |
| 6 | Marriott Cancún All-Inclusive | hotel-zone | ✅ added as `marriott-cancun-all-inclusive` |
| 7 | Riu Palace Peninsula | hotel-zone | ✅ added as `riu-palace-peninsula` |
| 8 | Riu Palace Kukulkan | hotel-zone | ✅ added as `riu-palace-kukulkan` |
| 9 | Riu Cancún | hotel-zone | ✅ added as `riu-cancun` |
| 10 | Royalton Chic Cancún | hotel-zone | ✅ added as `royalton-chic-cancun` |
| 11 | Royalton Suites Cancún | hotel-zone | ✅ duplicate: same property as `royalton-chic-cancun` (renamed 2020) |
| 12 | Paradisus Cancún | hotel-zone | ✅ added as `paradisus-cancun` |
| 13 | Breathless Cancún Soul (now Amàre Cancún) | hotel-zone | ✅ added as `amare-cancun` |
| 14 | Dreams Natura Resort & Spa | puerto-morelos | ✅ added as `dreams-natura-resort-and-spa` |
| 15 | Finest Playa Mujeres | costa-mujeres | ✅ added as `finest-playa-mujeres` |
| 16 | Excellence Playa Mujeres | costa-mujeres | ✅ added as `excellence-playa-mujeres` |
| 17 | Atelier Playa Mujeres | costa-mujeres | ✅ added as `atelier-playa-mujeres` |
| 18 | Majestic Elegance Costa Mujeres | costa-mujeres | ✅ added as `majestic-elegance-costa-mujeres` |
| 19 | Grand Palladium Costa Mujeres | costa-mujeres | ✅ added as `grand-palladium-costa-mujeres` |
| 20 | TRS Coral Hotel | costa-mujeres | ✅ added as `trs-coral-hotel` |
| 21 | Sun Palace | hotel-zone | ✅ added as `sun-palace` |
| 22 | Beach Palace | hotel-zone | ✅ added as `beach-palace` |
| 23 | Grand Velas Riviera Maya | riviera-maya | ✅ added as `grand-velas-riviera-maya` |
| 24 | Secrets Maroma Beach | riviera-maya | ✅ added as `secrets-maroma-beach` |
| 25 | Iberostar Grand Paraíso | riviera-maya | ✅ added as `joia-paraiso-by-iberostar` (renamed JOIA Paraíso by Iberostar, adults-only) |
| 26 | Valentin Imperial Riviera Maya | riviera-maya | ✅ added as `valentin-imperial-riviera-maya` |
| 27 | The Fives Beach Hotel | playa-del-carmen | ✅ added as `the-fives-beach-hotel` |
| 28 | Hard Rock Hotel Riviera Maya | riviera-maya | ✅ added as `hard-rock-hotel-riviera-maya` |
| 29 | Bahia Principe Grand Tulum | tulum | ✅ added as `bahia-principe-explore-tulum` (renamed Bahia Principe Explore Tulum; it is in Akumal) |
| 30 | Hotel Riu Caribe | hotel-zone | ✅ added as `riu-caribe` |
| 31 | Hotel Riu Latino | costa-mujeres | ✅ added as `riu-latino` |
| 32 | Riu Palace Costa Mujeres | costa-mujeres |✅ added as `riu-palace-costa-mujeres` |
| 33 | Dreams Sands Cancún | hotel-zone |✅ added as `dreams-sands-cancun` |
| 34 | Dreams Playa Mujeres | costa-mujeres |✅ added as `dreams-playa-mujeres` |
| 35 | ⭐ Secrets Playa Mujeres | costa-mujeres | ✅ added as `secrets-playa-mujeres` |
| 36 | ⭐ Planet Hollywood Cancún | costa-mujeres | ✅ added as `planet-hollywood-cancun` |
| 37 | ⭐ Krystal Grand Cancún | hotel-zone | ✅ added as `krystal-grand-cancun` |
| 38 | Fiesta Americana Condesa Cancún | hotel-zone |✅ added as `fiesta-americana-condesa-cancun` |
| 39 | ⭐ Crown Paradise Club Cancún | hotel-zone | ✅ added as `crown-paradise-club-cancun` |
| 40 | ⭐ Seadust Cancún | hotel-zone | ✅ added as `seadust-cancun` |
| 41 | ⭐ Sandos Cancún | hotel-zone | ✅ added as `sandos-cancun` |
| 42 | ⭐ Panama Jack Resorts Cancún | hotel-zone | ✅ added as `sunscape-cancun-resort-and-spa` (now Sunscape Cancún; was Panama Jack, then Wyndham Alltra) |
| 43 | ⭐ Club Med Cancún | hotel-zone | ✅ added as `club-med-cancun` |
| 44 | Hotel Riu Dunamar | costa-mujeres | ✅ added as `riu-dunamar` (map pin approximate: check it) |
| 44a | ⭐⭐ Royalton Riviera Cancún (searched by visitors) | puerto-morelos | ✅ added as `royalton-riviera-cancun` (it is in Puerto Morelos) |
| 44b | ⭐⭐ TRS Yucatán Hotel (searched by visitors) | riviera-maya | ✅ added as `trs-yucatan-hotel` |
| 44c | ⭐⭐ Impression Isla Mujeres by Secrets (searched by visitors) | isla-mujeres | ✅ added as `impression-isla-mujeres-by-secrets` (map pin estimated: check it) |
| 44d | ⭐⭐ Impression Moxché by Secrets (searched by visitors, Dec 1) | playa-del-carmen | ✅ added as `impression-moxche-by-secrets` |
| 44e | ⭐⭐ Hyatt Zilara Riviera Maya (searched by visitors) | playa-del-carmen | ✅ added as `hyatt-zilara-riviera-maya` (at Mayakoba, area riviera-maya) |
| 44f | ⭐⭐ Dreams Tulum (searched by visitors) | tulum | ✅ added as `dreams-tulum-resort-and-spa` |
| 44g | ⭐⭐ SLS Cancún / SLS Playa Mujeres (searched as "SLS"; add whichever exist as hotels) | cancun | ✅ added as `sls-playa-mujeres` |
| 44h | ⭐⭐ Magic Blue (searched 3 times; find the exact hotel, likely Playa del Carmen, and confirm it exists before adding) | playa-del-carmen |  ✅ added as `magic-blue-spa-boutique-hotel` |
| 44i | ⭐⭐ "Riu Ventura" (searched twice; confirm the real hotel name before adding, skip if no such hotel) | ? |  ✅ added as `riu-ventura` (real hotel, opened Dec 2025, Km 17; pin estimated) |
| 44j | ⭐⭐ "Ocean Allure" (searched once; confirm the real hotel name, maybe an Ocean by H10 hotel, skip if unsure) | ? |  ✅ added as `ocean-allure-costa-mujeres` (ex Ocean Azure, H10; pin estimated: check it) |
| 44k | ⭐⭐ Akuazul (Isla Mujeres area hotel, searched Dec 2026; confirm name and location) | hotel-zone | ✅ added as `akuazul-resorts-adults-only` (2026-12-09; it is in the Hotel Zone, Km 23.5; no official site found, no photo; pin estimated) |
| 44l | ⭐⭐ Playacar Palace (Playa del Carmen, searched Dec 2026) | playa-del-carmen | ✅ added as `playacar-palace` (2026-12-09; pin estimated) |
| 45 | ⭐ Grand Hyatt Playa del Carmen | playa-del-carmen | ✅ added as `devossion-by-live-aqua-playa-del-carmen` (renamed Devossion by Live Aqua, Oct 2025) |
| 46 | ⭐ Paradisus Playa del Carmen | playa-del-carmen | ✅ added as `paradisus-playa-del-carmen` |
| 47 | ⭐ Thompson Playa del Carmen | playa-del-carmen | ✅ added as `hyatt-centric-playa-del-carmen` (renamed Hyatt Centric, 2024) |
| 48 | ⭐ Mahekal Beach Resort | playa-del-carmen | ✅ added as `mahekal-beach-resort` |
| 49 | ⭐ Viceroy Riviera Maya | playa-del-carmen | ✅ added as `viceroy-riviera-maya` |
| 50 | ⭐ Iberostar Selection Paraíso Maya | riviera-maya | ✅ added as `iberostar-selection-paraiso-maya-suites` |
| 51 | ⭐ Catalonia Royal Tulum | riviera-maya | ✅ added as `catalonia-royal-tulum` |
| 52 | ⭐ Sandos Playacar | playa-del-carmen | ✅ added as `sandos-playacar` |
| 53 | ⭐ Riu Palace Riviera Maya | playa-del-carmen | ✅ added as `riu-palace-riviera-maya` |
| 54 | ⭐ Riu Playacar | playa-del-carmen | ✅ added as `riu-playacar` |
| 55 | ⭐ Royal Hideaway Playacar | playa-del-carmen | ✅ added as `royal-hideaway-playacar` |
| 56 | ⭐ Allegro Playacar | playa-del-carmen | ✅ added as `allegro-playacar` |
| 57 | Paradisus La Perla (adults-only, next to Paradisus Playa del Carmen) | playa-del-carmen | ✅ added as `paradisus-la-perla` (map pin estimated: check it) |
| 58 | Planet Hollywood Adult Scene Cancún | costa-mujeres | ✅ added as `planet-hollywood-cancun-adult-scene` |
| 59 | Presidente InterContinental Cancún | hotel-zone | ✅ added as `intercontinental-presidente-cancun-resort` |
| 60 | Omni Cancún Hotel & Villas | hotel-zone | ✅ added as `wyndham-grand-cancun-resort-and-villas` (renamed Wyndham Grand, Nov 2022) |
| 61 | Grand Park Royal Cancún | hotel-zone | ✅ added as `grand-park-royal-cancun` |
| 62 | Park Royal Beach Cancún | hotel-zone | ✅ added as `park-royal-beach-cancun` |
| 63 | Royal Solaris Cancún | hotel-zone | ✅ added as `royal-solaris-cancun` |
| 64 | GR Solaris Cancún | hotel-zone | ✅ added as `gr-solaris-cancun` (map pin estimated: check it) |
| 65 | Ocean Spa Hotel | hotel-zone | ✅ added as `ocean-spa-hotel` |
| 66 | Cancún Bay Resort | hotel-zone | ✅ added as `cancun-bay-hotel` |
| 67 | Oasis Palm | hotel-zone | ✅ added as `oasis-palm` |
| 68 | Hyatt Ziva Riviera Cancún | puerto-morelos | ✅ added as `dreams-puerto-morelos-resort-and-spa` (renamed Dreams Puerto Morelos, Nov 2025) |
| 69 | Secrets Riviera Cancún | puerto-morelos | ✅ added as `secrets-riviera-cancun` |
| 70 | Breathless Riviera Cancún | puerto-morelos | ✅ added as `breathless-riviera-cancun` |
| 71 | Excellence Riviera Cancún | puerto-morelos | ✅ added as `excellence-riviera-cancun` |
| 72 | Azul Beach Resort Riviera Cancún | puerto-morelos | ✅ added as `iberostar-selection-riviera-cancun` (Azul Beach → Palmar Beach → Iberostar Selection Riviera Cancún, Nov 2025; map pin estimated: check it) |
| 73 | Zoëtry Paraíso de la Bonita | puerto-morelos | ✅ added as `royalton-reserve-paraiso-de-la-bonita` (renamed Royalton Reserve, Oct 2025) |
| 74 | Grand Residences Riviera Cancún | puerto-morelos | ✅ added as `grand-residences-riviera-cancun` |
| 75 | Hotel Riu Palace Mexico | playa-del-carmen | ✅ added as `riu-palace-mexico` (now adults-only after renovation, 2026) |
| 76 | Hotel Riu Yucatán | playa-del-carmen | ✅ added as `riu-yucatan` |
| 77 | Hotel Riu Tequila | playa-del-carmen | ✅ added as `riu-tequila` |
| 78 | Ocean Riviera Paradise | playa-del-carmen | ✅ added as `ocean-riviera-paradise` |
| 79 | Rosewood Mayakoba | riviera-maya | ✅ added as `rosewood-mayakoba` |
| 80 | Fairmont Mayakoba | riviera-maya |  ✅ added as `fairmont-mayakoba` |
| 81 | Banyan Tree Mayakoba | riviera-maya |  ✅ added as `banyan-tree-mayakoba` |
| 82 | Andaz Mayakoba | riviera-maya |  ✅ added as `alila-mayakoba` (renamed Alila Mayakoba, Feb 2026) |
| 83 | Barceló Maya Palace | riviera-maya |  ✅ added as `barcelo-maya-palace` |
| 84 | Secrets Akumal Riviera Maya | riviera-maya |  ✅ added as `secrets-akumal-riviera-maya` |
| 85 | Dreams Tulum Resort & Spa | riviera-maya | ✅ duplicate of row 44f (`dreams-tulum-resort-and-spa`) |
| 86 | UNICO 20°87° Hotel Riviera Maya | riviera-maya |  ✅ added as `unico-20-87-hotel-riviera-maya` |
| 87 | Grand Oasis Palm (same complex as Oasis Palm, own TripAdvisor page) | hotel-zone | ✅ added as `grand-oasis-palm` |
| 88 | Hotel NYX Cancún | hotel-zone | ✅ added as `hotel-nyx-cancun` |
| 89 | Occidental Costa Cancún | hotel-zone | ✅ added as `occidental-costa-cancun` |
| 90 | Barceló Tucancún Beach | hotel-zone | ✅ added as `occidental-tucancun` (renamed Occidental Tucancún) |
| 91 | Oleo Cancún Playa | hotel-zone | ✅ added as `oleo-cancun-playa` |
| 92 | Melody Maker Cancún | hotel-zone | ✅ skipped 2026-11-29: closed since 2019 (building abandoned) |
| 93 | Hotel Emporio Cancún | hotel-zone | ✅ added as `emporio-cancun` (no photo yet) |
| 94 | Bel Air Collection Resort & Spa Cancún | hotel-zone | skipped 2026-11-29: now sold as Cyan Cancún Resort & Spa (no longer adults-only); add as `cyan-cancun-resort-and-spa` once an official site is found |
| 95 | Wyndham Garden Cancún Downtown | downtown | ✅ added as `wyndham-garden-cancun-downtown` |
| 96 | Aloft Cancún | downtown | ✅ added as `aloft-cancun-convention-center` (it is in the Hotel Zone, Km 9) |
| 97 | The Westin Lagunamar Ocean Resort Villas & Spa | hotel-zone | ✅ added as `westin-lagunamar-ocean-resort` |
| 98 | The Westin Cancún Resort & Spa | hotel-zone | ✅ added as `westin-cancun-resort-and-spa` (new owners plan an all-inclusive conversion: recheck) |
| 99 | Sunset Royal Beach Resort | hotel-zone | ✅ added as `sunset-royal-beach-resort` (no photo yet) |
| 100 | Royal Uno All Inclusive Resort & Spa | hotel-zone | ✅ duplicate: now Hilton Cancún Mar Caribe (`hilton-cancun-mar-caribe`) |
| 101 | The Royal Sands Resort | hotel-zone | ✅ added as `holiday-inn-club-vacations-the-royal-sands` (renamed 2023) |
| 102 | Hotel Mía Reef Isla Mujeres | isla-mujeres | ✅ added as `mia-reef-isla-mujeres` |
| 103 | Izla Beach Front Hotel | isla-mujeres | reopening 2026-12-01 as Devossion by Live Aqua Celebration Isla Mujeres (adults-only): add after it opens |
| 104 | Zoëtry Villa Rolandi Isla Mujeres | isla-mujeres | skipped 2026-11-29: temporarily closed for renovation (hyatt.com): add when it reopens |
| 105 | Casa Maya Cancún | hotel-zone | ✅ added as `melia-casa-maya-cancun` (reopened as Meliá, Dec 2024; no photo yet) |
| 106 | Flamingo Cancún Resort | hotel-zone | ✅ added as `flamingo-cancun` |
| 107 | Hilton Cancún, an All-Inclusive Resort | south-cancun | ✅ added as `hilton-cancun-an-all-inclusive-resort` |
| 108 | Privilege Aluxes Isla Mujeres | isla-mujeres | ✅ added as `privilege-aluxes-isla-mujeres` |
| 109 | Ixchel Beach Hotel | isla-mujeres | ✅ added as `ixchel-beach-hotel` |
| 110 | Holiday Inn Cancún Arenas (now Ocean View Cancún Arenas) | hotel-zone | skipped 2026-11-29: no official site found |
| 111 | Cyan Cancún Resort & Spa (ex Bel Air Collection) | hotel-zone | ✅ added as `cyan-cancun-resort-and-spa` (map pin estimated: check it) |
| 112 | Garza Blanca Resort & Spa Cancún | costa-mujeres | ✅ added as `garza-blanca-resort-and-spa-cancun` (map pin estimated: check it) |
| 113 | Beloved Playa Mujeres by Excellence | costa-mujeres | ✅ added as `beloved-playa-mujeres` (map pin estimated: check it) |
| 114 | Hotel Mousai Cancún | costa-mujeres | ✅ added as `hotel-mousai-cancun` (map pin estimated: check it) |
| 115 | Isla Mujeres Palace | isla-mujeres | ✅ added as `almare-a-luxury-collection-resort-isla-mujeres` (now Almare, a Luxury Collection Resort; no photo yet) |
| 116 | Hotel Na Balam Isla Mujeres | isla-mujeres | skipped 2026-11-30: no official website found |
| 117 | The Royal Cancún (Royal Resorts) | hotel-zone | ✅ added as `the-royal-cancun` |
| 118 | The Royal Islander | hotel-zone | ✅ skipped 2026-11-30: closed July 2023 |
| 119 | Solymar Cancún Beach Resort | hotel-zone | ✅ added as `solymar-cancun-beach-resort` |
| 120 | Hotel Kin Ha (now Beachscape Kin Ha Villas & Suites) | hotel-zone | ✅ added as `beachscape-kin-ha-villas-and-suites` |
| 121 | Canopy by Hilton Cancún La Isla | hotel-zone | ✅ added as `canopy-by-hilton-cancun-la-isla` |
| 122 | Krystal Urban Cancún | downtown | ✅ added as `krystal-urban-cancun-and-beach-club` |
| 123 | Fiesta Inn Cancún Las Américas | downtown | ✅ added as `fiesta-inn-cancun-las-americas` (pin estimated, no photo yet) |
| 124 | Courtyard by Marriott Cancún Airport | other | ✅ added as `courtyard-cancun-airport` |
| 125 | Laguna Suites Golf & Spa | hotel-zone | ✅ added as `laguna-suites-golf-and-spa` (pin approximate, no photo yet) |
| 126 | Smart Cancún by Oasis | downtown | closed until 2026-12-15: add after it reopens |
| 127 | Ocean Dream Cancún by GuruHotel | hotel-zone | skipped 2026-11-30: no official website found |
| 128 | Hotel Margaritas Cancún | downtown | skipped 2026-11-30: no official site, no reviews since 2020 |
| 129 | Imperial Las Perlas | hotel-zone | skipped 2026-11-30: no official website found |
| 130 | Cancún Clipper Club | hotel-zone | skipped 2026-11-30: no official website found |
| 131 | Hotel Faranda Imperial Laguna Cancún | hotel-zone | ✅ added as `faranda-imperial-laguna-cancun` |
| 132 | Dreams Jade Resort & Spa (ex Now Jade) | puerto-morelos | ✅ added as `dreams-jade-resort-and-spa` (pin estimated) |
| 133 | Desire Riviera Maya Resort | puerto-morelos | ✅ added as `desire-riviera-maya-resort` (pin estimated: check it, no photo yet) |
| 134 | Ocean Coral & Turquesa by H10 | puerto-morelos | ✅ added as `ocean-coral-riviera-cancun` (renamed Nov 2026; no photo yet) |
| 135 | Marina El Cid Spa & Beach Resort | puerto-morelos | ✅ added as `hotel-marina-el-cid-spa-and-beach-resort` (no photo yet) |
| 136 | Dreams Sapphire Resort & Spa (ex Now Sapphire) | puerto-morelos | ✅ added as `dreams-sapphire-resort-and-spa` |
| 137 | Sandos Caracol Eco Resort | playa-del-carmen | ✅ added as `sandos-caracol-nature-resort-and-water-park` (renamed) |
| 138 | Devossion by Live Aqua Celebration Isla Mujeres (ex Izla) | isla-mujeres | ✅ added as `devossion-by-live-aqua-isla-mujeres` (2026-12-03; no ratings yet: add once it has its own reviews; pin estimated) |
| 139 | Bsea Cancún Plaza Hotel | hotel-zone | skipped 2026-12-02: no official website found |
| 140 | Hotel Adhara Cancún | downtown | skipped 2026-12-02: no official site; name ambiguous (Adhara Hacienda vs Adhara Express) |
| 141 | Platinum Yucatán Princess | playa-del-carmen | ✅ added as `platinum-yucatan-princess` |
| 142 | Hilton Garden Inn Cancún Airport | other | ✅ added as `hilton-garden-inn-cancun-airport` (pin estimated) |
| 143 | Golden Parnassus Resort & Spa | hotel-zone | ✅ skipped 2026-12-03: closed (shut since Sept 2025, ordered auctioned; Riviera Maya News, Aug 2026) |
| 144 | Club Regina Cancún | hotel-zone | ✅ added as `club-regina-cancun` |
| 145 | Krystal Cancún (Punta Cancún) | hotel-zone | ✅ added as `krystal-cancun` |
| 146 | Aquamarina Beach Hotel | hotel-zone | ✅ added as `aquamarina-beach-hotel` |
| 147 | Oh! Cancún The Urban Oasis | downtown | closed until 2026-12-15 (reopens as Oh! Cancún The Urban Oasis & Beach Club, adults-only): add after it reopens |
| 148 | Fairfield Inn & Suites Cancún Airport | other | ✅ added as `fairfield-inn-and-suites-cancun-airport` |
| 149 | Dreams Vista Cancún Golf & Spa | hotel-zone | ✅ added as `hyatt-vivid-cancun` (renamed Hyatt Vivid Cancún, 2026; in Puerto Cancún, pin estimated: check it) |
| 150 | Hotel Secreto Isla Mujeres | isla-mujeres | ✅ added as `hotel-secreto-isla-mujeres` (pin estimated, no photo yet) |
| 151 | Playa la Media Luna Hotel | isla-mujeres | ✅ added as `playa-la-media-luna-hotel` (pin estimated) |
| 152 | Dreams Riviera Cancún Resort & Spa | puerto-morelos | ✅ added as `dreams-riviera-cancun-resort-and-spa` (pin estimated: check it) |
| 153 | Royalton Splash Riviera Cancún | puerto-morelos | ✅ added as `royalton-splash-riviera-cancun` |
| 154 | Margaritaville Island Reserve Riviera Cancún | puerto-morelos | ✅ added as `margaritaville-island-reserve-riviera-cancun` |
| 155 | Grand Riviera Princess | playa-del-carmen | ✅ added as `grand-riviera-princess` |
| 156 | Grand Sunset Princess | playa-del-carmen | ✅ added as `grand-sunset-princess` (pin estimated: check it) |
| 157 | Secrets Capri Riviera Cancún | playa-del-carmen | ✅ duplicate: now Hyatt Zilara Riviera Maya (`hyatt-zilara-riviera-maya`) |
| 158 | Hotel Riu Lupita | playa-del-carmen | ✅ added as `riu-lupita` |
| 159 | Hilton Playa del Carmen | playa-del-carmen | ✅ added as `hyatt-vivid-playa-del-carmen` (renamed Hyatt Vivid Playa del Carmen; pin estimated) |
| 160 | Occidental at Xcaret Destination | playa-del-carmen | ✅ added as `occidental-at-xcaret-destination` (pin estimated, no photo yet) |
| 161 | Ocean Maya Royale | playa-del-carmen | ✅ added as `ocean-maya-royale` (pin estimated: check it) |
| 162 | Viva Azteca by Wyndham | playa-del-carmen | ✅ added as `viva-azteca-by-wyndham` (pin estimated) |
| 163 | Catalonia Riviera Maya | riviera-maya | ✅ added as `catalonia-riviera-maya` (pin estimated) |
| 164 | Wyndham Alltra Playa del Carmen | playa-del-carmen | ✅ added as `wyndham-alltra-playa-del-carmen` (adults-only, downtown; pin estimated) |
| 165 | Viva Maya by Wyndham | playa-del-carmen | ✅ added as `viva-maya-by-wyndham` (pin estimated; viva-azteca pin may be offshore: check it) |
| 166 | El Dorado Royale | riviera-maya | ✅ added as `el-dorado-royale` (now Lomas Hospitality; pin estimated, no photo yet) |
| 167 | El Dorado Maroma | riviera-maya | ✅ added as `el-dorado-maroma` (pin estimated, no photo yet) |
| 168 | Generations Riviera Maya | riviera-maya | ✅ added as `generations-riviera-maya` (pin estimated, no photo yet) |
| 169 | Belmond Maroma | riviera-maya | ✅ added as `maroma-a-belmond-hotel` |
| 170 | Catalonia Playa Maroma | riviera-maya | ✅ added as `catalonia-playa-maroma` |
| 171 | Iberostar Waves Tucán / Quetzal (Playacar; confirm current names) | playa-del-carmen | ✅ added as `iberostar-waves-tucan` and `iberostar-waves-quetzal` (reopening Dec 2026 after renovation; pins approximate) |
| 172 | Petit Lafitte | riviera-maya | skipped 2026-12-03: no official website found; retried 2026-12-05: still no official site (only booking sites) |
| 173 | Grand Sirenis Riviera Maya | riviera-maya | ✅ added as `grand-sirenis-riviera-maya` |
| 174 | Dreams Aventuras | riviera-maya | ✅ added as `dreams-aventuras-riviera-maya` |
| 175 | Mia Cancún Resort | hotel-zone | skipped 2026-12-03: can't confirm it is open (TripAdvisor listing redirects) |
| 176 | Ambiance Suites Cancún | hotel-zone | skipped 2026-12-03: no official website found |
| 177 | Hotel Plaza Caribe | downtown | ✅ skipped 2026-12-03: weak reviews, no official site |
| 178 | Nomads Hostel, Hotel & Rooftop Pool Cancún | downtown | ✅ added as `nomads-rooftop-cancun` (pin estimated) |
| 179 | María del Mar Beach Hotel (Cabañas María del Mar) | isla-mujeres | ✅ skipped 2026-12-03: weak reviews (3.3) |
| 180 | Hotel & Suites Bucaneros | isla-mujeres | ✅ added as `hotel-suites-bucaneros-isla-mujeres` (pin estimated, no photo yet) |
| 181 | Nílu Cancún Zona Hotelera by Selina (ex Selina Cancún Laguna) | hotel-zone | skipped 2026-12-03: no official website found |
| 182 | ⭐ Hotel Xbalamqué Boutique & Spa | downtown | ✅ added as `hotel-xbalamque-boutique-and-spa` (2026-12-08; no official site found: facts from TripAdvisor + Expedia, no photo) |
| 183 | El Dorado Casitas Royale (confirm it has its own TripAdvisor page, else alias of El Dorado Royale) | riviera-maya | ✅ added as `el-dorado-casitas-royale` (2026-12-05; own TripAdvisor page d1720341; pin estimated, no photo yet) |
| 184 | El Dorado Seaside Suites | riviera-maya | ✅ added as `el-dorado-seaside-suites` (2026-12-21; own Lomas page and TripAdvisor d9787632, open with Dec 2026 reviews; pin estimated, no photo). Earlier note: skipped 2026-12-04: now sold together with El Dorado Seaside Palms (two TripAdvisor pages, a reviewer says the Suites side closed); confirm before adding |
| 185 | Hidden Beach Au Naturel Resort | riviera-maya | ✅ added as `hidden-beach-au-naturel-resort` (pin estimated, no photo yet) |
| 186 | Grand Palladium Kantenah / Colonial / White Sand (Riviera Maya complex; confirm which have separate pages) | riviera-maya | ✅ added as `grand-palladium-kantenah-resort-and-spa`, `grand-palladium-colonial-resort-and-spa`, `grand-palladium-select-white-sand` (pins estimated) |
| 187 | TRS Yucatán neighbours: Grand Palladium Select (confirm current names) | riviera-maya | ✅ same as row 186 (White Sand is now Grand Palladium Select White Sand) |
| 188 | Bahia Principe Luxury Akumal | riviera-maya | ✅ added as `bahia-principe-explore-akumal` (renamed Explore Akumal; pin estimated) |
| 189 | Bahia Principe Luxury Sian Ka'an | riviera-maya | ✅ added as `bahia-principe-escape-sian-kaan` (renamed Escape Sian Ka'an; pin estimated) |
| 190 | Bahia Principe Grand Cobá | riviera-maya | ✅ added as `bahia-principe-explore-coba` (renamed Explore Coba; pin estimated) |
| 191 | Akumal Bay Beach & Wellness Resort | riviera-maya | skipped 2026-12-04: no official website found; retried 2026-12-05: still none |
| 192 | Secrets Akumal neighbour: Dreams Akumal? (confirm it exists, skip if not) | riviera-maya | closed 2026-12-08: no Dreams Akumal exists |
| 193 | Kore Tulum Retreat & Spa | tulum | skipped 2026-12-04: no official website found; retried 2026-12-05: still none |
| 194 | Dreams Riviera Maya / Sunscape Akumal (confirm current names) | riviera-maya | ✅ 2026-12-08: Sunscape Akumal is now `grand-oasis-riviera`; also added `the-sens-riviera`; no "Dreams Riviera Maya" exists |
| 195 | Iberostar Cozumel | cozumel | ✅ added as `iberostar-waves-cozumel` (2026-12-09; area other; pin estimated) |
| 196 | Allegro Cozumel | cozumel | ✅ added as `allegro-cozumel` (2026-12-09; pin estimated, no photo yet) |
| 197 | Presidente InterContinental Cozumel | cozumel | ✅ added as `presidente-intercontinental-cozumel` (2026-12-09; pin estimated) |
| 198 | Grand Park Royal Cozumel | cozumel | ✅ added as `grand-park-royal-cozumel` (2026-12-09; pin estimated) |
| 199 | Secrets Aura Cozumel | cozumel | ✅ added as `secrets-aura-cozumel` (2026-12-09; pin estimated) |
| 200 | Cozumel Palace | cozumel | ✅ added as `cozumel-palace` (2026-12-09; pin estimated) |
| 201 | Hotel Cozumel & Resort | cozumel | ✅ added as `cozumel-hotel-and-resort` (2026-12-09; now Trademark Collection by Wyndham; pin estimated, no photo yet) |
| 202 | Smart Cancún by Oasis / Oh! Cancún The Urban Oasis | downtown | ✅ added 2026-12-15 (see row 371) |
| 203 | ⭐ Moon Palace The Grand – Cancún (15,000+ TripAdvisor reviews) | south-cancun | ✅ added as `moon-palace-the-grand-cancun` (2026-12-05; official site thegrand.moonpalace.com; pin estimated: check it) |
| 204 | All Ritmo Cancún Resort & Waterpark (Puerto Juárez, 7,000+ reviews) | costa-mujeres | skipped 2026-12-04: no official website found; retried 2026-12-05: still only booking sites |
| 205 | Fiesta Americana Cancún Villas | hotel-zone | ✅ added as `fiesta-americana-cancun-villas` (no photo yet) |
| 206 | Waldorf Astoria Riviera Maya (ex Waldorf Astoria Cancún; adults-only from Jan 10, 2027) | south-cancun | ✅ added as `waldorf-astoria-riviera-maya` (pin estimated: check it) |
| 207 | Renaissance Cancún Resort & Marina | hotel-zone | ✅ added as `renaissance-cancun-resort-and-marina` (Puerto Cancún; pin estimated) |
| 208 | Sotavento Hotel & Yacht Club | hotel-zone | skipped 2026-12-04: no official website found |
| 209 | The St. Regis Costa Mujeres Resort (opened June 2026) | costa-mujeres | ✅ added as `st-regis-costa-mujeres-resort-cancun` (pin estimated; no ratings yet, under 50 reviews) |
| 210 | Hyatt Place Cancún Airport | other | ✅ added as `hyatt-place-cancun-airport` (pin estimated) |
| 211 | Esplendor by Wyndham Isla Mujeres (ex Hotel Belo) | isla-mujeres | ✅ added as `esplendor-by-wyndham-isla-mujeres` (pin estimated, no photo yet) |
| 212 | Casa de los Sueños (Isla Mujeres) | isla-mujeres | skipped 2026-12-04: no official website found |
| 213 | Hotel Bahía Chac Chi (Isla Mujeres) | isla-mujeres | skipped 2026-12-04: no official website found |
| 214 | Hotel La Joya (Isla Mujeres) | isla-mujeres | skipped 2026-12-04: no official website found |
| 215 | El Milagro Beach Hotel & Marina (Isla Mujeres) | isla-mujeres | skipped 2026-12-04: no official website found |
| 216 | Barceló Maya Beach / Caribe / Colonial / Tropical (Barceló Maya Grand Resort) | riviera-maya | ✅ added as `barcelo-maya-beach`, `barcelo-maya-caribe`, `barcelo-maya-colonial`, `barcelo-maya-tropical` (pins estimated, no photos yet) |
| 217 | Iberostar Selection Paraíso Lindo / Waves Paraíso del Mar / Waves Paraíso Beach | riviera-maya | ✅ added as `iberostar-selection-paraiso-lindo`, `iberostar-waves-paraiso-del-mar`, `iberostar-waves-paraiso-beach` (pins estimated, no photos yet) |
| 218 | Suites Malecón Cancún | downtown | skipped 2026-12-05: no official website found |
| 219 | Mayan Monkey Isla Mujeres | isla-mujeres | ✅ added as `mayan-monkey-isla-mujeres` (2026-12-05; ex Nomads; pin estimated) |
| 220 | Nautibeach Condos (Isla Mujeres) | isla-mujeres | skipped 2026-12-05: no official website found (only Booking/VRBO listings) |
| 221 | Rocamar Hotel Panorámico (Isla Mujeres) | isla-mujeres | skipped 2026-12-05: no official website found |
| 222 | Hotel Na Balam / Hotel Villa Kiin / Icaco Island Village (Isla Mujeres; retry official sites) | isla-mujeres | skipped 2026-12-05: still no official websites found |
| 223 | The Sens Cancún (Oasis, Km 4.5; 8,500+ reviews) | hotel-zone | ✅ added as `the-sens-cancun` (2026-12-05; same Km 4.5 complex as Grand Oasis Palm / Oasis Palm; pin estimated; Expedia rating not opened) |
| 224 | GR Solaris Caribe (ex GR Caribe by Solaris, adults-only, Km 20.5) | hotel-zone | ✅ added as `gr-solaris-caribe` (2026-12-05; pin estimated) |
| 225 | Secrets Playa Blanca Costa Mujeres (opened 2024) | costa-mujeres | ✅ added as `secrets-playa-blanca-costa-mujeres` (2026-12-05; pin estimated: check it) |
| 226 | Majestic Mirage Costa Mujeres (opened Nov 2025) | costa-mujeres | ✅ added as `majestic-mirage-costa-mujeres` (2026-12-05; pin from official GPS; note: the `majestic-elegance-costa-mujeres` pin is ~3 km off from this official GPS of its neighbour: check it) |
| 227 | Catalonia Grand Costa Mujeres All Suites & Spa | costa-mujeres | ✅ added as `catalonia-grand-costa-mujeres` (2026-12-05; pin estimated) |
| 228 | Royalton Hideaway Riviera Cancún (adults-only, relaunched Dec 2025) | puerto-morelos | ✅ added as `royalton-hideaway-riviera-cancun` (2026-12-05; inside the Royalton Riviera Cancún complex; pin estimated) |
| 229 | Hotel Casa Turquesa (Hotel Zone) | hotel-zone | skipped 2026-12-05: no official website found |
| 230 | ⭐ Hotel Maya Caribe Faranda (Km 6) | hotel-zone | ✅ added as `hotel-maya-caribe-faranda` |
| 231 | Royalton Vessence Cancún (new) | hotel-zone | not open yet (opens March 2027): add after it opens |
| 232 | Hotel Posada del Mar / Casa Coco / Lotus Beach Hotel (Isla Mujeres) | isla-mujeres | skipped 2026-12-05/08: no official websites found for any of the three |
| 233 | BlueBay Grand Esmeralda (19,000+ reviews; now Marriott All-Inclusive) | riviera-maya | ✅ added as `bluebay-grand-esmeralda` (2026-12-05; Km 300 north of Playa; pin estimated) |
| 234 | The Reef Playacar | playa-del-carmen | ✅ added as `the-reef-playacar` (2026-12-05; pin estimated) |
| 235 | The Reef Coco Beach (ex Grand Coco Bay) | playa-del-carmen | ✅ added as `the-reef-coco-beach` (2026-12-05; pin estimated) |
| 236 | The Reef 28 (adults-only, downtown) | playa-del-carmen | ✅ added as `the-reef-28` (2026-12-05; pin estimated, no photo yet) |
| 237 | The Royal Haciendas (Royal Resorts / Holiday Inn Club Vacations) | playa-del-carmen | ✅ added as `the-royal-haciendas` (2026-12-05; pin estimated) |
| 238 | Nickelodeon Hotels & Resorts Riviera Maya | riviera-maya | ✅ added as `nickelodeon-hotels-resorts-riviera-maya` (2026-12-05; Km 45; pin estimated, no photo yet) |
| 239 | La Casa de la Playa by Xcaret (adults-only) | playa-del-carmen | ✅ added as `la-casa-de-la-playa` (2026-12-05; pin estimated) |
| 240 | Palmaïa – The House of AïA (Playacar) | playa-del-carmen | ✅ added as `palmaia-the-house-of-aia` (2026-12-05; pin estimated) |
| 241 | Sunset Fishermen Beach Resort (Playacar) | playa-del-carmen | ✅ added as `sunset-fishermen-beach-resort` (2026-12-05; pin estimated) |
| 242 | Blue Diamond Wellness Resort (ex Blue Diamond Luxury Boutique, adults-only) | riviera-maya | ✅ added as `blue-diamond-wellness-resort` (2026-12-05; Km 298.8; pin estimated) |
| 243 | Holiday Inn Express & Suites Playa del Carmen | playa-del-carmen | ✅ added as `holiday-inn-express-and-suites-playa-del-carmen` (2026-12-05; pin from Expedia map) |
| 244 | Palafitos Overwater Bungalows (El Dorado Maroma) | riviera-maya | ✅ added as `palafitos-overwater-bungalows` (its own hotel per Lomas Hospitality) |
| 245 | Fairmont Heritage Place Mayakoba / Hotel Shibari / Real Playa del Carmen / Casa Ticul (Playa del Carmen, smaller) | playa-del-carmen | ✅ Fairmont Heritage added as `fairmont-heritage-place-mayakoba`; Shibari is in Tulum (see row 263); Real Playa del Carmen and Casa Ticul skipped 2026-12-08: no official site |
| 246 | Fiesta Americana Cozumel / Iberostar Waves Cozumel / Cozumel Hotel & Resort (see rows 195–201) | other | ✅ added `fiesta-americana-cozumel-all-inclusive` (2026-12-09); Coral Princess and Playa Azul Cozumel skipped: no official site |
| 247 | Secrets Mirabel Cancún Resort & Spa | hotel-zone | ✅ added as `secrets-mirabel-cancun-resort-and-spa` |
| 248 | Sunset Marina Resort & Yacht Club | hotel-zone | ✅ added as `sunset-marina-resort-and-yacht-club` |
| 249 | Iberostar Selection Coral Cancún (ex Coral Level) | hotel-zone | ✅ added as `iberostar-selection-coral-cancun` |
| 250 | Excellence Coral Playa Mujeres | costa-mujeres | ✅ added as `excellence-coral-playa-mujeres` |
| 251 | The Fives Oceanfront Puerto Morelos | puerto-morelos | ✅ added as `the-fives-oceanfront-puerto-morelos` |
| 252 | Desire Pearl Riviera Maya Resort | puerto-morelos | ✅ added as `desire-pearl-riviera-maya-resort` |
| 253 | Sensira Resort & Spa Riviera Maya | puerto-morelos | ✅ added as `sensira-resort-and-spa-riviera-maya` |
| 254 | The Riviera Maya EDITION at Kanai | riviera-maya | ✅ added as `the-riviera-maya-edition-at-kanai` |
| 255 | The Fives Downtown Hotel & Residences | playa-del-carmen | ✅ added as `the-fives-downtown-hotel-and-residences` |
| 256 | Acanto Playa del Carmen | playa-del-carmen | ✅ added as `acanto-playa-del-carmen` |
| 257 | City Express by Marriott Playa del Carmen | playa-del-carmen | ✅ added as `city-express-by-marriott-playa-del-carmen` |
| 258 | Secrets Tulum Resort & Beach Club | tulum | ✅ added as `secrets-tulum-resort-and-beach-club` |
| 259 | Hilton Tulum Riviera Maya All-Inclusive Resort | tulum | ✅ added as `hilton-tulum-riviera-maya-all-inclusive-resort` |
| 260 | Conrad Tulum Riviera Maya | tulum | ✅ added as `conrad-tulum-riviera-maya` |
| 261 | Mondrian Cancún (reopened Aug/Sep 2026 in the old Hyatt Vivid Grand Island) | hotel-zone | ✅ 2026-12-09: `hyatt-vivid-grand-island` updated to Mondrian Cancún (no longer adults-only per Travelocity; guide best-adults-only-all-inclusive-cancun still lists it: fix) |
| 262 | Mezcal Boutique Hotel / Eco-Hotel El Rey del Caribe / Sina Suites / Kabah Boutique / Residence Inn Cancún Hotel Zone / City Express Cancún / Fairfield Inn Cancún Downtown | hotel-zone | ✅ 2026-12-09: added `eco-hotel-el-rey-del-caribe`, `sina-suites-cancun`, `kabah-boutique-hotel` (no official site), `residence-inn-by-marriott-cancun-hotel-zone`, `city-express-by-marriott-cancun`, `fairfield-inn-and-suites-cancun-downtown`; Mezcal skipped: no official site, name unclear |
| 263 | Hotel Shibari Tulum | tulum | skipped 2026-12-09: no official website found |
| 264 | Family Selection at Grand Palladium Costa Mujeres / AVA Resort Cancún | costa-mujeres | ✅ 2026-12-09: added `family-selection-at-grand-palladium-select-costa-mujeres` and `ava-resort-cancun` (AVA is in the Hotel Zone, Km 25.3) |
| 265 | Ventus at Marina El Cid / Ventus Ha' at Marina El Cid / Hacienda Morelos Beachfront | puerto-morelos | ✅ 2026-12-09: added `ventus-at-marina-el-cid-spa-and-beach-resort`; Ventus Ha' covered inside `hotel-marina-el-cid-spa-and-beach-resort`; Hacienda Morelos skipped: no official site |
| 266 | Hotel Paradise Suites / Bahía Tolok / Plaza Almendros / Casa Bonita and Villas (Isla Mujeres) | isla-mujeres | skipped 2026-12-09: no official websites found for any of the four |
| 267 | One Playa del Carmen / Illusion Hotel Boutique / Hacienda Real del Caribe / Casa Colibrí / City Express Suites Playa del Carmen | playa-del-carmen | skipped 2026-12-09: One PDC can't be confirmed open; City Express Suites PDC delisted; the other three have no official site |
| 268 | Park Hyatt Riviera Maya (opening ~Jan 2027: add after it opens) | riviera-maya | |
| 269 | one Cancún Centro | downtown | ✅ added as `one-cancun-centro` (2026-12-10; pin from Expedia, no photo yet) |
| 270 | ibis Cancún Centro | downtown | ✅ added as `ibis-cancun-centro` (2026-12-10; pin estimated: check it, no photo yet) |
| 271 | Margaritaville Island Reserve Riviera Maya (adults-only, Km 27.5) | puerto-morelos | ✅ added as `margaritaville-island-reserve-riviera-maya` (2026-12-10; pin estimated) |
| 272 | Mayan Monkey Cancún (Km 9.5) | hotel-zone | ✅ added as `mayan-monkey-cancun` (2026-12-10; pin estimated, no photo yet) |
| 273 | SLS Cancún (Puerto Cancún, 45 suites) | hotel-zone | ✅ added as `sls-cancun` (2026-12-10; alias 'SLS Cancún' removed from sls-playa-mujeres) |
| 274 | City Express Junior by Marriott Cancún | downtown | ✅ added as `city-express-junior-by-marriott-cancun` (2026-12-10; pin from Expedia) |
| 275 | City Express by Marriott Cancún Aeropuerto | other | ✅ added as `city-express-by-marriott-cancun-aeropuerto` (2026-12-10; pin estimated) |
| 276 | City Express Plus by Marriott Cancún Aeropuerto Riviera | south-cancun | ✅ added as `city-express-plus-by-marriott-cancun-aeropuerto-riviera` (2026-12-10; pin from Expedia) |
| 277 | Etéreo, Auberge Collection (Kanai) | riviera-maya | ✅ added as `etereo-auberge-collection` (2026-12-10; no photo yet) |
| 278 | Kimpton Tres Rios (ex Hacienda Tres Ríos, reopened Sept 2026) | riviera-maya | ✅ added as `kimpton-tres-rios-all-inclusive` (2026-12-10; pin estimated, no photo, no ratings yet: new listing under 50 reviews) |
| 279 | The St. Regis Kanai Resort, Riviera Maya | riviera-maya | ✅ added as `st-regis-kanai-resort-riviera-maya` (2026-12-10; pin estimated) |
| 280 | Aloft Playa del Carmen | playa-del-carmen | ✅ added as `aloft-playa-del-carmen` (2026-12-10; pin estimated) |
| 281 | Residence Inn by Marriott Playa del Carmen | playa-del-carmen | ✅ added as `residence-inn-playa-del-carmen` (2026-12-10; pin estimated, no photo yet) |
| 282 | Courtyard by Marriott Playa del Carmen (ex Wyndham Garden) | playa-del-carmen | ✅ added as `courtyard-playa-del-carmen` (2026-12-10; pin estimated, no ratings yet) |
| 283 | Hotel Esencia (Xpu-Ha) | riviera-maya | ✅ added as `hotel-esencia` (2026-12-10; pin estimated) |
| 284 | The Westin Cozumel | other | ✅ added as `the-westin-cozumel` (2026-12-10; pin estimated; renovation until Dec 15, 2026 per Expedia) |
| 285 | Kimpton Aluna Resort Tulum | tulum | ✅ added as `kimpton-aluna-resort-tulum` (2026-12-10; pin estimated, no photo yet) |
| 286 | Azulik Tulum (adults-only) | tulum | ✅ added as `azulik-tulum` (2026-12-10; pin estimated) |
| 287 | Hotel Akumal Caribe | riviera-maya | ✅ added as `hotel-akumal-caribe` (2026-12-10; pin estimated) |
| 288 | BE Destination Tulum (ex Be Tulum) | tulum | ✅ added as `be-destination-tulum` (2026-12-10; pin estimated) |
| 289 | Hotel Calypso Cancún (Km 4.8) | hotel-zone | skipped 2026-12-10: no official website found |
| 290 | Omni Puerto Aventuras Beach Resort | riviera-maya | ✅ added as `puerto-aventuras-hotel-and-beach-club` (2026-12-21; Expedia h42496572 has 2026 reviews; no official site, pin estimated). Earlier note: skipped 2026-12-10: can't confirm it is open (listing now shows PA Beach Club & Hotel) |
| 291 | El Cozumeleño Beach Resort | other | skipped 2026-12-10: no official website found |
| 292 | Sunscape Sabor Cozumel | other | skipped 2026-12-10: temporarily closed by Hyatt |
| 293 | The Yucatan Playa del Carmen, Tapestry Collection | playa-del-carmen | skipped 2026-12-10: Expedia says closed for renovation until Apr 2028; can't confirm open |
| 294 | El Taj Oceanfront / Senses Riviera Maya / Hotel LunaSol / Playa Maya by MIJ / Playa Palms | playa-del-carmen | skipped 2026-12-10: no official websites found |
| 295 | Fiesta Inn Playa del Carmen | playa-del-carmen | skipped 2026-12-10 and 2026-12-11: official page (fiestamericanatravelty.com) could not be opened from the cloud; Travelocity shows it open (129 rooms): retry |
| 296 | Downtown Cancún: Hacienda de Castilla, Suites Gaby, Grand City, Hotel Alux, Hotel & Suites Nader, Bonampak, Kin Mayab (maybe now Selina Cancún Downtown), Antillano; Plaza Caribe retried | downtown | skipped 2026-12-11: no official websites found |
| 298 | Hotel Parador Cancún | downtown | ✅ added as `hotel-parador-cancun` (2026-12-11; officialUrl = Hoteles Kavia's own booking page; pin estimated, no photo) |
| 299 | City Express Suites by Marriott Cancún Aeropuerto Riviera | south-cancun | skipped 2026-12-11: Marriott/Expedia listings redirect (looks delisted or merged into the City Express Plus) |
| 300 | Breathless Cancún Soul / Wyndham Alltra Cancún / Andaz Mayakoba / Grand Hyatt PDC / Thompson PDC / Hilton Playa del Carmen | | already on the site under new names (amare-cancun, sunscape-cancun-resort-and-spa, alila-mayakoba, devossion-by-live-aqua-playa-del-carmen, hyatt-centric-playa-del-carmen, hyatt-vivid-playa-del-carmen); aliases added 2026-12-11 |
| 301 | The Grand Mayan at Vidanta Riviera Maya | riviera-maya | ✅ added as `the-grand-mayan-vidanta-riviera-maya` (2026-12-11; pin estimated) |
| 302 | Papaya Playa Project | tulum | ✅ added as `papaya-playa-project` (2026-12-11; pin estimated) |
| 303 | Nômade Tulum | tulum | ✅ added as `nomade-tulum` (2026-12-11; pin estimated, no photo) |
| 304 | Casa Malca | tulum | ✅ added as `casa-malca` (2026-12-11; pin estimated) |
| 305 | La Valise Tulum | tulum | ✅ added as `la-valise-tulum` (2026-12-11; officialUrl = SLH page, pin estimated) |
| 306 | Hotel B Cozumel | other | ✅ added as `hotel-b-cozumel` (2026-12-11; no photo) |
| 307 | Casa Mexicana Cozumel | other | skipped 2026-12-11: official website not confirmed (two different domains in listings) |
| 308 | Quinta Avenida boutiques: Hotel Lunata, Quinto Sol Boutique, Senses Quinta Avenida | playa-del-carmen | skipped 2026-12-11: no official websites found |
| 309 | Grand Luxxe / Grand Bliss at Vidanta, Mar del Cielo, Selina Tulum, Mi Amor Tulum, Coco Tulum | | ✅ 2026-12-12: see rows 311–330; Mar del Cielo not found; Selina Tulum skipped (official site blocked, can't confirm open); Coco Tulum skipped (no official site, mixed listings) |
| 310 | Extend-list row (2026-12-12) | | ✅ done 2026-12-13: see rows 332–349 |
| 311 | Grand Luxxe at Vidanta Riviera Maya | riviera-maya | ✅ added as `grand-luxxe-at-vidanta-riviera-maya` (2026-12-12; pin shared with Grand Mayan) |
| 312 | The Grand Bliss at Vidanta Riviera Maya | riviera-maya | ✅ added as `the-grand-bliss-at-vidanta-riviera-maya` (2026-12-12; pin shared) |
| 313 | The Bliss at Vidanta Riviera Maya | riviera-maya | ✅ added as `the-bliss-at-vidanta-riviera-maya` (2026-12-12; pin shared, no photo) |
| 314 | Mayan Palace Riviera Maya | riviera-maya | ✅ added as `mayan-palace-riviera-maya` (2026-12-12; pin shared; no ratings: TripAdvisor score unclear) |
| 315 | Catalonia Yucatán Beach (Puerto Aventuras) | riviera-maya | ✅ added as `catalonia-yucatan-beach` (2026-12-12; pin estimated) |
| 316 | Mi Amor by La Zebra (adults-only) | tulum | ✅ added as `mi-amor-by-la-zebra` (2026-12-12; pin estimated: check it) |
| 317 | Ahau Tulum | tulum | ✅ added as `ahau-tulum` (2026-12-12; pin estimated) |
| 318 | Ana y José Hotel & Beach Club | tulum | ✅ added as `ana-y-jose-hotel-and-beach-club` (2026-12-12; pin estimated) |
| 319 | Diamante K | tulum | ✅ added as `diamante-k` (2026-12-12; pin estimated: check it, no photo) |
| 320 | Jashita Hotel (Soliman Bay) | tulum | ✅ added as `jashita-hotel` (2026-12-12; pin estimated) |
| 321 | Occidental Cozumel | other | ✅ added as `occidental-cozumel` (2026-12-12; pin estimated, no photo) |
| 322 | Hotel Indigo Playa del Carmen | playa-del-carmen | ✅ added as `hotel-indigo-playa-del-carmen` (2026-12-12; pin estimated) |
| 323 | Eurostars Hacienda Vista Real (Playacar) | playa-del-carmen | ✅ added as `eurostars-hacienda-vista-real` (2026-12-12; pin estimated, no photo) |
| 324 | Dreams Cozumel Cape Resort & Spa | other | ✅ added as `dreams-cozumel-cape-resort-and-spa` (2026-12-12; pin estimated, no photo) |
| 325 | Zel Cozumel (ex Meliá Cozumel) | other | ✅ added as `zel-cozumel` (2026-12-12; reopened fall 2026; pin estimated, no photo) |
| 326 | Fiesta Inn Express Cancún Cumbres (ex Hampton Inn Cumbres) | downtown | ✅ added as `fiesta-inn-express-cancun-cumbres` (2026-12-12; no photo) |
| 327 | Four Points by Sheraton Cancún Centro | downtown | ✅ added as `four-points-by-sheraton-cancun-centro` (2026-12-12) |
| 328 | Comfort Inn Cancún Aeropuerto | other | ✅ added as `comfort-inn-cancun-aeropuerto` (2026-12-12; no photo) |
| 329 | Hotel Kavia Plus Cancún | downtown | ✅ added as `hotel-kavia-plus-cancun` (2026-12-12; no photo) |
| 330 | Hotel Kavia Cancún | downtown | ✅ added as `hotel-kavia-cancun` (2026-12-12; no photo) |
| 331 | Skipped 2026-12-12: Fiesta Inn Playa del Carmen (official site blocked, 3rd night), Our Habitas Tulum (looks closed), Sanará Tulum (now Lula Tulum, closed until Jul 2027: add then), PA Beach Club & Hotel, Scuba Club Cozumel, The Palm at Playa, Petit Lafitte, HM Playa del Carmen, Riviera Maya Suites, Pelicano Inn, Porto Playa, Rancho Sak-Ol, Casa El Moro, We Hotel, Jolie Jungle, Casa Om, Amar Inn, Casitas Kinsol, Casa Tortugas, Casa Barco, La Sirenita (no official sites); voco Cancún Zona Hotelera (not open yet); Real Inn Cancún, Holiday Inn Express Cancún ZH, Ramada Cancún City (can't confirm open); La Quinta Cancún = `wyndham-garden-cancun-downtown` (alias added) | | |
| 332 | Hotel Caribe Internacional Cancún by Kavia | downtown | ✅ added as `hotel-caribe-internacional-cancun` (2026-12-13; pin estimated, no photo) |
| 333 | Suites Cancún Center by Kavia | downtown | ✅ added as `suites-cancun-center` (2026-12-13; pin estimated, no photo) |
| 334 | Avani Cancún Airport (ex NH Cancún Airport) | other | ✅ added as `avani-cancun-airport` (2026-12-13; no photo; no ratings yet: only an old Expedia copy opened) |
| 335 | Moon Palace Nizuc – Cancún (own site + TripAdvisor page, separate from moon-palace-cancun) | south-cancun | ✅ added as `moon-palace-nizuc-cancun` (2026-12-13; pin estimated; no ratings yet: TripAdvisor page showed two scores) |
| 336 | WorldMark Isla Mujeres | isla-mujeres | ✅ added as `worldmark-isla-mujeres` (2026-12-13; pin estimated) |
| 337 | Heaven at Hard Rock Hotel Riviera Maya (own TripAdvisor page) | riviera-maya | ✅ added as `heaven-at-hard-rock-hotel-riviera-maya` (2026-12-13; pin estimated) |
| 338 | The Explorean Cozumel | other | ✅ added as `the-explorean-cozumel` (2026-12-13; pin estimated) |
| 339 | Mezzanine by La Zebra | tulum | ✅ added as `mezzanine-by-la-zebra` (2026-12-13; pin estimated; ratings to add) |
| 340 | Encantada Tulum | tulum | ✅ added as `encantada-tulum` (2026-12-13; pin estimated) |
| 341 | Dune Boutique Hotel Tulum | tulum | ✅ added as `dune-boutique-hotel-tulum` (2026-12-13; pin estimated, no photo) |
| 342 | Amansala Tulum | tulum | ✅ added as `amansala-tulum` (2026-12-13; pin estimated) |
| 343 | Hotel Bardo (Tulum, La Veleta) | tulum | ✅ added as `hotel-bardo-tulum` (2026-12-13; pin estimated: check it, no photo; ratings to add) |
| 344 | Chablé Maroma | riviera-maya | ✅ added as `chable-maroma` (2026-12-13; pin estimated, no photo; ratings to add) |
| 345 | The Estates at Vidanta Riviera Maya | riviera-maya | ✅ added as `the-estates-at-vidanta-riviera-maya` (2026-12-13; no public reviews yet) |
| 346 | Casa Nizuc, a Tribute Portfolio Resort (Km 23.2; scheduled to open Dec 8, 2026) | hotel-zone | left out 2026-12-13: opening not confirmed yet; add once it has reviews |
| 347 | Skipped 2026-12-13: El Cid La Ceiba (closed until Dec 31, 2026: retry Jan), Kore Tulum (closed until Nov 2028), Legacy Resort at Vidanta and Jungala Hotel (can't confirm open), Gamma Cancún Centro (now listed as Mex Hoteles, no official page), Oasis Cancún Lite (no official page), Ocean View Cancún Arenas, La Amada, Casa del Mar Cozumel, Blue Angel Resort, Hotel Bonita Tulum, Akumal Bay, Terracaribe, The Boat House, Yurinn, The Mint Isla Mujeres, Casa del Jaguar, Hotel Del Sol (no official sites / can't confirm); Grand Oasis Cancún = `grand-oasis-cancun` (alias added) | | |
| 348 | ✅ done 2026-12-14 (see rows 350–371). Was: **Extend the list next night**: Hotel Villa Palmeras Cancún, Hive Cancún, Casa Ixchel Isla Mujeres, Isla Retreats, Cabañas Puerto Morelos, Golden Shores Crown Paradise (check if part of Crown Paradise), Senses Riviera Maya by Artisan, Tukan Hotel & Beach Club, Radhoo Tulum, Una Vida Tulum, Aventura Spa Palace (check status); Oh! Cancún and Smart Cancún after Dec 15; El Cid La Ceiba after Dec 31 | | |
| 349 | Need Booking.com/Google ratings (from a browser): all 14 hotels added 2026-12-13 and the 10 backfilled that night | | |
| 350 | Hive Cancún (by G Hotels; joining Tribute Portfolio) | downtown | ✅ added as `hive-cancun` (2026-12-14; pin estimated; Marriott page not taking bookings yet) |
| 351 | Hotel Bahía Chac Chi (row 213 retried: official site found) | isla-mujeres | ✅ added as `hotel-bahia-chac-chi` (2026-12-14; pin from Expedia map, no photo) |
| 352 | Casa de los Sueños Isla Mujeres (row 212 retried: official site found) | isla-mujeres | ✅ added as `casa-de-los-suenos-isla-mujeres` (2026-12-14; pin estimated, no photo) |
| 353 | Cuxos Hotel Isla Mujeres | isla-mujeres | ✅ added as `cuxos-hotel-isla-mujeres` (2026-12-14; pin estimated, no photo) |
| 354 | Hacienda Morelos Beachfront Hotel (row 265 retried: official site found) | puerto-morelos | ✅ added as `hacienda-morelos-beachfront-hotel` (2026-12-14; pin estimated, no photo) |
| 355 | Arrecifes Suites Puerto Morelos | puerto-morelos | ✅ added as `arrecifes-suites-puerto-morelos` (2026-12-14; pin estimated, no photo) |
| 356 | Mex Hoteles Cancún (ex Gamma Cancún Centro, row 347) | downtown | ✅ added as `mex-hoteles-cancun` (2026-12-14; pin estimated) |
| 357 | Hotel Adhara Express Cancún (ex Hotel Margaritas, rows 128/140) | downtown | ✅ added as `adhara-express-cancun` (2026-12-14; pin from Expedia map, no photo) |
| 358 | Casa Tortugas Boutique Suites (Cancún Km 6.5; row 331 retried) | hotel-zone | ✅ added as `casa-tortugas-boutique-suites-cancun` (2026-12-14; pin estimated) |
| 359 | Imperial Las Perlas Cancún (row 129 retried: official site found) | hotel-zone | ✅ added as `imperial-las-perlas-cancun` (2026-12-14; pin from Expedia map) |
| 360 | Hotel La Semilla, Playa del Carmen | playa-del-carmen | ✅ added as `hotel-la-semilla-playa-del-carmen` (2026-12-14; Marriott Design Hotels page; pin estimated) |
| 361 | Radhoo Tulum | tulum | ✅ added as `radhoo-tulum` (2026-12-14; officialUrl = Mr & Mrs Smith page; pin estimated) |
| 362 | Una Vida Tulum | tulum | ✅ added as `una-vida-tulum` (2026-12-14; officialUrl = Mr & Mrs Smith page; pin estimated) |
| 363 | La Zebra, an SLH Hotel | tulum | ✅ added as `la-zebra-tulum` (2026-12-14; pin estimated) |
| 364 | Motto by Hilton Tulum | tulum | ✅ added as `motto-by-hilton-tulum` (2026-12-14; pin estimated) |
| 365 | TAGO Tulum, an SLH Hotel | tulum | ✅ added as `tago-tulum` (2026-12-14; pin estimated; adults-only unclear: Expedia vs Hilton) |
| 366 | Bespoke Tulum, an SLH Hotel (Tankah) | tulum | ✅ added as `bespoke-tulum` (2026-12-14; pin estimated) |
| 367 | Wakax Hacienda – Cenote & Boutique Hotel | tulum | ✅ added as `wakax-hacienda-cenote-and-boutique-hotel` (2026-12-14; pin estimated) |
| 368 | Moxy Tulum | tulum | ✅ added as `moxy-tulum` (2026-12-14; opened 2025; pin estimated) |
| 369 | Nest Tulum | tulum | ✅ added as `nest-tulum` (2026-12-14; officialUrl = Mr & Mrs Smith page; pin estimated) |
| 370 | Skipped 2026-12-14: Hotel Villa Palmeras, Casa Ixchel, Cabañas Puerto Morelos, Senses Riviera Maya by Artisan, Tukan Hotel & Beach Club, PDC boutiques (Mvngata, La Pasión Colonial, Aventura Mexicana, Hotel Cielo, Be Playa, Barrio Latino, BRIC, Antera): no official sites; Isla Retreats (vacation rentals); Golden Shores = part of `crown-paradise-club-cancun`; The Royal Caribbean = probably renamed `the-royal-cancun` (same TripAdvisor page); Aventura Spa Palace = now part of Hard Rock Hotel Riviera Maya (per Redweek; alias not added yet: confirm); Zoëtry Villa Rolandi (still closed); Ceiba del Mar (can't confirm open); XELA Tulum (no TripAdvisor page, same Km 8.7 as Encantada: check); The Mermaid & The Pearl, Lotus Beach Hotel (official sites found, no readable reviews: retry) | | |
| 370a | ⭐ Re-add (Esteban 2026-12-15) | | ✅ done 2026-12-15: added `hotel-plaza-caribe`, `maria-del-mar-beach-hotel-isla-mujeres`, `hotel-villa-palmeras-cancun` (it is near the airport, area other), `casa-ixchel-isla-mujeres`, `senses-riviera-maya-by-artisan` (Playa Paraíso, area riviera-maya), `tukan-hotel-playa-del-carmen`, `mvngata-beach-hotel`, `la-pasion-colonial-hotel-boutique-by-bunik`, `hotel-cielo-playa-del-carmen`, `be-playa-hotel-boutique-rooftop-bar`, `hotel-barrio-latino`, `bric-hotel-spa`, `antera-hotel-residences` (official site anterahotel.com not opened yet: add officialUrl/photo), `the-mermaid-and-the-pearl-isla-mujeres` (no ratings: under 50 reviews), `lotus-beach-hotel-isla-mujeres`. Skipped: Cabañas Puerto Morelos (closed until Jul 2027: retry then), Aventura Mexicana (demolished 2024); Hotel Margaritas = `adhara-express-cancun` (row 357). All pins estimated or from Expedia maps; most have no photo |
| 371 | ✅ 2026-12-15: added `smart-cancun-by-oasis`, `oh-cancun-the-urban-oasis-and-beach-club` (adults-only per official site; Expedia still says kids welcome), `all-ritmo-cancun-resort-and-waterpark` (no official site). **Next to try**: El Cid La Ceiba (after Dec 31), Muaré Tulum, Aldea Canzul, Olas Tulum, Hotel Tiki Tiki Tulum (Mr & Mrs Smith pages), Bloom Tulum; then extend from TripAdvisor's Playa del Carmen / Puerto Morelos lists with a web search that excludes booking sites (it found official sites for several "no official site" rows) | | |
| 372 | Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-14 (Cancún-area ones also need TripAdvisor) and the 10 backfilled that night | | |
| 373 | Need Booking.com/Google ratings (from a browser): the 18 hotels added 2026-12-15 and the 10 backfilled that night (Cuxos and Kavia Plus still have under 50 TripAdvisor reviews) |
| 374 | ✅ 2026-12-16 re-adds of older "no official site" skips (no official site is no longer a reason to skip). Hotel Zone: `ocean-view-cancun-arenas` (row 110), `ocean-dream-cancun-by-guruhotel` (row 127), `bsea-cancun-plaza-hotel` (row 139), `nilu-cancun-zona-hotelera-by-selina` (rows 181 and 130: Cancún Clipper Club is the same property, alias added), `sotavento-hotel-yacht-club` (row 208), `hotel-casa-turquesa` (row 229), `hotel-calypso-cancun` (row 289; it is at Km 4). Downtown: `suites-malecon-cancun` (row 218), `hotel-hacienda-de-castilla`, `suites-gaby`, `grand-city-hotel-cancun`, `hotel-alux-cancun`, `hotel-bonampak-cancun`, `hotel-antillano` (row 296). Isla Mujeres: `na-balam-beach-hotel-isla-mujeres` (rows 116/222), `hotel-villa-kiin-isla-mujeres` (row 222), `rocamar-hotel-panoramico-isla-mujeres` (row 221), `hotel-posada-del-mar-isla-mujeres` (row 232), `nautibeach-condos-isla-mujeres` (row 220), `el-milagro-beach-hotel-and-marina` (row 215). All: no official site, no photo, most pins estimated or from Expedia maps. **Next to try**: Ambiance Suites Cancún (open, TripAdvisor 4.1; it is DOWNTOWN at Av. Tulum 227, not Hotel Zone), Hotel & Suites Nader (maybe renamed Suites Nader by The Spot: confirm), Selina Cancún Downtown (ex Kin Mayab: confirm open), Oasis Cancún Lite (check area), Icaco Island Village (4-unit condo, borderline), Isla Mujeres: Hotel La Joya, Casa Coco, Paradise Suites, Bahía Tolok, Plaza Almendros, Casa Bonita, The Mint, Casa del Jaguar, Hotel Del Sol; then Muaré Tulum, Aldea Canzul, Olas Tulum, Tiki Tiki Tulum, Bloom Tulum | | |
| 375 | Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-16 and the 10 backfilled that night. Also need TripAdvisor re-read (only a stale cached copy opened, so left out): hotel-antillano, hotel-bonampak-cancun, suites-gaby, grand-city-hotel-cancun, na-balam-beach-hotel-isla-mujeres, hotel-bardo-tulum; Expedia re-read: hotel-posada-del-mar-isla-mujeres, nautibeach-condos-isla-mujeres. Still under 50 reviews: kimpton-tres-rios-all-inclusive (TA 12), st-regis-costa-mujeres-resort-cancun (TA 44); courtyard-playa-del-carmen has no Courtyard listing yet (TripAdvisor still shows the old Wyndham Garden) |
| 376 | ✅ 2026-12-17 (row 374 "next to try"): added Downtown `ambiance-suites-cancun`, `suites-nader-by-the-spot` (ex Hotel & Suites Nader), `nilu-cancun-downtown-by-selina` (ex Kin Mayab / Selina Cancún Downtown), `hotel-del-sol-cancun` (the "Hotel Del Sol Isla Mujeres" is a budget hotel by the Puerto Juárez ferry on the mainland; area downtown); Isla Mujeres `icaco-island-village`, `hotel-la-joya-isla-mujeres`, `casa-coco-isla-mujeres`, `hotel-paradise-suites-isla-mujeres`, `bahia-tolok-isla-mujeres`, `hotel-plaza-almendros-isla-mujeres`, `casa-bonita-and-villas-isla-mujeres`, `the-mint-isla-mujeres`, `casa-del-jaguar-isla-mujeres`; Playa del Carmen `fiesta-inn-playa-del-carmen` (row 295 done; official site still blocked); Tulum `muare-tulum`, `aldea-canzul` (Expedia says closed Jun 2026–May 2028, Mr & Mrs Smith still sells it: check), `olas-tulum`, `hotel-tiki-tiki-tulum`, `bloom-tulum`. Skipped: Oasis Cancún Lite (booking-site name for the Km 16.5 Oasis complex = `grand-oasis-cancun`), Casa Nizuc (row 346: opening not confirmed, no reviews yet; retry), Hotel Bonita Tulum (no such hotel found). Most pins estimated; photos only for casa-bonita, casa-del-jaguar, bloom-tulum. **Next to try**: Casa Nizuc, El Cid La Ceiba (after Dec 31), XELA Tulum, Casa Violeta Tulum; then extend from TripAdvisor's Puerto Morelos, Playa del Carmen and Tulum lists | | |
| 377 | Need Booking.com/Google ratings (from a browser): the 19 hotels added 2026-12-17 and the 10 backfilled that night. TripAdvisor still to read: suites-nader-by-the-spot, nilu-cancun-downtown-by-selina, muare-tulum (only stale copies opened); under 50 reviews: bloom-tulum, casa-coco (Expedia), aldea-canzul (Expedia) |
| 378 | ✅ 2026-12-18 (extended from the plan's older skips and TripAdvisor lists): Downtown `hotel-plaza-kokai-cancun`; Isla Mujeres `francis-arlene-isla-mujeres` (adults-only), `hotel-belmar-isla-mujeres`, `hotel-xbulu-ha-isla-mujeres`, `hotel-marcianito-isla-mujeres`; Puerto Morelos `casa-el-moro-hotel-puerto-morelos`, `jolie-jungle-eco-hotel` (inland, Km 26.5 Ruta de los Cenotes), `amar-inn-puerto-morelos`, `buenos-dias-bed-and-breakfast-puerto-morelos`, `corales-suites-puerto-morelos`; Playa del Carmen `el-taj-oceanfront-and-beachside-condo-hotel`, `the-palm-at-playa`, `playa-palms-beach-hotel`, `hotel-lunata`, `hacienda-real-del-caribe` (rows 294/267/308 done); Tulum/Riviera `xela-tulum` (separate from Encantada), `casa-violeta-tulum`, `akumal-bay-beach-and-spa-resort` (row 191 done), `kanan-tulum`, `copal-tulum-hotel` (no officialUrl: copaltulumhotel.com not confirmed). Most pins estimated or from Expedia maps; photos only for xela-tulum, casa-violeta-tulum, akumal-bay, kanan-tulum, amar-inn. Skipped: Casa Nizuc and Grand Hyatt Cancún (Puerto Cancún) (opening not confirmed, no reviews: retry), Marazul Hotel Boutique (reviews say closed), Villas Marlin (condo rentals), Cabañas Puerto Morelos (closed until Jul 2027), Rancho Sak-Ol (long-term rentals only), Casitas Kinsol / Grand Hotel Gota de Sal / Casa Om (can't confirm open), Abbey del Sol (apartments), We Hotel (Expedia page gone). **Next to try**: Porto Playa Condo Hotel (open, Expedia 9.2), Hotel Las Palmas Isla Mujeres; Tulum: Ma'xanab, Pocna, Prana, Kai, Alaya, Sana Tulum, The Beach Tulum, Villa Pescadores, Cabañas Tulum | | |
| 379 | Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-18 and the 10 backfilled that night. TripAdvisor still to read: buenos-dias-bed-and-breakfast-puerto-morelos, corales-suites-puerto-morelos (stale copies), devossion-by-live-aqua-isla-mujeres, kimpton-tres-rios-all-inclusive; grand-oasis-riviera's TripAdvisor page is now titled "The Sens Riviera" (check if same hotel as `the-sens-riviera`); under 50 reviews: bloom-tulum, st-regis-costa-mujeres, nilu-cancun-downtown, the-mermaid-and-the-pearl | | |
| 380 | ✅ 2026-12-19: Hotel Zone `la-villa-du-golf-a-cancun` (Km 7.5 B&B); Isla Mujeres `hotel-las-palmas-isla-mujeres` (officialUrl laspalmasonisla.com not confirmed), `nilu-isla-mujeres-by-selina` (ex Poc-Na hostel), `chichis-and-charlies-isla-mujeres` (check `cuxos-hotel-isla-mujeres`: it may have mixed in Chichis facts), `suites-los-arcos-isla-mujeres`; Playa del Carmen `porto-playa-condo-hotel-and-beach-club`, `luciana-hotel-and-beach-club` (ex Playa Maya by MIJ, row 294; pin from official site), `riviera-maya-suites` and `pelicano-inn-playa-del-carmen` (row 331 done), `the-carmen-hotel-ocean-front` (ex We Uniq El Carmen, adults-only); Tulum `hotel-maxanab-tulum`, `pocna-tulum`, `prana-boutique-hotel-tulum`, `kai-tulum`, `alaya-tulum`, `sana-tulum`, `the-beach-tulum`, `cabanas-tulum-beach-hotel-and-spa`, `villa-pescadores-tulum`; Cozumel `el-cozumeleno-beach-resort` (row 291 done). All pins estimated except Luciana. Skipped: Casa Nizuc (still no opening news or reviews), Grand Hyatt Cancún (opening pushed to ~Dec 21: retry after), Pachamaya (management change, can't confirm facts). **Next to try**: Grand Hyatt Cancún (after Dec 21), Casa Nizuc, El Cid La Ceiba (after Dec 31), Hotel Ojo de Agua (Puerto Morelos; two Expedia listings), Hokhmah Heart Hotel, Velas Condos, Salvia Cancún, Extended Suites Cancún Cumbres; PDC: Hotel LunaSol, Quinto Sol, Senses Quinta Avenida, HM Playa del Carmen, Illusion, other Kavia hotels (hoteleskavia.com/playa-del-carmen) | | |
| 381 | Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-19 and the 6 backfilled that night (hotel-belmar, casa-tortugas, four-points-cancun-centro, francis-arlene, hive-cancun, hotel-caribe-internacional; buenos-dias, adhara-express, city-express-plus-aeropuerto, fiesta-inn-express-cumbres had nothing new confirmable). Also: chichis-and-charlies needs a live TripAdvisor read, luciana has no TripAdvisor page, villa-pescadores and kai-tulum need an Expedia read, buenos-dias still needs TripAdvisor |
| 382 | ✅ 2026-12-20: Downtown `extended-suites-cancun-cumbres`, `terracaribe-hotel-cancun`, `hotel-adhara-cancun` (the ex Radisson Hacienda; separate from Adhara Express), `hotel-tankah-cancun`; Puerto Morelos `hotel-and-beach-club-ojo-de-agua`; Playa del Carmen `petit-lafitte-beachfront-hotel-and-bungalows` (row 172 done, official site found), `hotel-lunasol-playa-del-carmen`, `hm-playa-del-carmen`, `senses-quinta-avenida-by-artisan` (rows 294/308 done); Tulum `hotel-shibari-tulum` (row 263 done), `coco-tulum-beach-club-hotel`; Cozumel `coral-princess-hotel-and-dive-resort`, `casa-mexicana-cozumel`, `playa-azul-cozumel-hotel`, `casa-del-mar-cozumel-hotel-and-dive-resort`, `blue-angel-resort-cozumel`, `hotel-b-unique-cozumel`, `ventanas-al-mar-cozumel`, `hotel-vista-del-mar-cozumel`, `hotel-barracuda-cozumel`. All pins estimated; photos only for Petit Lafitte and Ventanas al Mar. Skipped: Suites Quinto Sol (2-unit condo, 4 reviews, none since 2018: can't confirm open). **Next to try**: Grand Hyatt Cancún (after Dec 21), Casa Nizuc, Hotel Blue Star Cancún (22 reviews), El Cid La Ceiba (after Dec 31), Hokhmah Heart Hotel, Velas Condos, Salvia Cancún, La Amada, Illusion Boutique PDC, Kavia hotels PDC, Real Playa del Carmen, Casa Ticul; Cozumel: Scuba Club Cozumel, Hotel Puerto Libre, Hotel Cacao Spa, Hotel Casa Bahía Cozumel | | |
| 383 | Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-20 and the 6 backfilled that night (suites-gaby, hotel-bonampak, hotel-plaza-kokai, adhara-express, fiesta-inn-playa-del-carmen, hacienda-real-del-caribe). Expedia still to read: petit-lafitte, coco-tulum, and all Cozumel ones except coral-princess and casa-mexicana. TripAdvisor: hotel-lunasol (only a 2020 copy opened), ojo-de-agua (under 50 reviews on the current page). courtyard-playa-del-carmen still has only 7 Expedia reviews | | |
| 384 | ✅ 2026-12-21 Cancún area: Downtown `hostel-ka-beh-cancun`, `fiesta-party-hostel-cancun` (Tribe Hostels, ages 18–36), `hotel-maria-de-lourdes-cancun`, `hotel-soberanis-cancun` (no official sites; pins estimated; no photos). Mía Reef Isla Mujeres is already on the site (`mia-reef-isla-mujeres`). Skipped: voco Cancún Zona Hotelera (not open; same Km 5.5 site as Real Inn Cancún, which can't be confirmed open), Ramada Cancún City (duplicate: same address as `adhara-express-cancun`), Grand Royal Lagoon (closed Jul 2026–Apr 2027), El Pueblito Beach Hotel Cancún (looks closed), Orquideas Hostel (no reviews since 2019), Hotel Cristal Mar Isla Mujeres (no reviews), Casa Nizuc and Grand Hyatt Cancún (opening not confirmed, no reviews: retry). **Next to try**: Hostel Mundo Joven, Hostel Quetzal, The Boat House Cancún, Garrafón de Castilla, Hostel Natura, Moloch Hostel, Haina Hostal, Hostel El Corazón, Agavero Hostel, Mexicasa Cancún, Porto Fino Bay View Grand | | |
| 385 | ✅ 2026-12-21 Playa del Carmen: `hotel-banana-boutique-and-spa-playa-del-carmen`, `caribbean-paradise-hotel-and-spa-playa-del-carmen`, `hotel-riviera-del-sol-playa-del-carmen`, `illusion-boutique-hotel-playa-del-carmen` (row 267 Illusion done), `terrasse-hotel-playa-del-carmen` (no official sites, no photos; pins estimated except Banana). Skipped: Hotel 12 Bees by Kavia (Expedia page gone, retry), Unic Design Hotel (no review page found, retry). **Next to try**: Hotel Colonial PDC, Singular Dream Beach Residences, Balkon Boutique, Real Playa del Carmen, Casa Ticul; check whether Wyndham Garden PDC = `courtyard-playa-del-carmen` and whether "The Beachfront by The Fives" is a Fives hotel already on the site | | |
| 386 | ✅ 2026-12-21 Riviera Maya: `el-dorado-seaside-palms` (Km 95), `el-dorado-seaside-suites` (row 184), `las-villas-akumal`, `paamul-hotel`, `puerto-aventuras-hotel-and-beach-club` (row 290); all pins estimated, no photos. Skipped: Bel Air Collection Riviera Maya, Xpu-Ha (newest reviews 2018), Al Cielo Hotel, Xpu-Ha (can't confirm open). **Next to try**: Aventuras Club Lagoon, Porto Bello Gran Marina by GuruHotel | | |
| 387 | ✅ 2026-12-21 Tulum: `mia-tulum-resort` (ex Selina Tulum, Km 7.5), `holiday-inn-tulum-downtown` (officialUrl IHG, 2 official photos), `nueva-vida-de-ramiro` (officialUrl tulumnv.com not confirmed), `hotelito-azul` (MICHELIN Guide list), `suenos-tulum`. Skipped: El Pez (temporarily closed), Piedra Escondida (can't confirm open). Older Km 7–7.5 beach-road pins (ahau-tulum, aldea-canzul, coco-tulum-beach-club-hotel, the-beach-tulum, cabanas-tulum, dune-boutique-hotel-tulum) may sit in the sea: re-pin. **Next to try**: Casa Don Diego, Teetotum, Villa Las Estrellas, El Paraiso Hotel Tulum, Delek Tulum, Villas H2O, Elements Boutique, SIWA, Layla Tulum, Naala Tulum, Hotel Blanco Tulum, Era Hotel & Spa | | |
| 388 | Backfill 2026-12-21: viva-maya-by-wyndham, occidental-tucancun, viva-azteca-by-wyndham, akumal-bay-beach-and-spa-resort, the-royal-haciendas, marriott-cancun-all-inclusive, eurostars-hacienda-vista-real, imperial-las-perlas-cancun updated; st-regis-costa-mujeres (still under 50 reviews) and avani-cancun-airport had nothing new. Need Booking.com/Google ratings (from a browser): the 19 hotels added 2026-12-21 and these backfilled ones; eurostars-hacienda-vista-real needs a live TripAdvisor read; fiesta-party-hostel and hotel-soberanis need TripAdvisor | | |
| 389 | ✅ 2026-12-22 Cancún area: Downtown `the-quetzal-cancun` (ex Hostel Quetzal, same address; now a 21+ B&B), `moloch-hostel-cancun`, `the-boat-house-cancun` (adults-only; no live ratings: only stale copies opened); Hotel Zone `hostel-natura-cancun` (Km 9–9.5 lagoon side, not downtown), `porto-fino-bay-view-grand` (Km 9.5 condo building, owner rentals). No official sites, no photos, pins estimated. Skipped: Hostel Mundo Joven (newest review 2018, no live listing), Haina Hostal (newest review 2018, listings redirect), Hostel El Corazón (newest review 2017), Agavero Hostel (newest review Mar 2020, Expedia page gone) and Mexicasa Cancún (newest review Jan 2021, Expedia page gone): can't confirm open; Garrafón de Castilla (beach club open, but its 5 rooms can't be confirmed still rented; hotel listing has 44 reviews); Casa Nizuc and Grand Hyatt Cancún (no public reviews yet: retry). | | |
| 390 | ✅ 2026-12-22 Playa del Carmen: `hotel-colonial-playa-del-carmen` (by Kavia), `singular-dream-beach-residences` (Zazil-ha; not TripAdvisor's 'Singular Residence & Hotel'), `balkon-boutique-hotel-playa-del-carmen` (no official sites, no photos, pins estimated; Expedia ratings only). Skipped: Casa Ticul (closed Nov 2024 to at least Oct 2026, no sign of reopening: retry), Real Playa del Carmen (no official site, newest review Jan 2025, can't confirm open). Wyndham Garden PDC = `courtyard-playa-del-carmen` (alias already there). **Next to try**: The Beachfront by The Fives (separate adults-only hotel, not on the site yet). | | |
| 391 | ✅ 2026-12-22 Riviera Maya / Tulum: `aventuras-club-lagoon`, `porto-bello-gran-marina` (Puerto Aventuras), `casa-don-diego-tulum`, `teetotum-hotel-tulum`, `villa-las-estrellas-tulum` (Km 8 beach road), `el-paraiso-hotel-tulum` (by Playa Paraíso). No official sites, no photos, all pins estimated (check Villa Las Estrellas and El Paraíso are on land). Also check older Tulum pins: mi-amor-by-la-zebra (Km 4.1) sits near pocna-tulum (Km 1.5); diamante-k (Km 2.5) is north of kai-tulum (Km 0.5). **Next to try**: Delek Tulum, Villas H2O, Elements Boutique, SIWA, Layla Tulum, Naala Tulum, Hotel Blanco Tulum, Era Hotel & Spa. | | |
| 392 | Backfill 2026-12-22: nilu-cancun-downtown-by-selina, suites-nader-by-the-spot (Expedia rating from the old 'Hotel & Suites Nader' listing, same address), fiesta-party-hostel-cancun (TripAdvisor 4.9 live), hotel-soberanis-cancun, the-mermaid-and-the-pearl-isla-mujeres, hotel-maria-de-lourdes-cancun, hotel-alux-cancun updated; devossion-by-live-aqua-isla-mujeres (TripAdvisor/Expedia still show the old Izla reviews), courtyard-playa-del-carmen (no Courtyard TripAdvisor page; Expedia 7 reviews) and grand-city-hotel-cancun (pages wouldn't open) had nothing new. Need Booking.com/Google ratings (from a browser): the 14 hotels added 2026-12-22 and these backfilled ones; the-boat-house-cancun and hotel-soberanis-cancun need a live TripAdvisor read. | | |
| 393 | ✅ 2026-12-23 Cancún area: Isla Mujeres `villas-coco-resort-isla-mujeres` (adults-only; pin from Expedia map), `azulea-isla-mujeres-hotel-and-spa`; Hotel Zone `mayafair-design-hotel` (Km 8.5); Downtown `hotel-luma-by-kavia-cancun` (officialUrl = Kavia booking page; address conflict, left out), `viento-suites-cancun`. No photos, pins estimated except Villas Coco. Skipped: Casa Nizuc (no reviews yet), Grand Hyatt Cancún (opened Dec 21, 2026 per Hyatt, but no post-opening stay reviews: retry early Jan; 500 rooms, AI, 18+), Finest Riviera Cancún (opens ~Feb 2027), Grand Fiesta Americana Riviera Cancún (no reviews: retry), Punta Blanca Beach House (TripAdvisor says temporarily closed), The Eden by Desire Riviera Maya (same address as `desire-riviera-maya-resort`: maybe alias). **Next to try**: Hotel Mission Space 360, LOL-HA Hotel Boutique, Bartolome Oceanfront Suites, Balu Hotel, Hotel Isla Mujeres Centro, Areia Boutique Hotel (Puerto Morelos), Inna Resort & Spa, Hotel Las Palmas Puerto Morelos. | | |
| 394 | ✅ 2026-12-23 Playa del Carmen / Riviera Maya: `the-beachfront-by-the-fives` (adults-only, separate from `the-fives-beach-hotel`; check pin), `princess-family-club-riviera` (family section of the Grand Riviera/Sunset Princess complex, sold as its own hotel), `cache-hotel-boutique-adults-only`, `posada-mariposa-boutique-hotel` (newest reviews Feb 2026: check still open), `bahia-principe-escape-tequila` (Akumal, adults-only). Official photos for Beachfront, Princess Family Club, Cache, Tequila; all pins estimated. **Next to try**: Maya Villa Condo Hotel, Marquee Playa, Fabiola Condo Hotel, Chez Waffle (Puerto Aventuras), Coral Maya Condo Hotel, Villas Picalu, Del Sol Beachfront (Akumal), Villa Tortugas, Hacienda de la Tortuga. | | |
| 395 | ✅ 2026-12-23 Tulum / Cozumel: `delek-tulum` (Km 7), `villas-h2o-tulum` (La Veleta), `elements-boutique-hotel-tulum`, `siwa-tulum` (now "SIWA Wellness Villa Collection"; least certain pin), `naala-tulum`, `hotel-blanco-tulum` (Expedia now lists it as "Living Bloom, Concept Hotel"; alias added; not `bloom-tulum`), `era-hotel-and-spa-tulum`; Cozumel `villablanca-garden-beach-hotel`, `flamingo-boutique-hotel-cozumel`, `hotel-plaza-cozumel` (no live ratings: only Oct copies opened). No official sites, no photos, all pins estimated except Elements. Skipped: Casita de Maya Cozumel (Oct 2026 review says it looked closed). **Next to try (Cozumel)**: Mi Casa en Cozumel, Villa Aldora, The Landmark of Cozumel, Residencias Reef. | | |
| 396 | Backfill 2026-12-23: buenos-dias (TripAdvisor 4.5/169), the-boat-house-cancun (TripAdvisor 4.9/180, .ca page), chichis-and-charlies (TripAdvisor 3.4/133), casa-don-diego, the-quetzal, singular-dream, suites-los-arcos updated; aventuras-club-lagoon, hotel-marcianito, hostel-natura (Expedia 49 reviews) nothing new; st-regis (TA 47), kimpton-tres-rios (TA ~12), bloom-tulum (TA 13, Expedia 24) still under 50. Most hotels now have their extras filled; remaining gaps are fields no source gives. Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-23 and these backfilled ones. Live TripAdvisor still to read: princess-family-club-riviera, posada-mariposa, the-beachfront-by-the-fives, villas-coco, villablanca, hotel-plaza-cozumel; live Expedia: delek, elements, siwa, era, hotel-plaza-cozumel, bahia-principe-escape-tequila. | | |
| 397 | ✅ 2026-12-24 Cancún area (row 393 "next to try"): `lol-ha-hotel-boutique-cancun` (in Alfredo V. Bonfil by the airport, area south-cancun), `hotel-mission-space-360-cancun` (downtown Av. Cobá; only 5 reviews, single source Hoteles.com: pin imprecise, check), Isla Mujeres `bartolome-oceanfront-suites-isla-mujeres` (neighbour of Bahía Chac Chi, not a duplicate), `balu-hotel-isla-mujeres` (hotel-hostel), `hotel-isla-mujeres-centro` (30 reviews, no ratings); Puerto Morelos `areia-boutique-hotel-puerto-morelos`, `hotel-las-palmas-puerto-morelos` (under 10 reviews). No official sites, no photos; pins estimated for Balu, Isla Mujeres Centro, Areia. Skipped: Inna Resort & Spa, Puerto Morelos (no review listing anywhere, can't confirm open; innaresorts.com did not open: retry). | | |
| 398 | ✅ 2026-12-24 Playa del Carmen / Riviera Maya (row 394): `maya-villa-condo-hotel-and-beach-club` (check-in at El Taj), `marquee-playa-hotel` (ex KAYAK Luna; adults-only conflict MICHELIN vs Expedia, set false), `fabiola-condo-hotel`, Puerto Aventuras `chez-waffle-hotel-puerto-aventuras`, `coral-maya-stay-suites` (newest reviews May 2025; Expedia pin looks close to the water: check), `villas-picalu-studios-and-suites` (a second Expedia listing "Villas Picalu Lodge", Bahía Xaak 52, may be a separate property: check), Akumal `del-sol-beachfront-akumal`, `villa-tortugas-akumal` (newest TripAdvisor review Apr 2023: check still open), `hacienda-de-la-tortuga-akumal` (private condos). No official sites, no photos. | | |
| 399 | ✅ 2026-12-24 Cozumel (row 395): `mi-casa-en-cozumel`, `villa-aldora-cozumel` (divers only per reviews), `the-landmark-of-cozumel` (beach club across the road), `residencias-reef-cozumel` (private condos). No official sites, no photos; Aldora and Reef pins estimated. **Next**: extend the list from TripAdvisor's Cancún, Costa Mujeres, Puerto Morelos, Playa del Carmen, Riviera Maya, Tulum, Isla Mujeres and Cozumel lists (retry Grand Hyatt Cancún and Grand Fiesta Americana Riviera Cancún in early Jan once they have stay reviews; El Cid La Ceiba after Dec 31). | | |
| 400 | Backfill 2026-12-24: TripAdvisor added for princess-family-club-riviera (4.1/1,016), posada-mariposa (3.9/644), the-beachfront-by-the-fives (4.8/310), villas-coco (3.8/160), villablanca (3.7/405), hotel-plaza-cozumel (4.1/333, plus Expedia 9.2/1,001 and built 1998); Expedia added for delek-tulum (9.2/390), elements (9.0/996, built 2016), siwa (9.2/181), era (9.0/92; Expedia says no elevator: add to accessibility). Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-24 and these 10. TripAdvisor still to read: mi-casa-en-cozumel (only an Oct copy opened); del-sol-beachfront-akumal link is a ShowUserReviews page (swap for Hotel_Review). Seaweed: no official SEMA state report newer than 2026-12-18 (Playa del Carmen municipal semáforo of Dec 20 lists PDC beaches low; not applied). Beach cams: isla-mujeres page still shows SGeItpuqcEk (modified 2026-12-24) but oEmbed could not be fetched, so no ID changed. No cenotes tonight. | | |
| 401 | ✅ 2026-12-25 Cancún area: Downtown `hotel-blue-star-cancun` (adults-only conflict Kayak vs Expedia, set false), `hotel-santa-maria-cancun`, `casa-caribe-cancun` (Puerto Juárez by the Ultramar ferry; aka Casa Caracol Cancun Hostel); Isla Mujeres `hotel-sol-caribe-isla-mujeres`, `marias-kan-kin-isla-mujeres`, `ikal-island-garden-isla-mujeres` (21+, under 50 reviews, check-in at ICACO), `casa-azul-maya-isla-mujeres` (newest reviews Aug 2025: check still open). No official sites, no photos, no TripAdvisor pages found; pins estimated or from Expedia maps. Aliases Royal Uno added to `hilton-cancun-mar-caribe`. Skipped: Grand Hyatt Cancún (only review says guest was moved, "not ready to open"; it has a kids' club 4–12, so it is NOT 18+: retry Jan), Casa Nizuc (no reviews), Royal Islander and Golden Parnassus (can't confirm open), Zoëtry Villa Rolandi (closed for renovation), Holiday Inn Express Cancún ZH (newest review 2015). **Next to try**: Hotel Casa Caracol, Villas Keh, Rustic Hotel Isla Mujeres, Rooms el Batey, Punta Blanca (closed?), Inna Resort & Spa and Grand Fiesta Americana Riviera Cancún (Puerto Morelos stretch). | | |
| 402 | ✅ 2026-12-25 Playa del Carmen: `hotel-casa-colibri-playa-del-carmen` (3 official photos), `hotel-casaejido-playa-del-carmen` (least certain pin; separate "Casa Ejido" B&B listings not used), `soho-playa-hotel` (2 official photos), `hotel-las-golondrinas-playa-del-carmen`, `hotel-casa-de-las-flores-playa-del-carmen` (Kavia; 1 photo), `suites-corazon-playa-del-carmen` (no official site), `it-boutique-hotel-playa-del-carmen` (adults-only per Expedia only). All pins estimated from the street grid. Puerto Morelos: no eligible hotel left; **next to try** Hokhmah Heart Hotel, Posada Amor, Hotel Casa del Puerto by MIJ, Casita Blanca Condos, Aldea Maya-ha; check whether "Ventus Ha' at Marina El Cid" (1,216 TA reviews) needs its own page. **Next PDC**: Playa del Carmen Hotel, Posada Sian Kaan, 5th Avenue Hotel, Hotel 52, Quinta Margarita, Casa Melissa, Hotelito del Mar, Los Itzaes, The Elements Oceanfront, Vainilla B&B, Hotel Hul-Ku, Hostel 3B; retry Hotel 12 Bees and Unic Design Hotel. | | |
| 403 | ✅ 2026-12-25 Tulum: `zamas-hotel-tulum` (Km 5), `mereva-tulum` (ex Blue Sky Tulum, Tankah Bay; 3 official photos), `maya-tulum-by-g-hotels` (km conflict 5 vs 7; check pin), `caleta-tankah` (check pin on land), `hotel-panamera-tulum` (adults-only, Km 8.5), `casa-ganesh-tulum` (sister of ahau-tulum, 2 official photos). Pins estimated. Skipped: Layla Tulum (= `sana-tulum`), Park Hyatt Riviera Maya (not taking guests), Kore Tulum and Lula/Sanará (closed), Our Habitas and PavoReal (look closed), Lamat (newest review Apr 2024). **Next to try**: La Selva Mariposa, Villas Geminis, Playa Esperanza, Coco Unlimited, The Secret Garden, Cabañas La Luna, Kasa Hotel Parota, Posada Yum Kin, Mango Tulum, Coco Hacienda, Hotel Holistika, Mayan Monkey Tulum, Akumal Natura Glamping, Maria del Mar Tulum. | | |
| 404 | Backfill 2026-12-25: TripAdvisor added for balu-hotel-isla-mujeres (4.4/184) and coral-maya-stay-suites (4.3/111, old name Coral Maya Condo Hotel); small extras for hotel-luma-by-kavia, chez-waffle, azulea, hotel-colonial-playa-del-carmen; villas-picalu, viento-suites, lol-ha, mi-casa-en-cozumel nothing new (under 50 TA reviews or no page; chez-waffle and mi-casa TA pages showed two scores: re-read from a browser). Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-25 and these 10; the 7 Cancún ones also need TripAdvisor. Seaweed: no official SEMA report newer than 2026-12-18. Beach cams: oEmbed blocked, no ID changed; pending IDs to confirm: emporio dF84IWWlLaQ, cozumel-presidente lTwfmHr_QdQ, cozumel-underwater JRY3NPhit3w, bacalar xH2Rwt6EtZA; the webcamsdemexico Playas index no longer lists Cancún Park Royal or Xel-Há (cam pages blocked, not removed: confirm). |
| 405 | ✅ 2026-12-26 Cancún area: Isla Mujeres `hotel-casa-caracol-isla-mujeres` (Av. Hidalgo; NOT the same as `casa-caribe-cancun`), `villas-keh-isla-mujeres` (vacation villas; least certain pin; unit size conflict), `rustic-hotel-isla-mujeres` (may be the old Hotel Isleño at the same address: check, add alias); Downtown `hotel-los-girasoles-cancun`, `palette-hotel-batab-cancun`. Puerto Morelos: `hokhmah-heart-hotel-puerto-morelos` (km 15.5 Ruta de los Cenotes), `aldea-maya-ha-puerto-morelos` (km 3.5), `ventus-ha-at-marina-el-cid-spa-and-beach-resort` (third El Cid property, opened Nov 2021, separate from Ventus; TripAdvisor rating still to read live; room count conflict), `greta-puerto-morelos` (adults-only aparthotel; least certain pin). No official sites/photos except Ventus Ha' (2 official photos); all pins estimated. Skipped: Rooms el Batey (no listing found), Inna Resort & Spa (still no reviews), Grand Fiesta Americana Riviera Cancún (no stay reviews: retry Jan), Posada Amor (looks closed since 2019), Hotel Casa del Puerto by MIJ (closed May 2023, no reviews since), Casita Blanca Condos (no review since Aug 2022), Rancho Sak-Ol, Gota de Sal, Casitas Kinsol (can't confirm open), Cabañas Puerto Morelos (temporarily closed), Grand Royal Lagoon (closed to Apr 2027), Elements of the Island, Hotel Rivemar (can't confirm open). | | |
| 406 | ✅ 2026-12-26 Playa del Carmen: `posada-sian-kaan-playa-del-carmen` (no kids 9 and under), `hotel-52-playa-del-carmen` (Sunday Hotel 52), `quinta-margarita-boho-chic-hotel` (Calle 32), `casa-melissa-playa-del-carmen`, `hotelito-del-mar-playa-del-carmen`, `hotel-los-itzaes-playa-del-carmen`. Tulum: `playa-esperanza-tulum` (Km 2.5), `coco-unlimited-tulum` (Km 8, separate from coco-tulum-beach-club-hotel), `the-secret-garden-tulum` (La Veleta, Expedia pin), `cabanas-la-luna-tulum` (Km 6.5; official pin looked inland, adjusted: check). No official sites/photos except Cabañas La Luna (officialUrl, no usable photo); pins estimated. Skipped: Playa del Carmen Hotel (newest review Oct 2022), 5th Avenue Hotel (closed per Jan 2024 review / no reviews since 2020), La Selva Mariposa (newest review Jan 2020; it is at Km 20 Tulum–Cobá road), Villas Geminis (newest reviews 2024). **Next to try**: PDC: The Elements Oceanfront, Vainilla B&B, Hotel Hul-Ku, Hostel 3B, Hotel 12 Bees, Unic Design Hotel; Tulum: Kasa Hotel Parota, Posada Yum Kin, Mango Tulum, Coco Hacienda, Hotel Holistika, Mayan Monkey Tulum, Akumal Natura Glamping, Maria del Mar Tulum; then extend from TripAdvisor lists. | | |
| 407 | Backfill 2026-12-26: TripAdvisor added for hotel-santa-maria-cancun (3.5/80), casa-caribe-cancun (3.1/134), marias-kan-kin-isla-mujeres (3.9/194, .ca page; re-read .com from a browser); small extras for casa-azul-maya (TA 35 reviews, no rating), hotel-blue-star (TA 23); nothing new for ikal-island-garden, hotel-sol-caribe (under 50 reviews), casa-de-las-flores, suites-corazon, the-quetzal (TripAdvisor blocked: re-read d552799, d5021974, d1150614). Cenotes enriched: agua-dulce, sac-aua, secreto-maya, chukum, vesica (agua-dulce/sac-aua officialUrl = Facebook per Wanderlog, not opened). Need Booking.com/Google ratings (from a browser): the 19 hotels added 2026-12-26 and these backfilled ones. Seaweed: no official SEMA report newer than 2026-12-18. Beach cams: oEmbed blocked again (permission prompt timed out), no ID changed. No new cenotes. |
| 408 | ✅ 2026-12-27 Cancún area / Puerto Morelos: Hotel Zone `coral-mar-cancun` (lagoon-side WIVC condo resort, no beach), Downtown `the-yellow-capsule-cancun` (Cumbres, airport side; TripAdvisor only a Sep copy opened: re-read); Puerto Morelos `abbey-del-sol-puerto-morelos`. Hotel Isleño (Isla Mujeres) = `rustic-hotel-isla-mujeres` (same address Av. Madero 8; aliases added). Skipped: Real Inn Cancún and Hotel Kinich (can't confirm open). Cancún-area candidates left, all under 100 reviews: Carmelina, Punta Piedra, The Soggy Peso, Zina's Guest House, Isla 33, Villa Makax (Isla Mujeres); Las Gaviotas, Residencial Tulipanes, Extended Stay Green 16, Amara Beachfront Condos (Cancún). | | |
| 409 | ✅ 2026-12-27 Playa del Carmen: `the-elements-oceanfront-playa-del-carmen`, `vainilla-bb-playa-del-carmen`, `hotel-hul-ku-playa-del-carmen`, `hostel-3b-playa-del-carmen` (now 3B Wellness Hotel & Hostel, 18+), `days-inn-playa-del-carmen` (ex Hotel 12 Bees by Kavia; 3 official Wyndham photos; under 50 reviews), `unic-design-hotel-playa-del-carmen` (official site blocked; adults-only unclear). Pins estimated except Vainilla/Days Inn/Unic (Expedia maps). | | |
| 410 | ✅ 2026-12-27 Riviera Maya / Tulum / Cozumel: `akumal-natura-glamping`, `maria-del-mar-tulum` (km and room conflicts left out), `hotel-holistika-tulum` (1 official photo), `mayan-monkey-tulum` (18+), `orchid-house-tulum-jungle` (2 official photos), `ikal-tulum`, `kin-ha-tulum-hotel`; Cozumel `hotel-villa-las-anclas-cozumel`, `tamarindo-bed-and-breakfast-cozumel`, `villa-escondida-bed-and-breakfast-cozumel` (adults-only), `villas-el-encanto-cozumel` (check pin on land). Skipped: Kasa Hotel Parota, Posada Yum Kin, Mango Tulum, Coco Hacienda (can't confirm open), El Cid La Ceiba and Caribo Cozumel (closed for renovation, Expedia says to Dec 2027/2028), Bel Air Riviera Maya, Casita de Maya, Maya Eco Village, Rancho Sak-Ol, Los Alcatraces, Coral Reef Inn, Casitas Kinsol, Amigos Hostel (closed or can't confirm open), Baldwin's Guest House (conflicting addresses). Azul Beach Riviera Cancún looks like it is now Margaritaville Riviera Cancún (check). **Next to try**: Villas Del Mar (Puerto Aventuras), Playa Caribe and Las Casitas (Akumal), Hotel Casa del Puerto by MIJ (check reopened); then extend from TripAdvisor lists. | | |
| 411 | Backfill 2026-12-27: TripAdvisor added for hotel-los-girasoles-cancun (3.9/150), palette-hotel-batab-cancun (3.6/76), ventus-ha (4.5/1,217); extras for hotel-casa-caracol, rustic-hotel, villas-keh, palette-batab, los-girasoles, cabanas-la-luna (wifi, spa; pool line conflicts with the guest booklet: check), aldea-maya-ha. Nothing new: greta-puerto-morelos (no TripAdvisor page), the-secret-garden-tulum (Expedia 4 reviews). Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-27 and these backfilled ones. Seaweed: no official SEMA state report newer than 2026-12-18 (Dec 20 PDC municipal semáforo only). Beach cams not checked: webcamsdemexico.com and YouTube blocked from the cloud. No cenote work tonight (time went to the hotel batch); next enrichment: the next 5 not-yet-enriched by review count. |
| 412 | ✅ 2026-12-28 Cancún area: Isla Mujeres `carmelina-hotel-isla-mujeres`, `isla-33-resort-and-villas-isla-mujeres` (owner-rented units; TA 45 reviews, no ratings), `villa-makax-isla-mujeres` (Sac Bajo cottages; 1 official photo; under 50 reviews); Cancún `residencial-tulipanes-cancun` (Alfredo V. Bonfil, area other; Expedia ratings only), `amara-cancun-beachfront-condos` (Puerto Juárez; no ratings; least certain pin: check). Skipped: Punta Piedra (newest review Apr 2024), The Soggy Peso rooms (newest room review May 2023), Zina's Guest House (newest review 2018), Las Gaviotas Hotel & Suites and Extended Stay Green 16 (newest reviews mid-2025; Green 16 reviews mention boarded-up doors: can't confirm open, retry), Mezcal Hotel/Hostel (name unclear), Hostel Mundo Joven, Haina Hostal (no listing). | | |
| 413 | ✅ 2026-12-28 Riviera Maya / Playa del Carmen / Tulum: `las-casitas-akumal` (pool conflict TA vs Oyster), `playa-caribe-akumal` (Half Moon Bay condos), `villas-del-mar-puerto-aventuras` (owner-rented condos); `meliora-by-bunik` (TA 3.9 vs Expedia 9.0), `hotel-playa-encantada-playa-del-carmen` (pin estimated: check), `the-strabon-tulum`, `turquoise-tulum-hotel` (ex Turquoise Petit Adults Only, now takes kids; pin estimated), `playa-canek-beachfront-eco-hotel` (adults-only, Km 8.3; no ratings: only an Oct Expedia copy opened, 7.4/273; check pin on land). No photos (no official sites). Skipped: Hotel Casa del Puerto by MIJ (still closed), Rancho Sak-Ol (newest review Jun 2025: retry), Playa 38, Luna Llena, El Punto, Hotel Caribeña (no recent reviews), Blue Veleta (15 reviews). **Next to try**: Casa Agape Tulum, Hotel Boutique Rato 10 / Koox Downtown (PDC), Magia Beachside Condo (PDC), Rancho Sak-Ol; retry Grand Hyatt Cancún, Grand Fiesta Americana Riviera Cancún, Casa Nizuc in early Jan; El Cid La Ceiba after Dec 31. | | |
| 414 | Backfill 2026-12-28: Expedia 8.2/403 added for unic-design-hotel (pool: none); extras for days-inn-playa-del-carmen (no spa), tamarindo-bb-cozumel (Oyster; pool conflict TA vs Oyster: check), villa-escondida-bb-cozumel; nothing new for hotel-mission-space-360, hotel-isla-mujeres-centro, hotel-las-palmas-puerto-morelos, the-yellow-capsule, areia-boutique, fabiola-condo-hotel (under 50 reviews or no TA page). Need Booking.com/Google ratings (from a browser): the 13 hotels added 2026-12-28 and these backfilled ones. Seaweed: no official SEMA report newer than 2026-12-18. Beach cams: isla-mujeres page still shows SGeItpuqcEk, but YouTube is blocked from the cloud, so no ID changed. No cenote work tonight. |
| 415 | ✅ 2026-12-29 Cancún area: Hotel Zone `grand-hyatt-cancun-beach-resort` (Puerto Cancún; opened Dec 21, 2026, first stay reviews; TA 8 reviews so no ratings yet; kids' club 4–12, not adults-only; 2 Hyatt photos from newsroom.hyatt.com/assets.hyatt.com; pools 8 vs 9 conflict left out), `suites-costa-blanca-cancun` (Km 8.4); Downtown `mezcal-boutique-hotel-cancun` (ex Nomads Boutique, Calle Mero 12; 18+; TripAdvisor d6781635 to re-read live); Isla Mujeres `hotel-caracol-isla-mujeres` (TripAdvisor gives Av. Madero 8, same as `rustic-hotel-isla-mujeres`, but Expedia pins ~300 m apart: check), `isla-retreats-isla-mujeres` (6 adults-only villas, Salina Chica). Skipped: Las Gaviotas and Extended Stay Green 16 (still no reviews after mid-2025), Grand Fiesta Americana Riviera Cancún (no stay reviews), Agavero, Hoteles Berny, St. Martin, Hotel Maya, Casa España (no recent reviews). **Next to try**: Orquideas Hostel, Hostal Mayapan, Casa Roca Caribe, Haina Hostal, Marazul, Cancun International Suites, El Hostalito, Casa Flamboyan (TripAdvisor pages blocked tonight). | | |
| 416 | ✅ 2026-12-29 Playa del Carmen / Puerto Morelos: `magia-beachside-condo-hotel` (checks in at El Taj; room count conflict), `serenity-hotel-boutique-by-alsol` (Zazil-ha), `casa-om-puerto-morelos` (yoga/wellness house: unclear if bookable outside retreats), `casa-sonoma-puerto-morelos` (same manager as `abbey-del-sol-puerto-morelos`; merge if you prefer). No official sites/photos; pins estimated. Skipped: Hotel Boutique Rato 10 = Koox Downtown (newest review 2021), Aventura Mexicana (newest review Apr 2023), Soul Beach (Jun 2025), Silversands (Oct 2025, 14 reviews). We Hotel / Hotel Soho Boutique Puerto Morelos = `areia-boutique-hotel-puerto-morelos` (same address: add aliases). **Next to try**: Isabella Boutique Hotel (PDC), Villas Playasol, Puerto Morelos Diving Lodge, Villas Clarita, Casa Muyal, Hostel Humanity. | | |
| 417 | ✅ 2026-12-29 Tulum / Riviera Maya: `casa-agape-tulum`, `aloft-tulum` (marriott.com officialUrl, no photo; pin estimated), `niken-hotel-and-beach-club-tulum` (Km 8.4), `cielo-maya-beach-tulum` (Tankah, area riviera-maya), `vr-club-tulum-riviera` (Tankah area; least certain pin: check). Skipped: Rancho Sak-Ol (Puerto Morelos, long-term rentals), Villas Picalu Lodge (newest review 2019), Luv Tulum (newest TA review May 2025: retry via Expedia). **Next to try**: Villa Morena and Hotel Que Onda (Akumal), Hotel Xkeban Tulum, Zorba Tulum, Trobbu Riviera Maya, Luna Azul and The Reef Condominiums (Akumal), Chan Chemuyil. | | |
| 418 | ✅ 2026-12-29 Cozumel: `hotel-puerto-libre-cozumel`, `hotel-casa-bahia-cozumel` (ex Suites Bahía, adults-only), `hotel-cacao-cozumel` (under 50 reviews), `condumel-cozumel`. No official sites/photos; Puerto Libre and Casa Bahía pins estimated. Skipped: Scuba Club Cozumel (closing announced; TripAdvisor page redirects). **Next to try**: Suites Turquesa, Hostel Auikyani. | | |
| 419 | Backfill 2026-12-29: TripAdvisor 3.8/271 added for playa-canek-beachfront-eco-hotel (newest TA review Dec 2024, Expedia Jul 2026: check still open); extras for amara-cancun, isla-33, bartolome (TA d27211988 1 review; "Ocean Suites Bartolome" d26638065 may be a duplicate listing), villa-makax, carmelina, residencial-tulipanes, villas-del-mar-puerto-aventuras, las-casitas-akumal, coral-mar-cancun (mostly bestRooms/avoidRooms/wifi). Expedia for playa-canek (7.4/273) and bartolome (9.2/125) only opened as Oct copies: left out. Need Booking.com/Google ratings (from a browser): the 18 hotels added 2026-12-29 and these 10. Seaweed: no official SEMA report newer than 2026-12-18. Beach cams: /api/beach-cams could not be opened from the cloud (bostonventurestravel.com blocked by the proxy, WebFetch approval timed out), so no ID changed. No cenote work tonight. |
| 420 | ✅ 2026-12-30 Cancún area: Downtown `cancun-international-suites` (by Parque Las Palapas; Expedia AU said closed Oct 2024–Dec 2025, TripAdvisor has 2025–2026 reviews); Isla Mujeres `casa-flamboyan-isla-mujeres` (2-suite villa rental; least certain pin), `casa-sirena-isla-mujeres` (now rented only as a whole 8-bedroom house; old "Adults Only" name kept as alias, adultsOnly false), `playa-arena-isla-mujeres` (15 rooms on Playa Norte), `elements-of-the-island-isla-mujeres` (3 rooms + café), `la-vida-dulce-casitas-isla-mujeres` (2 units). No official sites, no photos, pins estimated. Casa Flamboyan, Casa Sirena and Playa Arena: only October copies of TripAdvisor opened, so no ratings (re-read live). Skipped (newest review before 2025 or closed): Orquideas Hostel, Hostal Mayapan, Casa Roca Caribe, Haina Hostal, Marazul, El Hostalito, Lolo Lorena, HC International, Rivemar; Zoëtry Villa Rolandi still closed (renovation looks stalled); Ramada Cancún City has a new TripAdvisor listing (d34200035, Av. Yaxchilán 41) with 0 reviews: may have reopened, check later. | | |
| 421 | ✅ 2026-12-30 Playa del Carmen / Puerto Morelos: `hostel-humanity-puerto-morelos` (kids policy and room count conflict, left out), `villas-playasol-puerto-morelos` (owner condos; TA 41 reviews, no ratings), `studio-30-condhotel-playa-del-carmen` (no pool, no elevator; also listed as "Koox Studio 30", separate from Koox Downtown), `casa-kaoba-hotel-and-suites-playa-del-carmen` (Hwy 307 near Xplor; poor reviews shown honestly; least certain pin), `hacienda-del-secreto` (5-villa rental on Playa del Secreto, area riviera-maya). No official sites/photos, pins estimated. Skipped: Isabella Boutique (newest review Apr 2024), Puerto Morelos Diving Lodge (two listings, can't tell which), Villas Clarita (Feb 2024), Casa Muyal (no listing), Aventura Mexicana, Casitas Kinsol, Gota de Sal, Casita Blanca, 5th Avenue Hotel, Playa del Carmen Hotel (no recent reviews). **Next to try**: Moonshine Hotel, Marvic Hotel (under 50 reviews); check whether TripAdvisor's "Blue Diamond Luxury Boutique Hotel" = `blue-diamond-wellness-resort` (alias). | | |
| 422 | ✅ 2026-12-30 Tulum / Riviera Maya: `villa-morena-akumal` (inland near km 256; rough pin), `hotel-xkeban-tulum` (La Veleta), `zorba-tulum-villas` (beach road km 9), `trobbu-boutique-collection-tulum` (all-inclusive on some rate plans; a second 0-review TripAdvisor listing kept as alias), `hotel-posada-06-tulum`, `hotel-boutique-pacha-tulum` (downtown). No official sites/photos, pins estimated. Skipped: Hotel Que Onda (newest review Mar 2020), Luna Azul (Sep 2024), The Reef Condominiums (Dec 2024), Chan Chemuyil (2018), Mama's Home Hostel and Intima Resort (temporarily closed), Latino Hotel Boutique (Jan 2025), Dos Ceibas (reviews say closed). **Next to try**: El Pez Boutique Hotel (1,500 reviews; earlier marked temporarily closed: confirm) and Posada Margherita (723 reviews): TripAdvisor pages blocked tonight. | | |
| 423 | ✅ 2026-12-30 Cozumel: `suites-turquesa-cozumel` (same Costera Norte km 1.5 address as condumel), `hostel-auikyani-cozumel` (renovation work reported Nov–Dec 2026; Hostelworld 8.6/543 not used), `baldwins-guest-house-cozumel` (TripAdvisor only an Oct copy: re-read live; rough pin). No official sites/photos. Skipped: Hacienda San Miguel (newest review Jan 2023). **Next to try**: Beachouse Dive Hostel, Hotel Mary Carmen, Coral Reef Inn (check open), El Cantil Condo Resort, Casa Colonial Cozumel, Cantamar Condos, Hotel La Casona Real, Miramar Condominiums, Stingray Villa. | | |
| 424 | Backfill 2026-12-30: condumel-cozumel (bestRooms), hotel-puerto-libre-cozumel (bestRooms), hostel-3b-playa-del-carmen (built 2010, renovated Sep 2022, Expedia); nothing new (under 50 reviews, no spa/built info): hotel-cacao-cozumel, casa-sonoma-puerto-morelos, glass-20-87-puerto-morelos, hotel-caracol-isla-mujeres, hotel-casa-bahia-cozumel, isla-retreats-isla-mujeres, grand-city-hotel-cancun (only an Oct copy opened). Need Booking.com/Google ratings (from a browser): the 20 hotels added 2026-12-30 and these 10. Seaweed: no official SEMA report newer than 2026-12-18. Beach cams: /api/beach-cams blocked by the cloud proxy again (403), no ID changed. No cenote work tonight. |

Rows 57–86 were added on 2026-11-27, rows 87–96 on 2026-11-28 rows 97–111 on 2026-11-29 and rows 112–130 on 2026-11-30, rows 143–174 on 2026-12-02, rows 175–202 on 2026-12-03 (list ran low; more Cancún / Isla Mujeres hotels), rows 203–222 on 2026-12-04 (from TripAdvisor's Cancún and Isla Mujeres lists), rows 223–246 on 2026-12-05, rows 247–268 on 2026-12-08 (TripAdvisor Cancún, Isla Mujeres and Playa del Carmen lists, Expedia Costa Mujeres list): Cancún-area hotels first (rows 87–96 go before 75–86, since Cancún is finished first), then Playa del Carmen / Riviera Maya. Confirm each hotel's current name and that it is open before adding it.

## Nightly cenote batch (up to 10 cenotes per night, goal: every cenote visitors ask about)

Cenotes live in `src/content/cenotes/<slug>.md` (one JSON frontmatter line, schema in `src/content.config.ts`).
They show up automatically on /cenotes (map + filters), /cenotes/<slug>, the Cenote Finder, /map and tour pages (via `relatedTours`).

For each cenote, in order from the list below (skip any already in the folder):
1. Find its Tripadvisor page (WebSearch with allowed_domains tripadvisor.com). Read: rating, review count, rank, hours, and the most recent entry price a reviewer reported (with month/year).
2. Write `love`, `complaints` and `tips` as 4 short lines each, in our own words. Never copy review text. Never invent a price, depth or fact: leave the field out if no source says it.
3. Fee text always says who reported it and when ("Reported by a Tripadvisor reviewer, Mar 2026"). If the newest price is older than 2024, add "(check current price)".
4. Location: look it up on OpenStreetMap Nominatim (via the browser pane if the fetch is blocked). If not found, use the address km marker and set `approx: true`.
5. Photo only from Wikimedia Commons (Special:FilePath URL + credit + creditUrl). No photo is fine.
6. Set `area`, `type`, `goodFor`, `facilities`, `combine` (nearby cenotes already on the site) and `relatedTours` (existing tour slugs only).
7. Build, open /cenotes and the new pages at 390 px, then push to main. Note the cenotes added in the nightly report.

**Google ratings for cenotes** (Esteban, 2026-12-15): every cenote shows its Tripadvisor AND Google rating. Keep Tripadvisor first in `ratings`, then add `{"site":"Google","score":4.7,"outOf":5,"count":2125,"url":"https://www.google.com/maps/search/?api=1&query=<Google place name>","checked":"<Mon YYYY>"}`. Read it from the cenote's own Google Maps place (check the name matches; parks with several listings: use the main park listing). Google doesn't open from the cloud: use a browser tool if one is available, otherwise list the cenote under "Need Google ratings" in the nightly message. Skip Google if it has under 50 reviews (Las Mojarras had 31 on Dec 15, 2026). All 62 others were filled on 2026-12-15.

### Cenote enrichment (5 existing cenotes per night, after any new ones)
Done Dec 2026: Ik Kil, Dos Ojos, Selvatica, Chaak Tun, Kantun Chi, Yal-Ku, Gran Cenote, Casa Cenote, Zací, Chikin Ha, Azul, Sac Actun, Boca del Puma, Casa Tortuga, Hubiku, Tamcach-Ha & Choo-Ha (2026-12-10), Cristalino, Zapote, Dzitnup, Jardín del Edén, Suytun (2026-12-11; no official sites found, facts from México Desconocido, Programa Destinos México, Mexico Travel and Leisure, Viajando por el mundo mundial, Expedia and AAA listings). Kin Ha, Siete Bocas, Verde Lucero, La Noria, Las Mojarras (2026-12-12; no official sites confirmed; La Noria's km 9 pin conflicts with Por Esto's km 20 turn-off: check it). Next by review count: pick the next 5 not-yet-enriched cenotes (check counts). Fixed 2026-12-11: tankach-ha.md deleted. Tankach-Ha is only another spelling of the Cobá Tamcach-Ha (en-yucatan.com and Wanderlog place it next to Choo-Ha); no cenote of that name near Xel-Há was found. The spelling is now an alias on tamcach-ha-choo-ha.md. public/cenotes/tankach-ha/main.webp is no longer used and can be deleted.
For each: find its official website (`officialUrl`) and fill `facts` (size, depth, water, ages, rules, where; each with its source), `activities` (from the official site or listings) and `packages` (ticket options; a price only with its source and month). Use the official site first, then well-known guides (México Desconocido, AAA, Showcaves) and ticket listings (Expedia, Civitatis), always named in `source`. Never guess a number. Add each page used to `sources`.

### Cenote list (in order)
Done (Dec 2026): Sacred Cenote, Tsukán, Lol-Ha, Tajma Ha, Chac Mool (rows 34–38 added 2026-12-11), Agua Dulce, Sac-Aua, Secreto Maya (rows 31–33 added 2026-12-09, no photos), El Pit, Corazón, Sac Actun, Chaak Tun, Tamcach-Ha & Choo-Ha, Multum-Ha, Casa Tortuga, Xux Ha, Tankah Park (rows 21, 22 and 24–30 added 2026-12-08: all pins approximate, no photos because Wikimedia Commons pages could not be opened; Choo-Ha has Commons photos to add later; row 23 Homún/Cuzamá skipped: no Mérida-side area in the cenote schema yet; Labnaha left out: recent reviews say visitors are sent to Casa Tortuga instead; Xcacelito left out: reported permanently closed), Ik Kil, Suytun, Zací, Oxman, Dzitnup (X'Kekén & Samula), Gran Cenote, Dos Ojos, Calavera, Car Wash, Casa Cenote, Azul, Cristalino, Jardín del Edén, Siete Bocas, Verde Lucero, Las Mojarras, Kin Ha, Boca del Puma, La Noria, Zapote, Selvática, Chikin Ha, Kantun Chi, Tankach-Ha, Angelita, Zacil-Ha, Cristal & Escondido, Nicte-Ha, Taak Bi Ha, Yal-Ku, Saamal, X'Canché, Xcajum, Yokdzonot, Hubiku (rows 11–19 added 2026-12-05: pins approximate, no photos yet; row 20 Bacalar skipped: no Bacalar area in the cenote schema yet) (rows 1–10 added 2026-12-03: all pins approximate, no photos yet; Sac Actun is a separate place, add it as its own row).

(2026-12-10: rows 1–33 all done; extend the list with new cenotes visitors ask about.) (2026-12-11: rows 34–38 added and done: sagrado, tsukan, lol-ha, tajma-ha, chacmool. All pins approximate (Nominatim blocked), no photos (Commons pages could not be opened; Sacred Cenote has Commons files to add later). Left out: Cenote Palomitas/Aerolito (Cozumel, no Cozumel area in the schema yet), Dos Palmas, Encantado and Jaguar (no Tripadvisor attraction page found).)
(2026-12-12: no new cenotes added; Tripadvisor pages could not be opened. Beach cams not checked: webcamsdemexico.com is blocked from the cloud.)
(2026-12-13: added xunaan-ha, aktun-chen, santa-cruz, popol-vuh, chichikan, xcanahaltun, zazil-tunich, atik-tulum: all pins approximate (Nominatim blocked), no photos. Left out: Sol y Luna (cenote type unknown), Kikil (outside our areas), Hidden Treasures and Bejil-Ha (no reviews since 2020), Kuxtal (no reviews). Beach cams again not checked: webcamsdemexico.com blocked from the cloud.)
(2026-12-15: no new cenotes; beach cams not checked (webcamsdemexico.com blocked again); seaweed: no SEMA report newer than 2026-12-07.)
(2026-12-16: added palomitas (own Tripadvisor page, more reviews than agua-dulce) and yax-kin (pins approx, no photos; both need Google ratings). Enriched yokdzonot, zacil-ha, car-wash; next: zazil-tunich, calavera. Left out: Elvira (private bookings, type unknown), Nohoch (16 reviews), Media Luna (no reviews since 2023), Pakal-Nah, Ojo de Agua, Baalal, Sagrado Valladolid (too few reviews). Beach cams not checked: webcamsdemexico.com blocked. Seaweed: a 2026-12-14 report exists but names no beaches on our map, so not applied; check Puerto Morelos Norte/Centro, which the 12-07 report may list as moderate.)
(2026-12-17: added rio-secreto, kaan-luum, xenotes-oasis-maya (pins approx, no photos: Commons blocked; all need Google ratings; Xenotes pin is a guess near km 19 of the Ruta de los Cenotes, check it). Enriched zazil-tunich, calavera, el-pit, palomitas, xcanche; next: tajma-ha, taak-bi-ha, tsukan. Left out: Kape-Ha (3 reviews), Hidden Worlds (TripAdvisor page redirects), Holtun (no page), Punta Laguna (reserve, not a cenote). Seaweed: updated to the 2026-12-16 report (Punta Molas abundant). Beach cams: webcamsdemexico.com partly opened but YouTube oEmbed was blocked, so no IDs changed; live pages show new IDs for isla-mujeres (SGeItpuqcEk) and emporio (dF84IWWlLaQ), and an old copy shows presidente t3g2L3Qj0kI: confirm with oEmbed and update.)
(2026-12-18: added vesica, canamayte (pins approx from Wanderlog, no photos; both need Google ratings). Enriched tajma-ha, taak-bi-ha, tsukan, rio-secreto, xenotes-oasis-maya (Xenotes cenote names fixed to Iik' per Xcaret FAQ; tajma-ha diver fee from an undated list); next: tankah-park, saamal, chichikan, xunaan-ha, xcajum. Left out: Maya Muyil (49 reviews, type unknown), El Retoño (type unknown), Mayamar (no address), Kax Ek (few reviews, closed Oct 2026), Temple of Doom (= Calavera). Seaweed: no SEMA report newer than 2026-12-16. Beach cams not checked: webcamsdemexico.com and YouTube oEmbed blocked from the cloud (permission prompts timed out); last night's pending IDs (isla-mujeres SGeItpuqcEk, emporio dF84IWWlLaQ, presidente t3g2L3Qj0kI) still unconfirmed.)
(2026-12-14: added yax-muul, aktun-bej, chukum, maya-park (pins approximate, no photos; maya-park pin is a guess from 'km 3 road to Chechmil': check it). Enriched aktun-chen, sagrado, santa-cruz, multum-ha, oxman. Left out: Elvira (type unknown), Mayamar and Xtun (no location), Misterio Maya (no reviews since 2022), Hidden Worlds (page blocked), Cavernas Chaaktun (= Chaak Tun, could be an alias). Tripadvisor 'Cenote Crystal' (319 reviews) may be the better listing for cristal-escondido. Beach cams not checked again: webcamsdemexico.com blocked. Seaweed: no SEMA report newer than 2026-12-07.)

(2026-12-19: added punta-esmeralda (beach cenote in Playa del Carmen; pin from sargassum.ts beach pin, no photo; needs Google rating). Enriched tankah-park, saamal (officialUrl from a 2021 article: check), chichikan, xunaan-ha, xcajum; next by review count from: angelita, atik-tulum, canamayte, corazon, cristal-escondido, lol-ha, nicte-ha, popol-vuh, xcanahaltun, xux-ha, yax-kin, punta-esmeralda. Tripadvisor marks Zací 'temporarily closed' (Dec 19): check zaci.md. Seaweed: no SEMA report newer than 2026-12-16. Beach cams not checked: webcamsdemexico.com blocked again.)
(2026-12-20: no new cenotes (search found none we don't have). Enriched angelita and corazon; cristal-escondido's guide page could not be opened; next: cristal-escondido, atik-tulum, canamayte, lol-ha, nicte-ha, popol-vuh, xcanahaltun. Seaweed: updated to the 2026-12-18 SEMA map (north zone only). Beach cams: the Emporio page again shows dF84IWWlLaQ (same as on 12-17) but YouTube oEmbed was blocked, so no ID changed; Presidente's page failed to load; the other cams were not checked. WebFetch only opens links that a WebSearch returned: anything else waits about 5 minutes for an approval nobody can give.)

(2026-12-21: no new cenotes. Enriched cristal-escondido (main Tripadvisor rating now the 'Cenote Crystal' listing, 319 reviews), atik-tulum, canamayte (officialUrl is its Facebook page per Wanderlog: check), lol-ha (depth sources disagree), nicte-ha (officialUrl = Dos Ojos park site); next: popol-vuh, xcanahaltun, xux-ha, yax-kin, punta-esmeralda. Seaweed: no SEMA report newer than 2026-12-18 (Grupo Animal's summary of that map names Playa del Niño and Puerto Juárez low and Akumal moderate; not applied because it is a news summary, check the official map). Beach cams: oEmbed blocked again, no ID changed; langosta, punta-cancun, punta-west, grand-park-royal, cozumel-gpr match. Live pages show new IDs for isla-mujeres (SGeItpuqcEk), emporio (dF84IWWlLaQ), cozumel-presidente (lTwfmHr_QdQ), cozumel-underwater (JRY3NPhit3w), xel-ha (s0bIzljSJrs): confirm and update. park-royal-beach is no longer on the Cancún index: check it still exists.)

(2026-12-22: no new cenotes (Bioparque X'Lakaj, Chichimila: only 5 reviews; Hacienda Tres Ríos' Cenote Águila is inside a resort). Enriched popol-vuh, xcanahaltun (officialUrl = yucatan.travel state tourism page; its Facebook page takes bookings), xux-ha, yax-kin, punta-esmeralda (no official sites found; several prices undated, marked as such; hours conflict between sources for popol-vuh and yax-kin, both shown). Next: the next 5 not-yet-enriched by review count (check counts). Beach cams: YouTube oEmbed blocked again (permission prompt timed out), so no ID changed. Still matching: langosta, punta-cancun, punta-west, grand-park-royal, cozumel-gpr, live-aqua (12-18 copy). Live pages show new IDs for isla-mujeres (SGeItpuqcEk), emporio (dF84IWWlLaQ), cozumel-presidente (lTwfmHr_QdQ), cozumel-underwater (JRY3NPhit3w), xel-ha (s0bIzljSJrs) and now bacalar (wLE7-eKo8Rc): confirm and update. Presidente (Cancún) page failed at the site; xcaret page blocked. The Cancún index lists no Cancún Park Royal cam any more (only Park Royal Beach Ixtapa): park-royal-beach is probably gone, confirm and remove.)

(2026-12-25: no new cenotes (Cenote Azul de Sacalaca is outside our areas). Enriched kaan-luum, maya-park, yax-muul, chacmool, aktun-bej (facts, packages, sources; aktun-bej officialUrl from Wanderlog not opened; maya-park's Alltournative 'Native Park' ticket may be another place; depth/hours conflicts shown). Next: agua-dulce, sac-aua, secreto-maya, chukum, vesica.)

(2026-12-23: no new cenotes or enrichment tonight (time went to the hotel batch); next enrichment: the next 5 not-yet-enriched by review count. Beach cams not checked: webcamsdemexico.com and YouTube oEmbed need an approval nobody can give from the cloud. Seaweed: Quintana Roo Hoy (Dec 21) reports Red de Monitoreo "monitoreo 468" (140 beaches: 5 none, 113 low, 20 moderate, 2 abundant; moderate incl. Cancún Playa Coral, Riviera Cancún, Moon Palace, Playacar 1–2, Paamul, Puerto Aventuras, Xpu-Ha, Akumal; abundant Playa Xhanan) but gives no report date, so not applied; Playa del Carmen municipal semáforo of Dec 20 lists PDC beaches low. Check the official map.)

1. Cenote Kin Ha (Ruta de los Cenotes)
2. Cenote Boca del Puma (Ruta de los Cenotes)
3. Cenote La Noria (Ruta de los Cenotes)
4. Cenote Zapote (Ruta de los Cenotes)
5. Selvática cenote (Ruta de los Cenotes)
6. Cenote Chikin Ha (Playa del Carmen)
7. Cenote Kantun Chi / Sac Actun ecopark (Riviera Maya)
8. Cenote Tankach-Ha (Riviera Maya)
9. Cenote Angelita (Tulum)
10. Cenote Zacil-Ha (Tulum)
11. Cenote Escondido and Cenote Cristal (Tulum)
12. Cenote Nicte-Ha (Tulum)
13. Cenote Tak Be Ha (Tulum)
14. Yal-Ku Lagoon (Akumal)
15. Cenote Saamal / Hacienda Selva Maya (Valladolid)
16. Cenote X'Canché (Ek Balam)
17. Cenote Xcajum (Yucatán)
18. Cenote Yokdzonot (near Chichén Itzá)
19. Cenote Hubiku (near Ek Balam)
20. Cenote Azul and Cenote Cocalitos (Bacalar)
21. Cenote El Pit (Tulum, divers)
22. Cenote Corazón (Tulum)
23. Cenotes of Homún and Cuzamá (Santa Rosa, Bal-Mil, Chelentún), Mérida side
24. Cenotes Sac Actun (Tulum, own row)
25. Cenote Chaak Tun (Playa del Carmen)
26. Cenotes Tamcach-Ha & Choo-Ha (Cobá)
27. Cenote Multum-Ha (Cobá)
28. Cenotes Casa Tortuga (Tulum)
29. Cenote Xux Ha (Valladolid)
30. Tankah Park cenotes (Tulum)
31. Cenote Agua Dulce (Yalcobá, Valladolid; check it is not mixed up with the Homún one)
32. Cenote Sac-Aua (Valladolid)
33. Cenote Secreto Maya (Valladolid)
34. Cenote Sagrado / Sacred Cenote (inside Chichén Itzá, viewing only)
35. Cenote Tsukán (near Chichén Itzá)
36. Cenote Lol-Ha (Yaxunah, south of Chichén Itzá)
37. Cenote Tajma Ha / Taj Mahal (Riviera Maya, divers)
38. Cenote Chac Mool (Puerto Aventuras, divers)

## Nightly seaweed map refresh

1. Search the news for the latest SEMA Quintana Roo "Semáforo del Sargazo" (zona norte y sur). Use only reports that name beaches and levels.
2. If it is newer than `REPORT.date` in `src/data/sargassum.ts`, update `REPORT` (date and counts) and each beach's `level`. Beaches with `level: 'pending'` (Costa Mujeres, Puerto Juárez, Playa del Niño, Punta Maroma, Paamul, Puerto Aventuras, Xpu-Ha, Akumal, Xcacel, Tankah) are on the official map but we have no level yet: set their level as soon as a report names them, and keep them 'pending' otherwise. Never guess a level; keep the old one if a beach is not named, and do not add pins without a known location.
3. Build, then commit and push it to `main` with the hotel batch (published automatically), and mention the new report date in the nightly message.

## Nightly beach cam check

The live cams on /tools/seaweed-map come from `src/data/beachcams.ts`. Webcams de México restarts its streams often, and every restart gets a **new YouTube video ID**. YouTube and webcamsdemexico.com are blocked from the cloud, so since 2026-12-29 **the website checks the cams itself**: `worker/cams.js` runs on Cloudflare every hour, reads each camera's webcamsdemexico.com page for the current stream ID (YouTube blocks full live checks from Cloudflare, so `live: true` means "the camera page is showing this stream" and `live: false` means the camera page is gone or the video was removed), and the page swaps in the new ID and marks dead cams "Offline right now" automatically. Every night:

1. Open `https://bostonventurestravel.com/api/beach-cams?refresh=1` (WebFetch, or curl to bostonventurestravel.com). Each cam has `yt` (the ID in use now), `live` (true / false / null = couldn't tell) and `note`.
2. For every cam whose `yt` differs from `beachcams.ts`, copy the new `yt` into the file and update the date in the comment at the top (so the page is right even before the script runs).
3. A cam that has been `live: false` ("camera page removed") for 3 nights in a row: list it in the nightly message for Esteban to decide. Never remove a cam or guess an ID yourself.
4. If every cam shows `live: null` (every camera page unreadable), the checker couldn't tell: say so plainly in the nightly message, and don't call ?refresh=1 more than once a night. Never write "all cams OK" unless the checker returned `live: true` for them.
5. Build, then commit and push to `main` with the hotel batch. In the nightly message, list how many cams are live, which got a new ID and which are offline.
6. **Then run the "Nightly cenote batch" section above** (up to 10 new cenotes, published straight to `main` like the hotel batch). List the cenotes added in the nightly message.

## Visitor searches that found nothing

Every few days, check PostHog for `hotel_not_found` events (property `q`). For each real hotel name that isn't on the site, add a ⭐⭐ row near the top of the hotel list. If the search is an old name, a room level (like "Coral Level") or a nickname of a hotel we already have, add it to that hotel's `aliases` instead, so every search box finds it.
