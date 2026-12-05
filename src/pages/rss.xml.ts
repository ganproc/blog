import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, href, SITE_TITLE, SITE_DESCRIPTION } from '../lib';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: href(`/posts/${post.id}/`),
    })),
  });
}
