import assert from "node:assert/strict";
import test from "node:test";
import {
  createStudySession,
  getDifficultWordIndexes,
  getStudySessionStats,
  rateStudyCard,
  repeatDifficultStudySession,
  restartStudySession,
} from "../src/lib/study-session.ts";

test("оценка последней карточки переводит сессию в completed", () => {
  let session = createStudySession(2);
  session = rateStudyCard(session, "known");
  assert.equal(session.completed, false);
  session = rateStudyCard(session, "hard");
  assert.equal(session.completed, true);
  assert.deepEqual(getStudySessionStats(session), {
    total: 2,
    reviewed: 2,
    again: 0,
    hard: 1,
    known: 1,
  });
});

test("restart сбрасывает completed и статистику", () => {
  const completed = rateStudyCard(createStudySession(1), "again");
  const restarted = restartStudySession(1);
  assert.equal(completed.completed, true);
  assert.equal(restarted.completed, false);
  assert.deepEqual(getStudySessionStats(restarted), {
    total: 1,
    reviewed: 0,
    again: 0,
    hard: 0,
    known: 0,
  });
});

test("repeat difficult содержит только again и hard", () => {
  let session = createStudySession(3);
  session = rateStudyCard(session, "again");
  session = rateStudyCard(session, "known");
  session = rateStudyCard(session, "hard");
  assert.deepEqual(getDifficultWordIndexes(session), [0, 2]);
  assert.deepEqual(repeatDifficultStudySession(session)?.queue, [0, 2]);
});

test("без сложных слов повтор недоступен", () => {
  let session = createStudySession(2);
  session = rateStudyCard(session, "known");
  session = rateStudyCard(session, "known");
  assert.deepEqual(getDifficultWordIndexes(session), []);
  assert.equal(repeatDifficultStudySession(session), null);
});
