import { profile } from '@/content/profile';
import { absoluteUrl, defaultLocale, locales, localizedPath, siteUrl } from '@/lib/site';

export function languageAlternates(path = '/') {
  const languages = Object.fromEntries(locales.map((locale) => [locale, absoluteUrl(localizedPath(locale, path))]));
  languages['x-default'] = absoluteUrl(localizedPath(defaultLocale, path));
  return languages;
}

export function pageMetadata({ locale, path = '/', title, description }) {
  const canonical = absoluteUrl(localizedPath(locale, path));
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: profile.name,
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      type: 'website',
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/opengraph-image'],
    },
  };
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    email: profile.email,
    url: siteUrl,
    jobTitle: 'Electrical & Electronics Engineering student',
    description:
      'Electrical and electronics engineering student focused on embedded systems, signal processing, and software.',
    alumniOf: profile.university
      ? { '@type': 'CollegeOrUniversity', name: profile.university.en || profile.university }
      : undefined,
    homeLocation: [
      { '@type': 'City', name: 'Ankara' },
      { '@type': 'City', name: 'Mersin' },
    ],
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: profile.name,
    url: siteUrl,
    inLanguage: locales,
    author: {
      '@type': 'Person',
      name: profile.name,
    },
  };
}
