# Backlog priorisé — Nova Notes

- **Sources** : `discovery/demandes-clients.md` (500 avis, 49 besoins détectés) et `discovery/fiche-produit.md`
- **Méthode** : grille d'analyse en 7 étapes (arrêt à la première gate bloquante), regroupement des besoins Go en features (1 feature = 1 epic cohérent) et classement par nombre d'avis couverts, gravité (note moyenne) et priorité stratégique 2027 (1, 2 puis 3).
- **Légende** : ✅ étape franchie · 🔴 étape bloquante · ⏭️ non atteinte
- **Note** : ce classement prépare l'arbitrage ; la décision d'engager une feature revient au PM.

---

## Synthèse du classement des features

| Rang | Feature | Priorité stratégique | Besoins Go | Mentions cumulées (Go) | Note moyenne pondérée (Go) | Besoins Skip proches (hors périmètre) |
| ---: | :--- | :---: | :---: | ---: | ---: | :--- |
| 1 | Collaboration autour de la page (commentaires, mentions @, notifications) | 1 | 3 | 218 | 4.09 / 5 | #35 Réactions en emoji |
| 2 | Protection et cycle de vie des pages (droits, corbeille, historique, suppression) | 2 | 5 | 174 | 2.91 / 5 | #16 Partage externe, #19 Espaces séparés |
| 3 | Retrouver et naviguer dans ses pages (favoris, étiquettes, sommaire, barre latérale) | 2 | 4 | 55 | 3.66 / 5 | #2 Recherche plein texte, #48 Déplacement peu intuitif |
| 4 | Échanges de documents (export PDF/Word et import Word) | 2 / 3 | 2 | 45 | 3.60 / 5 | #49 Joindre des fichiers PDF |
| 5 | Fiabilité et ergonomie de l'éditeur (barre d'outils, copier-coller, tableaux, glisser-déposer) | 3 | 4 | 39 | 2.92 / 5 | #6 Insertion d'images, #10 Tableaux avancés, #29 Couleur/surlignage, #45 Menu / |
| 6 | Performance et stabilité de session (lenteurs, déconnexions, copie de lien) | 3 | 3 | 29 | 2.41 / 5 | #18 Barre latérale non synchro, #31 Sauts curseur, #39 Ctrl+Z, #42 Avatars figés, #37 Connexion Google |
| 7 | Réutilisation de pages (modèles et duplication) | 3 | 2 | 18 | 4.33 / 5 | — |

---

## Features classées

### 1. Collaboration autour de la page (commentaires, mentions @ et centre de notifications)

