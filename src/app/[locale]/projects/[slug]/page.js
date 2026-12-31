import { notFound } from 'next/navigation';
import CaseStudy from '@/features/projects/CaseStudy';
import { getCaseStudy } from '@/content/case-studies';
import { getProject, projects } from '@/content/projects';
import { pick } from '@/i18n/pick';
import { pageMetadata } from '@/lib/seo';
import { isLocale, locales } from '@/lib/site';

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.filter((project) => project.caseStudy).map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project?.caseStudy) return {};
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: `${pick(project.name, locale)} · Cenk Kıran`,
    description: pick(project.description, locale),
  });
}

export default async function ProjectDetailPage({ params }) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  const study = getCaseStudy(slug);
  if (!isLocale(locale) || !project?.caseStudy || !study) notFound();
  return <CaseStudy locale={locale} project={project} study={study} />;
}
