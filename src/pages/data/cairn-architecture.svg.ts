import type { APIRoute } from 'astro';
import { renderCairnDiagramSvg } from '../../lib/charts';

export const GET: APIRoute = () =>
  new Response(renderCairnDiagramSvg(true), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
    },
  });
