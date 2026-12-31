import Image from 'next/image';
import Link from 'next/link';
import { pick } from '@/i18n/pick';
import { ui } from '@/content/ui';
import { localizedPath } from '@/lib/site';

const sections = ['overview', 'problem', 'architecture', 'implementation', 'challenges', 'decisions', 'results', 'learned'];

export default function CaseStudy({ locale, project, study }) {
  const labels = ui.caseStudy;

  return (
    <article className="mx-auto flex max-w-[800px] flex-col gap-12 px-6 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-5">
        <Link href={localizedPath(locale, '/projects')} className="text-sm text-muted hover:text-ink">
          ← {pick(ui.projects.back, locale)}
        </Link>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{project.stack.join(' · ')}</p>
        <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[52px]">{pick(project.name, locale)}</h1>
        <p className="text-lg leading-[1.75] text-body">{pick(project.description, locale)}</p>
        {project.role && (
          <p className="text-[15px] text-muted">
            {pick(labels.role, locale)}: {pick(project.role, locale)}
          </p>
        )}
      </div>

      {sections.map((key) => (
        <section key={key} className="flex flex-col gap-3 border-t border-line pt-8">
          <h2 className="text-[22px] font-semibold tracking-[-0.01em]">{pick(labels[key], locale)}</h2>
          <p className="text-[17px] leading-[1.75] text-body">{pick(study[key], locale)}</p>
          {key === 'architecture' && study.figures?.length > 0 && (
            <div className="mt-4 flex flex-col gap-8">
              <h3 className="text-[18px] font-semibold">{pick(labels.schematics, locale)}</h3>
              {study.figures.map((figure) => (
                <figure key={figure.src} className="flex flex-col gap-2">
                  <Image
                    src={figure.src}
                    alt={pick(figure.caption, locale)}
                    width={figure.width}
                    height={figure.height}
                    className="h-auto w-full rounded-lg bg-white"
                  />
                  <figcaption className="text-sm text-muted">{pick(figure.caption, locale)}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      ))}

      <section className="flex flex-col gap-3 border-t border-line pt-8">
        <h2 className="text-[22px] font-semibold tracking-[-0.01em]">{pick(labels.stack, locale)}</h2>
        <p className="font-mono text-[14px] text-muted">{project.stack.join(' · ')}</p>
      </section>
    </article>
  );
}
