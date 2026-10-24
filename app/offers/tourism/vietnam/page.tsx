import { ArrowUpRight } from 'lucide-react';
import { LocalizedHeader as Header } from '@/components/localized-header';
import { Footer } from '@/components/sections';
import { Container, Reveal, SectionTitle } from '@/components/ui';

const items = [
  ['01', 'Як знайти роботу учителем у Вʼєтнамі за класні гроші', 'https://secure.wayforpay.com/payment/teacher.work.vietnam'],
  ['02', 'Якщо ви збираєтеся переїжджати до Вʼєтнаму: що потрібно знати', 'https://secure.wayforpay.com/payment/moving.to.vietnam'],
  ['03', 'Як користуватися QR-кодами у Вʼєтнамі', 'https://teletype.in/@hrebinenko/how-to-pay-in-vietnam'],
];

export default function VietnamPage() { return <main><Header /><section className="py-24 md:py-36"><Container><Reveal><SectionTitle eyebrow="Вʼєтнам">Практичні матеріали для життя і подорожі.</SectionTitle></Reveal><div className="mt-16 grid gap-4 md:grid-cols-3">{items.map(([number, title, href]) => <Reveal key={number}><a href={href} target="_blank" rel="noreferrer" className="group flex min-h-64 flex-col rounded-[1.5rem] border border-black/[.07] bg-[#f5f8fc] p-7 transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-soft"><span className="text-sm text-black/35">{number}</span><h2 className="mt-auto text-2xl font-medium tracking-[-.05em]">{title}</h2><ArrowUpRight className="mt-7 text-black/45 transition group-hover:translate-x-1 group-hover:-translate-y-1" size={19} /></a></Reveal>)}</div></Container></section><Footer /></main>; }
