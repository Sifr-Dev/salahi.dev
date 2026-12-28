import type { APIRoute } from 'astro';
import { renderArgosArchitectureSvg } from '../../lib/charts';

export const GET: APIRoute = () =>
  new Response(renderArgosArchitectureSvg(true), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
    },
  });
