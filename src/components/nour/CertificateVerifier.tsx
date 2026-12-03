import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import {
  Award, Search, RotateCcw, CheckCircle2, Clock, XCircle, HelpCircle,
  Download, Building2, Calendar, ShieldCheck, Package, MapPin, ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SiteLink } from './site';
import { searchCertificates } from '@/lib/nour.functions';
import type { Lang } from '@/lib/nour-content';

type CertRow = {
  id: string;
  certificate_number: string;
  company_name: string;
  product_name: string;
  product_category: string;
  facility_name: string;
  issue_date: string | null;
  expiry_date: string | null;
  next_audit_date: string | null;
  certification_standard: string;
  issuing_body: string;
  certification_status: string;
  certificate_pdf_url: string;
  public_notes: string;
};

const uiText = {
  es: {
    badge: 'REGISTRO PÚBLICO DE CERTIFICADOS',
    certNumber: 'Número de certificado o licencia',
    certPlaceholder: 'Ej. NHF-2026-0001 (coincidencia exacta)',
    company: 'Nombre de la empresa',
    companyPlaceholder: 'Mínimo 4 caracteres',
    product: 'Producto o categoría certificada',
    productPlaceholder: 'Ej. Carne bovina, aves, procesados...',
    searchBtn: 'Consultar certificado',
    clearBtn: 'Limpiar campos',
    searching: 'Consultando registro...',
    minError: 'Introduce un número de certificado, un nombre de empresa (mínimo 4 caracteres) o un producto.',
    serviceError: 'El servicio de consulta no está disponible en este momento. Inténtalo de nuevo más tarde.',
    emptyTitle: 'No se ha encontrado ningún certificado que coincida con los datos introducidos',
    emptyText: 'Comprueba el número de certificado o los datos de búsqueda. Si necesitas ayuda para verificar un certificado, contacta con nuestro equipo.',
    contactBtn: 'Contactar con NOUR HALAL FOODS',
    fields: {
      number: 'Número de certificado',
      issue: 'Fecha de emisión',
      expiry: 'Fecha de caducidad',
      nextAudit: 'Próxima auditoría / seguimiento',
      products: 'Producto(s) incluido(s)',
      category: 'Categoría o ámbito',
      facility: 'Instalación / centro de producción',
      standard: 'Norma o esquema aplicable',
      issuer: 'Organismo emisor',
      notes: 'Observaciones públicas',
      download: 'Descargar copia en PDF',
    },
    statuses: {
      active: 'Certificado vigente',
      pending_review: 'Pendiente de revisión o seguimiento',
      suspended: 'Certificado suspendido',
      withdrawn: 'Certificado retirado',
      expired: 'Certificado caducado',
      unavailable: 'No disponible o sin información suficiente',
    },
  },
  fr: {
    badge: 'REGISTRE PUBLIC DES CERTIFICATS',
    certNumber: 'Numéro de certificat ou de licence',
    certPlaceholder: 'Ex. NHF-2026-0001 (correspondance exacte)',
    company: "Nom de l'entreprise",
    companyPlaceholder: '4 caractères minimum',
    product: 'Produit ou catégorie certifiée',
    productPlaceholder: 'Ex. Viande bovine, volaille, produits transformés...',
    searchBtn: 'Consulter le certificat',
    clearBtn: 'Effacer les champs',
    searching: 'Consultation du registre...',
    minError: "Saisissez un numéro de certificat, un nom d'entreprise (4 caractères minimum) ou un produit.",
    serviceError: 'Le service de vérification est momentanément indisponible. Veuillez réessayer ultérieurement.',
    emptyTitle: 'Aucun certificat ne correspond aux données saisies',
    emptyText: "Vérifiez le numéro de certificat ou les critères de recherche. Si vous avez besoin d'aide pour vérifier un certificat, contactez notre équipe.",
    contactBtn: 'Contacter NOUR HALAL FOODS',
    fields: {
      number: 'Numéro de certificat',
      issue: "Date d'émission",
      expiry: "Date d'expiration",
      nextAudit: 'Prochain audit / suivi',
      products: 'Produit(s) inclus',
      category: 'Catégorie ou domaine',
      facility: 'Installation / site de production',
      standard: 'Norme ou référentiel applicable',
      issuer: 'Organisme émetteur',
      notes: 'Notes publiques',
      download: 'Télécharger la copie PDF',
    },
    statuses: {
      active: 'Certificat valide',
      pending_review: 'En attente de révision ou de suivi',
      suspended: 'Certificat suspendu',
      withdrawn: 'Certificat retiré',
      expired: 'Certificat expiré',
      unavailable: 'Indisponible ou informations insuffisantes',
    },
  },
  en: {
    badge: 'PUBLIC CERTIFICATE REGISTRY',
    certNumber: 'Certificate or license number',
    certPlaceholder: 'e.g. NHF-2026-0001 (exact match)',
    company: 'Company name',
    companyPlaceholder: 'Minimum 4 characters',
    product: 'Certified product or category',
    productPlaceholder: 'e.g. Beef, poultry, processed foods...',
    searchBtn: 'Verify certificate',
    clearBtn: 'Clear fields',
    searching: 'Searching registry...',
    minError: 'Enter a certificate number, a company name (at least 4 characters), or a product.',
    serviceError: 'The verification service is currently unavailable. Please try again later.',
    emptyTitle: 'No certificate was found matching the details entered',
    emptyText: 'Check the certificate number or search details. If you need help verifying a certificate, please contact our team.',
    contactBtn: 'Contact NOUR HALAL FOODS',
    fields: {
      number: 'Certificate number',
      issue: 'Issue date',
      expiry: 'Expiry date',
      nextAudit: 'Next audit / surveillance',
      products: 'Included product(s)',
      category: 'Category or scope',
      facility: 'Facility / production plant',
      standard: 'Applicable standard or scheme',
      issuer: 'Issuing body',
      notes: 'Public notes',
      download: 'Download PDF copy',
    },
    statuses: {
      active: 'Valid certificate',
      pending_review: 'Pending review or surveillance',
      suspended: 'Suspended certificate',
      withdrawn: 'Withdrawn certificate',
      expired: 'Expired certificate',
      unavailable: 'Unavailable or insufficient public data',
    },
  },
} as const;

