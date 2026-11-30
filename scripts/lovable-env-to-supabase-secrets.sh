#!/usr/bin/env bash
# Extrat les variables Edge depuis un export Lovable (.env) → supabase-edge-secrets.env
# Usage: bash scripts/lovable-env-to-supabase-secrets.sh /chemin/vers/lovable.env
set -euo pipefail

SRC="${1:-}"
OUT="$(cd "$(dirname "$0")" && pwd)/supabase-edge-secrets.env"

if [[ -z "$SRC" ]] || [[ ! -f "$SRC" ]]; then
  echo "Usage: bash scripts/lovable-env-to-supabase-secrets.sh /chemin/vers/ton-export-lovable.env"
  exit 1
fi

# Noms acceptés côté Edge (hors VITE_* et anciennes refs Supabase Lovable)
KEEP_REGEX='^(APP_BASE_URL|STRIPE_|ELEVENLABS_|SMTP_|RESEND_|NEWSLETTER_|GOOGLE_|LOVABLE_|LOGOS_|ONBOARDING_|EXECUTIVE_|FCM_|VAPID_)'

{
  echo "# Généré depuis Lovable — $(date -u +%Y-%m-%dT%H:%MZ)"
  echo "# Vérifie STRIPE_WEBHOOK_SECRET (nouveau webhook sur snexvoxguqtokyjascyv si besoin)"
  echo ""
  grep -E "$KEEP_REGEX" "$SRC" | grep -v '^VITE_' || true
} > "$OUT"

echo "Écrit: $OUT ($(grep -c '=' "$OUT" || true) lignes)"
echo "Puis: bash scripts/setup-new-supabase.sh"