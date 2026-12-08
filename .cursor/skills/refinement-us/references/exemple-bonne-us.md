# Exemple annoté · une bonne US
# Epic de démonstration de l'animateur : « Gestion des commentaires »
# (produit de type Notion). Vous affinez une de vos propres epics.
# Les décisions marquées « PO » sont supposées prises pendant
# l'affinage : ne les recopiez pas pour votre epic.
# Les lignes « ▸ [...] » sont des annotations : elles ne vont pas dans Jira.

# US-04 · Assigner un commentaire à un membre de l'espace
  ▸ [Numéro validé au découpage, conservé ensuite : C8]

## Récit
En tant que responsable d'une page partagée
Je veux assigner un commentaire à un membre de l'espace
Afin de garantir que chaque remarque ait une personne chargée de la traiter
  ▸ [Persona précis, pas « l'utilisateur » : C2]

## Persona et besoin
- Persona : responsable d'une page, qui reçoit des commentaires de
  plusieurs relecteurs.
- Besoin : savoir qui doit traiter chaque remarque, pour qu'aucune
  ne reste sans suite.
- Source du besoin : epic « Gestion des commentaires », périmètre
  « Assigner un commentaire ».
  ▸ [Source citée : C2]

## Valeur et mesure
- Critère de réussite de l'epic visé : « 80 % des commentaires assignés
  résolus ou traités sous 3 jours ».
- Incrément de valeur autonome : sans notification ni temps réel,
  l'assigné retrouve sur la page les commentaires qui lui sont assignés.
- Indicateur de succès de la story : taux de résolution des commentaires assignés
- Cible : à préciser
  ▸ [Critère cité mot pour mot, un indicateur nommé, cible non inventée : C1, C7]

## Périmètre
- Inclus : assigner, réassigner, retirer l'assignation.
- Exclus : notification email ou push, échéance (hors périmètre de
  l'epic) ; centre de notifications (US-05).
  ▸ [Tranche verticale, exclusions de l'epic rappelées : C3]

## Règles et permissions
- Seul un membre ayant accès à la page peut être assigné (source : décision PO du 08/12).
- Un lecteur seul peut commenter mais pas assigner (source : décision PO du 08/12).
- Un commentaire n'a qu'un assigné à la fois (source : décision PO du 08/12).
  ▸ [Règles et droits écrits, sourcés et datés : C6, C7]

## Écrans, données et états (pour le prototype)
- Écrans ou zones : fil de commentaire dans la marge de la page.
- Données affichées ou saisies : nom et avatar de l'assigné, date d'assignation.
- États : non assigné · assigné · fil résolu · aucun membre assignable.
  ▸ [États écrits : C6]

## Critères d'acceptation
```gherkin
Feature: Assigner un commentaire

  Scenario: AC-1 · Le responsable assigne un commentaire à un membre
    Given Léa, responsable de la page "Plan de lancement", voit un commentaire non assigné et Hugo a accès à la page
    When Léa assigne ce commentaire à Hugo
    Then le commentaire affiche Hugo comme assigné et Hugo le retrouve parmi ceux qui lui sont assignés

  Scenario: AC-2 · Le responsable réassigne un commentaire
    Given un commentaire de la page est assigné à Hugo
    When Léa l'assigne à Inès
    Then le commentaire affiche Inès comme seule assignée

  Scenario: AC-3 · Un membre sans accès à la page ne peut pas être assigné
    Given Marc n'a pas accès à la page "Plan de lancement"
    When Léa cherche Marc pour lui assigner un commentaire
    Then Marc n'est pas proposé

  Scenario: AC-4 · Un lecteur seul ne peut pas assigner
    Given Sami a un accès en lecture seule à la page
    When Sami consulte un commentaire non assigné
    Then aucune action d'assignation ne lui est proposée et il peut toujours y répondre
```
  ▸ [4 critères (5 au plus), valeurs concrètes, un nominal et des refus
     de droits, un seul Given / When / Then chacun : C4, C5, C8]

## Plan de taggage
| Événement | Déclencheur | Propriétés |
|-----------|-------------|------------|
| commentaire assigné | assignation ou réassignation | id_commentaire, id_page, reassignation (oui/non) |
| fil résolu | passage du fil à « résolu » | id_commentaire, id_page, etait_assigne |
  ▸ [Facultatif : présent ici parce que le PO l'a décidé]

## Non fonctionnel (si pertinent)
- Accessibilité : le choix de l'assigné est utilisable au clavier (source : décision PO du 08/12).
  ▸ [Seulement ce qui est établi : C9]

## Dépendances et hypothèses
- US-02 (répondre en fil et résoudre) fournit l'état « résolu ».
- Hypothèse : la liste des membres de l'espace est disponible.
  ▸ [C10]

## Questions ouvertes (non bloquantes)
- « Traité » compte-t-il comme « résolu » dans l'indicateur ?
  ▸ [Écrite, pas tranchée à la place du PO ; elle ne bloque pas le
     comportement à représenter : C7]

## Points DoR à clarifier
(vide : story prête)

## À valider
(vide)

Verdict du contrôle à froid : les 8 points sont satisfaits, la story reçoit le label prete.
