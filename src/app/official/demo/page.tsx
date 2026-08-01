"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import {
  languages,
  officialSetsByLanguage,
  wordsByLanguage,
} from "@/lib/mock-data";

export default function OfficialDemoPage() {
  const { activeLanguage } = useLanguage();
  const [added, setAdded] = useState(false);
  const set = officialSetsByLanguage[activeLanguage][0];
  const words = wordsByLanguage[activeLanguage].slice(0, 5);

  return (
    <main className="content-shell max-w-5xl pb-24 sm:pb-24 lg:pb-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-slate-100 text-3xl">
            {set.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500">
              {languages[activeLanguage].flag} {languages[activeLanguage].name} · {set.level} · Автор Lexora
            </p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{set.title}</h1>
            <p className="mt-2 text-sm text-slate-600">
              {set.description}. В набор входят основные темы и примеры употребления.
            </p>
            <p className="mt-3 text-sm font-bold">{set.wordCount} слов · {set.access}</p>
          </div>
          <button type="button" onClick={() => setAdded(true)} className="button-primary hidden shrink-0 sm:inline-flex">
            {added ? "✓ Добавлено" : "Добавить себе"}
          </button>
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
        <section className="rounded-xl border border-slate-200 bg-white">
          <h2 className="border-b border-slate-200 px-4 py-3 font-extrabold">Примеры слов</h2>
          {words.map((word) => (
            <div key={word.source} className="grid grid-cols-[30px_1fr_1fr] border-b border-slate-100 px-4 py-3 text-sm last:border-0">
              <span>{word.emoji}</span><b>{word.source}</b><span>{word.translation}</span>
            </div>
          ))}
        </section>
        <aside className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="font-extrabold">Содержание</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>✓ Основная лексика</li><li>✓ Примеры в контексте</li><li>✓ Уровень {set.level}</li><li>✓ Режим карточек</li>
          </ul>
          <div className="mt-4 rounded-lg bg-violet-50 p-3 text-xs text-violet-900">
            Premium-доступ появится в следующих этапах.
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-[calc(3.75rem+env(safe-area-inset-bottom))] border-t border-slate-200 bg-white p-3 lg:hidden">
        <button type="button" onClick={() => setAdded(true)} className="button-primary w-full">
          {added ? "✓ Добавлено" : "Добавить себе"}
        </button>
      </div>
    </main>
  );
}
