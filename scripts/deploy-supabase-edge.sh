#!/usr/bin/env bash
# Deploy all Edge Functions to a Supabase project (does not touch Vite .env).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REF="${SUPABASE_PROJECT_REF:-snexvoxguqtokyjascyv}"

if ! command -v npx >/dev/null; then
  echo "npx requis"
  exit 1
fi

if [[ -z "${SUPABASE_ACCESS_TOKEN:-}" ]]; then
  echo "Exporte SUPABASE_ACCESS_TOKEN (Dashboard → Account → Access Tokens) ou : npx supabase login"
  npx supabase@latest login || true
fi

cd "$ROOT"
echo "Link + deploy → $REF"
npx supabase@latest link --project-ref "$REF" || {
  echo "Link a échoué — vérifie le token / droits sur le projet."
  exit 1
}

npx supabase@latest functions deploy --project-ref "$REF"
echo "Fonctions déployées."