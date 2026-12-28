import type { APIRoute } from 'astro';
import { buildEpsDeltaCsv } from '../../lib/charts';

export const GET: APIRoute = () =>
  new Response(buildEpsDeltaCsv(), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="epsdelta-sosd.csv"',
    },
  });
