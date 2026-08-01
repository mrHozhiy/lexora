"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { AddWordTabs, type AddMode } from "@/components/add-word-tabs";
import { detectInputLanguage, getMockCard } from "@/lib/dictionary-mock";
import { canPrepareList, getPreparedListRows } from "@/lib/demo-state";
import { languages } from "@/lib/mock-data";
import type { DictionaryCard, LanguageCode, ResolvedInputLanguage } from "@/types";

function placeholder(learningLanguage: LanguageCode) {
  return learningLanguage === "es" ? "Например: árbol или дерево" : "Например: tree или дерево";
}

function languageName(code: ResolvedInputLanguage) { return code === "ru" ? "русский" : code === "es" ? "испанский" : "английский"; }

function CardPreview({ card, formChoice, onFormChoice }: { card: DictionaryCard; formChoice: "lemma" | "entered"; onFormChoice: (choice: "lemma" | "entered") => void }) {
  const displayedTerm = formChoice === "entered" && card.enteredForm ? card.enteredForm : card.term;
  const displayedTranslation = formChoice === "lemma" && card.lemmaTranslation ? card.lemmaTranslation : card.translation;
  const fields = [
    ["Слово на изучаемом языке", displayedTerm], ["Русский перевод", displayedTranslation], ["Часть речи", card.partOfSpeech],
    ...(card.article ? [["Артикль", card.article]] : []), ...(card.gender ? [["Род", card.gender]] : []), ...(card.plural ? [["Множественное число", card.plural]] : []),
    ["Пример", card.example], ["Перевод примера", card.exampleTranslation], ["Альтернативные значения", card.alternatives.join(", ")], ["Эмодзи", card.emoji],
  ];
  return <section className="rounded-xl border border-slate-200 bg-white p-4"><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="font-extrabold">Предварительная карточка</h2><span className="badge bg-emerald-100 text-emerald-800">✓ Найдено в библиотеке</span></div>
    {card.enteredForm && card.lemma && <div className="mb-3 rounded-lg border border-indigo-200 bg-indigo-50 p-3 text-sm"><div className="grid gap-1 sm:grid-cols-2"><p><span className="text-slate-500">Введённая форма:</span> <b>{card.enteredForm}</b></p><p><span className="text-slate-500">Начальная форма:</span> <b>{card.lemma}</b></p></div><p className="mt-1 text-xs text-slate-600">{card.formExplanation}. Основной перевод: {card.lemmaTranslation}.</p><div className="mt-2 flex flex-wrap gap-2"><button type="button" aria-pressed={formChoice === "lemma"} onClick={() => onFormChoice("lemma")} className={formChoice === "lemma" ? "button-primary min-h-8 px-3 py-1 text-xs" : "button-secondary min-h-8 px-3 py-1 text-xs"}>Добавить основное слово {card.lemma}</button><button type="button" aria-pressed={formChoice === "entered"} onClick={() => onFormChoice("entered")} className={formChoice === "entered" ? "button-primary min-h-8 px-3 py-1 text-xs" : "button-secondary min-h-8 px-3 py-1 text-xs"}>Добавить форму {card.enteredForm}</button></div></div>}
    <div className="grid gap-3 sm:grid-cols-2">{fields.map(([label, value]) => <label key={label} className={label.includes("Пример") || label.includes("Альтернативные") ? "sm:col-span-2" : ""}><span className="field-label text-xs">{label}</span><input className="field py-2" defaultValue={value} key={`${card.meaningKey ?? card.normalizedTerm}-${label}-${displayedTerm}`} /></label>)}</div>
  </section>;
}

export default function AddWordsPage() {
  const { activeLanguage } = useLanguage();

  return <AddWordsForm key={activeLanguage} activeLanguage={activeLanguage} />;
}

