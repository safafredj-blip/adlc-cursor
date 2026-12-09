# Prompt pour l'agent Dev (jour 5) — AS2-87 / AS2-134

Tu es l'agent Dev chargé d'implémenter la story Jira **AS2-134** (*[J4 - Safa FREDJ] Publier un commentaire sur une page*, rattachée à l'epic **AS2-87** *Gestion des commentaires - Safa FREDJ*) dans le code existant situé dans `produit/`.

## 1. Vérification préalable obligatoire (ne pas sauter)

1. Lis `design-output/AS2-87/handoff/handoff-manifest.json`.
2. **Contrôle de statut** : à la remise de ce dossier, le statut est `review_required` (`sponsor: not_yet_validated`, `users: not_yet_validated`) et les questions ouvertes **OQ-01, OQ-02, OQ-03 et OQ-04** sont marquées **BLOQUANTES** (`blockingForImplementation: true`).
   - Si le statut est toujours `review_required` ou si OQ-01..OQ-04 n'ont pas été arbitrées par le PO / l'utilisateur dans ta consigne d'entrée, **arrête-toi avant de coder** et demande les arbitrages manquants sur :
     - `OQ-01` : identité utilisateur / authentification (absente de `produit/`) ;
     - `OQ-02` : partage et droits d'édition / lecture (absents de `produit/`) ;
     - `OQ-03` : schéma SQL et contrat d'API des commentaires ;
     - `OQ-04` : portée `WORKSHOP-ONLY` d'`AS2-134` / `DEC-001` (2 000 UTF-16) vs référence produit `AS2-25`.
   - Ne devine et n'invente jamais une règle de droit, d'authentification ou un message d'erreur.

## 2. Documents à lire intégralement avant d'écrire une ligne de code

- `design-output/AS2-87/brief.md`
- `design-output/AS2-87/handoff/ACCEPTANCE_CRITERIA.md`
- `design-output/AS2-87/handoff/TRACEABILITY.md`
- `design-output/AS2-87/handoff/IMPLEMENTATION_BRIEF.md`
- `design-output/AS2-87/prototype/assets/styles.css` (section `Ajouts du prototype`, hors `.scenarios-*`) et `design-output/AS2-87/prototype/assets/app.js`
- `produit/README.md`, `produit/src/shared/types.d.ts`, `produit/src/shared/validation.ts`, `produit/src/server/handler.ts`, `produit/src/server/pages.ts`, `produit/src/server/db.ts`, `produit/src/client/app.ts`, `produit/src/client/api.ts`, `produit/src/client/dom.ts`, `produit/src/client/icons.ts`, `produit/public/style.css`

## 3. Périmètre d'implémentation (strictement limité à AS2-134)

Implémente uniquement les 5 exigences `REQ-001` à `REQ-005` (`AC-1` à `AC-5`) :
- **REQ-001 (`AC-1`)** : publication d'un commentaire sur une page sans rechargement ni modification du contenu de la page ; affichage immédiat du texte, du nom de l'auteur et d'un horodatage local au format `jj/MM/aaaa HH:mm:ss` (écart < 1 min).
- **REQ-002 (`AC-2`)** : refus de tout commentaire vide ou composé uniquement d'espaces, tabulations ou sauts de ligne ; message exact `Les commentaires vides ne sont pas autorisés` près du champ ; aucun commentaire ajouté.
- **REQ-003 (`AC-3`)** : acceptation et affichage intégral sans troncature d'un commentaire de exactement `2 000` unités UTF-16 après normalisation des fins de ligne en LF (`\r\n` et `\r` → `\n`).
- **REQ-004 (`AC-4`)** : blocage d'un commentaire dépassant `2 000` unités UTF-16 (ex. `2 001`), message exact `Commentaire : 2000 caractères maximum.` près du champ, conservation du texte saisi dans le champ.
- **REQ-005 (`AC-5`)** : en cas d'erreur du service d'enregistrement, message exact `le service d'enregistrement des commentaires est indisponible` près du champ, conservation du texte saisi dans le champ, aucun commentaire affiché y compris après rechargement de la page.

**Hors périmètre strict** : ne pas implémenter de réponses en fil, de commentaires sur sélection de texte, de mentions `@`, d'assignation, de résolution, de notifications, de temps réel ni de panneau Scénarios (`[Simulation]`).

## 4. Contraintes techniques du dépôt `produit/`

- Suivre la section « Où ajouter une fonctionnalité » de `produit/README.md` :
  - Migration SQL additive (`migrations/005_create_comments.sql`), sans jamais modifier `001` à `004`.
  - Requêtes SQL paramétrées uniquement (`sql(texte, params)`).
  - Validation pure dans `src/shared/validation.ts` (règle LF + unités UTF-16 identique front/back ; pas de divergence avec `char_length` SQL).
  - Aucune nouvelle dépendance npm ; TypeScript strict ; `cache-control: no-store` sur les réponses JSON.
  - Rendu DOM sûr uniquement via `textContent` / `el()` (aucun `innerHTML` sur du texte utilisateur).
  - Ne pas ajouter d'attribut `maxlength` qui empêcherait de tester `AC-4` (sauf décision contraire du PO sur `OQ-07`).
  - Réutiliser uniquement les variables CSS et classes de `produit/public/style.css` (pas de couleur ni police inventée).
  - Vérifier le routage Vercel dans `api/` si le déploiement Vercel est dans le périmètre.

## 5. Vérifications attendues avant de livrer

1. Écrire des tests dans `produit/tests/comments.test.ts` couvrant `AC-1` à `AC-5` (dont normalisation `CRLF → LF`, 2 000 vs 2 001 unités UTF-16, paires de substitution UTF-16, commentaires vides, erreur de service, immutabilité du contenu de la page).
2. Exécuter `npm run typecheck` et `npm test` dans `produit/` et vérifier 0 erreur.
3. Ne modifier aucun fichier dans `design-output/AS2-87/` (sauf demande explicite).
4. Rendre un compte rendu de traçabilité reliant chaque `REQ-001`..`REQ-005` aux fichiers modifiés et aux tests qui le prouvent, sans estimation.
