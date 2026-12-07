// Drop a photo at src/assets/images/profile.(jpg|jpeg|png|webp) and it is picked up automatically.
const photos = import.meta.glob('../../assets/images/profile.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});
const photo = Object.values(photos)[0];

export default function ProfilePhoto({ alt, initials }) {
  return (
    <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-surface">
      {photo ? (
        <img src={photo} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center" role="img" aria-label={alt}>
          <span className="text-7xl font-semibold tracking-tight text-line-3">{initials}</span>
        </div>
      )}
    </div>
  );
}
