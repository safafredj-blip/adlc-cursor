# Critères d'acceptation — AS2-87 / AS2-134

> **Destinataires** : Agent QA (jour 4) et Agent Dev (jour 5).  
> **Statut du handoff** : `review_required` (Sponsor : `not_yet_validated` · Utilisateurs : `not_yet_validated`).  
> **Portée** : Story `AS2-134` (`[J4 - Safa FREDJ] Publier un commentaire sur une page`), variante pédagogique `WORKSHOP-ONLY` d'`AS2-25`. Rapporteur : Ismael TRAORE · Assignée : Safa FREDJ.

---

## 1. Critères Gherkin de référence (repris mot pour mot depuis AS2-134)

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

---

## 2. Spécifications vérifiables et chaînes exactes

### 2.1 Chaînes exactes exigées par AS2-134 (ne pas altérer)

| Critère | Élément | Chaîne exacte attendue |
|---------|---------|------------------------|
| `AC-1` | Page de test | `Plan de lancement` |
| `AC-1` | Auteur | `Hugo` |
| `AC-1` | Bouton de soumission | `Publier` |
| `AC-1` | Format d'horodatage | `jj/MM/aaaa HH:mm:ss` (regex `^\d{2}/\d{2}/\d{4} \d{2}:\d{2}:\d{2}$`), fuseau horaire local du navigateur, écart `< 60 s` par rapport à l'heure de publication |
| `AC-2` | Message d'erreur (près du champ) | `Les commentaires vides ne sont pas autorisés` |
| `AC-4` | Message d'erreur (près du champ) | `Commentaire : 2000 caractères maximum.` |
| `AC-5` | Message d'erreur (près du champ) | `le service d'enregistrement des commentaires est indisponible` *(minuscule initiale et absence de point final respectées à l'identique)* |

### 2.2 Règle de comptage des unités UTF-16 (`DEC-001`, portée `WORKSHOP-ONLY`)
1. Normaliser toutes les fins de ligne en LF avant comptage : `\r\n` et `\r` sont remplacés par `\n`.
2. Compter le nombre d'unités de code UTF-16 (`string.length` en JavaScript / TypeScript).
3. **Cas limites QA à couvrir** :
   - `0` caractère (`""`), espaces simples (`"   "`), tabulations (`"\t\t"`), sauts de ligne (`"\n\n"`, `"\r\n\r\n"`) → **refusé** (`AC-2`).
   - Exactement `2 000` unités UTF-16 incluant des fins de ligne `CRLF` (qui comptent pour 1 unité `\n` après normalisation) → **accepté et affiché en entier** (`AC-3`).
   - Exactement `2 001` unités UTF-16 (même règle) → **bloqué**, texte conservé (`AC-4`).
   - Caractères hors BMP / paires de substitution UTF-16 (ex. un emoji `🚀` compte pour **2** unités UTF-16 en JS `.length`) : vérifier la cohérence front/back sur les unités UTF-16.

---

## 3. Matrice de vérification sur le prototype (`prototype/index.html`)

| REQ / AC | Préconditions prototype | Actions (`data-act`) | Résultat attendu |
|----------|-------------------------|----------------------|------------------|
| **REQ-001** (`AC-1`) | Page `Plan de lancement`, 0 commentaire, session simulée Hugo (`HYP-01`). Cliquer `ACT-018` (`Réinitialiser`) si besoin. | Cliquer `ACT-010` (`[Simulation] AC-1 · Pré-remplir nominal`) ou saisir dans `ACT-004`, puis cliquer `ACT-003` (`Publier`). | Aucun rechargement de page. Exactement 1 `.comment-card` affichant `"Merci de vérifier le planning"`, `"Hugo"`, et `<time>` au format `jj/MM/aaaa HH:mm:ss` (écart < 1 min). `#page-title` et `#page-blocks` strictement inchangés. |
| **REQ-002** (`AC-2`) | Page `Plan de lancement`. | Laisser `ACT-004` vide ou cliquer `ACT-011` (`[Simulation] AC-2 · Pré-remplir vide`), puis cliquer `ACT-003` (`Publier`). | Aucun commentaire ajouté. `#comment-error` (`role="alert"`) affiche exactement `Les commentaires vides ne sont pas autorisés`. |
| **REQ-003** (`AC-3`) | Page `Plan de lancement`. | Cliquer `ACT-012` (`[Simulation] AC-3 · Pré-remplir 2 000 UTF-16`), vérifier le compteur `2000 / 2000`, puis cliquer `ACT-003` (`Publier`). | Commentaire publié et affiché en entier (`.comment-body` se termine bien par `[FIN]`, sans `text-overflow: ellipsis` ni troncature). |
| **REQ-004** (`AC-4`) | Page `Plan de lancement`. | Cliquer `ACT-013` (`[Simulation] AC-4 · Pré-remplir 2 001 UTF-16`), vérifier le compteur `2001 / 2000`, puis cliquer `ACT-003` (`Publier`). | Aucun commentaire ajouté. `#comment-error` affiche exactement `Commentaire : 2000 caractères maximum.`. La valeur de `ACT-004` (`#comment-input`) est conservée à l'identique. |
| **REQ-005** (`AC-5`) | Page `Plan de lancement`. | Cliquer `ACT-014` (`[Simulation] AC-5 · Simuler service indisponible`), vérifier que `ACT-004` contient `"Merci de vérifier le planning"`, cliquer `ACT-003` (`Publier`), puis cliquer `ACT-015` (`[Simulation] Recharger la page`). | Après `Publier` : `#comment-error` affiche exactement `le service d'enregistrement des commentaires est indisponible`, le texte reste dans `ACT-004`, aucun commentaire ajouté. Après `ACT-015` (ou F5 navigateur) : toujours aucun commentaire dans le panneau. |

### Contrôles transverses QA recommandés
- **Sécurité / XSS** : saisir `<img src=x onerror=alert(1)>` ou `<script>alert(1)</script>` dans `ACT-004` et publier → le texte doit s'afficher littéralement, sans exécution ni interprétation HTML.
- **Immutabilité de la page (`AC-1`)** : comparer le texte complet de `#page-title` et `#page-blocks` avant et après publication → strictement identique.
- **Intégrité des limites non validées** : vérifier `HYP-07` (`ACT-016`, page en corbeille) et `OQ-02` (`ACT-017`, droits insuffisants) en gardant en tête que ces comportements ne sont **pas encore validés** par le PO.

---

## 4. Points non tranchés impactant la stratégie de test

- **Bloqueurs produit (`OQ-01` à `OQ-04`)** : l'application réelle `produit/` ne dispose ni d'authentification (`OQ-01`), ni de modèle de droits (`OQ-02`), ni d'API/table de commentaires (`OQ-03`) ; la portée `WORKSHOP-ONLY` de `DEC-001` vs `AS2-25` reste ouverte (`OQ-04`).
- **Hypothèses non validées (`HYP-01` à `HYP-07`)** : position du panneau, vidage du champ après succès, absence de `maxlength` et compteur, ordre chronologique, absence d'état de chargement, comportement corbeille — voir `brief.md` sections 7 et 8.
