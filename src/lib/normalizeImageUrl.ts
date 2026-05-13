/**
 * Частая ошибка при вставке: две ссылки подряд (`...fit=c` + `https://...`).
 * Оставляем только первый полный URL.
 */
export function normalizeImageUrlInput(raw: string): string {
  const t = raw.trim();
  const start = t.indexOf("https://");
  if (start === -1) return t;
  const afterProto = t.slice(start + 8);
  const dup = afterProto.indexOf("https://");
  if (dup === -1) return t.slice(start).trim();
  return t.slice(start, start + 8 + dup).trim();
}
