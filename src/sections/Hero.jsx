'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { pick, useLanguage } from '@/i18n/LanguageContext';
import { profile, ui } from '@/i18n/content';
import { localizedPath } from '@/lib/site';

const BenchScene = lazy(() => import('@/three/BenchScene'));

export default function Hero() {
  const { lang } = useLanguage();
  const t = (key) => pick(ui.hero[key], lang);
  const [before, accent, after] = t('tagline');
  const corners = [
    { href: localizedPath(lang, '/about'), key: 'about', pos: 'left-5 top-6 sm:left-8' },
    { href: localizedPath(lang, '/projects'), key: 'projects', pos: 'right-5 top-6 sm:right-8' },
    { href: localizedPath(lang, '/about'), key: 'experience', pos: 'bottom-8 left-5 sm:left-8' },
    { href: localizedPath(lang, '/contact'), key: 'contact', pos: 'bottom-8 right-5 sm:right-8' },
  ];

  const ref = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="top" className="relative flex h-[calc(100svh-3.5rem)] min-h-[620px] flex-col items-center overflow-hidden">
      <nav aria-label="Sections">
        {corners.map((corner) => (
          <Link
            key={corner.key}
            href={corner.href}
            className={`corner-link absolute z-10 pb-1 text-xl text-ink sm:text-[28px] ${corner.pos}`}
          >
            {pick(ui.nav[corner.key], lang)}
          </Link>
        ))}
      </nav>

      <div className="relative mt-20 min-h-0 w-full max-w-[1100px] flex-1 sm:mt-16">
        <Suspense fallback={null}>
          <BenchScene active={visible} />
        </Suspense>
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 pb-28 text-center sm:pb-24">
        <h1 className="text-[52px] font-semibold leading-none tracking-[-0.03em] sm:text-[88px] lg:text-[104px]">{profile.name}</h1>
        <p className="mt-4 max-w-[640px] text-lg text-body sm:text-[22px]">
          {before}
          <span className="text-accent">{accent}</span>
          {after}
        </p>
      </div>

      <a
        href="#intro"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[13px] text-muted hover:text-ink"
      >
        <svg viewBox="0 0 24 24" className="nudge h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
        <span className="hidden sm:inline">{t('explore')}</span>
      </a>
    </section>
  );
}
