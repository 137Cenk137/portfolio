import ProfileLinks from '../components/site/ProfileLinks';
import ProfilePhoto from '../components/site/ProfilePhoto';
import { pick, useLanguage } from '../i18n/LanguageContext';
import { profile, ui } from '../i18n/content';

export default function Hero() {
  const { lang } = useLanguage();
  const t = (key) => pick(ui.hero[key], lang);

  const facts = [profile.city, profile.age && `${profile.age} ${t('age')}`].filter(Boolean);
  const hasLinks = [profile.github, profile.linkedin, profile.cv].some(Boolean);
  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <section id="top" className="mx-auto flex max-w-[1080px] flex-wrap items-center gap-12 px-6 pb-24 pt-10 sm:px-8 md:gap-16 md:pt-14">
      <div className="w-full max-w-[420px] flex-[1_1_320px]">
        <ProfilePhoto alt={t('photoAlt')} initials={initials} />
      </div>

      <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-6">
        <h1 className="text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[56px]">{t('hello')}</h1>
        <p className="text-[19px] leading-relaxed text-body sm:text-[21px]">{t('intro')}</p>
        <p className="text-[17px] leading-[1.7] text-muted">{t('focus')}</p>

        <div className="mt-2 flex flex-wrap gap-3">
          <a
            href="#iletisim"
            className="inline-flex min-h-11 items-center rounded-md bg-ink px-[22px] text-[15px] font-medium text-ground transition-colors hover:bg-white"
          >
            {t('contact')}
          </a>
          {profile.cv && (
            <a
              href={profile.cv}
              download
              className="inline-flex min-h-11 items-center rounded-md border border-line-3 px-[22px] text-[15px] font-medium text-ink transition-colors hover:border-muted"
            >
              {t('cv')}
            </a>
          )}
        </div>

        <p className="text-sm text-muted">
          {facts.join(' · ')}
          {facts.length > 0 && hasLinks && ' · '}
          <ProfileLinks />
        </p>
      </div>
    </section>
  );
}
