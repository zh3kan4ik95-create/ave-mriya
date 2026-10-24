'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Container, Button } from './ui';
import { appPath } from '@/lib/site-path';
export function LocalizedHeader(){const [open,setOpen]=useState(false);const path=usePathname()||'/';const ru=path==='/ru'||path.startsWith('/ru/');const section=ru?(path.replace(/^\/ru/,'')||'/'):path;const link=(lang:string)=>lang==='RU'?appPath(section==='/'?'/ru':`/ru${section}`):appPath(section);return <motion.header initial={{y:-12,opacity:0}} animate={{y:0,opacity:1}} className="sticky top-0 z-30 border-b border-black/[.03] bg-white/80 backdrop-blur-xl"><Container className="flex h-20 items-center justify-between"><a href={appPath(ru?'/ru':'/')} className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-full bg-mist text-sm">🗽</span><span className="text-lg font-bold tracking-[-.06em]">Ave Mriya</span></a><div className="flex items-center gap-2"><a href={appPath(ru?'/ru/story':'/story')} className="hidden rounded-full px-3 py-2 text-xs font-semibold text-black/60 sm:block">{ru?'Читать историю':'Читати історію'}</a><div className="relative"><button onClick={()=>setOpen(!open)} aria-expanded={open} aria-label={ru?"Выбор языка":"Вибір мови"} className="flex items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-black/60">{ru?'RU':'UA'}<ChevronDown size={14}/></button><AnimatePresence>{open&&<motion.div initial={{opacity:0,y:-5}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}} className="absolute right-0 top-11 z-40 w-24 rounded-xl border border-black/[.07] bg-white p-1.5 shadow-soft"><a href={link('UA')} onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 text-xs hover:bg-mist">UA</a><a href={link('RU')} onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 text-xs hover:bg-mist">RU</a></motion.div>}</AnimatePresence></div><Button href={appPath(ru?'/ru/offers':'/offers')}>{ru?'Стать частью':'Стати частиною'}</Button></div></Container></motion.header>}




