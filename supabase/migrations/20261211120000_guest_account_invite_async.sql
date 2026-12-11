-- Fire guest password-setup invites from SQL (pg_net + internal secret).
-- Edge function: guest-account-invite (must be deployed before the one-shot below works).

CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;

CREATE OR REPLACE FUNCTION public.invite_guest_account_async(
  p_user_id UUID,
  p_locale TEXT DEFAULT 'fr',
  p_resend BOOLEAN DEFAULT false
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  _url TEXT;
  _key TEXT;
  _locale TEXT;
BEGIN
  IF p_user_id IS NULL THEN
    RETURN;
  END IF;

  _locale := CASE WHEN lower(coalesce(p_locale, 'fr')) = 'en' THEN 'en' ELSE 'fr' END;

  _url := COALESCE(
    NULLIF(current_setting('app.settings.supabase_url', true), ''),
    'https://YOUR_PROJECT.supabase.co'
  ) || '/functions/v1/guest-account-invite';

  SELECT decrypted_secret INTO _key
  FROM vault.decrypted_secrets
  WHERE name = 'export_internal_secret'
  LIMIT 1;

  IF _key IS NULL OR _key = '' THEN
    RAISE WARNING 'invite_guest_account_async: vault secret export_internal_secret is not configured';
    RETURN;
  END IF;

  PERFORM net.http_post(
    url := _url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-internal-secret', _key
    ),
    body := jsonb_build_object(
      'user_id', p_user_id,
      'locale', _locale,
      'resend', coalesce(p_resend, false)
    ),
    timeout_milliseconds := 20000
  );
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'invite_guest_account_async failed: %', SQLERRM;
END;
$$;

REVOKE ALL ON FUNCTION public.invite_guest_account_async(UUID, TEXT, BOOLEAN) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.invite_guest_account_async(UUID, TEXT, BOOLEAN) TO service_role;

-- Retroactive invite for Elke (guest quiz completed, password link never sent).
SELECT public.invite_guest_account_async(
  '3407c507-749e-45b5-b4f3-4840d95592d8'::uuid,
  'fr',
  true
);

-- Verify after a few seconds (run manually if needed):
-- SELECT event_key, recipient_email, status, sent_at, error_message
-- FROM public.activity_email_deliveries
-- WHERE event_key = 'guest_account_invite:3407c507-749e-45b5-b4f3-4840d95592d8';
