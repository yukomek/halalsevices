import type { Lang } from '@/lib/nour-content';

const sealSubtitle: Record<Lang, string> = {
  es: 'ENTIDAD DE CERTIFICACIÓN',
  fr: 'ORGANISME DE CERTIFICATION',
  en: 'CERTIFICATION BODY',
};

export function HalalSeal({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  return (
    <div className={`halal-seal ${compact ? 'halal-seal-compact' : ''}`} aria-label="NOUR HALAL FOODS — حلال HALAL">
      <div className="halal-seal-emblem" aria-hidden="true">
        <svg viewBox="0 0 120 120" className="halal-seal-svg">
          <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.5" opacity="0.7" />
          <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="60" cy="60" r="39" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.65" />
        </svg>
        <div className="halal-seal-inner">
          <span className="halal-seal-arabic" lang="ar" dir="rtl">حلال</span>
          <span className="halal-seal-latin">HALAL</span>
        </div>
      </div>
      <div className="halal-seal-meta">
        <span className="halal-seal-brand">NOUR HALAL FOODS</span>
        <span className="halal-seal-sub">{sealSubtitle[lang]}</span>
      </div>
    </div>
  );
}