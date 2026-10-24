import { ArrowUpRight } from 'lucide-react';
import { LocalizedHeader as Header } from '@/components/localized-header';
import { RussianFooter } from '@/components/russian-footer';
import { Container, Reveal, SectionTitle } from '@/components/ui';
const items=[['01','Как найти работу учителем во Вьетнаме','https://secure.wayforpay.com/payment/teacher.work.vietnam'],['02','Что нужно знать перед переездом во Вьетнам','https://secure.wayforpay.com/payment/moving.to.vietnam'],['03','Как пользоваться QR-кодами во Вьетнаме','https://teletype.in/@hrebinenko/how-to-pay-in-vietnam']];
export default function RussianVietnam(){return <main><Header/><section className="py-24 md:py-36"><Container><SectionTitle eyebrow="Вьетнам">Практичные материалы для жизни и путешествия.</SectionTitle><div className="mt-16 grid gap-4 md:grid-cols-3">{items.map(([n,t,h])=><Reveal key={n}><a href={h} target="_blank" rel="noreferrer" className="group flex min-h-64 flex-col rounded-[1.5rem] border border-black/[.07] bg-[#f5f8fc] p-7 transition hover:-translate-y-1 hover:scale-[1.02] hover:shadow-soft"><span className="text-sm text-black/35">{n}</span><h2 className="mt-auto text-2xl font-medium">{t}</h2><ArrowUpRight className="mt-7" size={19}/></a></Reveal>)}</div></Container></section><RussianFooter/></main>}

