import { profile } from '../../i18n/content';

const links = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'CV', href: profile.cv },
].filter((l) => l.href);

/** Text links to GitHub / LinkedIn / CV; entries without a URL are skipped. */
export default function ProfileLinks({ className = '' }) {
  if (links.length === 0) return null;
  return (
    <span className={className}>
      {links.map((l, i) => (
        <span key={l.label}>
          {i > 0 && ' · '}
          <a href={l.href} target="_blank" rel="noreferrer" className="text-muted underline-offset-4 hover:text-ink hover:underline">
            {l.label}
          </a>
        </span>
      ))}
    </span>
  );
}
