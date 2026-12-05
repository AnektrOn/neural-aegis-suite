import { describe, expect, it } from 'vitest'
import { claimGuideDelivery, GUIDE_SEND_LEASE_MS } from '../../supabase/functions/send-transactional-guide/delivery-claim'

const now = new Date('2026-12-05T06:00:00.000Z')
const key = 'guide-dire-non-7j:fr:guide-test@example.com'
const email = 'guide-test@example.com'
type Row = { event_key: string; recipient_email: string; status: string; created_at: string; error_message?: string | null; sent_at?: string | null }

// In-memory database with atomic filtered updates, not pre-scripted responses.
function database(initial?: Row) {
  let row = initial ? { ...initial } : undefined
  const client = {
    from() {
      let update: Partial<Row> | undefined
      const filters: Partial<Row> = {}
      const query = {
        async insert(value: Row) {
          if (row) return { error: { code: '23505' } }
          row = { ...value }
          return { error: null }
        },
        select() { return query },
        eq(column: keyof Row, value: string) { Object.assign(filters, { [column]: value }); return query },
        update(value: Partial<Row>) { update = value; return query },
        async maybeSingle() {
          if (!row || !Object.entries(filters).every(([column, value]) => row?.[column as keyof Row] === value)) {
            return { data: null, error: null }
          }
          if (update) row = { ...row, ...update }
          return { data: { ...row }, error: null }
        },
      }
      return query
    },
  }
  return {
    client: client as unknown as Parameters<typeof claimGuideDelivery>[0],
    read: () => row,
    markFailed: () => { if (row) row.status = 'failed' },
  }
}

function previous(status: string, age = 0): Row {
  return { event_key: key, recipient_email: email, status, created_at: new Date(now.getTime() - age).toISOString(), error_message: 'Provider unavailable' }
}

describe('guide delivery retries', () => {
  it('allows a new send', async () => {
    const db = database()
    expect(await claimGuideDelivery(db.client, key, email, now)).toEqual({ state: 'claimed', claimedAt: now.toISOString() })
  })

  it('allows retry after a first send fails, using the same email, template and language', async () => {
    const db = database()
    await claimGuideDelivery(db.client, key, email, new Date(now.getTime() - 1000))
    db.markFailed()
    expect(await claimGuideDelivery(db.client, key, email, now)).toEqual({ state: 'claimed', claimedAt: now.toISOString() })
    expect(db.read()?.status).toBe('sending')
    expect(db.read()?.error_message).toBeNull()
  })

  it('does not resend an already sent guide', async () => {
    const db = database(previous('sent'))
    expect(await claimGuideDelivery(db.client, key, email, now)).toEqual({ state: 'sent' })
    expect(db.read()?.status).toBe('sent')
  })

  it('keeps an active send locked', async () => {
    const db = database(previous('sending', GUIDE_SEND_LEASE_MS - 1))
    expect(await claimGuideDelivery(db.client, key, email, now)).toEqual({ state: 'busy' })
  })

  it('recovers a send stuck after a crash once its ten-minute lease expires', async () => {
    const db = database(previous('sending', 10 * 60 * 1000))
    expect(await claimGuideDelivery(db.client, key, email, now)).toEqual({ state: 'claimed', claimedAt: now.toISOString() })
  })

  it('allows only one of two concurrent retries to send', async () => {
    const db = database(previous('failed', 1000))
    const results = await Promise.all([
      claimGuideDelivery(db.client, key, email, now),
      claimGuideDelivery(db.client, key, email, now),
    ])
    expect(results.map(result => result.state).sort()).toEqual(['busy', 'claimed'])
  })
})