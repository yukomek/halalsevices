import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Sparkles, Send, Loader2, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { askCertificationAssistant } from '@/lib/nour.functions';
import { SiteLink } from './site';
import type { Lang } from '@/lib/nour-content';

const copyAssistant: Record<Lang, {
  eyebrow: string;
  title: string;
  subtitle: string;
  placeholder: string;
  certPlaceholder: string;
  submit: string;
  loading: string;
  error: string;
  suggestions: string[];
  verifyCta: string;
  requestCta: string;
}> = {
  es: {
    eyebrow: 'ASISTENTE DE CERTIFICACIÓN HALAL',
    title: '¿Tienes dudas sobre un certificado o el proceso?',
    subtitle: 'Pregunta sobre las 8 etapas de certificación, requisitos técnicos o el estado de los certificados públicos registrados.',
    placeholder: 'Ej. ¿Cuáles son las fases para certificar un matadero o cómo comprobar un certificado?',
    certPlaceholder: 'Nº de certificado (opcional)',
    submit: 'Consultar',
    loading: 'Consultando información oficial...',
    error: 'El asistente no está disponible en este momento. Puedes contactar directamente con nuestro equipo.',
    suggestions: [
      '¿Cuáles son las 8 fases del proceso de certificación?',
      '¿Qué significa cada estado de un certificado Halal?',
      '¿Cómo se verifica si una empresa está certificada?',
    ],
    verifyCta: 'Ir al buscador de certificados',
    requestCta: 'Solicitar certificación',
  },
  fr: {
    eyebrow: 'ASSISTANT DE CERTIFICATION HALAL',
    title: 'Des questions sur un certificat ou le processus ?',
    subtitle: 'Interrogez notre assistant sur les 8 étapes de certification, les exigences ou les certificats publics enregistrés.',
    placeholder: 'Ex. Quelles sont les étapes pour certifier un abattoir ou vérifier un certificat ?',
    certPlaceholder: 'N° de certificat (optionnel)',
    submit: 'Interroger',
    loading: 'Consultation des données officielles...',
    error: 'L’assistant est momentanément indisponible. Vous pouvez contacter directement notre équipe.',
    suggestions: [
      'Quelles sont les 8 étapes du processus de certification ?',
      'Que signifie chaque statut de certificat Halal ?',
      'Comment vérifier si une entreprise est certifiée ?',
    ],
    verifyCta: 'Accéder au registre public',
    requestCta: 'Demander une certification',
  },
  en: {
    eyebrow: 'HALAL CERTIFICATION ASSISTANT',
    title: 'Questions about a certificate or the process?',
    subtitle: 'Ask about the 8 certification stages, technical requirements, or the status of public certificates in our registry.',
    placeholder: 'E.g. What are the stages to certify a slaughterhouse or how to verify a certificate?',
    certPlaceholder: 'Certificate number (optional)',
    submit: 'Ask',
    loading: 'Checking official records...',
    error: 'The assistant is currently unavailable. Please contact our team directly.',
    suggestions: [
      'What are the 8 stages of the certification process?',
      'What does each Halal certificate status mean?',
      'How can I verify if a company is certified?',
    ],
    verifyCta: 'Go to certificate lookup',
    requestCta: 'Request certification',
  },
};

export function CertificationAssistant({ lang, initialCertNumber = '' }: { lang: Lang; initialCertNumber?: string }) {
  const t = copyAssistant[lang];
  const ask = useServerFn(askCertificationAssistant);
  const [question, setQuestion] = useState('');
  const [certNumber, setCertNumber] = useState(initialCertNumber);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function runQuery(q: string) {
    const trimmed = q.trim();
    if (trimmed.length < 3 || loading) return;
    setLoading(true);
    setError('');
    setAnswer('');
    try {
      const res = await ask({ data: { question: trimmed, language: lang, certificateNumber: certNumber.trim() } });
      if (res.error || !res.answer) {
        setError(t.error);
      } else {
        setAnswer(res.answer);
      }
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runQuery(question);
  }

  return (
    <section className="assistant-card" aria-label={t.eyebrow}>
      <div className="assistant-header">
        <span className="eyebrow text-gold"><Sparkles size={13} />{t.eyebrow}</span>
        <h3>{t.title}</h3>
        <p>{t.subtitle}</p>
      </div>

      <div className="assistant-chips">
        {t.suggestions.map((s) => (
          <button
            key={s}
            type="button"
            className="assistant-chip"
            disabled={loading}
            onClick={() => {
              setQuestion(s);
              void runQuery(s);
            }}
          >
            {s}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="assistant-form">
        <input
          type="text"
          value={certNumber}
          onChange={(e) => setCertNumber(e.target.value)}
          placeholder={t.certPlaceholder}
          maxLength={80}
          className="assistant-cert-input"
          aria-label={t.certPlaceholder}
        />
        <div className="assistant-question-row">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t.placeholder}
            minLength={3}
            maxLength={600}
            required
            aria-label={t.placeholder}
          />
          <Button type="submit" disabled={loading || question.trim().length < 3}>
            {loading ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
            <span>{t.submit}</span>
          </Button>
        </div>
      </form>

      {loading && (
        <div className="assistant-status" role="status">
          <Loader2 className="animate-spin text-olive" size={16} />
          <span>{t.loading}</span>
        </div>
      )}

      {error && (
        <p className="assistant-error" role="alert">{error}</p>
      )}

      {answer && (
        <div className="assistant-answer" role="region" aria-live="polite">
          <div className="assistant-answer-badge">
            <ShieldCheck size={15} />
            <span>NOUR HALAL FOODS</span>
          </div>
          <div className="whitespace-pre-line">{answer}</div>
          <div className="assistant-answer-links">
            <SiteLink lang={lang} page="request" className="text-link">
              {t.requestCta}<ArrowRight size={14} />
            </SiteLink>
          </div>
        </div>
      )}
    </section>
  );
}