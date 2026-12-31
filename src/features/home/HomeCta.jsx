import Link from 'next/link';
import { pick } from '@/i18n/pick';
import { ui } from '@/content/ui';
import { localizedPath } from '@/lib/site';

export default function HomeCta({ locale }) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-6 px-6 py-20 sm:px-8">
        <h2 className="max-w-[720px] text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[40px]">
          {pick(ui.homeCta.title, locale)}
        </h2>
        <Link
          href={localizedPath(locale, '/contact')}
          className="inline-flex min-h-11 w-fit items-center rounded-full bg-ink px-6 text-[15px] font-medium text-ground transition-opacity hover:opacity-85"
        >
          {pick(ui.homeCta.action, locale)}
        </Link>
      </div>
    </section>
  );
}