function AddWordsForm({ activeLanguage }: { activeLanguage: LanguageCode }) {
  const [mode, setMode] = useState<AddMode>("single");
  const [inputText, setInputText] = useState("");
  const [manualLanguage, setManualLanguage] = useState<ResolvedInputLanguage | null>(null);
  const [showLanguageChoice, setShowLanguageChoice] = useState(false);
  const [card, setCard] = useState<DictionaryCard | null>(null);
  const [meaningKey, setMeaningKey] = useState<"bank" | "bench">("bank");
  const [formChoice, setFormChoice] = useState<"lemma" | "entered">("lemma");
  const [listText, setListText] = useState("");
  const [listReady, setListReady] = useState(false);
  const [preparedRows, setPreparedRows] = useState<string[]>([]);
  const [added, setAdded] = useState(false);
  const detection = detectInputLanguage(inputText, activeLanguage);
  const resolvedLanguage = manualLanguage ?? detection.language;
  const search = (event: FormEvent) => { event.preventDefault(); setCard(getMockCard(inputText, activeLanguage, resolvedLanguage, meaningKey)); setAdded(false); setFormChoice("lemma"); };
  const chooseMeaning = (choice: "bank" | "bench") => { setMeaningKey(choice); setCard(getMockCard(inputText, activeLanguage, resolvedLanguage, choice)); };
  const listCanBePrepared = canPrepareList(listText);
  const prepareList = () => {
    const rows = getPreparedListRows(listText);
    if (rows.length === 0) return;
    setPreparedRows(rows);
    setListReady(true);
    setAdded(false);
  };
  const reset = () => {
    setCard(null);
    setInputText("");
    setManualLanguage(null);
    setShowLanguageChoice(false);
    setMeaningKey("bank");
    setFormChoice("lemma");
    setListText("");
    setListReady(false);
    setPreparedRows([]);
    setAdded(false);
  };

  return <main className="flex h-full min-h-0 flex-col"><header className="shrink-0 border-b border-slate-200 bg-white px-4 py-3 sm:px-6"><div className="mx-auto flex max-w-5xl items-center justify-between"><div><p className="text-xs text-slate-500">{languages[activeLanguage].flag} {languages[activeLanguage].name}</p><h1 className="text-xl font-extrabold">Добавить слова</h1></div><Link href="/sets/demo" className="button-secondary">Закрыть</Link></div></header>
    <div className="relative z-10 shrink-0 border-b border-slate-200 bg-slate-100 px-4 py-2 sm:px-6"><div className="mx-auto max-w-5xl"><div className="md:hidden"><label htmlFor="mobile-add-mode" className="field-label">Режим добавления</label><select id="mobile-add-mode" className="field" value={mode} onChange={(event) => setMode(event.currentTarget.value as AddMode)}><option value="single">Одно слово</option><option value="list">Список слов</option></select></div><AddWordTabs mode={mode} onModeChange={setMode} /></div></div>
    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6"><div className="mx-auto max-w-5xl"><div id={mode === "single" ? "add-word-panel-single" : "add-word-panel-list"} role="tabpanel" aria-labelledby={mode === "single" ? "add-word-tab-single" : "add-word-tab-list"}>
      {mode === "single" ? <div className="grid gap-4 lg:grid-cols-[300px_1fr]"><form onSubmit={search} className="rounded-xl border border-slate-200 bg-white p-4"><label><span className="field-label">Слово или фраза</span><input className="field" value={inputText} onChange={event => { setInputText(event.target.value); setCard(null); setManualLanguage(null); setShowLanguageChoice(false); }} placeholder={placeholder(activeLanguage)} required autoFocus /></label>{inputText.trim() && <div className="mt-2 text-xs text-slate-600">{manualLanguage ? <p>Язык указан вручную: <b>{languageName(manualLanguage)}</b> · <button type="button" onClick={() => { setManualLanguage(null); setShowLanguageChoice(false); setCard(null); }} className="font-bold text-emerald-700 underline">Вернуть автоопределение</button></p> : <><p>Определён язык: <b>{languageName(detection.language)}</b>{!detection.confident && <span className="ml-1 text-amber-700">· неуверенно</span>} · <button type="button" onClick={() => setShowLanguageChoice(true)} className="font-bold text-emerald-700 underline">Не тот язык?</button></p>{showLanguageChoice && <div className="mt-2 flex gap-2"><button type="button" onClick={() => { setManualLanguage(activeLanguage); setShowLanguageChoice(false); setCard(null); }} className="button-secondary min-h-8 px-2.5 py-1 text-xs">{languages[activeLanguage].name}</button><button type="button" onClick={() => { setManualLanguage("ru"); setShowLanguageChoice(false); setCard(null); }} className="button-secondary min-h-8 px-2.5 py-1 text-xs">Русский</button></div>}</>}</div>}<button className="button-primary mt-3 w-full" type="submit">Найти или создать</button></form>
        <div>{inputText.trim().toLowerCase() === "banco" && card && <section className="mb-3 rounded-xl border border-amber-200 bg-amber-50 p-3"><p className="text-sm font-bold">Выберите значение слова banco</p><div className="mt-2 flex gap-2"><button type="button" aria-pressed={meaningKey === "bank"} onClick={() => chooseMeaning("bank")} className={meaningKey === "bank" ? "button-primary min-h-8 px-3 py-1 text-xs" : "button-secondary min-h-8 px-3 py-1 text-xs"}>банк</button><button type="button" aria-pressed={meaningKey === "bench"} onClick={() => chooseMeaning("bench")} className={meaningKey === "bench" ? "button-primary min-h-8 px-3 py-1 text-xs" : "button-secondary min-h-8 px-3 py-1 text-xs"}>скамейка</button></div></section>}{card ? <CardPreview card={card} formChoice={formChoice} onFormChoice={setFormChoice} /> : <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">Введите слово на русском или {activeLanguage === "es" ? "испанском" : "английском"}.</div>}</div></div>
      : <section className="rounded-xl border border-slate-200 bg-white p-4"><div className="grid gap-4 lg:grid-cols-[300px_1fr]"><div><label><span className="field-label">По одному слову в строке</span><textarea className="field min-h-36" value={listText} onChange={event => { setListText(event.target.value); setListReady(false); setPreparedRows([]); setAdded(false); }} placeholder={placeholder(activeLanguage)} /></label><button type="button" disabled={!listCanBePrepared} className="button-primary mt-3 disabled:opacity-40" onClick={prepareList}>Подготовить</button></div>{listReady ? <div className="overflow-hidden rounded-lg border border-slate-200"><div className="grid grid-cols-[1fr_110px_110px] bg-slate-100 px-3 py-2 text-xs font-bold"><span>Ввод</span><span>Определено</span><span>Статус</span></div>{preparedRows.map((row, index) => { const detected = detectInputLanguage(row, activeLanguage); return <div key={`${row}-${index}`} className="grid grid-cols-[1fr_110px_110px] items-center border-t border-slate-200 px-3 py-2.5 text-sm"><b className="truncate pr-2">{row}</b><span className="text-xs">{languageName(detected.language)}</span><span className={`badge w-fit ${detected.confident ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{detected.confident ? "Готово" : "Уточнить язык"}</span></div>; })}</div> : <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">Подготовьте список, чтобы увидеть язык каждой строки.</div>}</div></section>}</div></div></div>
    <footer className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:px-6"><div className="mx-auto flex max-w-5xl items-center justify-end gap-2">{added && <span className="mr-auto text-xs font-bold text-emerald-700">✓ Добавлено (демо)</span>}<button type="button" onClick={reset} className="button-secondary">Сбросить</button><button type="button" disabled={mode === "single" ? !card : !listReady || preparedRows.length === 0} onClick={() => setAdded(true)} className="button-primary disabled:opacity-40">{mode === "single" ? "Добавить в набор" : "Добавить все готовые"}</button></div></footer>
  </main>;
}
