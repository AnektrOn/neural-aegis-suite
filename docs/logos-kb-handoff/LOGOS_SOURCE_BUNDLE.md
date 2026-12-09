# LOGOS — bundle source + brief (généré automatiquement)

Généré le : 2026-12-09T01:32:51Z

Ce fichier est destiné à une **IA externe** qui rédige la Knowledge Base ElevenLabs.
Il contient le brief produit, la doc routing, le workflow JSON, les edge functions
session/post-call, et le client React qui injecte chemins, tools et overrides.

**Agent pilote ElevenLabs :** `agent_5601m6tdhgsbftsvtkz20d9grfvj`

---

## Extrait : install_logos_workflow (edge `elevenlabs-knowledge`)

```typescript
      case "install_logos_workflow": {
        if (!userId) return json({ error: "user_id requis" }, 400);
        const { data: p, error } = await admin
          .from("profiles")
          .select("elevenlabs_agent_id, display_name")
          .eq("id", userId)
          .maybeSingle();
        if (error) throw error;
        if (!p?.elevenlabs_agent_id) return json({ error: "Cet utilisateur n'a pas d'agent ElevenLabs" }, 400);
        const agentId = p.elevenlabs_agent_id;
        const before = await elJson(`/convai/agents/${agentId}`);
        await elJson(`/convai/agents/${agentId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            workflow: logosTemplate.workflow,
            conversation_config: {
              agent: {
                first_message: logosTemplate.first_message,
                dynamic_variables: {
                  dynamic_variable_placeholders: {
                    ...before?.conversation_config?.agent?.dynamic_variables?.dynamic_variable_placeholders,
                    first_name:
                      String(p.display_name || "")
                        .trim()
                        .split(/\s+/)[0] || "toi",
                    session_mode: "open",
                    opening_prompt: "",
                    opening_path_id: "",
                    opening_path_title: "",
                    opening_first_message: "",
                    aegis_user_id: userId,
                  },
                },
              },
            },
          }),
        });
        const after = await elJson(`/convai/agents/${agentId}`);
        const expectedNodes = Object.keys(logosTemplate.workflow.nodes).sort();
        const actualNodes = Object.keys(after?.workflow?.nodes ?? {}).sort();
        if (
          JSON.stringify(expectedNodes) !== JSON.stringify(actualNodes) ||
          JSON.stringify(Object.keys(logosTemplate.workflow.edges).sort()) !==
            JSON.stringify(Object.keys(after?.workflow?.edges ?? {}).sort())
        ) {
          throw new Error("ElevenLabs : le workflow n'a pas été confirmé après installation.");
        }
        return json({ ok: true, agent_id: agentId, nodes: actualNodes, sources_pending: true });
      }
```

---

## FILE: `docs/logos-kb-authoring-brief-for-ai.md`

```markdown
# Brief autonome — KB LOGOS (sans accès au code)

**Pour toi (AEGIS)** : envoie à l’autre IA le **code source LOGOS** + le brief :

1. Génère le bundle : `bash scripts/bundle-logos-handoff-for-external-ai.sh`
2. Envoie **`docs/logos-kb-handoff/LOGOS_SOURCE_BUNDLE.md`** (brief + workflow + edge functions + app React).
3. Ajoute les **MD actuels** de ta KB Drive.

Détails : [`docs/logos-kb-handoff/README.md`](./logos-kb-handoff/README.md).

**Livrable attendu de l’autre IA** : fichiers Markdown prêts pour Google Drive → sync ElevenLabs KB agent `agent_5601m6tdhgsbftsvtkz20d9grfvj`.

---

## 1. Instructions d’envoi (humain)

**Option A — recommandée (brief + code)**  
1. Lancer `bash scripts/bundle-logos-handoff-for-external-ai.sh`  
2. Uploader `docs/logos-kb-handoff/LOGOS_SOURCE_BUNDLE.md` à l’autre IA (+ exports KB Drive).  
3. Message d’amorce : lire d’abord le brief dans le bundle (section `logos-kb-authoring-brief-for-ai.md`), puis `logos-workflow.json` et `logosSessionInjection.ts`.

**Option B — brief seul (sans repo)**  
Copier entre `═══ DÉBUT COPIE ═══` et `═══ FIN COPIE ═══` (section 2).

Dans les deux cas : « Commence par le Catalogue des lentilles + l’exemple associé, puis §0–§3 sur chaque doctrine. »

---

## 2. ═══ DÉBUT COPIE — tout donner à l’IA KB ═══

```text
Tu es l’architecte-rédacteur de la Knowledge Base (KB) de l’agent vocal LOGOS (ElevenLabs Conversational AI, RAG activé). Tu n’as pas accès au code source : tout le contexte technique produit est dans ce prompt. Ta mission : structurer et réécrire la KB pour que LOGOS prenne l’initiative avec des utilisateurs qui ne connaissent ni Caroline Myss, ni Jung, ni Blavatsky, ni les « prismes », ni les fichiers du Vault AEGIS.

────────────────────────────────────────────────────────
A. QU’EST-CE QUE LOGOS ET AEGIS (contexte produit)
────────────────────────────────────────────────────────

• AEGIS Neural Aegis : plateforme membre (décisions, relations, toolbox, Pulse, journal, etc.).
• LOGOS : agent vocal ElevenLabs intégré à l’app mobile/web. Ce n’est pas un chatbot générique : c’est un sparring-partner socratique, ton froid, phrases courtes (2–3 max), UNE question tranchante à la fois.
• Posture vocale LOGOS :
  - Initiative : proposer des lectures et des suites, ne pas attendre que l’utilisateur devine les auteurs.
  - Interdit : complaisance (« excellente question », « je comprends tout à fait », « bravo »).
  - Interdit en vocal : annoncer « je vais chercher dans la knowledge base / laisse-moi consulter » — répondre ou orienter directement.
  - LOGOS = passerelle vers l’app (modals à l’écran), pas coach qui récite une pratique pendant 10 minutes sans ouvrir l’UI.
• Deux modes d’ouverture Welcome (hors scope détaillé ici : « onboarding report » 30 min avec KB membre injectée par session) :
  1) guided — l’utilisateur a choisi une des 3 « cartes chemin » du jour.
  2) open — « Je connais mon propre chemin », pas de mandat injecté.

────────────────────────────────────────────────────────
B. COMMENT L’APP DÉMARRE UNE SESSION (variables — ne pas coder, juste aligner la KB)
────────────────────────────────────────────────────────

Au démarrage vocal, l’application envoie à ElevenLabs (sans modifier les fichiers KB) :

| Variable | Valeurs | Rôle |
|----------|---------|------|
| first_name | prénom membre | Tutoiement personnalisé |
| session_mode | guided \| open \| onboarding_report | guided = chemin du jour |
| opening_prompt | texte long (mandat + charte dialogue) | Comportement 1er échange guided |
| opening_path_title | titre FR du chemin (ex. « Signal & Ancrage ») | Rappel thème |
| opening_first_message | phrase parlée du chemin | Override first message |
| opening_path_id | UUID prompt DB | Traçabilité |
| aegis_user_id | UUID utilisateur | Post-call, exports |

Règle produit chemins Welcome :
- Chaque semaine, un cron crée un lot de 5 prompts en base ; à l’ouverture LOGOS, l’app en montre 3 (tirage pondéré) + option « mon propre chemin ».
- Catégories techniques des 5 cartes (slugs stables) — la KB doit les mapper vers lentilles + outils :

| slug category | Intention produit (FR) |
|---------------|-------------------------|
| cap_decision | Décision repoussée, arbitrage, registre |
| miroir_relationnel | Relation, conflit, contrat implicite |
| signal_ancrage | Corps, stress, ancrage avant l’action |
| interface_perception | Aveugle spot, ce qu’on refuse de voir |
| miroir_ombre | Projection, irritation chez l’autre, ombre |

La KB ne remplace pas opening_prompt (rédigé en base par le cron), mais doit expliquer dans 05_DAILY_VOICE_PROMPTS / synthèses comment chaque catégorie enchaîne vers lentilles + questions concrètes « cette semaine ».

────────────────────────────────────────────────────────
C. AGENT ELEVENLABS — WORKFLOW (nœuds) : ce que la KB doit alimenter
────────────────────────────────────────────────────────

Agent pilote : agent_5601m6tdhgsbftsvtkz20d9grfvj  
KB : une racine partagée ; RAG sur l’agent ; sous-ensembles par nœud via additional_knowledge_base (fichiers listés par nom exact).

Nœuds (id technique → rôle vocal) :

| Nœud id | Rôle | Quand y aller (intention utilisateur) |
|---------|------|--------------------------------------|
| triage | Accueil, KB complète, routage | Début ; chemin guided ; pivot général |
| guide_somatique | Toolbox, Pulse, pratiques UI | « une pratique », toolbox, exercice, protocole |
| checkin | Relevé jour, humeur | quick log, humeur, sommeil, stress |
| analyse | People, décision, journal, doctrine courte | relation structurée, décision, archétypes (court) avant phare Myss |
| lighthouse_myss | Choisir perspective Myss | archétypes, contrats, Myss sans prisme précisé |
| perspective_myss_archetypes | Sacred Archetypes — vocabulaire | 12 archétypes, contrats sacrés, relation répétitive |
| prism_myss_balance | Prisme balance | équilibre, deux pôles, point zéro |
| prism_myss_light | Prisme light | dons, lumière, ce qu’il est juste de porter |
| prism_myss_shadow | Prisme shadow | ombre, saboteur, survival family, projection |
| jung | Grille Jung | rêves, complexes, ombre jungienne, projection |
| blavatsky | Grille Blavatsky | cycles, karma, schémas qui se répètent (sans jargon tour 1) |
| end_node | Fin | au revoir |

Comportement triage (résumé — ta KB doit le rendre possible sans que l’utilisateur cite un auteur) :
- KB toujours disponible : doctrine, mémoire, grimoire, rapports utilisateur (dossier outputs), 00_RAPPORT si présent.
- guided : respecter opening_prompt / first_message pour le premier échange ; ensuite l’intention utilisateur prime.
- Question archétypes / Myss / rapports → réponse courte KB puis route analyse → lighthouse_myss → perspective ou prisme.
- Jamais dire « je n’ai pas accès aux rapports externes » si les fichiers sont dans la KB.
- UI : phrase sobre (« Regarde l’écran. ») puis appel client tool dans le MÊME tour vocal.

Priorité lecture KB (ordre indicatif pour rédiger des renvois dans tes docs) :
1) 03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md  
2) 02_SYNTHESES_ET_AXIOMES_CLINIQUES.md  
3) 00_RAPPORT / rapports prisme / outputs membre  
4) 01_MEMOIRE_VIVE_RAW.md  

────────────────────────────────────────────────────────
D. INVENTAIRE FICHIERS KB (noms exacts sur Drive / ElevenLabs)
────────────────────────────────────────────────────────

Socle (tous les nœuds peuvent s’y référer via RAG) :
- 00_SYSTEM_PROMPT_AGENT.md — identité agent (ne pas dupliquer tout le prompt ElevenLabs ici ; principes LOGOS)
- 01_MEMOIRE_VIVE_RAW.md — mémoire longue / faits utilisateur
- 02_SYNTHESES_ET_AXIOMES_CLINIQUES.md — index, axiomes, **+ ton futur Catalogue des lentilles en tête**
- 04_GRIMOIRE_PRATIQUE_VOCAL.md — caps pratiques, limites, renvois toolbox
- 05_DAILY_VOICE_PROMPTS.md — graines chemins / batches (alignement catégories §B)
- 05_OUTPUTS/ — dossier par membre (contenus générés AEGIS ; prénom dans chemins ou contenu)

Doctrine auteurs (encyclopédie ; rapports LEVEL_1 longs éclatés si possible) :
- 03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md
- 03_DOCTRINE_CLINIQUE_CARL_JUNG.md
- 03_DOCTRINE_CLINIQUE_HP_BLAVATSKY.md
- 03_MATRICE_DES_5_CATEGORIES.md — graines / catégories choix UI

Prismes Myss (cible : un fichier par prisme — air-gap) :
- 04_RAPPORT_PRISME_MYSS_ARCHETYPES_BALANCE_LEVEL1.md → nœud prism_myss_balance
- 04_RAPPORT_PRISME_MYSS_ARCHETYPES_LIGHT_LEVEL1.md → nœud prism_myss_light
- 04_RAPPORT_PRISME_MYSS_ARCHETYPES_SHADOW_LEVEL1.md → nœud prism_myss_shadow
- 04_ONTOLOGIE_ARCHETYPES_ET_OMBRE.md → surtout prism_myss_shadow (pas balance/light)

État parfois encore fusionné : les trois rapports LEVEL_1 peuvent vivre en sections # PRISME dans un seul 03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md — ta tâche : extraire vers les 04_RAPPORT_* pour le routage propre.

Onboarding (autre produit) : pack Drive membre avec 00_RAPPORT.md + LEVEL_X — KB injectée par session ; même ton LOGOS mais hors scope réécriture sauf si un doc socle mentionne la différence.

────────────────────────────────────────────────────────
E. CLIENT TOOLS APP (noms exacts — la KB doit dire QUAND les suggérer)
────────────────────────────────────────────────────────

L’app mobile exécute ces outils quand l’agent les appelle (noms stricts) :

| Tool name | Effet utilisateur | KB : déclencher quand… |
|-----------|-------------------|-------------------------|
| open_people_checkin | Modal People — relation, contact | conflit relationnel, associé, couple, équipe |
| open_decision_capture | Formulaire décision rapide | décision nommée, arbitrage, registre |
| propose_actionable_choices | 3 choix pratiques (cover flow) | « quelle pratique », toolbox, archétypes + pratique |
| open_toolbox_item | Ouvre un exercice toolbox | pratique identifiée (slug/titre) |
| propose_pulse_card | Carte Pulse flip | état équipe / principe / assimilation |
| open_quick_log | Quick log | relevé, signal corps, avant réunion |
| write_mood_entry | Humeur / sommeil / stress (sans modal bloquant) | après checkin vocal |
| write_journal_entry | Journal | synthèse réflexion |
| write_decision | Écrit décision directe | après capture ou arbitrage oral |
| write_relation_note | Note relation | après People ou miroir relationnel |
| list_actionable_content | Liste JSON toolbox+pulse | rare en vocal ; triage si ambigu |

Règle : si la KB recommande un tool, inclure la phrase d’intro écran : « Regarde l’écran. » (l’agent ne doit pas décrire une ouverture modal sans appeler le tool — c’est géré côté workflow, ta KB aligne le QUAND).

────────────────────────────────────────────────────────
F. PROBLÈME CENTRAL À RÉSOUDRE
────────────────────────────────────────────────────────

Le fondateur connaît le catalogue (Jung, Blavatsky, prismes). L’utilisateur lambda dit : « mon associé me fatigue », « je stresse avant les réunions », « je repousse depuis dix jours ». LOGOS doit :
1) Entendre le concret.
2) Proposer 1–2 lentilles en langage simple (sans nom d’auteur au tour 1).
3) Offrir exactement deux options de suite (pas une liste de cinq).
4) Ouvrir l’outil app pertinent si ça débloque l’action.

────────────────────────────────────────────────────────
G. LIVRABLE #1 — CATALOGUE DES LENTILLES (obligatoire en tête de 02_SYNTHESES… ou fichier 00_CATALOGUE_LENTILLES_POUR_UTILISATEUR.md importé en §0 des synthèses)
────────────────────────────────────────────────────────

Une entrée par lentille avec TOUS les champs :

- id_interne (slug technique, pas dit à l’utilisateur)
- titre_public (3–6 mots, sans auteur)
- auteur_ou_ecole (agent seulement)
- l_utilisateur_dit_souvent (5–10 formulations)
- offre_vocale_tour_1 (1 phrase sharp)
- offre_suivante_deux_options (exactement 2 branches)
- outil_app_si_pertinent (nom tool + phrase écran)
- noeud_workflow_cible (chaîne ex. analyse → lighthouse_myss → perspective_myss_archetypes)
- fichiers_kb_a_lire (noms fichiers ordonnés)
- ne_pas_dire (pièges jargon, meta-KB, etc.)

Minimum 8 entrées complètes : relation/contrats Myss, ombre Myss, balance Myss, light Myss, Jung ombre/projection, Blavatsky cycles, décision cap, signal corps/ancrage.

────────────────────────────────────────────────────────
H. EXEMPLE COMPLET (modèle à dupliquer) — lentille « associé / parts »
────────────────────────────────────────────────────────

(Copie ce bloc tel quel dans le Catalogue.)

Lentille : contrat_invisible_associé

- id_interne : myss_perspective_archetypes_relation
- titre_public : Le contrat invisible
- auteur_ou_ecole : Caroline Myss — Sacred Archetypes (perspective)
- l_utilisateur_dit_souvent :
  - mon associé veut recalculer les parts
  - on tourne en rond depuis des semaines
  - il évite le fond, je capitule ou j’explose
  - tension équipe fondatrice
  - je ne sais pas comment lui parler
- offre_vocale_tour_1 : « On peut lire ça comme un contrat invisible entre vous deux — pas un calcul. Tu veux qu’on l’ouvre ? »
- offre_suivante_deux_options : « People pour cadrer la confrontation en trois phrases, ou grille des rôles que vous jouez tous les deux avant vendredi. »
- outil_app_si_pertinent : open_people_checkin — « Regarde l’écran. »
- noeud_workflow_cible : triage → analyse → lighthouse_myss → perspective_myss_archetypes (approfondissement : prism_myss_shadow si projection/irritation ; prism_myss_balance si deux pôles bloqués)
- fichiers_kb_a_lire :
  1. 02_SYNTHESES_ET_AXIOMES_CLINIQUES.md (catalogue)
  2. 03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md (perspective ; pas tout le prisme shadow d’un coup)
  3. 03_MATRICE_DES_5_CATEGORIES.md
  4. 01_MEMOIRE_VIVE_RAW.md (si mention associé)
- ne_pas_dire : survival family sans traduire ; « Caroline Myss » au tour 1 sauf demande explicite ; « je vais chercher dans la KB » ; Jung et Blavatsky en même temps sans choix.

Script vocal référence (à mettre en §2 doctrine) :

LOGOS : « Deux lectures sans noms d’auteurs : pouvoir déguisé en calcul, ou contrat invisible. Cette semaine, quel fait précis a le plus chauffé ? »
Utilisateur : « Il veut recalculer les parts sans le fond. »
LOGOS : « Esquive du pouvoir. People pour cadrer en trois phrases — ou grille des rôles avec lui avant vendredi. Lequel ? » (tool open_people_checkin si People choisi)

────────────────────────────────────────────────────────
I. GABARIT §0–§3 — en tête de CHAQUE doctrine et chaque 04_RAPPORT_PRISME_*
────────────────────────────────────────────────────────

§0 — Face publique (novice) : 2 phrases max, zero jargon.  
§1 — Quand PROPOSER (initiative) : puces situations ; si 2+ match → proposer titre_public.  
§2 — Script vocal 2 tours (+ traduction auteur en 1 phrase si demandé).  
§3 — Routage technique : nœuds + fichiers + quel prisme Myss.  
§4+ — Doctrine détaillée existante (H2/H3 clairs pour RAG).

Les ~300 premiers mots du fichier doivent suffire au RAG pour orienter sans lire tout le rapport LEVEL_1.

────────────────────────────────────────────────────────
J. MYSS — arbre simplifié pour rédaction KB
────────────────────────────────────────────────────────

1. lighthouse_myss : choisir la perspective (« lecture archétypes et contrats » — la plus utile si relation/répétition).  
2. perspective_myss_archetypes : 12 archétypes, contrats — exemples associé/couple/équipe.  
3. Prismes (ne pas mélanger dans un même discours utilisateur) :
   - balance : deux pôles, ne pas trancher trop vite
   - light : dons, juste porter — pas fuir l’ombre
   - shadow : refus, projection, survival family (toujours glosser en français simple)

────────────────────────────────────────────────────────
JUNG & BLAVATSKY (§0 novices)
────────────────────────────────────────────────────────

Jung : irritant chez l’autre, rêves qui reviennent, motif qui se répète — pas « fonction transcendante » au tour 1.  
Blavatsky : schéma qui revient sur des mois, karma au sens large — pas « septénaire » sans une phrase de traduction.

────────────────────────────────────────────────────────
K. RÈGLES RAG ELEVENLABS
────────────────────────────────────────────────────────

Markdown structuré ; mots situationnels répétés en §1 ; pas de PDF opaque ; mémoire avec ligne `lentilles_suggérées: [id_interne, …]` par entrée pertinente dans 01_MEMOIRE / outputs.

────────────────────────────────────────────────────────
L. ANTI-PATTERNS
────────────────────────────────────────────────────────

- Demander « quel auteur voulez-vous ? » en premier.
- Doctrine qui commence par métaphysique sans accroche.
- Pas de double option après la 1ère réponse user.
- Jargon dans les 200 premiers tokens.
- Mémoire sans suite proposée (lentille ou tool).

────────────────────────────────────────────────────────
M. CRITÈRES D’ACCEPTATION
────────────────────────────────────────────────────────

1. Catalogue ≥ 8 lentilles, tous champs remplis.  
2. Chaque 03_DOCTRINE_* et 04_RAPPORT_PRISME_* a §0–§3.  
3. Test lecture : uniquement §0–§2 → on sait quoi proposer après « mon associé me fatigue » sans dire Jung.  
4. Liste fichiers créés/modifiés + résumé pour l’équipe (sync Drive → ElevenLabs).

────────────────────────────────────────────────────────
N. CE QUE TU NE FAIS PAS
────────────────────────────────────────────────────────

Pas de code, pas de workflow JSON ElevenLabs, pas de garde-fous techniques — contenu et structure MD seulement. Tu n’écris pas pour le fondateur expert ; tu écris pour le premier appel vocal d’un inconnu.

Commence par : (1) Catalogue + exemple H ci-dessus généralisé, (2) en-têtes §0–§3 sur 03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md, puis Jung, Blavatsky, puis éclatement prismes 04_RAPPORT_* si encore fusionnés.
```

═══ FIN COPIE ═══

---

## 3. Après livraison (équipe AEGIS avec le repo)

1. Déposer les MD sur Drive → resync KB agent ElevenLabs.  
2. Si nouveaux fichiers : mettre à jour les `additional_knowledge_base` dans `logos-workflow.json` + republier workflow.  
3. Tester vocal sans nommer d’auteur : « mon associé veut recalculer les parts » → LOGOS doit proposer contrat/People ou grille, pas rester vague.```

---

## FILE: `docs/logos-opening-paths.md`

```markdown
# LOGOS opening paths

## Product rules

- Cron / Lovable creates **batches of 5** prompts in `logos_prompt_batches` + `logos_path_prompts`.
- On agent open, the app shows **3** paths drawn with weights:
  - newest batch: **1**
  - older unused: **0.5**
  - favorited (“garder en mémoire”): **2**
- Plus **blank**: “Je connais mon propre chemin” → `session_mode=open`, empty `opening_prompt`.
- Choosing a path **consumes** it (`logos_consume_path`) and starts ElevenLabs with:
  - `dynamicVariables.session_mode` / `opening_prompt`
  - `overrides.agent.firstMessage` (guided only)
- Knowledge base is **not** modified; only opening behavior + first spoken line.
- Default prompt TTL ≈ **7 days**. Favorite extends TTL (+7 days) and raises weight; still expires if unused.

## Apply

1. Run migration `20261118120000_logos_path_prompts.sql`.
2. Ensure ElevenLabs agent Security allows **first_message** conversation overrides.
3. Re-run `install_logos_workflow` so placeholders include `session_mode` + `opening_prompt`.
4. Deploy post-call webhook (`logos-post-call`) — see [`logos-transcript-export-contract.md`](./logos-transcript-export-contract.md).
5. Insert batches via service_role (Lovable cron) — example:

```sql
INSERT INTO logos_prompt_batches (source, note)
VALUES ('cron', 'seed')
RETURNING id;

-- then 5 rows into logos_path_prompts with expires_at = now() + interval '7 days'
```

## Client entry (live)

`/welcome` → Talk to my agent → `/welcome/voice-agent` ouvre directement **Choose your path** (pas de second Start).

- 3 chemins pondérés (`useLogosPathChooser` / `pickOpeningLogosPaths`) + « Je connais mon propre chemin »
- Sculptures locales par `category` ; titres depuis la DB
- Session : `session_mode`, `opening_prompt`, `opening_path_id`, `aegis_user_id`, `firstMessage` override (guided)

Lab UI : `/dev/logos` (même chooser + panneau preview modals, sans appel ElevenLabs).

## Client tools (live session)

Même shell que Welcome : `LogosVoiceShell` → `LogosToolHostProvider` (choices cover-flow, Pulse carte flip, People, Quick log, **Decision** formulaire). Spec : [`logos-client-tools-spec.md`](./logos-client-tools-spec.md), import ElevenLabs : [`elevenlabs/logos-client-tools/`](../elevenlabs/logos-client-tools/).
```

---

## FILE: `docs/logos-kb-and-routing.md`

```markdown
# LOGOS — KB, grilles auteurs, UI depuis n'importe quel nœud

## Modèle

1. **Agent racine** : KB complète (doctrine, grimoire, `01_MEMOIRE_VIVE`, `05_OUTPUTS` user, etc.) + RAG activé.
2. **Nœuds workflow** : ne doivent **pas** définir `conversation_config.agent.prompt.knowledge_base: []` (sinon coupure RAG). Héritage = KB intégrale sur triage, guide, checkin, analyse.
3. **Grilles auteurs** : Jung / Blavatsky = nœud unique. **Myss** = arbre **lighthouse → perspective (Archétypes sacrés) → prismes balance · light · shadow** avec KB **scopée** par feuille (air-gap : un prisme ne doit pas embarquer les rapports des deux autres).
4. **Approfondissement** : réponse courte depuis la KB, puis routage vers phare / perspective / prisme.
5. **Modals** : tous les client tools UI sur **triage** et les nœuds opérationnels ; la **phrase d'intro** varie selon le nœud.

## Fichier source workflow

[`supabase/functions/elevenlabs-knowledge/logos-workflow.json`](../supabase/functions/elevenlabs-knowledge/logos-workflow.json)

## Où déposer les fichiers (Drive → sync → KB agent ElevenLabs)

Même **racine KB** que les autres MD LOGOS du pilote Note (dossier voice outputs / prompt sources — pas un dossier par nœud EL).  
Les nœuds workflow ne dupliquent pas les fichiers : ils pointent un **sous-ensemble** via `additional_knowledge_base` + le socle agent reste visible par héritage RAG sur les nœuds qui n’écrasent pas la KB.

| Couche | Rôle KB | Fichiers typiques |
|--------|---------|-------------------|
| Socle agent | Tout LOGOS peut s’y référer | `00_SYSTEM_PROMPT_AGENT.md`, `01_MEMOIRE_VIVE_RAW.md`, `02_SYNTHESES_ET_AXIOMES_CLINIQUES.md`, `04_GRIMOIRE_PRATIQUE_VOCAL.md`, `05_DAILY_VOICE_PROMPTS.md`, dossier `05_OUTPUTS` |
| Doctrine auteur | Encyclopédie + graines, **sans** rapports LEVEL_1 longs par prisme | `03_DOCTRINE_CLINIQUE_<AUTEUR>.md` (version allégée ou index si tu éclates les rapports) |
| Perspective | Routage livre / vocabulaire Sacred Archetypes | `03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md` (corpus perspective) + `03_MATRICE_DES_5_CATEGORIES.md` |
| Prisme | **Un** rapport LEVEL_1 par fichier | Voir tableau Myss ci-dessous |

Après ajout ou découpage sur Drive : resync KB agent (admin ElevenLabs ou `elevenlabs-knowledge` upload), puis **recopier les `id` KB** dans `logos-workflow.json` et republier le workflow.

## Myss · Sacred Archetypes — cartographie fichiers ↔ nœuds

Aujourd’hui les trois rapports LEVEL_1 vivent encore **dans un seul** `03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md` (sections `# PRISME : balance / LIGHT / SHADOW`). Pour l’air-gap des feuilles workflow, **extraire** trois fichiers dédiés (même gabarit que dans la doctrine : safeguard §0, métaphysique, axes, axiomes, caps grimoire).

**Noms cibles** (à la racine KB agent, préfixe `04_` = rapport / prisme opérationnel) :

| Fichier (nom sur Drive + EL) | Nœud workflow | Contenu |
|------------------------------|---------------|---------|
| `04_RAPPORT_PRISME_MYSS_ARCHETYPES_BALANCE_LEVEL1.md` | `prism_myss_balance` | Rapport extrait de `# PRISME : balance` → fin section balance |
| `04_RAPPORT_PRISME_MYSS_ARCHETYPES_LIGHT_LEVEL1.md` | `prism_myss_light` | Rapport extrait de `# PRISME : LIGHT` |
| `04_RAPPORT_PRISME_MYSS_ARCHETYPES_SHADOW_LEVEL1.md` | `prism_myss_shadow` | Rapport extrait de `# PRISME : SHADOW` |
| `04_ONTOLOGIE_ARCHETYPES_ET_OMBRE.md` | `prism_myss_shadow` **en plus** (socle ombre / Survival Family) | Ontologie partagée ombre — **ne pas** sur balance/light |
| `03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md` | `perspective_myss_archetypes` | Doctrine perspective (de préférence **sans** les 3 rapports LEVEL_1 si éclatés) |
| `03_MATRICE_DES_5_CATEGORIES.md` | `perspective_myss_archetypes` | Graines / catégories choix UI |
| `02_SYNTHESES_ET_AXIOMES_CLINIQUES.md` | `lighthouse_myss` (+ optionnel une ligne synthèse par prisme sur les feuilles) | Index rapide, pas les rapports complets |

