import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { IDENTITY } from '../data/receipts';

export async function GET(context: APIContext) {
  const posts = (await getCollection('writing')).sort((a, b) =>
    b.data.date.localeCompare(a.data.date),
  );

  return rss({
    title: `${IDENTITY.name} | Technical Writing`,
    description: IDENTITY.shortBio,
    site: context.site ?? IDENTITY.domain,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(`${post.data.date}T00:00:00Z`),
      link: `/writing/${post.slug}`,
    })),
  });
}
