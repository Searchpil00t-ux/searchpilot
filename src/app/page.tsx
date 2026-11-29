'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Brachiosaurus from '@/components/Brachiosaurus';
import { Gauge, Search, Link2, Activity, ShieldCheck } from 'lucide-react';

export default function Home() {
  const router = useRouter(); const [domain, setDomain] = useState('');
  const go = () => { try { sessionStorage.setItem('sp_domain', domain.trim()); } catch {} router.push('/dashboard'); };
  return (
    <main className="mx-auto max-w-6xl px-5 pb-24">
      <nav className="flex items-center gap-3 py-5"><Brachiosaurus size={44} /><span className="text-xl font-extrabold tracking-tight">SearchPilot</span><div className="ml-auto hidden items-center gap-5 text-sm text-slate sm:flex"><Link href="/blog" className="hover:text-white">Blog</Link><Link href="/faq" className="hover:text-white">FAQ</Link><Link href="/contact" className="hover:text-white">Contact</Link></div><Link href="/dashboard" className="rounded-lg bg-royal px-4 py-2 text-sm font-bold hover:bg-bright">Open dashboard</Link></nav>
      <section className="py-12 text-center">
        <h1 className="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">Guiding businesses towards better search visibility</h1>
        <div className="my-10 flex justify-center"><Brachiosaurus size={220} /></div>
        <div className="mx-auto max-w-2xl rounded-2xl bg-surface p-4 text-left ring-1 ring-white/10">
          <p className="text-sm text-slate">Enter your website to get a free SEO audit.</p>
          <input aria-label="Your website" value={domain} onChange={e => setDomain(e.target.value)} placeholder="yourbusiness.com" className="mb-3 mt-2 w-full rounded-lg bg-obsidian px-4 py-3 font-mono text-sm outline-none ring-1 ring-white/10 focus:ring-bright" />
          <button onClick={go} disabled={!domain} className="mt-4 w-full disabled:opacity-50 rounded-lg bg-royal py-3 font-bold transition hover:bg-bright hover:shadow-[0_0_24px_#3B82F680]">Run free audit</button>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{[[Gauge, 'Performance', 'Core Web Vitals, mobile and desktop'], [Search, 'Technical SEO', 'Real crawl of titles, headings, ALT, robots'], [Link2, 'Competitor intel', 'Side-by-side with up to 3 rivals'], [ShieldCheck, 'Domain authority', 'DA, PA, spam score, domain age'], [Activity, 'Anomaly detection', 'Z-score and moving-average alerts']].map(([I, t, s]: any) => <div key={t} className="rounded-xl bg-surface p-5 ring-1 ring-white/10"><I className="mb-3 text-glow" size={22} /><h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-slate">{s}</p></div>)}</section>
      <footer className="mt-16 flex flex-wrap gap-5 border-t border-white/10 pt-6 text-sm text-slate"><Link href="/blog" className="hover:text-white">Blog</Link><Link href="/faq" className="hover:text-white">FAQ</Link><Link href="/contact" className="hover:text-white">Contact</Link><a href="mailto:noor.itsupport@gmail.com" className="text-glow">noor.itsupport@gmail.com</a></footer>
    </main>
  );
}
