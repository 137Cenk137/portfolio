export default function ProfilePhoto({ alt, initials }) {
  return (
    <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-surface">
      <div className="flex h-full w-full items-center justify-center" role="img" aria-label={alt}>
        <span className="text-7xl font-semibold tracking-tight text-line-3">{initials}</span>
      </div>
    </div>
  );
}
