/**
 * Канонический базовый URL для metadata, robots и sitemap.
 * На Vercel есть VERCEL_URL; для продакшена лучше задать NEXT_PUBLIC_SITE_URL.
 */
export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    const withProto = /^https?:\/\//i.test(explicit)
      ? explicit
      : `https://${explicit}`;
    return new URL(withProto.endsWith("/") ? withProto.slice(0, -1) : withProto);
  }
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    const host = vercel.endsWith("/") ? vercel.slice(0, -1) : vercel;
    return new URL(`https://${host}`);
  }
  return new URL("http://localhost:3000");
}
