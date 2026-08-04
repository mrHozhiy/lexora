"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { ProgressBar } from "@/components/ui";
import { userSetsByLanguage, wordsByLanguage } from "@/lib/mock-data";
import {
  createStudySession,
  getDifficultWordIndexes,
  getStudySessionStats,
  moveStudyCard,
  rateStudyCard,
  repeatDifficultStudySession,
  restartStudySession,
  type StudyRating,
} from "@/lib/study-session";
import type { LanguageCode } from "@/types";

export default function LearnPage() {
  const { activeLanguage } = useLanguage();

  return <LearnSession key={activeLanguage} activeLanguage={activeLanguage} />;
}

function LearnSession({ activeLanguage }: { activeLanguage: LanguageCode }) {
  const words = wordsByLanguage[activeLanguage];
  const set = userSetsByLanguage[activeLanguage][0];
  const [session, setSession] = useState(() => createStudySession(words.length));
  const [flipped, setFlipped] = useState(false);
  const stats = getStudySessionStats(session);
  const difficultCount = getDifficultWordIndexes(session).length;
  const wordIndex = session.queue[session.position];
  const word = words[wordIndex];

  const move = (offset: number) => {
    setSession((current) => moveStudyCard(current, offset));
    setFlipped(false);
  };

  const rate = (rating: StudyRating) => {
    setSession((current) => rateStudyCard(current, rating));
    setFlipped(false);
  };

  const restart = () => {
    setSession(restartStudySession(words.length));
    setFlipped(false);
  };

  const repeatDifficult = () => {
    const repeated = repeatDifficultStudySession(session);
    if (repeated) {
      setSession(repeated);
      setFlipped(false);
    }
  };

  const progress = session.completed
    ? 100
    : Math.round(((session.position + 1) / stats.total) * 100);

  return (
    <main className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-slate-100">
      <header className="border-b border-slate-200 bg-white px-3 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-4xl items-center gap-3">
          <Link
            href="/sets/demo"
            aria-label="Выйти из занятия"
            className="button-secondary min-h-9 px-3"
          >
            ←
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{set.title}</p>
            <ProgressBar value={progress} />
          </div>
          <span className="text-sm font-bold">
            {session.completed
              ? `${stats.reviewed} из ${stats.total}`
              : `${session.position + 1} из ${stats.total}`}
          </span>
        </div>
      </header>

      {session.completed ? (
        <section className="min-h-0 overflow-y-auto px-3 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-6">
          <div className="mx-auto flex min-h-full max-w-2xl items-center justify-center">
            <div className="w-full rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm sm:p-8">
              <span className="text-4xl" aria-hidden="true">✓</span>
              <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Сессия завершена
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Пройдено {stats.reviewed} из {stats.total} слов
              </p>

              <dl className="mt-5 grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-rose-50 p-3">
                  <dt className="text-xs text-rose-800">Не знаю</dt>
                  <dd className="mt-1 text-2xl font-extrabold text-rose-900">{stats.again}</dd>
                </div>
                <div className="rounded-lg bg-amber-50 p-3">
                  <dt className="text-xs text-amber-800">Сложно</dt>
                  <dd className="mt-1 text-2xl font-extrabold text-amber-900">{stats.hard}</dd>
                </div>
                <div className="rounded-lg bg-emerald-50 p-3">
                  <dt className="text-xs text-emerald-800">Знаю</dt>
                  <dd className="mt-1 text-2xl font-extrabold text-emerald-900">{stats.known}</dd>
                </div>
              </dl>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                <button type="button" onClick={restart} className="button-primary">
                  Пройти ещё раз
                </button>
                <Link href="/sets/demo" className="button-secondary">
                  Вернуться в набор
                </Link>
                {difficultCount > 0 && (
                  <button
                    type="button"
                    onClick={repeatDifficult}
                    className="button-secondary sm:col-span-2"
                  >
                    Повторить сложные · {difficultCount}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="min-h-0 px-3 py-3 sm:px-6 sm:py-5">
          <button
            type="button"
            onClick={() => setFlipped((value) => !value)}
            aria-label="Перевернуть карточку"
            className="mx-auto flex h-full min-h-0 w-full max-w-3xl flex-col items-center justify-center overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm"
          >
            {!flipped ? (
              <>
                <span className="text-4xl sm:text-5xl">{word.emoji}</span>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">Переведите</p>
                <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">{word.source}</h1>
                <p className="mt-5 text-xs text-slate-500">Нажмите, чтобы открыть ответ</p>
              </>
            ) : (
              <>
                <span className="text-3xl">{word.emoji}</span>
                <p className="mt-3 text-xs text-slate-500">{word.partOfSpeech}</p>
                <h1 className="mt-1 text-3xl font-extrabold sm:text-5xl">
                  {word.article && <span className="text-emerald-700">{word.article} </span>}
                  {word.translation}
                </h1>
                <p className="mt-4 max-w-lg text-sm font-bold sm:text-base">{word.example}</p>
                <p className="mt-1 max-w-lg text-xs text-slate-600 sm:text-sm">{word.exampleTranslation}</p>
              </>
            )}
          </button>
        </section>
      )}

      {!session.completed && (
        <footer className="border-t border-slate-200 bg-white px-3 py-2.5 pb-[max(.625rem,env(safe-area-inset-bottom))] sm:px-6">
          <div className="mx-auto grid max-w-3xl grid-cols-[40px_1fr_1fr_1fr_40px] gap-2">
            <button type="button" aria-label="Предыдущая карточка" onClick={() => move(-1)} disabled={session.position === 0} className="button-secondary min-h-11 p-0 disabled:opacity-40">‹</button>
            <button type="button" onClick={() => rate("again")} className="button-danger px-2">Не знаю</button>
            <button type="button" onClick={() => rate("hard")} className="button-secondary border-amber-300 bg-amber-50 px-2">Сложно</button>
            <button type="button" onClick={() => rate("known")} className="button-primary px-2">Знаю</button>
            <button type="button" aria-label="Следующая карточка" onClick={() => move(1)} disabled={session.position === session.queue.length - 1} className="button-secondary min-h-11 p-0 disabled:opacity-40">›</button>
          </div>
        </footer>
      )}
    </main>
  );
}
