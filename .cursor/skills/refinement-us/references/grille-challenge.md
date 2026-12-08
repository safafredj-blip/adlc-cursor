# Grille de questions · contrôles C1 à C10

Une story à la fois. Une à trois questions par message, puis attendre
la réponse du PO. Ne jamais répondre à sa place : une inconnue reste
« à préciser » (une cible) ou « à clarifier » (tout autre manque).

Les contrôles guident l'affinage ; ils ne bloquent pas la
publication. C1 à C8 décident du label prete, C9 et C10 sont signalés.

## C1 · Lien au résultat visé de l'epic (bloquant)
- Quel critère de réussite de l'epic cette story sert-elle ? Le citer mot pour mot.
- Quel est le nom de l'indicateur propre à la story ?
- Une cible chiffrée est-elle décidée ? Sinon, écrire « à préciser ».

## C2 · Persona et source (bloquant)
- Qui exactement vit ce problème ? Quel rôle, quels droits ?
- D'où vient le besoin : quel avis client, quelle section de l'epic ?
- Sans source : est-ce une hypothèse du PO ? Le dire.

## C3 · Tranche verticale de valeur (bloquant)
- Livrée seule, que permet cette story au persona ? Peut-on la montrer en démo ?
- Traverse-t-elle toutes les couches, ou n'est-elle qu'un morceau technique ?
- Reste-t-elle dans le périmètre de l'epic ? Touche-t-elle une exclusion ?

## C4 · Taille (bloquant au-delà de 5 critères)
- Combien de critères d'acceptation faut-il vraiment ? Plus de 5 : redécouper.
- Contient-elle plusieurs besoins ou plusieurs personas ?
- Trop petite : apporte-t-elle une valeur seule ? Sinon, fusionner.

## C5 · Testable par exemples clés (bloquant)
- Quel est le cas nominal, avec des valeurs concrètes ?
- Quel cas d'erreur ou de refus de droits faut-il couvrir ?
- Chaque critère a-t-il un seul Given, un seul When, un seul Then ?

## C6 · Rien d'implicite (bloquant)
- Qui peut, qui ne peut pas ? Lecteur, éditeur, invité ?
- Que se passe-t-il si la liste est vide, si l'action échoue, si l'élément a été supprimé ?
- Un lecteur qui n'a pas suivi ce chat comprendrait-il la story ?

## C7 · Rien d'inventé (bloquant)
- D'où vient ce chiffre, cette règle, ce persona : l'epic ou une décision du PO ?
- Reste-t-il une question qui bloque le comportement à représenter ?

## C8 · Liens et identifiants stables (bloquant)
- Le numéro US-NN validé au découpage est-il conservé ?
- Les critères sont-ils numérotés AC-1, AC-2… sans trou ni doublon ?

## C9 · Sobriété (signalé)
- Ce détail a-t-il été décidé, ou est-il spéculatif ?
- La story impose-t-elle une solution technique qui n'est pas une décision du PO ?

## C10 · Dépendances visibles (signalé)
- Dépend-elle d'une autre story ? Laquelle, et pourquoi ?
- Quelles hypothèses supposons-nous vraies ?

## Avant de rédiger
- Reformuler la story en une phrase et la faire valider par le PO.
- Lister les décisions prises pendant l'échange, avec leur date.
