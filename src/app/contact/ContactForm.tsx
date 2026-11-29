'use client';
import { useState } from 'react';
import { EMAIL } from '@/lib/site';
export default function ContactForm() {
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [msg, setMsg] = useState('');
  const cls = 'w-full rounded-lg bg-obsidian px-3 py-2 text-sm outline-none ring-1 ring-white/10 focus:ring-bright';
  function send() { window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('SearchPilot message from ' + name)}&body=${encodeURIComponent(msg + '\n\nFrom: ' + name + ' (' + email + ')')}`; }
  return (<div className="space-y-3 rounded-2xl bg-surface p-5 ring-1 ring-white/10">
    <label className="block text-sm text-slate">Your name<input value={name} onChange={e => setName(e.target.value)} className={cls + ' mt-1'} /></label>
    <label className="block text-sm text-slate">Your email<input type="email" value={email} onChange={e => setEmail(e.target.value)} className={cls + ' mt-1'} /></label>
    <label className="block text-sm text-slate">Message<textarea rows={5} value={msg} onChange={e => setMsg(e.target.value)} className={cls + ' mt-1'} /></label>
    <button onClick={send} disabled={!name || !email || !msg} className="rounded-lg bg-royal px-5 py-2 font-bold hover:bg-bright disabled:opacity-50">Send message</button>
    <p className="text-xs text-slate">This opens your email app with the message ready to send.</p></div>);
}