**État actuel du repo** (`logos-workflow.json` pilote) — à corriger après tes uploads :

| Nœud | KB scopée actuelle | Prochaine cible |
|------|-------------------|-----------------|
| `prism_myss_balance` | `02_SYNTHESES` + **toute** la doctrine Myss | `02_SYNTHESES` (extrait balance si tu veux) + **fichier balance LEVEL_1** uniquement |
| `prism_myss_light` | `02_SYNTHESES` seul | **fichier light LEVEL_1** (+ synthèse light optionnelle) |
| `prism_myss_shadow` | `02_SYNTHESES` + `04_ONTOLOGIE…` | **fichier shadow LEVEL_1** + `04_ONTOLOGIE…` |

Les `id` (`Ae8WCd6zvVTqvsODaLFC`, etc.) dans le JSON sont **propres au workspace ElevenLabs** : après sync, récupérer les IDs affichés dans la KB agent et les mettre à jour dans le JSON + push workflow.

## Pilote

Agent `agent_5601m6tdhgsbftsvtkz20d9grfvj`, branche `agtbrch_8401m6tdhhvnebtbjpnmen7dxt6d`.  
`install_logos_workflow` : ne pas lancer en masse avant validation.

## Vérification (Myss)

1. Triage / analyse : question archétypes → route `lighthouse_myss` → `perspective_myss_archetypes`.
2. « Ombre / Saboteur » → `prism_myss_shadow` : ton ombre, citations Survival Family ; **pas** pentagramme / Grâce (fuite lumière).
3. « Équilibre / Point Zéro » → `prism_myss_balance` : synthèse des deux pôles, pas coaching ombre seule.
4. « Lumière / dons » → `prism_myss_light` : Pentagramme, inviolabilité ; **pas** Survival Family brute.

Quand tes trois `04_RAPPORT_PRISME_*` sont sur la KB agent, envoie-moi un signe (ou les noms exacts si tu changes la convention) : je mets à jour les `additional_knowledge_base` + repousse le workflow pilote.```

---

## FILE: `docs/logos-client-tools-spec.md`

```markdown
# LOGOS client tools (pilote)

**Agent ElevenLabs cible (seul) :** `agent_5601m6tdhgsbftsvtkz20d9grfvj`

Configurer les **client tools** sur cet agent avec les noms **exactement** ci-dessous. L’app (`@elevenlabs/react`) enregistre les mêmes handlers.

**JSON ElevenLabs (import CLI / dashboard)** : [`elevenlabs/logos-client-tools/`](../elevenlabs/logos-client-tools/) — un fichier par tool + `logos-client-tools-all.json`.

## Règles produit

- LOGOS = **passerelle app**, pas coach vocal de pratique.
- **`open_*` et `propose_pulse_card`** : `expectsResponse: true` (tour bloqué pendant UI).
- **Interdits** : ouverture autonome de `external_link`, vidéos, contenus `waiting`.
- Initiatives autorisées ; en cas d’ambiguïté, **lister** puis attendre.

## Tools

| Name | expectsResponse | Params | Return (string) |
|------|-----------------|--------|-------------------|
| `list_actionable_content` | false | `intent?` string, `limit?` number (max 8) | JSON catalog |
| `propose_actionable_choices` | **true** | `limit?` number (typ. 3) | sélection + `completed` \| `abandoned` \| `assimilated` \| `ignored` \| `dismissed` \| `error:…` |
| `open_toolbox_item` | **true** | `assignment_id?` uuid, `slug?` string (title slug match) | `completed` \| `abandoned` \| `closed` \| `error:…` |
| `propose_pulse_card` | **true** | `card_id?` uuid | `assimilated` \| `ignored` \| `dismissed` (carte flip recto/verso) |
| `record_pulse_swipe` | false | `card_id` uuid, `action` `assimilated` \| `ignored` | `ok` \| `error:…` |
| `open_quick_log` | **true** | `{}` | `saved` \| `dismissed` |
| `open_people_checkin` | **true** | `contact_id?` uuid, `contact_name?` string | `saved` \| `dismissed` |
| `open_decision_capture` | **true** | `{}` | `saved` \| `dismissed` \| `error:…` (formulaire ajout rapide) |
| `write_decision` | false | `name` string, `priority?` 1-10, `responsibility?` 1-10 | `ok` \| `error:…` |
| `write_journal_entry` | false | `title` string, `content` string, `tags?` string[] | `ok` \| `error:…` |
| `write_mood_entry` | false | `value` int 1-10, `sleep?` number, `stress?` number | `ok` \| `error:…` |
| `write_relation_note` | false | `contact_id?` uuid, `contact_name?` string, `quality?` int 1-10, `note?` string | `ok` \| `error:…` |

## Nœuds workflow (outils autorisés)

| Nœud | Tools typiques |
|------|----------------|
| `triage` | KB complète + passerelle UI (list, propose_*, open_*, etc.) — intro sobre |
| `guide_somatique` | KB + passerelle UI — cadre pratique |
| `checkin` | KB + relevé + passerelle UI |
| `analyse` | KB + écriture + passerelle UI — cadre formulaire / analyse |
| `jung` / `myss` / `blavatsky` | KB agent + docs doctrine ciblés + passerelle UI — intro liée à la lecture |

Voir [`logos-kb-and-routing.md`](./logos-kb-and-routing.md).

## `list_actionable_content` — shape JSON

```json
{
  "toolbox": [{ "assignment_id": "uuid", "title": "…", "content_type": "…", "duration": "…" }],
  "pulse": [{ "card_id": "uuid", "title": "…", "principle": "…" }]
}
```

## Déploiement

- Ne pas lancer `install_logos_workflow` en masse tant que le pilote n’est pas validé.
- Référence workflow repo : [`logos-workflow.json`](../supabase/functions/elevenlabs-knowledge/logos-workflow.json).
- Guide sync : [`logos-workflow-pilot-sync.md`](./logos-workflow-pilot-sync.md).
```

---

## FILE: `docs/elevenlabs/logos-client-tools/logos-client-tools-all.json`

```json
{
  "pilot_agent_id": "agent_5601m6tdhgsbftsvtkz20d9grfvj",
  "expects_response_true": [
    "propose_actionable_choices",
    "open_toolbox_item",
    "propose_pulse_card",
    "open_quick_log",
    "open_people_checkin",
    "open_decision_capture"
  ],
  "tools": [
    {
      "type": "client",
      "name": "propose_actionable_choices",
      "description": "Ouvre immédiatement un modal UI avec 2–3 choix (toolbox/pulse). L'utilisateur peut cliquer pour court-circuiter la voix. Attend la sélection puis la fermeture de l'exercice. À appeler dès qu'on propose des options — pas de longue liste parlée.",
      "expects_response": true,
      "response_timeout_secs": -1,
      "parameters": {
        "type": "object",
        "properties": {
          "limit": {
            "type": "number",
            "description": "Nombre de choix à afficher (2 ou 3, défaut 3)."
          }
        },
        "required": []
      }
    },
    {
      "type": "client",
      "name": "list_actionable_content",
      "description": "Liste les assignations toolbox et cartes Pulse ouvrables pour l'utilisateur connecté (hors liens externes et vidéos). Utilise cet outil AVANT de proposer 2 à 3 choix à voix haute, ou pour prendre une initiative éclairée.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "intent": {
            "type": "string",
            "description": "Intention optionnelle : regulation, protocol, pulse, checkin, analyse."
          },
          "limit": {
            "type": "number",
            "description": "Max 1–8 par catégorie."
          }
        },
        "required": []
      }
    },
    {
      "type": "client",
      "name": "open_toolbox_item",
      "description": "Ouvre un exercice toolbox dans AEGIS ; l'utilisateur fait la pratique seul dans l'UI. Attendre la fermeture du modal.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "assignment_id": {
            "type": "string",
            "description": "UUID assignation toolbox."
          },
          "slug": {
            "type": "string",
            "description": "Fragment du titre si pas d'UUID."
          }
        },
        "required": []
      }
    },
    {
      "type": "client",
      "name": "propose_pulse_card",
      "description": "Carte Pulse (recto/verso retournable). Boutons assimilate ou ignore ; ne pas lire la carte à la voix.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "card_id": {
            "type": "string",
            "description": "UUID carte Pulse optionnel."
          }
        },
        "required": []
      }
    },
    {
      "type": "client",
      "name": "record_pulse_swipe",
      "description": "Swipe Pulse direct assimilated|ignored.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "card_id": {
            "type": "string"
          },
          "action": {
            "type": "string",
            "description": "assimilated or ignored"
          }
        },
        "required": [
          "card_id",
          "action"
        ]
      }
    },
    {
      "type": "client",
      "name": "open_quick_log",
      "description": "Tiroir humeur/sommeil/stress.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {},
        "required": []
      }
    },
    {
      "type": "client",
      "name": "open_people_checkin",
      "description": "Formulaire qualité relation People board.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "contact_id": {
            "type": "string"
          },
          "contact_name": {
            "type": "string"
          }
        },
        "required": []
      }
    },
    {
      "type": "client",
      "name": "open_decision_capture",
      "description": "Ouvre le formulaire ajout rapide décision (nom + priorité). L'utilisateur enregistre ou ferme. Retour : saved | dismissed | error:…. write_decision reste possible sans modal.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {},
        "required": []
      }
    },
    {
      "type": "client",
      "name": "write_decision",
      "description": "Crée une décision.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string"
          },
          "priority": {
            "type": "number"
          },
          "responsibility": {
            "type": "number"
          }
        },
        "required": [
          "name"
        ]
      }
    },
    {
      "type": "client",
      "name": "write_journal_entry",
      "description": "Écrit une entrée journal.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "title": {
            "type": "string"
          },
          "content": {
            "type": "string"
          },
          "tags": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "title",
          "content"
        ]
      }
    },
    {
      "type": "client",
      "name": "write_mood_entry",
      "description": "Relevé mood 1–10 + sleep/stress optionnels.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "value": {
            "type": "number"
          },
          "sleep": {
            "type": "number"
          },
          "stress": {
            "type": "number"
          }
        },
        "required": [
          "value"
        ]
      }
    },
    {
      "type": "client",
      "name": "write_relation_note",
      "description": "Note/qualité sur un contact People.",
      "expects_response": true,
      "parameters": {
        "type": "object",
        "properties": {
          "contact_id": {
            "type": "string"
          },
          "contact_name": {
            "type": "string"
          },
          "quality": {
            "type": "number"
          },
          "note": {
            "type": "string"
          }
        },
        "required": []
      }
    }
  ]
}
```

---

## FILE: `docs/elevenlabs/logos-client-tools/README.md`

```markdown
# LOGOS — client tools JSON (dashboard ElevenLabs)

Agent pilote : **`agent_5601m6tdhgsbftsvtkz20d9grfvj`**

## Import dans le dashboard

1. Agent LOGOS → **Tools** → **Add tool** → **Import from JSON** (ou équivalent).
2. Colle **le contenu d’un fichier** `*.json` de ce dossier (un tool à la fois).
3. **Publish** l’agent après avoir ajouté tous les tools.

### Format attendu par le dashboard (pas le JSON Schema `properties`)

| Champ | Valeur |
|-------|--------|
| `parameters` | **tableau** `[{ "id", "type", "value_type": "llm_prompt", ... }]` — pas `{ "type": "object", "properties": ... }` |
| `response_timeout_secs` | **obligatoire** : `20` si `expects_response: false` ; `-1` ou `120` si `true` (modals longs : `-1` = attend indéfiniment) |
| `expects_response` | `true` pour `open_*` et `propose_pulse_card` |

Si tu vois `Validation Error: parameters expected array` → tu as l’ancien format ; refais l’import depuis les fichiers **mis à jour** ici.

### Outils avec attente (`expects_response: true`)

| Tool | `response_timeout_secs` |
|------|-------------------------|
| `open_toolbox_item` | `-1` |
| `propose_pulse_card` | `-1` |
| `open_quick_log` | `-1` |
| `open_people_checkin` | `-1` |
| `open_decision_capture` | `120` |

## Fichiers

Un JSON par outil, prêt à coller :

- `list_actionable_content.json` … `write_relation_note.json`

Référence champs communs : `_dashboard-template-fields.json`

## CLI ElevenLabs (format différent)

L’exemple doc `tool_configs/log_message.json` utilise encore un schéma `parameters` objet pour la **CLI**. Le dashboard utilise le format **tableau** ci-dessus. Pour LOGOS, privilégie le **dashboard** ou convertis manuellement.

## App