function statusVariant(status: string): 'active' | 'pending' | 'revoked' | 'unavailable' {
  if (status === 'active') return 'active';
  if (status === 'pending_review') return 'pending';
  if (status === 'suspended' || status === 'withdrawn' || status === 'expired') return 'revoked';
  return 'unavailable';
}

function StatusIcon({ variant }: { variant: 'active' | 'pending' | 'revoked' | 'unavailable' }) {
  if (variant === 'active') return <CheckCircle2 size={16} />;
  if (variant === 'pending') return <Clock size={16} />;
  if (variant === 'revoked') return <XCircle size={16} />;
  return <HelpCircle size={16} />;
}

export function CertificateVerifier({ lang }: { lang: Lang }) {
  const t = uiText[lang];
  const runSearch = useServerFn(searchCertificates);
  const [certificateNumber, setCertificateNumber] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [product, setProduct] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [results, setResults] = useState<CertRow[]>([]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    const cNum = certificateNumber.trim();
    const comp = companyName.trim();
    const prod = product.trim();
    if (!cNum && comp.length < 4 && !prod) {
      setErrorMsg(t.minError);
      return;
    }
    setLoading(true);
    try {
      const res = await runSearch({ data: { certificateNumber: cNum, companyName: comp, product: prod } });
      if (res.error === 'service_unavailable') {
        setErrorMsg(t.serviceError);
        setResults([]);
      } else {
        setResults(res.results as CertRow[]);
      }
      setSearched(true);
    } catch {
      setErrorMsg(t.serviceError);
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setCertificateNumber('');
    setCompanyName('');
    setProduct('');
    setErrorMsg('');
    setResults([]);
    setSearched(false);
  }

  return (
    <div className="verifier-wrap">
      <div className="verifier-card">
        <div className="verifier-card-head">
          <div className="verifier-icon"><Award size={26} /></div>
          <div>
            <span className="eyebrow text-olive">{t.badge}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="verifier-form" noValidate>
          <label>
            <span>{t.certNumber}</span>
            <input
              value={certificateNumber}
              onChange={(e) => setCertificateNumber(e.target.value)}
              placeholder={t.certPlaceholder}
              maxLength={80}
            />
          </label>
          <label>
            <span>{t.company}</span>
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder={t.companyPlaceholder}
              maxLength={150}
            />
          </label>
          <label>
            <span>{t.product}</span>
            <input
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder={t.productPlaceholder}
              maxLength={150}
            />
          </label>

          <div className="verifier-actions">
            <Button type="submit" size="lg" disabled={loading}>
              <Search size={16} />
              {loading ? t.searching : t.searchBtn}
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={handleClear}>
              <RotateCcw size={15} />
              {t.clearBtn}
            </Button>
          </div>
          {errorMsg && <p role="alert" className="verifier-error">{errorMsg}</p>}
        </form>
      </div>

      {searched && !errorMsg && results.length === 0 && (
        <div className="verifier-empty" role="status">
          <HelpCircle size={32} className="text-olive shrink-0" />
          <div>
            <h2>{t.emptyTitle}</h2>
            <p>{t.emptyText}</p>
            <Button asChild className="mt-5">
              <SiteLink lang={lang} page="contact">{t.contactBtn}<ArrowRight size={15} /></SiteLink>
            </Button>
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="cert-results">
          {results.map((cert) => {
            const variant = statusVariant(cert.certification_status);
            const statusLabel =
              t.statuses[cert.certification_status as keyof typeof t.statuses] ?? t.statuses.unavailable;
            return (
              <article key={cert.id} className="cert-card">
                <div className="cert-card-top">
                  <div>
                    <span className="cert-number-tag">{t.fields.number}: {cert.certificate_number}</span>
                    <h2 className="cert-company"><Building2 size={20} className="inline mr-2 text-olive" />{cert.company_name}</h2>
                  </div>
                  <span className={`cert-status cert-status-${variant}`}>
                    <StatusIcon variant={variant} />
                    {statusLabel}
                  </span>
                </div>

                <div className="cert-meta-grid">
                  {cert.issue_date && (
                    <div><span><Calendar size={14} />{t.fields.issue}</span><strong>{cert.issue_date}</strong></div>
                  )}
                  {cert.expiry_date && (
                    <div><span><Calendar size={14} />{t.fields.expiry}</span><strong>{cert.expiry_date}</strong></div>
                  )}
                  {cert.next_audit_date && (
                    <div><span><Calendar size={14} />{t.fields.nextAudit}</span><strong>{cert.next_audit_date}</strong></div>
                  )}
                  {cert.product_name && (
                    <div><span><Package size={14} />{t.fields.products}</span><strong>{cert.product_name}</strong></div>
                  )}
                  {cert.product_category && (
                    <div><span><ShieldCheck size={14} />{t.fields.category}</span><strong>{cert.product_category}</strong></div>
                  )}
                  {cert.facility_name && (
                    <div><span><MapPin size={14} />{t.fields.facility}</span><strong>{cert.facility_name}</strong></div>
                  )}
                  {cert.certification_standard && (
                    <div><span><Award size={14} />{t.fields.standard}</span><strong>{cert.certification_standard}</strong></div>
                  )}
                  <div><span><ShieldCheck size={14} />{t.fields.issuer}</span><strong>{cert.issuing_body || 'NOUR HALAL FOODS'}</strong></div>
                </div>

                {cert.public_notes && (
                  <p className="cert-notes"><strong>{t.fields.notes}:</strong> {cert.public_notes}</p>
                )}

                {cert.certificate_pdf_url && cert.certificate_pdf_url.startsWith('https://') && (
                  <div className="mt-5">
                    <Button asChild variant="outline">
                      <a href={cert.certificate_pdf_url} target="_blank" rel="noreferrer">
                        <Download size={15} />{t.fields.download}
                      </a>
                    </Button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}