import { describe, expect, it } from 'vitest'
import {
  decideInvite,
  INVITE_RESEND_COOLDOWN_MS,
  INVITE_SEND_LEASE_MS,
} from '../../supabase/functions/guest-account-invite/invite-rules'

const now = new Date('2026-12-11T02:00:00.000Z')
const ago = (ms: number) => new Date(now.getTime() - ms).toISOString()

describe('guest account invite', () => {
  it('sends the password link automatically the first time', () => {
    expect(decideInvite(null, now, false)).toBe('send')
  })

  it('does not send the automatic email twice to the same guest', () => {
    const row = { status: 'sent', created_at: ago(3_600_000), sent_at: ago(3_600_000) }
    expect(decideInvite(row, now, false)).toBe('already_sent')
  })

  it('lets the guest ask for a new link, but not within the cooldown', () => {
    const old = { status: 'sent', created_at: ago(3_600_000), sent_at: ago(3_600_000) }
    const fresh = { status: 'sent', created_at: ago(1_000), sent_at: ago(INVITE_RESEND_COOLDOWN_MS - 1) }
    expect(decideInvite(old, now, true)).toBe('send')
    expect(decideInvite(fresh, now, true)).toBe('already_sent')
  })

  it('retries after a failed send', () => {
    expect(decideInvite({ status: 'failed', created_at: ago(5_000), sent_at: null }, now, false)).toBe('send')
  })

  it('keeps an active send locked and reclaims a stuck one', () => {
    expect(decideInvite({ status: 'sending', created_at: ago(1_000), sent_at: null }, now, true)).toBe('busy')
    expect(decideInvite({ status: 'sending', created_at: ago(INVITE_SEND_LEASE_MS + 1), sent_at: null }, now, false)).toBe('send')
  })
})
