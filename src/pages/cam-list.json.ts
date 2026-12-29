// Live cams for the worker's automatic stream checker (worker/cams.js).
import { CAMS } from '../data/beachcams';

export const GET = () =>
  new Response(JSON.stringify(CAMS.map((c) => ({ id: c.id, yt: c.yt, page: c.page }))), {
    headers: { 'content-type': 'application/json' },
  });
