import {
  FileText, FolderSearch, CalendarCheck2, Building2, ShieldCheck,
  ClipboardCheck, Award, RefreshCw, ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SiteLink } from './site';
import type { Lang } from '@/lib/nour-content';
import auditPhoto from '@/assets/inspector-audit.jpg';
import facilityPhoto from '@/assets/inspector-facility.jpg';

const stepIcons = [
  FileText, FolderSearch, CalendarCheck2, Building2,
  ShieldCheck, ClipboardCheck, Award, RefreshCw,
];

const phaseTones = [
  'phase-mint', 'phase-ice', 'phase-beige', 'phase-mint',
  'phase-ice', 'phase-beige', 'phase-gold', 'phase-forest',
];

const processData: Record<Lang, {
  title: string;
  subtitle: string;
  homeEyebrow: string;
  homeTitle: string;
  homeBtn: string;
  homeSteps: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  note: string;
}> = {
  es: {
    title: '¿Cómo funciona el proceso de certificación Halal?',
    subtitle: 'Un proceso organizado de inspección, evaluación y seguimiento para verificar el cumplimiento de los requisitos Halal.',
    homeEyebrow: 'NUESTRO PROCESO',
    homeTitle: 'Un recorrido claro y transparente hacia la certificación Halal.',
    homeBtn: 'Conoce nuestro proceso',
    homeSteps: [
      { title: 'Solicitud', text: 'La empresa inicia el expediente y define el alcance de la certificación.' },
      { title: 'Inspección', text: 'Inspectores Halal revisan documentación, instalaciones y procesos in situ.' },
      { title: 'Evaluación', text: 'Se analizan las evidencias técnicas y se gestionan las conformidades.' },
      { title: 'Certificación y seguimiento', text: 'Decisión favorable, emisión del certificado y auditorías periódicas.' },
    ],
    steps: [
      { title: 'Solicitud', text: 'La empresa interesada contacta con NOUR HALAL FOODS y solicita iniciar el proceso de certificación Halal.' },
      { title: 'Revisión documental', text: 'Revisamos la documentación de la empresa, los ingredientes, las materias primas y los procedimientos relacionados con la actividad.' },
      { title: 'Planificación de la inspección', text: 'Organizamos la inspección y establecemos los aspectos que deben verificarse según el alcance solicitado.' },
      { title: 'Inspección de las instalaciones', text: 'Visitamos las instalaciones para comprobar los espacios, equipos, condiciones de trabajo y procedimientos aplicables.' },
      { title: 'Control de los procesos', text: 'Verificamos que los procesos, la manipulación, la separación de productos y los controles cumplen los requisitos Halal aplicables.' },
      { title: 'Evaluación y resultados', text: 'Analizamos los resultados de la inspección y evaluamos las evidencias obtenidas. Cuando corresponda, se gestionan las no conformidades detectadas.' },
      { title: 'Decisión y certificación', text: 'El responsable competente toma la decisión de certificación. Si se cumplen todos los requisitos, se emite el correspondiente certificado Halal.' },
      { title: 'Seguimiento y renovación', text: 'Se realizan las actividades de seguimiento y las revisiones previstas para comprobar que se mantienen las condiciones de certificación.' },
    ],
    note: 'La emisión del certificado depende de una decisión favorable y de las competencias y autorizaciones reales de la entidad.',
  },
  fr: {
    title: 'Comment fonctionne le processus de certification Halal ?',
    subtitle: 'Un processus structuré d’inspection, d’évaluation et de suivi pour vérifier la conformité aux exigences Halal.',
    homeEyebrow: 'NOTRE PROCESSUS',
    homeTitle: 'Un parcours clair et transparent vers la certification Halal.',
    homeBtn: 'Découvrir notre processus',
    homeSteps: [
      { title: 'Demande', text: "L'entreprise ouvre son dossier et définit le périmètre de certification." },
      { title: 'Inspection', text: 'Nos inspecteurs Halal contrôlent documents, installations et procédés sur site.' },
      { title: 'Évaluation', text: 'Analyse technique des preuves et traitement des éventuelles non-conformités.' },
      { title: 'Certification et suivi', text: 'Décision favorable, émission du certificat et audits de suivi périodiques.' },
    ],
    steps: [
      { title: 'Demande', text: "L'entreprise intéressée contacte NOUR HALAL FOODS et demande l'ouverture du processus de certification Halal." },
      { title: 'Revue documentaire', text: "Nous examinons les documents de l'entreprise, les ingrédients, les matières premières et les procédures liées à l'activité." },
      { title: "Planification de l'inspection", text: "Nous organisons l'inspection et définissons les points à vérifier selon le périmètre demandé." },
      { title: 'Inspection des installations', text: 'Nous visitons les installations pour vérifier les locaux, équipements, conditions de travail et procédures applicables.' },
      { title: 'Contrôle des procédés', text: 'Nous vérifions que les procédés, la manipulation, la séparation des produits et les contrôles respectent les exigences Halal.' },
      { title: 'Évaluation et résultats', text: "Nous analysons les résultats de l'inspection et les preuves recueillies, puis suivons les éventuelles non-conformités." },
      { title: 'Décision et certification', text: 'Le responsable compétent prend la décision de certification. Si toutes les exigences sont remplies, le certificat Halal est émis.' },
      { title: 'Suivi et renouvellement', text: 'Des activités de suivi et des révisions périodiques vérifient le maintien des conditions de certification.' },
    ],
    note: "L'émission du certificat dépend d'une décision favorable ainsi que des compétences et autorisations réelles de l'organisme.",
  },
  en: {
    title: 'How does the Halal certification process work?',
    subtitle: 'An organized inspection, evaluation, and surveillance process to verify compliance with applicable Halal requirements.',
    homeEyebrow: 'OUR PROCESS',
    homeTitle: 'A clear, transparent pathway to Halal certification.',
    homeBtn: 'Explore our process',
    homeSteps: [
      { title: 'Application', text: 'The company initiates the file and defines the requested certification scope.' },
      { title: 'Inspection', text: 'Halal inspectors verify documentation, facilities, and on-site processes.' },
      { title: 'Evaluation', text: 'Technical review of inspection evidence and management of non-conformities.' },
      { title: 'Certification & surveillance', text: 'Favorable decision, certificate issuance, and scheduled follow-up audits.' },
    ],
    steps: [
      { title: 'Application', text: 'The interested company contacts NOUR HALAL FOODS and requests to begin the Halal certification process.' },
      { title: 'Document review', text: 'We review company documentation, ingredients, raw materials, and procedures related to the activity.' },
      { title: 'Inspection planning', text: 'We organize the inspection and define the aspects to be verified according to the requested scope.' },
      { title: 'Facility inspection', text: 'We visit the facilities to inspect spaces, equipment, working conditions, and applicable procedures.' },
      { title: 'Process control', text: 'We verify that production processes, handling, product separation, and controls meet applicable Halal requirements.' },
      { title: 'Evaluation & results', text: 'We analyze inspection findings and evaluate evidence. Where applicable, detected non-conformities are addressed.' },
      { title: 'Decision & certification', text: 'The competent decision-maker evaluates compliance. When all requirements are met, the Halal certificate is issued.' },
      { title: 'Surveillance & renewal', text: 'Scheduled follow-up inspections and reviews confirm that certification conditions are maintained over time.' },
    ],
    note: 'Certificate issuance depends on a favorable decision and the actual scope and authorizations of the certification body.',
  },
};

