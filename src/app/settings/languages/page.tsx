"use client";

import { useLanguage } from "@/components/language-provider";
import { PageHeader } from "@/components/ui";
import { languages } from "@/lib/mock-data";
import type { LanguageCode } from "@/types";

export default function LanguagesPage() {
  const { activeLanguage, enabledLanguages, setActiveLanguage, toggleLanguage } = useLanguage();
  const codes: LanguageCode[] = ["es", "en"];
  return <main className="content-shell max-w-3xl">
    <PageHeader eyebrow="Настройки" title="Мои языки" description="Выберите язык для текущего занятия." />
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {codes.map(code => {
        const enabled = enabledLanguages.includes(code);
        const active = activeLanguage === code;
        return <article key={code} className="flex items-center gap-4 border-b border-slate-200 p-4 last:border-0">
          <span className="text-3xl">{languages[code].flag}</span>
          <div className="min-w-0 flex-1"><h2 className="font-bold">{languages[code].name}</h2><p className="text-xs text-slate-500">{active ? "Активный язык" : enabled ? "Подключён" : "Отключён"}</p></div>
          {active ? <span className="badge bg-emerald-100 text-emerald-800">✓ Активный</span> : enabled && <button type="button" onClick={() => setActiveLanguage(code)} className="button-secondary">Сделать активным</button>}
          <label className="flex items-center"><input type="checkbox" checked={enabled} disabled={active} onChange={() => toggleLanguage(code)} className="size-4 accent-emerald-700"/><span className="sr-only">{enabled ? "Отключить" : "Включить"} {languages[code].name}</span></label>
        </article>;
      })}
    </section>
    <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">Активный язык нельзя отключить. Сначала сделайте активным другой подключённый язык. Хотя бы один язык всегда должен оставаться включённым.</p>
    <section className="mt-5 flex items-center gap-4 rounded-xl border border-dashed border-slate-300 p-4 opacity-60"><span className="text-3xl">🇩🇪</span><div><h2 className="font-bold">Немецкий</h2><p className="text-xs text-slate-500">Появится в будущих версиях</p></div><button type="button" disabled className="button-secondary ml-auto opacity-60">Скоро</button></section>
  </main>;
}
