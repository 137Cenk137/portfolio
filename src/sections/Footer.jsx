'use client';

import Link from 'next/link';
import ProfileLinks from '@/components/site/ProfileLinks';
import { useLanguage } from '@/i18n/LanguageContext';
import { credits, profile } from '@/i18n/content';
import { localizedPath } from '@/lib/site';

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-8 px-6 py-10 sm:px-8">
        <div className="flex flex-wrap justify-between gap-4 text-[13px] text-muted">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={localizedPath(lang, '/contact')} className="hover:text-ink">
              {profile.email}
            </Link>
            <ProfileLinks />
          </div>
        </div>
        {credits.length > 0 && (
          <p className="text-xs text-muted">
            3D model:{' '}
            {credits.map((c, i) => (
              <span key={c.url}>
                {i > 0 && ' · '}
                <a href={c.url} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-ink hover:underline">
                  “{c.title}”
                </a>{' '}
                {lang === 'tr' ? '—' : 'by'}{' '}
                <a href={c.authorUrl} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-ink hover:underline">
                  {c.author}
                </a>
                ,{' '}
                <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-ink hover:underline">
                  {c.license}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </footer>
  );
}
