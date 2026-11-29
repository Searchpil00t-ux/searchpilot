import Link from 'next/link';
import Brachiosaurus from './Brachiosaurus';
import { EMAIL } from '@/lib/site';
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-20">
      <nav className="flex flex-wrap items-center gap-4 py-5"><Link href="/" className="flex items-center gap-2"><Brachiosaurus size={40} /><span className="text-lg font-extrabold">SearchPilot</span></Link>
        <div className="ml-auto flex gap-5 text-sm text-slate"><Link href="/blog" className="hover:text-white">Blog</Link><Link href="/faq" className="hover:text-white">FAQ</Link><Link href="/contact" className="hover:text-white">Contact</Link><Link href="/dashboard" className="font-bold text-glow hover:text-white">Dashboard</Link></div></nav>
      {children}
      <footer className="mt-16 border-t border-white/10 pt-6 text-sm text-slate">SearchPilot · Guiding businesses towards better search visibility · <a href={`mailto:${EMAIL}`} className="text-glow">{EMAIL}</a></footer>
    </div>
  );
}
