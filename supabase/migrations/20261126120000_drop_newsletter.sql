-- Retire newsletter (product removed): drop queue, editions, subscribers and RPCs.

DROP TRIGGER IF EXISTS newsletter_subscribers_updated_at ON public.newsletter_subscribers;
DROP TRIGGER IF EXISTS newsletter_editions_updated_at ON public.newsletter_editions;

DROP FUNCTION IF EXISTS public.dispatch_newsletter_email_queue(integer);
DROP FUNCTION IF EXISTS public.enqueue_newsletter_edition_emails(uuid);
DROP FUNCTION IF EXISTS public.enqueue_newsletter_welcome_email(text, text);
DROP FUNCTION IF EXISTS public.notify_newsletter_edition_in_app(uuid);
DROP FUNCTION IF EXISTS public.notify_newsletter_welcome_in_app(uuid, text);
DROP FUNCTION IF EXISTS public.notify_newsletter_welcome_in_app(uuid);
DROP FUNCTION IF EXISTS public.publish_newsletter_edition(uuid);
DROP FUNCTION IF EXISTS public.confirm_newsletter(text);
DROP FUNCTION IF EXISTS public.unsubscribe_newsletter(text, text);
DROP FUNCTION IF EXISTS public.unsubscribe_newsletter(text);
DROP FUNCTION IF EXISTS public.subscribe_newsletter(text, text, text);

DROP TABLE IF EXISTS public.newsletter_email_queue;
DROP TABLE IF EXISTS public.newsletter_editions;
DROP TABLE IF EXISTS public.newsletter_subscribers;