import ContactForm from '@/features/contact/ContactForm';
import { pick } from '@/i18n/pick';
import { profile } from '@/content/profile';
import { ui } from '@/content/ui';
import { pageMetadata } from '@/lib/seo';
import { isLocale } from '@/lib/site';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({
    locale,
    path: '/contact',
    title: pick(ui.meta.contactTitle, locale),
    description: pick(ui.meta.contactDescription, locale),
  });
}

export default async function ContactPage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <section className="border-t border-line">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-10 px-6 py-20 sm:px-8">
        <div className="flex max-w-[720px] flex-col gap-[18px]">
          <h1 className="text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[40px]">{pick(ui.contact.title, locale)}</h1>
          <a href={`mailto:${profile.email}`} className="self-start break-all text-[22px] text-accent underline underline-offset-[6px] hover:text-ink">
            {profile.email}
          </a>
        </div>
        <ContactForm locale={locale} />
      </div>
    </section>
  );
}
