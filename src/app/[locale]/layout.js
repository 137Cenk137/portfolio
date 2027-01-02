import { notFound } from 'next/navigation';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ThemeScript from '@/components/ui/ThemeScript';
import JsonLd from '@/components/ui/JsonLd';
import { personJsonLd, websiteJsonLd } from '@/lib/seo';
import { isLocale, locales, siteUrl } from '@/lib/site';
import '../globals.css';

const plexSans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-ibm-plex-sans',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400'],
  display: 'swap',
  preload: false,
  variable: '--font-ibm-plex-mono',
});

const parisienne = localFont({
  src: '../../assets/fonts/Parisienne-Regular.ttf',
  weight: '400',
  display: 'swap',
  variable: '--font-parisienne-face',
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Cenk Kıran — Electrical & Electronics Engineer · Software',
    template: '%s',
  },
  description:
    'Cenk Kıran — Electrical and electronics engineering student focusing on embedded systems, signal processing, and software.',
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} className={`${plexSans.variable} ${plexMono.variable} ${parisienne.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <JsonLd data={personJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <Header locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
