import About from '@/features/about/About';
import Experience from '@/features/about/Experience';
import { pick } from '@/i18n/pick';
import { ui } from '@/content/ui';
import { pageMetadata } from '@/lib/seo';
import { isLocale } from '@/lib/site';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: '/about',
    title: pick(ui.meta.aboutTitle, locale),
    description: pick(ui.meta.aboutDescription, locale),
  });
}

export default async function AboutPage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <About locale={locale} />
      <Experience locale={locale} />
    </>
  );
}
