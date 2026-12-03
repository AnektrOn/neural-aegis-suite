---
titre: demand-hijacking-playbook-ops
stade: brouillon
domaine: BUS
author: Léo Conesa
updated: Décembre 2026
---

# Playbook — Détournement de demande (pages comparatives)

## Déployé (P0 → P2)

| Semaine | URL | Statut |
| --- | --- | --- |
| S1 | `/alternatives/rewind-limitless` | Live (registry) |
| S2 | `/vs/executive-coaching` | Live (registry) |
| S3 | `/alternatives/vistage-ypo` | Live (registry) |
| S4 | `/vs/notion-second-brain` | Live (registry) |
| S5 | `/solutions/co-founder-dispute-resolution` | Live (registry) |
| S6 | `/comparatif/best-pkm-second-brain` | Live (registry) |
| S7 | `/comparatif/best-executive-ai-assistants` | Live (registry) |
| S8 | `/alternatives/eu-lifelogging-2027` | Live (registry) |

## Backlog roadmap

| Priorité | Sujet | URL cible |
| --- | --- | --- |
| P3 | (réserve) Granola / meeting AI EU | `/alternatives/meeting-ai-eu` |

## Code

- Registry : `src/pages/comparatives/comparativeRegistry.ts`
- Hub : `/comparatifs`
- Prerender : `scripts/seoPrerender.ts` (module comparatives)
- CTA standard : audit `/quiz` via `ComparativeAuditCta`