# Fiche produit · Nova Notes

## Le produit
Nova Notes est le wiki d'équipe d'une entreprise : des pages organisées en arbre,
un éditeur par blocs, des bases de données en table, une recherche plein texte
et l'édition à plusieurs en temps réel. Connexion Google réservée au domaine
de l'entreprise. Site public et avis clients : https://notes.nova-projects.net

## Ce qui existe déjà
- Pages et sous-pages en arbre, glisser-déposer, icônes, fil d'Ariane.
- Éditeur par blocs : titres, listes, cases à cocher, citations, code, tableaux,
  images, vidéos, menu « / ».
- Édition à plusieurs en temps réel, curseurs et présence.
- Bases de données en table : propriétés texte, lien, liste et date, tri.
- Recherche plein texte (⌘K) dans les titres et le contenu.
- Pages protégées en lecture seule.
- Connexion Google limitée au domaine de l'entreprise.

## Stratégie 2027
Cible : les équipes de 10 à 200 personnes qui documentent et décident ensemble.
Promesse : un wiki simple où l'on écrit, retrouve et décide à plusieurs.
Trois priorités, dans l'ordre :
1. Travailler ensemble sur le contenu : échanger autour d'une page,
   être tenu au courant de ce qui change.
2. Avoir confiance dans ses pages : retrouver, protéger, restaurer,
   garder l'historique.
3. Fiabilité : corriger les irritants qui font perdre du travail ou du temps.

## Hors stratégie en 2027
Application mobile native, mode hors ligne, IA intégrée, gestion de projet
(tâches, échéances, Gantt), multi-organisations, tableau blanc, tableur avancé,
nouvelles intégrations.

## Roadmap
- En cours : fiabilité de la co-édition (curseur qui saute, titre
  ou arborescence pas à jour sans recharger).
- Planifié : chantier Notifications externes (e-mail et push).
- Rien d'autre n'est en cours ni planifié.

## Règles juridiques
- Un contenu n'est visible que par les personnes qui ont accès à la page.
- Les données restent hébergées en Europe.
- Toute fonction qui envoie du contenu à un service tiers (IA, intégration)
  demande un avis juridique préalable.

## Grille d'analyse en 7 étapes
Chaque besoin détecté passe les étapes dans l'ordre. L'analyse s'arrête
à la première étape bloquante : verdict Skip, avec cette étape comme gate
bloquante. Un besoin qui franchit les 7 étapes est Go.
1. Vraie valeur ? Assez d'avis et une vraie gêne (blocage, contournement
   coûteux), pas un simple confort.
2. Déjà existant ? Bloquant si la fonction existe déjà (voir Ce qui existe
   déjà). Si elle existe mais que les clients ne la trouvent pas, c'est
   un irritant de découvrabilité, pas une nouvelle fonction.
3. Roadmap libre ? Bloquant si un chantier en cours ou planifié couvre
   déjà le sujet (voir Roadmap).
4. Cohérent ? Dans la stratégie 2027 et cohérent avec le produit existant.
5. Petit et faisable ? Livrable dans un seul epic, sans refonte.
6. Spécifiable maintenant ? Le comportement attendu se décrit sans
   question bloquante.
7. Juridiquement clair ? Respecte les règles juridiques.
Légende : ✅ étape franchie · 🔴 étape bloquante · ⏭️ non atteinte.

## Priorisation
Les besoins Go se regroupent en features : une feature = un epic cohérent,
qui réunit plusieurs besoins. Les features se classent par nombre d'avis
couverts, gravité (une note moyenne basse signale une forte gêne)
et priorité stratégique (1, 2 puis 3).
La décision d'engager une feature revient au PM, jamais à un agent.
