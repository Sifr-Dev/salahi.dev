import type { APIRoute } from 'astro';
import { renderPhantomChartSvg } from '../../lib/charts';

export const GET: APIRoute = () =>
  new Response(renderPhantomChartSvg(true, false), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
    },
  });
