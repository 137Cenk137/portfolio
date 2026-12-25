import { pick } from '@/i18n/pick';
import { ui } from '@/i18n/content';
import { createOgImage, ogContentType, ogSize } from '@/lib/og';
import { isLocale } from '@/lib/site';

export const alt = 'Cenk Kıran';
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }) {
  const { locale } = await params;
  const lang = isLocale(locale) ? locale : 'en';

  return createOgImage({
    eyebrow: lang === 'tr' ? 'Elektrik-Elektronik · Gömülü · Yazılım' : 'Electrical & Electronics · Embedded · Software',
    title: 'Cenk Kıran',
    subtitle: pick(ui.meta.homeDescription, lang),
  });
}
