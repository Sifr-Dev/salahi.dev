import type { APIRoute } from 'astro';
import { buildPhantomCsv } from '../../lib/charts';

export const GET: APIRoute = () =>
  new Response(buildPhantomCsv(), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="phantom-benchmarks.csv"',
    },
  });
