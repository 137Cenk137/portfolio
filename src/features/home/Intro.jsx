import Link from 'next/link';
import ProfileLinks from '@/components/ui/ProfileLinks';
import ProfilePhoto from '@/components/ui/ProfilePhoto';
import { pick } from '@/i18n/pick';
import { proof } from '@/content/experience';
import { profile } from '@/content/profile';
import { ui } from '@/content/ui';
import { localizedPath } from '@/lib/site';

export default function Intro({ locale }) {
  const t = (key) => pick(ui.hero[key], locale);

  const facts = [pick(profile.city, locale), profile.age && `${profile.age} ${t('age')}`].filter(Boolean);
  const hasLinks = [profile.github, profile.linkedin, profile.cv].some(Boolean);
  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <section id="intro" className="scroll-mt-14 border-t border-line">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center gap-12 px-6 py-20 sm:px-8 md:gap-16 md:py-28">
        <div className="w-full max-w-[380px] flex-[1_1_300px]">
          <ProfilePhoto alt={t('photoAlt')} initials={initials} />
        </div>

        <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{t('roles')}</p>
          <h2 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[48px]">{t('hello')}</h2>
          <p className="text-[19px] leading-relaxed text-body sm:text-[21px]">{t('intro')}</p>
          <p className="text-[17px] leading-[1.7] text-muted">{t('focus')}</p>

          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href={localizedPath(locale, '/contact')}
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-[15px] font-medium text-ground transition-opacity hover:opacity-85"
            >
              {t('contact')}
            </Link>
            {profile.cv && (
              <a
                href={profile.cv}
                download
                className="inline-flex min-h-11 items-center rounded-full border border-line-3 px-6 text-[15px] font-medium text-ink transition-colors hover:border-muted"
              >
                {t('cv')}
              </a>
            )}
          </div>

          {(facts.length > 0 || hasLinks) && (
            <p className="text-sm text-muted">
              {facts.join(' · ')}
              {facts.length > 0 && hasLinks && ' · '}
              <ProfileLinks />
            </p>
          )}
        </div>
      </div>

      {proof.length > 0 && (
        <dl className="mx-auto grid max-w-[1080px] grid-cols-1 border-t border-line px-6 sm:grid-cols-3 sm:px-8">
          {proof.map((item, i) => (
            <div
              key={item.label.en}
              className={`flex flex-col gap-1 py-8 sm:px-8 ${i > 0 ? 'border-t border-line sm:border-l sm:border-t-0' : ''} ${i === 0 ? 'sm:pl-0' : ''}`}
            >
              <dd className="order-1 text-[40px] font-semibold leading-none tracking-tight">{item.value}</dd>
              <dt className="order-2 text-sm text-muted">{pick(item.label, locale)}</dt>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
