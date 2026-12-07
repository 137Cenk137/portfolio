import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { pick, useLanguage } from '../i18n/LanguageContext';
import { profile, projects, ui } from '../i18n/content';

const QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)';
const subscribe = (cb) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const useScrollDriven = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches);

const pad = (n) => String(n).padStart(2, '0');

function ProjectCard({ project, index, lang }) {
  const p = ui.projects;
  const planned = project.planned;
  return (
    <article
      className={`relative flex w-[86vw] max-w-[880px] shrink-0 snap-center flex-col gap-8 overflow-hidden rounded-3xl p-7 sm:p-10 md:w-[72vw] md:flex-row md:items-stretch ${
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

export default function Projects() {
  const { lang } = useLanguage();
  const p = ui.projects;
  const scrollDriven = useScrollDriven();

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!scrollDriven) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      const total = section.offsetHeight - window.innerHeight;
      const top = section.getBoundingClientRect().top;
      setProgress(Math.min(1, Math.max(0, -top / Math.max(total, 1))));
      setDistance(Math.max(0, track.scrollWidth - track.clientWidth));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [scrollDriven]);

  const current = Math.round(progress * (projects.length - 1)) + 1;

  const header = (
    <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-end justify-between gap-6 px-6 sm:px-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-[32px] font-semibold tracking-[-0.01em] sm:text-[40px]">{pick(p.title, lang)}</h2>
        <p className="text-muted">{pick(p.subtitle, lang)}</p>
      </div>
      <div className="flex items-center gap-6 text-sm text-muted">
        {scrollDriven && (
          <span className="font-mono" aria-hidden="true">
            <span className="text-ink">{pad(current)}</span> / {pad(projects.length)}
          </span>
        )}
        {profile.github && (
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink">
            {pick(p.allOnGithub, lang)}
          </a>
        )}
      </div>
    </div>
  );

  const cards = projects.map((project, i) => <ProjectCard key={i} project={project} index={i} lang={lang} />);

  if (!scrollDriven) {
    return (
      <section id="projeler" className="scroll-mt-14 border-t border-line py-20">
        {header}
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 sm:px-8">{cards}</div>
      </section>
    );
  }

  return (
    <section
      id="projeler"
      ref={sectionRef}
      className="relative border-t border-line"
      style={{ height: `${projects.length * 70 + 60}vh` }}
    >
      <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] flex-col justify-center gap-10 overflow-hidden">
        {header}
        <div className="px-6 sm:px-8">
          <div
            ref={trackRef}
            className="flex gap-6 will-change-transform"
            style={{ transform: `translate3d(${-progress * distance}px, 0, 0)` }}
          >
            {cards}
          </div>
        </div>
      </div>
    </section>
  );
}
