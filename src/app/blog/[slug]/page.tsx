import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import { posts } from '@/lib/posts';
import { SITE } from '@/lib/site';
export const dynamicParams = false;
export function generateStaticParams() { return posts.map(p => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = posts.find(x => x.slug === params.slug); if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `${SITE}/blog/${p.slug}` }, openGraph: { title: p.title, description: p.description, type: 'article' } };
}
export default function Post({ params }: { params: { slug: string } }) {
  const p = posts.find(x => x.slug === params.slug); if (!p) notFound();
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, datePublished: p.date, description: p.description, publisher: { '@type': 'Organization', name: 'SearchPilot' } };
  return (<Shell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <article><Link href="/blog" className="text-sm text-glow">← All articles</Link><p className="mt-4 text-xs text-slate">{p.date}</p><h1 className="mt-1 text-3xl font-extrabold">{p.title}</h1>
      <div className="mt-6 space-y-4 leading-relaxed">{p.body.map((b, i) => <div key={i}>{b.h && <h2 className="mb-1 mt-4 text-xl font-bold">{b.h}</h2>}<p className="text-slate">{b.p}</p></div>)}</div>
      <div className="mt-10 rounded-2xl bg-surface p-5 ring-1 ring-white/10"><p className="font-bold">Check your own site</p><p className="mt-1 text-sm text-slate">Run a free SEO audit with SearchPilot.</p><Link href="/dashboard" className="mt-3 inline-block rounded-lg bg-royal px-4 py-2 text-sm font-bold hover:bg-bright">Open dashboard</Link></div></article></Shell>);
}
