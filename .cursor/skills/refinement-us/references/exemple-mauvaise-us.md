# Exemple annoté · une mauvaise US
# Epic de démonstration de l'animateur : « Gestion des commentaires ».
# Vous affinez une de vos propres epics.

# Gérer les commentaires
  ✗ Pas de numéro US-NN : impossible de la retrouver à la relance. (C8)

En tant qu'utilisateur, je veux gérer les commentaires facilement
pour mieux collaborer.
  ✗ « utilisateur » : quel persona ? lecteur, éditeur, responsable ? (C2)
  ✗ Aucune source : quel avis client, quelle section de l'epic ? (C2)
  ✗ « mieux collaborer » : aucun critère de réussite de l'epic cité,
    aucun indicateur nommé. (C1)
  ✗ « gérer » recouvre commenter, répondre, résoudre, mentionner,
    assigner : plusieurs stories en une. (C3, C4)

Critères d'acceptation :
- On peut commenter, répondre, mentionner et assigner.
  ✗ Quatre comportements, aucun incrément démontrable seul. (C3)
- Les notifications arrivent en temps réel, par e-mail si besoin.
  ✗ L'e-mail est hors périmètre de l'epic. (C3)
  ✗ « temps réel » sans définition observable. (C5)
- L'interface est intuitive et rapide.
  ✗ Non vérifiable ; « rapide » sans valeur concrète. (C5)
- Objectif : 95 % de satisfaction.
  ✗ Chiffre inventé, absent de l'epic et non validé par le PO. (C7)
  ✗ Critères non numérotés AC-N, sans Given / When / Then,
    aucun cas d'erreur ni de droits. (C5, C8)
- Utiliser une websocket pour le temps réel.
  ✗ Solution technique imposée, non décidée par le PO. (C9)

Absent :
  ✗ Droits : un lecteur seul peut-il commenter ? assigner ? (C6)
  ✗ États : aucun commentaire, commentaire supprimé, erreur. (C6)
  ✗ Dépendances : le centre de notifications existe-t-il déjà ? (C10)

Verdict du contrôle à froid : brouillon (points 1 à 8 à clarifier).
Suite logique : redécouper par opération (commenter, répondre et
résoudre, mentionner, assigner) et reprendre la grille story par story.
