# Incohérences — surface publique (sans login)

**Date :** 2026-11-26  
**Note :** la fonctionnalité **newsletter** a été retirée du code (nov. 2026) ; les sections newsletter ci-dessous sont obsolètes.  
**Méthode :** crawl initial prod (sans JS), `npm run qa:public`, lecture code (`seoPages`, `Helmet`, prerender).  
**Smoke actuel :** 16/16 « ok » surtout techniques — **ne détecte pas** plusieurs écarts SEO / langue ci-dessous.

---

## Résumé

| Priorité | Thème | Count |
|----------|--------|-------|
| **P0** | Pages légales + alias + `/appsumo` → HTML = **homepage** côté serveur | 6 URLs |
| **P0** | URLs inconnues → **200 + meta home** (fallback SPA) | toutes non prerender |
| **P1** | **FR SEO** (build/prerender) vs **UI runtime** (souvent EN par défaut) | home, entreprise, pricing, newsletter, blog |
| **P1** | **Meta runtime** ≠ `seoPages` / prerender après hydratation | pricing, blog hub, newsletter |
| **P1** | **Éditions newsletter** indexables implicitement, hors sitemap | `/newsletter/:slug` |
| **P2** | **Marque** titre légal : `Protocole Nomos` vs `AEGIS` partout ailleurs | legal |
| **P2** | **Canonical** racine sans `/` dans sitemap | `/` vs convention |
| **P2** | **JSON-LD** riche en client, minimal dans HTML prerender | home, tools FAQ |
| **P2** | **Double** `Helmet` sur outils (`ToolSeoHelmet` + `link canonical`) | outils |
| **P3** | Doublons routes `/privacy` et `/legal/privacy` | 4 paires legal |

---

## P0 — Ce que Google voit sans JavaScript (prod, vérifié)

Sans fichier `dist/.../index.html` dédié, l’hôte renvoie **`index.html` de la home** :

| URL | Title reçu (initial) | Canonical reçu | Attendu |
|-----|----------------------|----------------|---------|
| `/privacy` | Diagnostic décisionnel… (home) | `…humancatalystbeacon.com` | Politique confidentialité, canonical `/privacy`, `noindex` |
| `/terms` | idem home | home | CGU |
| `/legal/privacy` | idem home | home | idem `/privacy` |
| `/legal/mentions` | idem home | home | Mentions légales |
| `/refund` | idem home | home | Remboursement |
| `/appsumo` | idem home (redirect client) | home | Devrait suivre `/redeem` (prerender OK sur `/redeem`) |

**Côté React** (`LegalPageShell`) : `noindex` + bons titres **après** chargement JS — invisible pour un crawl « HTML brut ».

**Prerender existant mais insuffisant :** `/auth`, `/quiz`, `/redeem`, `/start`, `/visitor`, `/install-android`, marketing indexable.

---

## P0 — Fallback SPA

Toute URL publique **non listée** dans le build prerender (ex. `/invented`, `/legal/terms` si non généré) : **HTTP 200**, title/canonical **home**.

---

## P1 — Stratégie FR vs locale appli par défaut

Documenté : métadonnées **FR first** (`seoPages.ts`). L’app utilise `LanguageContext` (souvent **EN** si preference navigateur / stockage).

Exemples observés après hydratation (`qa:public` sur navigateur headless, prod) :

| Route | Prerender / SEO source (FR) | Runtime observé (souvent EN) |
|-------|----------------------------|------------------------------|
| `/` | H1 « Décidez plus clairement… » (prerender) | H1 « Decide more clearly… » |
| `/entreprise` | H1 FR prerender | H1 EN landing copy |
| `/pricing` | Title `Forfaits AEGIS — Tarifs Solo, LOGOS…` + description détaillée (`PRICING_SEO`) | Title `AEGIS Plans — Pricing`, description courte (`Pricing.tsx` `Helmet`) |
| `/newsletter` | `NEWSLETTER_SEO` (FR) | Title EN « Aegis Newsletter… », H1 « Neural Letter » |
| `/blog` | « Blog AEGIS — **Décision et leadership** » (`seoPrerender`) | « Blog AEGIS — **design, décision et outils dirigeant** » (`BlogHubPage`) |

