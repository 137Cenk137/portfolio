import Section from '../components/site/Section';
import { pick, useLanguage } from '../i18n/LanguageContext';
import { featuredProject as f, profile, projects, ui } from '../i18n/content';

export default function Projects() {
  const { lang } = useLanguage();
  const p = ui.projects;

  const action = profile.github ? (
    <a href={profile.github} target="_blank" rel="noreferrer" className="text-[15px] text-muted hover:text-ink">
      {pick(p.allOnGithub, lang)}
    </a>
  ) : null;

  return (
    <Section id="projeler" title={pick(p.title, lang)} action={action}>
      <div className="flex flex-col gap-5">
        <article className="flex flex-wrap gap-10 rounded-[10px] bg-surface p-6 sm:p-8">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
            <span className="text-[13px] text-accent">{pick(f.label, lang)}</span>
            <h3 className="text-[28px] font-semibold">{f.name}</h3>
            <p className="max-w-[640px] text-[17px] leading-[1.7] text-body">{pick(f.description, lang)}</p>
            <p className="text-[15px] leading-[1.7] text-muted">
              {pick(p.role, lang)}: {pick(f.role, lang)}
            </p>
            <p className="font-mono text-[13px] text-muted">{f.stack.join(' · ')}</p>
          </div>
        </article>

        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
          {projects.map((project) => (
            <article
              key={project.name.en}
              className={`flex flex-col gap-2.5 rounded-[10px] border p-6 ${
                project.planned ? 'border-dashed border-line-3' : 'border-line-2'
              }`}
            >
              <span className={`text-[13px] ${project.accent ? 'text-accent' : 'text-muted'}`}>{pick(project.label, lang)}</span>
              <h3 className="text-[19px] font-semibold">{pick(project.name, lang)}</h3>
              <p className="text-[15px] leading-[1.65] text-muted">{pick(project.description, lang)}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
