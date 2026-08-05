export type LanguageCode = "es" | "en";
export type Language = "Испанский" | "Английский";
export type AccessType = "Бесплатно" | "Premium" | "1,99 €";
export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
export type CardLevel = CEFRLevel | null;
export type CEFRRange = `${CEFRLevel}–${CEFRLevel}`;
export type StudySetLevel =
  | CEFRLevel
  | CEFRRange
  | "Смешанный уровень"
  | null;

export interface StudySet {
  id: string;
  title: string;
  description: string;
  language: Language;
  languageCode: LanguageCode;
  emoji: string;
  level: StudySetLevel;
  wordCount: number;
  progress: number;
  lastStudied: string;
}

export interface OfficialSet extends StudySet {
  level: CEFRLevel | CEFRRange;
  access: AccessType;
  topic: string;
}

export interface Word {
  source: string;
  translation: string;
  emoji: string;
  partOfSpeech: string;
  example: string;
  exampleTranslation: string;
  status: "Новое" | "Изучается" | "Изучено";
  level: CardLevel;
  article?: string;
}

export interface LanguageStats {
  learned: number;
  review: number;
  streak: number;
  accuracy: number;
  weekly: number[];
}

export type InputLanguage = "auto" | "ru" | LanguageCode;
export type ResolvedInputLanguage = "ru" | LanguageCode;

export interface LanguageDetection {
  language: ResolvedInputLanguage;
  confident: boolean;
}

export interface WordInput {
  inputText: string;
  inputLanguage: InputLanguage;
  learningLanguage: LanguageCode;
}

export interface DictionaryCard {
  inputText: string;
  inputLanguage: ResolvedInputLanguage;
  learningLanguage: LanguageCode;
  term: string;
  normalizedTerm: string;
  translation: string;
  normalizedTranslation: string;
  alternatives: string[];
  enteredForm?: string;
  lemma?: string;
  lemmaTranslation?: string;
  formExplanation?: string;
  meaningKey?: string;
  article?: string;
  gender?: string;
  plural?: string;
  partOfSpeech: string;
  example: string;
  exampleTranslation: string;
  emoji: string;
  level: CardLevel;
}
