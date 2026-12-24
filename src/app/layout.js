import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import ThemeScript from '@/components/site/ThemeScript';
import JsonLd from '@/components/site/JsonLd';
import { personJsonLd, websiteJsonLd } from '@/lib/seo';
import { siteUrl } from '@/lib/site';
import './globals.css';

const plexSans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-ibm-plex-sans',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-ibm-plex-mono',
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

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <JsonLd data={personJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        {children}
      </body>
    </html>
  );
}
