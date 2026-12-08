# US-<NN> · <Titre court, verbe à l'infinitif>

## Récit
En tant que <persona>
Je veux <action>
Afin de <bénéfice>

## Persona et besoin
- Persona : <qui, précisément ; jamais « l'utilisateur »>
- Besoin : <le problème vécu, avec ses mots>
- Source du besoin : <avis client cité, ou section de l'epic>

## Valeur et mesure
- Critère de réussite de l'epic visé : <citation exacte de l'epic>
- Incrément de valeur autonome : <ce que le persona peut faire
  avec cette seule story livrée>
- Indicateur de succès de la story : <nom de l'indicateur, obligatoire>
- Cible : <valeur validée par le PO | à préciser>

## Périmètre
- Inclus :
- Exclus : <dont les exclusions de l'epic qui s'appliquent>

## Règles et permissions
- <règle> (source : <epic / décision PO du JJ/MM>)

## Écrans, données et états (pour le prototype)
- Écrans ou zones :
- Données affichées ou saisies :
- États : nominal · vide · erreur · droits insuffisants

## Critères d'acceptation
```gherkin
Feature: <capacité, en français>

  Scenario: AC-1 · <cas nominal, en français>
    Given <contexte, avec des valeurs concrètes>
    When <événement>
    Then <résultat observable>

  Scenario: AC-2 · <cas d'erreur ou de droits, en français>
    Given <contexte>
    When <événement>
    Then <résultat observable>
```
<Consigne : de 1 à 5 critères, même forme. Plus de 5 : redécouper la story.>

## Plan de taggage
<Consigne : facultatif. Événements à tracer pour calculer l'indicateur,
seulement s'ils sont décidés. Sinon, écrire « aucun pour l'instant ».>

## Non fonctionnel (si pertinent)
- <accessibilité, performance, sécurité, RGPD… seulement si établi>

## Dépendances et hypothèses
-

## Questions ouvertes (non bloquantes)
-

## Points DoR à clarifier
<Rempli par le contrôle à froid du publieur si la story part avec le
label « brouillon » : un point par ligne, avec la décision ou
l'information manquante. Vide si la story est prête.>

## À valider
<Tout complément ajouté par un agent sans validation du PO.
Vide si rien.>
