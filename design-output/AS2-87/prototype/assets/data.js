(function (global) {
  "use strict";

  function buildExactUtf16Text(targetLength, includeCrlf) {
    var base = includeCrlf
      ? "Retour sur le planning de lancement.\r\nPoint à vérifier avec l'équipe pilote : "
      : "Retour sur le planning de lancement. Point à vérifier avec l'équipe pilote : ";
    var normalizedBaseLength = base.replace(/\r\n?/g, "\n").length;
    var suffix = " [FIN]";
    var fillCount = targetLength - normalizedBaseLength - suffix.length;
    if (fillCount < 0) {
      return "a".repeat(targetLength);
    }
    var pattern = "0123456789 ";
    var filler = "";
    while (filler.length < fillCount) {
      filler += pattern;
    }
    return base + filler.slice(0, fillCount) + suffix;
  }

  global.PROTO_DATA = {
    meta: {
      epicKey: "AS2-87",
      storyKey: "AS2-134",
      status: "review_required",
      maxCommentUtf16: 2000,
    },
    simulatedUser: {
      name: "Hugo",
      hasEditRight: true,
    },
    defaultPageId: "plan-de-lancement",
    initialPages: [
      {
        id: "plan-de-lancement",
        title: "Plan de lancement",
        icon: "🚀",
        cover: null,
        parentId: null,
        position: 0,
        createdAt: "2026-12-07T09:00:00.000Z",
        updatedAt: "2026-12-09T10:30:00.000Z",
        trashedAt: null,
        blocks: [
          { id: "b1", type: "heading_2", text: "Objectifs" },
          {
            id: "b2",
            type: "paragraph",
            text: "Lancer la première version auprès des équipes pilotes.",
          },
          { id: "b3", type: "bulleted_list", text: "Pages avec blocs simples" },
          {
            id: "b4",
            type: "bulleted_list",
            text: "Création, édition et suppression de pages",
          },
        ],
      },
      {
        id: "bienvenue",
        title: "Bienvenue",
        icon: "👋",
        cover: "sand",
        parentId: null,
        position: 1,
        createdAt: "2026-12-07T08:00:00.000Z",
        updatedAt: "2026-12-08T15:00:00.000Z",
        trashedAt: null,
        blocks: [
          {
            id: "w1",
            type: "paragraph",
            text: "Cet espace reprend les usages d'un éditeur de type Notion : des pages imbriquées faites de blocs.",
          },
          { id: "w2", type: "heading_2", text: "Pour commencer" },
          {
            id: "w3",
            type: "todo",
            text: "Taper « / » dans un bloc vide pour choisir un type de bloc",
            checked: false,
          },
          {
            id: "w4",
            type: "todo",
            text: "Écrire « # » puis espace pour un titre, « - » pour une liste, « [] » pour une case",
            checked: true,
          },
          {
            id: "w6",
            type: "callout",
            text: "Ce prototype ajoute le panneau latéral de commentaires pour la story AS2-134 (statut review_required).",
            icon: "💡",
          },
          {
            id: "w9",
            type: "quote",
            text: "Les pages supprimées vont dans la corbeille, d'où on peut les restaurer.",
          },
        ],
      },
      {
        id: "raccourcis-clavier",
        title: "Raccourcis clavier",
        icon: "⌨️",
        cover: null,
        parentId: "bienvenue",
        position: 0,
        createdAt: "2026-12-07T08:15:00.000Z",
        updatedAt: "2026-12-08T16:00:00.000Z",
        trashedAt: null,
        blocks: [
          { id: "k1", type: "bulleted_list", text: "Ctrl/⌘ + K : recherche rapide" },
          {
            id: "k2",
            type: "bulleted_list",
            text: "Ctrl/⌘ + Maj + ↑ / ↓ : déplacer le bloc",
          },
          {
            id: "k4",
            type: "code",
            text: "# Titre 1\n## Titre 2\n- liste\n1. liste numérotée\n[] case à cocher\n> citation",
          },
        ],
      },
      {
        id: "brouillon-archive",
        title: "Notes atelier (corbeille)",
        icon: "🗂️",
        cover: null,
        parentId: null,
        position: 2,
        createdAt: "2026-12-05T11:00:00.000Z",
        updatedAt: "2026-12-06T14:00:00.000Z",
        trashedAt: "2026-12-06T14:05:00.000Z",
        blocks: [
          {
            id: "t1",
            type: "paragraph",
            text: "Page fictive placée dans la corbeille pour illustrer l'hypothèse HYP-07 (comportement lecture seule du produit).",
          },
        ],
      },
    ],
    initialCommentsByPage: {
      "plan-de-lancement": [],
      bienvenue: [
        {
          id: "c-demo-1",
          pageId: "bienvenue",
          authorName: "Claire",
          text: "Pensez à vérifier la liste des raccourcis avant la démonstration.",
          createdAt: "2026-12-09T09:15:30.000Z",
        },
      ],
      "raccourcis-clavier": [],
      "brouillon-archive": [
        {
          id: "c-trash-1",
          pageId: "brouillon-archive",
          authorName: "Hugo",
          text: "Commentaire existant avant la mise à la corbeille.",
          createdAt: "2026-12-06T13:50:12.000Z",
        },
      ],
    },
    scenarios: {
      ac1Text: "Merci de vérifier le planning",
      ac2WhitespaceText: "   \t\n  \r\n\t ",
      ac3Exact2000Text: buildExactUtf16Text(2000, true),
      ac4Over2001Text: buildExactUtf16Text(2001, true),
    },
  };
})(window);
