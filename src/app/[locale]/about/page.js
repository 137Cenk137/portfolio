import About from '@/sections/About';
import Experience from '@/sections/Experience';
import { pick } from '@/i18n/pick';
import { ui } from '@/i18n/content';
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
      <About />
      <Experience />
    </>
  );
}
