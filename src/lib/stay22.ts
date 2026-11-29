// Stay22: earns a commission on Booking.com, Expedia, Hotels.com, Vrbo and Agoda bookings, paid by PayPal.
// Links go through stay22.com/allez/<provider> for a split second, then open the normal booking site.
export const STAY22_AID = 'bostonventures';

type P = Record<string, string | number | undefined | null>;
const qs = (p: P) => Object.entries(p).filter(([, v]) => v != null && v !== '').map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`).join('&');

/** Campaign IDs must use underscores (Stay22 splits hyphens into separate values). */
export const campaign = (s: string) => s.replace(/[^a-z0-9]+/gi, '_').toLowerCase();

export const allez = (provider: string, p: P) => `https://www.stay22.com/allez/${provider}?${qs({ aid: STAY22_AID, ...p })}`;

/** Which booking sites this module converts. */
export const OTA_HOSTS = /(^|\.)(booking\.com|expedia\.[a-z.]+|hotels\.com|vrbo\.com|agoda\.com)$/i;
export const providerFor = (host: string) =>
  /booking\.com$/i.test(host) ? 'booking' : /expedia\./i.test(host) ? 'expedia' : /hotels\.com$/i.test(host) ? 'hotelscom' : /vrbo\.com$/i.test(host) ? 'vrbo' : /agoda\.com$/i.test(host) ? 'agoda' : 'roam';

type HotelData = { name: string; location?: { lat: number; lng: number }; ratings?: { site: string; url: string }[]; sources?: { url: string }[] };

/** Booking.com and Expedia links for one hotel, with optional dates/guests. */
export function hotelBookingLinks(d: HotelData, slug: string, extra: P = {}) {
  const urls = [...(d.ratings ?? []).map((r) => r.url), ...(d.sources ?? []).map((s) => s.url)];
  const bk = urls.find((u) => /booking\.com\/hotel\//.test(u));
  const ex = urls.find((u) => /expedia\.[a-z.]+\/.*\.h\d+\.Hotel-Information/.test(u));
  const where = { hotelname: d.name, lat: d.location?.lat, lng: d.location?.lng };
  const base = { campaign: campaign(`hotel_${slug}`), ...extra };
  return {
    booking: allez('booking', bk ? { link: bk, ...base } : { ...where, ...base }),
    expedia: allez('expedia', ex ? { link: ex, ...base } : { ...where, ...base }),
  };
}

/** Live-price hotel map (iframe src). */
export const mapUrl = (p: P) =>
  `https://www.stay22.com/embed/gm?${qs({ aid: STAY22_AID, maincolor: '0A6E94', hotelscolor: '0A6E94', showhotels: 'true', ljs: 'en', ...p })}`;
