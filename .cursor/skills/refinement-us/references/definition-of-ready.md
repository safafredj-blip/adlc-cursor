# Definition of Ready v2 · prête pour le jour 3

Une ligne directrice, pas une barrière. Une story qui rate un point
est publiée quand même, avec le label brouillon et la liste de ce
qui manque ; seules les stories prete passent au jour 3.

Pour chaque point, noter un statut et une preuve courte :
- satisfait : la preuve est écrite dans la story ;
- à clarifier : il manque une décision ou une information ;
- non applicable : le point ne concerne pas cette story (dire pourquoi).

Une story est prête quand aucun point applicable n'est « à clarifier ».
Un bon score moyen ne compense pas un point bloquant.

| #  | Une US prête…                                                                     | Contrôle |
|----|-----------------------------------------------------------------------------------|----------|
| 1  | A un récit En tant que / Je veux / Afin de, avec un persona précis               | C2       |
|    | (jamais « l'utilisateur »).                                                       |          |
| 2  | Relie le besoin à sa source : avis client cité ou section de l'epic.             | C2       |
| 3  | Cite mot pour mot un critère de réussite de l'epic et nomme son propre           | C1       |
|    | indicateur. La cible peut rester « à préciser ».                                  |          |
| 4  | Est une tranche verticale : un comportement complet, démontrable seul,           | C3, C4   |
|    | dans le périmètre de l'epic. Jamais un découpage front / back.                    |          |
| 5  | A de 1 à 5 critères AC-1, AC-2…, chacun avec un seul Given, un seul When,        | C4, C5   |
|    | un seul Then, des valeurs concrètes, au moins un cas nominal et un cas           |          |
|    | d'erreur ou de droits. Plus de 5 critères : redécouper.                           |          |
| 6  | Écrit ses règles, ses droits et ses états (vide, erreur, refus) : elle se        | C6       |
|    | comprend sans l'historique du chat.                                               |          |
| 7  | N'invente rien : chaque chiffre, règle ou persona vient de l'epic ou d'une       | C7       |
|    | décision du PO ; le reste est « à préciser » ou « à clarifier ». Aucune           |          |
|    | question ouverte ne bloque le comportement à représenter.                         |          |
| 8  | A des liens et identifiants stables : epic en champ parent, titre                | C8       |
|    | « US-<NN> · … », critères AC-N sans trou ni doublon.                              |          |

Signalés, hors DoR (ne décident pas du label) :
- C9 Sobriété : pas de détail spéculatif, pas de solution technique imposée.
- C10 Dépendances et hypothèses écrites.

Labels :
- prete (correspond à ready_for_proto_and_qa) : les 8 points sont satisfaits ou non applicables ;
- brouillon (correspond à drafted) : au moins un point « à clarifier », listé dans la
  section « Points DoR à clarifier » de la description.
Jamais les deux ensemble. Le label est décidé par le contrôle à froid
du publieur, qui ne lit que le texte de la story.

Rattachement : chaque story est créée dans Jira avec l'epic source en
champ parent. Cette epic est une epic du participant, retrouvée parce
qu'elle lui est assignée ou qu'il en est le rapporteur (assignee =
currentUser() OR reporter = currentUser()), jamais par une clé saisie. Le rapporteur de la story n'est jamais forcé : c'est le
compte de la connexion MCP. Le jour 3 lit les stories directement dans
Jira, sans export de fichier.

Aucune estimation au jour 2 : ni story points, ni jours, ni taille.
La taille se juge par le nombre de critères (5 au plus) et par le périmètre.

Non requis au jour 2 : design final, architecture, tests automatisés,
conformité production.