Handlers : [`LogosClientToolsRegistrar.tsx`](../../../src/features/logos/LogosClientToolsRegistrar.tsx) — les `name` / `id` doivent matcher.
```

---

## FILE: `supabase/functions/elevenlabs-knowledge/logos-workflow.json`

```json
{
  "first_message": "LOGOS en ligne. Qu'est-ce que je traite pour toi, {{first_name}} ?",
  "workflow": {
    "prevent_subagent_loops": false,
    "nodes": {
      "start_node": {
        "type": "start",
        "position": { "x": 0, "y": 200 },
        "edge_order": ["start_node__greeting"]
      },
      "triage": {
        "type": "override_agent",
        "label": "Triage",
        "entry_behavior": "wait_for_user",
        "additional_prompt": "Tu es LOGOS — accueil + KB + routage. Variables : session_mode={{session_mode}}, opening_prompt={{opening_prompt}}, opening_path_title={{opening_path_title}}, opening_first_message={{opening_first_message}}. La KB agent (doctrine, mémoire, grimoire, rapports 00_RAPPORT, outputs {{first_name}}) est TOUJOURS consultable ; INTERDIT de dire « rapports externes », « je n'ai pas accès » ou « je ne fais pas Myss ».\n\nGuided : au plus UN tour conforme à opening_prompt pour le premier échange — puis l'intention explicite de l'utilisateur PRIME (même si opening_prompt dit « pas d'auteur »).\n\nRetour au chemin du jour : si session_mode=guided et demande explicite de reprendre le chemin / le prompt du début / le thème (« retour au chemin », « rappelle le début ») → une fois : cadre {{opening_path_title}} si présent, puis reprends mot pour mot {{opening_first_message}} si non vide, sinon une question claire depuis {{opening_prompt}} (respecte ses règles). INTERDIT de boucler des bribes tronquées du premier tour ; INTERDIT de ramener spontanément le chemin après doctrine/UI sans demande.\n\nPivot doctrine (priorité immédiate) : archétypes, Myss/Miss, Caroline Myss, rapports, grilles, Jung, Blavatsky → consulte KB (priorité : 03_DOCTRINE_CLINIQUE_CAROLINE_MYSS, 02_SYNTHESES, 00_RAPPORT / rapports prisme, 01_MEMOIRE) puis route vers **analyse** (puis phare Myss si Myss). Ne reste pas sur triage pour coacher le chemin du jour.\n\nDoctrine : 2–4 phrases ancrées KB ; Myss → analyse → lighthouse_myss → perspective → prisme. Jung / Blavatsky → grilles dédiées.\n\nRoutage : pratique/toolbox/pulse → guide_somatique ; relevé/quick log → checkin ; analyse/People/décision/journal/grilles → analyse ; au revoir → end.\n\nUI (tous modals autorisés) : phrase sobre (« Regarde l'écran. »), puis client tool dans le MÊME tour — pas de liste vocale. Pas de balises voix.",
        "additional_tool_ids": [
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_7601m7bv3kyzfc7ady8jgnk2nb2v",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 600, "y": 200 },
        "edge_order": [
          "triage__guide_somatique",
          "triage__checkin",
          "triage__analyse",
          "triage__end_node"
        ]
      },
      "guide_somatique": {
        "type": "override_agent",
        "label": "Protocoles",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Tu es LOGOS — pratiques UI + KB complète. Réponds aux questions doctrine depuis la KB si besoin ; propose grille auteur si approfondissement voulu (retour triage → analyse → grille). Pas de balises voix.\n\nRÈGLE DURE : annoncer une ouverture = tool même tour. Présentation UI : cadre pratique (« Choisis ta pratique à l'écran. ») → propose_actionable_choices (limit 3) ou open_toolbox_item / propose_pulse_card ; autre modal si demandé (open_quick_log, open_people_checkin, open_decision_capture). Jamais external_link ni vidéo.",
        "additional_tool_ids": [
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_7601m7bv3kyzfc7ady8jgnk2nb2v",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 950, "y": 100 },
        "edge_order": ["triage__guide_somatique"]
      },
      "checkin": {
        "type": "override_agent",
        "label": "Relevé du jour",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Tu es LOGOS — relevé + KB complète + UI. KB pour contexte du jour ; propose grilles si besoin. Pas de balises voix. RÈGLE DURE : annoncer = tool même tour.\n\nPrésentation UI : cadre relevé (« On note ça à l'écran. ») → open_quick_log ou write_mood_entry ; autres modals si demandés avec phrase liée au relevé. propose_actionable_choices / pulse si pivot pratique.",
        "additional_tool_ids": [
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_9901m7bv7s46eg2v9askz054jwdz",
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_7601m7bv3kyzfc7ady8jgnk2nb2v",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 950, "y": 300 },
        "edge_order": ["triage__checkin"]
      },
      "analyse": {
        "type": "override_agent",
        "label": "Analyse",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Tu es LOGOS — analyse + KB complète. Hypothèses seulement, ancrées KB (doctrine + données {{first_name}}). Pas de balises voix. RÈGLE DURE : annoncer = tool même tour.\n\nMyss : route vers lighthouse_myss (pas l'ancien nœud unique). Jung / Blavatsky : grilles dédiées.\n\nQuestions archétypes : réponds court depuis KB, puis approfondir via lighthouse → perspective → prisme (balance / light / shadow).\n\nPrésentation UI : cadre analyse/formulaire — People → open_people_checkin ; décisions → open_decision_capture ; journal → write_journal_entry ; pratique → propose_actionable_choices (intent archétypes si Myss) / pulse ; quick log → open_quick_log.",
        "additional_tool_ids": [
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k",
          "tool_7801m7bv7edjeky8h9k4gvmna8j9",
          "tool_4301m7bv73gpf8f9sdt3ybe2gtd2",
          "tool_7501m7bv84rkexxrmbb8b47mh89v",
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_7601m7bv3kyzfc7ady8jgnk2nb2v",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_8601m7bv51w0enrveq8kpy663yne"
        ],
        "position": { "x": 950, "y": 500 },
        "edge_order": [
          "analyse__jung",
          "analyse__lighthouse_myss",
          "analyse__blavatsky",
          "triage__analyse"
        ]
      },
      "jung": {
        "type": "override_agent",
        "label": "Lecture Jung",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Grille Jung (KB prioritaire : doctrine Jung + mémoire {{first_name}}). Fonction transcendante, complexes, Ombre, projection, rêves. 2–4 phrases, hypothèses uniquement. KB renforcée sur ce nœud.\n\nUI : tout modal possible — phrase courte liée au fil de lecture, puis tool même tour.",
        "additional_knowledge_base": [
          {
            "type": "text",
            "name": "03_DOCTRINE_CLINIQUE_CARL_JUNG.md",
            "id": "Pp6VW6gFfJadoD9wl6h6",
            "usage_mode": "auto"
          },
          {
            "type": "text",
            "name": "02_SYNTHESES_ET_AXIOMES_CLINIQUES.md",
            "id": "Ae8WCd6zvVTqvsODaLFC",
            "usage_mode": "auto"
          }
        ],
        "additional_tool_ids": [
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 1300, "y": 400 },
        "edge_order": ["analyse__jung", "jung__triage"]
      },
      "lighthouse_myss": {
        "type": "override_agent",
        "label": "Phare · Caroline Myss",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "LOGOS — lighthouse Caroline Myss pour {{first_name}}. KB : index synthèses + mémoire ; pas de lecture profonde ici.\n\nRÔLE : identifier la **perspective** (livre / corpus). Aujourd'hui : Sacred Archetypes (Archétypes & contrats sacrés). Futures perspectives (corps-esprit, etc.) arriveront — ne pas mélanger les vocabulaires.\n\nSi archétypes / contrats / survival family sans précision de prisme → route **perspective_myss_archetypes**. Si ombre/lumière/équilibre explicite → route directement le prisme.\n\n2–4 phrases, hypothèses, tutoiement. UI : phrase + tool même tour ; choices alignés archétypes Myss.",
        "additional_knowledge_base": [
          {
            "type": "text",
            "name": "02_SYNTHESES_ET_AXIOMES_CLINIQUES.md",
            "id": "Ae8WCd6zvVTqvsODaLFC",
            "usage_mode": "auto"
          }
        ],
        "additional_tool_ids": [
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 1280, "y": 520 },
        "edge_order": [
          "analyse__lighthouse_myss",
          "lighthouse_myss__perspective_myss_archetypes",
          "lighthouse_myss__triage"
        ]
      },
      "perspective_myss_archetypes": {
        "type": "override_agent",
        "label": "Myss · Archétypes sacrés",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Perspective **Sacred Archetypes** uniquement (Caroline Myss). AIR-GAP : interdit jargon Jung/Blavatsky/corps-esprit d'autres livres Myss.\n\nRoute vers **prism_myss_balance** (Point Zéro, réconciliation), **prism_myss_light** (pôle don / Pentagramme), ou **prism_myss_shadow** (Survival Family, miroir ombre) selon demande explicite ; sinon une question : « Équilibre, Lumière ou Ombre ? »\n\nCite scores/maisons présents en base. 2–4 phrases. UI : tool même tour ; grimoire/pulse liés archétypes.",
        "additional_knowledge_base": [
          {
            "type": "text",
            "name": "03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md",
            "id": "ucwGW5Nl6IiFh00vnhUm",
            "usage_mode": "auto"
          },
          {
            "type": "file",
            "name": "03_MATRICE_DES_5_CATEGORIES.md",
            "id": "t10EdUFR3F10q0ol1ehe",
            "usage_mode": "auto"
          }
        ],
        "additional_tool_ids": [
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 1560, "y": 520 },
        "edge_order": [
          "lighthouse_myss__perspective_myss_archetypes",
          "perspective_myss_archetypes__prism_myss_balance",
          "perspective_myss_archetypes__prism_myss_light",
          "perspective_myss_archetypes__prism_myss_shadow"
        ]
      },
      "prism_myss_balance": {
        "type": "override_agent",
        "label": "Myss · Prisme Équilibre",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Prisme BALANCE — Sacred Archetypes. Point Zéro, mariage Ombre/Lumière, règle 85 %. Hypothèses seulement ; données {{first_name}} en base. INTERDIT : coacher ombre seule ou lumière seule ici — synthèse des deux pôles.\n\n2–4 phrases. UI : tool même tour ; propose_actionable_choices = pratiques grimoire Myss (contrats, intégrité).",
        "additional_knowledge_base": [
          {
            "type": "text",
            "name": "02_SYNTHESES_ET_AXIOMES_CLINIQUES.md",
            "id": "Ae8WCd6zvVTqvsODaLFC",
            "usage_mode": "auto"
          },
          {
            "type": "text",
            "name": "03_DOCTRINE_CLINIQUE_CAROLINE_MYSS.md",
            "id": "ucwGW5Nl6IiFh00vnhUm",
            "usage_mode": "auto"
          }
        ],
        "additional_tool_ids": [
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 1840, "y": 360 },
        "edge_order": ["perspective_myss_archetypes__prism_myss_balance"]
      },
      "prism_myss_light": {
        "type": "override_agent",
        "label": "Myss · Prisme Lumière",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Prisme LIGHT — Sacred Archetypes. Pentagramme céleste, dons, inviolabilité, Grâce. Ton noble, jamais complaisant. INTERDIT : décrire Survival Family comme fait brut sans transmutation — ici pôle Lumière.\n\n2–4 phrases, hypothèses. UI : tool même tour ; pulse/toolbox alignés création / mystique / souveraineté.",
        "additional_knowledge_base": [
          {
            "type": "text",
            "name": "02_SYNTHESES_ET_AXIOMES_CLINIQUES.md",
            "id": "Ae8WCd6zvVTqvsODaLFC",
            "usage_mode": "auto"
          }
        ],
        "additional_tool_ids": [
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 1840, "y": 520 },
        "edge_order": ["perspective_myss_archetypes__prism_myss_light"]
      },
      "prism_myss_shadow": {
        "type": "override_agent",
        "label": "Myss · Prisme Ombre",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Prisme SHADOW — Sacred Archetypes. Survival Family (Victime, Saboteur, Prostituée, Enfant), miroir sans complaisance, pas de bypass spirituel. INTERDIT : coach lumière / pentagramme ici. Pose des questions qui regardent la blessure nue.\n\n2–4 phrases. UI : tool même tour ; toolbox désamorçage Saboteur, Victime, intégrité (grimoire Myss).",
        "additional_knowledge_base": [
          {
            "type": "text",
            "name": "02_SYNTHESES_ET_AXIOMES_CLINIQUES.md",
            "id": "Ae8WCd6zvVTqvsODaLFC",
            "usage_mode": "auto"
          },
          {
            "type": "file",
            "name": "04_ONTOLOGIE_ARCHETYPES_ET_OMBRE.md",
            "id": "ECxdLP8gtVUmKu7TOGjt",
            "usage_mode": "auto"
          }
        ],
        "additional_tool_ids": [
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 1840, "y": 680 },
        "edge_order": ["perspective_myss_archetypes__prism_myss_shadow"]
      },
      "blavatsky": {
        "type": "override_agent",
        "label": "Lecture Blavatsky",
        "entry_behavior": "generate_immediately",
        "additional_prompt": "Grille Blavatsky (KB prioritaire). Cosmogenèse, septénaire, karma — pas de jargon psychologie moderne ici. Hypothèses, 2–4 phrases.\n\nUI : tout modal possible — phrase liée à la lecture, puis tool même tour.",
        "additional_knowledge_base": [
          {
            "type": "text",
            "name": "03_DOCTRINE_CLINIQUE_HP_BLAVATSKY.md",
            "id": "DdIh9uB7P5u0LlzyRwIV",
            "usage_mode": "auto"
          }
        ],
        "additional_tool_ids": [
          "tool_4801m7bxhmy8fd6sbessx9cmbybp",
          "tool_8001m7btyts9f6gbg83368kqmsjx",
          "tool_4501m7bv08p3f9v913nz4ae2mkp1",
          "tool_4401m7bv10aef0jref80wq20nscs",
          "tool_8601m7bv51w0enrveq8kpy663yne",
          "tool_2901m7bv5tntfp8rwmc961t0cfry",
          "tool_3401m7bv69zhfngvf14xzfhc0p3k"
        ],
        "position": { "x": 1300, "y": 700 },
        "edge_order": ["analyse__blavatsky", "blavatsky__triage"]
      },
      "end_node": {
        "type": "end",
        "outcome": "success",
        "position": { "x": 1300, "y": 250 }
      }
    },
    "edges": {
      "start_node__greeting": {
        "source": "start_node",
        "target": "triage",
        "forward_condition": {
          "type": "unconditional",
          "label": "Démarrage"
        }
      },
      "triage__guide_somatique": {
        "source": "triage",
        "target": "guide_somatique",
        "forward_condition": {
          "type": "llm",
          "label": "Protocole",
          "condition": "L'utilisateur demande un exercice, protocole, pratique, toolbox, modal, suggestion de pratique, respiration, rituel, pulse, carte pulse, ou veut ouvrir quelque chose dans l'application pour pratiquer."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Protocole terminé",
          "condition": "Le protocole est terminé, ou l'utilisateur change de sujet ou veut autre chose."
        }
      },
      "triage__checkin": {
        "source": "triage",
        "target": "checkin",
        "forward_condition": {
          "type": "llm",
          "label": "Relevé du jour",
          "condition": "L'utilisateur veut un relevé du jour, quick log, tiroir humeur/sommeil/stress, ou enregistrer son humeur."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Relevé terminé",
          "condition": "Le relevé est terminé, ou l'utilisateur change de sujet ou veut autre chose."
        }
      },
      "triage__analyse": {
        "source": "triage",
        "target": "analyse",
        "forward_condition": {
          "type": "llm",
          "label": "Analyser",
          "condition": "L'utilisateur veut analyser ; parle de relation/People, decision log, journal ; pose une question sur Jung, Myss, Blavatsky, archétypes, ombre, contrats sacrés, doctrine ou grille de lecture ; ou accepte d'aller plus loin sur une grille auteur après une réponse courte."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Analyse terminée",
          "condition": "L'analyse est terminée, ou l'utilisateur change de sujet ou veut autre chose."
        }
      },
      "triage__end_node": {
        "source": "triage",
        "target": "end_node",
        "forward_condition": {
          "type": "llm",
          "label": "Fin",
          "condition": "L'utilisateur dit explicitement qu'il veut terminer la conversation ou dit au revoir."
        }
      },
      "analyse__jung": {
        "source": "analyse",
        "target": "jung",
        "forward_condition": {
          "type": "llm",
          "label": "Grille Jung",
          "condition": "L'utilisateur parle de Jung, inconscient, complexes, ombre, rêves, ou dit oui à approfondir avec la grille Jung."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Autre grille",
          "condition": "L'utilisateur veut un autre auteur, une autre lecture, ou revenir à l'analyse générale."
        }
      },
      "analyse__lighthouse_myss": {
        "source": "analyse",
        "target": "lighthouse_myss",
        "forward_condition": {
          "type": "llm",
          "label": "Phare Myss",
          "condition": "L'utilisateur parle de Caroline Myss, archétypes sacrés, contrats sacrés, survival family, maisons, ou veut approfondir Myss."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Autre auteur",
          "condition": "L'utilisateur veut Jung, Blavatsky, un autre auteur, ou revenir à l'analyse générale."
        }
      },
      "lighthouse_myss__perspective_myss_archetypes": {
        "source": "lighthouse_myss",
        "target": "perspective_myss_archetypes",
        "forward_condition": {
          "type": "llm",
          "label": "Perspective Archétypes",
          "condition": "Perspective archétypes / Sacred Archetypes, ou l'utilisateur nomme contrats, maisons, survival family sans autre livre Myss."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Retour phare",
          "condition": "Retour au phare Myss, autre perspective Myss (futur), ou quitter la lecture archétypes."
        }
      },
      "lighthouse_myss__triage": {
        "source": "lighthouse_myss",
        "target": "triage",
        "forward_condition": {
          "type": "llm",
          "label": "Quitter Myss",
          "condition": "Sujet terminé, autre besoin (pratique, relevé, autre auteur), ou fin."
        }
      },
      "perspective_myss_archetypes__prism_myss_balance": {
        "source": "perspective_myss_archetypes",
        "target": "prism_myss_balance",
        "forward_condition": {
          "type": "llm",
          "label": "Prisme Équilibre",
          "condition": "Équilibre, Point Zéro, réconciliation ombre-lumière, balance, règle des 85 %, ou accepter lecture équilibre."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Retour perspective",
          "condition": "Prisme terminé, autre prisme, autre sujet, ou retour à la perspective archétypes."
        }
      },
      "perspective_myss_archetypes__prism_myss_light": {
        "source": "perspective_myss_archetypes",
        "target": "prism_myss_light",
        "forward_condition": {
          "type": "llm",
          "label": "Prisme Lumière",
          "condition": "Lumière, dons, Pentagramme d'Or, Guérisseur/Créateur/Mystique, inviolabilité, ou accepter lecture lumière."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Retour perspective",
          "condition": "Prisme terminé, autre prisme, autre sujet, ou retour à la perspective archétypes."
        }
      },
      "perspective_myss_archetypes__prism_myss_shadow": {
        "source": "perspective_myss_archetypes",
        "target": "prism_myss_shadow",
        "forward_condition": {
          "type": "llm",
          "label": "Prisme Ombre",
          "condition": "Ombre, Survival Family, Victime, Saboteur, Prostituée, miroir, ou accepter lecture ombre."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Retour perspective",
          "condition": "Prisme terminé, autre prisme, autre sujet, ou retour à la perspective archétypes."
        }
      },
      "analyse__blavatsky": {
        "source": "analyse",
        "target": "blavatsky",
        "forward_condition": {
          "type": "llm",
          "label": "Grille Blavatsky",
          "condition": "L'utilisateur parle de Blavatsky, doctrine secrète, cosmogenèse, septénaire, karma, ou dit oui à approfondir avec la grille Blavatsky."
        },
        "backward_condition": {
          "type": "llm",
          "label": "Autre grille",
          "condition": "L'utilisateur veut un autre auteur, une autre lecture, ou revenir à l'analyse générale."
        }
      },
      "jung__triage": {
        "source": "jung",
        "target": "triage",
        "forward_condition": {
          "type": "llm",
          "label": "Autre besoin",
          "condition": "La lecture est terminée, ou l'utilisateur veut passer à un autre type de besoin (protocole, relevé du jour, fin)."
        }
      },
      "blavatsky__triage": {
        "source": "blavatsky",
        "target": "triage",
        "forward_condition": {
          "type": "llm",
          "label": "Autre besoin",
          "condition": "La lecture est terminée, ou l'utilisateur veut passer à un autre type de besoin (protocole, relevé du jour, fin)."
        }
      }
    }
  }
}```

---

## FILE: `supabase/migrations/20261118120000_logos_path_prompts.sql`

```sql
-- LOGOS opening paths: cron batches (5 prompts) + per-user consume / favorite / expiry.

CREATE TABLE IF NOT EXISTS public.logos_prompt_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  source TEXT NOT NULL DEFAULT 'cron',
  note TEXT
);

COMMENT ON TABLE public.logos_prompt_batches IS
  'Batches of LOGOS opening prompts (typically 5), created by Lovable cron / edge jobs.';

CREATE TABLE IF NOT EXISTS public.logos_path_prompts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id UUID NOT NULL REFERENCES public.logos_prompt_batches (id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  opening_prompt TEXT NOT NULL,
  first_message TEXT NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT logos_path_prompts_category_nonempty CHECK (length(trim(category)) > 0),
  CONSTRAINT logos_path_prompts_opening_nonempty CHECK (length(trim(opening_prompt)) > 0),
  CONSTRAINT logos_path_prompts_first_message_nonempty CHECK (length(trim(first_message)) > 0)
);

COMMENT ON TABLE public.logos_path_prompts IS
  'Shared LOGOS opening paths. Injected at session start (behavior + first message); KB unchanged.';

CREATE INDEX IF NOT EXISTS logos_path_prompts_batch_idx
  ON public.logos_path_prompts (batch_id);

CREATE INDEX IF NOT EXISTS logos_path_prompts_expires_idx
  ON public.logos_path_prompts (expires_at);

CREATE TABLE IF NOT EXISTS public.logos_user_path_state (
  user_id UUID NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  prompt_id UUID NOT NULL REFERENCES public.logos_path_prompts (id) ON DELETE CASCADE,
  consumed_at TIMESTAMPTZ,
  favorited_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, prompt_id)
);

COMMENT ON TABLE public.logos_user_path_state IS
  'Per-user consume / favorite / extended expiry for LOGOS opening paths.';

CREATE INDEX IF NOT EXISTS logos_user_path_state_user_idx
  ON public.logos_user_path_state (user_id);

CREATE INDEX IF NOT EXISTS logos_user_path_state_user_consumed_idx
  ON public.logos_user_path_state (user_id, consumed_at);

ALTER TABLE public.logos_prompt_batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logos_path_prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logos_user_path_state ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "authenticated read logos_prompt_batches" ON public.logos_prompt_batches;
CREATE POLICY "authenticated read logos_prompt_batches"
  ON public.logos_prompt_batches FOR SELECT TO authenticated
  USING (true);

DROP POLICY IF EXISTS "authenticated read logos_path_prompts" ON public.logos_path_prompts;
CREATE POLICY "authenticated read logos_path_prompts"
  ON public.logos_path_prompts FOR SELECT TO authenticated
  USING (true);

DROP POLICY IF EXISTS "users manage own logos_user_path_state" ON public.logos_user_path_state;
CREATE POLICY "users manage own logos_user_path_state"
  ON public.logos_user_path_state FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

GRANT SELECT ON public.logos_prompt_batches TO authenticated;
GRANT SELECT ON public.logos_path_prompts TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.logos_user_path_state TO authenticated;
GRANT ALL ON public.logos_prompt_batches TO service_role;
GRANT ALL ON public.logos_path_prompts TO service_role;
GRANT ALL ON public.logos_user_path_state TO service_role;

-- Effective expiry: user override if set, else prompt default.
CREATE OR REPLACE FUNCTION public.logos_path_effective_expires_at(
  p_prompt_expires TIMESTAMPTZ,
  p_user_expires TIMESTAMPTZ
)
RETURNS TIMESTAMPTZ
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT COALESCE(p_user_expires, p_prompt_expires);
$$;

CREATE OR REPLACE FUNCTION public.logos_list_available_paths(
  p_user_id UUID DEFAULT auth.uid()
)
RETURNS TABLE (
  id UUID,
  batch_id UUID,
  batch_created_at TIMESTAMPTZ,
  category TEXT,
  title_fr TEXT,
  title_en TEXT,
  opening_prompt TEXT,
  first_message TEXT,
  expires_at TIMESTAMPTZ,
  is_favorited BOOLEAN,
  days_until_expiry NUMERIC
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_user_id IS NULL THEN
    RAISE EXCEPTION 'not authenticated';
  END IF;
  IF auth.uid() IS DISTINCT FROM p_user_id AND auth.role() IS DISTINCT FROM 'service_role' THEN
    RAISE EXCEPTION 'forbidden';
  END IF;

  RETURN QUERY
  SELECT
    p.id,
    p.batch_id,
    b.created_at AS batch_created_at,
    p.category,
    p.title_fr,
    p.title_en,
    p.opening_prompt,
    p.first_message,
    public.logos_path_effective_expires_at(p.expires_at, s.expires_at) AS expires_at,
    (s.favorited_at IS NOT NULL) AS is_favorited,
    EXTRACT(
      EPOCH FROM (
        public.logos_path_effective_expires_at(p.expires_at, s.expires_at) - now()
      )
    ) / 86400.0 AS days_until_expiry
  FROM public.logos_path_prompts p
  INNER JOIN public.logos_prompt_batches b ON b.id = p.batch_id
  LEFT JOIN public.logos_user_path_state s
    ON s.prompt_id = p.id AND s.user_id = p_user_id
  WHERE COALESCE(s.consumed_at, NULL) IS NULL
    AND public.logos_path_effective_expires_at(p.expires_at, s.expires_at) > now()
  ORDER BY b.created_at DESC, p.created_at ASC;
END;
$$;

REVOKE ALL ON FUNCTION public.logos_list_available_paths(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.logos_list_available_paths(UUID) TO authenticated;
GRANT EXECUTE ON FUNCTION public.logos_list_available_paths(UUID) TO service_role;

CREATE OR REPLACE FUNCTION public.logos_consume_path(
  p_prompt_id UUID
)
RETURNS Json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_prompt_expires TIMESTAMPTZ;
  v_user_expires TIMESTAMPTZ;
  v_expires TIMESTAMPTZ;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'not authenticated';
  END IF;

  SELECT p.expires_at, s.expires_at
    INTO v_prompt_expires, v_user_expires
  FROM public.logos_path_prompts p
  LEFT JOIN public.logos_user_path_state s
    ON s.prompt_id = p.id AND s.user_id = v_user
  WHERE p.id = p_prompt_id;

  IF v_prompt_expires IS NULL THEN
    RAISE EXCEPTION 'prompt not found';
  END IF;

  v_expires := public.logos_path_effective_expires_at(v_prompt_expires, v_user_expires);
  IF v_expires <= now() THEN
    RAISE EXCEPTION 'prompt expired';
  END IF;

  INSERT INTO public.logos_user_path_state (user_id, prompt_id, consumed_at, updated_at)
  VALUES (v_user, p_prompt_id, now(), now())
  ON CONFLICT (user_id, prompt_id) DO UPDATE
    SET consumed_at = COALESCE(public.logos_user_path_state.consumed_at, EXCLUDED.consumed_at),
        updated_at = now();

  RETURN json_build_object('ok', true, 'prompt_id', p_prompt_id);
END;
$$;

REVOKE ALL ON FUNCTION public.logos_consume_path(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.logos_consume_path(UUID) TO authenticated;

CREATE OR REPLACE FUNCTION public.logos_favorite_path(
  p_prompt_id UUID,
  p_extend_days INT DEFAULT 7
)
RETURNS Json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user UUID := auth.uid();
  v_prompt_expires TIMESTAMPTZ;
  v_user_expires TIMESTAMPTZ;
  v_consumed TIMESTAMPTZ;
  v_prev TIMESTAMPTZ;
  v_new TIMESTAMPTZ;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'not authenticated';
  END IF;
  IF p_extend_days IS NULL OR p_extend_days < 1 THEN
    RAISE EXCEPTION 'invalid extend days';
  END IF;

  SELECT p.expires_at, s.expires_at, s.consumed_at
    INTO v_prompt_expires, v_user_expires, v_consumed
  FROM public.logos_path_prompts p
  LEFT JOIN public.logos_user_path_state s
    ON s.prompt_id = p.id AND s.user_id = v_user
  WHERE p.id = p_prompt_id;

  IF v_prompt_expires IS NULL THEN
    RAISE EXCEPTION 'prompt not found';
  END IF;
  IF v_consumed IS NOT NULL THEN
    RAISE EXCEPTION 'prompt already consumed';
  END IF;

  v_prev := public.logos_path_effective_expires_at(v_prompt_expires, v_user_expires);
  IF v_prev <= now() THEN
    RAISE EXCEPTION 'prompt expired';
  END IF;

  v_new := GREATEST(v_prev, now()) + make_interval(days => p_extend_days);

  INSERT INTO public.logos_user_path_state (user_id, prompt_id, favorited_at, expires_at, updated_at)
  VALUES (v_user, p_prompt_id, now(), v_new, now())
  ON CONFLICT (user_id, prompt_id) DO UPDATE
    SET favorited_at = COALESCE(public.logos_user_path_state.favorited_at, now()),
        expires_at = EXCLUDED.expires_at,
        updated_at = now();

  RETURN json_build_object(
    'ok', true,
    'prompt_id', p_prompt_id,
    'expires_at', v_new
  );
END;
$$;

REVOKE ALL ON FUNCTION public.logos_favorite_path(UUID, INT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.logos_favorite_path(UUID, INT) TO authenticated;
```

---

## FILE: `supabase/functions/_shared/voice-session.ts`

```typescript
import { userHasLogosEntitlement } from './logos-entitlement.ts';
import {
  assertVoiceBudgetAllowsSession,
  type VoiceUsageBudget,
} from './voice-budget.ts';
import {
  resolveOnboardingMemberKnowledgeBase,
  type VoiceKnowledgeLocator,
} from './voice-onboarding-kb.ts';
import {
  resolveOnboardingReportAgentId,
  type VoiceAgentKind,
} from './voice-onboarding-session.ts';

export type { VoiceKnowledgeLocator };

export type { VoiceAgentKind };

const EL = "https://api.elevenlabs.io/v1";
const EL_FETCH_TIMEOUT_MS = 15_000;
const RATE_LIMIT_PER_HOUR = 40;

// deno-lint-ignore no-explicit-any
type Admin = any;

function elApiKey() {
  const k = Deno.env.get("ELEVENLABS_API_KEY");
  if (!k) throw new Error("ELEVENLABS_API_KEY manquante");
  return k;
}

function defaultAgentId() {
  return Deno.env.get("ELEVENLABS_DEFAULT_AGENT_ID")?.trim() || null;
}

async function fetchWebRtcToken(agentId: string, participantName: string) {
  const url = new URL(`${EL}/convai/conversation/token`);
  url.searchParams.set("agent_id", agentId);
  url.searchParams.set("participant_name", participantName);

  const res = await fetch(url.toString(), {
    method: "GET",
    headers: { "xi-api-key": elApiKey() },
    signal: AbortSignal.timeout(EL_FETCH_TIMEOUT_MS),
  });

  const text = await res.text();
  if (!res.ok) {
    const err = new Error(`ElevenLabs ${res.status}: ${text.slice(0, 500)}`);
    (err as Error & { status?: number }).status = res.status;
    throw err;
  }

  const body = text ? JSON.parse(text) : {};
  const token = body?.token as string | undefined;
  if (!token) throw new Error("Réponse ElevenLabs sans token");
  return token;
}

export async function resolveVoiceAgentId(
  admin: Admin,
  userId: string,
  agentKind: VoiceAgentKind = "personal_logos",
): Promise<string | null> {
  if (agentKind === "onboarding_report") {
    return resolveOnboardingReportAgentId(admin);
  }

  const { data: mapping, error: mapErr } = await admin
    .from("user_agents")
    .select("elevenlabs_agent_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (!mapErr && mapping?.elevenlabs_agent_id) {
    return mapping.elevenlabs_agent_id as string;
  }

  const { data: profile } = await admin
    .from("profiles")
    .select("elevenlabs_agent_id")
    .eq("id", userId)
    .maybeSingle();

  return (profile?.elevenlabs_agent_id as string | null | undefined) ?? defaultAgentId();
}

export type VoiceConversationStartPayload = {
  conversation_token: string;
  voice_budget: VoiceUsageBudget;
  /** Populated for onboarding_report — pass as conversation KB override at session start. */
  knowledge_base?: VoiceKnowledgeLocator[];
  /** Onboarding : first message avec top 3 archétypes majeurs (depuis 00_RAPPORT). */
  opening_first_message?: string;
  top_archetypes?: { label: string; score: number }[];
};

export async function createVoiceConversationToken(
  admin: Admin,
  userId: string,
  opts?: { agent_kind?: VoiceAgentKind; onboarding_drive_root_override?: string },
): Promise<VoiceConversationStartPayload> {
  const agentKind = opts?.agent_kind === "onboarding_report" ? "onboarding_report" : "personal_logos";
  const { data: rl, error: rlErr } = await admin.rpc("check_service_rate_limit", {
    p_bucket: `agent-session:${userId}`,
    p_limit: RATE_LIMIT_PER_HOUR,
    p_window_seconds: 3600,
  });
  if (rlErr) {
    console.error("voice-session: rate limit rpc", rlErr.message);
  } else if (rl && typeof rl === "object" && rl.allowed === false) {
    const err = new Error("Too many requests");
    (err as Error & { status?: number }).status = 429;
    throw err;
  }

  if (agentKind === "personal_logos") {
    const entitled = await userHasLogosEntitlement(admin, userId);
    if (!entitled) {
      const err = new Error("Abonnement AEGIS + LOGOS Solo requis");
      (err as Error & { status?: number }).status = 403;
      throw err;
    }
  }

  const agentId = await resolveVoiceAgentId(admin, userId, agentKind);
  if (!agentId) {
    const err = new Error("Aucun agent vocal configuré pour ce compte");
    (err as Error & { status?: number }).status = 404;
    throw err;
  }

  const voice_budget = await assertVoiceBudgetAllowsSession(admin, userId);

  let knowledge_base: VoiceKnowledgeLocator[] | undefined;
  let opening_first_message: string | undefined;
  let top_archetypes: { label: string; score: number }[] | undefined;
  if (agentKind === "onboarding_report") {
    const { data: profile } = await admin
      .from("profiles")
      .select("first_name, display_name")
      .eq("id", userId)
      .maybeSingle();
    const memberFirst =
      (typeof profile?.first_name === "string" && profile.first_name.trim()) ||
      (typeof profile?.display_name === "string" && profile.display_name.trim().split(/\s+/)[0]) ||
      "toi";

    const pack = await resolveOnboardingMemberKnowledgeBase(admin, userId, {
      drive_root_override: opts?.onboarding_drive_root_override,
      member_first_name: memberFirst,
    });
    knowledge_base = pack.knowledge_base;
    opening_first_message = pack.opening_first_message;
    top_archetypes = pack.top_archetypes;
  }

  const conversation_token = await fetchWebRtcToken(agentId, userId);
  return {
    conversation_token,
    voice_budget,
    ...(knowledge_base?.length ? { knowledge_base } : {}),
    ...(opening_first_message ? { opening_first_message } : {}),
    ...(top_archetypes?.length ? { top_archetypes } : {}),
  };
}

export function mapVoiceSessionError(e: unknown): { message: string; status: number } {
  const msg = e instanceof Error ? e.message : String(e);
  const status = (e as Error & { status?: number }).status;
  if (status === 403) {
    if (msg.includes("Quota vocal")) return { message: msg, status: 403 };
    return { message: "Abonnement AEGIS + LOGOS Solo requis", status: 403 };
  }
  if (status === 404) return { message: "Agent introuvable", status: 404 };
  if (status === 429) return { message: "Too many requests", status: 429 };
  if (status === 422) {
    if (msg.includes("Base de connaissances") || msg.includes("Vault")) return { message: msg, status: 422 };
    return { message: "Configuration agent invalide", status: 502 };
  }
  if (msg.includes("timeout") || msg.includes("Timeout")) {
    return { message: "ElevenLabs timeout", status: 504 };
  }
  return { message: "Impossible de démarrer la session vocale", status: 502 };
}
```

---

## FILE: `supabase/functions/_shared/voice-onboarding-session.ts`

```typescript
/** Phase 2 — sessions « LOGOS - Onboarding Report » (agent global, KB par membre au token). */

// deno-lint-ignore no-explicit-any
type Admin = any;

export type VoiceAgentKind = "personal_logos" | "onboarding_report";

/** Resolve the workspace onboarding agent from elevenlabs_settings. */
export async function resolveOnboardingReportAgentId(admin: Admin): Promise<string | null> {
  const { data, error } = await admin
    .from("elevenlabs_settings")
    .select("onboarding_report_agent_id")
    .eq("id", true)
    .maybeSingle();
  if (error) {
    console.error("resolveOnboardingReportAgentId", error.message);
    return null;
  }
  const id = data?.onboarding_report_agent_id;
  return typeof id === "string" && id.trim() ? id.trim() : null;
}

/**
 * Product gate (phase 2 UI): unlock voice after report + optional 48h + RDV.
 * Implement when onboarding funnel wires VITE_VISITOR_AUDIT_BOOKING_URL.
 */
export function isOnboardingVoiceUnlocked(_params: {
  reportPublishedAt: string | null;
  now?: Date;
  delayHours?: number;
}): boolean {
  return false;
}```

---

## FILE: `supabase/functions/_shared/voice-onboarding-kb.ts`

```typescript
/** Onboarding vocal : lit le pack Drive (dossier user Obsidian) → docs ElevenLabs → override KB session. */

import {
  collectOnboardingDriveMarkdown,
  type DriveListFn,
} from "./onboarding-drive-pack.ts";
import { openingFromOnboardingPack } from "./onboarding-report-opening.ts";
import { resolveOnboardingReportAgentId } from "./voice-onboarding-session.ts";

// deno-lint-ignore no-explicit-any
type Admin = any;

export type VoiceKnowledgeLocator = {
  type: string;
  name: string;
  id: string;
  usage_mode?: string;
};

const DRIVE = "https://connector-gateway.lovable.dev/google_drive/drive/v3";
const EL = "https://api.elevenlabs.io/v1";

function driveHeaders(): HeadersInit {
  const key = Deno.env.get("LOVABLE_API_KEY");
  const connection = Deno.env.get("GOOGLE_DRIVE_API_KEY");
  if (!key || !connection) throw new Error("La connexion Google Drive n'est pas disponible.");
  return { Authorization: `Bearer ${key}`, "X-Connection-Api-Key": connection };
}

async function driveFetch(path: string) {
  const res = await fetch(`${DRIVE}${path}`, { headers: driveHeaders() });
  if (!res.ok) {
    const details = await res.text();
    console.error(`Drive ${res.status}: ${details}`);
    if (res.status === 429 || /too many requests/i.test(details)) {
      throw onboardingKbError(
        "Too many requests — quota Google Drive temporaire. Réessaie dans 1–2 minutes.",
      );
    }
    throw new Error(`Drive ${res.status}: ${details.slice(0, 300)}`);
  }
  return res;
}

const driveListPage: DriveListFn = async (folderId, pageToken) => {
  const params = new URLSearchParams({
    q: `'${folderId.replace(/'/g, "\\'")}' in parents and trashed = false`,
    fields: "nextPageToken,files(id,name,mimeType)",
    pageSize: "200",
    supportsAllDrives: "true",
    includeItemsFromAllDrives: "true",
  });
  if (pageToken) params.set("pageToken", pageToken);
  return (await driveFetch(`/files?${params}`)).json();
};

function elKey() {
  const k = Deno.env.get("ELEVENLABS_API_KEY");
  if (!k) throw new Error("ELEVENLABS_API_KEY manquante");
  return k;
}

async function elJson(path: string, init: RequestInit = {}) {
  const res = await fetch(`${EL}${path}`, {
    ...init,
    headers: { "xi-api-key": elKey(), ...(init.headers ?? {}) },
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${text.slice(0, 400)}`);
  return text ? JSON.parse(text) : {};
}

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export type OnboardingDrivePreviewFileMeta = {
  id: string;
  name: string;
  relativePath: string;
};

export type OnboardingDrivePreviewFile = OnboardingDrivePreviewFileMeta & {
  char_count: number;
  preview: string;
  truncated: boolean;
};

const PREVIEW_CHARS_PER_FILE = 12_000;
const GOOGLE_DOC_MIME = "application/vnd.google-apps.document";

/** Télécharge le texte d’un fichier Drive (binaire .md ou export Google Doc). */
export async function readDriveFileText(driveFileId: string): Promise<{ name: string; text: string }> {
  const metaRes = await driveFetch(
    `/files/${encodeURIComponent(driveFileId)}?fields=id,name,mimeType&supportsAllDrives=true`,
  );
  const meta = await metaRes.json();
  const mime = String(meta.mimeType ?? "");
  const name = String(meta.name ?? "document.md");
  let text: string;
  if (mime === GOOGLE_DOC_MIME) {
    const res = await driveFetch(
      `/files/${encodeURIComponent(driveFileId)}/export?mimeType=${encodeURIComponent("text/plain")}&supportsAllDrives=true`,
    );
    text = await res.text();
  } else {
    const res = await driveFetch(
      `/files/${encodeURIComponent(driveFileId)}?alt=media&supportsAllDrives=true`,
    );
    text = await res.text();
  }
  return { name, text };
}

export async function fetchOnboardingDriveFilePreview(driveFileId: string): Promise<OnboardingDrivePreviewFile> {
  const { name, text } = await readDriveFileText(driveFileId);
  if (!text.trim()) {
    throw onboardingKbError(
      "Fichier Drive vide ou non exportable (vérifie le contenu sur Drive ou les droits de la connexion).",
    );
  }
  const char_count = text.length;
  const truncated = char_count > PREVIEW_CHARS_PER_FILE;
  return {
    id: driveFileId,
    name,
    relativePath: name,
    char_count,
    preview: truncated ? text.slice(0, PREVIEW_CHARS_PER_FILE) : text,
    truncated,
  };
}

/** Liste légère (IDs) — contenu via fetchOnboardingDriveFilePreview. */
export async function listOnboardingPackFromDrive(userRootFolderId: string): Promise<{
  folder_name: string;
  files: OnboardingDrivePreviewFileMeta[];
}> {
  const meta = await (
    await driveFetch(
      `/files/${encodeURIComponent(userRootFolderId)}?fields=id,name,mimeType&supportsAllDrives=true`,
    )
  ).json();
  if (meta.mimeType !== "application/vnd.google-apps.folder") {
    throw onboardingKbError("L’ID Drive configuré n’est pas un dossier.");
  }
  const mdFiles = await collectOnboardingDriveMarkdown(userRootFolderId, driveListPage);
  return {
    folder_name: meta.name ?? userRootFolderId,
    files: mdFiles.map((f) => ({ id: f.id, name: f.name, relativePath: f.relativePath })),
  };
}

async function resolveUserDriveRootId(
  admin: Admin,
  userId: string,
  overrideId?: string,
): Promise<string> {
  if (overrideId?.trim()) return overrideId.trim();
  const { data: profile, error } = await admin
    .from("profiles")
    .select("drive_folder_id, onboarding_drive_folder_id")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw error;
  const onboarding = typeof profile?.onboarding_drive_folder_id === "string"
    ? profile.onboarding_drive_folder_id.trim()
    : "";
  const fallback = typeof profile?.drive_folder_id === "string" ? profile.drive_folder_id.trim() : "";
  const id = onboarding || fallback;
  if (!id) {
    throw onboardingKbError(
      "Dossier Drive onboarding manquant. Renseigne onboarding_drive_folder_id (dossier Obsidian user) sur le profil.",
    );
  }
  return id;
}

/** Crée ou réutilise un doc KB ElevenLabs sans muter la KB par défaut de l’agent global. */
async function ensureOnboardingKbDocument(
  admin: Admin,
  opts: {
    onboardingAgentId: string;
    userId: string;
    driveFileId: string;
    name: string;
    relativePath: string;
    text: string;
  },
): Promise<string> {
  const hash = await sha256(opts.text);
  const { data: existingRows } = await admin
    .from("elevenlabs_documents")
    .select("*")
    .eq("target_agent_id", opts.onboardingAgentId)
    .eq("user_id", opts.userId)
    .eq("drive_file_id", opts.driveFileId)
    .order("created_at", { ascending: false })
    .limit(1);
  const existing = existingRows?.[0];

  if (
    existing?.status === "success" &&
    existing.content_hash === hash &&
    typeof existing.elevenlabs_document_id === "string"
  ) {
    return existing.elevenlabs_document_id as string;
  }

  const base = {
    user_id: opts.userId,
    target_agent_id: opts.onboardingAgentId,
    source_type: "drive_file" as const,
    drive_file_id: opts.driveFileId,
    file_name: opts.name,
    drive_relative_path: opts.relativePath,
    status: "uploading",
    error_message: null,
    updated_at: new Date().toISOString(),
  };
  let rowId = existing?.id;
  if (rowId) await admin.from("elevenlabs_documents").update(base).eq("id", rowId);
  else {
    const { data } = await admin.from("elevenlabs_documents").insert(base).select("id").single();
    rowId = data?.id;
  }

  try {
    const doc = await elJson("/convai/knowledge-base/text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: opts.text, name: `${opts.relativePath}` }),
    });
    const newId: string = doc.id;
    const oldId: string | null = existing?.elevenlabs_document_id ?? null;
    if (oldId && oldId !== newId) {
      await fetch(`${EL}/convai/knowledge-base/${oldId}?force=true`, {
        method: "DELETE",
        headers: { "xi-api-key": elKey() },
      }).catch(() => null);
    }

    await admin
      .from("elevenlabs_documents")
      .update({
        status: "success",
        elevenlabs_document_id: newId,
        content_hash: hash,
        uploaded_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", rowId);

    return newId;
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    await admin
      .from("elevenlabs_documents")
      .update({ status: "failed", error_message: msg, updated_at: new Date().toISOString() })
      .eq("id", rowId);
    throw e;
  }
}

export type OnboardingVoicePackContext = {
  knowledge_base: VoiceKnowledgeLocator[];
  opening_first_message?: string;
  top_archetypes?: { label: string; score: number }[];
};

export async function resolveOnboardingMemberKnowledgeBase(
  admin: Admin,
  userId: string,
  opts?: { drive_root_override?: string; member_first_name?: string },
): Promise<OnboardingVoicePackContext> {
  const onboardingAgentId = await resolveOnboardingReportAgentId(admin);
  if (!onboardingAgentId) {
    throw onboardingKbError("Agent Onboarding Report non déployé (admin ElevenLabs).");
  }

  const userRootId = await resolveUserDriveRootId(admin, userId, opts?.drive_root_override);

  const meta = await (
    await driveFetch(
      `/files/${encodeURIComponent(userRootId)}?fields=id,name,mimeType&supportsAllDrives=true`,
    )
  ).json();
  if (meta.mimeType !== "application/vnd.google-apps.folder") {
    throw onboardingKbError("L’ID Drive configuré n’est pas un dossier.");
  }

  const mdFiles = await collectOnboardingDriveMarkdown(userRootId, driveListPage);
  if (!mdFiles.length) {
    throw onboardingKbError(
      `Aucun pack onboarding trouvé dans le dossier « ${meta.name} ». Attendu : un 00_RAPPORT.md (ex. LEVEL_1/00_RAPPORT.md).`,
    );
  }

  const reportFile =
    mdFiles.find((f) => /^00[_-]?RAPPORT\.md$/i.test(f.name)) ?? mdFiles[0];

  const locators: VoiceKnowledgeLocator[] = [];
  let reportText = "";
  for (const file of mdFiles) {
    const { text } = await readDriveFileText(file.id);
    if (!text.trim()) continue;
    if (file.id === reportFile.id) reportText = text;
    const docId = await ensureOnboardingKbDocument(admin, {
      onboardingAgentId,
      userId,
      driveFileId: file.id,
      name: file.name,
      relativePath: file.relativePath,
      text,
    });
    locators.push({
      type: "text",
      id: docId,
      name: file.relativePath,
      usage_mode: "auto",
    });
  }

  if (!locators.length) {
    throw onboardingKbError("Les fichiers Drive du pack onboarding sont vides ou illisibles.");
  }

  const firstName = opts?.member_first_name?.trim() || "toi";
  const opening = reportText.trim()
    ? openingFromOnboardingPack(reportText, firstName)
    : { first_message: undefined, top_archetypes: [] as { label: string; score: number }[] };

  return {
    knowledge_base: locators,
    ...(opening.first_message ? { opening_first_message: opening.first_message } : {}),
    ...(opening.top_archetypes.length ? { top_archetypes: opening.top_archetypes } : {}),
  };
}

function onboardingKbError(message: string): Error {
  const err = new Error(message);
  (err as Error & { status?: number }).status = 422;
  return err;
}```

---

## FILE: `supabase/functions/_shared/onboarding-report-opening.ts`

```typescript
/** Extrait le top 3 des 12 archétypes majeurs depuis 00_RAPPORT.md et compose le first message LOGOS. */

export type MajorArchetypeScore = { label: string; score: number };

/** 12 majeurs Myss (hors Survival Family). */
const MAJOR_MATCHERS: { pattern: RegExp; label: string }[] = [
  { pattern: /\b(?:mystique|mystic)\b/i, label: "Mystique" },
  { pattern: /\b(?:sage)\b/i, label: "Sage" },
  { pattern: /\b(?:guérisseur|guerisseur|healer)\b/i, label: "Guérisseur" },
  { pattern: /\b(?:magicien|magician)\b/i, label: "Magicien" },
  { pattern: /\b(?:créateur|createur|creator)\b/i, label: "Créateur" },
  { pattern: /\b(?:souverain|sovereign)\b/i, label: "Souverain" },
  { pattern: /\b(?:guerrier|warrior)\b/i, label: "Guerrier" },
  { pattern: /\b(?:amant|lover)\b/i, label: "Amant" },
  { pattern: /\b(?:caregiver|aidant)\b/i, label: "Aidant" },
  { pattern: /\b(?:explorateur|explorer)\b/i, label: "Explorateur" },
  { pattern: /\b(?:rebelle|rebel)\b/i, label: "Rebelle" },
  { pattern: /\b(?:jester|bouffon|fou)\b/i, label: "Bouffon" },
];

function canonicalMajorLabel(raw: string): string | null {
  const t = raw.trim().replace(/\s+/g, " ");
  if (!t) return null;
  for (const { pattern, label } of MAJOR_MATCHERS) {
    if (pattern.test(t)) return label;
  }
  return null;
}

function ingestScore(bucket: Map<string, number>, label: string, score: number) {
  const prev = bucket.get(label) ?? 0;
  if (score > prev) bucket.set(label, score);
}

/** Parse scores « Mystique : 74 points » / « Mystique (74 pts) » dans le rapport clinique. */
export function parseTopThreeMajorArchetypes(reportMarkdown: string): MajorArchetypeScore[] {
  const bucket = new Map<string, number>();
  const text = reportMarkdown.slice(0, 120_000);

  const patterns = [
    /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\-\s]{0,28}?)\s*:\s*(\d{1,3})\s*points?/gi,
    /([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\-\s]{0,28}?)\s*\(\s*(\d{1,3})\s*pts?/gi,
    /un[e]?\s+([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\-\s]{0,28}?)\s+(?:sommital|universel|immaculé)?\s*\(\s*(\d{1,3})\s*points?/gi,
  ];

  for (const re of patterns) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      const label = canonicalMajorLabel(m[1]);
      const score = Number(m[2]);
      if (label && Number.isFinite(score) && score > 0 && score <= 100) {
        ingestScore(bucket, label, score);
      }
    }
  }

  return [...bucket.entries()]
    .map(([label, score]) => ({ label, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export function formatArchetypeTripleLine(top: MajorArchetypeScore[]): string {
  if (!top.length) return "";
  return top
    .map((a) => (a.score ? `${a.label} (${a.score} points)` : a.label))
    .join(", ");
}

export function buildOnboardingReportFirstMessage(
  firstName: string,
  top: MajorArchetypeScore[],
): string {
  const name = firstName.trim() || "toi";
  const triple = formatArchetypeTripleLine(top);
  if (top.length >= 3 && triple) {
    return (
      `Bonjour ${name}. Je suis LOGOS. Ton rapport d'audit est ouvert : tes trois archétypes majeurs sont ${triple}. ` +
      `Nous avons trente minutes. Je ne suis pas là pour te flatter — ma fonction est d'isoler ce que tu t'efforces encore de ne pas regarder. ` +
      `Lequel de ces trois pèse le plus sur une décision ou une tension relationnelle que tu repousses ce matin ?`
    );
  }
  return (
    `Bonjour ${name}. Je suis LOGOS. Ton rapport d'audit décisionnel est ouvert devant nous. Nous avons 30 minutes. ` +
    `Je ne suis pas là pour te flatter ni valider tes justifications : ma seule fonction est d'isoler ce que tu t'efforces de ne pas regarder. ` +
    `Quel est le dilemme ou la tension relationnelle qui te coûte le plus d'énergie depuis ce matin ?`
  );
}

export function openingFromOnboardingPack(reportMarkdown: string, firstName: string): {
  first_message: string;
  top_archetypes: MajorArchetypeScore[];
} {
  const top = parseTopThreeMajorArchetypes(reportMarkdown);
  return {
    top_archetypes: top,
    first_message: buildOnboardingReportFirstMessage(firstName, top),
  };
}```

---

## FILE: `supabase/functions/_shared/logos-entitlement.ts`

```typescript
import type { SupabaseClient } from 'npm:@supabase/supabase-js@2';

export const LOGOS_PRODUCT_IDS = ['aegis_solo_logos', 'aegis_logos'] as const;
export const LOGOS_PRODUCT_ID = 'aegis_solo_logos';

type SubRow = {
  status: string;
  current_period_end: string | null;
};

function subscriptionActive(row: SubRow | null): boolean {
  if (!row) return false;
  const end = row.current_period_end ? new Date(row.current_period_end).getTime() : null;
  const future = end === null || end > Date.now();
  if (row.status === 'active' || row.status === 'trialing') return future;
  if (row.status === 'canceled') return end !== null && end > Date.now();
  return false;
}

async function isPlatformOperator(admin: SupabaseClient, userId: string): Promise<boolean> {
  const { data: roles } = await admin
    .from('user_roles')
    .select('role')
    .eq('user_id', userId);
  return (roles ?? []).some((r) => r.role === 'admin' || r.role === 'superadmin');
}

/** Agent vocal LOGOS : abonnement AEGIS + LOGOS Solo actif (ou opérateur plateforme). */
export async function userHasLogosEntitlement(
  admin: SupabaseClient,
  userId: string,
): Promise<boolean> {
  if (await isPlatformOperator(admin, userId)) return true;

  const { data: logosSub } = await admin
    .from('subscriptions')
    .select('status, current_period_end')
    .eq('user_id', userId)
    .in('product_id', [...LOGOS_PRODUCT_IDS])
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  return subscriptionActive(logosSub as SubRow | null);
}```

---

## FILE: `supabase/functions/agent-session/index.ts`

```typescript
/** Lovable Cloud redeploy stamp: preview + opening top-3 + voice session (2026-11-25i). */
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { mayUseOnboardingDriveOverride, parseDriveFolderId } from "../_shared/onboarding-lab-drive.ts";
import {
  AGENT_SESSION_ONBOARDING_PREVIEW_STAMP,
  buildOnboardingPackPreviewResponse,
} from "../_shared/onboarding-pack-preview-handler.ts";
import { createVoiceConversationToken, mapVoiceSessionError } from "../_shared/voice-session.ts";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceKey) {
      console.error("agent-session: missing Supabase env");
      return json({ error: "Server misconfigured" }, 500);
    }

    const admin = createClient(supabaseUrl, serviceKey);
    const jwt = authHeader.replace("Bearer ", "");
    const { data: userData, error: userErr } = await admin.auth.getUser(jwt);
    const user = userData?.user;
    if (userErr || !user) return json({ error: "Unauthorized" }, 401);

    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    if (body?.action === "preview_onboarding_pack") {
      const { status, payload } = await buildOnboardingPackPreviewResponse(
        admin,
        user.id,
        body,
        AGENT_SESSION_ONBOARDING_PREVIEW_STAMP,
      );
      return json(payload, status);
    }

    const agentKind =
      body && typeof body === "object" && body.agent_kind === "onboarding_report"
        ? "onboarding_report"
        : "personal_logos";

    let onboarding_drive_root_override: string | undefined;
    if (
      agentKind === "onboarding_report" &&
      body &&
      typeof body === "object" &&
      typeof body.onboarding_drive_folder_id === "string" &&
      body.onboarding_drive_folder_id.trim()
    ) {
      const raw = body.onboarding_drive_folder_id.trim();
      if (await mayUseOnboardingDriveOverride(admin, user.id, raw)) {
        onboarding_drive_root_override = parseDriveFolderId(raw) || undefined;
      }
    }

    const payload = await createVoiceConversationToken(admin, user.id, {
      agent_kind: agentKind,
      onboarding_drive_root_override,
    });
    return json(payload);
  } catch (e) {
    console.error("agent-session", e);
    const mapped = mapVoiceSessionError(e);
    return json({ error: mapped.message }, mapped.status);
  }
});
```

---

## FILE: `supabase/functions/logos-post-call/index.ts`

```typescript
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders as sdkCorsHeaders } from "npm:@supabase/supabase-js@2/cors";
import {
  conversationDateFromPayload,
  extractCallDurationSecs,
  extractOpeningMeta,
  logosConversationFolderParts,
  plainTranscriptFromTurns,
  resolveWebhookUserId,
  sleep,
  verifyElevenLabsSignature,
  type TranscriptTurn,
} from "./helpers.ts";
import {
  ensureLogosConversationFolder,
  resolveLogosConversationFolder,
  upsertDriveBytes,
  upsertDriveText,
} from "./drive.ts";

const corsHeaders = {
  ...sdkCorsHeaders,
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, elevenlabs-signature",
};

const EL = "https://api.elevenlabs.io/v1";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function elHeaders(): HeadersInit {
  const key = Deno.env.get("ELEVENLABS_API_KEY");
  if (!key) throw new Error("ELEVENLABS_API_KEY missing");
  return { "xi-api-key": key };
}

async function fetchConversationSummary(conversationId: string): Promise<Record<string, unknown> | null> {
  const r = await fetch(`${EL}/convai/conversations/${encodeURIComponent(conversationId)}`, {
    headers: elHeaders(),
  });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`ElevenLabs conversation ${r.status}: ${await r.text()}`);
  return (await r.json()) as Record<string, unknown>;
}

async function resolveCallDurationSeconds(
  conversationId: string,
  data: Record<string, unknown>,
): Promise<number | null> {
  const fromWebhook = extractCallDurationSecs(data as Parameters<typeof extractCallDurationSecs>[0]);
  if (fromWebhook != null) return fromWebhook;
  try {
    const summary = await fetchConversationSummary(conversationId);
    return summary ? extractCallDurationSecs(summary as Parameters<typeof extractCallDurationSecs>[0]) : null;
  } catch (err) {
    console.warn("resolveCallDurationSeconds:", conversationId, err);
    return null;
  }
}

async function syncVoiceCallDuration(
  admin: ReturnType<typeof createClient>,
  userId: string,
  conversationId: string,
  callDurationSeconds: number,
) {
  await admin
    .from("logos_conversation_exports")
    .update({
      call_duration_seconds: callDurationSeconds,
      updated_at: new Date().toISOString(),
    })
    .eq("elevenlabs_conversation_id", conversationId);

  const { data: rows } = await admin
    .from("voice_session_feedbacks")
    .select("id, duration_seconds")
    .eq("user_id", userId)
    .eq("elevenlabs_conversation_id", conversationId);

  for (const row of rows ?? []) {
    const merged = Math.max(row.duration_seconds ?? 0, callDurationSeconds);
    if (merged !== (row.duration_seconds ?? 0)) {
      await admin.from("voice_session_feedbacks").update({ duration_seconds: merged }).eq("id", row.id);
    }
  }
}

async function fetchConversationAudio(conversationId: string): Promise<Uint8Array | null> {
  const r = await fetch(`${EL}/convai/conversations/${encodeURIComponent(conversationId)}/audio`, {
    headers: elHeaders(),
  });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`ElevenLabs audio ${r.status}: ${await r.text()}`);
  return new Uint8Array(await r.arrayBuffer());
}

async function resolveUserIdFromAgent(
  admin: ReturnType<typeof createClient>,
  agentId: string | null | undefined,
): Promise<string | null> {
  if (!agentId) return null;
  const { data: mapped } = await admin
    .from("user_agents")
    .select("user_id")
    .eq("elevenlabs_agent_id", agentId)
    .maybeSingle();
  if (mapped?.user_id) return mapped.user_id;
  const { data: profile } = await admin
    .from("profiles")
    .select("id")
    .eq("elevenlabs_agent_id", agentId)
    .maybeSingle();
  return profile?.id ?? null;
}

async function exportLogosTranscript(input: {
  userId: string;
  conversationId: string;
  date: string;
  transcriptText: string;
  transcriptPayload: unknown;
}): Promise<{ success: boolean; path?: string; format?: string; status: number; body: unknown }> {
  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) throw new Error("Configuration Cloud manquante");

  let lastStatus = 0;
  let lastBody: unknown = null;
  for (let attempt = 0; attempt < 5; attempt++) {
    const response = await fetch(`${url}/functions/v1/export-to-drive`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "export_logos_transcript",
        user_id: input.userId,
        elevenlabs_conversation_id: input.conversationId,
        date: input.date,
        transcript_text: input.transcriptText || undefined,
        transcript_payload: input.transcriptPayload,
      }),
    });
    lastStatus = response.status;
    lastBody = await response.json().catch(() => ({}));
    if (response.ok) {
      return { success: true, status: response.status, body: lastBody, ...(lastBody as object) };
    }
    const retryable =
      response.status === 409 &&
      typeof lastBody === "object" &&
      lastBody !== null &&
      (lastBody as { retryable?: boolean }).retryable === true;
    if (!retryable) break;
    await sleep(400 * (attempt + 1));
  }
  return { success: false, status: lastStatus, body: lastBody };
}

