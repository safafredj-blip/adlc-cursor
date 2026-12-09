# Brief de design — AS2-87 · Gestion des commentaires (AS2-134)

> **Statut du dossier** : `review_required` (Sponsor : `not_yet_validated` · Utilisateurs : `not_yet_validated`)  
> **Mode de production** : Production, déclenchée par le GO du PO cité ci-dessous.  
> **Portée pédagogique** : La story `AS2-134` est explicitement marquée **WORKSHOP-ONLY** (variante pédagogique d'`AS2-25` destinée à l'atelier Quality de l'AI Shift 2026 ; `AS2-25` reste la User Story de référence produit).  
> **Note sur les références** : Le dossier `.cursor/skills/prototyper-epic/references/` est absent du dépôt ; ce dossier applique le contrat de `.cursor/agents/epic-designer.md` et les règles de `.cursor/rules/proto-conventions.mdc` et `.cursor/rules/us-redaction.mdc`.

---

## 1. Sources Jira lues (lecture seule)

- **Instance Jira** : `https://one-atlas-jghm.atlassian.net` · Projet `AS2` (*Ai Shift 2026*)
- **Requête JQL exécutée** : `project = AS2 AND parent = AS2-87 AND (assignee = currentUser() OR reporter = currentUser()) AND labels = prete`
- **Utilisateur courant Jira** : Safa FREDJ (`712020:8f4c297d-60d9-43cf-9ec3-7356b9b2c62b`)

### Epic parente
- **Clé** : `AS2-87`
- **Type** : Epic
- **Titre** : Gestion des commentaires - Safa FREDJ
- **Statut** : En cours · **Priorité** : High
- **Rapporteur** : Safa FREDJ · **Assignée** : Safa FREDJ
- **Étiquettes** : `ai-shift-j4`, `collaboration`, `copie-AS2-3`, `post-MVP`, `prete`, `voix-client`
- **Objectif de l'epic** : Permettre aux membres d'un espace de commenter une page ou un passage précis du texte sans modifier le contenu, de citer un collègue et de lui assigner un commentaire, puis de retrouver dans un centre de notifications tous les commentaires qui leur sont assignés.

### Story retenue (1 story, étiquette `prete`)
- **Clé** : `AS2-134`
- **Type** : Story
- **Titre** : `[J4 - Safa FREDJ] Publier un commentaire sur une page`
- **Statut** : En cours · **Priorité** : Critique
- **Rapporteur** : Ismael TRAORE · **Assignée** : Safa FREDJ
- **Étiquettes** : `Demo_Ismael`, `ai-shift-j4`, `prete`
- **Lien Jira** : clone `AS2-46` (*US-01b · Publier un commentaire sur une page -Ismael Demo Atelier 4*)

---

## 2. Contrôle d'entrée de AS2-134

### Récit (repris mot pour mot)
> En tant qu'utilisateur disposant du droit d'édition sur une page partagée,  
> Je veux laisser un commentaire sur la page sans modifier son contenu,  
> Afin de faire mon retour sans modifier le texte de la page.

### Persona relevé
- Utilisateur disposant du droit d'édition sur une page partagée (illustré dans les critères par **Hugo**, relecteur connecté disposant du droit d'édition sur la page `"Plan de lancement"`).

### Critères d'acceptation (repris mot pour mot)

