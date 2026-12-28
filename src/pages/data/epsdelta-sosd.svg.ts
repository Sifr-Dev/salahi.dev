import type { APIRoute } from 'astro';
import { renderEpsDeltaChartSvg } from '../../lib/charts';

export const GET: APIRoute = () =>
  new Response(renderEpsDeltaChartSvg(true), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
    },
  });