**Incohérence produit :** une URL, deux langues possibles sur le **même** title/description selon moment (crawl vs user).

---

## P1 — Parité fichiers (prerender ↔ composants)

| Fichier runtime | Source SEO canonical | Écart |
|-----------------|---------------------|--------|
| [`Pricing.tsx`](../src/pages/Pricing.tsx) | [`PRICING_SEO`](../src/seo/seoPages.ts) | Title/description **courts** vs build ; pas de `SeoHelmet` |
| [`Newsletter.tsx`](../src/pages/Newsletter.tsx) | `NEWSLETTER_SEO` | Copy **EN** dans `Helmet` |
| [`BlogHubPage.tsx`](../src/pages/blog/BlogHubPage.tsx) | boucle `seoPrerender` | Titres/descriptions **différents** |
| [`BlogArticlePage.tsx`](../src/pages/blog/BlogArticlePage.tsx) | prerender article | JSON-LD `BlogPosting` **client only** |
| [`ToolIntroPage.tsx`](../src/pages/tools/ToolIntroPage.tsx) | registre + prerender | Double `canonical` via `ToolSeoHelmet` + `Helmet` |

**Aligné :** home (`WelcomeView` + `HOME_SEO_COPY`), tools hub (`ToolsHubPage` + `TOOLS_HUB_SEO_COPY`), outil sample prerender ↔ registre.

---

## P1 — Newsletter éditions

- Hub `/newsletter` : **indexable**, prerender OK.
- [`NewsletterEdition.tsx`](../src/pages/NewsletterEdition.tsx) : `Helmet` avec canonical, **pas de `noindex`**, **pas** dans `sitemap.xml`, **pas** de prerender.
- Risque : indexation opportuniste Google, contenu chargé **async** (Supabase).

---

## P2 — Divers

1. **Legal** : `title` suffix `| Protocole Nomos` vs marque **AEGIS** sur le reste du marketing.
2. **Sitemap** : `<loc>https://aegis…com</loc>` sans slash ; canonical home souvent sans slash — cohérent entre eux mais atypique.
3. **`/appsumo`** : redirect React vers `/redeem` — premier HTML = home, pas `/redeem` prerender.
4. **`/quiz`** : public mais `noindex, follow` — cohérent avec `llms.txt` ; liens internes OK.
5. **`public-routes-smoke`** : exclut `/privacy`/`/terms` du flag `looks-like-home` — **faussement vert** pour le SEO P0.

---

## Routes publiques recensées (sans login)

| Couverture prerender prod | Routes |
|---------------------------|--------|
| **Indexables** | `/`, `/entreprise`, `/pricing`, `/newsletter`, `/tools`, `/tools/*` (10), `/blog`, `/blog/*` (2) |
| **Noindex prerender** | `/auth`, `/quiz`, `/redeem`, `/start`, `/visitor`, `/install-android`, `/checkout/success`, tool `/*/run`, … |
| **Sans prerender (P0)** | `/privacy`, `/terms`, `/refund`, `/legal/*`, redirect `/appsumo` |
| **Client-only index ?** | `/newsletter/:slug` |
| **Funnel / utilitaire** | `/auth`, `/quiz`, `/visitor`, `/start`, `/redeem` |

---

## Backlog correctifs recommandé (ordre)

1. Prerender **noindex** pour toutes les URLs légales + alias (`/privacy` … `/legal/mentions`) — canonical par chemin.
2. Redirection **serveur** `/appsumo` → `/redeem` (ou prerender dédié).
3. Unifier **pricing / newsletter / blog** sur `SeoHelmet` + constantes `seoPages` (FR), locale pour **corps** uniquement ou meta locale-aware explicite.
4. Décision produit **newsletter editions** : index + sitemap + prerender **ou** `noindex`.
5. Durcir **`qa:public`** : assertions title/canonical sur légal et détection home-fallback (sans exclure `/privacy`).

---

Voir aussi : [SEO_AUDIT_PHASE1.md](./SEO_AUDIT_PHASE1.md), [QA_APP_PATHS_PHASE1.md](./QA_APP_PATHS_PHASE1.md).