# Brief d'implémentation — AS2-87 / AS2-134

> **Destinataire** : Agent Dev (jour 5) travaillant sur `produit/`.  
> **Statut du handoff** : **`review_required`** — NE PAS démarrer l'implémentation en production avant arbitrage des bloqueurs `OQ-01` à `OQ-04` (Sponsor : `not_yet_validated` · Utilisateurs : `not_yet_validated`).  
> **Principe** : Aucune estimation (ni jours, ni points, ni taille) ; aucune invention de règle ou de droit.

---

## 1. Prérequis bloquants avant implémentation

Avant d'écrire du code de production dans `produit/`, les 4 questions ouvertes bloquantes suivantes doivent être tranchées par le PO / l'équipe technique :

1. **`OQ-01` — Identité utilisateur / authentification** : `produit/` n'a aucun compte ni session (`produit/README.md`). Décider comment l'auteur d'un commentaire (`authorName`, ex. `"Hugo"` dans `AC-1`) est authentifié ou injecté (session réelle, middleware d'auth, ou mécanisme spécifique d'atelier).
2. **`OQ-02` — Partage et droits d'accès** : `produit/` n'a aucun modèle de partage ni de droits (édition / lecture seule / aucun accès). Décider le contrôle d'accès côté serveur (`403` ?) et le comportement UI en cas de droits insuffisants (en cohérence avec `AS2-45` / `US-08`).
3. **`OQ-03` — Contrat de persistance et d'API** : Valider le schéma de table `comments`, les endpoints REST et les codes HTTP (notamment la traduction de l'erreur `500`/`503`/réseau vers le message exact `le service d'enregistrement des commentaires est indisponible` d'`AC-5`).
4. **`OQ-04` — Portée `WORKSHOP-ONLY` vs référence produit `AS2-25`** : Confirmer que la limite de `2 000` unités UTF-16 (`DEC-001`) s'applique au périmètre implémenté, ou basculer sur les règles d'`AS2-25`.

---

## 2. Architecture cible dans `produit/` (selon `produit/README.md`)

Le produit est un monolithe TypeScript sans framework :
- **Back-end** : Node >= 20, `node:http` local (`src/server/index.ts`), signature Web `Request -> Response` (`src/server/handler.ts`), Postgres via Neon sur Vercel et PGlite en local (`src/server/db.ts`, fonction `sql(text, params)`).
- **Front-end** : TypeScript compilé vers `public/js/`, zéro dépendance, rendu DOM impératif via `src/client/dom.ts` (`el()`, `svgIcon()`, `toast()`).
- **Tests** : `node:test` avec base mémoire (`npm test`, `npm run typecheck`).

### 2.1 Fichiers existants à réutiliser / étendre

| Fichier dans `produit/` | Rôle existant | Évolution à prévoir pour `AS2-134` |
|-------------------------|---------------|------------------------------------|
| `migrations/` | Migrations SQL additives (`001` à `004`). **Ne jamais modifier une migration existante.** | Ajouter `migrations/005_create_comments.sql` (table `comments` liée à `pages(id)`). |
| `src/shared/types.d.ts` | Types `Page`, `PageSummary`, `Block`, `BlockType`, `CoverKey`. | Ajouter l'interface `Comment` (`id`, `pageId`, `authorName`, `text`, `createdAt`). |
| `src/shared/validation.ts` | Validation pure sans base ni HTTP (`ValidationError`, `cleanText`, `MAX_TITLE`, `MAX_BLOCK_TEXT`). | Ajouter `MAX_COMMENT = 2000` *(sous réserve `OQ-04`)*, normalisation LF (`\r\n` et `\r` → `\n`), et `cleanCommentText(value)` levant `ValidationError` avec les messages exacts d'`AC-2` et `AC-4`. |
| `src/server/handler.ts` | Routeur Web `Request -> Response` (`/api/pages`, `/api/pages/:id`). | Ajouter les routes commentaires (ex. `GET` et `POST` `/api/pages/:id/comments`, sous réserve `OQ-03`) avec `cache-control: no-store`. |
| `api/` (Vercel) | `api/pages/index.js` et `api/pages/[id].js` délèguent à `dist/server/handler.js`. | Vérifier / ajouter la fonction Vercel correspondant à `/api/pages/[id]/comments` si déployé sur Vercel. |
| `src/client/api.ts` | Wrapper `fetch('/api...')` renvoyant `data` ou levant `Error(data.error)`. | Ajouter `listComments(pageId)` et `createComment(pageId, payload)`, en préservant la remontée propre d'une panne réseau / `5xx` pour `AC-5`. |
| `src/client/icons.ts` | Tracé SVG inline Lucide (`ICONS`). | Ajouter `messageSquare` (Lucide ISC) pour le bouton Commentaires. |
| `src/client/app.ts` | Rendu `.topbar`, `.scroller`, `renderPage(page)`, état `readOnly = page.trashedAt !== null`. | Intégrer le bouton d'ouverture du panneau dans `.topbar` et monter le panneau latéral à côté de `.scroller` dans `.main-workspace` *(sous réserve `OQ-05`)*. |
| `public/style.css` | Tokens `:root` et styles du produit. | Reporter la section `/* ========== Ajouts du prototype (AS2-87 / AS2-134) ========== */` (hors bloc `.scenarios-*`, réservé au prototype). |

