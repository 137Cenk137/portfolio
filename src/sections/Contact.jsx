import ProfileLinks from '../components/site/ProfileLinks';
import { pick, useLanguage } from '../i18n/LanguageContext';
import { profile, ui } from '../i18n/content';

export default function Contact() {
  const { lang } = useLanguage();

  return (
    <footer id="iletisim" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-14 px-6 pb-10 pt-24 sm:px-8">
        <div className="flex max-w-[720px] flex-col gap-[18px]">
          <h2 className="text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[40px]">{pick(ui.contact.title, lang)}</h2>
          <a href={`mailto:${profile.email}`} className="self-start break-all text-[22px] text-accent underline underline-offset-[6px] hover:text-ink">
            {profile.email}
          </a>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-5 text-[13px] text-muted">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <ProfileLinks />
        </div>
      </div>
    </footer>
  );
}
