import { ArrowUpRight } from 'lucide-react';
import { LocalizedHeader as Header } from '@/components/localized-header';
import { Footer } from '@/components/sections';
import { Container, Reveal, SectionTitle } from '@/components/ui';
import { appPath } from '@/lib/site-path';

const offers = [
  ['LinkedIn', 'Побачити себе та свій профіль ясніше.', 'https://firstchoice.qzz.io/services/linkedin-visibility-audit/'],
  ['Маркетинг', 'Стратегія і напрямок для наступних кроків.', 'https://firstchoice.qzz.io/services/'],
  ['Цифрові продукти', 'Готові матеріали, які допомагають рухатися.', 'https://firstchoice.qzz.io/free/#premium-products'],
  ['Курс по LinkedIn', 'Готові інструменти + підтримка, щоб стати відомим.', 'https://firstchoice.qzz.io/frame/'],
  ['Reels', 'Як робити контент на мільйони?', 'https://deepviews.qd.je/'],
  ['Підтримати шлях', 'Добровільний внесок, який звільняє час для нового відео.', '/support'],
  ['Туризм', 'Продукти, які зроблять відпочинок краще.', '/offers/tourism'],
  ['Фотографії', 'Як можна заробити на фотографіях? Публікуйте старі знімки та отримуйте дохід.', 'https://pixfolio.online/'],
];
const tones = ['#eef4ff', '#f4f0ff', '#eef8e9', '#fff4df', '#ffeef2', '#eef8e9', '#edf4fb', '#fff3e6'];

export default function OffersPage() {
  return <main><Header /><section className="py-24 md:py-36"><Container><Reveal><SectionTitle eyebrow="Мої послуги для вас">Способи бути поруч.</SectionTitle><p className="mt-6 max-w-xl text-lg leading-relaxed text-black/55">100% звідси прямують на мрію.</p></Reveal><div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{offers.map(([title, text, href], i) => { const internal = href.startsWith('/'); return <Reveal key={title}><a href={internal ? appPath(href) : href} target={internal ? undefined : '_blank'} rel={internal ? undefined : 'noreferrer'} style={{ background: `linear-gradient(135deg, #fff, ${tones[i]})` }} className="group flex min-h-64 flex-col rounded-[1.5rem] border border-black/[.07] p-7 transition hover:-translate-y-1 hover:shadow-soft"><span className="text-sm text-black/35">0{i + 1}</span><h2 className="mt-6 flex min-h-20 items-end text-3xl font-medium tracking-[-.055em]">{title}</h2><p className="mt-3 min-h-12 text-sm leading-relaxed text-black/55">{text}</p><ArrowUpRight className="mt-7 text-black/45 transition group-hover:translate-x-1 group-hover:-translate-y-1" size={19} /></a></Reveal>; })}</div></Container></section><Footer /></main>;
}
