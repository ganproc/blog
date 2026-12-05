import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, href } from '../lib';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'ganproc',
    description: 'Short technical posts, each one a Markdown file in the repository.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: href(`/posts/${post.id}/`),
    })),
  });
}
