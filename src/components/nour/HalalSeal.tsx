import { useId } from 'react';
import type { Lang } from '@/lib/nour-content';

const sealTopText: Record<Lang, string> = {
  es: 'SERVICIOS DE CERTIFICACIÓN HALAL',
  fr: 'SERVICES DE CERTIFICATION HALAL',
  en: 'HALAL CERTIFICATION SERVICES',
};

/** Ornate scalloped seal inspired by an official certification stamp. */
function scallopedPath(cx: number, cy: number, rOuter: number, rInner: number, lobes: number): string {
  const pts: string[] = [];
  const steps = lobes * 2;
  for (let i = 0; i <= steps; i++) {
    const angle = (i * Math.PI * 2) / steps - Math.PI / 2;
    const r = i % 2 === 0 ? rOuter : rInner;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `${pts.join(' ')} Z`;
}

const OUTER_SCALLOP = scallopedPath(120, 120, 112, 102, 16);

export function HalalSeal({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const uid = useId().replace(/:/g, '');
  const topId = `seal-top-${uid}`;
  const bottomId = `seal-bottom-${uid}`;
  const size = compact ? 96 : 220;

  return (
    <div
      className={`halal-seal ${compact ? 'halal-seal-compact' : ''}`}
      role="img"
      aria-label="HALAL SERVICES — حلال HALAL"
    >
      <svg
        viewBox="0 0 240 240"
        width={size}
        height={size}
        className="halal-seal-stamp"
      >
        <defs>
          <path id={topId} d="M 46,120 A 74,74 0 1,1 194,120" fill="none" />
          <path id={bottomId} d="M 44,124 A 76,76 0 0,0 196,124" fill="none" />
        </defs>

        {/* Ornate scalloped outer edge */}
        <path
          d={OUTER_SCALLOP}
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Concentric stamp rings */}
        <circle cx="120" cy="120" r="92" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="120" cy="120" r="62" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="120" cy="120" r="57" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.7" />

        {/* Curved top legend */}
        <text
          fill="currentColor"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="1.6"
          fontFamily="var(--font-sans)"
        >
          <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
            {sealTopText[lang]}
          </textPath>
        </text>

        {/* Curved bottom brand name */}
        <text
          fill="currentColor"
          fontSize="12"
          fontWeight="700"
          letterSpacing="2.4"
          fontFamily="var(--font-sans)"
        >
          <textPath href={`#${bottomId}`} startOffset="50%" textAnchor="middle">
            HALAL SERVICES
          </textPath>
        </text>

        {/* Center Arabic calligraphy + HALAL */}
        <text
          x="120"
          y="114"
          textAnchor="middle"
          fill="var(--hero-text)"
          fontSize="44"
          fontWeight="700"
          fontFamily="'Amiri', serif"
          direction="rtl"
        >
          حلال
        </text>
        <text
          x="120"
          y="144"
          textAnchor="middle"
          fill="currentColor"
          fontSize="20"
          fontWeight="700"
          letterSpacing="3.5"
          fontFamily="var(--font-sans)"
        >
          HALAL
        </text>
      </svg>
    </div>
  );
}