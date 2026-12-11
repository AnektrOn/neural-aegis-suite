// Decides whether the "keep your results" password-setup email may leave now.
export const INVITE_RESEND_COOLDOWN_MS = 60 * 1000
// Longer than a normal SMTP request; an active send must not be reclaimed.
export const INVITE_SEND_LEASE_MS = 2 * 60 * 1000

export type InviteRow = { status: string; created_at: string; sent_at: string | null }
export type InviteDecision = 'send' | 'already_sent' | 'busy'

export function decideInvite(existing: InviteRow | null, now: Date, resend: boolean): InviteDecision {
  if (!existing) return 'send'
  if (existing.status === 'sent') {
    if (!resend) return 'already_sent'
    const sentAt = Date.parse(existing.sent_at ?? existing.created_at)
    return now.getTime() - sentAt < INVITE_RESEND_COOLDOWN_MS ? 'already_sent' : 'send'
  }
  if (existing.status === 'sending') {
    return now.getTime() - Date.parse(existing.created_at) < INVITE_SEND_LEASE_MS ? 'busy' : 'send'
  }
  return 'send'
}

export function inviteEventKey(userId: string): string {
  return `guest_account_invite:${userId}`
}
