import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/components/Shell';
import { posts } from '@/lib/posts';
export const metadata: Metadata = { title: 'SEO Blog', description: 'Answers to the most asked questions about SEO and SEO audit tools.' };
export default function Blog() {
  return (<Shell><h1 className="text-3xl font-extrabold">SEO Blog</h1><p className="mt-2 text-slate">Answers to the most asked questions about SEO and SEO audit tools.</p>
    <div className="mt-8 space-y-4">{posts.map(p => <Link key={p.slug} href={`/blog/${p.slug}`} className="block rounded-2xl bg-surface p-5 ring-1 ring-white/10 transition hover:ring-bright"><p className="text-xs text-slate">{p.date}</p><h2 className="mt-1 text-lg font-bold">{p.title}</h2><p className="mt-1 text-sm text-slate">{p.description}</p></Link>)}</div></Shell>);
}
