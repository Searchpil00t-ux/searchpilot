import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import { faqs } from '@/lib/faq';
export const metadata: Metadata = { title: 'FAQ', description: 'Frequently asked questions about SearchPilot, SEO audits and Core Web Vitals.' };
export default function Faq() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return (<Shell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><h1 className="text-3xl font-extrabold">Frequently asked questions</h1>
    <div className="mt-8 space-y-3">{faqs.map(f => <details key={f.q} className="group rounded-2xl bg-surface p-5 ring-1 ring-white/10"><summary className="cursor-pointer font-bold">{f.q}</summary><p className="mt-3 text-sm text-slate">{f.a}</p></details>)}</div></Shell>);
}
