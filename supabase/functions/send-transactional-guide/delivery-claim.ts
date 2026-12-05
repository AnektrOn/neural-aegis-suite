type DeliveryError = { code: string } | null
type DeliveryRow = { status: string; created_at: string }
interface DeliveryQuery {
  eq(column: string, value: string): DeliveryQuery
  select(columns: string): DeliveryQuery
  maybeSingle(): PromiseLike<{ data: DeliveryRow | null; error: DeliveryError }>
}
interface DeliveryClient {
  from(table: string): {
    insert(values: Record<string, string>): PromiseLike<{ error: DeliveryError }>
    select(columns: string): DeliveryQuery
    update(values: Record<string, string | null>): DeliveryQuery
  }
}

// Longer than a normal SMTP request; active sends must not be reclaimed.
export const GUIDE_SEND_LEASE_MS = 10 * 60 * 1000

export async function claimGuideDelivery(
  admin: DeliveryClient,
  eventKey: string,
  email: string,
  now = new Date(),
): Promise<{ state: 'claimed'; claimedAt: string } | { state: 'sent' | 'busy' | 'error' }> {
  const claimedAt = now.toISOString()
  const { error } = await admin.from('activity_email_deliveries').insert({
    event_key: eventKey,
    recipient_email: email,
    status: 'sending',
    created_at: claimedAt,
  })
  if (!error) return { state: 'claimed', claimedAt }
  if (error.code !== '23505') return { state: 'error' }

  const { data: existing, error: readError } = await admin
    .from('activity_email_deliveries')
    .select('status, created_at')
    .eq('event_key', eventKey)
    .eq('recipient_email', email)
    .maybeSingle()
  if (readError || !existing) return { state: 'error' }
  if (existing.status === 'sent') return { state: 'sent' }

  const expired = existing.status === 'sending' &&
    Date.parse(existing.created_at) <= now.getTime() - GUIDE_SEND_LEASE_MS
  if (existing.status !== 'failed' && !expired) return { state: 'busy' }

  // Compare-and-swap: only one retry can acquire this exact previous attempt.
  const { data: reclaimed, error: reclaimError } = await admin
    .from('activity_email_deliveries')
    .update({ status: 'sending', created_at: claimedAt, error_message: null, sent_at: null })
    .eq('event_key', eventKey)
    .eq('recipient_email', email)
    .eq('status', existing.status)
    .eq('created_at', existing.created_at)
    .select('event_key')
    .maybeSingle()
  if (reclaimError) return { state: 'error' }
  return reclaimed ? { state: 'claimed', claimedAt } : { state: 'busy' }
}