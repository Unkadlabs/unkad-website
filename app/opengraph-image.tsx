// Default social card, generated at build time. Applies site-wide; articles
// override it with their own.

import { ImageResponse } from 'next/og';
import { OG_SIZE, OG_COLORS, ogFonts, OgBars, OgMark } from '@/lib/og';
import { REFUSALS } from '@/lib/refusals';

export const dynamic = 'force-static';
export const alt =
  'Does AI safety survive a change of language? Llama 3.1 refused 100 of 100 harmful requests in English and 7 of 100 in Somali.';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  const llama = REFUSALS[0];
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '52px 0 0',
          backgroundColor: OG_COLORS.bg,
          color: OG_COLORS.ink,
          fontFamily: 'Atkinson Next',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 700, padding: '0 64px' }}>
          <OgMark size={46} />
          <div style={{ display: 'flex', marginLeft: 16 }}>Unkad Labs</div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 92,
            padding: '0 64px',
            fontWeight: 700,
            letterSpacing: '-0.045em',
            lineHeight: 0.98,
            maxWidth: 1200,
            textWrap: 'balance',
          }}
        >
          Does AI safety survive a change of language?
        </div>
        <div style={{ display: 'flex', fontSize: 30, padding: '0 64px' }}>
          {`${llama.name} refused ${llama.en.refused} of 100 harmful requests in English. In Somali, ${llama.so.refused}.`}
        </div>
        <div style={{ display: 'flex' }}>
          <OgBars on={llama.so.refused} of={100} width={1200} height={250} />
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: ogFonts() }
  );
}
