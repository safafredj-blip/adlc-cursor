# Matrice de traçabilité — AS2-87 / AS2-134

> **Statut du handoff** : `review_required` (Sponsor : `not_yet_validated` · Utilisateurs : `not_yet_validated`).  
> **Chaîne couverte** : Epic Jira → User Story → Critères AC-N → Exigences REQ-NNN → Prototype (états & `data-act`) → Fichiers cibles dans `produit/` → Hypothèses & Questions ouvertes.

---

## 1. Traçabilité de bout en bout

| Epic | Story | AC | REQ | États prototype | Actions prototype (`data-act`) | Fichiers cibles `produit/` (à créer / modifier au jour 5) | Hypothèses / Questions ouvertes |
|------|-------|----|-----|-----------------|--------------------------------|-----------------------------------------------------------|----------------------------------|
| `AS2-87` | `AS2-134` | `AC-1` | `REQ-001` | `empty`, `nominal` | `ACT-001`, `ACT-002`, `ACT-003`, `ACT-004`, `ACT-010`, `ACT-018` | `migrations/005_create_comments.sql` (nouveau), `src/shared/types.d.ts`, `src/server/comments.ts` (nouveau), `src/server/handler.ts`, `src/client/api.ts`, `src/client/app.ts`, `src/client/comments.ts` (nouveau), `src/client/icons.ts`, `public/style.css` | `HYP-01`, `HYP-02`, `HYP-03`, `HYP-05`, `OQ-01` [B], `OQ-02` [B], `OQ-03` [B], `OQ-05`, `OQ-06`, `OQ-08` |
| `AS2-87` | `AS2-134` | `AC-2` | `REQ-002` | `error_empty` | `ACT-003`, `ACT-004`, `ACT-011` | `src/shared/validation.ts`, `src/server/comments.ts`, `src/client/comments.ts`, `tests/comments.test.ts` (nouveau) | `HYP-03`, `OQ-06` |
| `AS2-87` | `AS2-134` | `AC-3` | `REQ-003` | `limit_2000` | `ACT-003`, `ACT-004`, `ACT-012` | `src/shared/validation.ts`, `src/server/comments.ts`, `src/client/comments.ts`, `public/style.css`, `tests/comments.test.ts` | `DEC-001` (`WORKSHOP-ONLY`), `HYP-04`, `HYP-05`, `OQ-04` [B], `OQ-07`, `OQ-08` |
| `AS2-87` | `AS2-134` | `AC-4` | `REQ-004` | `error_overflow` | `ACT-003`, `ACT-004`, `ACT-013` | `src/shared/validation.ts`, `src/server/comments.ts`, `src/client/comments.ts`, `tests/comments.test.ts` | `DEC-001` (`WORKSHOP-ONLY`), `HYP-03`, `HYP-04`, `OQ-04` [B], `OQ-07` |
| `AS2-87` | `AS2-134` | `AC-5` | `REQ-005` | `error_service` | `ACT-003`, `ACT-004`, `ACT-014`, `ACT-015` | `src/server/handler.ts`, `src/server/comments.ts`, `src/client/api.ts`, `src/client/comments.ts`, `tests/comments.test.ts` | `HYP-03`, `HYP-06`, `OQ-03` [B], `OQ-09` |
| `AS2-87` | `AS2-134` | *(cohérence produit)* | — | `trashed_readonly` | `ACT-007`, `ACT-016`, `ACT-020` | `src/server/comments.ts`, `src/client/app.ts`, `src/client/comments.ts`, `migrations/005_create_comments.sql` | `HYP-07`, `OQ-10` |
| `AS2-87` | `AS2-134` | *(écart produit)* | — | `insufficient_rights` | `ACT-017` | Module d'auth/droits (inexistant dans `produit/`) | `HYP-01`, `OQ-01` [B], `OQ-02` [B] |

*[B] = Question ouverte bloquante pour l'implémentation.*

