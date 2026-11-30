#!/usr/bin/env bash
# Restore local .backup dump to a Supabase project (does not touch app .env).
set -euo pipefail

PROJECT_REF="${SUPABASE_PROJECT_REF:-snexvoxguqtokyjascyv}"
BACKUP="${BACKUP_PATH:-$(cd "$(dirname "$0")/.." && pwd)/Backup BDD/neural-aegis-suite_261125.backup}"
PG_RESTORE="${PG_RESTORE:-/opt/homebrew/opt/postgresql@17/bin/pg_restore}"
LOG="${HOME}/supabase-restore.log"
CONN_LABEL=""

if [[ ! -f "$BACKUP" ]]; then
  echo "Backup introuvable: $BACKUP"
  exit 1
fi

if [[ ! -x "$PG_RESTORE" ]]; then
  echo "pg_restore 17 introuvable. Installe: brew install postgresql@17"
  exit 1
fi

configure_connection() {
  export PGPASSWORD="${1:-$PGPASSWORD}"
  export PGPORT="${SUPABASE_DB_PORT:-5432}"
  export PGDATABASE="postgres"
  export PGSSLMODE="require"

  if [[ -n "${SUPABASE_POOLER_HOST:-}" ]]; then
    export PGHOST="$SUPABASE_POOLER_HOST"
    export PGUSER="postgres.${PROJECT_REF}"
    unset PGHOSTADDR 2>/dev/null || true
    CONN_LABEL="pooler ${PGHOST}:${PGPORT} (user ${PGUSER})"
    return
  fi

  local direct_host="db.${PROJECT_REF}.supabase.co"
  local v4
  v4=$(dig +short "$direct_host" A 2>/dev/null | head -1 || true)
  local v6
  v6=$(dig +short "$direct_host" AAAA 2>/dev/null | head -1 || true)

  if [[ -n "$v4" ]]; then
    export PGHOST="$direct_host"
    export PGUSER="postgres"
    unset PGHOSTADDR 2>/dev/null || true
    CONN_LABEL="direct ${direct_host}"
    return
  fi

  if [[ -n "$v6" ]]; then
    # macOS / certains réseaux ne résolvent pas les hôtes sans enregistrement A (IPv4)
    export PGHOSTADDR="$v6"
    export PGUSER="postgres"
    unset PGHOST 2>/dev/null || true
    CONN_LABEL="direct IPv6 ${direct_host} → ${v6}"
    return
  fi

  echo "Impossible de résoudre ${direct_host}."
  echo "Dans Supabase → Settings → Database → Connection string → Session pooler (port 5432),"
  echo "copie l'hôte (ex. aws-0-….pooler.supabase.com) puis relance avec :"
  echo "  export SUPABASE_POOLER_HOST='TON_HOTE_POOLER'"
  exit 1
}

if [[ -z "${SUPABASE_DB_URL:-}" ]]; then
  echo "Mot de passe database du projet $PROJECT_REF (rien ne s'affiche quand tu tapes):"
  read -rs DB_PASSWORD
  echo
  configure_connection "$DB_PASSWORD"
else
  CONN_LABEL="URI (SUPABASE_DB_URL)"
fi

echo "Restauration vers $CONN_LABEL → log: $LOG"
echo "Des erreurs 'already exists' sur auth/storage sont souvent normales."

if [[ -n "${SUPABASE_DB_URL:-}" ]]; then
  "$PG_RESTORE" --dbname="$SUPABASE_DB_URL" --no-owner --no-acl --verbose "$BACKUP" 2>&1 | tee "$LOG"
else
  "$PG_RESTORE" -d postgres --no-owner --no-acl --verbose "$BACKUP" 2>&1 | tee "$LOG"
fi

echo "Terminé. Vérifie Table Editor et Authentication → Users sur le Dashboard."