# Handoff IA externe — KB LOGOS + code source

Pour rédiger la Knowledge Base sans accès au repo Cursor :

## 1. Générer le bundle (sur machine avec le clone)

```bash
bash scripts/bundle-logos-handoff-for-external-ai.sh
```

Produit : **`LOGOS_SOURCE_BUNDLE.md`** (un seul fichier, ~plusieurs Mo).

## 2. Envoyer à l’autre IA

1. Joindre **`docs/logos-kb-handoff/LOGOS_SOURCE_BUNDLE.md`** (upload fichier ou collage par morceaux si limite de taille).
2. Joindre les **exports Markdown actuels** de ta KB Drive (doctrine, synthèses, etc.).
3. Premier message suggéré :

   > Tu reçois le bundle source LOGOS (app + workflow + injection session). Tu n’as pas le repo live. Lis d’abord `docs/logos-kb-authoring-brief-for-ai.md` dans le bundle (section COPIE), puis le `logos-workflow.json` et `logosSessionInjection.ts`. Ta mission : réécrire la KB pour que l’agent propose les lentilles (Myss/Jung/Blavatsky/prismes) aux novices sans qu’ils citent les auteurs. Livrable : MD prêts Drive.

## 3. Contenu du bundle

| Zone | Fichiers inclus |
|------|-----------------|
| Brief + doc | brief, opening-paths, kb-and-routing, client-tools |
| ElevenLabs | `logos-workflow.json`, tools JSON, extrait `install_logos_workflow` |
| Backend | `voice-session`, `agent-session`, path prompts SQL, post-call |
| App Welcome | `VoiceAgent`, `WelcomeVoiceAgent`, path chooser, injection, client tools |

Tests unitaires volontairement exclus (comportement décrit dans le brief et les specs).

## 4. Après livraison KB

Sync Drive → ElevenLabs → mettre à jour les `additional_knowledge_base` dans `logos-workflow.json` si nouveaux fichiers → republier workflow.