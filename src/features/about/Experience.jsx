import Section from '@/components/ui/Section';
import { pick } from '@/i18n/pick';
import { experiences } from '@/content/experience';
import { ui } from '@/content/ui';

export default function Experience({ locale }) {
  return (
    <Section id="deneyim" title={pick(ui.experience.title, locale)}>
      <ol className="border-b border-line-2">
        {experiences.map((job) => (
          <li key={job.title.en} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-line-2 py-6">
            <span className="flex-[0_0_180px] text-[15px] text-muted">{pick(job.date, locale)}</span>
            <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-1.5">
              <h3 className="text-lg font-semibold">{pick(job.title, locale)}</h3>
              <p className="leading-[1.7] text-muted">{pick(job.description, locale)}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-[820px] text-[15px] leading-[1.7] text-muted">{pick(ui.experience.tools, locale)}</p>
    </Section>
  );
}
