"use client";

import Link from "next/link";
import { useState } from "react";
import { languages } from "@/lib/mock-data";
import { useLanguage } from "./language-provider";

export function LanguageSwitcher() {
  const { activeLanguage, enabledLanguages, setActiveLanguage } = useLanguage(); const [open,setOpen] = useState(false); const active = languages[activeLanguage];
  return <div className="relative"><button type="button" aria-haspopup="menu" aria-expanded={open} onClick={()=>setOpen(v=>!v)} className="language-trigger"><span>{active.flag}</span><span className="hidden sm:inline">{active.name}</span><span aria-hidden="true">⌄</span></button>{open && <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-1 shadow-lg">{enabledLanguages.map(code => <button type="button" role="menuitemradio" aria-checked={code===activeLanguage} key={code} onClick={()=>{setActiveLanguage(code);setOpen(false);}} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-100"><span>{languages[code].flag}</span><span className="flex-1 font-semibold">{languages[code].name}</span>{code===activeLanguage && <span aria-label="Активный">✓</span>}</button>)}<div className="my-1 border-t border-slate-200" /><Link href="/settings/languages" role="menuitem" onClick={()=>setOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-slate-100">Мои языки</Link></div>}</div>;
}
