#!/usr/bin/env bash
# Push Edge Function secrets to linked Supabase project (not Vite .env).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENV_FILE="${1:-$ROOT/scripts/supabase-edge-secrets.env}"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Crée $ENV_FILE depuis scripts/supabase-edge-secrets.env.example"
  exit 1
fi

if [[ "${SUPABASE_PROJECT_REF:-}" == "" ]]; then
  SUPABASE_PROJECT_REF="snexvoxguqtokyjascyv"
fi

echo "Secrets → project $SUPABASE_PROJECT_REF"
npx supabase@latest secrets set --env-file "$ENV_FILE" --project-ref "$SUPABASE_PROJECT_REF"
echo "OK."