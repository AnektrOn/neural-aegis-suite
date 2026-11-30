#!/usr/bin/env bash
# Deploie les Edge Functions sur snexvoxguqtokyjascyv (sans toucher .env Vite).
# Token : export SUPABASE_ACCESS_TOKEN='sbp_...' OU scripts/.supabase-access-token (1 ligne)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROJECT_REF="snexvoxguqtokyjascyv"
TOKEN_FILE="$ROOT/scripts/.supabase-access-token"

if [[ -z "${SUPABASE_ACCESS_TOKEN:-}" ]] && [[ -f "$TOKEN_FILE" ]]; then
  SUPABASE_ACCESS_TOKEN="$(tr -d '[:space:]' < "$TOKEN_FILE")"
  export SUPABASE_ACCESS_TOKEN
fi

if [[ -z "${SUPABASE_ACCESS_TOKEN:-}" ]]; then
  echo ""
  echo "Colle ton Access Token Supabase (rien ne s'affiche), puis Entree :"
  read -rs SUPABASE_ACCESS_TOKEN
  echo ""
  export SUPABASE_ACCESS_TOKEN
fi

if [[ -z "${SUPABASE_ACCESS_TOKEN:-}" ]]; then
  echo "Erreur: token vide. Utilise scripts/.supabase-access-token ou export SUPABASE_ACCESS_TOKEN"
  exit 1
fi

if [[ ! "$SUPABASE_ACCESS_TOKEN" =~ ^sbp_[a-zA-Z0-9_-]+$ ]]; then
  echo "Erreur: ce n'est pas un Access Token Supabase (il doit commencer par sbp_)."
  echo "Dashboard: https://supabase.com/dashboard/account/tokens"
  echo "Ne confonds pas avec sb_publishable_... ou eyJ... (cle API du projet)."
  exit 1
fi

cd "$ROOT"
echo "Connexion au projet ${PROJECT_REF}..."
npx supabase@latest link --project-ref "${PROJECT_REF}"

echo "Deploiement des Edge Functions (plusieurs minutes)..."
npx supabase@latest functions deploy --project-ref "${PROJECT_REF}" --yes

SECRETS_FILE="$ROOT/scripts/supabase-edge-secrets.env"
if [[ -f "$SECRETS_FILE" ]]; then
  echo "Envoi des secrets depuis supabase-edge-secrets.env..."
  npx supabase@latest secrets set --env-file "$SECRETS_FILE" --project-ref "${PROJECT_REF}"
else
  echo ""
  echo "Secrets non envoyes: fichier $SECRETS_FILE absent."
  echo "  cp scripts/supabase-edge-secrets.env.example scripts/supabase-edge-secrets.env"
  echo "  puis relance: bash scripts/setup-new-supabase.sh"
fi

echo ""
echo "OK. Dashboard: https://supabase.com/dashboard/project/${PROJECT_REF}/functions"