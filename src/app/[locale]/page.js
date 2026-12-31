import Hero from '@/features/home/Hero';
import Intro from '@/features/home/Intro';
import Projects from '@/features/projects/Projects';
import HomeCta from '@/features/home/HomeCta';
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
    path: '/',
    title: pick(ui.meta.homeTitle, locale),
    description: pick(ui.meta.homeDescription, locale),
  });
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <Hero locale={locale} />
      <Intro locale={locale} />
      <Projects locale={locale} featuredOnly />
      <HomeCta locale={locale} />
    </>
  );
}
