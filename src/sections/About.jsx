'use client';

import Section from '@/components/site/Section';
import { pick, useLanguage } from '@/i18n/LanguageContext';
import { profile, ui } from '@/i18n/content';

export default function About() {
  const { lang } = useLanguage();
  const a = ui.about;

  const school = [pick(a.degree, lang), [pick(profile.university, lang), pick(profile.year, lang)].filter(Boolean).join(', ')]
    .filter(Boolean)
    .join(' — ');

  const facts = [
    { label: a.studying, value: school },
    { label: a.working, value: pick(a.workingValue, lang) },
    { label: a.learning, value: pick(a.learningValue, lang) },
    { label: a.location, value: pick(profile.city, lang) },
    { label: a.looking, value: pick(profile.lookingFor, lang), accent: true },
  ].filter((f) => f.value);

  return (
    <Section id="hakkimda" title={pick(a.title, lang)}>
      <div className="flex flex-wrap gap-16">
        <div className="flex min-w-0 flex-[3_1_480px] flex-col gap-[22px]">
          {a.paragraphs.map((p) => (
            <p key={p.en} className="text-lg leading-[1.75] text-body">
              {pick(p, lang)}
            </p>
          ))}
        </div>

        <dl className="min-w-0 flex-[2_1_300px] self-start rounded-lg bg-surface px-6 py-2">
          {facts.map((f, i) => (
            <div key={f.label.en} className={`flex flex-col gap-1 py-4 ${i < facts.length - 1 ? 'border-b border-line-2' : ''}`}>
              <dt className="text-[13px] text-muted">{pick(f.label, lang)}</dt>
              <dd className={f.accent ? 'text-accent' : ''}>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
