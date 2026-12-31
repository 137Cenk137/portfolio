import { getProject } from '@/content/projects';
import { pick } from '@/i18n/pick';
import { createOgImage, ogContentType, ogSize } from '@/lib/og';
import { isLocale } from '@/lib/site';

export const alt = 'Cenk Kıran project';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }) {
  const { locale, slug } = await params;
  const lang = isLocale(locale) ? locale : 'en';
  const project = getProject(slug);

  return createOgImage({
    eyebrow: 'Cenk Kıran',
    title: project ? pick(project.name, lang) : 'Cenk Kıran',
    subtitle: project ? pick(project.description, lang) : pick({ en: 'Engineering project', tr: 'Mühendislik projesi' }, lang),
  });
}