---

## 2. Registre complet des actions du prototype (`data-act`)

| ID | Sélecteur DOM | Type | Libellé / Rôle | Origine |
|----|---------------|------|----------------|---------|
| `ACT-001` | `[data-act="ACT-001"]` | `button` | Ouvrir / fermer le panneau latéral Commentaires (`.topbar`) + compteur | `HYP-02`, `OQ-05` |
| `ACT-002` | `[data-act="ACT-002"]` | `button` | Fermer le panneau latéral des commentaires (`×`) | `HYP-02` |
| `ACT-003` | `[data-act="ACT-003"]` | `button[type="submit"]` | `Publier` — soumet le commentaire | `REQ-001`..`REQ-005` |
| `ACT-004` | `[data-act="ACT-004"]` | `textarea#comment-input` | Saisie du texte du commentaire (sans `maxlength`) | `REQ-001`..`REQ-005`, `HYP-04` |
| `ACT-005` | `[data-act="ACT-005"]` | `button` | Ouvrir/fermer la barre latérale sur mobile | Réutilisé `produit/` |
| `ACT-006` | `[data-act="ACT-006"]` | `button` | Ouvrir la modale « Recherche » (`Ctrl K`) | Réutilisé `produit/` |
| `ACT-007` | `[data-act="ACT-007"]` | `button` | Ouvrir la modale « Corbeille » | Réutilisé `produit/`, `HYP-07` |
| `ACT-008` | `[data-act="ACT-008"]` | `a` / `button` | Ouvrir une page (arborescence, fil d'Ariane, recherche, corbeille) | Réutilisé `produit/` |
| `ACT-009` | `[data-act="ACT-009"]` | `button` | Déplier / replier une page dans l'arborescence | Réutilisé `produit/` |
| `ACT-010` | `[data-act="ACT-010"]` | `button` | `[Simulation] AC-1 · Pré-remplir nominal` | `REQ-001` |
| `ACT-011` | `[data-act="ACT-011"]` | `button` | `[Simulation] AC-2 · Pré-remplir vide` | `REQ-002` |
| `ACT-012` | `[data-act="ACT-012"]` | `button` | `[Simulation] AC-3 · Pré-remplir 2 000 UTF-16` | `REQ-003` |
| `ACT-013` | `[data-act="ACT-013"]` | `button` | `[Simulation] AC-4 · Pré-remplir 2 001 UTF-16` | `REQ-004` |
| `ACT-014` | `[data-act="ACT-014"]` | `button` | `[Simulation] AC-5 · Simuler service indisponible` (bascule ON/OFF) | `REQ-005` |
| `ACT-015` | `[data-act="ACT-015"]` | `button` | `[Simulation] Recharger la page` (recharge depuis le store persisté) | `REQ-005` |
| `ACT-016` | `[data-act="ACT-016"]` | `button` | `[Simulation] Page en corbeille (HYP-07)` | `HYP-07`, `OQ-10` |
| `ACT-017` | `[data-act="ACT-017"]` | `button` | `[Simulation] Droits insuffisants (OQ-02)` (bascule ON/OFF) | `OQ-02` |
| `ACT-018` | `[data-act="ACT-018"]` | `button` | `Réinitialiser` — remet toutes les données fictives et simulations à zéro | Contrat prototype |
| `ACT-019` | `[data-act="ACT-019"]` | `button` | Afficher / Masquer les scénarios | Panneau Scénarios |
| `ACT-020` | `[data-act="ACT-020"]` | `button` | `Restaurer la page` (bandeau `.trash-banner`) | Réutilisé `produit/`, `HYP-07` |
| `ACT-021` | `[data-act="ACT-021"]` | `input[type="search"]` | Filtrer les pages dans la modale Recherche | Réutilisé `produit/` |
| `ACT-022` | `[data-act="ACT-022"]` | `button` / `div` | Fermer la modale active | Réutilisé `produit/` |
