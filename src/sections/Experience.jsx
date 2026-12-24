'use client';

import Section from '@/components/site/Section';
import { pick, useLanguage } from '@/i18n/LanguageContext';
import { experiences, ui } from '@/i18n/content';

export default function Experience() {
  const { lang } = useLanguage();

  return (
    <Section id="deneyim" title={pick(ui.experience.title, lang)}>
      <ol className="border-b border-line-2">
        {experiences.map((job) => (
          <li key={job.title.en} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line-2 py-6">
            <span className="flex-[0_0_180px] text-[15px] text-muted">{pick(job.date, lang)}</span>
            <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-1.5">
              <h3 className="text-lg font-semibold">{pick(job.title, lang)}</h3>
              <p className="leading-[1.7] text-muted">{pick(job.description, lang)}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-[820px] text-[15px] leading-[1.7] text-muted">{pick(ui.experience.tools, lang)}</p>
    </Section>
  );
}