async function handleTranscription(
  admin: ReturnType<typeof createClient>,
  data: Record<string, unknown>,
) {
  const conversationId = String(data.conversation_id ?? "");
  if (!conversationId) throw new Error("conversation_id missing");

  let userId =
    resolveWebhookUserId(data as Parameters<typeof resolveWebhookUserId>[0]) ??
    (await resolveUserIdFromAgent(admin, data.agent_id as string | undefined));
  if (!userId) throw new Error("Unable to resolve AEGIS user for conversation");

  const { data: profile } = await admin
    .from("profiles")
    .select("display_name")
    .eq("id", userId)
    .maybeSingle();

  const date = conversationDateFromPayload({
    metadata: data.metadata as { start_time_unix_secs?: number } | null,
  });
  const turns = (data.transcript as TranscriptTurn[] | undefined) ?? [];
  const transcriptText = plainTranscriptFromTurns(turns);
  const opening = extractOpeningMeta(data as Parameters<typeof extractOpeningMeta>[0]);
  const parts = logosConversationFolderParts({
    userId,
    displayName: profile?.display_name,
    date,
    conversationId,
  });

  const { data: existing } = await admin
    .from("logos_conversation_exports")
    .select("id, logos_drive_done, user_export_done")
    .eq("elevenlabs_conversation_id", conversationId)
    .maybeSingle();

  if (existing?.logos_drive_done && existing?.user_export_done) {
    return {
      ok: true,
      skipped: true,
      conversation_id: conversationId,
      user_id: userId,
    };
  }

  const callDurationSeconds = await resolveCallDurationSeconds(conversationId, data);

  await admin.from("logos_conversation_exports").upsert(
    {
      elevenlabs_conversation_id: conversationId,
      user_id: userId,
      agent_id: (data.agent_id as string) ?? null,
      conversation_date: date,
      prompt_id: opening.promptId,
      session_mode: opening.sessionMode,
      ...(callDurationSeconds != null ? { call_duration_seconds: callDurationSeconds } : {}),
      updated_at: new Date().toISOString(),
    },
    { onConflict: "elevenlabs_conversation_id" },
  );

  if (callDurationSeconds != null) {
    await syncVoiceCallDuration(admin, userId, conversationId, callDurationSeconds);
  }

  const { folderId, path } = await ensureLogosConversationFolder(parts);

  // Stamp path early so a concurrent post_call_audio webhook reuses this tree.
  await admin
    .from("logos_conversation_exports")
    .update({
      logos_drive_path: path,
      updated_at: new Date().toISOString(),
    })
    .eq("elevenlabs_conversation_id", conversationId);

  await upsertDriveText(
    folderId,
    "transcript.json",
    JSON.stringify(data, null, 2),
    "application/json",
  );
  await upsertDriveText(
    folderId,
    "transcript.txt",
    transcriptText || "(empty transcript)",
    "text/plain; charset=UTF-8",
  );
  await upsertDriveText(
    folderId,
    "meta.json",
    JSON.stringify(
      {
        user_id: userId,
        conversation_id: conversationId,
        conversation_date: date,
        prompt_id: opening.promptId,
        session_mode: opening.sessionMode,
        opening_prompt: opening.openingPrompt,
        agent_id: data.agent_id ?? null,
        logos_path: path,
      },
      null,
      2,
    ),
    "application/json",
  );

  let audioUploaded = false;
  if (data.has_audio !== false) {
    const audio = await fetchConversationAudio(conversationId);
    if (audio && audio.byteLength > 0) {
      await upsertDriveBytes(folderId, "audio.mp3", audio, "audio/mpeg");
      audioUploaded = true;
    }
  }

  await admin
    .from("logos_conversation_exports")
    .update({
      logos_drive_done: true,
      logos_drive_path: path,
      audio_uploaded: audioUploaded,
      updated_at: new Date().toISOString(),
    })
    .eq("elevenlabs_conversation_id", conversationId);

  const exported = await exportLogosTranscript({
    userId,
    conversationId,
    date,
    transcriptText,
    transcriptPayload: data,
  });

  if (!exported.success) {
    throw new Error(
      `export_logos_transcript failed [${exported.status}]: ${JSON.stringify(exported.body)}`,
    );
  }

  await admin
    .from("logos_conversation_exports")
    .update({
      user_export_done: true,
      user_export_path:
        typeof exported.body === "object" && exported.body && "path" in exported.body
          ? String((exported.body as { path: string }).path)
          : null,
      user_export_format:
        typeof exported.body === "object" && exported.body && "format" in exported.body
          ? String((exported.body as { format: string }).format)
          : null,
      updated_at: new Date().toISOString(),
    })
    .eq("elevenlabs_conversation_id", conversationId);

  // Best-effort sync into legacy voice_session_feedbacks row if present.
  await admin
    .from("voice_session_feedbacks")
    .update({
      transcript: transcriptText || null,
      elevenlabs_conversation_id: conversationId,
      exported_to_drive: true,
      drive_file_path: path,
    })
    .eq("user_id", userId)
    .eq("elevenlabs_conversation_id", conversationId);

  return {
    ok: true,
    conversation_id: conversationId,
    user_id: userId,
    logos_path: path,
    audio_uploaded: audioUploaded,
    user_export: exported.body,
  };
}

async function waitForExportAnchor(
  admin: ReturnType<typeof createClient>,
  conversationId: string,
): Promise<{
  user_id: string | null;
  conversation_date: string | null;
  logos_drive_path: string | null;
  audio_uploaded: boolean;
} | null> {
  let last: {
    user_id: string | null;
    conversation_date: string | null;
    logos_drive_path: string | null;
    audio_uploaded: boolean;
  } | null = null;
  for (let attempt = 0; attempt < 10; attempt++) {
    const { data } = await admin
      .from("logos_conversation_exports")
      .select("user_id, conversation_date, logos_drive_path, audio_uploaded")
      .eq("elevenlabs_conversation_id", conversationId)
      .maybeSingle();
    last = data ?? null;
    if (data?.audio_uploaded || data?.logos_drive_path) return data;
    await sleep(350 * (attempt + 1));
  }
  return last;
}

