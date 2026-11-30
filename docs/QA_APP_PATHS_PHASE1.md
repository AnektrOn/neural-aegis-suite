# QA parcours AEGIS — phase 1

**Objectif :** valider les chemins publics et membre de façon reproductible, après l’audit SEO phase 1.

## Prérequis

| Variable | Défaut | Usage |
|----------|--------|--------|
| `AEGIS_BASE_URL` | `http://127.0.0.1:8080` | Cible du smoke |
| Session membre | `.tmp-ui-shots/auth.json` | Optionnel, pour `qa:member` |

1. `.env` avec `VITE_SUPABASE_*` (voir `.env.example`).
2. Terminal A : `npm run dev` (port **8080**).
3. Terminal B : scripts QA ci-dessous.

Audit **prod** (lecture seule, public) :  
`AEGIS_BASE_URL=https://aegis.humancatalystbeacon.com npm run qa:public`

## Scripts npm

| Commande | Rôle |
|----------|------|
| `npm run qa:public` | Parcours marketing + contrôle que `/journal`, etc. renvoient vers login |
| `npm run qa:member` | Tous les chemins membre (nécessite `--storage` pour résultats « ok ») |
| `npm run qa:paths` | Les deux à la suite |

### Membre authentifié

```bash
node scripts/ui-screenshots-save-auth.mjs --storage .tmp-ui-shots/auth.json
npm run qa:member -- --storage .tmp-ui-shots/auth.json
```

Sortie JSON : `.cursor/public-routes-smoke.json`, `.cursor/member-routes-audit.json`

## Matrice des parcours (priorité)

### P0 — Marketing (sans login)

- `/`, `/entreprise`, `/pricing`
- `/tools`, `/tools/ceo-decision-fatigue-index` (échantillon outil)
- `/blog`, `/blog/coach-ia-dirigeants-sparring-vocal`

**Succès :** pas d’error boundary, pas de redirect `/auth`, title ≠ homepage sur routes profondes.

### P1 — Funnel invité

- `/auth`, `/quiz`, `/redeem`, `/visitor`
- Pages légales `/privacy`, `/terms`

### P2 — Membre (session requise)

Liste dans `scripts/member-routes-audit.mjs` — dashboard, toolbox, journal, LOGOS voice, onboarding assessment, etc.

**Succès :** `severity: ok` dans le rapport JSON ; `blocked` = redirect auth/pricing attendu **sans** storage.

### P3 — Admin

Manuel ou storage superadmin : `/admin/*` (hors scope smoke automatisé phase 1).

## Critères d’échec (automatisés)

| Code | Signification |
|------|----------------|
| `error-boundary` | Crash React |
| `chunk-load-failed` | Lazy import cassé |
| `unexpected-auth` | Route publique poussée vers login |
| `looks-like-home-fallback` | Title homepage sur URL non-/ (SEO / routing) |
| `login-gate-open` | Route membre affichée sans session |

## Compléments manuels

- Checklist UI : [ui-ux-qa-checklist.md](./ui-ux-qa-checklist.md) (responsive, a11y, motion).
- SEO post-déploiement : [SEO_AUDIT_PHASE1.md](./SEO_AUDIT_PHASE1.md) § checklist.

## Skill agent

Parcours documentés pour l’agent : [.cursor/skills/verify-aegis/SKILL.md](../.cursor/skills/verify-aegis/SKILL.md).

## Phase 2 (backlog)

- Playwright `@playwright/test` en CI sur `qa:public` contre `vite preview`.
- Éditions newsletter + checkout Stripe en staging.
- Intégration plugin Cursor **playwright** pour exploration ponctuelle.