-- Role helpers: caller may only test their own identity (service contexts excepted); disabled accounts lose privileges.
CREATE OR REPLACE FUNCTION public.is_superadmin(_uid uuid DEFAULT auth.uid())
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT (_uid = auth.uid() OR COALESCE(auth.role(), 'service_role') = 'service_role')
    AND EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = _uid
        AND role IN ('superadmin'::public.app_role, 'admin'::public.app_role)
    )
    AND NOT EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = _uid AND p.is_disabled IS TRUE
    );
$function$;

CREATE OR REPLACE FUNCTION public.is_company_admin(_uid uuid DEFAULT auth.uid())
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT (_uid = auth.uid() OR COALESCE(auth.role(), 'service_role') = 'service_role')
    AND EXISTS (
      SELECT 1 FROM public.company_memberships
      WHERE user_id = _uid AND role = 'company_admin'
    )
    AND NOT EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.id = _uid AND p.is_disabled IS TRUE
    );
$function$;

CREATE OR REPLACE FUNCTION public.can_view_employee(_viewer uuid, _subject uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT
    _viewer IS NOT NULL
    AND _subject IS NOT NULL
    AND (_viewer = auth.uid() OR COALESCE(auth.role(), 'service_role') = 'service_role')
    AND (
      _viewer = _subject
      OR public.is_superadmin(_viewer)
      OR (
        public.is_company_admin(_viewer)
        AND EXISTS (
          SELECT 1
          FROM public.company_memberships mv
          WHERE mv.user_id = _viewer
            AND mv.role = 'company_admin'
            AND (
              EXISTS (
                SELECT 1 FROM public.company_memberships ms
                WHERE ms.user_id = _subject AND ms.company_id = mv.company_id
              )
              OR EXISTS (
                SELECT 1 FROM public.profiles s
                WHERE s.id = _subject AND s.company_id = mv.company_id
              )
            )
        )
      )
    );
$function$;

-- Removing a company-admin membership also removes the stale role row.
CREATE OR REPLACE FUNCTION public.sync_company_admin_role_on_membership_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.company_memberships
    WHERE user_id = OLD.user_id AND role = 'company_admin'
  ) THEN
    DELETE FROM public.user_roles
    WHERE user_id = OLD.user_id AND role = 'company_admin'::public.app_role;
  END IF;
  RETURN NULL;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.sync_company_admin_role_on_membership_change() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_sync_company_admin_role ON public.company_memberships;
CREATE TRIGGER trg_sync_company_admin_role
AFTER DELETE OR UPDATE OF role, user_id ON public.company_memberships
FOR EACH ROW EXECUTE FUNCTION public.sync_company_admin_role_on_membership_change();

