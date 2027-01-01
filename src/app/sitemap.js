import { projects } from '@/content/projects';
import { languageAlternates } from '@/lib/seo';
import { absoluteUrl, defaultLocale, localizedPath } from '@/lib/site';

const pages = ['/', '/about', '/projects', '/services', '/contact'];

export default function sitemap() {
  const caseStudies = projects.filter((project) => project.caseStudy).map((project) => `/projects/${project.slug}`);
  return [...pages, ...caseStudies].map((path) => ({
    url: absoluteUrl(localizedPath(defaultLocale, path)),
    lastModified: new Date(),
    alternates: {
      languages: languageAlternates(path),
    },
  }));
}
