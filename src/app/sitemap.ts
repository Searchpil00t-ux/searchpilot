import type { MetadataRoute } from 'next';
import { posts } from '@/lib/posts';
import { SITE } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [...['', '/blog', '/faq', '/contact'].map(p => ({ url: SITE + p, lastModified: now })), ...posts.map(p => ({ url: `${SITE}/blog/${p.slug}`, lastModified: new Date(p.date) }))];
}
