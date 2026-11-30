#!/usr/bin/env bash
# Apply repo migrations newer than a given version (for agent/MCP or manual psql).
# Does NOT touch app .env. Requires SUPABASE_DB_URL or same env as restore script.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
AFTER="${MIGRATE_AFTER:-20260914083634}"
PSQL="${PSQL:-/opt/homebrew/opt/postgresql@17/bin/psql}"

if [[ -z "${SUPABASE_DB_URL:-}" && -z "${PGHOSTADDR:-}" && -z "${PGHOST:-}" ]]; then
  echo "Configure DB like scripts/restore-supabase-backup.sh (password prompt) or export SUPABASE_DB_URL"
  exit 1
fi

run_sql() {
  if [[ -n "${SUPABASE_DB_URL:-}" ]]; then
    "$PSQL" "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 "$@"
  else
    "$PSQL" -v ON_ERROR_STOP=1 "$@"
  fi
}

echo "Migrations après ${AFTER} (ordre fichier):"
mapfile -t FILES < <(find "$ROOT/supabase/migrations" -name '*.sql' | while read -r f; do
  base=$(basename "$f")
  ver=${base%%_*}
  if [[ "$ver" > "$AFTER" ]]; then echo "$ver|$f"; fi
done | sort -t'|' -k1,1 | cut -d'|' -f2-)

for f in "${FILES[@]}"; do
  name=$(basename "$f" .sql)
  echo "=== $name ==="
  run_sql -f "$f"
  ver=${name%%_*}
  run_sql -c "INSERT INTO supabase_migrations.schema_migrations (version, name) VALUES ('$ver', '$name') ON CONFLICT (version) DO NOTHING;"
done

echo "Done. Last version:"
run_sql -c "SELECT version, name FROM supabase_migrations.schema_migrations ORDER BY version DESC LIMIT 3;"