#!/usr/bin/env bash
# Matter toolbox stack: unit tests + per-slug automated validation (type design lab).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "== toolbox matter: vitest =="
npx vitest run \
  src/features/toolbox/nebula/toolboxEngineScenarios.test.ts \
  src/features/toolbox/nebula/toolboxMatterPilotRouting.test.ts \
  src/features/toolbox/nebula/pilots/toolboxMatterCamera.test.ts \
  src/features/toolbox/nebula/toolboxTypeDesignAutomatedValidation.test.ts \
  src/pages/dev/toolbox-type-design/

echo "== toolbox matter: per-slug automated validation =="
npx tsx scripts/validate-toolbox-type-design.ts --json="$ROOT/.cursor/toolbox-type-design-validation.json"

echo "validate-toolbox-matter: OK"