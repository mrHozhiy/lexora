"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { OfficialSetCard } from "@/components/set-cards";
import { PageHeader } from "@/components/ui";
import { normalizeOfficialTopic } from "@/lib/demo-state";
import { languages, officialSetsByLanguage } from "@/lib/mock-data";
import type { LanguageCode } from "@/types";

export default function OfficialPage() {
  const { activeLanguage } = useLanguage();

  return (
    <OfficialCatalog key={activeLanguage} activeLanguage={activeLanguage} />
  );
}

function OfficialCatalog({ activeLanguage }: { activeLanguage: LanguageCode }) {
  const [level, setLevel] = useState("all");
  const [topic, setTopic] = useState("all");
  const [access, setAccess] = useState("all");
  const all = officialSetsByLanguage[activeLanguage];
  const topics = [...new Set(all.map((set) => set.topic))];
  const selectedTopic = normalizeOfficialTopic(topic, topics);
  const shown = all.filter(
    (set) =>
      (level === "all" || set.level.includes(level)) &&
      (selectedTopic === "all" || set.topic === selectedTopic) &&
      (access === "all" ||
        (access === "free"
          ? set.access === "Бесплатно"
          : set.access !== "Бесплатно")),
  );

  return (
    <main className="content-shell">
      <PageHeader
        eyebrow={`${languages[activeLanguage].flag} ${languages[activeLanguage].name}`}
        title="Готовые наборы"
      />
      <section className="mb-4 flex flex-wrap gap-2" aria-label="Фильтры">
        <label>
          <span className="sr-only">Уровень</span>
          <select
            className="field w-auto py-2"
            value={level}
            onChange={(event) => setLevel(event.target.value)}
          >
            <option value="all">Все уровни</option>
            <option>A1</option>
            <option>A2</option>
            <option>B1</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Тема</span>
          <select
            className="field w-auto py-2"
            value={selectedTopic}
            onChange={(event) => setTopic(event.target.value)}
          >
            <option value="all">Все темы</option>
            {topics.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Доступ</span>
          <select
            className="field w-auto py-2"
            value={access}
            onChange={(event) => setAccess(event.target.value)}
          >
            <option value="all">Любой доступ</option>
            <option value="free">Бесплатно</option>
            <option value="paid">Премиум</option>
          </select>
        </label>
      </section>
      <div className="grid gap-3 xl:grid-cols-2">
        {shown.map((set) => (
          <OfficialSetCard key={set.id} set={set} />
        ))}
      </div>
    </main>
  );
}
