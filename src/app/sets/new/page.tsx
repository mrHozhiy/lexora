"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { languages } from "@/lib/mock-data";
import type { LanguageCode } from "@/types";

export default function NewSetPage() {
  const { activeLanguage, setActiveLanguage, enabledLanguages } = useLanguage();

  return (
    <main className="content-shell max-w-3xl">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="eyebrow">Новая подборка</p>
          <h1 className="page-title">Создать набор</h1>
        </div>
        <Link href="/sets" className="button-secondary">
          Отмена
        </Link>
      </div>

      <form
        action="/sets/demo"
        className="rounded-xl border border-slate-200 bg-white p-5"
      >
        <div className="mb-5 flex items-center justify-between rounded-lg bg-slate-100 px-3 py-2">
          <div>
            <span className="text-xs text-slate-500">Изучаемый язык</span>
            <p className="text-sm font-bold">
              {languages[activeLanguage].flag}{" "}
              {languages[activeLanguage].name}
            </p>
          </div>
          <label>
            <span className="sr-only">Сменить язык набора</span>
            <select
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-bold"
              value={activeLanguage}
              onChange={(event) =>
                setActiveLanguage(event.target.value as LanguageCode)
              }
            >
              {enabledLanguages.map((code) => (
                <option key={code} value={code}>
                  {languages[code].name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="field-label">Название</span>
            <input
              name="title"
              className="field"
              required
              placeholder="Например, Слова для кафе"
            />
          </label>
          <label className="sm:col-span-2">
            <span className="field-label">Описание</span>
            <textarea
              name="description"
              className="field min-h-20 resize-y"
              placeholder="Короткое описание набора"
            />
          </label>
          <label className="sm:col-span-2">
            <span className="field-label">Уровень</span>
            <select name="level" className="field">
              <option>Не указан</option>
              <option>A1</option>
              <option>A2</option>
              <option>B1</option>
              <option>B2</option>
            </select>
          </label>
          <fieldset className="sm:col-span-2">
            <legend className="field-label">Видимость</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="flex gap-2 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-sm">
                <input
                  type="radio"
                  name="visibility"
                  defaultChecked
                  className="accent-emerald-700"
                />
                <b>Личный набор</b>
              </label>
              <label className="flex gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm opacity-60">
                <input type="radio" disabled />
                <span>
                  <b>Публичный</b> · позже
                </span>
              </label>
            </div>
          </fieldset>
        </div>

        <div className="mt-5 flex justify-end border-t border-slate-200 pt-4">
          <button type="submit" className="button-primary">
            Создать набор
          </button>
        </div>
      </form>
    </main>
  );
}
