export function getPreparedListRows(text: string): string[] {
  return text
    .split("\n")
    .map((value) => value.trim())
    .filter(Boolean);
}

export function canPrepareList(text: string): boolean {
  return getPreparedListRows(text).length > 0;
}

export function normalizeOfficialTopic(
  topic: string,
  availableTopics: string[],
): string {
  return topic === "all" || availableTopics.includes(topic) ? topic : "all";
}
