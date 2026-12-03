import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { certificateSearchSchema, inquirySchema } from './nour-schemas';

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
    let query = client
      .from('halal_certificates')
      .select('id, certificate_number, company_name, product_name, product_category, facility_name, issue_date, expiry_date, next_audit_date, certification_standard, issuing_body, certification_status, certificate_pdf_url, public_notes')
      .eq('is_public', true)
      .order('expiry_date', { ascending: false })
      .limit(50);
    if (certNum) query = query.eq('certificate_number', certNum);
    if (company.length >= 4) query = query.ilike('company_name', `%${company}%`);
    if (product) query = query.or(`product_name.ilike.%${product}%,product_category.ilike.%${product}%`);
    const { data: rows, error } = await query;
    if (error) return { results: [], error: 'service_unavailable' as const };
    return { results: rows ?? [], error: null };
  });

export const submitInquiry = createServerFn({method:'POST'}).inputValidator(inquirySchema).handler(async({data})=>{
 if(Date.now()-data.startedAt<2000||data.startedAt>Date.now())throw new Error('Invalid submission');
 const req=getRequest(); const origin=req.headers.get('origin');if(origin&&origin!==new URL(req.url).origin)throw new Error('Invalid origin');
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${data.email.toLowerCase()}|${req.headers.get('cf-connecting-ip')??''}`));const fingerprint=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {data:allowed,error:limitError}=await supabaseAdmin.rpc('claim_submission',{_fingerprint:fingerprint});if(limitError||!allowed)throw new Error('Please wait');
 if(data.kind==='subscription'){const {error}=await supabaseAdmin.from('subscribers').upsert({email:data.email.toLowerCase(),language:data.language},{onConflict:'email'});if(error)throw new Error('Unable to save');}
 else {const {website,startedAt,...details}=data;void website;void startedAt;const {error}=await supabaseAdmin.from('inquiries').insert({name:data.name,email:data.email,kind:data.kind,language:data.language,details});if(error)throw new Error('Unable to save');}
 return {ok:true};
});