```gherkin
Feature: Publier un commentaire sur une page

Scenario: AC-1 · Un relecteur publie un commentaire
Given Hugo est connecté, dispose du droit d'édition sur la page "Plan de lancement" et le panneau latéral ne contient aucun commentaire
When Hugo saisit "Merci de vérifier le planning" dans le champ de saisie et clique sur "Publier"
Then, sans recharger la page, le panneau affiche exactement un commentaire contenant ce texte, le nom "Hugo" et un horodatage au format jj/MM/aaaa HH:mm:ss correspondant à l'heure de la publication, dans le fuseau du navigateur de Hugo, avec un écart inférieur à une minute, et le texte de la page est identique à celui d'avant la publication

Scenario: AC-2 · Un commentaire sans texte visible est refusé
Given Hugo a ouvert le champ de saisie sur la page "Plan de lancement" et le champ contient zéro caractère ou uniquement des espaces, tabulations ou sauts de ligne
When Hugo clique sur "Publier"
Then aucun commentaire n'est ajouté au panneau et le message "Les commentaires vides ne sont pas autorisés" s'affiche près du champ

Scenario: AC-3 · Un commentaire à la limite de longueur est publié
Given Hugo a saisi un commentaire comptant exactement 2 000 unités UTF-16, les fins de ligne étant normalisées en LF avant le comptage
When Hugo clique sur "Publier"
Then le commentaire est publié et le panneau l'affiche en entier, sans troncature

Scenario: AC-4 · Un commentaire au-delà de la limite est bloqué
Given Hugo a saisi un commentaire comptant 2 001 unités UTF-16, selon la même règle de comptage
When Hugo clique sur "Publier"
Then aucun commentaire n'est ajouté, le message « Commentaire : 2000 caractères maximum. » s'affiche près du champ et le texte saisi reste dans le champ

Scenario: AC-5 · L'échec d'enregistrement ne perd pas le texte
Given Hugo a saisi "Merci de vérifier le planning" et le service d'enregistrement des commentaires renvoie une erreur à toute demande de publication
When Hugo clique sur "Publier"
Then le message "le service d'enregistrement des commentaires est indisponible" s'affiche près du champ, le texte reste dans le champ et aucun commentaire n'apparaît dans le panneau, y compris après rechargement de la page
```

### Périmètre et règles relevés dans AS2-134
- **Inclus** : création et publication d'un commentaire sur une page partagée par un utilisateur disposant du droit d'édition.
- **Règle de longueur (DEC-001, portée WORKSHOP-ONLY)** : limite de **2 000 unités UTF-16**, après normalisation des fins de ligne en LF (`\r\n` et `\r` → `\n`) avant le comptage. Approbateur dans la story : Ismaël TRAORE. Ne modifie pas les exigences produit de référence (`AS2-25`).
- **Exclus / renvoyés ailleurs** :
  - Publication par un utilisateur en lecture seule : couverte par `AS2-45` (`US-08`, `AC-1`).
  - Autres fonctionnalités de gestion des commentaires (ancrage sur un passage précis, réponses en fil, résolution, mentions `@`, assignation, centre de notifications, temps réel multi-utilisateurs, édition/suppression de commentaire) : hors périmètre d'`AS2-134`.
- **Précondition fonctionnelle signalée dans la story** : la disponibilité d'une identité utilisateur et des droits d'accès constitue une précondition fonctionnelle dont l'implémentation effective reste à vérifier.

### Manques relevés au contrôle d'entrée
- La section **« Écrans, données et états »** est absente de la description de `AS2-134` : emplacement exact du panneau latéral, comportement d'ouverture/fermeture, libellé d'état vide, compteur de caractères, ordre de tri, comportement après succès/échec, état de chargement et comportement sur page en corbeille ne sont pas spécifiés. Ces points sont traités comme hypothèses (`HYP-01` à `HYP-07`) et questions ouvertes (`OQ-01` à `OQ-10`).

---

## 3. Décisions du PO