-- Voice usage: only the member, a platform admin, or the server.
CREATE OR REPLACE FUNCTION public.get_voice_usage_budget(p_user_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_caller UUID := auth.uid();
  v_period_start TIMESTAMPTZ;
  v_period_end TIMESTAMPTZ;
  v_used INT;
  v_limit INT;
  v_profile_limit INT;
  v_default_limit INT;
BEGIN
  IF p_user_id IS NULL THEN
    RAISE EXCEPTION 'user_id required';
  END IF;

  IF v_caller IS NULL THEN
    IF COALESCE(auth.role(), 'service_role') <> 'service_role' THEN
      RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
    END IF;
  ELSIF v_caller <> p_user_id THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.user_roles ur
      WHERE ur.user_id = v_caller AND ur.role IN ('admin', 'superadmin')
    ) THEN
      RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
    END IF;
  END IF;

  v_period_start := date_trunc('month', now() AT TIME ZONE 'utc') AT TIME ZONE 'utc';
  v_period_end := (v_period_start + INTERVAL '1 month');

  v_used := public.sum_voice_month_used_seconds(p_user_id, v_period_start, v_period_end);

  SELECT p.voice_monthly_limit_seconds INTO v_profile_limit
  FROM public.profiles p
  WHERE p.id = p_user_id;

  SELECT COALESCE(s.voice_monthly_limit_seconds, 10800) INTO v_default_limit
  FROM public.elevenlabs_settings s
  WHERE s.id = true;

  v_limit := COALESCE(v_profile_limit, v_default_limit);

  RETURN jsonb_build_object(
    'period_start', to_char(v_period_start AT TIME ZONE 'utc', 'YYYY-MM-DD"T00:00:00Z"'),
    'period_end', to_char(v_period_end AT TIME ZONE 'utc', 'YYYY-MM-DD"T00:00:00Z"'),
    'used_seconds', v_used,
    'limit_seconds', v_limit,
    'remaining_seconds', GREATEST(v_limit - v_used, 0)
  );
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.get_voice_usage_budget(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_voice_usage_budget(uuid) TO authenticated, service_role;

-- Rate limiter: server only.
REVOKE EXECUTE ON FUNCTION public.check_service_rate_limit(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_service_rate_limit(text, integer, integer) TO service_role;

-- Affiliates: an admin cannot manage their own ambassador record or commissions (superadmin excepted).
CREATE OR REPLACE FUNCTION public.admin_create_affiliate_by_user(p_user_id uuid, p_code text, p_rate numeric DEFAULT 0.20)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE v_code text := lower(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9_-]', '', 'g'));
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'forbidden'; END IF;
  IF length(v_code) < 3 THEN RETURN jsonb_build_object('ok', false, 'reason', 'invalid_code'); END IF;
  IF p_user_id IS NULL THEN RETURN jsonb_build_object('ok', false, 'reason', 'unknown_user'); END IF;
  IF p_user_id = auth.uid() AND NOT public.has_role(auth.uid(), 'superadmin') THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'self_not_allowed');
  END IF;
  IF EXISTS (SELECT 1 FROM public.affiliates WHERE code = v_code AND user_id <> p_user_id) THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'code_taken');
  END IF;
  INSERT INTO public.affiliates (user_id, code, commission_rate)
  VALUES (p_user_id, v_code, p_rate)
  ON CONFLICT (user_id) DO UPDATE SET code = EXCLUDED.code, commission_rate = EXCLUDED.commission_rate, status = 'active';
  INSERT INTO public.notifications (user_id, title, message, type, link)
  VALUES (p_user_id, 'Programme Ambassadeur activé',
    'Votre lien de parrainage est disponible dans votre espace Ambassadeur.', 'info', '/ambassadeur');
  RETURN jsonb_build_object('ok', true, 'code', v_code);
END; $function$;

CREATE OR REPLACE FUNCTION public.admin_create_affiliate(p_email text, p_code text, p_rate numeric DEFAULT 0.20)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE v_uid uuid; v_code text := lower(regexp_replace(coalesce(p_code, ''), '[^a-zA-Z0-9_-]', '', 'g'));
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'forbidden'; END IF;
  IF length(v_code) < 3 THEN RETURN jsonb_build_object('ok', false, 'reason', 'invalid_code'); END IF;
  SELECT id INTO v_uid FROM auth.users WHERE lower(email) = lower(p_email);
  IF v_uid IS NULL THEN RETURN jsonb_build_object('ok', false, 'reason', 'unknown_user'); END IF;
  IF v_uid = auth.uid() AND NOT public.has_role(auth.uid(), 'superadmin') THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'self_not_allowed');
  END IF;
  IF EXISTS (SELECT 1 FROM public.affiliates WHERE code = v_code) THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'code_taken');
  END IF;
  INSERT INTO public.affiliates (user_id, code, commission_rate)
  VALUES (v_uid, v_code, p_rate)
  ON CONFLICT (user_id) DO UPDATE SET code = EXCLUDED.code, commission_rate = EXCLUDED.commission_rate, status = 'active';
  INSERT INTO public.notifications (user_id, title, message, type, link)
  VALUES (v_uid, 'Programme Ambassadeur activé',
    'Votre lien de parrainage est disponible dans votre espace Ambassadeur.', 'info', '/ambassadeur');
  RETURN jsonb_build_object('ok', true);
