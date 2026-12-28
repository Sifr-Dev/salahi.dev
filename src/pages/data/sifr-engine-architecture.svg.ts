import type { APIRoute } from 'astro';
import { renderSifrArchitectureSvg } from '../../lib/charts';

export const GET: APIRoute = () =>
  new Response(renderSifrArchitectureSvg(true), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
    },
  });
