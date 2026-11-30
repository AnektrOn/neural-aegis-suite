# Audit SEO AEGIS — phase 1

**Date :** 2026-11-26  
**Périmètre :** audit et checklist uniquement (aucune modification du code SEO).  
**Build local :** `npm run build` (succès).  
**Prod :** `https://aegis.humancatalystbeacon.com`

---

## 1. Résumé exécutif

| Sévérité | Count | Synthèse |
|----------|-------|----------|
| **P0** | 4 | URLs publiques sans fichier prerender → **meta homepage** servie à Google (duplicate / mauvaise canonical) ; chemins **membre** non bloqués dans `robots.txt` ; URL inconnue → **200 + homepage** ; `/diagnostic-decisionnel` prerender **200** (pas HTTP 404 côté hôte). |
| **P1** | 6 | Parité **prerender ↔ React** (blog hub, newsletter hub, pricing runtime, JSON-LD, pages légales `noindex` sans prerender). |
| **P2** | 4 | Éditions newsletter indexables implicitement ; pilier `/diagnostic-decisionnel` en attente ; pas de tests Vitest SEO ; canonical racine sans slash cohérent mais à surveiller. |
| **P3** | 3 | Harmoniser `seoPrerender.ts` sur `seoCanonical()` ; enrichir `llms.txt` ; GSC/GA4 non audités (accès OAuth manuel). |

**Points forts confirmés :** `dist/sitemap.xml` et prod **identiques** (18 URLs) ; `robots.txt` prod = repo ; routes prerenderées marketing (home, tools, blog, auth, quiz, runs) **correctes** en fetch sans JS ; stratégie **FR-first** documentée dans `src/seo/seoPages.ts`.

---

## 2. Inventaire des URLs indexables (sitemap)

Source : `dist/sitemap.xml` / prod (match byte-à-byte).

| URL | Type |
|-----|------|
| `https://aegis.humancatalystbeacon.com` | Home (sans trailing slash dans sitemap) |
| `/entreprise` | Landing B2B |
| `/pricing` | Tarifs |
| `/newsletter` | Hub newsletter |
| `/tools` | Hub outils |
| 10× `/tools/*` | Intro calculateurs |
| `/blog` | Hub blog |
| `/blog/coach-ia-dirigeants-sparring-vocal` | Article |
| `/blog/conflit-associes-startup-non-dits` | Article |

**Total : 18 URLs indexables.**

Non présentes dans le sitemap (attendu ou à arbitrer) :

- `/quiz` — noindex, follow (prerender OK)
- `/legal/*`, `/privacy`, `/terms`, `/refund`, `/legal/mentions` — routes React, **pas** de prerender
- `/newsletter/:slug` — contenu public, **pas** dans sitemap ni prerender
- `/invite/:token` — disallow robots, pas prerender
- Tous les préfixes membre (`memberAppPathPrefixes.ts`)
- `/admin/*` — disallow

---

## 3. Étape A — Inventaire statique (repo)

### Sources de vérité

| Fichier | Rôle |
|---------|------|
| [`src/seo/seoPages.ts`](../src/seo/seoPages.ts) | Copy statique, noindex, FAQ, pilier draft |
| [`scripts/seoPrerender.ts`](../scripts/seoPrerender.ts) | Génération `dist/**/index.html` + sitemap |
| [`src/components/tools/toolsRegistry.ts`](../src/components/tools/toolsRegistry.ts) | 10 outils indexables |
| [`src/pages/blog/blogRegistry.ts`](../src/pages/blog/blogRegistry.ts) | 2 articles |
| [`src/seo/site.ts`](../src/seo/site.ts) | `SEO_SITE_URL`, `seoCanonical()` |
| [`public/robots.txt`](../public/robots.txt), [`public/llms.txt`](../public/llms.txt) | Crawlers web + LLM |

### Fichiers prerender générés (44× `index.html`)

Inclut : 4 statiques indexables, 10 outils + 10 `/run`, 2 articles + blog hub, 15 routes `NOINDEX_STATIC_ROUTES` (dont `diagnostic-decisionnel`), **aucun** légal.

### Routes publiques App non couvertes par le sitemap

| Route | Statut audit |
|-------|----------------|
| `/legal/privacy`, `/legal/terms`, `/legal/refund`, `/legal/mentions` | Public, `noindex` via `LegalPageShell` |
| `/privacy`, `/terms`, `/refund` (alias) | Idem |
| `/newsletter/:slug` | Helmet dynamique, pas `noindex` |
| `/invite/:token` | Disallow robots |
| `/appsumo` → redirect `/redeem` | noindex |
| `/prism`, `/prism/entreprise` → redirects | — |
| `/diagnostic-decisionnel` | `PublicNotFoundPage` + prerender noindex ; draft pilier dans `seoPages` |