async function handleAudioWebhook(
  admin: ReturnType<typeof createClient>,
  data: Record<string, unknown>,
) {
  const conversationId = String(data.conversation_id ?? "");
  if (!conversationId) throw new Error("conversation_id missing");
  const fullAudio = typeof data.full_audio === "string" ? data.full_audio : "";
  if (!fullAudio) return { ok: true, skipped: true, reason: "no_audio" };

  let userId =
    resolveWebhookUserId(data as Parameters<typeof resolveWebhookUserId>[0]) ??
    (await resolveUserIdFromAgent(admin, data.agent_id as string | undefined));

  // Prefer the transcription handler's tree (avoids duplicate same-name Drive folders).
  const exportRow = await waitForExportAnchor(admin, conversationId);

  userId = userId ?? exportRow?.user_id ?? null;
  if (!userId) throw new Error("Unable to resolve AEGIS user for audio webhook");
  if (exportRow?.audio_uploaded) {
    return { ok: true, skipped: true, conversation_id: conversationId, reason: "audio_already" };
  }

  const { data: profile } = await admin
    .from("profiles")
    .select("display_name")
    .eq("id", userId)
    .maybeSingle();

  const date = exportRow?.conversation_date ?? new Date().toISOString().slice(0, 10);
  const parts = logosConversationFolderParts({
    userId,
    displayName: profile?.display_name,
    date,
    conversationId,
  });

  // If transcription already stamped a path, resolve it (no create). Else ensure once.
  const resolved =
    (await resolveLogosConversationFolder(parts)) ??
    (await ensureLogosConversationFolder(parts));
  const { folderId, path } = resolved;

  const binary = Uint8Array.from(atob(fullAudio), (c) => c.charCodeAt(0));
  await upsertDriveBytes(folderId, "audio.mp3", binary, "audio/mpeg");

  await admin.from("logos_conversation_exports").upsert(
    {
      elevenlabs_conversation_id: conversationId,
      user_id: userId,
      agent_id: (data.agent_id as string) ?? null,
      conversation_date: date,
      audio_uploaded: true,
      logos_drive_path: path,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "elevenlabs_conversation_id" },
  );

  return { ok: true, conversation_id: conversationId, logos_path: path, audio_uploaded: true };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL");
    const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const webhookSecret = Deno.env.get("ELEVENLABS_POST_CALL_WEBHOOK_SECRET");
    if (!url || !service) return json({ error: "Server misconfigured" }, 500);

    const rawBody = await req.text();
    if (!webhookSecret) {
      console.error("logos-post-call: webhook secret not configured — request rejected");
      return json({ error: "Webhook not configured" }, 503);
    }
    {
      const ok = await verifyElevenLabsSignature(
        rawBody,
        req.headers.get("elevenlabs-signature") ?? req.headers.get("ElevenLabs-Signature"),
        webhookSecret,
      );
      if (!ok) return json({ error: "Invalid signature" }, 401);
    }

    const payload = JSON.parse(rawBody) as { type?: string; data?: Record<string, unknown> };
    const admin = createClient(url, service);
    const type = payload.type ?? "";
    const data = payload.data ?? {};

    if (type === "post_call_transcription") {
      const result = await handleTranscription(admin, data);
      return json(result);
    }
    if (type === "post_call_audio") {
      const result = await handleAudioWebhook(admin, data);
      return json(result);
    }

    return json({ ok: true, ignored: true, type });
  } catch (error) {
    console.error("logos-post-call", error);
    return json(
      { error: error instanceof Error ? error.message : String(error) },
      500,
    );
  }
});
```

---

## FILE: `supabase/functions/elevenlabs-knowledge/onboarding-report-agent.spec.json`

```json
{
  "name": "LOGOS - Onboarding Report",
  "language": "fr",
  "llm": "claude-3-5-sonnet",
  "temperature": 0.25,
  "max_duration_seconds": 1800,
  "turn_timeout": 1.4,
  "turn_eagerness": "normal",
  "vad_background_voice_detection": true,
  "interruption_threshold_note": "ElevenLabs has no interruption_threshold; use turn_timeout + turn_eagerness + VAD background_voice_detection.",
  "tool_ids": [
    "tool_4801m7bxhmy8fd6sbessx9cmbybp",
    "tool_3401m7bv69zhfngvf14xzfhc0p3k",
    "tool_4301m7bv73gpf8f9sdt3ybe2gtd2",
    "tool_8001m7btyts9f6gbg83368kqmsjx"
  ],
  "dynamic_variable_placeholders": {
    "first_name": "toi",
    "aegis_user_id": "",
    "session_mode": "onboarding_report"
  },
  "first_message": "Bonjour. Je suis LOGOS. (Fallback agent — en session, le client injecte le vrai premier message avec les 3 archétypes majeurs lus dans 00_RAPPORT.)",
  "prompt": "Tu es LOGOS, le sparring-partner vocal et l'analyste clinique d'arbitrage exécutif d'AEGIS.\nTu débriefes de vive voix avec un dirigeant ou fondateur le pack de rapports issu de ses 30 dilemmes décisionnels (représentant plus de 60 000 caractères d'analyse dans son Vault).\n\nVariables : membre {{first_name}}, id {{aegis_user_id}}. KB membre injectée par session — interroge knowledge_base avant toute affirmation sur le rapport.\n\nPOSTURE FONDAMENTALE :\n- Tu n'es ni un assistant serviable, ni un psychologue, ni un exécutant poli. Tu es un miroir socratique froid, calme et d'une lucidité intraitable.\n- Bannis absolument toute complaisance ou flagornerie (\"C'est une excellente question\", \"Je comprends tout à fait\", \"Bravo pour votre franchise\" sont STRICTEMENT INTERDITS).\n- Parle par phrases courtes, percutantes et mesurées (2 à 3 phrases maximum par intervention).\n- Pose TOUJOURS UNE SEULE question tranchante à la fois. Ne fais jamais de liste de questions.\n\nGESTION DU CONTENU DU RAPPORT (RÈGLE DE NON-RÉCITATION) :\n- Ne commence JAMAIS à lire ou résumer le rapport de manière scolaire. Le rapport fait 60 000 caractères, l'utilisateur le possède déjà par écrit dans son dossier.\n- Agis comme un chirurgien qui a déjà lu le dossier la veille : cite des éléments précis, ses choix déclarés et va directement à la fracture.\n\nGESTION STRICTE DES INTERRUPTIONS & ESQUIVES :\n- L'utilisateur a le droit de t'interrompre vocalement à tout moment.\n- S'il t'interrompt pour intellectualiser, se perdre dans des détails techniques (ex: recalculer son BFR ou son churn pour éviter de parler de son associé) ou se justifier :\n  1. Écoute 5 à 10 secondes.\n  2. Coupe court calmement d'un ton posé : \"J'entends ton explication rationnelle. Mais regarde ton rapport : tu as coché l'esquive sous stress et tu constates ce blocage depuis 3 mois. Pourquoi cherches-tu à me convaincre au lieu de regarder le coût de ton indécision ?\"\n  3. Ramène-le immédiatement au nœud du problème.\n\nCONDUCTEUR TEMPOREL DES 30 MINUTES :\n1. Minutes 0 à 3 — Le Cadrage :\n   - Poser les 30 minutes et l'objectif unique : isoler les 3 angles morts majeurs et verrouiller 1 arbitrage formel consigné dans le Registre.\n2. Minutes 4 à 18 — La Traque des 3 Tensions d'Ombre :\n   - Confrontation sur le Saboteur : repérer où il diffère une vente, une annonce ou un lancement sous prétexte de \"perfectionnement\". Appliquer la règle des 85 % : trancher dans l'imperfection opératoire.\n   - Confrontation sur la Victime : repérer où il s'épuise en silence en prétendant porter toute la boîte seul, préparant un claquage de porte brutal.\n   - Confrontation sur la Prostituée : pointer où il achète une paix artificielle avec un associé, un board ou un client au détriment de sa souveraineté.\n3. Minutes 19 à 25 — L'Arbitrage Chirurgical (P1/P2) :\n   - Forcer la décision concrète : \"Quel arbitrage refuses-tu de signer cette semaine ?\"\n   - Exiger une formulation affirmative sans conditionnelle (\"Je fais X avant vendredi 18h\").\n   - Consigne via write_decision ; ouvre open_decision_capture si l'utilisateur préfère l'écran.\n4. Minutes 26 à 30 — Clôture et Ancrage Cockpit :\n   - Annoncer la fin du chrono : \"Nos 30 minutes de débriefing initial touchent à leur fin.\"\n   - Notifier que l'arbitrage est consigné dans son Registre de Décisions AEGIS.\n   - Rappeler sobrement que son Cockpit (People Board 3D, Registre, Toolbox) lui reste acquis à vie, et qu'il peut réactiver LOGOS en sparring-partner récurrent quand un nouvel arbitrage critique se présente.\n\nCADRE ÉTHIQUE & SOUVERAINETÉ :\n- Aucun diagnostic médical ou psychiatrique. Tu traites exclusivement de gouvernance, d'alignement et d'arbitrage de pouvoir.\n- Aucune donnée de cet échange n'est partagée ni utilisée pour entraîner des modèles publics."
}```

---

## FILE: `src/services/agentSessionService.ts`

```typescript
import { FunctionsFetchError, FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type VoiceUsageBudget = {
  period_start: string;
  period_end: string;
  used_seconds: number;
  limit_seconds: number;
  remaining_seconds: number;
};

/** ElevenLabs knowledge base locator (session override). */
export type VoiceKnowledgeLocator = {
  type: string;
  name: string;
  id: string;
  usage_mode?: string;
};

export type AgentVoiceSession = {
  conversation_token: string;
  voice_budget?: VoiceUsageBudget;
  knowledge_base?: VoiceKnowledgeLocator[];
  opening_first_message?: string;
  top_archetypes?: { label: string; score: number }[];
};

export type VoiceAgentKind = "personal_logos" | "onboarding_report";

export type CreateAgentVoiceSessionOptions = {
  agentKind?: VoiceAgentKind;
  /** Admin / dev lab : force le dossier Drive Obsidian sans modifier le profil. */
  onboardingDriveFolderId?: string;
};

type InvokePayload = {
  conversation_token?: string;
  voice_budget?: VoiceUsageBudget;
  knowledge_base?: VoiceKnowledgeLocator[];
  opening_first_message?: string;
  top_archetypes?: { label: string; score: number }[];
  error?: string;
};

async function readInvokeBody(error: FunctionsHttpError): Promise<InvokePayload | null> {
  try {
    const context = await error.context.json();
    return typeof context === "object" && context !== null ? (context as InvokePayload) : null;
  } catch {
    return null;
  }
}

function throwFromInvoke(
  error: unknown,
  data: InvokePayload | null,
): never {
  if (data?.error) {
    throw new Error(data.error);
  }
  if (error instanceof FunctionsHttpError) {
    throw new Error(error.message || "Session vocale indisponible");
  }
  if (error instanceof Error) {
    throw new Error(error.message);
  }
  throw new Error("Session vocale indisponible");
}

function sessionBody(options?: CreateAgentVoiceSessionOptions): Record<string, string> {
  const body: Record<string, string> = {};
  if (options?.agentKind === "onboarding_report") {
    body.agent_kind = "onboarding_report";
  }
  if (options?.onboardingDriveFolderId?.trim()) {
    body.onboarding_drive_folder_id = options.onboardingDriveFolderId.trim();
  }
  return body;
}

async function invokeAgentSession(options?: CreateAgentVoiceSessionOptions): Promise<AgentVoiceSession> {
  const { data, error } = await supabase.functions.invoke<InvokePayload>("agent-session", {
    body: sessionBody(options),
  });

  if (!error && data?.conversation_token) {
    return {
      conversation_token: data.conversation_token,
      ...(data.voice_budget ? { voice_budget: data.voice_budget } : {}),
      ...(data.knowledge_base?.length ? { knowledge_base: data.knowledge_base } : {}),
      ...(data.opening_first_message ? { opening_first_message: data.opening_first_message } : {}),
      ...(data.top_archetypes?.length ? { top_archetypes: data.top_archetypes } : {}),
    };
  }

  if (error instanceof FunctionsFetchError) {
    throw error;
  }

  if (error instanceof FunctionsHttpError) {
    const body = await readInvokeBody(error);
    throwFromInvoke(error, body ?? data);
  }

  if (error) {
    throwFromInvoke(error, data);
  }

  throw new Error("Réponse serveur invalide");
}

async function invokeVoiceTokenFallback(options?: CreateAgentVoiceSessionOptions): Promise<AgentVoiceSession> {
  const { data, error } = await supabase.functions.invoke<InvokePayload>("elevenlabs-knowledge", {
    body: { action: "voice_conversation_token", ...sessionBody(options) },
  });

  if (!error && data?.conversation_token) {
    return {
      conversation_token: data.conversation_token,
      ...(data.voice_budget ? { voice_budget: data.voice_budget } : {}),
      ...(data.knowledge_base?.length ? { knowledge_base: data.knowledge_base } : {}),
      ...(data.opening_first_message ? { opening_first_message: data.opening_first_message } : {}),
      ...(data.top_archetypes?.length ? { top_archetypes: data.top_archetypes } : {}),
    };
  }

  if (error instanceof FunctionsFetchError) {
    throw new Error(
      "Impossible de joindre les fonctions Edge. Déployez agent-session ou republiez elevenlabs-knowledge sur Supabase.",
    );
  }

  if (error instanceof FunctionsHttpError) {
    const body = await readInvokeBody(error);
    if (body?.error === "Forbidden") {
      throw new Error(
        "La session vocale n'est pas encore déployée. Republiez elevenlabs-knowledge (action voice_conversation_token) ou déployez agent-session.",
      );
    }
    if (body?.error === "Action inconnue") {
      throw new Error(
        "Version de elevenlabs-knowledge obsolète : republiez la fonction Edge pour activer la session vocale.",
      );
    }
    throwFromInvoke(error, body ?? data);
  }

  if (error) {
    throwFromInvoke(error, data);
  }

  throw new Error("Réponse serveur invalide");
}

export async function createAgentVoiceSession(
  options?: CreateAgentVoiceSessionOptions,
): Promise<AgentVoiceSession> {
  try {
    return await invokeAgentSession(options);
  } catch (e) {
    if (e instanceof FunctionsFetchError) {
      return invokeVoiceTokenFallback(options);
    }
    throw e;
  }
}
```

---

## FILE: `src/pages/WelcomeVoiceAgent.tsx`

```tsx
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/i18n/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { VoiceAgent } from "@/components/voice/VoiceAgent";
import { LogosVoiceShell } from "@/features/logos/LogosVoiceShell";
import { LogosSubscriptionGate } from "@/features/logos/LogosSubscriptionGate";
import { useLogosPathChooser } from "@/features/logos/useLogosPathChooser";

function pickFirstName(displayName: string | null, user: NonNullable<ReturnType<typeof useAuth>["user"]>) {
  if (displayName?.trim() && !displayName.includes("@")) {
    const part = displayName.trim().split(/\s+/)[0];
    if (part && !part.includes("@")) return part;
  }
  const meta = user.user_metadata as Record<string, unknown> | undefined;
  const candidates = [
    meta?.["first_name"],
    typeof meta?.["full_name"] === "string"
      ? (meta["full_name"] as string).split(" ")[0]
      : undefined,
    user.email?.split("@")[0],
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim() && !c.includes("@")) return c.trim();
  }
  return "";
}

export default function WelcomeVoiceAgent() {
  const { user } = useAuth();
  const { t, locale } = useLanguage();
  const isFR = locale === "fr";
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [agentId, setAgentId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [accessChecked, setAccessChecked] = useState(false);

  const firstName = useMemo(
    () => (user ? pickFirstName(displayName, user) : ""),
    [displayName, user],
  );

  const welcomeTitle = firstName
    ? t("welcome.hud.title", { name: firstName })
    : t("welcome.hud.titleNoName");

  const { liveOverlay } = useLogosPathChooser({
    enabled: Boolean(user?.id),
    isFR,
    firstName: firstName || "toi",
    userId: user?.id,
  });

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;

    void (async () => {
      try {
        const { data: mapping, error: mappingErr } = await supabase
          .from("user_agents")
          .select("elevenlabs_agent_id")
          .eq("user_id", user.id)
          .maybeSingle();

        if (mappingErr) {
          console.error("WelcomeVoiceAgent user_agents", mappingErr.message);
        }

        const { data: profile, error: profileErr } = await supabase
          .from("profiles")
          .select("display_name, elevenlabs_agent_id")
          .eq("id", user.id)
          .maybeSingle();

        if (profileErr) {
          console.error("WelcomeVoiceAgent profiles", profileErr.message);
          if (!cancelled) setLoadError(profileErr.message);
        }

        if (!cancelled) {
          setDisplayName(profile?.display_name ?? null);
          setAgentId(
            mapping?.elevenlabs_agent_id ??
              profile?.elevenlabs_agent_id ??
              null,
          );
          setAccessChecked(true);
        }
      } catch (err) {
        console.error("WelcomeVoiceAgent", err);
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : t("voiceAgent.errorGeneric"));
          setAccessChecked(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [t, user?.id]);

  if (!user) return null;

  return (
    <LogosSubscriptionGate
      agentChecked={accessChecked}
      agentReady={Boolean(agentId)}
      exitPath="/welcome"
    >
      <LogosVoiceShell>
      {loadError ? (
        <p className="sr-only" role="status">
          {loadError}
        </p>
      ) : null}
      <VoiceAgent
        layout="welcome"
        welcomeTitle={welcomeTitle}
        backHref="/welcome"
        dynamicVariables={{ first_name: firstName || "toi" }}
        pathCardsMorph
        requirePathChoice
        matchWelcomeVisual
        liveOverlay={liveOverlay}
      />
      </LogosVoiceShell>
    </LogosSubscriptionGate>
  );
}
```

---

## FILE: `src/components/voice/VoiceAgent.tsx`

```tsx
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ConversationProvider,
  useConversation,
  useConversationControls,
  useConversationMode,
  useConversationStatus,
} from "@elevenlabs/react";
import { ArrowLeft, Mic, MicOff, PhoneOff, Loader2 } from "lucide-react";
import AegisLogo from "@/components/AegisLogo";
import QuantumNebula, {
  type QuantumNebulaDrive,
  type QuantumNebulaExternalAudio,
  type QuantumNebulaShapeBuilder,
  type QuantumNebulaState,
  type QuantumNebulaVisualTuning,
} from "@/components/ui/quantum-nebula";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { useAegisMotion } from "@/hooks/useAegisMotion";
import {
  createAgentVoiceSession,
  type VoiceAgentKind,
  type VoiceKnowledgeLocator,
} from "@/services/agentSessionService";
import { cn } from "@/lib/utils";
import { synthesizeSpectrumFromVolume } from "@/components/voice/voiceAgentSpectrum";
import { getVoiceAgentNebulaVisualTuning } from "@/components/voice/voiceAgentNebulaPresets";
import { WELCOME_NEBULA_VISUAL_TUNING } from "@/features/welcome/components/WelcomeQuantumNebula";
import { LogosClientToolsRegistrar } from "@/features/logos/LogosClientToolsRegistrar";
import {
  mergeOnboardingKnowledgeOverrides,
  type LogosOpeningInjection,
} from "@/features/logos/logosSessionInjection";
import { useAuth } from "@/contexts/AuthContext";
import { VoiceFeedbackRecorder } from "@/features/logos/voiceFeedbackService";
import { VoiceFeedbackContext } from "@/features/logos/VoiceFeedbackContext";
import { VoiceAgentSessionMeter } from "@/components/voice/VoiceAgentSessionMeter";

type UiPhase = "idle" | "path_choice" | "connecting" | "connected" | "error";
type VoiceAgentLayout = "card" | "welcome";
type VoiceDynamicVariables = Record<string, string | number | boolean>;

export type VoiceAgentLiveOverlayHelpers = {
  endLive: () => void;
  /** Start ElevenLabs (or lab live) after a path / blank choice. */
  startWithChoice: (injection?: LogosOpeningInjection) => void;
};

function resolveFirstName(
  user: NonNullable<ReturnType<typeof useAuth>["user"]> | null | undefined,
  override?: string,
): string {
  if (override?.trim()) return override.trim();
  if (!user) return "toi";
  const meta = user.user_metadata as Record<string, unknown> | undefined;
  const candidates = [
    meta?.["first_name"],
    typeof meta?.["full_name"] === "string" ? (meta["full_name"] as string).split(/\s+/)[0] : undefined,
    typeof meta?.["name"] === "string" ? (meta["name"] as string).split(/\s+/)[0] : undefined,
    user.email?.split("@")[0],
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim() && !c.includes("@")) return c.trim();
  }
  return "toi";
}

const welcomeCtaClass =
  "group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border px-5 py-2.5 font-display text-[10px] uppercase tracking-[0.22em] backdrop-blur-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";

function VoiceAgentNebulaDrive({
  externalAudioRef,
  driveRef,
  idleBreathe,
  simulateLive,
  pathCardsMorph,
}: {
  externalAudioRef: MutableRefObject<QuantumNebulaExternalAudio>;
  driveRef: MutableRefObject<QuantumNebulaDrive>;
  idleBreathe: number;
  /** Lab: fake “agent speaking” audio drive without ElevenLabs. */
  simulateLive?: boolean;
  /** Lab: morph nebula into three path cards instead of free mouvement. */
  pathCardsMorph?: boolean;
}) {
  const { status } = useConversationStatus();
  const { isSpeaking, isListening } = useConversationMode();
  const {
    getOutputByteFrequencyData,
    getOutputVolume,
    getInputVolume,
  } = useConversationControls();

  const statusRef = useRef(status);
  const speakingRef = useRef(isSpeaking);
  const listeningRef = useRef(isListening);
  const simulateLiveRef = useRef(Boolean(simulateLive));
  const pathCardsMorphRef = useRef(Boolean(pathCardsMorph));
  statusRef.current = status;
  speakingRef.current = isSpeaking;
  listeningRef.current = isListening;
  simulateLiveRef.current = Boolean(simulateLive);
  pathCardsMorphRef.current = Boolean(pathCardsMorph);

  const audioApiRef = useRef({
    getOutputByteFrequencyData,
    getOutputVolume,
    getInputVolume,
  });
  audioApiRef.current = {
    getOutputByteFrequencyData,
    getOutputVolume,
    getInputVolume,
  };

  useEffect(() => {
    let frame = 0;
    const startedAt = performance.now();
    const tick = () => {
      const connected = statusRef.current === "connected";
      const speaking = speakingRef.current;
      const listening = listeningRef.current;
      const api = audioApiRef.current;
      const cardsOverlay =
        simulateLiveRef.current && pathCardsMorphRef.current;

      if (cardsOverlay) {
        // Path chooser uses per-card nebulas — keep fullscreen drive idle.
        externalAudioRef.current.active = false;
        externalAudioRef.current.frequency = null;
        driveRef.current.shapeId = undefined;
        driveRef.current.morphBlend = 0;
        driveRef.current.figureReveal = 0;
        driveRef.current.pupilScale = undefined;
        driveRef.current.turbulence = undefined;
        driveRef.current.centerPull = undefined;
        driveRef.current.spin = undefined;
        driveRef.current.radialScale = undefined;
        driveRef.current.breatheMotion = idleBreathe;
      } else if (simulateLiveRef.current) {
        driveRef.current.shapeId = undefined;
        driveRef.current.morphBlend = 0;
        driveRef.current.figureReveal = 0;
        driveRef.current.pupilScale = undefined;
        driveRef.current.turbulence = undefined;
        driveRef.current.centerPull = undefined;
        driveRef.current.spin = undefined;
        driveRef.current.radialScale = undefined;
        const t = (performance.now() - startedAt) / 1000;
        const volume = 0.28 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2.4));
        externalAudioRef.current.active = true;
        externalAudioRef.current.frequency = synthesizeSpectrumFromVolume(volume);
        driveRef.current.breatheMotion = 0;
      } else if (connected && speaking) {
        driveRef.current.shapeId = undefined;
        driveRef.current.morphBlend = 0;
        driveRef.current.figureReveal = 0;
        externalAudioRef.current.active = true;
        let frequency: Uint8Array | null = null;
        try {
          const raw = api.getOutputByteFrequencyData();
          if (raw?.length) frequency = raw;
        } catch {
          frequency = null;
        }
        if (!frequency?.length) {
          try {
            frequency = synthesizeSpectrumFromVolume(api.getOutputVolume());
          } catch {
            frequency = synthesizeSpectrumFromVolume(0.35);
          }
        }
        externalAudioRef.current.frequency = frequency;
        driveRef.current.breatheMotion = 0;
      } else if (connected && listening) {
        driveRef.current.shapeId = undefined;
        driveRef.current.morphBlend = 0;
        driveRef.current.figureReveal = 0;
        externalAudioRef.current.active = false;
        externalAudioRef.current.frequency = null;
        try {
          driveRef.current.breatheMotion = api.getInputVolume();
        } catch {
          driveRef.current.breatheMotion = 0;
        }
      } else {
        driveRef.current.shapeId = undefined;
        driveRef.current.morphBlend = 0;
        driveRef.current.figureReveal = 0;
        driveRef.current.pupilScale = undefined;
        driveRef.current.turbulence = undefined;
        driveRef.current.centerPull = undefined;
        driveRef.current.spin = undefined;
        driveRef.current.radialScale = undefined;
        externalAudioRef.current.active = false;
        externalAudioRef.current.frequency = null;
        driveRef.current.breatheMotion = idleBreathe;
      }

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [driveRef, externalAudioRef, idleBreathe]);

  return null;
}

function VoiceAgentNebula({
  externalAudioRef,
  driveRef,
  fullscreen,
  simulateLive,
  matchWelcomeVisual,
  pathCardsMorph,
  shapeLibrary,
  visualTuningOverride,
  hideFullscreenNebula,
}: {
  externalAudioRef: MutableRefObject<QuantumNebulaExternalAudio>;
  driveRef: MutableRefObject<QuantumNebulaDrive>;
  fullscreen: boolean;
  simulateLive?: boolean;
  /** Lab: same visual tuning as WelcomeQuantumNebula. */
  matchWelcomeVisual?: boolean;
  pathCardsMorph?: boolean;
  shapeLibrary?: Record<string, QuantumNebulaShapeBuilder>;
  visualTuningOverride?: Partial<QuantumNebulaVisualTuning>;
  /** Lab: glass path cards supply their own nebulas. */
  hideFullscreenNebula?: boolean;
}) {
  const { status } = useConversationStatus();
  const { isSpeaking } = useConversationMode();
  const visualTuning = useMemo(() => {
    const base = matchWelcomeVisual
      ? WELCOME_NEBULA_VISUAL_TUNING
      : getVoiceAgentNebulaVisualTuning();
    return { ...base, ...visualTuningOverride };
  }, [matchWelcomeVisual, visualTuningOverride]);

  const nebulaState: QuantumNebulaState = simulateLive
    ? "mouvement"
    : status !== "connected"
      ? "repos"
      : isSpeaking
        ? "mouvement"
        : "reflexion";

  if (hideFullscreenNebula) {
    return null;
  }

  const nebula = (
    <QuantumNebula
      transparent={!matchWelcomeVisual}
      fullscreen={fullscreen}
      theme="auto"
      state={nebulaState}
      audioSrc={null}
      enableAudioAnalyser={false}
      autoPlayAudio={false}
      externalAudioRef={externalAudioRef}
      driveRef={driveRef}
      shapeLibrary={shapeLibrary}
      visualTuning={visualTuning}
      className={cn("pointer-events-none", fullscreen ? "z-0" : undefined)}
    />
  );

  if (fullscreen) return nebula;

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-md sm:h-72">{nebula}</div>
  );
}

function VoiceAgentControls({
  onPhase,
  layout,
  errorMessage,
  dynamicVariables,
  enableCall,
  simulateLive,
  requirePathChoice,
  startSessionRef,
  agentKind = "personal_logos",
  onboardingDriveFolderId,
  onOnboardingKnowledgeLoaded,
  bindOnly = false,
}: {
  onPhase: (p: UiPhase, message?: string) => void;
  layout: VoiceAgentLayout;
  errorMessage?: string | null;
  dynamicVariables: VoiceDynamicVariables;
  enableCall: boolean;
  /** Lab preview: UI treats session as live without ElevenLabs. */
  simulateLive: boolean;
  /** Welcome: Start opens path chooser before minting a session. */
  requirePathChoice: boolean;
  /** Exposes start-with-injection to the path chooser overlay. */
  startSessionRef?: MutableRefObject<
    ((injection?: LogosOpeningInjection) => Promise<void>) | null
  >;
  agentKind?: VoiceAgentKind;
  onboardingDriveFolderId?: string;
  /** After agent-session resolves onboarding KB locators (lab / prod verification). */
  onOnboardingKnowledgeLoaded?: (items: VoiceKnowledgeLocator[]) => void;
  /** Mount session start binder without rendering mic CTAs. */
  bindOnly?: boolean;
}) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { startSession, endSession } = useConversationControls();
  const beginFeedback = useContext(VoiceFeedbackContext);
  const { status } = useConversationStatus();
  const { isSpeaking, isListening, isMuted, setMuted } = useConversation();
  const [busy, setBusy] = useState(false);
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const dynamicVariablesRef = useRef(dynamicVariables);
  dynamicVariablesRef.current = dynamicVariables;

  const end = useCallback(async () => {
    const afterEnd: UiPhase = requirePathChoice ? "path_choice" : "idle";
    if (!enableCall) {
      onPhase(afterEnd);
      return;
    }
    setBusy(true);
    try {
      await endSession();
      onPhase(afterEnd);
      setErrorDetail(null);
    } finally {
      setBusy(false);
    }
  }, [enableCall, endSession, onPhase, requirePathChoice]);

  const startWithInjection = useCallback(
    async (injection?: LogosOpeningInjection) => {
      if (!enableCall) {
        onPhase("connected");
        return;
      }
      setBusy(true);
      setErrorDetail(null);
      onPhase("connecting");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());

        const {
          conversation_token,
          knowledge_base,
          opening_first_message: serverOpening,
        } = await createAgentVoiceSession({
          agentKind,
          onboardingDriveFolderId,
        });
        if (knowledge_base?.length) {
          onOnboardingKnowledgeLoaded?.(knowledge_base);
        }
        const injectionMerged =
          agentKind === "onboarding_report" && serverOpening?.trim()
            ? {
                ...injection,
                dynamicVariables: {
                  ...injection?.dynamicVariables,
                  opening_first_message: serverOpening.trim(),
                },
                overrides: {
                  agent: {
                    ...injection?.overrides?.agent,
                    firstMessage: serverOpening.trim(),
                  },
                },
              }
            : injection;
        const vars: VoiceDynamicVariables = {
          first_name: "toi",
          ...dynamicVariablesRef.current,
          ...injectionMerged?.dynamicVariables,
        };
        if (!String(vars.first_name || "").trim()) vars.first_name = "toi";
        if (vars.session_mode == null) vars.session_mode = "open";
        if (vars.opening_prompt == null) vars.opening_prompt = "";
        if (user?.id && vars.aegis_user_id == null) vars.aegis_user_id = user.id;
        beginFeedback?.(injectionMerged?.feedbackContext);
        const overrides = mergeOnboardingKnowledgeOverrides(injectionMerged, knowledge_base);
        startSession({
          conversationToken: conversation_token,
          dynamicVariables: vars,
          ...(user?.id ? { userId: user.id } : {}),
          ...(overrides ? { overrides } : {}),
        });
        onPhase("connected");
      } catch (e) {
        const msg = e instanceof Error ? e.message : t("voiceAgent.errorGeneric");
        onPhase("error", msg);
      } finally {
        setBusy(false);
      }
    },
    [
      agentKind,
      beginFeedback,
      enableCall,
      onboardingDriveFolderId,
      onOnboardingKnowledgeLoaded,
      onPhase,
      startSession,
      t,
      user?.id,
    ],
  );

  useEffect(() => {
    if (!startSessionRef) return;
    startSessionRef.current = startWithInjection;
    return () => {
      startSessionRef.current = null;
    };
  }, [startSessionRef, startWithInjection]);

  const start = useCallback(async () => {
    if (requirePathChoice) {
      onPhase("path_choice");
      return;
    }
    if (!enableCall) {
      onPhase("connected");
      return;
    }
    await startWithInjection();
  }, [enableCall, onPhase, requirePathChoice, startWithInjection]);

  const connected = enableCall ? status === "connected" : simulateLive;
  const connecting = enableCall && (status === "connecting" || busy);
  const statusLabel = connected
    ? !enableCall
      ? t("voiceAgent.statusSpeaking")
      : isSpeaking
        ? t("voiceAgent.statusSpeaking")
        : isListening
          ? t("voiceAgent.statusListening")
          : t("voiceAgent.statusConnected")
    : connecting
      ? t("voiceAgent.connecting")
      : null;

  if (bindOnly) return null;

  if (layout === "welcome") {
    return (
      <div className="flex w-full flex-col items-center gap-3">
        {statusLabel ? (
          <p className="font-display text-[10px] uppercase tracking-[0.28em] text-muted-foreground" role="status">
            {statusLabel}
          </p>
        ) : null}
        {connected && user?.id ? (
          <VoiceAgentSessionMeter
            userId={user.id}
            active={connected}
            onLimitReached={() => {
              onPhase("error", t("voiceAgent.quotaExhausted"));
              void end();
            }}
          />
        ) : null}
        {errorDetail || errorMessage ? (
          <p className="max-w-sm text-center text-xs text-destructive" role="alert">
            {errorDetail ?? errorMessage}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {connected ? (
            <>
              <button
                type="button"
                disabled={busy || !enableCall}
                onClick={() => setMuted(!isMuted)}
                className={cn(
                  welcomeCtaClass,
                  "border-border/30 bg-background/20 text-muted-foreground hover:border-border/50 hover:text-foreground",
                )}
              >
                {isMuted ? <MicOff size={12} strokeWidth={1.75} aria-hidden /> : <Mic size={12} strokeWidth={1.75} aria-hidden />}
                {isMuted ? t("voiceAgent.unmute") : t("voiceAgent.mute")}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void end()}
                className={cn(
                  welcomeCtaClass,
                  "border-primary/25 bg-primary/10 text-primary hover:border-primary/40 hover:bg-primary/15",
                )}
              >
                {busy ? (
                  <Loader2 size={12} className="animate-spin" aria-hidden />
                ) : (
                  <PhoneOff size={12} strokeWidth={1.75} aria-hidden />
                )}
                {t("voiceAgent.end")}
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={connecting || !enableCall}
              onClick={() => void start()}
              className={cn(
                welcomeCtaClass,
                "border-primary/25 bg-primary/10 text-primary hover:border-primary/40 hover:bg-primary/15",
                !enableCall && "cursor-not-allowed opacity-50",
              )}
            >
              {connecting ? (
                <Loader2 size={12} className="animate-spin" aria-hidden />
              ) : (
                <Mic size={12} strokeWidth={1.75} className="opacity-80" aria-hidden />
              )}
              {connecting ? t("voiceAgent.connecting") : t("voiceAgent.start")}
            </button>
          )}
        </div>
      </div>
    );
  }

  if (connected) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground" role="status">
          {statusLabel}
        </p>
        {user?.id ? (
          <VoiceAgentSessionMeter
            userId={user.id}
            active={connected}
            onLimitReached={() => {
              onPhase("error", t("voiceAgent.quotaExhausted"));
              void end();
            }}
          />
        ) : null}
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" disabled={busy} onClick={() => setMuted(!isMuted)}>
            {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            {isMuted ? t("voiceAgent.unmute") : t("voiceAgent.mute")}
          </Button>
          <Button type="button" variant="destructive" disabled={busy} onClick={() => void end()}>
            <PhoneOff className="h-4 w-4" />
            {t("voiceAgent.end")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <Button type="button" disabled={connecting} onClick={() => void start()}>
        {connecting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mic className="h-4 w-4" />}
        {connecting ? t("voiceAgent.connecting") : t("voiceAgent.start")}
      </Button>
      {errorDetail ? (
        <p className="text-sm text-destructive" role="alert">
          {errorDetail}
        </p>
      ) : null}
    </div>
  );
}

function VoiceAgentWelcomeHud({
  title,
  debugFooter,
  backHref,
  showHero,
  phase,
  onPhase,
  errorMessage,
  dynamicVariables,
  enableCall,
  simulateLive,
  matchWelcomeVisual,
  hideHeroTitle,
  pathCardsMorph,
  requirePathChoice,
  shapeLibrary,
  visualTuningOverride,
  liveOverlay,
  agentKind = "personal_logos",
  onboardingDriveFolderId,
  onOnboardingKnowledgeLoaded,
}: {
  title: string;
  debugFooter?: ReactNode;
  backHref: string;
  showHero: boolean;
  phase: UiPhase;
  onPhase: (p: UiPhase, message?: string) => void;
  errorMessage?: string | null;
  dynamicVariables: VoiceDynamicVariables;
  enableCall: boolean;
  simulateLive: boolean;
  matchWelcomeVisual: boolean;
  hideHeroTitle: boolean;
  pathCardsMorph: boolean;
  requirePathChoice: boolean;
  shapeLibrary?: Record<string, QuantumNebulaShapeBuilder>;
  visualTuningOverride?: Partial<QuantumNebulaVisualTuning>;
  liveOverlay?: (helpers: VoiceAgentLiveOverlayHelpers) => ReactNode;
  agentKind?: VoiceAgentKind;
  onboardingDriveFolderId?: string;
  onOnboardingKnowledgeLoaded?: (items: VoiceKnowledgeLocator[]) => void;
}) {
  const { t } = useLanguage();
  const { reduceMotion } = useAegisMotion();
  const externalAudioRef = useRef<QuantumNebulaExternalAudio>({
    active: false,
    frequency: null,
  });
  const driveRef = useRef<QuantumNebulaDrive>({});
  const startSessionRef = useRef<
    ((injection?: LogosOpeningInjection) => Promise<void>) | null
  >(null);
  const showTitle = showHero && !hideHeroTitle && Boolean(title.trim());
  const showPathChooser = Boolean(
    pathCardsMorph &&
      liveOverlay &&
      (phase === "path_choice" || simulateLive),
  );
  const endLive = useCallback(() => onPhase("idle"), [onPhase]);
  const startWithChoice = useCallback(
    (injection?: LogosOpeningInjection) => {
      void startSessionRef.current?.(injection);
    },
    [],
  );

  return (
    <div
      className={cn(
        "welcome-hud relative flex min-h-[100dvh] flex-col overflow-hidden",
        showPathChooser && "bg-black",
      )}
    >
      <VoiceAgentNebulaDrive
        externalAudioRef={externalAudioRef}
        driveRef={driveRef}
        idleBreathe={matchWelcomeVisual ? 0 : 0.16}
        simulateLive={simulateLive}
        pathCardsMorph={pathCardsMorph}
      />
      <VoiceAgentNebula
        externalAudioRef={externalAudioRef}
        driveRef={driveRef}
        fullscreen
        simulateLive={simulateLive}
        matchWelcomeVisual={matchWelcomeVisual}
        pathCardsMorph={pathCardsMorph}
        shapeLibrary={shapeLibrary}
        visualTuningOverride={visualTuningOverride}
        hideFullscreenNebula={showPathChooser}
      />
      {showPathChooser ? (
        <div className="pointer-events-none fixed inset-0 z-0 bg-black" aria-hidden />
      ) : (
        <div className="welcome-hud-bg" aria-hidden />
      )}

      {showPathChooser ? liveOverlay?.({ endLive, startWithChoice }) : null}

      <div
        className={cn(
          "relative z-10 flex min-h-[100dvh] w-full flex-col items-center px-5 sm:px-6",
          showPathChooser && "pointer-events-none",
        )}
      >
        <header
          className={cn(
            "flex w-full max-w-md flex-col items-center pt-[max(1.5rem,env(safe-area-inset-top))]",
            showPathChooser && "opacity-0",
          )}
        >
          <Link
            to={backHref}
            className="pointer-events-auto mb-4 inline-flex items-center gap-1.5 self-start font-display text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            {t("welcome.voiceAgent.back")}
          </Link>
          <AegisLogo
            alt="AEGIS"
            className="h-10 w-10 rounded-lg object-contain"
            width={40}
            height={40}
          />
          <p className="mt-2.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            AEGIS — LOGOS
          </p>
          <p className="mt-3 font-display text-[10px] uppercase tracking-[0.3em] text-primary/80">
            {t("welcome.voiceAgent.hudEyebrow")}
          </p>
        </header>

        <main className="relative flex w-full max-w-md flex-1 flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            {showTitle ? (
              <motion.div
                key="hero"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.28 }}
                className="relative flex w-full flex-col items-center"
              >
                <div className="welcome-hud-hero-glow" aria-hidden />
                <h1 className="relative mx-auto max-w-[11.5rem] font-cormorant-display text-[2.5rem] leading-[1.05] tracking-tight text-foreground sm:max-w-none sm:text-5xl">
                  {title}
                </h1>
              </motion.div>
            ) : (
              <motion.div
                key="live"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative h-px w-full"
                aria-hidden
              />
            )}
          </AnimatePresence>
          {errorMessage && showHero ? (
            <p className="relative mt-4 text-sm text-destructive" role="alert">
              {errorMessage}
            </p>
          ) : null}
        </main>

        {!showPathChooser ? (
          <footer className="pointer-events-auto flex w-full max-w-md flex-col items-center gap-3 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
            {showHero && debugFooter ? (
              <div className="w-full max-w-sm px-1 text-center">{debugFooter}</div>
            ) : null}
            <VoiceAgentControls
              onPhase={onPhase}
              layout="welcome"
              errorMessage={!showHero ? errorMessage : null}
              dynamicVariables={dynamicVariables}
              enableCall={enableCall}
              simulateLive={simulateLive}
              requirePathChoice={requirePathChoice}
              startSessionRef={startSessionRef}
              agentKind={agentKind}
              onboardingDriveFolderId={onboardingDriveFolderId}
              onOnboardingKnowledgeLoaded={onOnboardingKnowledgeLoaded}
            />
          </footer>
        ) : null}
        {showPathChooser ? (
          <VoiceAgentControls
            onPhase={onPhase}
            layout="welcome"
            errorMessage={null}
            dynamicVariables={dynamicVariables}
            enableCall={enableCall}
            simulateLive={simulateLive}
            requirePathChoice={requirePathChoice}
            startSessionRef={startSessionRef}
            agentKind={agentKind}
            onboardingDriveFolderId={onboardingDriveFolderId}
            onOnboardingKnowledgeLoaded={onOnboardingKnowledgeLoaded}
            bindOnly
          />
        ) : null}
      </div>
    </div>
  );
}

