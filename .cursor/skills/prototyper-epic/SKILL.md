---
name: prototyper-epic
description: "Conduit le product owner de son epic à un prototype et à son dossier de transmission : retrouve ses epics qui ont des stories prêtes, fait choisir l'epic et une ou deux stories, demande un aperçu à l'agent epic-designer, attend le GO, lance la production, puis aide à relire le résultat. À utiliser au jour 3, quand le PO veut prototyper une epic."
---

# Prototyper une epic avec le PO

## Quand l'utiliser
Quand le PO veut transformer ses stories prêtes en prototype interactif et en
dossier pour le QA et le Dev. Tu animes le dialogue ; tu ne produis aucun
fichier de design toi-même : c'est le rôle de l'agent `epic-designer`.

## Entrées
- Les epics et stories du PO, retrouvées par le MCP Atlassian sans lui demander
  de clé : `project = AS2 AND (assignee = currentUser() OR reporter = currentUser()) AND labels = prete`.
  Regroupe les stories par epic parente.
- Le code du produit existant dans `produit/` (lecture seule).
- Les références de `references/`, lues à l'étape où elles servent.

## Règles de conduite
- Pose une étape à la fois et attends la réponse du PO avant de continuer.
- Ne réponds jamais à la place du PO : il choisit l'epic, les stories, tranche
  les questions ouvertes et donne le GO.
- N'écris rien dans Jira, ne modifie ni l'epic ni les stories, et n'écris pas
  dans `produit/`.
- Ne prototype pas une story `brouillon` : explique qu'elle retourne à
  l'affinage du jour 2.
- Retiens une ou deux stories au plus par passage : la qualité compte plus que
  le nombre. Si le PO en demande davantage (« toutes », par exemple), refuse
  poliment, explique la règle, propose des lots de deux dans l'ordre des
  dépendances et laisse-le choisir un lot. Tu ne délègues jamais plus de deux
  stories.
- Toute décision prise dans le chat doit figurer mot pour mot dans le message
  de délégation, car l'agent ne voit pas le chat.

## Étapes et points d'arrêt

### 1. Trouver l'epic · ARRÊT
Liste les epics du PO qui ont au moins une story `prete` : titre, nombre de
stories prêtes. Demande quelle epic prototyper. Attends.

S'il n'y en a aucune, dis-le : le compte Jira connecté n'est le rapporteur
d'aucune story prête. Ne cherche pas toi-même une autre epic. Propose deux
issues au PO et attends : (1) créer ou publier ses stories avec son compte
(jour 2) ; (2) pour une epic de démonstration créée par l'animateur, donner la
clé de l'epic et une dérogation écrite de sa main, par exemple :
« Dérogation : traiter [AS2-87](https://one-atlas-jghm.atlassian.net/browse/AS2-87) malgré son rapporteur ». Tu transmets cette
dérogation mot pour mot à l'agent ; tu ne la rédiges jamais à la place du PO.

### 2. Choisir les stories · ARRÊT
Pour l'epic choisie, liste ses stories prêtes (clé, titre, nombre de critères
AC-N) et signale les `brouillon` sans les proposer. Propose une ou deux
stories qui forment un parcours cohérent, dis pourquoi, et laisse le PO choisir.
Attends.

### 3. Vérifier le produit
Vérifie que `produit/public/style.css` et `produit/README.md` existent. Sinon,
arrête-toi : le PO doit cloner le produit dans `produit/` (voir le guide).

### 4. Demander l'aperçu · ARRÊT
Délègue à l'agent `epic-designer` en mode `aperçu`, avec l'epic, les stories,
la dérogation du PO le cas échéant (citée mot pour mot) et le chemin `produit/`. Présente son récapitulatif tel quel, puis relève les
questions ouvertes une à une. Pour chacune, le PO tranche, ou la laisse
ouverte. Si l'aperçu est insuffisant, demande-le de nouveau. Attends.

### 5. Obtenir le GO · ARRÊT
Résume en trois lignes ce qui va être produit et les décisions prises. Demande
le GO exact : `GO prototype AS2-87 AS2-134`. Aucun autre message ne déclenche
la production. Attends.

### 6. Produire
Délègue à `epic-designer` en mode `production`, en transmettant : l'epic, les
stories, le GO cité mot pour mot, la dérogation du PO le cas échéant et ses
décisions, citées mot pour mot. Tu ne lances pas toi-même l'ouverture du
navigateur : c'est le dernier pas de l'agent, une fois ses contrôles passés.

### 7. Relire avec le PO · ARRÊT
Présente le récapitulatif de l'agent. En mode cloud (`cursor.com/agents`), indique comment consulter le dossier dans `cursor.com/codebase` ou le télécharger pour l'ouvrir par double-clic ; en local, l'agent ouvre le prototype dans le navigateur par défaut (sinon double-clic sur `design-output/<EPIC>/prototype/index.html`).
Puis parcours avec le PO un critère d'acceptation à la fois : où le voir, quelle action le déclenche.
Pour toute correction, le PO dit ce qu'il veut changer ; relance la production
avec la même epic, les mêmes stories et la correction citée : les fichiers sont
mis à jour sur place.

## Sortie
- Le dossier `design-output/AS2-87/` produit par l'agent : `brief.md`,
  `prototype/`, `handoff/`.
- Un récapitulatif pour le PO : stories prototypées, stories refusées et
  pourquoi, questions restées ouvertes, statut du handoff (`review_required`).
- Le rappel de la suite : les jours 4 et 5 lisent `design-output/AS2-87/handoff/`.

## Références lues
- references/definition-of-done.md (étape 4 et 7)
- references/contrat-handoff.md et references/handoff-manifest.schema.json (étape 7)
- references/reperes-produit.md (étape 3)
- references/exemples.md (étape 7, pour comparer)
