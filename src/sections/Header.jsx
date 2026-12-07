import ThemeToggle from '../components/site/ThemeToggle';
import { useLanguage } from '../i18n/LanguageContext';
import { profile } from '../i18n/content';

function LangToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center gap-1 text-[13px]" role="group" aria-label="Language">
      {['tr', 'en'].map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-muted" aria-hidden="true">·</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`min-h-11 px-1 uppercase ${lang === l ? 'font-semibold text-ink' : 'text-muted hover:text-ink'}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ground/85 backdrop-blur">
      <nav className="flex h-14 items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-[15px] font-semibold tracking-tight text-ink">
          {profile.name}
        </a>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
