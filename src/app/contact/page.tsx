import type { Metadata } from 'next';
import Shell from '@/components/Shell';
import ContactForm from './ContactForm';
import { EMAIL } from '@/lib/site';
export const metadata: Metadata = { title: 'Contact Us', description: 'Get in touch with the SearchPilot team.' };
export default function Contact() {
  return (<Shell><h1 className="text-3xl font-extrabold">Contact us</h1><p className="mt-2 text-slate">Questions, feedback or support? Email <a href={`mailto:${EMAIL}`} className="font-bold text-glow">{EMAIL}</a> or use the form below.</p><div className="mt-8"><ContactForm /></div></Shell>);
}
