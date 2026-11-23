import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { siteUrl } from '@/lib/shared';

export const OG_SIZE = { width: 1200, height: 630 };

type Font = { name: string; data: ArrayBuffer; weight: 400 | 600 | 800; style: 'normal' };
let fonts: Promise<Font[]> | null = null;

/**
 * Poppins and Inter from Google Fonts, the site's own fonts. Images are made at build time, so this runs once.
 * shortcut: without network the images fall back to the built-in font, upgrade by vendoring the .ttf files
 */
function loadFonts() {
  const load = async (family: string, weight: Font['weight']): Promise<Font | null> => {
    try {
      const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`)).text();
      const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
      if (!url) return null;
      return { name: family, data: await (await fetch(url)).arrayBuffer(), weight, style: 'normal' };
    } catch {
      return null;
    }
  };
  fonts ??= Promise.all([load('Poppins', 800), load('Inter', 400), load('Inter', 600)]).then((list) => list.filter((font): font is Font => !!font));
  return fonts;
}

/** Guard's link preview card: the logo tile's blurples, the logo, a kicker, the title and a line of description */
export async function guardOgImage({ kicker, title, description }: { kicker: string; title: string; description?: string }) {
  const [logo, loaded] = await Promise.all([readFile(path.join(process.cwd(), 'public/brand/logo-tile.png')), loadFonts()]);
  const host = new URL(siteUrl).host;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#3c45d1', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
        <div style={{ position: 'absolute', right: 0, top: 0, width: 456, height: 140, background: '#5b5ed8', borderBottomLeftRadius: 44 }} />
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 576, height: 170, background: '#6468da', borderTopRightRadius: 44 }} />
        <div style={{ position: 'absolute', right: 0, bottom: 0, width: 624, height: 170, background: '#4a48d3' }} />

        <div style={{ display: 'flex', flexDirection: 'column', padding: '72px 80px', width: '100%', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser */}
            <img src={`data:image/png;base64,${logo.toString('base64')}`} width={84} height={84} style={{ borderRadius: 20 }} alt="" />
            <span style={{ fontSize: 40, fontWeight: 800, fontFamily: 'Poppins' }}>Guard</span>
          </div>
          <span style={{ marginTop: 56, fontSize: 28, color: '#c3c9ff', fontWeight: 600 }}>{kicker}</span>
          <span style={{ marginTop: 14, fontSize: title.length > 28 ? 64 : 80, fontWeight: 800, fontFamily: 'Poppins', lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>{title}</span>
          {description && (
            <span style={{ marginTop: 22, fontSize: 30, lineHeight: 1.35, color: 'rgba(255,255,255,0.82)', maxWidth: 960 }}>{description}</span>
          )}
          <span style={{ marginTop: 'auto', fontSize: 24, color: 'rgba(255,255,255,0.7)' }}>{host}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: loaded },
  );
}
