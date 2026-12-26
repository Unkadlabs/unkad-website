
// Per-article social card, generated at build time. A research note shows its
// finding as bars (from lib/publications.ts); an essay lets the title carry it.

import { ImageResponse } from 'next/og';
import { getAllArticles, getArticle } from '@/lib/articles';
import { publications } from '@/lib/publications';
import { OG_SIZE, OG_COLORS, ogFonts, OgBars, OgMark } from '@/lib/og';

export const dynamic = 'force-static';
export const alt = 'Unkad Labs article';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

const WIDTH = 1056; // card width inside the padding

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  const figure = publications.find((p) => p.slug === slug)?.figure;
  const compact = (figure?.rows.length ?? 0) > 2;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '52px 72px 48px',
          backgroundColor: OG_COLORS.bg,
          color: OG_COLORS.ink,
          fontFamily: 'Atkinson Next',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, fontWeight: 700 }}>
          <OgMark size={42} />
          <div style={{ display: 'flex', marginLeft: 15 }}>Unkad Labs</div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: !figure ? 92 : compact || article.title.length > 55 ? 54 : 66,
            fontWeight: 700,
            letterSpacing: '-0.025em',
            lineHeight: 1.08,
            maxWidth: 1000,
            textWrap: 'balance',
          }}
        >
          {article.title}
        </div>
        {figure ? (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {figure.rows.map((r) => {
              return (
                <div
                  key={r.label}
                  style={{ display: 'flex', flexDirection: 'column', marginBottom: compact ? 9 : 16 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      fontSize: compact ? 20 : 24,
                      marginBottom: compact ? 4 : 8,
                    }}
                  >
                    <div style={{ display: 'flex' }}>{r.label}</div>
                    <div style={{ display: 'flex', fontWeight: 700, marginLeft: 12 }}>{r.value ?? `${r.on}`}</div>
                  </div>
                  <OgBars
                    on={r.on}
                    of={r.of}
                    width={WIDTH}
                    height={compact ? 34 : figure.rows.length === 1 ? 130 : 70}
                    bad={r.tone === 'bad'}
                  />
                </div>
              );
            })}
            <div style={{ display: 'flex', fontSize: 21, color: OG_COLORS.soft }}>{figure.unit}</div>
          </div>
        ) : (
          <div style={{ display: 'flex', fontSize: 28, color: OG_COLORS.soft }}>unkad.com</div>
        )}
      </div>
    ),
    { ...OG_SIZE, fonts: ogFonts() }
  );
}
