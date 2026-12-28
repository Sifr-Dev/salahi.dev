import type { APIRoute } from 'astro';
import { buildSifrCsv } from '../../lib/charts';

export const GET: APIRoute = () =>
  new Response(buildSifrCsv(), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="sifr-engine-benchmarks.csv"',
    },
  });
