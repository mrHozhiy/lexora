import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  canPrepareList,
  getPreparedListRows,
  normalizeOfficialTopic,
} from "../src/lib/demo-state.ts";

const addPageSource = readFileSync(
  new URL("../src/app/sets/demo/add/page.tsx", import.meta.url),
  "utf8",
);

test("пустой список не подготавливается", () => {
  assert.equal(canPrepareList(" \n\n  \n"), false);
  assert.deepEqual(getPreparedListRows(" \n\n  \n"), []);
});

test("непустой список подготавливается без пустых строк", () => {
  assert.equal(canPrepareList(" árbol \n\n дерево "), true);
  assert.deepEqual(getPreparedListRows(" árbol \n\n дерево "), [
    "árbol",
    "дерево",
  ]);
});

test("reset очищает текст и состояние подготовленного списка", () => {
  assert.match(
    addPageSource,
    /const reset = \(\) => \{[\s\S]*?setListText\(""\);[\s\S]*?setListReady\(false\);[\s\S]*?setPreparedRows\(\[\]\);/,
  );
});

test("смена языка перемонтирует форму и сбрасывает preview", () => {
  assert.match(
    addPageSource,
    /<AddWordsForm key=\{activeLanguage\} activeLanguage=\{activeLanguage\} \/>/,
  );
});

test("недоступная тема сбрасывается на Все темы", () => {
  assert.equal(normalizeOfficialTopic("Основы", ["Работа", "Глаголы"]), "all");
  assert.equal(normalizeOfficialTopic("Работа", ["Работа", "Глаголы"]), "Работа");
});
