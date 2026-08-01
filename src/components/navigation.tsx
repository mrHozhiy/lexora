"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/mock-data";
import { LanguageSwitcher } from "./language-switcher";

function HomeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}

function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  const activeHref = navItems
    .filter((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
    )
    .reduce(
      (longest, item) =>
        item.href.length > longest.length ? item.href : longest,
      "",
    );

  return (
    <>
      {navItems.map((item) => {
        const active = item.href === activeHref;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={
              mobile
                ? `mobile-nav-item ${active ? "text-emerald-700" : "text-slate-500"}`
                : `nav-link ${active ? "nav-link-active" : ""}`
            }
          >
            <span className={mobile ? "text-lg" : ""} aria-hidden="true">
              {item.icon === "home" ? <HomeIcon /> : item.icon}
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </>
  );
}
export function AppSidebar() { return <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-slate-950 px-3 py-4 text-white lg:flex lg:flex-col"><Link href="/" className="flex items-center gap-3 px-3 text-lg font-extrabold"><span className="grid size-8 place-items-center rounded-lg bg-emerald-500 text-sm text-slate-950">L</span>Lexora</Link><nav className="mt-7 space-y-1" aria-label="Основная навигация"><NavLinks /></nav><div className="mt-auto border-t border-white/10 pt-3"><Link href="/settings/languages" className="nav-link text-slate-300">⚙ Мои языки</Link><Link href="/admin" className="nav-link text-slate-300">◇ Админ-панель</Link><Link href="/login" className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/10"><span className="grid size-7 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">Д</span><span><b className="block">Демо-профиль</b><span className="text-xs text-slate-400">7 дней 🔥</span></span></Link></div></aside>; }
export function AppTopbar() { return <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6"><Link href="/" className="flex items-center gap-2 font-extrabold lg:hidden"><span className="grid size-7 place-items-center rounded-lg bg-slate-950 text-xs text-white">L</span>Lexora</Link><div className="hidden text-sm text-slate-500 lg:block">Ежедневная практика</div><div className="flex items-center gap-2"><LanguageSwitcher /><Link href="/login" className="hidden rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold sm:block">Профиль</Link></div></header>; }
export function MobileNav() { return <nav className="fixed inset-x-0 bottom-0 z-40 grid h-[calc(3.75rem+env(safe-area-inset-bottom))] grid-cols-5 border-t border-slate-200 bg-white px-1 pb-[env(safe-area-inset-bottom)] pt-1 lg:hidden" aria-label="Мобильная навигация"><NavLinks mobile /></nav>; }