END; $function$;

CREATE OR REPLACE FUNCTION public.admin_set_commission_status(p_ids uuid[], p_status text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'forbidden'; END IF;
  IF p_status NOT IN ('pending', 'approved', 'paid', 'rejected') THEN
    RETURN jsonb_build_object('ok', false, 'reason', 'invalid_status');
  END IF;
  UPDATE public.affiliate_commissions
  SET status = p_status, paid_at = CASE WHEN p_status = 'paid' THEN now() ELSE NULL END
  WHERE id = ANY(p_ids)
    AND (
      public.has_role(auth.uid(), 'superadmin')
      OR affiliate_id NOT IN (SELECT a.id FROM public.affiliates a WHERE a.user_id = auth.uid())
    );
  RETURN jsonb_build_object('ok', true);
END; $function$;

DROP POLICY IF EXISTS affiliate_commissions_admin_all ON public.affiliate_commissions;
CREATE POLICY affiliate_commissions_admin_select ON public.affiliate_commissions
  FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY affiliate_commissions_admin_insert ON public.affiliate_commissions
  FOR INSERT TO authenticated
  WITH CHECK (
    (select public.has_role((select auth.uid()), 'admin'))
    AND ((select public.has_role((select auth.uid()), 'superadmin'))
      OR affiliate_id NOT IN (SELECT a.id FROM public.affiliates a WHERE a.user_id = (select auth.uid())))
  );
CREATE POLICY affiliate_commissions_admin_update ON public.affiliate_commissions
  FOR UPDATE TO authenticated
  USING (
    (select public.has_role((select auth.uid()), 'admin'))
    AND ((select public.has_role((select auth.uid()), 'superadmin'))
      OR affiliate_id NOT IN (SELECT a.id FROM public.affiliates a WHERE a.user_id = (select auth.uid())))
  )
  WITH CHECK (
    (select public.has_role((select auth.uid()), 'admin'))
    AND ((select public.has_role((select auth.uid()), 'superadmin'))
      OR affiliate_id NOT IN (SELECT a.id FROM public.affiliates a WHERE a.user_id = (select auth.uid())))
  );
CREATE POLICY affiliate_commissions_admin_delete ON public.affiliate_commissions
  FOR DELETE TO authenticated
  USING (
    (select public.has_role((select auth.uid()), 'admin'))
    AND ((select public.has_role((select auth.uid()), 'superadmin'))
      OR affiliate_id NOT IN (SELECT a.id FROM public.affiliates a WHERE a.user_id = (select auth.uid())))
  );

DROP POLICY IF EXISTS affiliates_admin_all ON public.affiliates;
CREATE POLICY affiliates_admin_insert ON public.affiliates
  FOR INSERT TO authenticated
  WITH CHECK (
    (select public.has_role((select auth.uid()), 'admin'))
    AND ((select public.has_role((select auth.uid()), 'superadmin')) OR user_id <> (select auth.uid()))
  );
CREATE POLICY affiliates_admin_update ON public.affiliates
  FOR UPDATE TO authenticated
  USING (
    (select public.has_role((select auth.uid()), 'admin'))
    AND ((select public.has_role((select auth.uid()), 'superadmin')) OR user_id <> (select auth.uid()))
  )
  WITH CHECK (
    (select public.has_role((select auth.uid()), 'admin'))
    AND ((select public.has_role((select auth.uid()), 'superadmin')) OR user_id <> (select auth.uid()))
  );
CREATE POLICY affiliates_admin_delete ON public.affiliates
  FOR DELETE TO authenticated
  USING (
    (select public.has_role((select auth.uid()), 'admin'))
    AND ((select public.has_role((select auth.uid()), 'superadmin')) OR user_id <> (select auth.uid()))
  );