### `llms.txt` vs sitemap

[`public/llms.txt`](../public/llms.txt) liste : accueil, tools, quiz (note non indexé), pricing, blog, newsletter, entreprise — **cohérent** avec la stratégie produit. Manquent les URLs outils individuelles (acceptable pour un fichier court).

### Stratégie langue

Métadonnées **FR primaires**, même URL FR/EN, **pas de hreflang** (commentaire dans `seoPages.ts`).

---

## 4. Étape B — Audit build local

| Check | Résultat |
|-------|----------|
| B1 Sitemap | 18 `<loc>`, uniquement indexables ; pas d’URL `/run` |
| B2 Fichiers HTML | Chaque URL sitemap a un `index.html` sous `dist/` |
| B3 Meta prerender | `data-seo-prerender="1"` sur indexables ; title/description alignés registres |
| B4 Corps `#root` | Non vide sur `/`, `/pricing`, `/tools`, `/blog` ; **absent** pour `/privacy` (pas de fichier) |
| B5 Noindex | `/auth` → `noindex, nofollow` ; `/quiz`, `/tools/*/run` → `noindex, follow` |
| B6 Hors sitemap | `dist/privacy` **MISSING** ; `dist/legal/privacy` **MISSING** |

---

## 5. Étape C — Audit production (fetch sans JS)

`robots.txt` et `sitemap.xml` : **identiques** au repo / `dist` local.

| URL | HTTP | Title (initial HTML) | Canonical | Robots |
|-----|------|----------------------|-----------|--------|
| `/` | 200 | Diagnostic décisionnel… | `…humancatalystbeacon.com` | — |
| `/blog` | 200 | Blog AEGIS — Décision et leadership | `/blog` | — |
| `/tools/ceo-decision-fatigue-index` | 200 | Test fatigue décisionnelle CEO… | outil | — |
| `/auth` | 200 | Connexion AEGIS | `/auth` | noindex, nofollow |
| `/quiz` | 200 | Questionnaire AEGIS | `/quiz` | noindex, follow |
| `/pricing` | 200 | Forfaits AEGIS — Tarifs Solo… | `/pricing` | — |
| **`/privacy`** | **200** | **Home title** | **`/` (home)** | **—** |
| **`/journal`** | **200** | **Home title** | **`/` (home)** | **—** |
| **`/toolbox`** | **200** | **Home title** | **`/` (home)** | **—** |
| **`/invented-url-404-test`** | **200** | **Home title** | **`/` (home)** | **—** |
| `/diagnostic-decisionnel` | **200** (headers) | Page introuvable \| AEGIS | draft URL | noindex, follow |

**Interprétation hôte :** le CDN sert les `index.html` par chemin lorsqu’ils existent dans l’artifact ; sinon **fallback SPA = `index.html` racine** (meta homepage). Cela confirme la gravité P0 pour légal, membre et 404.

### Google Search Console / GA4

Non exécuté dans cette phase (OAuth / accès compte requis). **Actions manuelles recommandées :**

1. URL Inspection : `/`, `/tools/ceo-decision-fatigue-index`, `/blog/conflit-associes-startup-non-dits`
2. Vérifier couverture : pages « Dupliquées », « Autre page avec balise canonical correcte »
3. Confirmer sitemap soumis et dernière lecture

---

## 6. Étape D — Matrice parité prerender ↔ runtime

| Type | Prerender (crawler) | Runtime (SPA) | Écart |
|------|---------------------|---------------|-------|
| **Home** | `HOME_SEO_COPY` dans `dist/index.html` | `WelcomeView` + `SeoHelmet` + FAQ JSON-LD | OK métadonnées ; JSON-LD **prerender** = Organization/WebSite du template `index.html`, **runtime** ajoute WebPage + FAQ via `SeoHelmet` |
| **Entreprise** | `ENTREPRISE_SEO_COPY` | `AegisLandingPage` `audience=entreprise` + `SeoHelmet` | OK |
| **Tools hub** | `TOOLS_HUB_SEO_COPY` + FAQ dans body | `ToolsHubPage` + `SeoHelmet` + FAQ | OK |
| **Tool intro** | Boucle `seoPrerender` / registre | `ToolSeoHelmet` | OK (échantillon CEO fatigue) |
| **Blog hub** | « Blog AEGIS — **Décision et leadership** » | `BlogHubPage` FR : « Blog AEGIS — **design, décision et outils dirigeant** » | **P1** title + description |
| **Blog article** | Body `StaticRouter` au build | `BlogPosting` JSON-LD + og:type article | **P1** JSON-LD absent du HTML prerender |
| **Pricing** | `PRICING_SEO` (détail tarifs) | `Pricing.tsx` `Helmet` : « Forfaits AEGIS — **Tarifs** » + description courte | **P1** après hydratation |
| **Newsletter hub** | `NEWSLETTER_SEO` **FR** | `Newsletter.tsx` `Helmet` **EN par défaut** | **P1** langue + copy |
| **Newsletter edition** | *(aucun)* | `NewsletterEdition.tsx` : title, canonical, Article JSON-LD, **pas noindex** | **P1/P2** |
| **Quiz** | `NOINDEX_STATIC_ROUTES` | `PublicAssessmentFlow` `SeoHelmet` | OK |
| **Legal** | *(aucun)* | `LegalPageShell` : `noindex` **sans** canonical | **P0** fetch initial = homepage meta |

