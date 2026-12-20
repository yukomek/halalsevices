import { useEffect, useState, type ReactNode, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import {
  ArrowRight, ArrowDown, Leaf, ShieldCheck, Globe2, ScanLine, Menu, X,
  MessageCircle, CheckCircle2, Building2, FileCheck2, Mail, Phone, MapPin, ClipboardCheck,
  Facebook, Instagram, Linkedin,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  copy, legalKeys, pagePath, slugs, whatsappUrl, type Block, type Lang, type PageKey,
} from '@/lib/nour-content';
import { publicContentOptions } from '@/lib/nour-query';
import { submitInquiry } from '@/lib/nour.functions';
import { inquirySchema } from '@/lib/nour-schemas';
import { CertificateVerifier } from './CertificateVerifier';
import { CertificationProcessInfographic, HomeProcessSummary } from './CertificationProcess';
import { CertificationAssistant } from './CertificationAssistant';
import { CertificationConditions } from './CertificationConditions';
import halalServicesLogo from '@/assets/halal-services-logo.png.asset.json';
import halalServicesBlueSeal from '@/assets/halal-services-certificacion-bordado.png.asset.json';
import inspectorHero from '@/assets/inspector-hero.jpg';
import inspectorAudit from '@/assets/inspector-audit.jpg';
import inspectorFacility from '@/assets/inspector-facility.jpg';
import halalAuditScopes from '@/assets/halal-audit-scopes.jpg';
import halalHero from '@/assets/halal-hero.jpg';
import halalButcherShop from '@/assets/halal-butcher-shop-v2.jpg';
import meatCollection from '@/assets/meat-collection.jpg';
import beefCuts from '@/assets/beef-cuts.jpg';
import lambCuts from '@/assets/lamb-cuts.jpg';
import chickenCuts from '@/assets/chicken-cuts.jpg';
import burgersMince from '@/assets/burgers-mince-sausages-nuggets.jpg';
import halalCertificationStamp from '@/assets/halal-services-certificacion-tampon-corregido.png.asset.json';
import certificationMeatInspection from '@/assets/certification-meat-inspection.jpeg.asset.json';

const certificationPhotos = [
  inspectorHero,
  halalHero,
  halalButcherShop,
  meatCollection,
  inspectorAudit,
  certificationMeatInspection.url,
  halalAuditScopes,
];

const serviceShowcasePhotos = [
  inspectorHero,
  inspectorFacility,
  inspectorAudit,
  halalAuditScopes,
];

const heroPhotos = [
  inspectorHero,
  inspectorFacility,
  inspectorAudit,
];

const serviceShowcaseIcons = [ScanLine, ShieldCheck, ClipboardCheck, FileCheck2];

const showcaseNavLabels: Record<Lang, { prev: string; next: string }> = {
  es: { prev: 'Anterior', next: 'Siguiente' },
  fr: { prev: 'Précédent', next: 'Suivant' },
  en: { prev: 'Previous', next: 'Next' },
};

const meatScopePhotos = [
  beefCuts,
  lambCuts,
  chickenCuts,
  burgersMince,
];

export function SiteLink({ lang, page, children, className }: { lang: Lang; page?: PageKey; children: ReactNode; className?: string }) {
  if (!page) return <Link to="/$lang" params={{ lang }} className={className}>{children}</Link>;
  return <Link to="/$lang/$slug" params={{ lang, slug: slugs[lang][page] }} className={className}>{children}</Link>;
}

export function Logo() {
  return (
    <div className="brand">
      <svg className="brand-symbol" viewBox="0 0 60 60" aria-hidden="true">
        <path d="M39 5C17 1 4 20 9 39c5 19 29 23 43 9C35 56 17 45 17 28 17 17 25 8 39 5Z" fill="currentColor" />
        <path d="M29 38c-2-15 8-23 24-25-1 14-8 24-22 26m-2 5 17-24" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div>
        <div className="brand-name">HALAL</div>
        <div className="brand-sub">SERVICES CERTIFICACIÓN</div>
      </div>
    </div>
  );
}

const navKeys: (PageKey | undefined)[] = [undefined, 'meat', 'certification', 'services', 'process', 'news', 'about', 'contact'];

export function Shell({ lang, page, children }: { lang: Lang; page?: PageKey; children: ReactNode }) {
  const t = copy[lang];
  const { data } = useSuspenseQuery(publicContentOptions);
  const [mobile, setMobile] = useState(false);
  const [cookies, setCookies] = useState(false);
  const [options, setOptions] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    setCookies(!localStorage.getItem('nour-cookie-consent'));
    setMobile(false);
  }, [lang, page]);

  function saveCookies(a: boolean, b: boolean) {
    localStorage.setItem('nour-cookie-consent', JSON.stringify({ essential: true, analytics: a, advertising: b, at: new Date().toISOString() }));
    setCookies(false);
  }

  const wa = whatsappUrl(data.settings.whatsapp, lang);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">{t.skip}</a>
      <div className="topbar">
        <div className="container-nour topbar-inner">
          <span>{t.topbarSlogan}</span>
          <div className="topbar-right">
            <div className="topbar-social">
              {socialProfiles.map((s) => (
                <a
                  key={s.key}
                  href={socialUrl(data.settings.socials, s.key, s.url)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  title={s.name}
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
            <div className="lang-select">
              {(['es', 'fr', 'en'] as Lang[]).map((l) => (
                <SiteLink key={l} lang={l} {...(page ? { page } : {})} className={l === lang ? 'selected' : ''}>
                  {l.toUpperCase()}
                </SiteLink>
              ))}
            </div>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container-nour header-inner">
          <SiteLink lang={lang}><Logo /></SiteLink>
          <nav className="main-nav">
            {navKeys.map((k, i) => (
              <SiteLink key={i} lang={lang} {...(k ? { page: k } : {})} className={page === k ? 'active' : ''}>
                {t.nav[i]}
              </SiteLink>
            ))}
          </nav>
          <div className="header-actions">
            <Button asChild variant="outline" className="header-verify">
              <SiteLink lang={lang} page="verify"><ShieldCheck size={14} />{t.verifyNav}</SiteLink>
            </Button>
            <Button asChild className="header-request">
              <SiteLink lang={lang} page="request">{t.requestCert}<ArrowRight /></SiteLink>
            </Button>
          </div>
          <Button className="mobile-menu" variant="ghost" size="icon" aria-label={mobile ? t.close : t.menu} onClick={() => setMobile(!mobile)}>
            {mobile ? <X /> : <Menu />}
          </Button>
        </div>
        {mobile && (
          <nav className="mobile-nav">
            {navKeys.map((k, i) => (
              <SiteLink key={i} lang={lang} {...(k ? { page: k } : {})}>{t.nav[i]}</SiteLink>
            ))}
            <SiteLink lang={lang} page="verify" className="font-semibold text-gold">{t.verifyNav}</SiteLink>
            <SiteLink lang={lang} page="request">{t.requestCert}</SiteLink>
          </nav>
        )}
      </header>

      <main id="main">{children}</main>

      <footer className="footer">
        <div className="container-nour">
          <div className="footer-grid">
            <div>
              <Logo />
              <p className="mt-6 max-w-64">{t.footerText}</p>
              <p className="mt-3 text-gold">{t.slogan}</p>
            </div>
            <div>
              <h3>{t.company}</h3>
              <div className="footer-links">
                {(['about', 'services', 'certification', 'meat', 'sectors', 'contact'] as PageKey[]).map((k) => (
                  <SiteLink key={k} lang={lang} page={k}>{t.titles[k]}</SiteLink>
                ))}
              </div>
            </div>
            <div>
              <h3>{t.resources}</h3>
              <div className="footer-links">
                {(['verify', 'halal', 'process', 'quality', 'faq', 'news'] as PageKey[]).map((k) => (
                  <SiteLink key={k} lang={lang} page={k}>{t.titles[k]}</SiteLink>
                ))}
              </div>
            </div>
            <div>
              <h3>{t.contactData}</h3>
              <a href={wa} target="_blank" rel="noreferrer"><Phone size={13} className="inline mr-2" />+34 606 862 041</a>
              {data.settings.email && <p><a href={`mailto:${data.settings.email}`}>{data.settings.email}</a></p>}
              {data.settings.address && <p>{data.settings.address}</p>}
              <div className="mt-4 footer-links">
                <SiteLink lang={lang} page="request">{t.requestCert}<ArrowRight size={13} className="inline ml-2" /></SiteLink>
                {Object.entries(data.settings.socials ?? {}).map(([name, url]) =>
                  typeof url === 'string' && url.startsWith('https://') ? (
                    <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>
                  ) : null
                )}
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} HALAL SERVICES. {t.rights}</p>
            <nav>
              {(['legal', 'privacy', 'cookies', 'terms', 'accessibility'] as PageKey[]).map((k) => (
                <SiteLink key={k} lang={lang} page={k}>{t.titles[k]}</SiteLink>
              ))}
              <Button variant="link" className="text-hero-muted h-auto p-0 text-xs" onClick={() => { setCookies(true); setOptions(true); }}>
                {t.configure}
              </Button>
            </nav>
          </div>
        </div>
      </footer>

      <Button asChild className="floating-wa" size="icon">
        <a href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a>
      </Button>

      {cookies && (
        <section className="cookie-panel" aria-label={t.titles.cookies}>
          <h3 className="font-semibold text-sm mb-2">{t.titles.cookies}</h3>
          <p>{t.cookieText} <SiteLink lang={lang} page="cookies" className="underline">{t.cookieMore}</SiteLink></p>
          {options && (
            <div className="cookie-options">
              <label><input type="checkbox" checked disabled /> {t.essentials}</label>
              <label><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> {t.analytics}</label>
              <label><input type="checkbox" checked={advertising} onChange={(e) => setAdvertising(e.target.checked)} /> {t.advertising}</label>
            </div>
          )}
          <div className="cookie-actions">
            <Button onClick={() => saveCookies(true, true)}>{t.accept}</Button>
            <Button variant="outline" onClick={() => saveCookies(false, false)}>{t.reject}</Button>
            <Button variant="ghost" onClick={() => (options ? saveCookies(analytics, advertising) : setOptions(true))}>
              {options ? t.save : t.configure}
            </Button>
          </div>
        </section>
      )}
    </>
  );
}

const trustIcons = [ShieldCheck, ClipboardCheck, ScanLine, Globe2];
const serviceIcons = [ScanLine, ShieldCheck, ClipboardCheck, FileCheck2];

const socialProfiles = [
  { key: 'facebook', name: 'Facebook', icon: Facebook, url: 'https://www.facebook.com/halalservices' },
  { key: 'instagram', name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/halalservices' },
  { key: 'linkedin', name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/company/halal-services' },
];

function socialUrl(socials: unknown, key: string, fallback: string) {
  if (socials && typeof socials === 'object') {
    const value = (socials as Record<string, unknown>)[key];
    if (typeof value === 'string' && value.startsWith('http')) return value;
  }
  return fallback;
}

export function Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [activeService, setActiveService] = useState(0);
  const [servicePaused, setServicePaused] = useState(false);
  const [activeHero, setActiveHero] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useEffect(() => {
    if (servicePaused || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveService((v) => (v + 1) % t.serviceCards.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [servicePaused, t.serviceCards.length]);

  useEffect(() => {
    if (heroPaused || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActiveHero((v) => (v + 1) % heroPhotos.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [heroPaused]);

  return (
    <Shell lang={lang}>
      <section className="home-hero-split">
        <div className="container-nour hero-split-grid fade-in">
          <div className="hero-split-copy">
            <div className="hero-seal-row">
              <img className="hero-seal-logo" src={halalServicesBlueSeal.url} alt="HALAL SERVICES CERTIFICACIÓN — حلال" width={1254} height={1254} />
            </div>
            <div className="eyebrow text-gold mt-5">HALAL SERVICES · {t.eyebrow}</div>
            <h1>{t.heroTitle[0]} <em>{t.heroTitle[1]}</em></h1>
            <p className="hero-mission">{lang === 'es' ? 'Supervisar es nuestra misión' : lang === 'fr' ? 'Superviser est notre mission' : 'Supervision is our mission'}</p>
            <p>{t.heroText}</p>
            <div className="hero-actions">
              <Button asChild variant="gold" size="lg"><SiteLink lang={lang} page="request">{t.requestCert}<ArrowRight /></SiteLink></Button>
              <Button asChild variant="secondary" size="lg"><SiteLink lang={lang} page="verify"><ShieldCheck size={16} />{t.verifyNav}</SiteLink></Button>
            </div>
          </div>
          <div
            className="hero-split-media"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
          >
            {heroPhotos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={t.titles.services}
                width={1312}
                height={1199}
                className={`hero-split-photo${i === activeHero ? ' is-active' : ''}`}
                fetchPriority={i === 0 ? 'high' : 'auto'}
              />
            ))}
            <div className="hero-split-dots">
              {heroPhotos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={`hero-split-dot${i === activeHero ? ' is-active' : ''}`}
                  aria-label={`${i + 1} / ${heroPhotos.length}`}
                  aria-pressed={i === activeHero}
                  onClick={() => setActiveHero(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        <div className="container-nour trust-inner">
          {t.promises.map((s, i) => {
            const Icon = trustIcons[i] ?? ShieldCheck;
            return <div className="trust-item" key={s}><Icon /><span>{s}</span></div>;
          })}
        </div>
      </div>

      <section id="introduction" className="section">
        <div className="container-nour intro-layout">
          <div><span className="eyebrow text-olive">{t.introTag}</span><h2>{t.introTitle}</h2></div>
          <div className="intro-copy">
            <p>{t.intro}</p>
            <SiteLink lang={lang} page="about" className="text-link">{t.more}<ArrowRight size={16} /></SiteLink>
          </div>
        </div>
      </section>

      <section className="section product-band">
        <div className="container-nour">
          <div className="section-heading">
            <div>
              <span className="eyebrow text-olive">{t.servicesTag}</span>
              <h2>{t.servicesTitle}</h2>
              <p className="mt-3">{t.servicesText}</p>
            </div>
            <SiteLink lang={lang} page="services" className="text-link">{t.ourServices}<ArrowRight size={16} /></SiteLink>
          </div>
          <div
            className="service-dynamic-grid"
            onMouseEnter={() => setServicePaused(true)}
            onMouseLeave={() => setServicePaused(false)}
            onFocusCapture={() => setServicePaused(true)}
            onBlurCapture={() => setServicePaused(false)}
          >
            {t.serviceCards.map((c, i) => {
              const Icon = serviceIcons[i] ?? ShieldCheck;
              const isActive = i === activeService;
              return (
                <article
                  key={c.title}
                  className={`service-dynamic-card ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveService(i)}
                  onClick={() => setActiveService(i)}
                >
                  <span className="service-dynamic-bar" aria-hidden="true" />
                  <div className="service-dynamic-head">
                    <span className="service-dynamic-num">0{i + 1}</span>
                    <span className="service-dynamic-icon" aria-hidden="true"><Icon size={20} /></span>
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <SiteLink lang={lang} page="services" className="service-dynamic-link">
                    {t.requestInfo}<ArrowRight size={15} />
                  </SiteLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section halal-band">
        <div className="container-nour halal-layout">
          <div className="halal-symbol">
            <img className="halal-band-photo" src={halalCertificationStamp.url} alt="Sello de HALAL SERVICES CERTIFICACIÓN" width={1254} height={1254} loading="lazy" />
          </div>
          <div className="halal-copy">
            <span className="eyebrow text-gold">{t.valueTag}</span>
            <h2>{t.valueTitle}</h2>
            <p className="mt-5">{t.valueText}</p>
            <div className="value-grid">
              {t.valuePoints.map((v, i) => (
                <article className="value-card" key={v.title}>
                  <span className="value-num">0{i + 1}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              ))}
            </div>
            <Button asChild variant="hero" className="mt-6">
              <SiteLink lang={lang} page="meat">{t.meatButton}<ArrowRight /></SiteLink>
            </Button>
            <p className="cert-note">{t.scopeNote}</p>
          </div>
        </div>
      </section>

      <HomeProcessSummary lang={lang} />

      <CTA lang={lang} />

      <section className="section">
        <div className="container-nour">
          <span className="eyebrow text-olive">{t.resources}</span>
          <h2>{t.newsTitle}</h2>
          <GuideLinks lang={lang} />
          <Newsletter lang={lang} />
        </div>
      </section>
    </Shell>
  );
}

export function CTA({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <section className="cta-band">
      <div className="container-nour cta-inner">
        <div>
          <h2>{t.ctaTitle}</h2>
          <p className="text-base text-muted-foreground mt-3">{t.ctaText}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg"><SiteLink lang={lang} page="request">{t.requestCert}<ArrowRight /></SiteLink></Button>
          <Button asChild variant="outline" size="lg"><SiteLink lang={lang} page="contact">{t.specialist}</SiteLink></Button>
        </div>
      </div>
    </section>
  );
}

function GuideLinks({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <div className="news-guides">
      {(['certification', 'meat', 'process'] as PageKey[]).map((k, i) => (
        <article className="news-guide" key={k}>
          <span className="text-xs text-olive">0{i + 1} / {t.guide}</span>
          <h3 className="mt-3">{t.titles[k]}</h3>
          <SiteLink lang={lang} page={k} className="text-link">{t.read}<ArrowRight size={15} /></SiteLink>
        </article>
      ))}
    </div>
  );
}

function Newsletter({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const send = useServerFn(submitInquiry);
  const [status, setStatus] = useState('');
  const [start] = useState(Date.now());

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus('loading');
    try {
      await send({
        data: {
          name: 'Newsletter', email: String(f.get('email')), kind: 'subscription', language: lang,
          company: '', phone: '', country: '', subject: '', message: 'Newsletter subscription',
          address: '', activity: '', certType: '', products: '', workers: '', description: '',
          consent: true, website: String(f.get('website') ?? ''), startedAt: start,
        },
      });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="newsletter">
      <div><h3 className="font-display text-3xl">{t.subscribe}</h3><p>{t.subscribeText}</p></div>
      {status === 'sent' ? (
        <p role="status">{t.sent}</p>
      ) : (
        <form onSubmit={submit}>
          <div className="newsletter-input">
            <input aria-label={t.email} name="email" placeholder={t.email} type="email" required maxLength={255} />
            <Button size="icon" aria-label={t.subscribe} disabled={status === 'loading'}><ArrowRight /></Button>
          </div>
          <label><input type="checkbox" required />{t.consent} <SiteLink lang={lang} page="privacy" className="underline">↗</SiteLink></label>
          <input name="website" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {status === 'error' && <p role="alert">{t.error}</p>}
        </form>
      )}
    </div>
  );
}

function BlockGrid({ blocks, action, images }: { blocks: Block[]; action?: ReactNode; images?: string[] }) {
  return (
    <div className="editorial-grid">
      {blocks.map((b, i) => (
        <article key={b.title}>
          {images?.[i] && (
            <img src={images[i]} alt={b.title} className="editorial-photo" loading="lazy" />
          )}
          <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
          <h2>{b.title}</h2>
          <p>{b.text}</p>
          {b.items && (
            <ul className="mt-4 space-y-2 text-base text-muted-foreground list-disc pl-5">
              {b.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          {action}
        </article>
      ))}
    </div>
  );
}

function DynamicServicesShowcase({ lang, blocks }: { lang: Lang; blocks: Block[] }) {
  const [active, setActive] = useState(0);
  const t = copy[lang];
  const nav = showcaseNavLabels[lang];
  const current = blocks[active] ?? blocks[0];
  if (!current) return null;
  const ActiveIcon = serviceShowcaseIcons[active] ?? ShieldCheck;
  const photo = serviceShowcasePhotos[active] ?? inspectorHero;

  return (
    <div className="services-showcase">
      <div className="services-showcase-rail" role="tablist" aria-label={t.titles.services}>
        {blocks.map((b, i) => {
          const Icon = serviceShowcaseIcons[i] ?? ShieldCheck;
          const isActive = i === active;
          return (
            <button
              key={b.title}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`services-rail-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="services-rail-bar" aria-hidden="true" />
              <span className="services-rail-icon" aria-hidden="true"><Icon size={20} /></span>
              <span className="services-rail-copy">
                <span className="services-rail-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="services-rail-title">{b.title}</span>
              </span>
              <ArrowRight size={16} className="services-rail-arrow" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <article key={current.title} className="services-showcase-stage" role="tabpanel">
        <div className="services-stage-media">
          <img src={photo} alt={current.title} loading="lazy" />
          <div className="services-stage-overlay" />
          <div className="services-stage-badge">
            <ActiveIcon size={16} aria-hidden="true" />
            <span>{String(active + 1).padStart(2, '0')} / {String(blocks.length).padStart(2, '0')}</span>
          </div>
        </div>

        <div className="services-stage-body">
          <h2>{current.title}</h2>
          <p className="services-stage-lead">{current.text}</p>

          {current.items && (
            <ul className="services-stage-items">
              {current.items.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} className="services-item-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="services-stage-footer">
            <Button asChild size="lg">
              <SiteLink lang={lang} page="request">
                {t.requestInfo}
                <ArrowRight size={16} />
              </SiteLink>
            </Button>
            <div className="services-stage-nav">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActive((prev) => (prev - 1 + blocks.length) % blocks.length)}
              >
                {nav.prev}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActive((prev) => (prev + 1) % blocks.length)}
              >
                {nav.next}
              </Button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

const aboutSectionIcons = [Building2, ShieldCheck, Globe2, Leaf, ClipboardCheck] as const;

function DynamicAboutSection({ lang, blocks }: { lang: Lang; blocks: Block[] }) {
  const [active, setActive] = useState(0);
  const t = copy[lang];
  const nav = showcaseNavLabels[lang];
  const current = blocks[active] ?? blocks[0];
  if (!current) return null;
  const ActiveIcon = aboutSectionIcons[active] ?? Building2;

  return (
    <div className="about-dynamic">
      <div className="about-tabs" role="tablist" aria-label={t.titles.about}>
        {blocks.map((b, i) => {
          const Icon = aboutSectionIcons[i] ?? Building2;
          const isActive = i === active;
          return (
            <button
              key={b.title}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`about-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="about-tab-top">
                <span className="about-tab-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="about-tab-icon" aria-hidden="true"><Icon size={18} /></span>
              </span>
              <span className="about-tab-title">{b.title}</span>
            </button>
          );
        })}
      </div>

      <article className="about-stage" role="tabpanel" key={current.title}>
        <div className="about-stage-main">
          <div className="about-stage-meta">
            <span className="about-stage-badge">
              <ActiveIcon size={17} aria-hidden="true" />
              <span>{String(active + 1).padStart(2, '0')} / {String(blocks.length).padStart(2, '0')}</span>
            </span>
            <div className="about-progress" aria-hidden="true">
              <span style={{ width: `${((active + 1) / blocks.length) * 100}%` }} />
            </div>
          </div>

          <h2 className="about-stage-title">{current.title}</h2>
          <p className="about-stage-text">{current.text}</p>

          {current.items && current.items.length > 0 && (
            <ul className="about-values-grid">
              {current.items.map((item) => (
                <li key={item} className="about-value-pill">
                  <CheckCircle2 size={17} className="about-value-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="about-stage-footer">
            <Button asChild size="lg">
              <SiteLink lang={lang} page="contact">
                {t.titles.contact}
                <ArrowRight size={16} />
              </SiteLink>
            </Button>
            <div className="services-stage-nav">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActive((prev) => (prev - 1 + blocks.length) % blocks.length)}
              >
                {nav.prev}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setActive((prev) => (prev + 1) % blocks.length)}
              >
                {nav.next}
              </Button>
            </div>
          </div>
        </div>

        <aside className="about-stage-aside" aria-hidden="true">
          <img
            src={halalServicesLogo.url}
            alt=""
            className="about-stage-logo"
            loading="lazy"
          />
          <div className="about-stage-dots">
            {blocks.map((b, i) => (
              <span key={b.title} className={`about-stage-dot ${i === active ? 'is-active' : ''}`} />
            ))}
          </div>
        </aside>
      </article>
    </div>
  );
}

export function Page({ lang, page }: { lang: Lang; page: PageKey }) {
  const t = copy[lang];
  const heading = t.headings[page] ?? t.titles[page];
  const intro = t.intros[page] ?? t.slogan;
  const isLegal = legalKeys.includes(page);

  return (
    <Shell lang={lang} page={page}>
      <section className="page-heading">
        <div className="container-nour page-heading-inner">
          <div className="page-heading-copy">
            <span className="eyebrow text-gold">HALAL SERVICES</span>
            <h1>{heading}</h1>
            <p>{intro}</p>
          </div>
          {page === 'certification' && (
            <img
              src={halalCertificationStamp.url}
              alt="HALAL SERVICES"
              width={1024}
              height={1024}
              className="page-heading-stamp-photo"
              fetchPriority="high"
            />
          )}
        </div>
      </section>

      <section className={page === 'process' ? 'section section-flush' : 'section'}>
        {page === 'process' && (
          <img src={inspectorAudit} alt={t.titles.process} width={1312} height={1199} className="process-hero-photo" loading="lazy" />
        )}
        <div className="container-nour">
          {page === 'services' && (
            <DynamicServicesShowcase lang={lang} blocks={t.serviceGroups} />
          )}
          {page === 'certification' && (
            <>
              <BlockGrid blocks={t.pages.certification ?? []} images={certificationPhotos} />
              <div className="mt-14">
                <h2 className="font-display text-4xl mb-8">{t.certProcessTitle}</h2>
                <CertificationProcessInfographic lang={lang} showPhoto={false} showNote={false} />
              </div>
              <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t pt-7">
                <div className="flex gap-4 text-base text-muted-foreground max-w-2xl"><FileCheck2 className="text-olive shrink-0" />{t.scopeNote}</div>
                <Button asChild size="lg"><SiteLink lang={lang} page="request">{t.requestCert}<ArrowRight /></SiteLink></Button>
              </div>
            </>
          )}
          {page === 'meat' && (
            <>
              <div>
                <h2 className="font-display text-4xl mb-8">{t.meatScopesTitle}</h2>
                <div className="sector-grid">
                  {t.meatScopes.map((m, i) => (
                    <article key={m.title} className="sector">
                      {meatScopePhotos[i] && (
                        <img src={meatScopePhotos[i]} alt={m.title} className="sector-photo" loading="lazy" />
                      )}
                      <h2>{m.title}</h2>
                      <p className="mt-3">{m.text}</p>
                    </article>
                  ))}
                </div>
              </div>
              <div className="mt-14">
                <BlockGrid blocks={t.pages.meat ?? []} />
              </div>
              <p className="mt-10 text-base text-muted-foreground">{t.scopeNote}</p>
            </>
          )}
          {page === 'sectors' && (
            <div className="sector-grid">
              {t.sectorCards.map((s) => (
                <article key={s.title} className="sector">
                  <Building2 />
                  <h2>{s.title}</h2>
                  <p className="mt-3">{s.text}</p>
                  <SiteLink lang={lang} page="request" className="text-link">{t.requestInfo}<ArrowRight size={15} /></SiteLink>
                </article>
              ))}
            </div>
          )}
          {page === 'process' && (
            <>
              <div className="mt-16">
                <CertificationConditions lang={lang} />
              </div>
              <div className="mt-16">
                <CertificationAssistant lang={lang} />
              </div>
            </>
          )}
          {page === 'verify' && (
            <>
              <CertificateVerifier lang={lang} />
              <div className="mt-14">
                <CertificationAssistant lang={lang} />
              </div>
            </>
          )}
          {page === 'about' && (
            <DynamicAboutSection lang={lang} blocks={t.pages.about ?? []} />
          )}
          {(page === 'halal' || page === 'quality') && (
            <>
              <BlockGrid blocks={t.pages[page] ?? []} />
              {page === 'halal' && <div className="mt-14"><FAQ lang={lang} /></div>}
            </>
          )}
          {page === 'faq' && <FAQ lang={lang} />}
          {page === 'news' && <News lang={lang} />}
          {(page === 'contact' || page === 'request') && <ContactForm lang={lang} certification={page === 'request'} />}
          {isLegal && <Legal lang={lang} page={page} />}
        </div>
      </section>

      {page !== 'contact' && page !== 'request' && !isLegal && <CTA lang={lang} />}
    </Shell>
  );
}

export function FAQ({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <div className="faq-list">
      {t.faqQ.map((q, i) => (
        <details key={q}><summary>{q}</summary><p>{t.faqA[i]}</p></details>
      ))}
    </div>
  );
}

function translated(value: unknown, lang: Lang): { name: string; description: string; body: string } {
  if (value && typeof value === 'object' && lang in value) {
    const v = (value as Record<string, unknown>)[lang];
    if (v && typeof v === 'object') {
      const o = v as Record<string, unknown>;
      return {
        name: typeof o['name'] === 'string' ? o['name'] : '',
        description: typeof o['description'] === 'string' ? o['description'] : '',
        body: typeof o['body'] === 'string' ? o['body'] : '',
      };
    }
  }
  return { name: '', description: '', body: '' };
}

function News({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const { data } = useSuspenseQuery(publicContentOptions);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const categories = Array.from(new Set(data.articles.map((a) => a.category)));
  const list = data.articles.filter(
    (a) => (!category || a.category === category) && translated(a.translations, lang).name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h2 className="font-display text-3xl mb-6">{t.newsTitle}</h2>
      <div className="catalog-toolbar">
        <input placeholder={t.search} aria-label={t.search} value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label={t.all} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">{t.all}</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      {list.length > 0 ? (
        <div className="news-guides">
          {list.map((a) => {
            const tx = translated(a.translations, lang);
            return tx.name ? (
              <article className="news-guide" key={a.id}>
                <h3>{tx.name}</h3>
                <p>{tx.description}</p>
                <Link to="/$lang/actualidad/$id" params={{ lang, id: a.slug }} className="text-link">{t.read}<ArrowRight size={16} /></Link>
              </article>
            ) : null;
          })}
        </div>
      ) : (
        <GuideLinks lang={lang} />
      )}
      <Newsletter lang={lang} />
    </>
  );
}

function ContactForm({ lang, certification }: { lang: Lang; certification: boolean }) {
  const t = copy[lang];
  const { data } = useSuspenseQuery(publicContentOptions);
  const send = useServerFn(submitInquiry);
  const [status, setStatus] = useState('');
  const [start] = useState(Date.now());

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? '');
    const values = {
      name: text('name'), email: text('email'), company: text('company'), phone: text('phone'),
      country: text('country'), subject: text('subject'), message: text('message') || text('description'),
      address: text('address'), activity: text('activity'), certType: text('certType'),
      products: text('products'), workers: text('workers'), description: text('description'),
      consent: f.get('consent') === 'on', website: text('website'), startedAt: start,
      kind: certification ? ('certification' as const) : ('contact' as const), language: lang,
    };
    const parsed = inquirySchema.safeParse(values);
    if (!parsed.success) { setStatus('error'); return; }
    setStatus('loading');
    try {
      await send({ data: parsed.data });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="form-layout">
      {status === 'sent' ? (
        <div className="success-state" role="status">
          <CheckCircle2 className="text-olive mb-4" />
          <h2>{certification ? t.certSent : t.sent}</h2>
        </div>
      ) : (
        <form onSubmit={submit} className="nour-form">
          <label>{certification ? t.labels.contactPerson : t.labels.name}<input name="name" required maxLength={100} /></label>
          <label>{t.labels.company}<input name="company" required={certification} maxLength={150} /></label>
          <label>{t.labels.email}<input name="email" type="email" required maxLength={255} /></label>
          <label>{t.labels.phone}<input name="phone" type="tel" maxLength={30} /></label>
          <label>{t.labels.country}<input name="country" required={certification} maxLength={100} /></label>
          {certification ? (
            <>
              <label>{t.labels.address}<input name="address" maxLength={300} /></label>
              <label>{t.labels.activity}<select name="activity">{t.activities.map((a) => <option key={a}>{a}</option>)}</select></label>
              <label>{t.labels.certType}<select name="certType">{t.certTypes.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label>{t.labels.products}<input name="products" required maxLength={500} /></label>
              <label>{t.labels.workers}<input name="workers" maxLength={30} /></label>
              <label className="form-full">{t.labels.description}<textarea name="description" required minLength={5} maxLength={2000} /></label>
              <label className="form-full">{t.labels.extra}<textarea name="message" maxLength={3000} /></label>
            </>
          ) : (
            <>
              <label>{t.labels.subject}<select name="subject">{t.reasons.map((r) => <option key={r}>{r}</option>)}</select></label>
              <label className="form-full">{t.labels.message}<textarea name="message" required minLength={5} maxLength={3000} /></label>
            </>
          )}
          <label className="form-full consent-row">
            <input type="checkbox" name="consent" required />{t.consent}
            <SiteLink lang={lang} page="privacy" className="underline">↗</SiteLink>
          </label>
          <input name="website" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="form-full">
            <Button type="submit" size="lg" disabled={status === 'loading'}>
              {status === 'loading' ? '…' : certification ? t.submitCert : t.submitContact}<ArrowRight />
            </Button>
            {status === 'error' && <p className="text-destructive mt-3" role="alert">{t.error}</p>}
          </div>
        </form>
      )}
      <aside>
        <h2 className="mb-6">{t.contactData}</h2>
        <a className="text-link wa-link" href={whatsappUrl(data.settings.whatsapp, lang)} target="_blank" rel="noreferrer"><Phone size={18} />+34 606 862 041</a>
        {data.settings.email && <p className="mt-5"><Mail size={16} className="inline mr-2" /><a href={`mailto:${data.settings.email}`}>{data.settings.email}</a></p>}
        <p className="mt-5"><MapPin size={16} className="inline mr-2" />{data.settings.address || t.location}</p>
        {data.settings.hours && <p>{data.settings.hours}</p>}
        <Button asChild variant="outline" className="mt-7 wa-button">
          <a href={whatsappUrl(data.settings.whatsapp, lang)} target="_blank" rel="noreferrer"><MessageCircle />{t.consult}</a>
        </Button>
      </aside>
    </div>
  );
}

function Legal({ lang, page }: { lang: Lang; page: PageKey }) {
  const t = copy[lang];
  const { data } = useSuspenseQuery(publicContentOptions);
  const legalTexts = {
    es: {
      privacy: 'Los datos facilitados en los formularios se utilizarán para atender consultas, gestionar solicitudes de certificación y, con consentimiento, gestionar la suscripción. Puedes solicitar acceso, rectificación, supresión, oposición, limitación o portabilidad a través del contacto corporativo. Los plazos de conservación y datos del responsable deben completarse antes de publicar.',
      terms: 'El contenido tiene finalidad informativa. El alcance, las condiciones y los requisitos de cualquier servicio de inspección o certificación se confirmarán por escrito antes de su contratación.',
      accessibility: 'Facilitamos el acceso mediante navegación por teclado, etiquetas de formulario, contraste legible y adaptación a distintas pantallas. Comunica cualquier barrera a través del formulario de contacto.',
    },
    fr: {
      privacy: 'Les données des formulaires servent à répondre aux demandes, traiter les demandes de certification et, avec consentement, gérer les abonnements. Vous pouvez exercer vos droits via le contact de l’organisme. Les durées de conservation et coordonnées du responsable doivent être complétées avant publication.',
      terms: 'Le contenu est informatif. Le périmètre, les conditions et les exigences de tout service d’inspection ou de certification sont confirmés par écrit avant tout contrat.',
      accessibility: 'Nous favorisons la navigation au clavier, les formulaires étiquetés, un contraste lisible et l’adaptation aux écrans. Signalez toute difficulté via le formulaire de contact.',
    },
    en: {
      privacy: 'Form data is used to respond to inquiries, process certification requests and, with consent, manage subscriptions. You may exercise your data rights through the company contact. Retention periods and controller details must be completed before publication.',
      terms: 'Content is informational. The scope, terms and requirements of any inspection or certification service will be confirmed in writing before any agreement.',
      accessibility: 'We support keyboard navigation, labelled forms, readable contrast and adaptation to screen sizes. Report any barrier through the contact form.',
    },
  };

  return (
    <div className="max-w-3xl space-y-6">
      <p>{t.legalPending}</p>
      {data.settings.legal_name && <p>{data.settings.legal_name} · {data.settings.tax_id} · {data.settings.address}</p>}
      {page === 'cookies' || page === 'cookie-settings' ? (
        <><h2>{t.essentials}</h2><p>{t.cookieText}</p></>
      ) : (
        <p>{page === 'privacy' ? legalTexts[lang].privacy : page === 'accessibility' ? legalTexts[lang].accessibility : legalTexts[lang].terms}</p>
      )}
      <SiteLink lang={lang} page="contact" className="text-link">{t.titles.contact}<ArrowRight size={16} /></SiteLink>
    </div>
  );
}

export function Detail({ lang, id }: { lang: Lang; id: string }) {
  const { data } = useSuspenseQuery(publicContentOptions);
  const t = copy[lang];
  const item = data.articles.find((p) => p.slug === id);
  if (!item) {
    return (
      <Shell lang={lang}>
        <section className="section container-nour">
          <h1 className="font-display text-5xl">404</h1>
          <p>{t.noResults}</p>
          <SiteLink lang={lang} page="news" className="text-link">{t.back}</SiteLink>
        </section>
      </Shell>
    );
  }
  const tx = translated(item.translations, lang);
  return (
    <Shell lang={lang} page="news">
      <section className="page-heading">
        <div className="container-nour">
          <span className="eyebrow text-gold">HALAL SERVICES</span>
          <h1>{tx.name}</h1>
          <p>{tx.description}</p>
        </div>
      </section>
      <section className="section container-nour">
        {item.image_url && <img src={item.image_url} alt={tx.name} className="full-photo" />}
        <div className="max-w-3xl">
          <p className="whitespace-pre-line">{tx.body || tx.description}</p>
          <SiteLink lang={lang} page="news" className="text-link">{t.back}</SiteLink>
        </div>
      </section>
    </Shell>
  );
}