- **Priorité stratégique** : 1 — Travailler ensemble sur le contenu (échanger autour d'une page, être tenu au courant de ce qui change)
- **Périmètre (Go)** : 3 besoins, 218 mentions cumulées, note moyenne pondérée 4.09 / 5
- **Hors périmètre (Skip proche)** : #35 Réactions en emoji sur un paragraphe (8 avis — gate : Vraie valeur)

| Besoin détecté | Avis | Valeur | Existant | Roadmap | Cohérent | Faisable | Spécifiable | Juridique | Verdict |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| #1 Commentaires et fils de discussion sur un passage | 101 (4.18) | ✅ 101 avis et contournement coûteux (remarques écrites dans le texte ou échanges hors outil). | ✅ Absent de la liste des fonctions existantes. | ✅ Aucun chantier en cours ou planifié ne couvre les commentaires. | ✅ Priorité 1 de la stratégie 2027 (« échanger autour d'une page »). | ✅ Livrable dans un seul epic sans refonte de l'éditeur. | ✅ Comportement clair : annoter un passage en marge, répondre dans un fil et résoudre. | ✅ Contenu visible uniquement par les personnes ayant accès à la page, hébergé en Europe, sans tiers. | **Go** |
| #3 Centre de notifications et alertes d'activité | 78 (4.00) | ✅ 78 avis et contournement manuel répété (vérifier les pages ou prévenir les collègues hors outil). | ✅ Aucun centre de notifications interne dans l'existant. | ✅ Le chantier planifié couvre les notifications externes (e-mail et push), pas la cloche/boîte de réception interne. | ✅ Priorité 1 de la stratégie 2027 (« être tenu au courant de ce qui change »). | ✅ Livrable dans un seul epic (cloche et boîte de réception interne). | ✅ Comportement clair : lister modifications, commentaires, réponses et mentions. | ✅ Alertes restreintes aux personnes ayant accès à la page, sans service tiers. | **Go** |
| #8 Mentions d'utilisateurs avec @ | 39 (4.05) | ✅ 39 avis et contournement systématique (prénom en gras + message ou e-mail en parallèle). | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié ne couvre les mentions @. | ✅ Priorité 1 de la stratégie 2027 (« travailler ensemble sur le contenu »). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : citer un collègue avec @ dans une page ou un commentaire. | ✅ Limité aux utilisateurs du domaine ayant accès à la page, sans tiers. | **Go** |
| #35 Réactions en emoji sur un paragraphe *(hors périmètre)* | 8 (4.38) | 🔴 Simple confort (note élevée 4.38, aucun contournement décrit dans les avis). | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |

---

### 2. Protection et cycle de vie des pages (droits d'accès, corbeille, historique et suppression)

- **Priorité stratégique** : 2 — Avoir confiance dans ses pages (protéger, restaurer, garder l'historique)
- **Périmètre (Go)** : 5 besoins, 174 mentions cumulées, note moyenne pondérée 2.91 / 5 (forte gravité)
- **Hors périmètre (Skip proches)** : #16 Partage externe par lien public sans compte (17 avis — gate : Cohérent), #19 Espaces séparés par équipe, entité ou client (15 avis — gate : Cohérent)

| Besoin détecté | Avis | Valeur | Existant | Roadmap | Cohérent | Faisable | Spécifiable | Juridique | Verdict |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| #4 Droits d'accès par page, lecture seule et pages privées | 61 (3.08) | ✅ 61 avis, note basse (3.08), contournement lourd (rédiger brouillons et contenus sensibles hors outil). | ✅ La lecture seule existe déjà, mais pas les pages privées, brouillons privés ni droits par page/rôle. | ✅ Aucun chantier en cours ou planifié sur les droits d'accès. | ✅ Priorité 2 de la stratégie 2027 (« protéger » ses pages), en gardant l'ouverture par défaut optionnelle (contre-signaux). | ✅ Livrable dans un seul epic. | ✅ Comportement descriptible : pages privées, brouillons privés et accès restreints par page ou rôle. | ✅ Renforce la règle juridique d'accès limité aux personnes autorisées sur la page. | **Go** |
| #5 Corbeille et récupération des pages supprimées | 48 (2.96) | ✅ 48 avis, note basse (2.96), perte définitive de pages obligeant à réécrire ou sauvegarder ailleurs. | ✅ Absente de l'existant. | ✅ Aucun chantier en cours ou planifié sur la corbeille. | ✅ Priorité 2 de la stratégie 2027 (« restaurer » ses pages). | ✅ Livrable dans un seul epic sans refonte. | ✅ Comportement standard : mise à la corbeille et restauration d'une page supprimée. | ✅ Respecte l'accès par page et l'hébergement en Europe, sans tiers. | **Go** |
| #7 Historique des versions et traçabilité des modifications | 41 (3.07) | ✅ 41 avis, note basse (3.07), contournement lourd (cahier papier ou copies externes quotidiennes). | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié sur l'historique. | ✅ Priorité 2 de la stratégie 2027 (« restaurer, garder l'historique »). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : voir qui a modifié quoi et quand, comparer et restaurer un état antérieur. | ✅ Historique limité aux personnes ayant accès à la page, hébergé en Europe. | **Go** |
| #15 Suppression bloquée (dossiers non vides et pages créées par d'autres) | 19 (2.00) | ✅ 19 avis et note très basse (2.00), blocage concret obligeant à supprimer page par page ou laisser des pages obsolètes. | ✅ Limitation présente dans l'existant. | ✅ Aucun chantier en cours ou planifié sur la suppression. | ✅ Priorité 2 et 3 de la stratégie 2027 (confiance dans ses pages et suppression d'irritants). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : suppression de dossier non vide avec confirmation et rôle gestionnaire. | ✅ Respecte les règles d'accès et d'hébergement en Europe. | **Go** |
| #41 Absence d'indicateur d'enregistrement | 5 (2.60) | ✅ 5 avis et note basse (2.60), doute sur la sauvegarde obligeant à rouvrir la page ou garder une copie. | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié sur cet indicateur. | ✅ Priorité 2 et 3 de la stratégie 2027 (confiance dans ses pages et fiabilité). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : afficher un état d'enregistrement visible. | ✅ Aucun impact juridique. | **Go** |
| #16 Partage externe par lien public sans compte *(hors périmètre)* | 17 (3.12) | ✅ 17 avis, note basse (3.12), contournement par copie e-mail ou impression. | ✅ Absent (connexion Google limitée au domaine). | ✅ Aucun chantier en cours ou planifié. | 🔴 Contredit le produit existant (connexion Google réservée au domaine) et la cible 2027 (wiki d'équipe interne). | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #19 Espaces séparés par équipe, entité ou client *(hors périmètre)* | 15 (2.60) | ✅ 15 avis, note basse (2.60), frein au déploiement multi-sites ou multi-clients. | ✅ Un seul espace aujourd'hui. | ✅ Aucun chantier en cours ou planifié. | 🔴 « Multi-organisations » est explicitement hors stratégie en 2027. | ⏭️ | ⏭️ | ⏭️ | **Skip** |

---

### 3. Retrouver et naviguer dans ses pages (favoris, étiquettes, sommaire et barre latérale)

- **Priorité stratégique** : 2 — Avoir confiance dans ses pages (retrouver)
- **Périmètre (Go)** : 4 besoins, 55 mentions cumulées, note moyenne pondérée 3.66 / 5
- **Hors périmètre (Skip proches)** : #2 Recherche plein texte dans les pages (86 avis — gate : Déjà existant), #48 Déplacement d'une page dans l'arborescence peu intuitif (1 avis — gate : Vraie valeur)

| Besoin détecté | Avis | Valeur | Existant | Roadmap | Cohérent | Faisable | Spécifiable | Juridique | Verdict |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| #11 Favoris, pages épinglées et pages récentes | 32 (3.72) | ✅ 32 avis et contournement quotidien (garder une dizaine d'onglets ouverts ou stocker les liens ailleurs). | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 2 de la stratégie 2027 (« retrouver » ses pages). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : épingler/mettre en favori et afficher les pages récentes. | ✅ Limité aux pages accessibles à l'utilisateur, sans tiers. | **Go** |
| #27 Étiquettes (tags) multi-critères | 10 (3.70) | ✅ 10 avis, gêne d'organisation liée à l'emplacement unique dans l'arborescence. | ✅ Absentes de l'existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 2 de la stratégie 2027 (« retrouver » ses pages). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : associer plusieurs étiquettes à une page et filtrer par étiquette. | ✅ Limité aux pages accessibles à l'utilisateur, sans tiers. | **Go** |
| #36 Sommaire automatique sur les longues pages | 8 (3.75) | ✅ 8 avis et perte de temps sur les longues pages (défilement manuel sur de nombreux écrans). | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 2 de la stratégie 2027 (« retrouver » l'information dans une page). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : sommaire cliquable généré automatiquement à partir des titres. | ✅ Aucun impact juridique. | **Go** |
| #43 Barre latérale non repliable sur petit écran | 5 (3.00) | ✅ 5 avis, note 3.00, la barre latérale occupe près de la moitié de l'écran sur ordinateur portable. | ✅ Limitation présente dans l'existant. | ✅ Aucun chantier en cours ou planifié sur le repli de la barre latérale. | ✅ Priorité 3 de la stratégie 2027 (corriger les irritants qui font perdre du temps). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : bouton pour masquer ou réduire la barre latérale. | ✅ Aucun impact juridique. | **Go** |
| #2 Recherche plein texte dans les pages *(hors périmètre)* | 86 (3.73) | ✅ 86 avis et gêne forte (parcours manuel de l'arborescence). | 🔴 La recherche plein texte (⌘K) dans les titres et le contenu existe déjà (irritant de découvrabilité). | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #48 Déplacement d'une page dans l'arborescence peu intuitif *(hors périmètre)* | 1 (3.00) | 🔴 Un seul avis dans tout le jeu de données. | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |

---

### 4. Échanges de documents (export PDF/Word et import Word)

- **Priorité stratégique** : 2 / 3 — Avoir confiance dans ses pages (archiver et transmettre) et éviter les pertes de temps
- **Périmètre (Go)** : 2 besoins, 45 mentions cumulées, note moyenne pondérée 3.60 / 5
- **Hors périmètre (Skip proche)** : #49 Joindre des fichiers (PDF) à une page (1 avis — gate : Vraie valeur)

| Besoin détecté | Avis | Valeur | Existant | Roadmap | Cohérent | Faisable | Spécifiable | Juridique | Verdict |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| #9 Export des pages en PDF ou Word | 37 (3.54) | ✅ 37 avis et contournement pénible (impression navigateur aléatoire, captures, recopie). | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 2 de la stratégie 2027 (transmettre et archiver ses pages en confiance). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : exporter une page en PDF ou Word propre. | ✅ Export déclenché par un utilisateur ayant accès à la page, sans service tiers. | **Go** |
| #34 Import de fichiers (Word, etc.) | 8 (3.88) | ✅ 8 avis et contournement pénible (copier les documents Word morceau par morceau). | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 (éviter de perdre du temps). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : importer un fichier Word en conservant titres et tableaux. | ✅ Traitement hébergé en Europe, sans service tiers. | **Go** |
| #49 Joindre des fichiers (PDF) à une page *(hors périmètre)* | 1 (3.00) | 🔴 Un seul avis dans tout le jeu de données. | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |

---

### 5. Fiabilité et ergonomie de l'éditeur (barre d'outils, copier-coller, tableaux et glisser-déposer)

- **Priorité stratégique** : 3 — Fiabilité (corriger les irritants qui font perdre du travail ou du temps)
- **Périmètre (Go)** : 4 besoins, 39 mentions cumulées, note moyenne pondérée 2.92 / 5 (forte gravité)
- **Hors périmètre (Skip proches)** : #6 Insertion d'images et de photos dans les pages (43 avis — gate : Déjà existant), #10 Tableaux avancés (37 avis — gate : Cohérent), #29 Couleur de texte et surlignage (9 avis — gate : Vraie valeur), #45 Ouverture intempestive du menu / (4 avis — gate : Vraie valeur)

| Besoin détecté | Avis | Valeur | Existant | Roadmap | Cohérent | Faisable | Spécifiable | Juridique | Verdict |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| #24 Absence de barre d'outils visible et d'aide au démarrage | 11 (2.09) | ✅ 11 avis et note très basse (2.09), utilisateurs bloqués qui recourent au papier ou à un collègue. | ✅ Le menu « / » existe, mais sans barre d'outils visible ni aide au démarrage. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 et promesse d'un wiki simple. | ✅ Livrable dans un seul epic sans refonte de l'éditeur. | ✅ Comportement clair : rendre les actions visibles et proposer une aide au démarrage. | ✅ Aucun impact juridique. | **Go** |
| #26 Copier-coller qui casse la mise en forme | 10 (3.10) | ✅ 10 avis et contournement coûteux (tout nettoyer et reformater à la main). | ✅ Irritant présent dans l'éditeur existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 (corriger les irritants qui font perdre du temps). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : préserver titres, puces, numérotations et tableaux au collage. | ✅ Aucun impact juridique. | **Go** |
| #28 Colonnes de tableaux non redimensionnables et débordement | 9 (2.67) | ✅ 9 avis et note basse (2.67), libellés coupés et colonnes invisibles au-delà de huit colonnes. | ✅ Défaut d'affichage des tableaux existants. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 (corriger les irritants qui font perdre du temps). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : redimensionnement des colonnes et défilement horizontal visible. | ✅ Aucun impact juridique. | **Go** |
| #30 Glisser-déposer des blocs imprécis | 9 (4.00) | ✅ 9 avis, irritant récurrent dans l'édition (un essai sur trois raté sur les longues pages). | ✅ Défaut de l'éditeur par blocs existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 (fiabilité de l'éditeur). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : indicateur de position stable et dépôt précis. | ✅ Aucun impact juridique. | **Go** |
| #6 Insertion d'images et de photos dans les pages *(hors périmètre)* | 43 (3.74) | ✅ 43 avis et contournement coûteux (renvoyer vers un serveur externe ou envoyer par e-mail). | 🔴 L'éditeur par blocs permet déjà d'insérer des images (irritant de découvrabilité). | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #10 Tableaux avancés : tri, filtres, vues et formules *(hors périmètre)* | 37 (3.78) | ✅ 37 avis et contournement lourd (tableur externe en parallèle). | ✅ Le tri existe, mais pas les filtres, vues ni formules. | ✅ Aucun chantier en cours ou planifié. | 🔴 « Tableur avancé » est explicitement hors stratégie en 2027. | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #29 Couleur de texte et surlignage *(hors périmètre)* | 9 (3.67) | 🔴 Simple confort de mise en forme (contournement simple par le gras, sans blocage). | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #45 Ouverture intempestive du menu barre oblique (/) *(hors périmètre)* | 4 (3.75) | 🔴 Seulement 4 avis, note élevée (3.75) et contournement simple (touche Échap). | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |

---

### 6. Performance et stabilité de session (lenteurs, déconnexions et copie de lien)

- **Priorité stratégique** : 3 — Fiabilité (corriger les irritants qui font perdre du travail ou du temps)
- **Périmètre (Go)** : 3 besoins, 29 mentions cumulées, note moyenne pondérée 2.41 / 5 (gravité la plus élevée)
- **Hors périmètre (Skip proches)** : #18 Barre latérale non synchronisée (15 avis — gate : Roadmap libre), #31 Sauts du curseur (9 avis — gate : Roadmap libre), #39 Ctrl+Z imprévisible (6 avis — gate : Roadmap libre), #42 Avatars figés (5 avis — gate : Roadmap libre), #37 Connexion Google et multi-comptes (7 avis — gate : Cohérent)

| Besoin détecté | Avis | Valeur | Existant | Roadmap | Cohérent | Faisable | Spécifiable | Juridique | Verdict |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| #20 Lenteurs d'affichage (arborescence et longues pages) | 15 (2.53) | ✅ 15 avis et note très basse (2.53), gêne directe à l'ouverture et au défilement. | ✅ Problème de performance dans l'existant. | ✅ Aucun chantier performance en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 (fiabilité). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : affichage rapide de l'arborescence et défilement fluide. | ✅ Aucun impact juridique. | **Go** |
| #32 Déconnexions intempestives en cours de session | 8 (1.75) | ✅ 8 avis et note la plus basse du jeu de données (1.75), interruption répétée du travail. | ✅ Bug présent dans l'existant. | ✅ Aucun chantier en cours ou planifié sur la session. | ✅ Priorité 3 de la stratégie 2027 (fiabilité). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : maintenir la session active sans déconnexion intempestive. | ✅ Respecte la connexion Google du domaine de l'entreprise. | **Go** |
| #40 Bouton « Copier le lien » défaillant | 6 (3.00) | ✅ 6 avis, note 3.00, colle un lien vide malgré le message de confirmation. | ✅ Bug présent dans l'existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 (fiabilité). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : copier systématiquement le lien dans le presse-papiers. | ✅ Aucun impact juridique. | **Go** |
| #18 Barre latérale non synchronisée en direct et repliée au rechargement *(hors périmètre)* | 15 (3.33) | ✅ 15 avis et contournement répétitif (recharger et redéplier les dossiers). | ✅ Irritant présent dans l'existant. | 🔴 Couvert par le chantier en cours « fiabilité de la co-édition (titre ou arborescence pas à jour sans recharger) ». | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #31 Sauts et décalages du curseur en co-édition *(hors périmètre)* | 9 (2.67) | ✅ 9 avis, note basse (2.67), oblige à ne pas écrire à deux en même temps. | ✅ Bug présent dans l'existant. | 🔴 Couvert par le chantier en cours « fiabilité de la co-édition (curseur qui saute) ». | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #37 Connexion obligatoire par compte Google et conflits multi-comptes *(hors périmètre)* | 7 (2.71) | ✅ 7 avis et note basse (2.71), blocage d'accès réel. | ✅ Connexion Google seule dans l'existant. | ✅ Aucun chantier authentification en cours ou planifié. | 🔴 Contredit le produit existant (« Connexion Google réservée au domaine de l'entreprise »). | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #39 Annulation (Ctrl+Z) imprévisible en co-édition *(hors périmètre)* | 6 (2.17) | ✅ 6 avis et note très basse (2.17), provoque des pertes de contenu. | ✅ Bug présent dans l'existant. | 🔴 Couvert par le chantier en cours « fiabilité de la co-édition ». | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |
| #42 Avatars de présence figés après départ *(hors périmètre)* | 5 (3.20) | ✅ 5 avis, indicateurs de présence erronés en co-édition. | ✅ Bug présent dans l'existant. | 🔴 Couvert par le chantier en cours « fiabilité de la co-édition ». | ⏭️ | ⏭️ | ⏭️ | ⏭️ | **Skip** |

---

### 7. Réutilisation de pages (modèles et duplication)

- **Priorité stratégique** : 3 — Fiabilité (éviter les pertes de temps répétitives)
- **Périmètre (Go)** : 2 besoins, 18 mentions cumulées, note moyenne pondérée 4.33 / 5
- **Hors périmètre (Skip proches)** : aucun

| Besoin détecté | Avis | Valeur | Existant | Roadmap | Cohérent | Faisable | Spécifiable | Juridique | Verdict |
| :--- | ---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| #25 Modèles de pages | 11 (4.45) | ✅ 11 avis et contournement répétitif (reconstruire manuellement la structure à chaque nouvelle page). | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 (gagner du temps). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : créer et réutiliser des modèles de pages. | ✅ Modèles soumis aux mêmes règles d'accès et d'hébergement en Europe. | **Go** |
| #38 Dupliquer une page | 7 (4.14) | ✅ 7 avis et contournement répétitif (recréer des pages récurrentes à la main). | ✅ Absent de l'existant. | ✅ Aucun chantier en cours ou planifié. | ✅ Priorité 3 de la stratégie 2027 (gagner du temps). | ✅ Livrable dans un seul epic. | ✅ Comportement clair : bouton pour dupliquer une page existante. | ✅ Respecte les droits d'accès et l'hébergement en Europe. | **Go** |

---

## Besoins écartés (Skip) et gate bloquante

26 besoins ont reçu le verdict **Skip** :

| Besoin détecté | Avis | Note moyenne | Gate bloquante | Justification |
| :--- | ---: | ---: | :--- | :--- |
| #2 Recherche plein texte dans les pages | 86 | 3.73 | Déjà existant | La recherche plein texte (⌘K) dans les titres et le contenu existe déjà (irritant de découvrabilité). |
| #6 Insertion d'images et de photos dans les pages | 43 | 3.74 | Déjà existant | L'éditeur par blocs permet déjà d'insérer des images (irritant de découvrabilité). |
| #10 Tableaux avancés : tri, filtres, vues et formules | 37 | 3.78 | Cohérent | « Tableur avancé » est explicitement hors stratégie en 2027. |
| #12 Application mobile et affichage adapté sur téléphone | 31 | 3.61 | Cohérent | « Application mobile native » est explicitement hors stratégie en 2027. |
| #13 Assistant IA (résumé, révision, rédaction, questions-réponses) | 27 | 3.67 | Cohérent | « IA intégrée » est explicitement hors stratégie en 2027 (et contre-signaux contre l'IA). |
| #14 Mode hors ligne | 19 | 3.47 | Cohérent | « Mode hors ligne » est explicitement hors stratégie en 2027. |
| #16 Partage externe par lien public sans compte | 17 | 3.12 | Cohérent | Contredit le produit existant (connexion Google réservée au domaine) et la cible wiki interne 2027. |
| #17 Intégrations tierces, API et webhooks | 16 | 3.75 | Cohérent | « Nouvelles intégrations » est explicitement hors stratégie en 2027. |
| #18 Barre latérale non synchronisée en direct et repliée au rechargement | 15 | 3.33 | Roadmap libre | Couvert par le chantier en cours « fiabilité de la co-édition (titre ou arborescence pas à jour sans recharger) ». |
| #19 Espaces séparés par équipe, entité ou client | 15 | 2.60 | Cohérent | « Multi-organisations » est explicitement hors stratégie en 2027. |
| #21 Mode sombre | 14 | 3.93 | Vraie valeur | Simple confort visuel, aucun blocage ni contournement décrit dans les avis. |
| #22 Suivi de tâches avec responsable, échéance et rappel | 14 | 3.50 | Cohérent | « Gestion de projet (tâches, échéances, Gantt) » est explicitement hors stratégie en 2027. |
| #23 Outil de dessin, croquis et schémas intégré | 12 | 3.83 | Cohérent | « Tableau blanc » est explicitement hors stratégie en 2027. |
| #29 Couleur de texte et surlignage | 9 | 3.67 | Vraie valeur | Simple confort de mise en forme (contournement simple par le gras, sans blocage). |
| #31 Sauts et décalages du curseur en co-édition | 9 | 2.67 | Roadmap libre | Couvert par le chantier en cours « fiabilité de la co-édition (curseur qui saute) ». |
| #33 Image de couverture en tête de page | 8 | 3.75 | Vraie valeur | Simple confort esthétique, aucun blocage ni contournement décrit dans les avis. |
| #35 Réactions en emoji sur un paragraphe | 8 | 4.38 | Vraie valeur | Simple confort (note élevée 4.38), aucun contournement décrit dans les avis. |
| #37 Connexion obligatoire par compte Google et conflits multi-comptes | 7 | 2.71 | Cohérent | Contredit le choix produit existant (« Connexion Google réservée au domaine de l'entreprise »). |
| #39 Annulation (Ctrl+Z) imprévisible en co-édition | 6 | 2.17 | Roadmap libre | Couvert par le chantier en cours « fiabilité de la co-édition ». |
| #42 Avatars de présence figés après départ | 5 | 3.20 | Roadmap libre | Couvert par le chantier en cours « fiabilité de la co-édition ». |
| #44 Compteur de mots et de signes | 5 | 4.20 | Vraie valeur | Peu d'avis (5), note élevée (4.20), besoin de niche sans blocage pour un wiki d'équipe. |
| #45 Ouverture intempestive du menu barre oblique (/) | 4 | 3.75 | Vraie valeur | Seulement 4 avis, note élevée (3.75) et contournement simple (touche Échap). |
| #46 Sélecteur d'emoji lent et recherche non francisée | 4 | 3.25 | Vraie valeur | Seulement 4 avis, irritant mineur de confort sur les icônes de page. |
| #47 Impossibilité de modifier ou supprimer un avis publié | 3 | 2.67 | Vraie valeur | Seulement 3 avis, et concerne la page publique d'avis plutôt que le produit wiki. |
| #48 Déplacement d'une page dans l'arborescence peu intuitif | 1 | 3.00 | Vraie valeur | Un seul avis dans tout le jeu de données. |
| #49 Joindre des fichiers (PDF) à une page | 1 | 3.00 | Vraie valeur | Un seul avis dans tout le jeu de données. |
