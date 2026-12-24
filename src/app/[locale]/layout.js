import { notFound } from 'next/navigation';
import Header from '@/sections/Header';
import Footer from '@/sections/Footer';
import HtmlLang from '@/components/site/HtmlLang';
import LanguageProvider from '@/i18n/LanguageProvider';
import { isLocale, locales } from '@/lib/site';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <LanguageProvider locale={locale}>
      <HtmlLang locale={locale} />
      <Header />
      <main>{children}</main>
      <Footer />
    </LanguageProvider>
  );
}
