import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { sendTemplateEmail } from '../_shared/transactional-email-templates/send-email.ts'
import { claimGuideDelivery } from './delivery-claim.ts'

const ALLOWED_TEMPLATES = new Set([
  'guide-7j-arbitrages-soir',
  'guide-cout-inaction-7j',
  'guide-dire-non-7j',
  'guide-coaching-reel-7j',
])

function isValidEmail(value: string): boolean {
  const v = value.trim().toLowerCase()
  if (v.length > 254 || v.length < 5) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  let body: { email?: string; firstName?: string; template?: string; locale?: string }
  try {
    body = await req.json()
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  const template = (body.template ?? 'guide-7j-arbitrages-soir').trim()
  if (!ALLOWED_TEMPLATES.has(template)) {
    return new Response(JSON.stringify({ error: 'Unknown template' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  const email = (body.email ?? '').trim().toLowerCase()
  if (!isValidEmail(email)) {
    return new Response(JSON.stringify({ error: 'Invalid email' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  // Names only: letters, spaces, hyphens and apostrophes, so the email carries no caller-written message or link.
  const cleanedFirstName = typeof body.firstName === 'string'
    ? body.firstName.replace(/[^\p{L}\p{M} '’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40)
    : ''
  const firstName = cleanedFirstName || undefined
  const locale = body.locale === 'en' ? 'en' : 'fr'

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!supabaseUrl || !serviceKey) {
    return new Response(JSON.stringify({ error: 'Server configuration error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  const admin = createClient(supabaseUrl, serviceKey)
  const eventKey = `${template}:${locale}:${email}`

  const claim = await claimGuideDelivery(admin, eventKey, email)
  if (claim.state === 'sent') {
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
  if (claim.state !== 'claimed') {
    return new Response(JSON.stringify({
      error: claim.state === 'busy' ? 'Email send in progress. Please retry later.' : 'Could not queue send',
    }), {
      status: 503,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  try {
    await sendTemplateEmail(template, email, {
      templateData: { firstName, locale },
      idempotencyKey: eventKey,
      replyTo: 'contact@protocolenomos.com',
    })
    await admin
      .from('activity_email_deliveries')
      .update({ status: 'sent', sent_at: new Date().toISOString() })
      .eq('event_key', eventKey)
      .eq('recipient_email', email)
      .eq('created_at', claim.claimedAt)
      .eq('status', 'sending')

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Send failed'
    console.error('guide email send failed', message)
    await admin
      .from('activity_email_deliveries')
      .update({ status: 'failed', error_message: message })
      .eq('event_key', eventKey)
      .eq('recipient_email', email)
      .eq('created_at', claim.claimedAt)
      .eq('status', 'sending')

    return new Response(JSON.stringify({ error: 'Email delivery failed' }), {
      status: 502,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})