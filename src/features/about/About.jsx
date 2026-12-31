import Section from '@/components/ui/Section';
import { pick } from '@/i18n/pick';
import { profile } from '@/content/profile';
import { ui } from '@/content/ui';

export default function About({ locale }) {
  const a = ui.about;

  const school = [pick(a.degree, locale), [pick(profile.university, locale), pick(profile.year, locale)].filter(Boolean).join(', ')]
    .filter(Boolean)
    .join(' — ');

  const facts = [
    { label: a.studying, value: school },
    { label: a.gpa, value: profile.gpa },
    { label: a.working, value: pick(a.workingValue, locale) },
    { label: a.learning, value: pick(a.learningValue, locale) },
    { label: a.location, value: pick(profile.city, locale) },
    { label: a.looking, value: pick(profile.lookingFor, locale), accent: true },
  ].filter((f) => f.value);

  return (
    <Section id="hakkimda" title={pick(a.title, locale)}>
      <div className="flex flex-wrap gap-16">
        <div className="flex min-w-0 flex-[3_1_480px] flex-col gap-[22px]">
          {a.paragraphs.map((p) => (
            <p key={p.en} className="text-lg leading-[1.75] text-body">
              {pick(p, locale)}
            </p>
          ))}
        </div>

        <dl className="min-w-0 flex-[2_1_300px] self-start rounded-lg bg-surface px-6 py-2">
          {facts.map((f, i) => (
            <div key={f.label.en} className={`flex flex-col gap-1 py-4 ${i < facts.length - 1 ? 'border-b border-line-2' : ''}`}>
              <dt className="text-[13px] text-muted">{pick(f.label, locale)}</dt>
              <dd className={f.accent ? 'text-accent' : ''}>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