---

## 7. Étape E — Constats éditoriaux / stratégie

1. **Pilier `/diagnostic-decisionnel`** : marqué `indexable: false` dans `DIAGNOSTIC_DECISIONNEL_DRAFT` ; route UX = 404 publique ; opportunité SEO **non exploitée** sur requête « diagnostic décisionnel » (aligné home H1/copy).
2. **Newsletter `/newsletter/:slug`** : contenu éditorial chargeable par Google si découvert ; pas dans sitemap — décision produit : index ou noindex + prerender.
3. **Cohérence message** : home + tools hub bien orientés dirigeants/decision ; blog et newsletter peuvent diverger (design/EN) vs landing FR.
4. **Recherche mots-clés** (Semrush/Ahrefs) : hors scope exécution ; à brancher en phase contenu.

---

## 8. Backlog phase 2 (propositions, non implémentées)

### P0 — Indexation / duplicate

1. Générer prerender **noindex** pour `/privacy`, `/terms`, `/refund`, `/legal/*` (meta dédiées, canonical par page).
2. Étendre `public/robots.txt` **Disallow** pour tous les préfixes [`MEMBER_APP_PATH_PREFIXES`](../src/seo/memberAppPathPrefixes.ts) non couverts (`/toolbox`, `/journal`, etc.).
3. Hôte : servir **404** ou au minimum HTML `PublicNotFoundPage` prerender pour URLs inconnues (au lieu du fallback home 200).
4. `/diagnostic-decisionnel` : aligner **HTTP 404** hôte avec [`public/_redirects`](../public/_redirects) si le déploiement le supporte.

### P1 — Parité meta / schéma

5. Unifier blog hub copy dans `seoPrerender.ts` et `BlogHubPage.tsx`.
6. `Newsletter.tsx` : `SeoHelmet` / copy **FR** aligné sur `NEWSLETTER_SEO`.
7. `Pricing.tsx` : utiliser `PRICING_SEO` ou `SeoHelmet` partagé.
8. Option build : injecter JSON-LD FAQ/WebPage sur pages prerender qui l’ont en runtime.
9. Newsletter editions : `noindex` **ou** prerender + sitemap (choix produit).

### P2 — Qualité durable

10. Tests Vitest sur `renderSeoHtml`, nombre URLs sitemap vs registres, présence `noindex` sur routes sensibles.
11. Skill Playwright `verify-aegis-seo` (post-build).
12. Politique editions newsletter + mentions légales indexables ou non.

### P3 — Nice-to-have

13. Remplacer URLs en dur dans `seoPrerender.ts` par `seoCanonical()` / `SEO_OG_IMAGE`.
14. GSC : resoumission sitemap après correctifs P0.
15. Documenter procédure GSC/GA4 dans `docs/`.

---

## 9. Checklist reproductible

```text
[ ] npm run build && test -f dist/sitemap.xml
[ ] wc -l dist/sitemap.xml (18 URLs)
[ ] find dist -name index.html | wc -l (44+)
[ ] curl prod /sitemap.xml && diff dist/sitemap.xml
[ ] curl prod /robots.txt && diff public/robots.txt
[ ] curl -sL prod /privacy | grep canonical  → ne doit PAS être home (échoue aujourd’hui)
[ ] curl -sL prod /toolbox | grep canonical   → ne doit PAS être home (échoue aujourd’hui)
[ ] curl -sL prod /auth | grep noindex
[ ] GSC URL Inspection × 3
```

---

## 10. Plugins Cursor (suite audit)

| Plugin | Usage |
|--------|--------|
| google-search-console | Étapes C3/C5 après correctifs P0 |
| playwright | Automatiser checklist curl |
| pstack `/create-verification-skill` | Après phase 2 |

---

*Fin du rapport phase 1.*