import { ArrowUpRight } from 'lucide-react';
import { LocalizedHeader as Header } from '@/components/localized-header';
import { RussianFooter } from '@/components/russian-footer';
import { Container, Reveal, SectionTitle } from '@/components/ui';
const items=[['01','Албания','https://albania.wayforpay.link/'],['02','Бали','https://secure.wayforpay.com/payment/places.bali'],['03','Вьетнам','/ru/offers/tourism/vietnam']];
export default function RussianTourism(){return <main><Header/><section className="py-24 md:py-36"><Container><SectionTitle eyebrow="Туризм">Продукты, которые сделают отдых лучше.</SectionTitle><div className="mt-16 grid gap-4 md:grid-cols-3">{items.map(([n,t,h])=><Reveal key={n}><a href={h} target={h.startsWith('/ru')?undefined:'_blank'} rel="noreferrer" className="group flex min-h-72 flex-col rounded-[1.5rem] border border-black/[.07] bg-[#f5f8fc] p-7 transition hover:-translate-y-1 hover:scale-[1.02] hover:shadow-soft"><span className="text-sm text-black/35">{n}</span><h2 className="mt-auto text-3xl font-medium">{t}</h2><ArrowUpRight className="mt-7" size={19}/></a></Reveal>)}</div></Container></section><RussianFooter/></main>}