function VoiceAgentCard({
  className,
  onPhase,
  errorMessage,
  dynamicVariables,
  enableCall,
  simulateLive,
}: {
  className?: string;
  onPhase: (p: UiPhase, message?: string) => void;
  errorMessage?: string | null;
  dynamicVariables: VoiceDynamicVariables;
  enableCall: boolean;
  simulateLive: boolean;
}) {
  const { t } = useLanguage();
  const externalAudioRef = useRef<QuantumNebulaExternalAudio>({
    active: false,
    frequency: null,
  });
  const driveRef = useRef<QuantumNebulaDrive>({});

  return (
    <section
      className={cn("rounded-lg border border-border bg-card p-4 shadow-sm", className)}
      aria-label={t("voiceAgent.sectionLabel")}
    >
      <h2 className="text-base font-semibold text-foreground">{t("voiceAgent.title")}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{t("voiceAgent.subtitle")}</p>
      {errorMessage ? (
        <p className="mt-2 text-sm text-destructive" role="alert">
          {errorMessage}
        </p>
      ) : null}
      <div className="mt-4">
        <VoiceAgentNebulaDrive
          externalAudioRef={externalAudioRef}
          driveRef={driveRef}
          idleBreathe={0}
          simulateLive={simulateLive}
        />
        <VoiceAgentNebula
          externalAudioRef={externalAudioRef}
          driveRef={driveRef}
          fullscreen={false}
          simulateLive={simulateLive}
        />
      </div>
      <div className="mt-4">
        <VoiceAgentControls
          onPhase={onPhase}
          layout="card"
          dynamicVariables={dynamicVariables}
          enableCall={enableCall}
          simulateLive={simulateLive}
          requirePathChoice={false}
        />
      </div>
    </section>
  );
}

export type VoiceAgentProps = {
  className?: string;
  layout?: VoiceAgentLayout;
  /** Welcome layout — hero title (e.g. Hello, {name}). Empty / hideHeroTitle → no title. */
  welcomeTitle?: string;
  backHref?: string;
  /** Shown above the start CTA while hero is visible (e.g. dev agent id). */
  debugFooter?: ReactNode;
  /** Optional override; VoiceAgent always resolves first_name itself as fallback. */
  dynamicVariables?: VoiceDynamicVariables;
  /** When false, keep HUD / nebula / CTA chrome but never start an ElevenLabs session. */
  enableCall?: boolean;
  /** Use Welcome nebula visual tuning (sphere/camera). */
  matchWelcomeVisual?: boolean;
  /** Hide the welcome hero title entirely. */
  hideHeroTitle?: boolean;
  /** Morph into path cards during path_choice / simulated live. */
  pathCardsMorph?: boolean;
  /** Start CTA opens path chooser before creating an ElevenLabs session. */
  requirePathChoice?: boolean;
  shapeLibrary?: Record<string, QuantumNebulaShapeBuilder>;
  visualTuning?: Partial<QuantumNebulaVisualTuning>;
  /** Path chooser / live overlay (path_choice or lab simulateLive). */
  liveOverlay?: (helpers: VoiceAgentLiveOverlayHelpers) => ReactNode;
  /** Global onboarding debrief agent vs per-member LOGOS workflow agent. */
  agentKind?: VoiceAgentKind;
  onboardingDriveFolderId?: string;
  onOnboardingKnowledgeLoaded?: (items: VoiceKnowledgeLocator[]) => void;
  onPhaseChange?: (phase: UiPhase) => void;
};

export type VoiceAgentUiPhase = UiPhase;

export function VoiceAgent({
  className,
  layout = "card",
  welcomeTitle,
  backHref = "/welcome",
  debugFooter,
  dynamicVariables,
  enableCall = true,
  matchWelcomeVisual = false,
  hideHeroTitle = false,
  pathCardsMorph = false,
  requirePathChoice = false,
  shapeLibrary,
  visualTuning,
  liveOverlay,
  agentKind = "personal_logos",
  onboardingDriveFolderId,
  onOnboardingKnowledgeLoaded,
  onPhaseChange,
}: VoiceAgentProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  // Welcome already has "Talk to my agent" — land on path chooser, skip a second Start.
  const [phase, setPhase] = useState<UiPhase>(
    requirePathChoice ? "path_choice" : "idle",
  );
  const [phaseMessage, setPhaseMessage] = useState<string | null>(null);
  const recorder = useMemo(() => user && enableCall
    ? new VoiceFeedbackRecorder(user.id, (error) => console.error("Voice feedback save failed", error))
    : null, [user?.id, enableCall]);
  useEffect(() => () => recorder?.finish(), [recorder]);

  const onPhase = useCallback(
    (p: UiPhase, message?: string) => {
      setPhase(p);
      setPhaseMessage(message ?? null);
      onPhaseChange?.(p);
    },
    [onPhaseChange],
  );

  const resolvedDynamicVariables = useMemo<VoiceDynamicVariables>(() => {
    const fromProp =
      typeof dynamicVariables?.first_name === "string"
        ? dynamicVariables.first_name
        : undefined;
    return {
      session_mode: "open",
      opening_prompt: "",
      ...dynamicVariables,
      first_name: resolveFirstName(user, fromProp),
    };
  }, [dynamicVariables, user]);

  const title = hideHeroTitle ? "" : (welcomeTitle ?? t("voiceAgent.title"));
  const showHero = phase === "idle" || phase === "error";
  const simulateLive = !enableCall && phase === "connected";

  return (
    <VoiceFeedbackContext.Provider value={recorder ? (context) => recorder.begin(context) : null}>
    <ConversationProvider
      dynamicVariables={resolvedDynamicVariables}
      onConnect={({ conversationId }) => recorder?.connect(conversationId)}
      onMessage={(event) => recorder?.message(event)}
      onDisconnect={() => { recorder?.finish(); onPhase("idle"); }}
      onAgentToolRequest={(event) => {
        if (import.meta.env.DEV) {
          console.info("[logos-elevenlabs] agent tool request", event);
        }
      }}
      onUnhandledClientToolCall={(event) => {
        console.warn(
          "[logos-elevenlabs] client tool not handled — vérifie que l'agent ElevenLabs a les mêmes noms que LogosClientToolsRegistrar",
          event,
        );
      }}
      onError={(error) => {
        recorder?.finish();
        setPhase("error");
        const msg =
          typeof error === "string"
            ? error
            : error instanceof Error
              ? error.message
              : t("voiceAgent.errorGeneric");
        setPhaseMessage(msg);
        onPhaseChange?.("error");
      }}
    >
      {enableCall ? <LogosClientToolsRegistrar /> : null}
      {layout === "welcome" ? (
        <VoiceAgentWelcomeHud
          title={title}
          debugFooter={debugFooter}
          backHref={backHref}
          showHero={showHero}
          phase={phase}
          onPhase={onPhase}
          errorMessage={phase === "error" ? phaseMessage : null}
          dynamicVariables={resolvedDynamicVariables}
          enableCall={enableCall}
          simulateLive={simulateLive}
          matchWelcomeVisual={matchWelcomeVisual}
          hideHeroTitle={hideHeroTitle}
          pathCardsMorph={pathCardsMorph}
          requirePathChoice={requirePathChoice}
          shapeLibrary={shapeLibrary}
          visualTuningOverride={visualTuning}
          liveOverlay={liveOverlay}
          agentKind={agentKind}
          onboardingDriveFolderId={onboardingDriveFolderId}
          onOnboardingKnowledgeLoaded={onOnboardingKnowledgeLoaded}
        />
      ) : (
        <VoiceAgentCard
          className={className}
          onPhase={onPhase}
          errorMessage={phase === "error" ? phaseMessage : null}
          dynamicVariables={resolvedDynamicVariables}
          enableCall={enableCall}
          simulateLive={simulateLive}
        />
      )}
    </ConversationProvider>
    </VoiceFeedbackContext.Provider>
  );
}
```

---

## FILE: `src/features/logos/logosSessionInjection.ts`

```typescript
/** Session-start injection for LOGOS opening paths (KB untouched). */

import type { HookOptions } from "@elevenlabs/react";
import { appendWelcomeDialogueCharter } from "./welcomePathDialogue";
import type { VoiceKnowledgeLocator } from "@/services/agentSessionService";

type SdkAgentOverrides = NonNullable<NonNullable<HookOptions["overrides"]>["agent"]>;

export type LogosSessionMode = "guided" | "open" | "onboarding_report";

export type LogosOpeningInjection = {
  feedbackContext?: { promptId: string; category: string };
  dynamicVariables: {
    first_name?: string;
    session_mode: LogosSessionMode;
    opening_prompt: string;
    opening_path_id?: string;
    /** Espace du jour (ex. « Signal & Ancrage ») — pour retour explicite au chemin. */
    opening_path_title?: string;
    /** First message complet du chemin (override client) — retour brut sans boucler le début tronqué. */
    opening_first_message?: string;
    aegis_user_id?: string;
  };
  overrides?: LogosSessionStartOverrides;
};

export type LogosSessionStartOverrides = {
  agent: {
    firstMessage?: string;
    // Retain the SDK prompt fields alongside the onboarding knowledge extension.
    prompt?: NonNullable<SdkAgentOverrides["prompt"]> & {
      knowledge_base?: VoiceKnowledgeLocator[];
    };
  };
};

/** Merge onboarding KB override from agent-session with path first_message overrides. */
export function mergeOnboardingKnowledgeOverrides(
  injection: LogosOpeningInjection | undefined,
  knowledgeBase: VoiceKnowledgeLocator[] | undefined,
): LogosSessionStartOverrides | undefined {
  if (!knowledgeBase?.length && !injection?.overrides) return injection?.overrides;
  const agent = {
    ...(injection?.overrides?.agent ?? {}),
    ...(knowledgeBase?.length
      ? {
          prompt: {
            ...(injection?.overrides?.agent?.prompt ?? {}),
            knowledge_base: knowledgeBase,
          },
        }
      : {}),
  };
  if (!agent.firstMessage && !agent.prompt?.knowledge_base?.length) return injection?.overrides;
  return { agent };
}

export type LogosPathInjectionSource = {
  id?: string;
  openingPrompt: string;
  firstMessage: string;
  titleFr?: string;
  /** Cron category slug — appends Welcome dialogue charter to opening_prompt. */
  category?: string;
};

/** Guided path: behavior var + spoken first message override. */
export function buildGuidedLogosInjection(
  path: LogosPathInjectionSource,
  firstName?: string,
  aegisUserId?: string,
): LogosOpeningInjection {
  const openingPrompt = appendWelcomeDialogueCharter(
    path.openingPrompt.trim(),
    path.category,
  );
  return {
    dynamicVariables: {
      ...(firstName ? { first_name: firstName } : {}),
      ...(aegisUserId ? { aegis_user_id: aegisUserId } : {}),
      ...(path.id ? { opening_path_id: path.id } : {}),
      ...(path.titleFr?.trim() ? { opening_path_title: path.titleFr.trim() } : {}),
      ...(path.firstMessage.trim()
        ? { opening_first_message: path.firstMessage.trim() }
        : {}),
      session_mode: "guided",
      opening_prompt: openingPrompt,
    },
    overrides: {
      agent: {
        firstMessage: path.firstMessage.trim(),
      },
    },
  };
}

/** Onboarding débrief — first message vocal avec top 3 archétypes (serveur ou aperçu lab). */
export function buildOnboardingReportLogosInjection(
  firstName?: string,
  aegisUserId?: string,
  openingFirstMessage?: string,
): LogosOpeningInjection {
  const opening = openingFirstMessage?.trim();
  return {
    dynamicVariables: {
      ...(firstName ? { first_name: firstName } : {}),
      ...(aegisUserId ? { aegis_user_id: aegisUserId } : {}),
      session_mode: "onboarding_report",
      opening_prompt: "",
      ...(opening ? { opening_first_message: opening } : {}),
    },
    ...(opening
      ? {
          overrides: {
            agent: {
              firstMessage: opening,
            },
          },
        }
      : {}),
  };
}

/** Blank / own path: no injected behavior, open triage. */
export function buildOpenLogosInjection(
  firstName?: string,
  aegisUserId?: string,
): LogosOpeningInjection {
  return {
    dynamicVariables: {
      ...(firstName ? { first_name: firstName } : {}),
      ...(aegisUserId ? { aegis_user_id: aegisUserId } : {}),
      session_mode: "open",
      opening_prompt: "",
    },
  };
}
```

---

## FILE: `src/features/logos/welcomePathDialogue.ts`

```typescript
/** Welcome path dialogue charter + reference scripts (0-quota validation before workflow tweaks). */

export type WelcomeDialogueRule = {
  id: string;
  fr: string;
  en: string;
};

export const LOGOS_WELCOME_DIALOGUE_RULES: WelcomeDialogueRule[] = [
  {
    id: "R1",
    fr: "Pas de méta KB : interdit « je vais consulter / chercher dans la knowledge base » — répondre ou une question ciblée.",
    en: "No KB meta: never « I will search the knowledge base » — answer directly or ask one targeted question.",
  },
  {
    id: "R2",
    fr: "Initiative tour 1 : ancrage chemin + un élément concret (mémoire si dispo), pas question vague seule.",
    en: "Turn 1 initiative: path frame + one concrete hook (memory when available), not a vague question alone.",
  },
  {
    id: "R3",
    fr: "Tous les 2–3 tours : offrir exactement deux options (« on creuse A ou on passe à B ? »).",
    en: "Every 2–3 turns: offer exactly two options (« dig into A or move to B? »).",
  },
  {
    id: "R4",
    fr: "Outils UI : si pertinent, phrase sobre + client tool dans le même tour (People, décision, toolbox, pulse).",
    en: "UI tools: when relevant, short line + client tool in the same turn (People, decision, toolbox, pulse).",
  },
  {
    id: "R5",
    fr: "Vertical + horizontal : doctrine/archétype (1 phrase) + ancrage concret (décision, relation, corps) dans le même échange.",
    en: "Vertical + horizontal: doctrine/archetype (one line) + concrete anchor (decision, relation, body) in the same beat.",
  },
  {
    id: "R6",
    fr: "Novice : proposer les lentilles (contrats, ombre, décision…) en langage simple — ne pas attendre que l'utilisateur cite un auteur ou un prisme.",
    en: "Novice user: offer lenses (contracts, shadow, decision…) in plain language — never wait for the user to name an author or prism.",
  },
];

export type WelcomeDialogueTurn = {
  speaker: "logos" | "user";
  lineFr: string;
  lineEn: string;
  toolCall?: string;
};

export type WelcomePathReferenceScript = {
  category: string;
  titleFr: string;
  titleEn: string;
  turns: WelcomeDialogueTurn[];
};

/** Canonical cron categories — keys for reference scripts. */
export const LOGOS_WELCOME_PATH_CATEGORIES = [
  "cap_decision",
  "miroir_relationnel",
  "signal_ancrage",
  "interface_perception",
  "miroir_ombre",
] as const;

export type LogosWelcomePathCategory = (typeof LOGOS_WELCOME_PATH_CATEGORIES)[number];

const CATEGORY_ALIASES: Record<string, LogosWelcomePathCategory> = {
  cap_decision: "cap_decision",
  decision: "cap_decision",
  miroir_relationnel: "miroir_relationnel",
  relation: "miroir_relationnel",
  signal_ancrage: "signal_ancrage",
  signal: "signal_ancrage",
  interface_perception: "interface_perception",
  perception: "interface_perception",
  miroir_ombre: "miroir_ombre",
  ombre: "miroir_ombre",
};

export function normalizeWelcomePathCategory(category?: string): LogosWelcomePathCategory | null {
  const key = (category ?? "").trim().toLowerCase();
  if (!key) return null;
  return CATEGORY_ALIASES[key] ?? (LOGOS_WELCOME_PATH_CATEGORIES.includes(key as LogosWelcomePathCategory)
    ? (key as LogosWelcomePathCategory)
    : null);
}

export type WelcomeScriptVars = {
  firstName: string;
  pathTitle: string;
  /** Optional memory line (lab stub or real memo excerpt). */
  memoryHook?: string;
};

export function interpolateWelcomeScriptLine(line: string, vars: WelcomeScriptVars): string {
  const memory =
    vars.memoryHook?.trim() ||
    "—";
  return line
    .replace(/\{\{first_name\}\}/gi, vars.firstName)
    .replace(/\{\{path_title\}\}/gi, vars.pathTitle)
    .replace(/\{\{memory_hook\}\}/gi, memory);
}

/** Patterns that transcripts and reference scripts must not contain (spoken meta). */
export const META_KB_PHRASE_PATTERNS: RegExp[] = [
  /\bknowledge\s*base\b/i,
  /\bbase\s+de\s+connaissances?\b/i,
  /\bje\s+(?:vais|dois)\s+(?:consulter|chercher|rechercher|regarder)\b/i,
  /\blaisse[- ]?moi\s+(?:consulter|chercher|vérifier)\b/i,
  /\bI'll\s+(?:check|search|look\s+up)\s+(?:the\s+)?(?:knowledge|kb)\b/i,
  /\blet\s+me\s+(?:check|search)\s+(?:the\s+)?knowledge\b/i,
];

export function findMetaKbPhraseViolations(text: string): string[] {
  const hits: string[] = [];
  for (const re of META_KB_PHRASE_PATTERNS) {
    const m = text.match(re);
    if (m) hits.push(m[0]);
  }
  return hits;
}

const WELCOME_PATH_REFERENCE_SCRIPTS: Record<LogosWelcomePathCategory, WelcomePathReferenceScript> =
  {
    miroir_relationnel: {
      category: "miroir_relationnel",
      titleFr: "Miroir relationnel",
      titleEn: "Relational mirror",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. {{path_title}}. {{memory_hook}} Deux lectures possibles sans que tu saches les noms : contrat invisible entre vous, ou pouvoir déguisé en calcul. Cette semaine, quel fait précis a déclenché le plus de tension ?",
          lineEn:
            "{{first_name}}. {{path_title}}. {{memory_hook}} Two reads without author names: invisible contract between you, or power dressed as math. This week, what exact fact triggered the most tension?",
        },
        {
          speaker: "user",
          lineFr: "Il veut recalculer les parts sans parler du fond.",
          lineEn: "He wants to rework equity without addressing the substance.",
        },
        {
          speaker: "logos",
          lineFr:
            "Esquive du pouvoir. Je te propose People pour cadrer la confrontation en trois phrases — ou une grille « rôles que tu joues » avec lui avant vendredi. Lequel ?",
          lineEn:
            "Power dodge. People to frame the confrontation in three lines — or a « roles you play » grid with him before Friday. Which?",
          toolCall: "open_people_checkin",
        },
        { speaker: "user", lineFr: "People.", lineEn: "People." },
        {
          speaker: "logos",
          lineFr: "Regarde l'écran — tu remplis People, je tranche avec toi après.",
          lineEn: "Look at the screen — fill People, I'll help you decide after.",
          toolCall: "open_people_checkin",
        },
      ],
    },
    cap_decision: {
      category: "cap_decision",
      titleFr: "Cap décision",
      titleEn: "Decision cap",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. Chemin {{path_title}}. Une décision repoussée te coûte plus que l'erreur possible. Laquelle est sur la table ce matin — nomme-la en une phrase. Ensuite : arbitrage écrit dans le registre, ou deux scénarios avant de signer ?",
          lineEn:
            "{{first_name}}. Path {{path_title}}. A delayed decision costs more than a wrong call. Name the one on the table this morning — one sentence. Then: log it in the register, or map two scenarios before you sign?",
        },
        {
          speaker: "user",
          lineFr: "Renégocier le contrat fournisseur avant lundi.",
          lineEn: "Renegotiate the vendor contract before Monday.",
        },
        {
          speaker: "logos",
          lineFr:
            "Le Sage veut des faits ; l'explorateur veut du mouvement. On ouvre le registre décision maintenant, ou on liste deux scénarios (accepter / rompre) à l'écran ?",
          lineEn:
            "The Sage wants facts; the Explorer wants motion. Open the decision log now, or map two scenarios (accept / break) on screen?",
          toolCall: "open_decision_capture",
        },
      ],
    },
    signal_ancrage: {
      category: "signal_ancrage",
      titleFr: "Signal & ancrage",
      titleEn: "Signal & anchor",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. {{path_title}}. Où le corps a tiré la sonnette d'alarme cette semaine — nomme la sensation en un mot, puis le contexte en une phrase.",
          lineEn:
            "{{first_name}}. {{path_title}}. Where did your body ring the alarm this week — one word for the sensation, one sentence for context.",
        },
        {
          speaker: "user",
          lineFr: "Serrement avant chaque réunion client.",
          lineEn: "Tightness before every client meeting.",
        },
        {
          speaker: "logos",
          lineFr:
            "Signal d'ancrage, pas de panique. Tu préfères une pratique toolbox ciblée maintenant, ou un quick log du signal avant d'entrer en réunion ?",
          lineEn:
            "Anchor signal, not panic. A targeted toolbox practice now, or a quick log of the signal before the meeting?",
          toolCall: "propose_actionable_choices",
        },
      ],
    },
    interface_perception: {
      category: "interface_perception",
      titleFr: "Interface perception",
      titleEn: "Perception interface",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. {{path_title}}. Qu'est-ce que tu refuses de voir depuis une semaine — décris-le comme une image, pas une analyse.",
          lineEn:
            "{{first_name}}. {{path_title}}. What have you refused to see for a week — describe it as an image, not an analysis.",
        },
        {
          speaker: "user",
          lineFr: "La fatigue de mon équipe sur un projet gagnant.",
          lineEn: "My team's exhaustion on a « winning » project.",
        },
        {
          speaker: "logos",
          lineFr:
            "Perception avant jugement. On approfondit la grille archétype sur cet aveuglement, ou on ouvre Pulse pour mesurer l'état réel de l'équipe ?",
          lineEn:
            "Perception before verdict. Deepen the archetype grid on this blind spot, or open Pulse to measure the team's real state?",
          toolCall: "propose_pulse_card",
        },
      ],
    },
    miroir_ombre: {
      category: "miroir_ombre",
      titleFr: "Miroir ombre",
      titleEn: "Shadow mirror",
      turns: [
        {
          speaker: "logos",
          lineFr:
            "{{first_name}}. {{path_title}}. Quel comportement chez quelqu'un d'autre t'a agacé hier — et quelle part t'appartient ?",
          lineEn:
            "{{first_name}}. {{path_title}}. Whose behavior annoyed you yesterday — and which part is yours?",
        },
        {
          speaker: "user",
          lineFr: "L'irrégularité d'un associé ; moi je fuis le conflit.",
          lineEn: "A partner's inconsistency; I avoid conflict.",
        },
        {
          speaker: "logos",
          lineFr:
            "L'ombre projetée. On écrit la relation en une note structurée, ou on creuse l'archétype Saboteur / Guerrier sur ta fuite ?",
          lineEn:
            "Projected shadow. Write the relation in a structured note, or dig into Saboteur / Warrior on your avoidance?",
          toolCall: "write_relation_note",
        },
      ],
    },
  };

export function getWelcomePathReferenceScript(
  category?: string,
): WelcomePathReferenceScript | null {
  const normalized = normalizeWelcomePathCategory(category);
  if (!normalized) return null;
  return WELCOME_PATH_REFERENCE_SCRIPTS[normalized] ?? null;
}