### 2.2 Nouveaux modules à créer (à côté des modules existants)

| Nouveau fichier proposé | Responsabilité |
|-------------------------|----------------|
| `migrations/005_create_comments.sql` | Table `comments` (`id text primary key`, `page_id text not null references pages(id) on delete cascade` *[sous réserve `OQ-10`]*, `author_name text not null` *[sous réserve `OQ-01`]*, `text text not null`, `created_at timestamptz not null default now()`) + index sur `(page_id, created_at)`. |
| `src/server/comments.ts` | Règles métier et requêtes SQL paramétrées (`$1`, `$2`, …) : `listComments(pageId)` et `createComment(pageId, input)`. Vérification de l'existence de la page (404), état corbeille *(sous réserve `OQ-10`)*, droits *(sous réserve `OQ-02`)*, validation via `cleanCommentText`. |
| `src/client/comments.ts` | Composant panneau latéral (liste, état vide, formulaire `<textarea>` sans `maxlength`, validation client miroir, appel `api.createComment`, formatage local `jj/MM/aaaa HH:mm:ss`, gestion erreur `AC-5` sans perte du texte). |
| `tests/comments.test.ts` | Tests unitaires et API `node:test` (base mémoire) couvrant `AC-1` à `AC-5`, normalisation LF, 2 000 / 2 001 unités UTF-16 (dont paires de substitution), refus vide, persistance et erreur service. |

---

## 3. Règles critiques à respecter impérativement

### 3.1 Normalisation LF et comptage UTF-16 (`AC-3`, `AC-4`, `DEC-001`)
- Appliquer la **même règle côté client ET côté serveur** :
  1. `const normalized = raw.replace(/\r\n?/g, "\n");`
  2. Si `normalized.trim().length === 0` → erreur `Les commentaires vides ne sont pas autorisés` (`400` côté API).
  3. Si `normalized.length > 2000` → erreur `Commentaire : 2000 caractères maximum.` (`400` côté API).
- En JS/TS, `.length` mesure les unités de code UTF-16. Attention côté Postgres si un `CHECK (char_length(text) <= 2000)` est envisagé : `char_length()` en Postgres compte les points de code Unicode, PAS les unités UTF-16 (un emoji `🚀` vaut 1 en Postgres `char_length`, 2 en UTF-16). Ne pas introduire une contrainte SQL divergente qui contredirait la règle UTF-16 ; la validation fait foi dans `src/shared/validation.ts`.

### 3.2 Horodatage (`AC-1`)
- Générer `created_at` côté serveur (`timestamptz default now()`) et le renvoyer en ISO 8601 UTC (`toISOString()`).
- Côté navigateur, formater explicitement en `jj/MM/aaaa HH:mm:ss` dans le fuseau local du navigateur (attention : `formatDate` dans `produit/src/client/dom.ts` utilise `dateStyle: "medium", timeStyle: "short"`, ce qui ne correspond PAS au format `jj/MM/aaaa HH:mm:ss` exigé par `AC-1` — écrire un formateur dédié).

### 3.3 Gestion d'erreur service (`AC-5`)
- Si la requête `POST` échoue (erreur réseau, `500`, `502`, `503`, `504` ou erreur serveur inattendue), afficher près du champ le message exact :
  `le service d'enregistrement des commentaires est indisponible`
- Ne **jamais** vider le `<textarea>` en cas d'erreur, et ne **jamais** faire d'insertion optimiste visible dans la liste avant confirmation serveur (afin qu'aucun commentaire fantôme n'apparaisse, ni avant ni après rechargement).

### 3.4 Immutabilité de la page (`AC-1`)
- La publication d'un commentaire ne doit appeler ni `PUT /api/pages/:id`, ni `schedule()`, ni `flush()`, ni modifier `page.title`, `page.blocks` ou `page.updatedAt`.

### 3.5 Sécurité et conventions du dépôt
- **Échappement** : utiliser exclusivement `textContent` / `el()` de `src/client/dom.ts` ; jamais `innerHTML` avec un texte de commentaire ou un nom d'auteur.
- **SQL** : uniquement des requêtes paramétrées via `sql(query, params)` de `src/server/db.ts`.
- **Dépendances** : aucune nouvelle dépendance npm.
- **Hors périmètre strict** : ne pas implémenter de réponses en fil, de mentions `@`, d'assignation, de résolution, de commentaires sur passage sélectionné, de temps réel ni de centre de notifications (non demandés dans `AS2-134`).
- **Artefacts prototype à ne PAS porter dans `produit/`** : ne pas recopier le panneau « Scénarios » (`[Simulation]`, `.scenarios-*`) ni le bouton `Réinitialiser` dans l'application de production.

---

## 4. Liste des questions non bloquantes à confirmer avec le PO

Avant ou pendant la revue d'UI, obtenir confirmation sur `OQ-05` à `OQ-10` (position du panneau, comportement du champ sur `AC-2`, compteur `N / 2 000`, ordre chronologique, état de chargement, corbeille et suppression définitive) — voir `brief.md` section 8.
