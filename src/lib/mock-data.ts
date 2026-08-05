import type { LanguageCode, LanguageStats, OfficialSet, StudySet, Word } from "@/types";

export const languages = {
  es: { code: "es" as const, name: "Испанский", flag: "🇪🇸" },
  en: { code: "en" as const, name: "Английский", flag: "🇬🇧" },
};

export const userSetsByLanguage: Record<LanguageCode, StudySet[]> = {
  es: [
    { id: "directions", title: "Испанский: направления", description: "Город и дорога", language: "Испанский", languageCode: "es", emoji: "🧭", level: "A1", wordCount: 12, progress: 58, lastStudied: "Сегодня" },
    { id: "verbs", title: "Испанские глаголы", description: "Повседневные действия", language: "Испанский", languageCode: "es", emoji: "💬", level: "A1–A2", wordCount: 36, progress: 17, lastStudied: "12 июля" },
    { id: "cafe", title: "В кафе", description: "Заказ и общение", language: "Испанский", languageCode: "es", emoji: "☕", level: "A1", wordCount: 18, progress: 72, lastStudied: "Вчера" },
  ],
  en: [
    { id: "travel", title: "Английский: путешествия", description: "Аэропорт и отель", language: "Английский", languageCode: "en", emoji: "✈️", level: "A2", wordCount: 24, progress: 32, lastStudied: "Вчера" },
    { id: "work", title: "Рабочая переписка", description: "Письма и встречи", language: "Английский", languageCode: "en", emoji: "💼", level: "B1", wordCount: 42, progress: 45, lastStudied: "14 июля" },
    { id: "phrasal", title: "Фразовые глаголы", description: "Частые сочетания", language: "Английский", languageCode: "en", emoji: "🔤", level: "B1", wordCount: 30, progress: 20, lastStudied: "10 июля" },
  ],
};

export const wordsByLanguage: Record<LanguageCode, Word[]> = {
  es: [
    { source: "напротив", translation: "enfrente de", emoji: "↔️", partOfSpeech: "наречие", example: "El banco está enfrente del parque.", exampleTranslation: "Банк находится напротив парка.", status: "Изучено", level: null },
    { source: "рядом", translation: "al lado de", emoji: "📍", partOfSpeech: "наречие", example: "La farmacia está al lado del café.", exampleTranslation: "Аптека находится рядом с кафе.", status: "Изучается", level: null },
    { source: "повернуть", translation: "girar", emoji: "↪️", partOfSpeech: "глагол", example: "Gira a la derecha.", exampleTranslation: "Поверни направо.", status: "Изучается", level: null },
    { source: "улица", translation: "calle", emoji: "🛣️", partOfSpeech: "существительное", article: "la", example: "Esta calle es tranquila.", exampleTranslation: "Эта улица тихая.", status: "Новое", level: null },
    { source: "перекрёсток", translation: "cruce", emoji: "🚦", partOfSpeech: "существительное", article: "el", example: "Espera en el cruce.", exampleTranslation: "Подожди на перекрёстке.", status: "Новое", level: null },
    { source: "прямо", translation: "todo recto", emoji: "⬆️", partOfSpeech: "наречие", example: "Sigue todo recto.", exampleTranslation: "Иди всё время прямо.", status: "Новое", level: null },
  ],
  en: [
    { source: "посадочный талон", translation: "boarding pass", emoji: "🎫", partOfSpeech: "существительное", example: "May I see your boarding pass?", exampleTranslation: "Можно ваш посадочный талон?", status: "Изучено", level: null },
    { source: "багаж", translation: "luggage", emoji: "🧳", partOfSpeech: "существительное", example: "Where can I leave my luggage?", exampleTranslation: "Где я могу оставить багаж?", status: "Изучается", level: null },
    { source: "забронировать", translation: "to book", emoji: "📅", partOfSpeech: "глагол", example: "I would like to book a room.", exampleTranslation: "Я хотел бы забронировать номер.", status: "Изучается", level: null },
    { source: "стойка регистрации", translation: "check-in desk", emoji: "🛎️", partOfSpeech: "существительное", example: "The check-in desk is open.", exampleTranslation: "Стойка регистрации открыта.", status: "Новое", level: null },
    { source: "рейс", translation: "flight", emoji: "🛫", partOfSpeech: "существительное", example: "My flight is delayed.", exampleTranslation: "Мой рейс задержан.", status: "Новое", level: null },
    { source: "место у окна", translation: "window seat", emoji: "🪟", partOfSpeech: "существительное", example: "Can I have a window seat?", exampleTranslation: "Можно мне место у окна?", status: "Новое", level: null },
  ],
};

const official: OfficialSet[] = [
  { id: "spanish-100", title: "100 основных слов", description: "Главное для уверенного старта", language: "Испанский", languageCode: "es", emoji: "☀️", level: "A1", wordCount: 100, progress: 0, lastStudied: "—", access: "Бесплатно", topic: "Основы" },
  { id: "spanish-verbs", title: "Неправильные глаголы", description: "Частотные формы с примерами", language: "Испанский", languageCode: "es", emoji: "⚡", level: "A1–A2", wordCount: 64, progress: 0, lastStudied: "—", access: "Premium", topic: "Глаголы" },
  { id: "shopping", title: "Магазин и покупки", description: "Цены и общение с продавцом", language: "Испанский", languageCode: "es", emoji: "🛍️", level: "A1", wordCount: 48, progress: 0, lastStudied: "—", access: "Premium", topic: "Покупки" },
  { id: "city", title: "Город и направления", description: "Ориентируйтесь в новом городе", language: "Испанский", languageCode: "es", emoji: "🏙️", level: "A1", wordCount: 52, progress: 0, lastStudied: "—", access: "Бесплатно", topic: "Город" },
  { id: "english-travel", title: "Английский для путешествий", description: "От регистрации до заселения", language: "Английский", languageCode: "en", emoji: "🧳", level: "A2", wordCount: 80, progress: 0, lastStudied: "—", access: "Бесплатно", topic: "Путешествия" },
  { id: "english-verbs", title: "Неправильные глаголы", description: "Три формы и примеры", language: "Английский", languageCode: "en", emoji: "🔤", level: "A2–B1", wordCount: 120, progress: 0, lastStudied: "—", access: "1,99 €", topic: "Глаголы" },
  { id: "work-english", title: "Английский для работы", description: "Встречи, письма и задачи", language: "Английский", languageCode: "en", emoji: "💻", level: "B1", wordCount: 90, progress: 0, lastStudied: "—", access: "Premium", topic: "Работа" },
];
export const officialSetsByLanguage: Record<LanguageCode, OfficialSet[]> = { es: official.filter(s => s.languageCode === "es"), en: official.filter(s => s.languageCode === "en") };

export const statsByLanguage: Record<LanguageCode, LanguageStats> = {
  es: { learned: 132, review: 18, streak: 7, accuracy: 88, weekly: [35,65,45,80,30,90,70] },
  en: { learned: 52, review: 11, streak: 7, accuracy: 82, weekly: [20,40,30,55,45,65,50] },
};

export const navItems = [
  { href: "/", label: "Сегодня", icon: "home" }, { href: "/sets", label: "Наборы", icon: "▣" },
  { href: "/official", label: "Готовые", icon: "✦" }, { href: "/progress", label: "Прогресс", icon: "↗" },
  { href: "/sets/demo/add", label: "Добавить", icon: "+" },
];
