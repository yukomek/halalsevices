CREATE TABLE public.halal_certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_number TEXT NOT NULL UNIQUE,
  company_name TEXT NOT NULL,
  product_name TEXT NOT NULL DEFAULT '',
  product_category TEXT NOT NULL DEFAULT '',
  facility_name TEXT NOT NULL DEFAULT '',
  issue_date DATE,
  expiry_date DATE,
  next_audit_date DATE,
  certification_standard TEXT NOT NULL DEFAULT '',
  issuing_body TEXT NOT NULL DEFAULT 'NOUR HALAL FOODS',
  certification_status TEXT NOT NULL DEFAULT 'unavailable' CHECK (certification_status IN ('active', 'pending_review', 'suspended', 'withdrawn', 'expired', 'unavailable')),
  certificate_pdf_url TEXT NOT NULL DEFAULT '',
  public_notes TEXT NOT NULL DEFAULT '',
  is_public BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX halal_certificates_number_idx ON public.halal_certificates (certificate_number);
CREATE INDEX halal_certificates_company_idx ON public.halal_certificates (lower(company_name));
CREATE INDEX halal_certificates_status_idx ON public.halal_certificates (certification_status);

GRANT SELECT ON public.halal_certificates TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.halal_certificates TO authenticated;
GRANT ALL ON public.halal_certificates TO service_role;

ALTER TABLE public.halal_certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "halal_certificates_public_select"
ON public.halal_certificates
FOR SELECT
TO anon
USING (is_public = true);

CREATE POLICY "halal_certificates_authenticated_select"
ON public.halal_certificates
FOR SELECT
TO authenticated
USING (is_public = true OR (SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE POLICY "halal_certificates_admin_insert"
ON public.halal_certificates
FOR INSERT
TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE POLICY "halal_certificates_admin_update"
ON public.halal_certificates
FOR UPDATE
TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)))
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE POLICY "halal_certificates_admin_delete"
ON public.halal_certificates
FOR DELETE
TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE TABLE public.halal_certificate_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_id UUID NOT NULL REFERENCES public.halal_certificates(id) ON DELETE CASCADE,
  changed_by UUID,
  action TEXT NOT NULL,
  previous_status TEXT,
  new_status TEXT,
  changes JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX halal_certificate_history_cert_idx ON public.halal_certificate_history (certificate_id, created_at DESC);

GRANT SELECT, INSERT ON public.halal_certificate_history TO authenticated;
GRANT ALL ON public.halal_certificate_history TO service_role;

ALTER TABLE public.halal_certificate_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "halal_certificate_history_admin_select"
ON public.halal_certificate_history
FOR SELECT
TO authenticated
USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE POLICY "halal_certificate_history_admin_insert"
ON public.halal_certificate_history
FOR INSERT
TO authenticated
WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));