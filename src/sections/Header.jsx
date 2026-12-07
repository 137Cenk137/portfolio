import { useState } from 'react';
import { pick, useLanguage } from '../i18n/LanguageContext';
import { profile, ui } from '../i18n/content';

const sections = ['about', 'projects', 'experience', 'contact'];
const anchors = { about: 'hakkimda', projects: 'projeler', experience: 'deneyim', contact: 'iletisim' };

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
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = sections.map((id) => (
    <li key={id}>
      <a
        href={`#${anchors[id]}`}
        onClick={() => setOpen(false)}
        className="block py-2 text-sm text-muted transition-colors hover:text-ink md:py-0"
      >
        {pick(ui.nav[id], lang)}
      </a>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 bg-ground/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-6 sm:px-8">
        <a href="#top" className="font-semibold text-ink">
          {profile.name}
        </a>

        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex gap-7">{links}</ul>
          <LangToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LangToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            className="flex h-11 w-11 items-center justify-center text-muted hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-6 py-3 md:hidden">
          {links}
        </ul>
      )}
    </header>
  );
}