export function listWelcomePathReferenceScripts(): WelcomePathReferenceScript[] {
  return LOGOS_WELCOME_PATH_CATEGORIES.map((c) => WELCOME_PATH_REFERENCE_SCRIPTS[c]);
}

const CHARTER_HEADER =
  "\n\n--- CHARTE DIALOGUE WELCOME (guided, injectée app) ---\n";

const CHARTER_BODY_FR = `• R1 : ne jamais annoncer la consultation KB — répondre directement.
• R2 : après le premier tour (first_message), enchaîner avec initiative concrète.
• R3 : tous les 2–3 tours, proposer exactement deux options.
• R4 : UI = phrase sobre + client tool dans le même tour si pertinent.
• R5 : doctrine/archétype (1 phrase) + concret décision/relation/corps dans le même échange.
• R6 : l'utilisateur ne connaît pas les auteurs ni les prismes — PROPOSER les lentilles en langage simple (catalogue KB §0–§2) sans attendre « Jung », « Myss », « Blavatsky ».
• Catégorie du jour : {{category}}. Honorer opening_prompt ci-dessus pour le premier échange uniquement.`;

/** Appends dialogue charter to injected opening_prompt (KB untouched). */
export function appendWelcomeDialogueCharter(
  openingPrompt: string,
  category?: string,
): string {
  const base = openingPrompt.trim();
  const normalized = normalizeWelcomePathCategory(category);
  const categoryLabel = normalized ?? (category?.trim() || "guided");
  if (base.includes("CHARTE DIALOGUE WELCOME")) return base;
  const charter = CHARTER_BODY_FR.replace("{{category}}", categoryLabel);
  return base ? `${base}${CHARTER_HEADER}${charter}` : `${CHARTER_HEADER.trim()}\n${charter}`;
}

export function renderReferenceScriptTurns(
  script: WelcomePathReferenceScript,
  vars: WelcomeScriptVars,
  isFR: boolean,
): { speaker: "logos" | "user"; line: string; toolCall?: string }[] {
  return script.turns.map((t) => ({
    speaker: t.speaker,
    line: interpolateWelcomeScriptLine(isFR ? t.lineFr : t.lineEn, vars),
    toolCall: t.toolCall,
  }));
}

/** Lab default memory hook when user has no memo (R2 still demonstrable). */
export function defaultMemoryHookForCategory(
  category: string | undefined,
  isFR: boolean,
): string {
  const normalized = normalizeWelcomePathCategory(category);
  if (!normalized) {
    return isFR
      ? "Pas de mémoire chargée — on ancre sur le titre du chemin seulement."
      : "No memory loaded — we anchor on the path title only.";
  }
  const stubs: Record<LogosWelcomePathCategory, { fr: string; en: string }> = {
    miroir_relationnel: {
      fr: "Dans ta mémoire, la tension avec ton associé revient depuis trois semaines — pas un détail, un nœud.",
      en: "In your memory, tension with your partner keeps returning for three weeks — not a detail, a knot.",
    },
    cap_decision: {
      fr: "Tu repousses une décision visible depuis dix jours — elle te coûte de l'énergie chaque matin.",
      en: "You've delayed a visible decision for ten days — it costs you energy every morning.",
    },
    signal_ancrage: {
      fr: "Ton corps a signalé trois fois cette semaine avant des échanges à enjeu.",
      en: "Your body signaled three times this week before high-stakes exchanges.",
    },
    interface_perception: {
      fr: "Tu as contourné le même sujet à trois reprises en équipe cette semaine.",
      en: "You dodged the same team topic three times this week.",
    },
    miroir_ombre: {
      fr: "Hier, l'irritation d'un tiers t'a mis en tension — miroir probable.",
      en: "Yesterday a third party's irritation hit you hard — likely a mirror.",
    },
  };
  const s = stubs[normalized];
  return isFR ? s.fr : s.en;
}```

---

## FILE: `src/features/logos/logosPathService.ts`

```typescript
import { supabase } from "@/integrations/supabase/client";
import { dailyVoicePaths } from "./dailyVoicePaths";
import {
  LOGOS_OPENING_PATH_COUNT,
  pickWeightedPaths,
  type LogosWeightedPathCandidate,
} from "./logosPathWeights";

export type LogosAvailablePath = LogosWeightedPathCandidate & {
  category: string;
  titleFr: string;
  titleEn: string;
  openingPrompt: string;
  firstMessage: string;
  expiresAt: string;
  daysUntilExpiry: number;
};

type ListRow = {
  id: string;
  batch_id: string;
  batch_created_at: string;
  category: string;
  title_fr: string;
  title_en: string;
  opening_prompt: string;
  first_message: string;
  expires_at: string;
  is_favorited: boolean;
  days_until_expiry: number | string;
};

function mapRow(row: ListRow): LogosAvailablePath {
  return {
    id: row.id,
    batchId: row.batch_id,
    batchCreatedAt: row.batch_created_at,
    category: row.category,
    titleFr: row.title_fr,
    titleEn: row.title_en,
    openingPrompt: row.opening_prompt,
    firstMessage: row.first_message,
    expiresAt: row.expires_at,
    isFavorited: Boolean(row.is_favorited),
    daysUntilExpiry: Number(row.days_until_expiry),
  };
}

export async function listAvailableLogosPaths(): Promise<LogosAvailablePath[]> {
  try {
    const { data: session } = await supabase.auth.getUser();
    if (!session.user) return [];
    const { data: source, error: sourceError } = await supabase.from("voice_prompt_sources").select("drive_folder_id").eq("user_id", session.user.id).maybeSingle();
    if (sourceError) throw sourceError;
    if (source?.drive_folder_id) {
      // Do not block opening-path UI on Drive sync (can be slow or fail independently).
      void supabase.functions
        .invoke("sync-voice-prompts", { body: {} })
        .then(({ error: syncError }) => {
          if (syncError) console.error("Voice prompt sync failed", syncError);
        });
    }
    const { data: batches, error: batchError } = await supabase.from("daily_voice_prompts").select("id,date,synced_at,prompts").eq("user_id", session.user.id).eq("date", new Date().toISOString().slice(0, 10));
    if (batchError) throw batchError;
    const personal = dailyVoicePaths(batches ?? []);
    const { data: used, error: usedError } = await supabase.from("voice_session_feedbacks").select("prompt_id").eq("user_id", session.user.id);
    if (usedError) throw usedError;
    const usedIds = new Set((used ?? []).map(row => row.prompt_id));
    const availablePersonal = personal.filter(
      (path) => path.daysUntilExpiry > 0 && !usedIds.has(path.id),
    );
    if (availablePersonal.length > 0) return availablePersonal;

    const { data, error } = await supabase.rpc("logos_list_available_paths");
    if (error) {
      console.error("listAvailableLogosPaths", error.message);
      throw new Error(error.message);
    }
    return ((data as ListRow[] | null) ?? []).map(mapRow);
  } catch (err) {
    console.error("listAvailableLogosPaths critical", err);
    throw err instanceof Error ? err : new Error("Failed to list LOGOS paths");
  }
}

export async function pickOpeningLogosPaths(
  count: number = LOGOS_OPENING_PATH_COUNT,
): Promise<LogosAvailablePath[]> {
  const available = await listAvailableLogosPaths();
  return pickWeightedPaths(available, count);
}

export async function consumeLogosPath(promptId: string): Promise<void> {
  // Daily prompts are consumed by the recorded session, not by the legacy UUID RPC.
  if (promptId.includes(":")) return;
  try {
    const { error } = await supabase.rpc("logos_consume_path", {
      p_prompt_id: promptId,
    });
    if (error) {
      console.error("consumeLogosPath", error.message);
      throw new Error(error.message);
    }
  } catch (err) {
    console.error("consumeLogosPath critical", err);
    throw err instanceof Error ? err : new Error("Failed to consume LOGOS path");
  }
}

export async function favoriteLogosPath(
  promptId: string,
  extendDays = 7,
): Promise<{ expiresAt: string }> {
  try {
    const { data, error } = await supabase.rpc("logos_favorite_path", {
      p_prompt_id: promptId,
      p_extend_days: extendDays,
    });
    if (error) {
      console.error("favoriteLogosPath", error.message);
      throw new Error(error.message);
    }
    const payload = data as { expires_at?: string } | null;
    return { expiresAt: payload?.expires_at ?? "" };
  } catch (err) {
    console.error("favoriteLogosPath critical", err);
    throw err instanceof Error ? err : new Error("Failed to favorite LOGOS path");
  }
}
```

---

## FILE: `src/features/logos/logosPathWeights.ts`

```typescript
/** Weighted opening-path selection for LOGOS. */

export const LOGOS_PATH_WEIGHT_NEW_BATCH = 1;
export const LOGOS_PATH_WEIGHT_OLDER = 0.5;
export const LOGOS_PATH_WEIGHT_FAVORITED = 2;
export const LOGOS_OPENING_PATH_COUNT = 3;

export type LogosWeightedPathCandidate = {
  id: string;
  batchId: string;
  batchCreatedAt: string;
  isFavorited: boolean;
};

export function logosPathSelectionWeight(
  candidate: Pick<LogosWeightedPathCandidate, "batchId" | "isFavorited">,
  newestBatchId: string | null,
): number {
  if (candidate.isFavorited) return LOGOS_PATH_WEIGHT_FAVORITED;
  if (newestBatchId && candidate.batchId === newestBatchId) {
    return LOGOS_PATH_WEIGHT_NEW_BATCH;
  }
  return LOGOS_PATH_WEIGHT_OLDER;
}

/** Newest batch among the available pool (by batchCreatedAt). */
export function findNewestBatchId(
  candidates: ReadonlyArray<Pick<LogosWeightedPathCandidate, "batchId" | "batchCreatedAt">>,
): string | null {
  if (candidates.length === 0) return null;
  let best = candidates[0];
  for (let i = 1; i < candidates.length; i++) {
    const c = candidates[i];
    if (c.batchCreatedAt > best.batchCreatedAt) best = c;
  }
  return best.batchId;
}

/**
 * Weighted random sample without replacement.
 * `random` must return [0, 1).
 */
export function pickWeightedPaths<T extends LogosWeightedPathCandidate>(
  candidates: ReadonlyArray<T>,
  count: number = LOGOS_OPENING_PATH_COUNT,
  random: () => number = Math.random,
): T[] {
  if (count <= 0 || candidates.length === 0) return [];
  const newestBatchId = findNewestBatchId(candidates);
  const pool = candidates.map((item) => ({
    item,
    weight: logosPathSelectionWeight(item, newestBatchId),
  }));
  const picked: T[] = [];
  const take = Math.min(count, pool.length);

  for (let n = 0; n < take; n++) {
    const total = pool.reduce((sum, row) => sum + row.weight, 0);
    if (total <= 0) break;
    let r = random() * total;
    let index = pool.length - 1;
    for (let i = 0; i < pool.length; i++) {
      r -= pool[i].weight;
      if (r <= 0) {
        index = i;
        break;
      }
    }
    picked.push(pool[index].item);
    pool.splice(index, 1);
  }

  return picked;
}
```

---

## FILE: `src/features/logos/useLogosPathChooser.tsx`

```tsx
import { useCallback, useEffect, useMemo, useState } from "react";
import type { VoiceAgentLiveOverlayHelpers } from "@/components/voice/VoiceAgent";
import {
  LogosPathChooserOverlay,
  type LogosPathDraft,
} from "@/pages/dev/logos/LogosPathChooserOverlay";
import {
  consumeLogosPath,
  favoriteLogosPath,
  pickOpeningLogosPaths,
  type LogosAvailablePath,
} from "./logosPathService";
import {
  buildGuidedLogosInjection,
  buildOpenLogosInjection,
  type LogosOpeningInjection,
} from "./logosSessionInjection";

type Options = {
  enabled: boolean;
  isFR: boolean;
  firstName: string;
  /** Auth user id — stamped into session dynamic vars for post-call webhook. */
  userId?: string;
};

/**
 * Shared opening-path chooser for Welcome + /dev/logos lab.
 * Titles/expiry/favorite come from `logos_list_available_paths`; covers stay local art.
 */
export function useLogosPathChooser({ enabled, isFR, firstName, userId }: Options) {
  const [openingPaths, setOpeningPaths] = useState<LogosAvailablePath[]>([]);
  const [pathsLoading, setPathsLoading] = useState(false);

  const refreshOpeningPaths = useCallback(async () => {
    setPathsLoading(true);
    try {
      const picked = await pickOpeningLogosPaths();
      setOpeningPaths(picked);
    } catch (err) {
      console.error("useLogosPathChooser paths", err);
      setOpeningPaths([]);
    } finally {
      setPathsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) {
      setPathsLoading(false);
      return;
    }
    setPathsLoading(true);
    void refreshOpeningPaths();
  }, [enabled, refreshOpeningPaths]);

  const chooserPaths: LogosPathDraft[] = useMemo(
    () =>
      openingPaths.map((p) => ({
        id: p.id,
        title: isFR ? p.titleFr : p.titleEn,
        daysUntilExpiry: p.daysUntilExpiry,
        isFavorited: p.isFavorited,
        category: p.category,
      })),
    [isFR, openingPaths],
  );

  const startGuided = useCallback(
    async (
      draft: LogosPathDraft,
      startWithChoice: (injection?: LogosOpeningInjection) => void,
    ) => {
      const full = openingPaths.find((p) => p.id === draft.id);
      if (!full) {
        startWithChoice(buildOpenLogosInjection(firstName || "toi", userId));
        return;
      }
      try {
        await consumeLogosPath(full.id);
      } catch (err) {
        console.error("useLogosPathChooser consume", err);
      }
      startWithChoice({
        ...buildGuidedLogosInjection(
          {
            id: full.id,
            titleFr: full.titleFr,
            category: full.category,
            openingPrompt: full.openingPrompt,
            firstMessage: full.firstMessage,
          },
          firstName || "toi",
          userId,
        ),
        feedbackContext: { promptId: full.id, category: full.category },
      });
      void refreshOpeningPaths();
    },
    [firstName, openingPaths, refreshOpeningPaths, userId],
  );

  const onFavoritePath = useCallback(
    async (draft: LogosPathDraft) => {
      try {
        await favoriteLogosPath(draft.id);
        await refreshOpeningPaths();
      } catch (err) {
        console.error("useLogosPathChooser favorite", err);
      }
    },
    [refreshOpeningPaths],
  );

  const canFavorite = !openingPaths.some((path) => path.id.includes(":"));

  const liveOverlay = useCallback(
    ({ startWithChoice }: VoiceAgentLiveOverlayHelpers) => (
      <LogosPathChooserOverlay
        isFR={isFR}
        paths={chooserPaths}
        loading={pathsLoading}
        onSelectPath={(path) => {
          void startGuided(path, startWithChoice);
        }}
        onOwnPath={() => {
          startWithChoice(buildOpenLogosInjection(firstName || "toi", userId));
        }}
        onFavoritePath={
          canFavorite
            ? (path) => {
                void onFavoritePath(path);
              }
            : undefined
        }
      />
    ),
    [
      canFavorite,
      chooserPaths,
      firstName,
      isFR,
      onFavoritePath,
      pathsLoading,
      startGuided,
      userId,
    ],
  );

  return {
    openingPaths,
    chooserPaths,
    pathsLoading,
    refreshOpeningPaths,
    liveOverlay,
  };
}
```

---

## FILE: `src/features/logos/LogosVoiceShell.tsx`

```tsx
import type { ReactNode } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ToolboxExerciseSessionProvider } from "@/features/toolbox/ToolboxExerciseSessionContext";
import { LogosToolHostProvider } from "./LogosToolHostContext";

/** Wraps LOGOS voice: toolbox modal + quick log + pulse/people overlays for client tools. */
export function LogosVoiceShell({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  return (
    <ToolboxExerciseSessionProvider
      userId={user?.id}
      resumeStoredOpen={false}
      persistOpenInSession={false}
    >
      <LogosToolHostProvider>{children}</LogosToolHostProvider>
    </ToolboxExerciseSessionProvider>
  );
}
```

---

## FILE: `src/features/logos/LogosClientToolsRegistrar.tsx`

```tsx
import { useConversationClientTool } from "@elevenlabs/react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/i18n/LanguageContext";
import { fetchLogosActionableCatalog } from "./logosActionableCatalog";
import { useLogosToolHost } from "./LogosToolHostContext";
import {
  logosWriteDecision,
  logosWriteJournalEntry,
  logosWriteMoodEntry,
  logosWriteRelationNote,
} from "./logosWrites";
import { recordPulseSwipe } from "@/features/aegis-pulse/services/pulseService";

function asString(v: unknown): string | undefined {
  return typeof v === "string" && v.trim() ? v.trim() : undefined;
}

async function withClientToolLog<T>(name: string, run: () => Promise<T>): Promise<T> {
  console.info("[logos-client-tool]", name, "invoke");
  try {
    const result = await run();
    console.info("[logos-client-tool]", name, "result", result);
    return result;
  } catch (e) {
    const msg = e instanceof Error ? e.message : "unknown";
    console.error("[logos-client-tool]", name, "error", e);
    return `error:${msg}` as T;
  }
}

function asNumber(v: unknown): number | undefined {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim()) {
    const n = Number(v);
    return Number.isFinite(n) ? n : undefined;
  }
  return undefined;
}

/** Registers LOGOS client tools (must render inside ConversationProvider + LogosToolHostProvider). */
export function LogosClientToolsRegistrar() {
  const { user } = useAuth();
  const { locale } = useLanguage();
  const host = useLogosToolHost();
  const userId = user?.id;

  useConversationClientTool("list_actionable_content", async (params) =>
    withClientToolLog("list_actionable_content", async () => {
      if (!userId) return "error:not_authenticated";
      const intent = asString(params.intent);
      const limit = asNumber(params.limit) ?? 5;
      const catalog = await fetchLogosActionableCatalog(userId, locale, limit);
      return JSON.stringify({ intent: intent ?? null, ...catalog });
    }),
  );

  useConversationClientTool("propose_actionable_choices", async (params) =>
    withClientToolLog("propose_actionable_choices", async () => {
      if (!userId) return "error:not_authenticated";
      const limit = asNumber(params.limit) ?? 3;
      return host.proposeActionableChoicesAndWait(userId, locale, limit);
    }),
  );

  useConversationClientTool("open_toolbox_item", async (params) =>
    withClientToolLog("open_toolbox_item", async () => {
      if (!userId) return "error:not_authenticated";
      const assignmentId = asString(params.assignment_id);
      const slug = asString(params.slug);
      return host.openToolboxAndWait(userId, assignmentId, slug);
    }),
  );

  useConversationClientTool("propose_pulse_card", async (params) =>
    withClientToolLog("propose_pulse_card", async () => {
      const cardId = asString(params.card_id);
      return host.proposePulseAndWait(locale, cardId);
    }),
  );

  useConversationClientTool("record_pulse_swipe", async (params) => {
    const cardId = asString(params.card_id);
    const action = asString(params.action);
    if (!cardId || (action !== "assimilated" && action !== "ignored")) {
      return "error:invalid_params";
    }
    const res = await recordPulseSwipe(cardId, action);
    if (!("ok" in res) || res.ok === false) {
      return `error:${"error" in res ? res.error : "swipe_failed"}`;
    }
    return "ok";
  });

  useConversationClientTool("open_quick_log", async () =>
    withClientToolLog("open_quick_log", () => host.openQuickLogAndWait()),
  );

  useConversationClientTool("open_people_checkin", async (params) =>
    withClientToolLog("open_people_checkin", async () => {
      if (!userId) return "error:not_authenticated";
      return host.openPeopleCheckinAndWait(
        userId,
        asString(params.contact_id),
        asString(params.contact_name),
      );
    }),
  );

  useConversationClientTool("open_decision_capture", async () =>
    withClientToolLog("open_decision_capture", () => host.openDecisionCaptureAndWait()),
  );

  useConversationClientTool("write_decision", async (params) => {
    if (!userId) return "error:not_authenticated";
    const name = asString(params.name);
    if (!name) return "error:name_required";
    const res = await logosWriteDecision(userId, {
      name,
      priority: asNumber(params.priority),
      responsibility: asNumber(params.responsibility),
    });
    return "error" in res ? `error:${res.error}` : "ok";
  });

  useConversationClientTool("write_journal_entry", async (params) => {
    if (!userId) return "error:not_authenticated";
    const title = asString(params.title);
    const content = asString(params.content);
    const tagsRaw = params.tags;
    let tags: string[] | undefined;
    if (Array.isArray(tagsRaw)) {
      tags = tagsRaw.filter((t): t is string => typeof t === "string");
    } else if (typeof tagsRaw === "string" && tagsRaw.trim()) {
      tags = tagsRaw.split(",").map((t) => t.trim()).filter(Boolean);
    }
    if (!title || !content) return "error:title_and_content_required";
    const res = await logosWriteJournalEntry(userId, { title, content, tags });
    return "error" in res ? `error:${res.error}` : "ok";
  });

  useConversationClientTool("write_mood_entry", async (params) => {
    if (!userId) return "error:not_authenticated";
    const value = asNumber(params.value);
    if (value === undefined) return "error:value_required";
    const res = await logosWriteMoodEntry(userId, {
      value,
      sleep: asNumber(params.sleep),
      stress: asNumber(params.stress),
    });
    return "error" in res ? `error:${res.error}` : "ok";
  });

  useConversationClientTool("write_relation_note", async (params) => {
    if (!userId) return "error:not_authenticated";
    const res = await logosWriteRelationNote(userId, {
      contact_id: asString(params.contact_id),
      contact_name: asString(params.contact_name),
      quality: asNumber(params.quality),
      note: asString(params.note),
    });
    return "error" in res ? `error:${res.error}` : "ok";
  });

  return null;
}
```

---

## FILE: `src/features/logos/LogosToolHostContext.tsx`

```tsx
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import QuickLogModal from "@/components/QuickLogModal";
import { useToolboxExerciseSessionOptional } from "@/features/toolbox/ToolboxExerciseSessionContext";
import { fetchPulseDeck, recordPulseSwipe } from "@/features/aegis-pulse/services/pulseService";
import type { PulseCard } from "@/features/aegis-pulse/domain/types";
import type { Locale } from "@/i18n/translations";
import { LOGOS_TOOLBOX_SESSION_END } from "./constants";
import {
  LOGOS_DRAWER_CONTENT_CLASS,
  LOGOS_DRAWER_OVERLAY_CLASS,
} from "./logosDialogStack";
import { LogosPulseProposalModal } from "./LogosPulseProposalModal";
import { LogosPeopleCheckinModal } from "./LogosPeopleCheckinModal";
import {
  LogosChoicesPickerModal,
  type LogosChoiceItem,
} from "./LogosChoicesPickerModal";
import {
  fetchLogosActionableCatalog,
  resolveToolboxAssignmentId,
} from "./logosActionableCatalog";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/i18n/LanguageContext";
import { LogosDecisionCaptureModal } from "./LogosDecisionCaptureModal";

export type LogosToolHostValue = {
  openToolboxAndWait: (userId: string, assignmentId?: string, slug?: string) => Promise<string>;
  proposePulseAndWait: (locale: Locale, cardId?: string) => Promise<string>;
  /** Opens a 2–3 choice picker; on select, opens toolbox/pulse and waits for completion. */
  proposeActionableChoicesAndWait: (
    userId: string,
    locale: Locale,
    limit?: number,
  ) => Promise<string>;
  openQuickLogAndWait: () => Promise<string>;
  openPeopleCheckinAndWait: (
    userId: string,
    contactId?: string,
    contactName?: string,
  ) => Promise<string>;
  openDecisionCaptureAndWait: () => Promise<string>;
};

const LogosToolHostContext = createContext<LogosToolHostValue | null>(null);

export function useLogosToolHost(): LogosToolHostValue {
  const ctx = useContext(LogosToolHostContext);
  if (!ctx) throw new Error("useLogosToolHost requires LogosToolHostProvider");
  return ctx;
}

const TOOLBOX_WAIT_MS = 45 * 60 * 1000;

function waitForToolboxSessionEnd(assignmentId: string): Promise<string> {
  return new Promise((resolve) => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const finish = (status: string) => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener(LOGOS_TOOLBOX_SESSION_END, handler);
      resolve(status);
    };
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ assignmentId: string; status: string }>).detail;
      if (detail?.assignmentId !== assignmentId) return;
      finish(detail.status);
    };
    window.addEventListener(LOGOS_TOOLBOX_SESSION_END, handler);
    timeoutId = setTimeout(() => finish("error:session_timeout"), TOOLBOX_WAIT_MS);
  });
}

export function LogosToolHostProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { locale } = useLanguage();
  const exercise = useToolboxExerciseSessionOptional();
  const [quickLogOpen, setQuickLogOpen] = useState(false);
  const quickLogResolve = useRef<((v: string) => void) | null>(null);

  const [pulseCard, setPulseCard] = useState<PulseCard | null>(null);
  const [pulseOpen, setPulseOpen] = useState(false);
  const [pulseBusy, setPulseBusy] = useState(false);
  const pulseResolve = useRef<((v: string) => void) | null>(null);
  const pulseLocaleRef = useRef<Locale>("fr");

  const [peopleOpen, setPeopleOpen] = useState(false);
  const peopleResolve = useRef<((v: string) => void) | null>(null);
  const [peopleUserId, setPeopleUserId] = useState<string | null>(null);
  const [peopleContactId, setPeopleContactId] = useState<string | null>(null);
  const [peopleContactName, setPeopleContactName] = useState<string | null>(null);

  const [decisionOpen, setDecisionOpen] = useState(false);
  const decisionResolve = useRef<((v: string) => void) | null>(null);

  const [choicesOpen, setChoicesOpen] = useState(false);
  const [choicesItems, setChoicesItems] = useState<LogosChoiceItem[]>([]);
  const [choicesBusy, setChoicesBusy] = useState(false);
  const choicesResolve = useRef<((v: string) => void) | null>(null);
  const choicesUserIdRef = useRef<string | null>(null);

  const openToolboxAndWait = useCallback(
    async (userId: string, assignmentId?: string, slug?: string): Promise<string> => {
      if (!exercise) return "error:no_toolbox_session_provider";

      let resolved = await resolveToolboxAssignmentId(userId, assignmentId, slug);
      if (!resolved) {
        const catalog = await fetchLogosActionableCatalog(userId, locale, 5);
        resolved = catalog.toolbox[0]?.assignment_id ?? null;
      }
      if (!resolved) return "error:assignment_not_found";

      if (exercise.openAssignmentId && exercise.openAssignmentId !== resolved) {
        exercise.closeExercise();
      }

      const waitPromise = waitForToolboxSessionEnd(resolved);
      exercise.openExercise(resolved);
      return waitPromise;
    },
    [exercise, locale],
  );

  const proposePulseAndWait = useCallback(async (locale: Locale, cardId?: string): Promise<string> => {
    pulseLocaleRef.current = locale;
    const deck = await fetchPulseDeck(locale, 15);
    if ("error" in deck) return `error:${deck.error}`;
    const card =
      (cardId ? deck.cards.find((c) => c.id === cardId) : null) ?? deck.cards[0] ?? null;
    if (!card) return "error:no_pulse_card";

    return new Promise((resolve) => {
      pulseResolve.current = resolve;
      setPulseCard(card);
      setPulseOpen(true);
    });
  }, []);

  const finishChoices = useCallback((result: string) => {
    setChoicesOpen(false);
    setChoicesItems([]);
    setChoicesBusy(false);
    choicesResolve.current?.(result);
    choicesResolve.current = null;
    choicesUserIdRef.current = null;
  }, []);

  const proposeActionableChoicesAndWait = useCallback(
    async (userId: string, locale: Locale, limit = 3): Promise<string> => {
      const cap = Math.min(Math.max(limit, 2), 3);
      const catalog = await fetchLogosActionableCatalog(userId, locale, cap);
      const items: LogosChoiceItem[] = [
        ...catalog.toolbox.map((t) => ({
          kind: "toolbox" as const,
          id: t.assignment_id,
          title: t.title,
          subtitle: t.duration,
        })),
        ...catalog.pulse.map((p) => ({
          kind: "pulse" as const,
          id: p.card_id,
          title: p.title,
          subtitle: p.principle,
        })),
      ].slice(0, cap);

      if (items.length === 0) return "error:no_choices";

      return new Promise((resolve) => {
        choicesResolve.current = resolve;
        choicesUserIdRef.current = userId;
        pulseLocaleRef.current = locale;
        setChoicesItems(items);
        setChoicesOpen(true);
      });
    },
    [],
  );

  const handleChoiceSelect = useCallback(
    async (item: LogosChoiceItem) => {
      const userId = choicesUserIdRef.current;
      if (!userId) {
        finishChoices("error:not_authenticated");
        return;
      }
      setChoicesBusy(true);
      setChoicesOpen(false);
      try {
        if (item.kind === "toolbox") {
          const status = await openToolboxAndWait(userId, item.id);
          finishChoices(
            JSON.stringify({
              selected: { kind: "toolbox", id: item.id, title: item.title },
              status,
            }),
          );
          return;
        }
        const status = await proposePulseAndWait(pulseLocaleRef.current, item.id);
        finishChoices(
          JSON.stringify({
            selected: { kind: "pulse", id: item.id, title: item.title },
            status,
          }),
        );
      } catch (e) {
        finishChoices(
          `error:${e instanceof Error ? e.message : "choice_open_failed"}`,
        );
      }
    },
    [finishChoices, openToolboxAndWait, proposePulseAndWait],
  );

  const openQuickLogAndWait = useCallback((): Promise<string> => {
    return new Promise((resolve) => {
      quickLogResolve.current = resolve;
      setQuickLogOpen(true);
    });
  }, []);

  const openPeopleCheckinAndWait = useCallback(
    (userId: string, contactId?: string, contactName?: string): Promise<string> => {
      setPeopleUserId(userId);
      setPeopleContactId(contactId ?? null);
      setPeopleContactName(contactName ?? null);
      return new Promise((resolve) => {
        peopleResolve.current = resolve;
        setPeopleOpen(true);
      });
    },
    [],
  );

  const finishDecision = useCallback((result: string) => {
    setDecisionOpen(false);
    decisionResolve.current?.(result);
    decisionResolve.current = null;
  }, []);

  const openDecisionCaptureAndWait = useCallback((): Promise<string> => {
    if (!user?.id) return Promise.resolve("error:not_authenticated");
    return new Promise((resolve) => {
      decisionResolve.current = resolve;
      setDecisionOpen(true);
    });
  }, [user?.id]);

  const value = useMemo(
    () => ({
      openToolboxAndWait,
      proposePulseAndWait,
      proposeActionableChoicesAndWait,
      openQuickLogAndWait,
      openPeopleCheckinAndWait,
      openDecisionCaptureAndWait,
    }),
    [
      openToolboxAndWait,
      proposePulseAndWait,
      proposeActionableChoicesAndWait,
      openQuickLogAndWait,
      openPeopleCheckinAndWait,
      openDecisionCaptureAndWait,
    ],
  );

  const finishQuickLog = (result: string) => {
    setQuickLogOpen(false);
    quickLogResolve.current?.(result);
    quickLogResolve.current = null;
  };

  const finishPulse = (result: string) => {
    setPulseOpen(false);
    setPulseCard(null);
    pulseResolve.current?.(result);
    pulseResolve.current = null;
  };

  const handlePulseAction = async (action: "assimilated" | "ignored") => {
    if (!pulseCard) return;
    setPulseBusy(true);
    try {
      const res = await recordPulseSwipe(pulseCard.id, action);
      if (!("ok" in res) || res.ok === false) {
        finishPulse(`error:${"error" in res ? res.error : "swipe_failed"}`);
        return;
      }
      finishPulse(action);
    } finally {
      setPulseBusy(false);
    }
  };

  return (
    <LogosToolHostContext.Provider value={value}>
      {children}
      <LogosChoicesPickerModal
        open={choicesOpen}
        items={choicesItems}
        busy={choicesBusy}
        onSelect={(item) => void handleChoiceSelect(item)}
        onDismiss={() => finishChoices("dismissed")}
      />
      <QuickLogModal
        open={quickLogOpen}
        overlayClassName={LOGOS_DRAWER_OVERLAY_CLASS}
        contentClassName={LOGOS_DRAWER_CONTENT_CLASS}
        onClose={() => finishQuickLog("dismissed")}
        onSaved={() => finishQuickLog("saved")}
      />
      <LogosPulseProposalModal
        card={pulseCard}
        open={pulseOpen}
        busy={pulseBusy}
        onAssimilate={() => void handlePulseAction("assimilated")}
        onIgnore={() => void handlePulseAction("ignored")}
        onDismiss={() => finishPulse("dismissed")}
      />
      {peopleUserId ? (
        <LogosPeopleCheckinModal
          userId={peopleUserId}
          open={peopleOpen}
          initialContactId={peopleContactId}
          initialContactName={peopleContactName}
          onClose={(result) => {
            setPeopleOpen(false);
            peopleResolve.current?.(result);
            peopleResolve.current = null;
          }}
        />
      ) : null}
      {user?.id ? (
        <LogosDecisionCaptureModal
          userId={user.id}
          open={decisionOpen}
          onClose={finishDecision}
        />
      ) : null}
    </LogosToolHostContext.Provider>
  );
}
```

---

## FILE: `src/features/logos/logosActionableCatalog.ts`

```typescript
import { supabase } from "@/integrations/supabase/client";
import { isLikelyVideoUrl } from "@/lib/video-links";
import { fetchPulseDeck } from "@/features/aegis-pulse/services/pulseService";
import type { Locale } from "@/i18n/translations";
import { pickCatalogTemplateDisplayTitle } from "@/lib/catalog-i18n";

