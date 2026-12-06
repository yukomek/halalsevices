import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { createClient } from '@supabase/supabase-js';
import { GatewayError, streamResponse } from '@lovable.dev/ai-gateway';
import type { Database } from '@/integrations/supabase/types';
import { assistantQuestionSchema, certificateSearchSchema, inquirySchema } from './nour-schemas';
import { conditionChaptersEs } from './conditions/es';

const CONDITIONS_CONTEXT = [
  'Pliego oficial de condiciones de HALAL SERVICES (9 capítulos):',
  ...conditionChaptersEs.map((chapter, idx) =>
    [
      `## ${idx + 1}. ${chapter.title} — ${chapter.summary}`,
      ...chapter.groups.map((g) =>
        [
          `### ${g.title}`,
          ...(g.paragraphs ?? []),
          ...g.items.map((item) => `- ${item}`),
        ].join('\n'),
      ),
    ].join('\n'),
  ),
].join('\n\n');

function createPublicSupabase() {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
  return createClient<Database>(process.env['SUPABASE_URL']!, key, {
    auth: { persistSession: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith('sb_') && h.get('Authorization') === `Bearer ${key}`) h.delete('Authorization');
        h.set('apikey', key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const getPublicContent = createServerFn({method:'GET'}).handler(async()=>{
 const client = createPublicSupabase();
 const [settings,products,articles]=await Promise.all([client.from('site_settings').select('*').eq('id',1).single(),client.from('products').select('*').eq('published',true).order('created_at',{ascending:false}).limit(100),client.from('articles').select('*').eq('published',true).order('created_at',{ascending:false}).limit(100)]);
 if(settings.error||products.error||articles.error)throw new Error('Content unavailable');
 return {settings:settings.data,products:products.data??[],articles:articles.data??[]};
});

export const searchCertificates = createServerFn({ method: 'POST' })
  .inputValidator(certificateSearchSchema)
  .handler(async ({ data }) => {
    const certNum = data.certificateNumber.trim();
    const company = data.companyName.trim();
    const product = data.product.trim();
    if (!certNum && company.length < 4 && !product) {
      return { results: [], error: 'empty_query' as const };
    }
    const client = createPublicSupabase();
    const baseQuery = () => {
      let q = client
        .from('halal_certificates')
        .select('id, certificate_number, company_name, product_name, product_category, facility_name, issue_date, expiry_date, next_audit_date, certification_standard, issuing_body, certification_status, certificate_pdf_url, public_notes')
        .eq('is_public', true)
        .order('expiry_date', { ascending: false })
        .limit(50);
      if (certNum) q = q.eq('certificate_number', certNum);
      if (company.length >= 4) q = q.ilike('company_name', `%${company}%`);
      return q;
    };
    if (product) {
      const escapedProduct = product.replace(/[%_\\]/g, '\\$&');
      const pattern = `%${escapedProduct}%`;
      const [byName, byCategory] = await Promise.all([
        baseQuery().ilike('product_name', pattern),
        baseQuery().ilike('product_category', pattern),
      ]);
      if (byName.error || byCategory.error) {
        return { results: [], error: 'service_unavailable' as const };
      }
      const seen = new Set<string>();
      const merged = [...(byName.data ?? []), ...(byCategory.data ?? [])]
        .filter((row) => {
          if (seen.has(row.id)) return false;
          seen.add(row.id);
          return true;
        })
        .sort((a, b) => (b.expiry_date ?? '').localeCompare(a.expiry_date ?? ''))
        .slice(0, 50);
      return { results: merged, error: null };
    }
    const { data: rows, error } = await baseQuery();
    if (error) return { results: [], error: 'service_unavailable' as const };
    return { results: rows ?? [], error: null };
  });

const PROCESS_STAGES_CONTEXT = `
HALAL SERVICES — Entidad especializada en inspección, control, auditoría, evaluación de conformidad y certificación Halal para la industria alimentaria, mataderos y sector cárnico. NO vende ni distribuye carne ni alimentos.
Contacto oficial WhatsApp: +34 606 862 041.

Las 8 fases oficiales del proceso de certificación Halal:
1. Solicitud: La empresa interesada contacta con HALAL SERVICES y solicita iniciar el proceso de certificación Halal.
2. Revisión documental: Revisamos la documentación de la empresa, los ingredientes, las materias primas y los procedimientos relacionados con la actividad.
3. Planificación de la inspección: Organizamos la inspección y establecemos los aspectos que deben verificarse según el alcance solicitado.
4. Inspección de las instalaciones: Visitamos las instalaciones para comprobar los espacios, equipos, condiciones de trabajo y procedimientos aplicables.
5. Control de los procesos: Verificamos que los procesos, la manipulación, la separación de productos y los controles cumplen los requisitos Halal aplicables.
6. Evaluación y resultados: Analizamos los resultados de la inspección y evaluamos las evidencias obtenidas. Cuando corresponda, se gestionan las no conformidades detectadas.
7. Decisión y certificación: El responsable competente toma la decisión de certificación. Si se cumplen todos los requisitos, se emite el correspondiente certificado Halal.
8. Seguimiento y renovación: Se realizan las actividades de seguimiento y las revisiones previstas para comprobar que se mantienen las condiciones de certificación.

Estados posibles de un certificado en el registro público:
- vigente (verde): Certificado vigente.
- pendiente / en seguimiento (naranja): Certificado pendiente de revisión o sujeto a seguimiento.
- suspendido / retirado / caducado (rojo): Certificado suspendido, retirado o caducado.
- no disponible (gris): Sin información pública suficiente.
`;

export const askCertificationAssistant = createServerFn({ method: 'POST' })
  .inputValidator(assistantQuestionSchema)
  .handler(async ({ data }) => {
    const client = createPublicSupabase();
    const certNum = data.certificateNumber.trim();
    let certQuery = client
      .from('halal_certificates')
      .select('certificate_number, company_name, product_name, product_category, facility_name, issue_date, expiry_date, next_audit_date, certification_standard, issuing_body, certification_status, public_notes')
      .eq('is_public', true)
      .order('expiry_date', { ascending: false })
      .limit(20);
    if (certNum) {
      certQuery = certQuery.eq('certificate_number', certNum);
    }
    const { data: certs } = await certQuery;
    const certsContext =
      certs && certs.length > 0
        ? JSON.stringify(certs, null, 2)
        : 'No hay certificados públicos registrados actualmente en la base de datos.';

    const langName = data.language === 'fr' ? 'francés' : data.language === 'en' ? 'inglés' : 'español';
    const instructions = [
      `Eres el asistente técnico oficial de HALAL SERVICES. Responde siempre en ${langName}, con tono profesional, claro y conciso.`,
      'Basa tus respuestas EXCLUSIVAMENTE en el contexto proporcionado: el pliego oficial de condiciones de HALAL SERVICES, las 8 fases del proceso de certificación y los certificados públicos devueltos por la base de datos.',
      'REGLA ESTRICTA: Nunca inventes números de certificado, empresas certificadas, fechas ni acreditaciones. Si el visitante pregunta por un certificado que no aparece en los registros públicos proporcionados, indica claramente que no consta en el registro público actual y sugiere verificar el número o contactar con HALAL SERVICES (+34 606 862 041 o mediante el formulario de contacto).',
      'Recuerda que HALAL SERVICES es una entidad de inspección, control y certificación Halal; no vende ni comercializa carne ni productos alimentarios.',
      CONDITIONS_CONTEXT,
      PROCESS_STAGES_CONTEXT,
      `Registros públicos de certificados disponibles:\n${certsContext}`,
    ].join('\n\n');

    try {
      const stream = await streamResponse({
        model: 'openai/gpt-6.1-sol',
        instructions,
        input: certNum
          ? `Consulta sobre el certificado "${certNum}": ${data.question}`
          : data.question,
      });

      let answer = '';
      for await (const event of stream) {
        if (event.type === 'response.output_text.delta' && typeof event.delta === 'string') {
          answer += event.delta;
        }
      }

      return {
        answer: answer.trim(),
        error: answer.trim() ? null : ('empty_response' as const),
      };
    } catch (err) {
      if (err instanceof GatewayError) {
        console.error('AI Gateway error:', err.code, err.httpStatus, err.ids);
      } else {
        console.error('Assistant unexpected error:', err);
      }
      return { answer: '', error: 'assistant_unavailable' as const };
    }
  });

export const submitInquiry = createServerFn({method:'POST'}).inputValidator(inquirySchema).handler(async({data})=>{
 if(Date.now()-data.startedAt<2000||data.startedAt>Date.now())throw new Error('Invalid submission');
 const req=getRequest(); const origin=req.headers.get('origin');if(origin&&origin!==new URL(req.url).origin)throw new Error('Invalid origin');
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${data.email.toLowerCase()}|${req.headers.get('cf-connecting-ip')??''}`));const fingerprint=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data:allowed,error:limitError}=await supabaseAdmin.rpc('claim_submission',{_fingerprint:fingerprint});if(limitError||!allowed)throw new Error('Please wait');
 if(data.kind==='subscription'){const {error}=await supabaseAdmin.from('subscribers').upsert({email:data.email.toLowerCase(),language:data.language},{onConflict:'email',ignoreDuplicates:true});if(error)throw new Error('Unable to save');}
 else {const {website,startedAt,...details}=data;void website;void startedAt;const {error}=await supabaseAdmin.from('inquiries').insert({name:data.name,email:data.email,kind:data.kind,language:data.language,details});if(error)throw new Error('Unable to save');}
 return {ok:true};
});
