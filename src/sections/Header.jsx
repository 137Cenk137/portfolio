'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/site/ThemeToggle';
import { pick, useLanguage } from '@/i18n/LanguageContext';
import { profile, ui } from '@/i18n/content';
import { localizedPath, switchLocalePath } from '@/lib/site';

function LangToggle() {
  const { lang } = useLanguage();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 text-[13px]" role="group" aria-label="Language">
      {['tr', 'en'].map((locale, i) => (
        <span key={locale} className="flex items-center gap-1">
          {i > 0 && (
            <span className="text-muted" aria-hidden="true">
              ·
            </span>
          )}
          <Link
            href={switchLocalePath(pathname, locale)}
            hrefLang={locale}
            aria-current={lang === locale ? 'true' : undefined}
            className={`inline-flex min-h-11 items-center px-1 uppercase ${lang === locale ? 'font-semibold text-ink' : 'text-muted hover:text-ink'}`}
          >
            {locale}
          </Link>
        </span>
      ))}
    </div>
  );
}

export default function Header() {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const links = [
    { href: localizedPath(lang, '/about'), label: pick(ui.nav.about, lang) },
    { href: localizedPath(lang, '/projects'), label: pick(ui.nav.projects, lang) },
    { href: localizedPath(lang, '/contact'), label: pick(ui.nav.contact, lang) },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ground/85 backdrop-blur">
      <nav className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-1 sm:h-14 sm:flex-nowrap sm:px-8 sm:py-0">
        <Link href={localizedPath(lang)} className="text-[15px] font-semibold tracking-tight text-ink">
          {profile.name}
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-3 text-[13px] sm:gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href || pathname.startsWith(`${link.href}/`) ? 'text-ink' : 'text-muted hover:text-ink'}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <LangToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
