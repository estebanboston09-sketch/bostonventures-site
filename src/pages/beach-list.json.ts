// Beach spots used by the visitor seaweed reports (the worker checks the reporter is close to the beach).
import { BEACHES, beachId } from '../data/sargassum';

export const GET = () =>
  new Response(JSON.stringify(BEACHES.filter((b) => b.at).map((b) => ({ id: beachId(b), name: b.name, area: b.area, at: b.at }))), {
    headers: { 'content-type': 'application/json' },
  });
