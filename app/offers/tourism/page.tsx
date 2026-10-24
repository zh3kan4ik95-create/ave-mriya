import { ArrowUpRight } from 'lucide-react';
import { LocalizedHeader as Header } from '@/components/localized-header';
import { Footer } from '@/components/sections';
import { Container, Reveal, SectionTitle } from '@/components/ui';
import { appPath } from '@/lib/site-path';

const places = [
  { number: '01', title: 'Албания', text: 'Готовий маршрут і корисні рішення для подорожі.', href: 'https://albania.wayforpay.link/', color: 'bg-[#eef8e9]' },
  { number: '02', title: 'Балі', text: 'Практичний путівник для відпочинку на острові.', href: 'https://secure.wayforpay.com/payment/places.bali', color: 'bg-[#fff4df]' },
  { number: '03', title: 'Вʼєтнам', text: 'Робота, переїзд і повсякденні рішення для життя у Вʼєтнамі.', href: '/offers/tourism/vietnam', color: 'bg-[#edf4fb]', internal: true },
];

export default function TourismPage() { return <main><Header /><section className="py-24 md:py-36"><Container><Reveal><SectionTitle eyebrow="Туризм">Продукти, які зроблять відпочинок краще.</SectionTitle><p className="mt-6 max-w-xl text-lg leading-relaxed text-black/55">Оберіть напрямок і відкрийте практичні матеріали для своєї подорожі.</p></Reveal><div className="mt-16 grid gap-4 md:grid-cols-3">{places.map(place => <Reveal key={place.number}><a href={place.internal ? appPath(place.href) : place.href} target={place.internal ? undefined : '_blank'} rel={place.internal ? undefined : 'noreferrer'} className={`group flex min-h-72 flex-col rounded-[1.5rem] border border-black/[.06] ${place.color} p-7 transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-soft`}><span className="text-sm text-black/35">{place.number}</span><h2 className="mt-auto text-3xl font-medium tracking-[-.055em]">{place.title}</h2><p className="mt-3 text-sm leading-relaxed text-black/55">{place.text}</p><ArrowUpRight className="mt-7 text-black/45 transition group-hover:translate-x-1 group-hover:-translate-y-1" size={19} /></a></Reveal>)}</div></Container></section><Footer /></main>; }