- **GO du PO (cité mot pour mot)** : `« GO prototype AS2-87 AS2-134 »`
- **Dérogation du PO** : aucune (non requise : l'epic `AS2-87` a pour rapporteur et assignée Safa FREDJ, utilisateur courant).
- **Décisions du PO dans le chat sur les questions ouvertes** : **aucune**. Les questions `OQ-01` à `OQ-10` restent toutes **OUVERTES** et les hypothèses `HYP-01` à `HYP-07` restent **NON VALIDÉES**.
- **Décision pédagogique inscrite dans la story** : `DEC-001` — limite de 2 000 unités UTF-16 retenue pour la démonstration (approbateur : Ismaël TRAORE, portée : `WORKSHOP-ONLY`).

---

## 4. Exigences (REQ)

| ID | Origine | Exigence |
|----|---------|----------|
| **REQ-001** | `AS2-134` · `AC-1` | Permettre à un utilisateur connecté disposant du droit d'édition sur une page de publier un commentaire via le champ de saisie et le bouton « Publier », sans recharger la page et sans modifier le contenu de la page : le panneau latéral affiche immédiatement le commentaire avec son texte exact, le nom de l'auteur (« Hugo ») et l'horodatage de publication au format `jj/MM/aaaa HH:mm:ss` dans le fuseau horaire du navigateur (écart inférieur à 1 minute). |
| **REQ-002** | `AS2-134` · `AC-2` | Refuser la publication d'un commentaire ne contenant aucun texte visible (zéro caractère ou uniquement espaces, tabulations ou sauts de ligne) : aucun commentaire n'est ajouté au panneau et le message exact `Les commentaires vides ne sont pas autorisés` s'affiche près du champ. |
| **REQ-003** | `AS2-134` · `AC-3` | Autoriser la publication d'un commentaire comptant exactement 2 000 unités UTF-16 après normalisation des fins de ligne en LF (`\r\n` et `\r` → `\n`) et l'afficher en entier dans le panneau latéral, sans aucune troncature. |
| **REQ-004** | `AS2-134` · `AC-4` | Bloquer la publication d'un commentaire dépassant 2 000 unités UTF-16 (ex. 2 001 unités UTF-16 après normalisation LF) : aucun commentaire n'est ajouté au panneau, le message exact `Commentaire : 2000 caractères maximum.` s'affiche près du champ et le texte saisi reste intact dans le champ. |
| **REQ-005** | `AS2-134` · `AC-5` | En cas d'erreur renvoyée par le service d'enregistrement des commentaires, afficher le message exact `le service d'enregistrement des commentaires est indisponible` près du champ, conserver le texte saisi dans le champ et n'ajouter aucun commentaire au panneau, y compris après rechargement de la page. |

---

## 5. Parcours utilisateur et états

### Parcours principal (`AS2-134`)
1. **Entrée sur la page** : Hugo consulte la page `"Plan de lancement"` (session simulée `HYP-01`). Le contenu de la page s'affiche dans `.scroller > article.page`, identique au produit existant.
2. **Accès au panneau latéral des commentaires** : depuis la `.topbar`, un bouton « Commentaires » ouvre/ferme le panneau latéral à droite (`HYP-02`). À l'ouverture sur `"Plan de lancement"`, le panneau est dans son **état vide** (0 commentaire).
3. **Saisie du commentaire** : Hugo saisit un texte dans le champ `<textarea>` (sans attribut `maxlength`, `HYP-04`) situé dans le panneau latéral.
4. **Validation et publication** : Hugo clique sur le bouton `Publier`.
   - **Cas vide (`REQ-002`)** : le texte normalisé LF ne contient aucun caractère visible → blocage, affichage de `Les commentaires vides ne sont pas autorisés` près du champ, liste inchangée.
   - **Cas dépassement (`REQ-004`)** : le texte normalisé LF dépasse 2 000 unités UTF-16 → blocage, affichage de `Commentaire : 2000 caractères maximum.` près du champ, texte conservé dans le champ, liste inchangée.
   - **Cas erreur service (`REQ-005`)** : le service d'enregistrement échoue → affichage de `le service d'enregistrement des commentaires est indisponible` près du champ, texte conservé dans le champ, aucun commentaire ajouté ni persistant après rechargement.
   - **Cas nominal / limite exacte 2 000 (`REQ-001`, `REQ-003`)** : enregistrement réussi sans rechargement de la page → le commentaire s'affiche en entier (texte échappé, `white-space: pre-wrap`, `HYP-05`) avec le nom `"Hugo"` et l'horodatage local `jj/MM/aaaa HH:mm:ss`, le champ est vidé (`HYP-03`), et le contenu de la page reste strictement inchangé.

### États représentés dans le prototype

| État | Justifié par la story ? | Origine / Hypothèse | Comment l'atteindre dans le prototype |
|------|-------------------------|---------------------|---------------------------------------|
| **Vide** (0 commentaire) | Oui (`AC-1`) | `REQ-001`, `HYP-05` | État par défaut à l'ouverture de « Plan de lancement » ou après clic sur « Réinitialiser » (`ACT-018`). |
| **Nominal** (commentaire publié) | Oui (`AC-1`) | `REQ-001`, `HYP-03`, `HYP-05` | Saisir un texte (ou cliquer `[Simulation] AC-1 · Pré-remplir nominal`, `ACT-010`) puis cliquer « Publier » (`ACT-003`). |
| **Erreur — commentaire vide** | Oui (`AC-2`) | `REQ-002` | Laisser vide ou cliquer `[Simulation] AC-2 · Pré-remplir vide` (`ACT-011`), puis cliquer « Publier » (`ACT-003`). |
| **Limite exacte — 2 000 unités UTF-16** | Oui (`AC-3`) | `REQ-003`, `HYP-04`, `HYP-05` | Cliquer `[Simulation] AC-3 · Pré-remplir 2 000 UTF-16` (`ACT-012`), puis cliquer « Publier » (`ACT-003`). |
| **Erreur — dépassement 2 001 unités UTF-16** | Oui (`AC-4`) | `REQ-004`, `HYP-04` | Cliquer `[Simulation] AC-4 · Pré-remplir 2 001 UTF-16` (`ACT-013`), puis cliquer « Publier » (`ACT-003`). |
| **Erreur — service indisponible** | Oui (`AC-5`) | `REQ-005` | Activer `[Simulation] AC-5 · Service indisponible` (`ACT-014`), saisir un texte, cliquer « Publier » (`ACT-003`), puis vérifier avec `[Simulation] Recharger la page` (`ACT-015`). |
| **Page dans la corbeille (lecture seule)** | Non (cohérence produit) | `HYP-07` / `OQ-10` | Cliquer `[Simulation] Page dans la corbeille` (`ACT-016`) ou ouvrir la page fictive dans la corbeille. |
| **Droits insuffisants** | Non (écart produit) | `OQ-02` | Basculer `[Simulation] Droits insuffisants` (`ACT-017`) dans le panneau Scénarios. |
| **Chargement** | Non (absent de la story) | `HYP-06` / `OQ-09` | Non représenté, conformément à `HYP-06` (question ouverte `OQ-09`). |

---

## 6. Carte de réutilisation par rapport au produit existant (`produit/`)

### 6.1 Ce que le prototype réutilise directement

| Élément réutilisé | Fichier source dans `produit/` | Usage dans le prototype |
|-------------------|-------------------------------|-------------------------|
| Feuille de style complète, tokens `:root` (`--text`, `--text-soft`, `--text-faint`, `--placeholder`, `--sidebar`, `--sidebar-text`, `--hover`, `--active`, `--border`, `--shadow`, `--accent`, `--danger`, `--code-bg`, `--callout-bg`, `--font`, `--mono`, `--page-width`) | `produit/public/style.css` | Copié intégralement en tête de `prototype/assets/styles.css` (aucune couleur ni police inventée). |
| Structure `.layout`, `.sidebar`, `.main`, `.topbar`, `.breadcrumb`, `.save-status`, `.scroller`, `.page`, `.page-header`, `.page-title`, `.trash-banner`, `#toast` | `produit/public/index.html`, `produit/public/style.css`, `produit/src/client/app.ts` | Mise en page exacte du produit. |
| Barre latérale (`.workspace`, `.nav-group`, `.nav-item`, `.section-title`, `.tree`, `.tree-row`, `.tree-toggle`, `.page-icon`) | `produit/src/client/sidebar.ts` | Navigation fidèle entre les pages fictives (`Plan de lancement`, `Bienvenue`, `Raccourcis clavier`). |
| Rendu des blocs (`.block`, `.block-heading_2`, `.block-paragraph`, `.block-bulleted_list`, `.block-todo`, `.block-callout`, `.block-toggle`, `.block-quote`, `.block-divider`, `.block-code`) | `produit/src/client/editor.ts`, `produit/public/style.css` | Affichage fidèle du contenu des pages, notamment `"Plan de lancement"` issue de `migrations/002_seed_example_page.sql` et `003_page_tree_icon_cover_trash.sql`. |
| Modales de recherche rapide (`Ctrl/⌘ + K`) et de corbeille (`.modal-backdrop`, `.modal`, `.search`, `.trash`) | `produit/src/client/modals.ts`, `produit/public/style.css` | Accès aux pages et à une page mise en corbeille pour illustrer `HYP-07`. |
| Boutons et icônes SVG Lucide (`search`, `plus`, `chevronRight`, `trash`, `template`, `file`, `x`, `menu`, `alert`, `restore`, `check`) | `produit/src/client/icons.ts`, `produit/src/client/dom.ts` | Mêmes tracés SVG Lucide (sans URL distante ni namespace `http` littéral dans le prototype). |
| Modèle `Page`, `PageSummary`, `Block` et convention de message d'erreur `cleanText` (`${label} : ${max} caractères maximum.`) | `produit/src/shared/types.d.ts`, `produit/src/shared/validation.ts` | Cohérence structurelle des pages et cohérence exacte avec le message d'`AC-4` (`Commentaire : 2000 caractères maximum.`). |

### 6.2 Ce qui est nouveau

| Nouveauté | Emplacement dans le prototype | Lien exigence / hypothèse |
|-----------|-------------------------------|---------------------------|
| Bouton d'ouverture/fermeture du panneau Commentaires dans `.topbar` avec compteur | `prototype/assets/app.js`, `styles.css` (section Ajouts) | `HYP-02`, `OQ-05` |
| Panneau latéral droit `.comments-panel` (en-tête, liste chronologique, état vide, cartes de commentaire avec auteur, horodatage `jj/MM/aaaa HH:mm:ss` et texte complet `pre-wrap`) | `prototype/assets/app.js`, `styles.css` (section Ajouts) | `REQ-001`, `REQ-003`, `HYP-02`, `HYP-05` |
| Formulaire de saisie de commentaire (`<textarea>` sans `maxlength`, compteur UTF-16 normalisé LF, zone d'erreur adjacente `role="alert"`, bouton `Publier`) | `prototype/assets/app.js`, `styles.css` (section Ajouts) | `REQ-001` à `REQ-005`, `HYP-03`, `HYP-04` |
| Règles pures de normalisation LF, comptage d'unités UTF-16 et validation des commentaires | `prototype/assets/app.js` | `REQ-002`, `REQ-003`, `REQ-004` |
| Formatage local `jj/MM/aaaa HH:mm:ss` dans le fuseau du navigateur | `prototype/assets/app.js` | `REQ-001` |
| Icône Lucide `messageSquare` (bulle de commentaire) absente de `produit/src/client/icons.ts` | `prototype/assets/app.js` | `HYP-02` |
| Panneau « Scénarios » (`[Simulation]`) + bouton « Réinitialiser » (artefact de démonstration/QA uniquement, hors produit final) | `prototype/assets/app.js`, `styles.css` (section Ajouts) | Prototypage & QA (`AC-1` à `AC-5`, `HYP-01`, `HYP-07`, `OQ-02`) |

### 6.3 Ce que le produit existant (`produit/`) ne sait PAS faire (écarts bloquants pour l'implémentation)

1. **Aucun compte utilisateur ni authentification** : `produit/README.md` indique explicitement « Elle ne gère ni commentaires ni comptes utilisateurs » et « L'application n'utilise aucune clé et ne stocke aucune donnée personnelle ». Aucune table `users`, aucune session, aucun en-tête d'identité n'existent. → **`OQ-01` [BLOQUANTE]**
2. **Aucun partage de page ni gestion de droits** : le produit ne connaît ni « page partagée », ni rôle « édition » vs « lecture seule », ni contrôle d'accès par page. → **`OQ-02` [BLOQUANTE]**
3. **Aucune persistance ni API de commentaires** : la base Postgres/PGlite ne contient que la table `pages` (`migrations/001` à `004`). `src/server/handler.ts` et `api/pages/` ne routent que `/api/pages` et `/api/pages/:id`. Aucune table `comments`, aucun module `src/server/comments.ts`, aucune validation de commentaire dans `src/shared/validation.ts` n'existent. → **`OQ-03` [BLOQUANTE]**

---

## 7. Hypothèses non validées (HYP-01 à HYP-07)

Toutes les hypothèses ci-dessous sont **non validées par le PO** à l'issue du passage en production et restent à arbitrer :

| ID | Hypothèse appliquée dans le prototype | Statut | Question ouverte liée |
|----|---------------------------------------|--------|-----------------------|
| **HYP-01** | Session utilisateur simulée en tant que **Hugo** disposant du droit d'édition sur la page `"Plan de lancement"`. | Non validée | `OQ-01`, `OQ-02` |
| **HYP-02** | Panneau latéral des commentaires positionné à droite de la zone de page et ouvert/fermé via un bouton dans la `.topbar` (ouvert par défaut à l'arrivée sur `"Plan de lancement"`). | Non validée | `OQ-05` |
| **HYP-03** | Après publication réussie, le champ de saisie est vidé et tout message d'erreur précédent est effacé ; en cas d'erreur (`AC-2`, `AC-4`, `AC-5`), la saisie est conservée dans le champ. | Non validée | `OQ-06` |
| **HYP-04** | Aucun attribut HTML `maxlength` sur le `<textarea>` afin de permettre la saisie de 2 001 unités UTF-16 et rendre `AC-4` testable ; affichage d'un compteur informatif `N / 2 000` (normalisé LF). | Non validée | `OQ-07` |
| **HYP-05** | Rendu en texte brut échappé avec préservation des sauts de ligne (`white-space: pre-wrap`), ordre chronologique (du plus ancien au plus récent), et message d'état vide « Aucun commentaire pour l'instant. ». | Non validée | `OQ-08` |
| **HYP-06** | Aucun état de chargement asynchrone représenté (non demandé dans les critères `AC-1` à `AC-5`). | Non validée | `OQ-09` |
| **HYP-07** | Sur une page placée dans la corbeille (`trashedAt !== null`), application du comportement `readOnly` du produit existant : bandeau `.trash-banner` et désactivation de la saisie de nouveaux commentaires. | Non validée | `OQ-10` |

---

## 8. Questions ouvertes (OQ-01 à OQ-10)

Toutes les questions ci-dessous restent **OUVERTES** (aucune n'a été tranchée par le PO).

| ID | Criticité | Question ouverte | Impact / Lien |
|----|-----------|------------------|---------------|
| **OQ-01** | **BLOQUANTE** (implémentation) | Le produit `produit/` n'a aucun compte utilisateur ni authentification. Comment l'identité de l'auteur d'un commentaire (« Hugo » dans `AC-1`) doit-elle être obtenue, transmise et vérifiée côté serveur ? | `REQ-001`, `HYP-01` |
| **OQ-02** | **BLOQUANTE** (implémentation) | Le produit `produit/` n'a ni partage ni modèle de droits (édition / lecture seule / aucun accès). Quelles règles de droits appliquer sur la publication de commentaires (lien avec `AS2-45` / `US-08`) et quel comportement afficher en cas de droits insuffisants ? | `REQ-001`, `HYP-01` |
| **OQ-03** | **BLOQUANTE** (implémentation) | Quel contrat de persistance et d'API retenir (`migrations/005_…`, endpoints `/api/pages/:id/comments`, codes HTTP pour 400/403/404/503, horodatage généré côté serveur en UTC puis affiché dans le fuseau du navigateur) ? | `REQ-001` à `REQ-005` |
| **OQ-04** | **BLOQUANTE** (portée produit) | `AS2-134` et `DEC-001` (limite 2 000 unités UTF-16) portent la mention `WORKSHOP-ONLY` et indiquent que `AS2-25` reste la référence produit. Quelle spécification et quelle limite font foi pour l'implémentation en production ? | `REQ-003`, `REQ-004`, `DEC-001` |
| **OQ-05** | Non bloquante (UX) | Valider la position du panneau latéral (à droite), son point d'entrée dans `.topbar`, son état initial (ouvert ou fermé par défaut) et son affichage sur écran étroit (`<= 760px`). | `HYP-02` |
| **OQ-06** | Non bloquante (UX) | Confirmer le comportement du champ après succès (vidé) et après refus `AC-2` (espaces/sauts de ligne conservés ou vidés), ainsi que la prise en charge éventuelle d'un raccourci clavier (ex. `Ctrl/⌘ + Entrée`). | `HYP-03`, `REQ-002` |
| **OQ-07** | Non bloquante (UX / QA) | Confirmer l'absence de `maxlength` (pour tester `AC-4`) et la présence ou non d'un compteur de caractères `N / 2 000` près du champ. | `HYP-04`, `REQ-003`, `REQ-004` |
| **OQ-08** | Non bloquante (UX / Données) | Confirmer le rendu texte brut (`pre-wrap`), l'ordre de tri des commentaires (chronologique croissant ou décroissant), la conservation éventuelle des espaces en début/fin de texte non vide, et le libellé d'état vide du panneau. | `HYP-05`, `REQ-001`, `REQ-003` |
| **OQ-09** | Non bloquante (États) | Faut-il ajouter un état de chargement pendant l'appel au service d'enregistrement (désactivation du bouton `Publier`, protection anti-double-soumission) ? | `HYP-06`, `REQ-005` |
| **OQ-10** | Non bloquante (Cycle de vie) | Sur une page dans la corbeille, confirmer la désactivation de la publication de commentaires (cohérence `readOnly`) ; lors d'une suppression définitive, confirmer le sort des commentaires (`ON DELETE CASCADE`, question également notée dans `AS2-87`). | `HYP-07` |
