export function formatHistoryDate(
  key: string,
  locale: string,
  compact = false,
) {
  if (key.length === 4) return key;
  const day = key.length === 10;
  const date = new Date((day ? key : key + "-01") + "T00:00:00Z");
  return date.toLocaleDateString(locale, {
    timeZone: "UTC",
    day: day ? "numeric" : undefined,
    month: day ? "short" : "long",
    year: compact ? undefined : "numeric",
  });
}
