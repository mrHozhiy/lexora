export type StudyRating = "again" | "hard" | "known";

export interface StudySession {
  queue: number[];
  position: number;
  ratings: Record<number, StudyRating>;
  completed: boolean;
}

export interface StudySessionStats {
  total: number;
  reviewed: number;
  again: number;
  hard: number;
  known: number;
}

export function createStudySession(total: number, queue?: number[]): StudySession {
  return {
    queue: queue ?? Array.from({ length: total }, (_, index) => index),
    position: 0,
    ratings: {},
    completed: false,
  };
}

export function rateStudyCard(
  session: StudySession,
  rating: StudyRating,
): StudySession {
  if (session.completed || session.queue.length === 0) return session;

  const wordIndex = session.queue[session.position];
  const isLast = session.position === session.queue.length - 1;

  return {
    ...session,
    position: isLast ? session.position : session.position + 1,
    ratings: { ...session.ratings, [wordIndex]: rating },
    completed: isLast,
  };
}

export function moveStudyCard(
  session: StudySession,
  offset: number,
): StudySession {
  if (session.completed) return session;

  return {
    ...session,
    position: Math.min(
      session.queue.length - 1,
      Math.max(0, session.position + offset),
    ),
  };
}

export function getStudySessionStats(
  session: StudySession,
): StudySessionStats {
  const ratings = Object.values(session.ratings);

  return {
    total: session.queue.length,
    reviewed: ratings.length,
    again: ratings.filter((rating) => rating === "again").length,
    hard: ratings.filter((rating) => rating === "hard").length,
    known: ratings.filter((rating) => rating === "known").length,
  };
}

export function getDifficultWordIndexes(session: StudySession): number[] {
  return session.queue.filter((wordIndex) => {
    const rating = session.ratings[wordIndex];
    return rating === "again" || rating === "hard";
  });
}

export function restartStudySession(total: number): StudySession {
  return createStudySession(total);
}

export function repeatDifficultStudySession(
  session: StudySession,
): StudySession | null {
  const difficult = getDifficultWordIndexes(session);
  return difficult.length > 0 ? createStudySession(difficult.length, difficult) : null;
}
