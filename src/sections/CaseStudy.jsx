'use client';

import Link from 'next/link';
import { pick, useLanguage } from '@/i18n/LanguageContext';
import { ui } from '@/i18n/content';
import { localizedPath } from '@/lib/site';

const sections = ['overview', 'problem', 'architecture', 'implementation', 'challenges', 'decisions', 'results', 'learned'];

export default function CaseStudy({ project, study }) {
  const { lang } = useLanguage();
  const labels = ui.caseStudy;

  return (
    <article className="mx-auto flex max-w-[800px] flex-col gap-12 px-6 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-5">
        <Link href={localizedPath(lang, '/projects')} className="text-sm text-muted hover:text-ink">
          ← {pick(ui.projects.back, lang)}
        </Link>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{project.stack.join(' · ')}</p>
        <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[52px]">{pick(project.name, lang)}</h1>
        <p className="text-lg leading-[1.75] text-body">{pick(project.description, lang)}</p>
        {project.role && (
          <p className="text-[15px] text-muted">
            {pick(labels.role, lang)}: {pick(project.role, lang)}
          </p>
        )}
        <p className="text-sm leading-[1.7] text-muted">{pick(labels.draftNote, lang)}</p>
      </div>

      {sections.map((key) => (
        <section key={key} className="flex flex-col gap-3 border-t border-line pt-8">
          <h2 className="text-[22px] font-semibold tracking-[-0.01em]">{pick(labels[key], lang)}</h2>
          <p className="text-[17px] leading-[1.75] text-body">{pick(study[key], lang)}</p>
        </section>
      ))}

      <section className="flex flex-col gap-3 border-t border-line pt-8">
        <h2 className="text-[22px] font-semibold tracking-[-0.01em]">{pick(labels.stack, lang)}</h2>
        <p className="font-mono text-[14px] text-muted">{project.stack.join(' · ')}</p>
      </section>
    </article>
  );
}