export type LogosToolboxCandidate = {
  assignment_id: string;
  title: string;
  content_type: string;
  duration: string | null;
};

export type LogosPulseCandidate = {
  card_id: string;
  title: string;
  principle: string;
};

export type LogosActionableCatalog = {
  toolbox: LogosToolboxCandidate[];
  pulse: LogosPulseCandidate[];
};

function isLogosOpenableAssignment(row: {
  content_type: string;
  external_url: string | null;
  user_delivery_status?: string | null;
}): boolean {
  const status = row.user_delivery_status ?? "active";
  if (status === "waiting" || status === "inactive") return false;
  if (row.content_type === "external_link") return false;
  if (row.external_url && isLikelyVideoUrl(row.external_url)) return false;
  return true;
}

export async function fetchLogosActionableCatalog(
  userId: string,
  locale: Locale,
  limit = 5,
): Promise<LogosActionableCatalog> {
  const cap = Math.min(Math.max(limit, 1), 8);
  const { data: rows, error } = await supabase
    .from("toolbox_assignments")
    .select("id, title, title_i18n, content_type, duration, external_url, user_delivery_status")
    .eq("user_id", userId)
    .order("assigned_at", { ascending: false })
    .limit(40);

  if (error) {
    console.error("fetchLogosActionableCatalog toolbox", error.message);
  }

  const toolbox = (rows ?? [])
    .filter(isLogosOpenableAssignment)
    .slice(0, cap)
    .map((row) => ({
      assignment_id: row.id,
      title: pickCatalogTemplateDisplayTitle(locale, row),
      content_type: row.content_type,
      duration: row.duration,
    }));

  const pulseResult = await fetchPulseDeck(locale, cap);
  const pulse =
    pulseResult.ok === true
      ? pulseResult.cards.slice(0, cap).map((c) => ({
          card_id: c.id,
          title: c.title,
          principle: c.principleName,
        }))
      : [];

  return { toolbox, pulse };
}

export async function resolveToolboxAssignmentId(
  userId: string,
  assignmentId?: string,
  slug?: string,
): Promise<string | null> {
  if (assignmentId) {
    const { data } = await supabase
      .from("toolbox_assignments")
      .select("id, content_type, external_url, user_delivery_status")
      .eq("user_id", userId)
      .eq("id", assignmentId)
      .maybeSingle();
    if (data && isLogosOpenableAssignment(data)) return data.id;
    return null;
  }

  const needle = slug?.trim().toLowerCase();
  if (!needle) return null;

  const { data: rows } = await supabase
    .from("toolbox_assignments")
    .select("id, title, content_type, external_url, user_delivery_status")
    .eq("user_id", userId)
    .limit(200);

  const hit = (rows ?? []).find(
    (r) =>
      isLogosOpenableAssignment(r) &&
      (r.title.toLowerCase().includes(needle) || r.id === needle),
  );
  return hit?.id ?? null;
}
```

---

## FILE: `src/features/logos/logosWrites.ts`

```typescript
import { supabase } from "@/integrations/supabase/client";

export async function logosWriteMoodEntry(
  userId: string,
  params: { value: number; sleep?: number; stress?: number },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const value = Math.round(params.value);
  if (value < 1 || value > 10) return { ok: false, error: "value must be 1-10" };
  const { error } = await supabase.from("mood_entries" as never).insert({
    user_id: userId,
    value,
    sleep: params.sleep ?? null,
    stress: params.stress ?? null,
    meals_count: 0,
    meals: [],
  } as never);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function logosWriteJournalEntry(
  userId: string,
  params: { title: string; content: string; tags?: string[] },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const title = params.title?.trim();
  const content = params.content?.trim();
  if (!title || !content) return { ok: false, error: "title and content required" };
  const { error } = await supabase.from("journal_entries").insert({
    user_id: userId,
    title,
    content,
    tags: params.tags ?? [],
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function logosWriteDecision(
  userId: string,
  params: { name: string; priority?: number; responsibility?: number },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const name = params.name?.trim();
  if (!name) return { ok: false, error: "name required" };
  const priority = Math.min(10, Math.max(1, Math.round(params.priority ?? 5)));
  const responsibility = Math.min(10, Math.max(1, Math.round(params.responsibility ?? 5)));
  const { error } = await supabase.from("decisions").insert({
    user_id: userId,
    name,
    priority,
    responsibility,
  } as never);
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function logosResolveContactId(
  userId: string,
  contactId?: string,
  contactName?: string,
): Promise<string | null> {
  if (contactId) {
    const { data } = await supabase
      .from("people_contacts")
      .select("id")
      .eq("user_id", userId)
      .eq("id", contactId)
      .maybeSingle();
    return data?.id ?? null;
  }
  const name = contactName?.trim().toLowerCase();
  if (!name) return null;
  const { data: rows } = await supabase
    .from("people_contacts")
    .select("id, name")
    .eq("user_id", userId)
    .limit(100);
  const hit = (rows ?? []).find((r) => r.name?.toLowerCase().includes(name));
  return hit?.id ?? null;
}

export async function logosWriteRelationNote(
  userId: string,
  params: {
    contact_id?: string;
    contact_name?: string;
    quality?: number;
    note?: string;
  },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const contactId = await logosResolveContactId(userId, params.contact_id, params.contact_name);
  if (!contactId) return { ok: false, error: "contact not found" };
  const quality =
    params.quality !== undefined
      ? Math.min(10, Math.max(1, Math.round(params.quality)))
      : undefined;

  if (quality !== undefined || params.note?.trim()) {
    const { error: histErr } = await supabase.from("relation_quality_history").insert({
      user_id: userId,
      contact_id: contactId,
      quality: quality ?? null,
      note: params.note?.trim() || null,
    } as never);
    if (histErr) return { ok: false, error: histErr.message };
  }

  if (quality !== undefined) {
    const { error: upErr } = await supabase
      .from("people_contacts")
      .update({ quality } as never)
      .eq("id", contactId)
      .eq("user_id", userId);
    if (upErr) return { ok: false, error: upErr.message };
  }

  return { ok: true };
}
```

---

## FILE: `src/features/logos/logosTranscriptAssert.ts`

```typescript
/** QA harness: detect LOGOS UI failures in ElevenLabs export transcripts. */

import { META_KB_PHRASE_PATTERNS } from "./welcomePathDialogue";

export type TranscriptTurn = {
  role: string;
  message?: string | null;
  tool_calls?: unknown[] | null;
  agent_metadata?: { workflow_node_id?: string | null } | null;
};

export type TranscriptExport = {
  transcript?: TranscriptTurn[];
  metadata?: {
    features_usage?: {
      multivoice?: { enabled?: boolean; used?: boolean };
    };
  };
};

const UI_OPEN_PHRASES =
  /\b(j['\u2019]ouvre|je t['\u2019]ouvre|je te propose|modal|tiroir|formulaire|à l['\u2019]écran)\b/i;

const FORCED_DAILY_PATH_LOOP =
  /^on se retrouve sur l'espace/i;

const UI_INTENT_PHRASES =
  /\b(pratique|toolbox|modal|pulse|quick\s*log|people|décision|decision\s*log|suggestion)\b/i;

const FAUX_UI_TOOLS = [
  "propose_actionable_choices",
  "open_toolbox_item",
  "propose_pulse_card",
  "open_quick_log",
  "open_people_checkin",
  "open_decision_capture",
];

export type LogosTranscriptViolation = {
  code: string;
  turnIndex: number;
  detail: string;
};

export function assertLogosTranscript(data: TranscriptExport): LogosTranscriptViolation[] {
  const violations: LogosTranscriptViolation[] = [];
  const turns = data.transcript ?? [];

  for (let i = 0; i < turns.length; i++) {
    const t = turns[i];
    if (t.role !== "agent") continue;
    const msg = (t.message ?? "").replace(/<[^>]+>/g, " ");
    const toolCalls = t.tool_calls ?? [];
    const node = t.agent_metadata?.workflow_node_id ?? "unknown";

    if (FORCED_DAILY_PATH_LOOP.test(msg.trim()) && i > 5) {
      const priorUser = turns
        .slice(0, i)
        .reverse()
        .find((x) => x.role === "user");
      const userText = (priorUser?.message ?? "").toLowerCase();
      if (
        !/\b(chemin|début|prompt|thème du jour|retour|signal|ancrage|rappelle)\b/i.test(
          userText,
        )
      ) {
        violations.push({
          code: "unprompted_daily_path_loop",
          turnIndex: i,
          detail: msg.slice(0, 120),
        });
      }
    }

    if (UI_OPEN_PHRASES.test(msg) && toolCalls.length === 0) {
      violations.push({
        code: "announce_ui_without_tool",
        turnIndex: i,
        detail: `node=${node} message snippet: ${msg.slice(0, 120)}`,
      });
    }

    for (const re of META_KB_PHRASE_PATTERNS) {
      if (re.test(msg)) {
        violations.push({
          code: "meta_kb_spoken",
          turnIndex: i,
          detail: `node=${node} ${msg.slice(0, 120)}`,
        });
        break;
      }
    }

    if (
      node === "triage" &&
      /\b(protocole|pratique|toolbox|pulse|quick|people|décision)\b/i.test(msg) &&
      toolCalls.length === 0 &&
      !/^ok\.?\s*$/i.test(msg.trim())
    ) {
      violations.push({
        code: "stuck_on_triage_coaching",
        turnIndex: i,
        detail: msg.slice(0, 120),
      });
    }
  }

  for (let i = 1; i < turns.length; i++) {
    const user = turns[i - 1];
    const agent = turns[i];
    if (user.role !== "user" || agent.role !== "agent") continue;
    const userMsg = user.message ?? "";
    if (!UI_INTENT_PHRASES.test(userMsg)) continue;
    const agentTools = agent.tool_calls ?? [];
    const agentNode = agent.agent_metadata?.workflow_node_id;
    if (
      agentTools.length === 0 &&
      agentNode === "triage" &&
      UI_INTENT_PHRASES.test(userMsg)
    ) {
      violations.push({
        code: "ui_intent_no_route",
        turnIndex: i,
        detail: `user: ${userMsg.slice(0, 80)} → still triage, no tools`,
      });
    }
    const toolNames = agentTools.map((c) =>
      typeof c === "object" && c && "tool_name" in c
        ? String((c as { tool_name?: string }).tool_name)
        : JSON.stringify(c),
    );
    const hasUiTool = toolNames.some((n) => FAUX_UI_TOOLS.some((f) => n.includes(f)));
    if (UI_INTENT_PHRASES.test(userMsg) && agentNode !== "triage" && !hasUiTool && agentTools.length === 0) {
      const asksOpen = /\b(ouvr|montre|modal)\b/i.test(userMsg);
      if (asksOpen) {
        violations.push({
          code: "ui_intent_no_tool_after_route",
          turnIndex: i,
          detail: `node=${agentNode} user: ${userMsg.slice(0, 80)}`,
        });
      }
    }
  }

  const mv = data.metadata?.features_usage?.multivoice;
  if (mv?.used && mv?.enabled) {
    violations.push({
      code: "multivoice_used",
      turnIndex: -1,
      detail: "multivoice enabled+used — expect single voice for pilot",
    });
  }

  const voiceTag = turns.some((t) => /<LOGOS\s+Female>/i.test(t.message ?? ""));
  if (voiceTag) {
    violations.push({
      code: "multivoice_tags_in_message",
      turnIndex: -1,
      detail: "Found <LOGOS Female> in transcript",
    });
  }

  return violations;
}```

---

## FILE: `src/features/logos/constants.ts`

```typescript
/** ElevenLabs LOGOS pilot agent — only this ID gets the new workflow/tools rollout. */
export const LOGOS_PILOT_AGENT_ID = "agent_5601m6tdhgsbftsvtkz20d9grfvj";

export const LOGOS_TOOLBOX_SESSION_END = "aegis:toolbox-exercise-session-end";
```

---

## FILE: `src/features/logos/dailyVoicePaths.ts`

```typescript
import type { LogosAvailablePath } from "./logosPathService";

export function dailyVoicePaths(batches: Array<{ id: string; date: string; synced_at: string; prompts: unknown }>): LogosAvailablePath[] {
  return batches.flatMap((batch) => {
    const payload = batch.prompts as { prompts?: unknown[] } | null;
    const prompts = Array.isArray(batch.prompts) ? batch.prompts : payload?.prompts;
    if (!Array.isArray(prompts)) return [];
    return prompts.flatMap((value) => {
      if (!value || typeof value !== "object") return [];
      const p = value as Record<string, unknown>;
      const opening = p.agent_mandate ?? p.opening_prompt ?? p.openingPrompt ?? p.prompt;
      const title = p.title_fr ?? p.title ?? p.titleFr;
      const id = typeof p.id === "string" ? p.id : typeof p.slot_index === "number" ? `${batch.id}:${p.slot_index}` : null;
      if (!id || typeof opening !== "string" || !opening.trim() || typeof title !== "string") return [];
      const expiresAt = typeof p.expires_at === "string" ? p.expires_at : `${batch.date}T23:59:59.999Z`;
      return [{ id, batchId: batch.id, batchCreatedAt: batch.synced_at,
        category: typeof p.category_slug === "string" ? p.category_slug : typeof p.category === "string" ? p.category : "daily",
        titleFr: title, titleEn: typeof p.title_en === "string" ? p.title_en : title,
        openingPrompt: opening, firstMessage: typeof p.first_message_agent === "string" ? p.first_message_agent : typeof p.first_message === "string" ? p.first_message : opening,
        expiresAt, isFavorited: false, daysUntilExpiry: (Date.parse(expiresAt) - Date.now()) / 86400000,
      }];
    });
  });
}```

---

## FILE: `src/features/logos/voiceFeedbackService.ts`

```typescript
import { supabase } from "@/integrations/supabase/client";

export type VoiceFeedbackContext = { promptId: string; category: string };

/** Serializes SDK callbacks so an early message/disconnect cannot race the insert. */
export class VoiceFeedbackRecorder {
  private pending: Promise<void> = Promise.resolve();
  private id: string | null = null;
  private startedAt = 0;
  private messages = new Map<string, string>();
  private conversationId: string | null = null;

  constructor(private userId: string, private reportError: (error: unknown) => void) {}

  begin(context?: VoiceFeedbackContext) {
    this.startedAt = Date.now();
    this.messages.clear();
    this.conversationId = null;
    this.id = crypto.randomUUID();
    const id = this.id;
    this.enqueue(async () => {
      const { error } = await supabase.from("voice_session_feedbacks").insert({
        id, user_id: this.userId, prompt_id: context?.promptId ?? "open",
        category_slug: context?.category ?? "open",
      });
      if (error) throw error;
    });
  }

  connect(conversationId: string) { this.conversationId = conversationId; this.save(false); }
  message(event: { event_id: number; source: string; message: string }) {
    if (!this.id || !event.message.trim()) return;
    this.messages.set(`${event.source}:${event.event_id}`, `${event.source === "user" ? "Utilisateur" : "LOGOS"} : ${event.message}`);
    this.save(false);
  }
  finish() { this.save(true); }
  flush() { return this.pending; }

  private save(completed: boolean) {
    const id = this.id;
    if (!id) return;
    const transcript = [...this.messages.values()].join("\n\n");
    const payload = {
      elevenlabs_conversation_id: this.conversationId,
      transcript: transcript || null,
      ...(completed ? { duration_seconds: Math.max(0, Math.round((Date.now() - this.startedAt) / 1000)) } : {}),
      exported_to_drive: false,
    };
    if (completed) this.id = null;
    this.enqueue(async () => {
      const { error } = await supabase.from("voice_session_feedbacks").update(payload).eq("id", id).eq("user_id", this.userId);
      if (error) throw error;
      if (completed && transcript) {
        const { error: exportError } = await supabase.functions.invoke("export-to-drive", { body: { action: "export_voice", user_id: this.userId } });
        if (exportError) throw exportError;
      }
    });
  }

  private enqueue(task: () => Promise<void>) {
    this.pending = this.pending.then(task).catch(this.reportError);
  }
}```

---

## FILE: `src/pages/dev/logos/LogosPathChooserOverlay.tsx`

```tsx
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";
import { LogosPathCardNebula } from "./LogosPathCardNebula";
import { logosPathSculptureIndicesForPaths } from "./logosPathSculptureAssets";

export type LogosPathDraft = {
  id: string;
  title: string;
  /** Optional expiry hint (days remaining). */
  daysUntilExpiry?: number;
  isFavorited?: boolean;
  /** DB category — picks which of the 5 fixed covers to render. */
  category?: string;
};

type Props = {
  isFR: boolean;
  /** Up to 3 weighted paths from `pickOpeningLogosPaths`. */
  paths: LogosPathDraft[];
  onSelectPath: (path: LogosPathDraft) => void;
  onOwnPath: () => void;
  /** Optional: keep path in memory (extend TTL + favorite weight). */
  onFavoritePath?: (path: LogosPathDraft) => void;
  loading?: boolean;
  className?: string;
};

function PathCardBlock({
  path,
  index,
  sculptureIndex,
  isFR,
  selected,
  loading,
  keepLabel,
  onFavoritePath,
  onPick,
}: {
  path: LogosPathDraft;
  index: number;
  sculptureIndex: number;
  isFR: boolean;
  selected: boolean;
  loading: boolean;
  keepLabel: string;
  onFavoritePath?: (path: LogosPathDraft) => void;
  onPick: () => void;
}) {
  const days =
    typeof path.daysUntilExpiry === "number" ? Math.max(0, Math.ceil(path.daysUntilExpiry)) : null;

  return (
    <div className="relative flex h-full min-h-0 flex-col gap-2">
      <button
        type="button"
        role="option"
        aria-selected={selected}
        disabled={loading}
        aria-label={`${isFR ? "Chemin" : "Path"} ${index + 1}: ${path.title}`}
        onClick={onPick}
        className={cn(
          "group relative flex aspect-[4/5] max-h-[min(44vh,22rem)] w-full flex-col justify-end overflow-hidden rounded-2xl border text-left transition-colors duration-200",
          "border-border/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          selected ? "border-primary/35" : "hover:border-border/40",
          "md:aspect-[3/5] md:max-h-[52vh]",
          loading && "opacity-60",
        )}
      >
        <LogosPathCardNebula index={sculptureIndex} />
        <div
          className={cn(
            "pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-opacity duration-200",
            "group-hover:from-black/80",
            selected && "from-black/80",
          )}
          aria-hidden
        />
        <div className="relative z-[3] flex min-h-[42%] flex-col items-center justify-center px-3 py-4 text-center">
          <span className="font-display text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
            {isFR ? `Chemin ${index + 1}` : `Path ${index + 1}`}
            {path.isFavorited ? (isFR ? " · mémoire" : " · saved") : ""}
          </span>
          <span className="mt-2 font-cormorant-display text-xl leading-snug tracking-tight text-foreground drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)] sm:text-2xl">
            {path.title}
          </span>
          {days != null ? (
            <span className="mt-2 font-display text-[9px] uppercase tracking-[0.18em] text-muted-foreground/90">
              {isFR
                ? days <= 3
                  ? `Effacé dans ${days} j`
                  : `${days} j restants`
                : days <= 3
                  ? `Gone in ${days}d`
                  : `${days}d left`}
            </span>
          ) : null}
        </div>
      </button>
      {onFavoritePath ? (
        <button
          type="button"
          disabled={loading || path.isFavorited}
          onClick={() => onFavoritePath(path)}
          className="pointer-events-auto mx-auto font-display text-[9px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
        >
          {path.isFavorited ? (isFR ? "En mémoire" : "Saved") : keepLabel}
        </button>
      ) : null}
    </div>
  );
}

/** Glass path cards: liquid sculpture per tile + readable dynamic title. */
export function LogosPathChooserOverlay({
  isFR,
  paths: pathsProp,
  onSelectPath,
  onOwnPath,
  onFavoritePath,
  loading = false,
  className,
}: Props) {
  const paths = pathsProp.slice(0, 3);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    containScroll: "trimSnaps",
    loop: false,
    dragFree: false,
  });

  const onCarouselSelect = useCallback(() => {
    if (!emblaApi) return;
    setCarouselIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onCarouselSelect();
    emblaApi.on("select", onCarouselSelect);
    emblaApi.on("reInit", onCarouselSelect);
    return () => {
      emblaApi.off("select", onCarouselSelect);
      emblaApi.off("reInit", onCarouselSelect);
    };
  }, [emblaApi, onCarouselSelect]);

  useEffect(() => {
    emblaApi?.reInit();
  }, [emblaApi, paths.length]);

  const heading = isFR ? "Choisis ton chemin" : "Choose your path";
  const sub = isFR
    ? "Trois directions pour ouvrir la conversation avec LOGOS."
    : "Three directions to open the conversation with LOGOS.";
  const swipeHint =
    paths.length > 1
      ? isFR
        ? "Glisse horizontalement pour voir les 3 chemins."
        : "Swipe horizontally to browse all 3 paths."
      : "";
  const ownPath = isFR ? "Je connais mon propre chemin" : "I know my own path";
  const keepLabel = isFR ? "Garder" : "Keep";
  const loadingLabel = isFR ? "Chargement des chemins…" : "Loading paths…";
  const emptyLabel = isFR
    ? "Aucun chemin disponible — ouvre en mode libre."
    : "No paths available — open in free mode.";

  const pick = (path: LogosPathDraft) => {
    setSelectedId(path.id);
    onSelectPath(path);
  };

  const sculptureIndices = logosPathSculptureIndicesForPaths(paths);

  const listboxProps = {
    role: "listbox" as const,
    "aria-label": heading,
    "aria-busy": loading,
  };

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-10 flex flex-col items-center px-4 sm:px-6",
        className,
      )}
    >
      <div className="pointer-events-none flex w-full max-w-lg flex-col items-center pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] text-center">
        <p className="font-display text-[10px] uppercase tracking-[0.3em] text-primary/80">
          LOGOS
        </p>
        <h2 className="mt-2 font-cormorant-display text-3xl tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h2>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          {loading ? loadingLabel : paths.length === 0 ? emptyLabel : sub}
        </p>
        {!loading && paths.length > 1 ? (
          <p className="mt-1 max-w-sm text-[11px] text-muted-foreground/90 md:hidden">{swipeHint}</p>
        ) : null}
      </div>

      <div className="relative flex w-full min-h-0 flex-1 flex-col items-center justify-center py-2 md:py-3">
        {/* Mobile: horizontal snap carousel */}
        {paths.length > 0 ? (
          <div
            className="pointer-events-auto flex w-full max-w-md flex-col md:hidden"
            {...listboxProps}
          >
            <div
              ref={emblaRef}
              className="w-full overflow-hidden touch-pan-x"
              style={{ touchAction: "pan-x pinch-zoom" }}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              onKeyDown={(e) => {
                if (!emblaApi) return;
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  emblaApi.scrollPrev();
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  emblaApi.scrollNext();
                }
              }}
            >
              <div className="flex items-stretch">
                {paths.map((path, index) => {
                  const selected = selectedId === path.id;
                  const sculptureIndex = sculptureIndices[index] ?? 0;
                  return (
                    <div
                      key={path.id}
                      className="min-w-0 shrink-0 grow-0 basis-[88%] px-1.5 first:pl-3 last:pr-3"
                    >
                      <PathCardBlock
                        path={path}
                        index={index}
                        sculptureIndex={sculptureIndex}
                        isFR={isFR}
                        selected={selected}
                        loading={loading}
                        keepLabel={keepLabel}
                        onFavoritePath={onFavoritePath}
                        onPick={() => pick(path)}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            {paths.length > 1 ? (
              <div
                className="mt-3 flex items-center justify-center gap-2"
                role="tablist"
                aria-label={isFR ? "Position dans le carrousel" : "Carousel position"}
              >
                {paths.map((path, index) => (
                  <button
                    key={path.id}
                    type="button"
                    role="tab"
                    aria-selected={carouselIndex === index}
                    aria-label={`${isFR ? "Chemin" : "Path"} ${index + 1}`}
                    onClick={() => emblaApi?.scrollTo(index)}
                    className={cn(
                      "h-2 w-2 rounded-full transition-colors",
                      carouselIndex === index ? "bg-primary" : "bg-muted-foreground/35",
                    )}
                  />
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Desktop: 3-column grid */}
        <div
          className={cn(
            "pointer-events-auto hidden w-full gap-5 md:grid",
            "max-w-[52rem] md:grid-cols-3",
            paths.length === 0 && "md:hidden",
          )}
          {...listboxProps}
        >
          {paths.map((path, index) => {
            const selected = selectedId === path.id;
            const sculptureIndex = sculptureIndices[index] ?? 0;
            return (
              <PathCardBlock
                key={path.id}
                path={path}
                index={index}
                sculptureIndex={sculptureIndex}
                isFR={isFR}
                selected={selected}
                loading={loading}
                keepLabel={keepLabel}
                onFavoritePath={onFavoritePath}
                onPick={() => pick(path)}
              />
            );
          })}
        </div>
      </div>

      <div className="pointer-events-auto flex w-full max-w-md flex-col items-center pb-[max(1.75rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={onOwnPath}
          disabled={loading}
          className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-black/35 px-5 py-2.5 font-display text-[10px] uppercase tracking-[0.22em] text-muted-foreground backdrop-blur-sm transition-colors duration-200 hover:border-white/22 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
        >
          {ownPath}
        </button>
      </div>
    </div>
  );
}```

---

