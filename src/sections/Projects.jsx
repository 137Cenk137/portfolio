'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { pick, useLanguage } from '@/i18n/LanguageContext';
import { profile, projects, ui } from '@/i18n/content';
import { localizedPath } from '@/lib/site';

const pad = (n) => String(n).padStart(2, '0');

function Reveal({ side, children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-side={side} className={`reveal w-full md:w-[72%] ${side === 'left' ? 'md:self-start' : 'md:self-end'} ${shown ? 'is-in' : ''}`}>
      {children}
    </div>
  );
}

function ProjectCard({ project, index, lang }) {
  const p = ui.projects;
  const planned = project.planned;
  const detailHref = project.caseStudy ? localizedPath(lang, `/projects/${project.slug}`) : null;

  return (
    <article
      className={`relative flex w-full flex-col gap-8 overflow-hidden rounded-3xl p-7 sm:p-10 md:flex-row md:items-stretch ${
        planned ? 'border-2 border-dashed border-line-3 text-ink' : 'text-white'
      }`}
      style={planned ? undefined : { backgroundColor: project.color }}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <ul className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag.en}
                className={`rounded-full px-3 py-1 text-xs ${planned ? 'border border-line-3 text-muted' : 'bg-white/12 text-white/85'}`}
              >
                {pick(tag, lang)}
              </li>
            ))}
          </ul>
          <span className={`font-mono text-sm ${planned ? 'text-muted' : 'text-white/60'}`}>{pad(index + 1)}</span>
        </div>

        <h3 className="mt-2 text-[34px] font-semibold leading-tight tracking-[-0.02em] sm:text-[44px]">{pick(project.name, lang)}</h3>
        <p className={`max-w-[560px] text-base leading-[1.7] sm:text-[17px] ${planned ? 'text-body' : 'text-white/85'}`}>
          {pick(project.description, lang)}
        </p>
        {project.role && (
          <p className={`text-[15px] ${planned ? 'text-muted' : 'text-white/65'}`}>
            {pick(p.role, lang)}: {pick(project.role, lang)}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-4">
          <p className={`font-mono text-[13px] ${planned ? 'text-muted' : 'text-white/60'}`}>{project.stack.join(' · ')}</p>
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-sm hover:bg-white/10"
              >
                {pick(p.code, lang)}
              </a>
            )}
            {detailHref && (
              <Link
                href={detailHref}
                className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-black hover:bg-white/90"
              >
                {pick(p.open, lang)} →
              </Link>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-black hover:bg-white/90"
              >
                {pick(p.open, lang)} →
              </a>
            )}
          </div>
        </div>
      </div>

      {project.image && (
        <div className="min-h-[220px] flex-1 overflow-hidden rounded-xl bg-black/20">
          <img src={project.image} alt="" className="h-full w-full object-cover" />
        </div>
      )}
    </article>
  );
}

export default function Projects({ featuredOnly = false, showHeading = true }) {
  const { lang } = useLanguage();
  const p = ui.projects;
  const items = featuredOnly ? projects.filter((project) => project.featured) : projects;

  return (
    <section id="projeler" className="scroll-mt-14 overflow-x-clip border-t border-line py-24">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-14 px-6 sm:px-8">
        {showHeading && (
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-[32px] font-semibold tracking-[-0.01em] sm:text-[40px]">
                {pick(featuredOnly ? p.selected : p.title, lang)}
              </h2>
              <p className="text-muted">{pick(featuredOnly ? p.selectedSubtitle : p.subtitle, lang)}</p>
            </div>
            <div className="flex items-center gap-4">
              {featuredOnly && (
                <Link href={localizedPath(lang, '/projects')} className="text-sm text-muted hover:text-ink">
                  {pick(p.viewAll, lang)}
                </Link>
              )}
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noreferrer" className="text-sm text-muted hover:text-ink">
                  {pick(p.allOnGithub, lang)}
                </a>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-8 md:gap-14">
          {items.map((project, i) => (
            <Reveal key={project.slug} side={i % 2 === 0 ? 'left' : 'right'}>
              <ProjectCard project={project} index={i} lang={lang} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
