export type Trailing = 'keep' | 'remove';
export type LocaleStrategy = 'none' | 'prefix-default' | 'prefix-all';

const joinUrl = (...parts: (string | undefined | null)[]) => {
  const raw = parts.filter(Boolean).map(String).join('/');
  return raw.replace(/(?<!:)\/\/+/g, '/'); // keep https://
};

const applyTrailingSlash = (url: string, policy: Trailing = 'keep') => {
  try {
    const u = new URL(url);
    if (policy === 'keep' && !u.pathname.endsWith('/')) u.pathname += '/';
    if (policy === 'remove' && u.pathname !== '/' && u.pathname.endsWith('/')) {
      u.pathname = u.pathname.slice(0, -1);
    }
    return u.toString();
  } catch {
    return url;
  }
};

export function buildCanonical(opts: {
  baseUrl: string;
  trailingSlash: Trailing;
  defaultLocale: string;
  locale?: string | null;
  localeStrategy: LocaleStrategy;
  slug?: string | null;
}) {
  const { baseUrl, trailingSlash, defaultLocale, locale, localeStrategy, slug } = opts;

  const needsPrefix =
    localeStrategy === 'prefix-all' ||
    (localeStrategy === 'prefix-default' && locale && locale !== defaultLocale);

  const path = joinUrl(needsPrefix ? `/${locale}` : '', slug?.startsWith('/') ? slug : `/${slug ?? ''}`);
  const absolute = new URL(path, baseUrl).toString();
  return applyTrailingSlash(absolute, trailingSlash);
}

export const slugify = (s?: string | null) =>
  (s ?? '')
    .toString()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .toLowerCase();
