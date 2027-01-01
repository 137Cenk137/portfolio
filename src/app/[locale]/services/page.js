import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '@/content/services';
import { ui } from '@/content/ui';
import { pick } from '@/i18n/pick';
import { pageMetadata } from '@/lib/seo';
import { isLocale, localizedPath } from '@/lib/site';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: '/services',
    title: pick(ui.meta.servicesTitle, locale),
    description: pick(ui.meta.servicesDescription, locale),
  });
}

export default async function ServicesPage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <section className="border-t border-line">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-12 px-6 py-20 sm:px-8">
        <div className="flex max-w-[720px] flex-col gap-4">
          <h1 className="text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[40px]">
            {pick(ui.services.title, locale)}
          </h1>
          <p className="text-lg leading-[1.7] text-body">{pick(ui.services.intro, locale)}</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug} className="flex flex-col gap-3 rounded-lg bg-surface px-6 py-6">
              <h2 className="text-[22px] font-semibold tracking-[-0.01em]">{pick(service.title, locale)}</h2>
              <p className="leading-[1.7] text-body">{pick(service.description, locale)}</p>
            </li>
          ))}
        </ul>

        <Link
          href={localizedPath(locale, '/contact')}
          className="inline-flex min-h-11 w-fit items-center rounded-full bg-ink px-6 text-[15px] font-medium text-ground transition-opacity hover:opacity-85"
        >
          {pick(ui.services.contact, locale)}
        </Link>
      </div>
    </section>
  );
}
