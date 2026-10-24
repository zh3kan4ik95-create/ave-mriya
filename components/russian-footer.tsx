'use client';
import { Container } from './ui';
import { usePathname } from 'next/navigation';
export function RussianFooter(){return <footer className="border-t border-black/[.07] py-12"><Container className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><a href="/ru" className="text-lg font-bold">🗽 Ave Mriya</a><p className="mt-2 text-xs text-black/40">Публичный путь к мечте</p></div><div className="flex flex-wrap gap-5 text-sm text-black/50"><a href="/ru/story">История</a><a href="/ru/diary">Дневник</a><a href="/ru/offers">Предложения</a><a href="/ru/support">Поддержать</a></div><p className="text-xs text-black/35">© 2026 Ave Mriya</p></Container></footer>}
