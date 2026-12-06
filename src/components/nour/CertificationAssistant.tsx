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
    title: '¿Tienes dudas sobre las condiciones o un certificado?',
    subtitle: 'Consulta nuestro pliego de condiciones (higiene, sacrificio Halal, control y trazabilidad, bovinos, ovinos, aves, transformación y protección animal) o el estado de los certificados públicos.',
    placeholder: 'Ej. ¿Qué requisitos de trazabilidad o sacrificio Halal exige el pliego?',
    certPlaceholder: 'Nº de certificado (opcional)',
    submit: 'Consultar',
    loading: 'Consultando información oficial...',
    error: 'El asistente no está disponible en este momento. Puedes contactar directamente con nuestro equipo.',
    suggestions: [
      '¿Qué requisitos exige el sacrificio Halal en bovinos, ovinos y aves?',
      '¿Cómo se garantiza el control, la separación y la trazabilidad Halal?',
      '¿Qué normas de higiene y transformación recoge el pliego?',
    ],
    verifyCta: 'Ir al buscador de certificados',
    requestCta: 'Solicitar certificación',
  },
  fr: {
    eyebrow: 'ASSISTANT DE CERTIFICATION HALAL',
    title: 'Des questions sur les conditions ou un certificat ?',
    subtitle: 'Interrogez notre cahier des charges (hygiène, abattage Halal, contrôle et traçabilité, bovins, ovins, volailles, transformation et protection animale) ou les certificats publics.',
    placeholder: 'Ex. Quelles sont les exigences de traçabilité ou d’abattage Halal ?',
    certPlaceholder: 'N° de certificat (optionnel)',
    submit: 'Interroger',
    loading: 'Consultation des données officielles...',
    error: 'L’assistant est momentanément indisponible. Vous pouvez contacter directement notre équipe.',
    suggestions: [
      'Quelles sont les règles d’abattage Halal pour bovins, ovins et volailles ?',
      'Comment sont garantis le contrôle, la séparation et la traçabilité Halal ?',
      'Quelles exigences d’hygiène et de transformation figurent au cahier des charges ?',
    ],
    verifyCta: 'Accéder au registre public',
    requestCta: 'Demander une certification',
  },
  en: {
    eyebrow: 'HALAL CERTIFICATION ASSISTANT',
    title: 'Questions about the conditions or a certificate?',
    subtitle: 'Ask about our certification conditions (hygiene, Halal slaughter, control and traceability, cattle, sheep, poultry, processing and animal welfare) or public certificates.',
    placeholder: 'E.g. What traceability or Halal slaughter requirements apply?',
    certPlaceholder: 'Certificate number (optional)',
    submit: 'Ask',
    loading: 'Checking official records...',
    error: 'The assistant is currently unavailable. Please contact our team directly.',
    suggestions: [
      'What are the Halal slaughter rules for cattle, sheep and poultry?',
      'How are Halal control, separation and traceability guaranteed?',
      'What hygiene and processing rules are in the conditions?',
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
            <span>HALAL SERVICES</span>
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