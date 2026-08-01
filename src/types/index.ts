export type LanguageCode = "es" | "en";
export type Language = "Испанский" | "Английский";
export type AccessType = "Бесплатно" | "Premium" | "1,99 €";

export interface StudySet {
  id: string;
  title: string;
  description: string;
  language: Language;
  languageCode: LanguageCode;
  emoji: string;
  level: string;
  wordCount: number;
  progress: number;
  lastStudied: string;
}

export interface OfficialSet extends StudySet {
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
}
