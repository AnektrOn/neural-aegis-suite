CREATE OR REPLACE FUNCTION public.publish_app_release(p_release_id uuid)
 RETURNS app_releases
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _row public.app_releases%ROWTYPE;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'forbidden';
  END IF;

  SELECT * INTO _row FROM public.app_releases WHERE id = p_release_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'release_not_found';
  END IF;

  PERFORM set_config('app.release_publish', '1', true);

  UPDATE public.app_releases
    SET is_published = false
    WHERE platform = _row.platform AND id <> p_release_id AND is_published = true;

  UPDATE public.app_releases
    SET is_published = true,
        published_at = COALESCE(published_at, now())
    WHERE id = p_release_id
    RETURNING * INTO _row;

  PERFORM set_config('app.release_publish', '', true);

  RETURN _row;
END;
$function$;

CREATE OR REPLACE FUNCTION public.guard_app_release_publication()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.is_published AND COALESCE(auth.role(), 'service_role') <> 'service_role' THEN
      RAISE EXCEPTION 'publish_through_release_flow' USING ERRCODE = '42501';
    END IF;
    RETURN NEW;
  END IF;

  IF NEW.is_published IS DISTINCT FROM OLD.is_published THEN
    IF COALESCE(current_setting('app.release_publish', true), '') <> '1'
       AND COALESCE(auth.role(), 'service_role') <> 'service_role' THEN
      RAISE EXCEPTION 'publish_through_release_flow' USING ERRCODE = '42501';
    END IF;
    IF NEW.is_published = false THEN
      NEW.apk_public_url := '';
    END IF;
  END IF;
  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS trg_guard_app_release_publication ON public.app_releases;
CREATE TRIGGER trg_guard_app_release_publication
BEFORE INSERT OR UPDATE ON public.app_releases
FOR EACH ROW EXECUTE FUNCTION public.guard_app_release_publication();