import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE_TITLE = 'ganproc';
export const SITE_DESCRIPTION =
  'Technical notes on software engineering, from the database to the interface.';

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts are excluded in every build. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Prefix a site path with the configured base. */
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
