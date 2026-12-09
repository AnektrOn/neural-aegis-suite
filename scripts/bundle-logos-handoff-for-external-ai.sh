#!/usr/bin/env bash
# Génère un seul Markdown avec brief + code source LOGOS pour une IA externe (sans accès repo).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT_DIR="$ROOT/docs/logos-kb-handoff"
OUT="$OUT_DIR/LOGOS_SOURCE_BUNDLE.md"
mkdir -p "$OUT_DIR"

FILES=(
  "docs/logos-kb-authoring-brief-for-ai.md"
  "docs/logos-opening-paths.md"
  "docs/logos-kb-and-routing.md"
  "docs/logos-client-tools-spec.md"
  "docs/elevenlabs/logos-client-tools/logos-client-tools-all.json"
  "docs/elevenlabs/logos-client-tools/README.md"
  "supabase/functions/elevenlabs-knowledge/logos-workflow.json"
  "supabase/migrations/20261118120000_logos_path_prompts.sql"
  "supabase/functions/_shared/voice-session.ts"
  "supabase/functions/_shared/voice-onboarding-session.ts"
  "supabase/functions/_shared/voice-onboarding-kb.ts"
  "supabase/functions/_shared/onboarding-report-opening.ts"
  "supabase/functions/_shared/logos-entitlement.ts"
  "supabase/functions/agent-session/index.ts"
  "supabase/functions/logos-post-call/index.ts"
  "supabase/functions/elevenlabs-knowledge/onboarding-report-agent.spec.json"
  "src/services/agentSessionService.ts"
  "src/pages/WelcomeVoiceAgent.tsx"
  "src/components/voice/VoiceAgent.tsx"
  "src/features/logos/logosSessionInjection.ts"
  "src/features/logos/welcomePathDialogue.ts"
  "src/features/logos/logosPathService.ts"
  "src/features/logos/logosPathWeights.ts"
  "src/features/logos/useLogosPathChooser.tsx"
  "src/features/logos/LogosVoiceShell.tsx"
  "src/features/logos/LogosClientToolsRegistrar.tsx"
  "src/features/logos/LogosToolHostContext.tsx"
  "src/features/logos/logosActionableCatalog.ts"
  "src/features/logos/logosWrites.ts"
  "src/features/logos/logosTranscriptAssert.ts"
  "src/features/logos/constants.ts"
  "src/features/logos/dailyVoicePaths.ts"
  "src/features/logos/voiceFeedbackService.ts"
  "src/pages/dev/logos/LogosPathChooserOverlay.tsx"
)

{
  echo "# LOGOS — bundle source + brief (généré automatiquement)"
  echo ""
  echo "Généré le : $(date -u +"%Y-%m-%dT%H:%M:%SZ")"
  echo ""
  echo "Ce fichier est destiné à une **IA externe** qui rédige la Knowledge Base ElevenLabs."
  echo "Il contient le brief produit, la doc routing, le workflow JSON, les edge functions"
  echo "session/post-call, et le client React qui injecte chemins, tools et overrides."
  echo ""
  echo "**Agent pilote ElevenLabs :** \`agent_5601m6tdhgsbftsvtkz20d9grfvj\`"
  echo ""
  echo "---"
  echo ""

  echo "## Extrait : install_logos_workflow (edge \`elevenlabs-knowledge\`)"
  echo ""
  echo '```typescript'
  sed -n '516,565p' "$ROOT/supabase/functions/elevenlabs-knowledge/index.ts"
  echo '```'
  echo ""
  echo "---"
  echo ""

  for rel in "${FILES[@]}"; do
    abs="$ROOT/$rel"
    if [[ ! -f "$abs" ]]; then
      echo "## MISSING: $rel"
      echo ""
      continue
    fi
    ext="${rel##*.}"
    lang="$ext"
    case "$ext" in
      ts) lang="typescript" ;;
      tsx) lang="tsx" ;;
      json) lang="json" ;;
      sql) lang="sql" ;;
      md) lang="markdown" ;;
    esac
    echo "## FILE: \`$rel\`"
    echo ""
    echo "\`\`\`$lang"
    cat "$abs"
    echo '```'
    echo ""
    echo "---"
    echo ""
  done
} >"$OUT"

wc -l -c "$OUT" | awk '{print "Wrote", $2, "bytes,", $1, "lines ->", FILENAME}' FILENAME="$OUT"
echo "Done: $OUT"