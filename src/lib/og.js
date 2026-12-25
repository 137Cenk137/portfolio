import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

async function loadFonts() {
  const [semibold, regular] = await Promise.all([
    readFile(join(process.cwd(), 'src/assets/fonts/IBMPlexSans-SemiBold.ttf')),
    readFile(join(process.cwd(), 'src/assets/fonts/IBMPlexSans-Regular.ttf')),
  ]);
  return [
    { name: 'IBM Plex Sans', data: semibold, style: 'normal', weight: 600 },
    { name: 'IBM Plex Sans', data: regular, style: 'normal', weight: 400 },
  ];
}

export async function createOgImage({ eyebrow, title, subtitle }) {
  const fonts = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#121212',
          color: '#edede8',
          padding: '72px',
          fontFamily: 'IBM Plex Sans',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#9ad7b0', letterSpacing: 2 }}>{eyebrow}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 600, lineHeight: 1.05 }}>{title}</div>
          <div style={{ display: 'flex', fontSize: 32, color: '#d6d6d0', lineHeight: 1.35, maxWidth: 980 }}>{subtitle}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#a3a39c' }}>kimdir.cenkkiran.com</div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
