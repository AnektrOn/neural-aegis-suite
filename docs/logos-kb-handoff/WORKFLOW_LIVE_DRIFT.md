# Dérive workflow live ElevenLabs vs repo

Comparaison du JSON exporté depuis le dashboard (déc. 2025) et de `supabase/functions/elevenlabs-knowledge/logos-workflow.json`.

## Diagnostic

| Zone | Live ElevenLabs (ton export) | Repo cible | Impact |
|------|------------------------------|------------|--------|
| **Triage `additional_prompt`** | Ancien pivot (« Caroline Myss, Jung… ») | Catalogue `02_SYNTHESES`, initiative novice, meta-KB interdit | L’utilisateur doit encore nommer les auteurs |
| **Edge `triage__analyse`** | Exige Jung / Myss / Blavatsky | Situation + acceptation lentille LOGOS | Peu de routage vers `analyse` sans jargon |
| **Edges `analyse__*`** | Noms d’auteurs | Signaux catalogue + « oui » après proposition | Idem |
| **Prismes KB** | `00_RAPPORT.md`, `01_RESUME.md`… (outputs membre, doublons) + doctrine entière sur balance | `02_SYNTHESES` + `04_RAPPORT_PRISME_*` uniquement | RAG mélange rapports Prisme / Deep Dive ; pas d’air-gap |
| **Nœud `myss`** | Orphelin (aucune edge) | Absent du template | Dette UI ancienne grille unique |
| **Perspective prompt** | « Équilibre, Lumière ou Ombre ? » seul | Langage simple + doctrine allégée | OK côté live mais KB prisme fausse |

Les `additional_knowledge_base: []` sur triage/guide/checkin/analyse en live sont **normaux** : la KB agent racine reste en héritage RAG ; seuls les nœuds « grilles » scopent des fichiers.

## Cause

Modifications faites **dans l’UI ElevenLabs** (KB par nœud, vieux nœud `myss`) **sans** repasser par `install_logos_workflow` depuis le repo après la livraison KB Drive.

## Remède (ordre)

1. Resync Drive → KB agent : les 3 `04_RAPPORT_PRISME_MYSS_ARCHETYPES_*_LEVEL1.md` visibles sur l’agent.
2. Deploy edge `elevenlabs-knowledge`.
3. **Admin → `install_logos_workflow`** pour l’utilisateur Note : écrase workflow + prompts + KB scopée des prismes ; supprime `myss`.
4. Ne pas re-attacher manuellement des `00_RAPPORT.md` sur les nœuds prisme dans l’UI (sauf décision produit explicite).

## Après install — test

- « Mon associé veut recalculer les parts » → analyse / People ou lentille contrat, sans dire Myss.
- « Je repousse le choix de ma DA » → décision + catalogue.