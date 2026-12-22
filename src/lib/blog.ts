import { url } from './url';
import { getCollection } from 'astro:content';
import { getMediumPosts } from './medium';

export type BlogItem = {
  title: string;
  url: string;
  date: Date;
  excerpt: string;
  image?: string;
  tags: string[];
  source: 'medium' | 'local';
};

export async function getLocalPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Medium posts plus local posts, newest first. If Medium fails, this is just the local posts. */
export async function getAllPosts(): Promise<BlogItem[]> {
  const [medium, local] = await Promise.all([getMediumPosts(), getLocalPosts()]);
  const items: BlogItem[] = [
    ...medium.map((p) => ({ ...p, source: 'medium' as const })),
    ...local.map((p) => ({
      title: p.data.title,
      url: url(`/blogs/${p.id}`),
      date: p.data.date,
      excerpt: p.data.description,
      tags: p.data.tags,
      source: 'local' as const,
    })),
  ];
  return items.sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