export function HomeProcessSummary({ lang }: { lang: Lang }) {
  const t = processData[lang];
  const summaryIcons = [FileText, Building2, ClipboardCheck, Award];
  const summaryTones = ['phase-mint', 'phase-ice', 'phase-beige', 'phase-gold'];

  return (
    <section className="section process-summary-band">
      <div className="container-nour">
        <div className="section-heading">
          <div>
            <span className="eyebrow text-petrol">{t.homeEyebrow}</span>
            <h2>{t.homeTitle}</h2>
          </div>
          <Button asChild size="lg">
            <SiteLink lang={lang} page="process">{t.homeBtn}<ArrowRight size={16} /></SiteLink>
          </Button>
        </div>
        <div className="process-summary-grid">
          {t.homeSteps.map((s, i) => {
            const Icon = summaryIcons[i] ?? ShieldCheck;
            return (
              <article key={s.title} className={`process-summary-card ${summaryTones[i]}`}>
                <div className="process-card-top">
                  <span className="process-num">0{i + 1}</span>
                  <span className="process-icon"><Icon size={22} /></span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CertificationProcessInfographic({ lang }: { lang: Lang }) {
  const t = processData[lang];
  return (
    <div className="infographic-wrap">
      <div className="infographic-photos">
        <img src={auditPhoto} alt={t.steps[1]?.title} className="infographic-photo" loading="lazy" />
        <img src={facilityPhoto} alt={t.steps[3]?.title} className="infographic-photo" loading="lazy" />
      </div>

      <div className="infographic-grid">
        {t.steps.map((step, i) => {
          const Icon = stepIcons[i] ?? ShieldCheck;
          return (
            <article key={step.title} className={`infographic-step ${phaseTones[i]}`}>
              <div className="infographic-step-head">
                <span className="infographic-step-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="infographic-step-icon"><Icon size={24} /></span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {i < t.steps.length - 1 && (
                <span className="infographic-arrow" aria-hidden="true"><ArrowRight size={18} /></span>
              )}
            </article>
          );
        })}
      </div>

      <p className="mt-10 text-sm text-muted-foreground border-t pt-6">{t.note}</p>
    </div>
  );
}