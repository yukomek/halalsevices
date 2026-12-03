import type { Lang } from '@/lib/nour-content';

const sealSubtitle: Record<Lang, string> = {
  es: 'ENTIDAD DE CERTIFICACIÓN',
  fr: 'ORGANISME DE CERTIFICATION',
  en: 'CERTIFICATION BODY',
};

export function HalalSeal({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  return (
    <div className={`halal-seal ${compact ? 'halal-seal-compact' : ''}`} aria-label="NOUR HALAL FOODS — حلال HALAL">
      <div className="halal-seal-ring">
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