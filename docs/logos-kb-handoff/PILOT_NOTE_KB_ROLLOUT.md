# Pilote Note — rollout KB (catalogue + prismes)

Résumé aligné livraison Drive + actions repo.

## Livré côté KB Drive (autre IA)

1. **Catalogue** — 12 lentilles + mapping 5 catégories Welcome en tête de `02_SYNTHESES_ET_AXIOMES_CLINIQUES.md` (`Ae8WCd6zvVTqvsODaLFC` après resync).
2. **Myss air-gap** — doctrine allégée + 3× `04_RAPPORT_PRISME_MYSS_ARCHETYPES_{BALANCE|LIGHT|SHADOW}_LEVEL1.md`.
3. **§0–§3** — Machiavel, Haanel, Corneille, Hall (+ auteurs workflow existants).
4. **Mémoire** — `lentilles_suggérées` dans `01_MEMOIRE_VIVE_RAW.md`.

## Livré côté repo (ce commit)

- `logos-workflow.json` : triage orienté Catalogue ; prismes scopés sur `04_RAPPORT_*` (plus doctrine entière sur balance).
- `install_logos_workflow` : résolution auto des IDs KB par **nom de fichier** ; refuse l’install si un fichier référencé sur un nœud manque (3 prismes `04_RAPPORT_PRISME_*`, 4 doctrines Machiavel/Haanel/Corneille/Hall, etc.).

## Checklist ops (dans l’ordre)

1. **Resync Drive → KB agent** `agent_5601m6tdhgsbftsvtkz20d9grfvj` (les 3 `04_RAPPORT_PRISME_*` doivent apparaître à la racine KB agent).
2. **Deploy** edge `elevenlabs-knowledge` (Lovable / Supabase).
3. **Admin** → action `install_logos_workflow` pour l’utilisateur Note (ou PATCH manuel workflow depuis dashboard si hors admin).
4. Si erreur `missing_kb` : liste des noms manquants → revoir sync / orthographe exacte des fichiers.
5. **Tests vocaux** (sans citer d’auteur) :
   - « Mon associé veut recalculer les parts sans parler du fond. »
   - « Je repousse le choix de ma DA. »

## Vérification ElevenLabs (lecture seule)

Sur l’agent, `conversation_config.agent.prompt.knowledge_base` doit contenir les noms exacts des trois `04_RAPPORT_PRISME_*`. Tant qu’ils n’y sont pas, l’install workflow échouera volontairement.