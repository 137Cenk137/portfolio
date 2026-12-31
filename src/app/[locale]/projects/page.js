import Projects from '@/features/projects/Projects';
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
    path: '/projects',
    title: pick(ui.meta.projectsTitle, locale),
    description: pick(ui.meta.projectsDescription, locale),
  });
}

export default async function ProjectsPage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Projects locale={locale} />;
}
