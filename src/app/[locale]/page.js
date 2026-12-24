import Hero from '@/sections/Hero';
import Intro from '@/sections/Intro';
import Projects from '@/sections/Projects';
import HomeCta from '@/sections/HomeCta';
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
      <Hero />
      <Intro />
      <Projects featuredOnly />
      <HomeCta />
    </>
  );
}
