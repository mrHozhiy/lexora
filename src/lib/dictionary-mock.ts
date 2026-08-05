import type { DictionaryCard, LanguageCode, LanguageDetection, ResolvedInputLanguage } from "@/types";

type Scenario = Omit<DictionaryCard, "inputText" | "inputLanguage" | "learningLanguage" | "level">;

const spanish: Record<string, Scenario> = {
  "árbol": { term: "árbol", normalizedTerm: "árbol", translation: "дерево", normalizedTranslation: "дерево", alternatives: ["древо"], article: "el", gender: "мужской", plural: "árboles", partOfSpeech: "существительное", example: "Hay un árbol grande cerca de la casa.", exampleTranslation: "Возле дома есть большое дерево.", emoji: "🌳" },
  "дерево": { term: "árbol", normalizedTerm: "árbol", translation: "дерево", normalizedTranslation: "дерево", alternatives: ["древо"], article: "el", gender: "мужской", plural: "árboles", partOfSpeech: "существительное", example: "Hay un árbol grande cerca de la casa.", exampleTranslation: "Возле дома есть большое дерево.", emoji: "🌳" },
  "girar": { term: "girar", normalizedTerm: "girar", translation: "повернуть", normalizedTranslation: "повернуть", alternatives: ["вращать", "сворачивать"], partOfSpeech: "глагол", example: "Gira a la derecha.", exampleTranslation: "Поверни направо.", emoji: "↪️" },
  "повернуть": { term: "girar", normalizedTerm: "girar", translation: "повернуть", normalizedTranslation: "повернуть", alternatives: ["вращать", "сворачивать"], partOfSpeech: "глагол", example: "Gira a la derecha.", exampleTranslation: "Поверни направо.", emoji: "↪️" },
  "dijeron": { term: "decir", normalizedTerm: "decir", translation: "они сказали", normalizedTranslation: "сказать", alternatives: ["говорить", "сообщить"], enteredForm: "dijeron", lemma: "decir", lemmaTranslation: "говорить / сказать", formExplanation: "третье лицо множественного числа прошедшего времени", partOfSpeech: "глагол", example: "Dijeron la verdad.", exampleTranslation: "Они сказали правду.", emoji: "💬" },
  "banco:bank": { term: "banco", normalizedTerm: "banco", translation: "банк", normalizedTranslation: "банк", alternatives: ["банковское учреждение"], meaningKey: "bank", article: "el", gender: "мужской", plural: "bancos", partOfSpeech: "существительное", example: "El banco abre a las nueve.", exampleTranslation: "Банк открывается в девять.", emoji: "🏦" },
  "banco:bench": { term: "banco", normalizedTerm: "banco", translation: "скамейка", normalizedTranslation: "скамейка", alternatives: ["лавка"], meaningKey: "bench", article: "el", gender: "мужской", plural: "bancos", partOfSpeech: "существительное", example: "Nos sentamos en un banco del parque.", exampleTranslation: "Мы сели на скамейку в парке.", emoji: "🪑" },
};

const english: Record<string, Scenario> = {
  "tree": { term: "tree", normalizedTerm: "tree", translation: "дерево", normalizedTranslation: "дерево", alternatives: ["древо"], plural: "trees", partOfSpeech: "существительное", example: "There is a large tree near the house.", exampleTranslation: "Возле дома есть большое дерево.", emoji: "🌳" },
  "дерево": { term: "tree", normalizedTerm: "tree", translation: "дерево", normalizedTranslation: "дерево", alternatives: ["древо"], plural: "trees", partOfSpeech: "существительное", example: "There is a large tree near the house.", exampleTranslation: "Возле дома есть большое дерево.", emoji: "🌳" },
  "turn": { term: "turn", normalizedTerm: "turn", translation: "повернуть", normalizedTranslation: "повернуть", alternatives: ["свернуть", "развернуть"], partOfSpeech: "глагол", example: "Turn right at the corner.", exampleTranslation: "Поверни направо на углу.", emoji: "↪️" },
  "повернуть": { term: "turn", normalizedTerm: "turn", translation: "повернуть", normalizedTranslation: "повернуть", alternatives: ["свернуть", "развернуть"], partOfSpeech: "глагол", example: "Turn right at the corner.", exampleTranslation: "Поверни направо на углу.", emoji: "↪️" },
  "went": { term: "go", normalizedTerm: "go", translation: "пошёл / поехал", normalizedTranslation: "идти", alternatives: ["отправился", "направился"], enteredForm: "went", lemma: "go", lemmaTranslation: "идти / ехать", formExplanation: "форма прошедшего времени", partOfSpeech: "глагол", example: "They went home early.", exampleTranslation: "Они рано пошли домой.", emoji: "🚶" },
};

export function detectInputLanguage(text: string, learningLanguage: LanguageCode): LanguageDetection {
  const hasCyrillic = /[а-яё]/i.test(text);
  const hasLatin = /[a-záéíóúüñ]/i.test(text);
  if (hasCyrillic && !hasLatin) return { language: "ru", confident: true };
  if (hasLatin && !hasCyrillic) return { language: learningLanguage, confident: true };
  return { language: hasCyrillic ? "ru" : learningLanguage, confident: false };
}

export function getMockCard(text: string, learningLanguage: LanguageCode, inputLanguage: ResolvedInputLanguage, meaningKey?: string): DictionaryCard {
  const normalized = text.trim().toLocaleLowerCase(learningLanguage === "es" ? "es" : "en");
  const key = normalized === "banco" ? `banco:${meaningKey ?? "bank"}` : normalized;
  const source = learningLanguage === "es" ? spanish : english;
  const fallback = learningLanguage === "es" ? spanish["árbol"] : english["tree"];
  return { ...(source[key] ?? fallback), inputText: text.trim(), inputLanguage, learningLanguage, level: null };
}

export const listExamples: Record<LanguageCode, { learning: string; russian: string }> = {
  es: { learning: "árbol\ncalle\ngirar\nenfrente de", russian: "дерево\nулица\nповернуть\nнапротив" },
  en: { learning: "tree\nstreet\nturn\nnext to", russian: "дерево\nулица\nповернуть\nрядом" },
};
