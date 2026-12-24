export const locales = ['en', 'tr'];
export const defaultLocale = 'en';

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kimdir.cenkkiran.com').replace(/\/$/, '');

export function isLocale(value) {
  return locales.includes(value);
}

export function localizedPath(locale, path = '/') {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export function absoluteUrl(path) {
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

export function switchLocalePath(pathname, nextLocale) {
  const segments = pathname.split('/');
  if (isLocale(segments[1])) {
    segments[1] = nextLocale;
    return segments.join('/') || `/${nextLocale}`;
  }
  return localizedPath(nextLocale, pathname);
}
