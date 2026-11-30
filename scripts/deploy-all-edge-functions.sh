#!/usr/bin/env bash
# Deploy les 31 Edge Functions (snexvoxguqtokyjascyv). Ne touche pas Vite .env.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REF="${SUPABASE_PROJECT_REF:-snexvoxguqtokyjascyv}"

cd "$ROOT"

if [[ -z "${SUPABASE_ACCESS_TOKEN:-}" ]]; then
  echo "→ Connexion Supabase (ouvre le navigateur)…"
  npx supabase@latest login
fi

echo "→ Link $REF"
npx supabase@latest link --project-ref "$REF"

echo "→ Deploy toutes les functions (voir supabase/config.toml pour verify_jwt)"
npx supabase@latest functions deploy --project-ref "$REF"

echo "OK. Vérifie Dashboard → Edge Functions."