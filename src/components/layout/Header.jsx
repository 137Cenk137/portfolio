'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { pick } from '@/i18n/pick';
import { profile } from '@/content/profile';
import { ui } from '@/content/ui';
import { localizedPath, switchLocalePath } from '@/lib/site';
import { toParisienne } from '@/lib/typography';

function LangToggle({ locale }) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 text-[13px]" role="group" aria-label="Language">
      {['tr', 'en'].map((code, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && (
            <span className="text-muted" aria-hidden="true">
              ·
            </span>
          )}
          <Link
            href={switchLocalePath(pathname, code)}
            hrefLang={code}
            aria-current={locale === code ? 'true' : undefined}
            className={`inline-flex min-h-11 items-center px-1 uppercase ${locale === code ? 'font-semibold text-ink' : 'text-muted hover:text-ink'}`}
          >
            {code}
          </Link>
        </span>
      ))}
    </div>
  );
}

export default function Header({ locale }) {
  const pathname = usePathname();
  const links = [
    { href: localizedPath(locale, '/about'), label: pick(ui.nav.about, locale) },
    { href: localizedPath(locale, '/projects'), label: pick(ui.nav.projects, locale) },
    { href: localizedPath(locale, '/services'), label: pick(ui.nav.services, locale) },
    { href: localizedPath(locale, '/contact'), label: pick(ui.nav.contact, locale) },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ground/85 backdrop-blur">
      <nav className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-1 sm:h-14 sm:flex-nowrap sm:px-8 sm:py-0">
        <Link href={localizedPath(locale)} className={`${toParisienne()} text-[22px] leading-none text-ink`}>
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
          <LangToggle locale={locale} />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
