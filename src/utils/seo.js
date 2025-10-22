'use strict';

const joinUrl = (...parts) => {
  const raw = parts.filter(Boolean).map(String).join('/');
  return raw.replace(/(?<!:)\/\/+/g, '/'); // keep https://
};

const applyTrailingSlash = (url, policy = 'keep') => {
  try {
    const u = new URL(url);
    if (policy === 'keep' && !u.pathname.endsWith('/')) u.pathname += '/';
    if (policy === 'remove' && u.pathname !== '/' && u.pathname.endsWith('/')) u.pathname = u.pathname.slice(0, -1);
    return u.toString();
  } catch { return url; }
};

const buildCanonical = ({ baseUrl, trailingSlash, defaultLocale, locale, localeStrategy, slug }) => {
  const needsPrefix = (localeStrategy === 'prefix-all') ||
    (localeStrategy === 'prefix-default' && locale && locale !== defaultLocale);

  const path = joinUrl(needsPrefix ? `/${locale}` : '', slug?.startsWith('/') ? slug : `/${slug || ''}`);
  const absolute = new URL(path, baseUrl).toString();
  return applyTrailingSlash(absolute, trailingSlash);
};

module.exports = { buildCanonical };
