(function (global, doc) {
  "use strict";

  var DATA = global.PROTO_DATA;
  var STORAGE_KEY = "proto-as2-87-as2-134-store-v1";
  var MAX_UTF16 = DATA.meta.maxCommentUtf16;

  var ERR_EMPTY = "Les commentaires vides ne sont pas autorisés";
  var ERR_TOO_LONG = "Commentaire : 2000 caractères maximum.";
  var ERR_SERVICE = "le service d'enregistrement des commentaires est indisponible";

  var ICONS = {
    search: '<path d="m21 21-4.34-4.34"/> <circle cx="11" cy="11" r="8"/>',
    plus: '<path d="M5 12h14"/> <path d="M12 5v14"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    trash: '<path d="M10 11v6"/> <path d="M14 11v6"/> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/> <path d="M3 6h18"/> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    file: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/>',
    restore: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/> <path d="M3 3v5h5"/>',
    x: '<path d="M18 6 6 18"/> <path d="m6 6 12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    menu: '<path d="M4 5h16"/> <path d="M4 12h16"/> <path d="M4 19h16"/>',
    messageSquare: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function el(tag, attrs) {
    var node = doc.createElement(tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i += 1) {
        var key = keys[i];
        var val = attrs[key];
        if (val !== undefined && val !== null) {
          node.setAttribute(key, String(val));
        }
      }
    }
    for (var j = 2; j < arguments.length; j += 1) {
      var child = arguments[j];
      if (child === null || child === undefined || child === false) continue;
      if (typeof child === "string") {
        node.appendChild(doc.createTextNode(child));
      } else {
        node.appendChild(child);
      }
    }
    return node;
  }

  function svgIcon(name, size) {
    var s = size || 16;
    var tpl = doc.createElement("template");
    tpl.innerHTML =
      '<svg class="icon" width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || "") +
      "</svg>";
    return tpl.content.firstChild;
  }

  function normalizeLF(text) {
    return String(text).replace(/\r\n?/g, "\n");
  }

  function countUtf16AfterLF(text) {
    return normalizeLF(text).length;
  }

  function isEmptyComment(text) {
    return normalizeLF(text).trim().length === 0;
  }

  function formatTimestampLocal(isoString) {
    var d = new Date(isoString);
    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }
    return (
      pad(d.getDate()) +
      "/" +
      pad(d.getMonth() + 1) +
      "/" +
      d.getFullYear() +
      " " +
      pad(d.getHours()) +
      ":" +
      pad(d.getMinutes()) +
      ":" +
      pad(d.getSeconds())
    );
  }

  var toastTimer = null;
  function showToast(message) {
    var node = doc.getElementById("toast");
    if (!node) return;
    node.textContent = message;
    node.classList.add("show");
    if (toastTimer) global.clearTimeout(toastTimer);
    toastTimer = global.setTimeout(function () {
      node.classList.remove("show");
    }, 3500);
  }

  function readPersistedStore() {
    try {
      var raw = global.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.pages) && parsed.commentsByPage) {
          return parsed;
        }
      }
    } catch (_err) {
      /* sessionStorage indisponible en file:// selon navigateur : repli mémoire */
    }
    return {
      pages: deepClone(DATA.initialPages),
      commentsByPage: deepClone(DATA.initialCommentsByPage),
    };
  }

  function writePersistedStore(store) {
    try {
      global.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_err) {
      /* repli mémoire */
    }
  }

  function clearPersistedStore() {
    try {
      global.sessionStorage.removeItem(STORAGE_KEY);
    } catch (_err) {
      /* repli mémoire */
    }
  }

  var store = readPersistedStore();

  var ui = {
    currentPageId: DATA.defaultPageId,
    expandedIds: { bienvenue: true },
    commentsPanelOpen: true,
    draftByPage: {},
    errorByPage: {},
    serviceUnavailable: false,
    hasEditRight: DATA.simulatedUser.hasEditRight,
    scenariosCollapsed: false,
    activeModal: null,
    searchQuery: "",
  };

  function getActivePages() {
    return store.pages.filter(function (p) {
      return p.trashedAt === null;
    });
  }

  function getTrashedPages() {
    return store.pages.filter(function (p) {
      return p.trashedAt !== null;
    });
  }

  function getPageById(id) {
    for (var i = 0; i < store.pages.length; i += 1) {
      if (store.pages[i].id === id) return store.pages[i];
    }
    return null;
  }

  function getCommentsForPage(pageId) {
    return store.commentsByPage[pageId] || [];
  }

  function pageLabel(page) {
    return page.title && page.title.trim() ? page.title.trim() : "Sans titre";
  }

  function getAncestors(page) {
    var chain = [];
    var cursor = page;
    var guard = 0;
    while (cursor && guard < 20) {
      chain.unshift(cursor);
      cursor = cursor.parentId ? getPageById(cursor.parentId) : null;
      guard += 1;
    }
    return chain;
  }

  function selectPage(pageId) {
    var page = getPageById(pageId);
    if (!page) return;
    ui.currentPageId = page.id;
    doc.body.classList.remove("sidebar-open");
    renderAll();
  }

  function renderSidebar() {
    var sidebar = doc.getElementById("sidebar");
    var activePages = getActivePages();

    var childrenMap = {};
    for (var i = 0; i < activePages.length; i += 1) {
      var p = activePages[i];
      var key = p.parentId || "__root__";
      if (!childrenMap[key]) childrenMap[key] = [];
      childrenMap[key].push(p);
    }

    function renderBranch(parentKey, depth) {
      var list = childrenMap[parentKey] || [];
      var nodes = [];
      for (var k = 0; k < list.length; k += 1) {
        (function (page) {
          var isOpen = Boolean(ui.expandedIds[page.id]);
          var row = el("div", {
            class: "tree-row" + (page.id === ui.currentPageId ? " active" : ""),
            role: "treeitem",
            "aria-expanded": String(isOpen),
            "data-page-id": page.id,
          });
          row.style.paddingLeft = 8 + depth * 14 + "px";

          var toggle = el(
            "button",
            {
              type: "button",
              class: "tree-toggle" + (isOpen ? " open" : ""),
              "aria-label": isOpen ? "Replier" : "Déplier",
              title: isOpen ? "Replier" : "Déplier",
              "data-act": "ACT-009",
              "data-page-id": page.id,
            },
            svgIcon("chevronRight", 14)
          );
          toggle.addEventListener("click", function (event) {
            event.stopPropagation();
            ui.expandedIds[page.id] = !isOpen;
            renderSidebar();
          });

          var iconSpan = el("span", { class: "page-icon", "aria-hidden": "true" });
          if (page.icon) {
            iconSpan.textContent = page.icon;
          } else {
            iconSpan.appendChild(svgIcon("file", 16));
          }

          var link = el(
            "a",
            {
              class: "tree-title",
              href: "#/pages/" + page.id,
              "data-act": "ACT-008",
              "data-page-id": page.id,
            },
            pageLabel(page)
          );
          link.addEventListener("click", function (event) {
            event.preventDefault();
            selectPage(page.id);
          });

          row.appendChild(toggle);
          row.appendChild(iconSpan);
          row.appendChild(link);
          row.addEventListener("click", function (event) {
            if (event.target.closest("button, a")) return;
            selectPage(page.id);
          });

          nodes.push(row);
          if (isOpen) {
            var sub = renderBranch(page.id, depth + 1);
            if (sub.length === 0) {
              var empty = el("div", { class: "tree-empty" }, "Aucune page à l'intérieur");
              empty.style.paddingLeft = 8 + (depth + 1) * 14 + 22 + "px";
              nodes.push(empty);
            } else {
              for (var s = 0; s < sub.length; s += 1) {
                nodes.push(sub[s]);
              }
            }
          }
        })(list[k]);
      }
      return nodes;
    }

    var searchBtn = el(
      "button",
      { type: "button", class: "nav-item", "data-act": "ACT-006" },
      svgIcon("search", 18),
      el("span", { class: "nav-label" }, "Recherche"),
      el("span", { class: "nav-hint" }, "Ctrl K")
    );
    searchBtn.addEventListener("click", function () {
      ui.activeModal = "search";
      ui.searchQuery = "";
      renderModal();
    });

    var trashBtn = el(
      "button",
      { type: "button", class: "nav-item", "data-act": "ACT-007" },
      svgIcon("trash", 18),
      el("span", { class: "nav-label" }, "Corbeille")
    );
    trashBtn.addEventListener("click", function () {
      ui.activeModal = "trash";
      renderModal();
    });

    var tree = el("div", {
      class: "tree",
      role: "tree",
      "aria-label": "Pages de l'espace de travail",
    });
    var branchNodes = renderBranch("__root__", 0);
    for (var b = 0; b < branchNodes.length; b += 1) {
      tree.appendChild(branchNodes[b]);
    }

    sidebar.replaceChildren(
      el(
        "div",
        { class: "workspace" },
        el("span", { class: "workspace-avatar", "aria-hidden": "true" }, "A"),
        el("span", { class: "workspace-name" }, "Atelier AI SDLC")
      ),
      el("nav", { class: "nav-group", "aria-label": "Actions" }, searchBtn),
      el("div", { class: "section-title" }, el("span", {}, "Espace de travail")),
      tree,
      el("nav", { class: "nav-group nav-bottom", "aria-label": "Outils" }, trashBtn)
    );
  }

  function renderBlock(block) {
    var root = el("div", {
      class: "block block-" + block.type + (block.checked ? " checked" : ""),
      "data-block-id": block.id,
    });
    var content = el("div", { class: "block-content" });

    if (block.type === "bulleted_list") {
      content.appendChild(el("span", { class: "block-marker", "aria-hidden": "true" }, "•"));
    } else if (block.type === "todo") {
      var box = el("span", {
        class: "todo-box" + (block.checked ? " checked" : ""),
        "aria-hidden": "true",
      });
      if (block.checked) box.appendChild(svgIcon("check", 12));
      content.appendChild(box);
    } else if (block.type === "callout") {
      content.appendChild(
        el("span", { class: "callout-icon", "aria-hidden": "true" }, block.icon || "💡")
      );
    }

    var mainCol = el("div", { class: "block-main" });
    if (block.type === "divider") {
      mainCol.appendChild(el("div", { class: "divider-wrap" }, el("hr")));
    } else {
      var textNode = el("div", { class: "editable", "data-field": "text" }, block.text);
      mainCol.appendChild(textNode);
    }

    content.appendChild(mainCol);
    root.appendChild(content);
    return root;
  }

  function attemptPublish(page) {
    var rawText = ui.draftByPage[page.id] || "";

    if (page.trashedAt !== null) {
      return;
    }

    if (!ui.hasEditRight) {
      return;
    }

    if (isEmptyComment(rawText)) {
      ui.errorByPage[page.id] = ERR_EMPTY;
      renderCommentsPanel(page);
      return;
    }

    var normalized = normalizeLF(rawText);
    if (normalized.length > MAX_UTF16) {
      ui.errorByPage[page.id] = ERR_TOO_LONG;
      renderCommentsPanel(page);
      return;
    }

    if (ui.serviceUnavailable) {
      ui.errorByPage[page.id] = ERR_SERVICE;
      renderCommentsPanel(page);
      return;
    }

    var comment = {
      id: "c-" + Date.now() + "-" + Math.floor(Math.random() * 10000),
      pageId: page.id,
      authorName: DATA.simulatedUser.name,
      text: normalized,
      createdAt: new Date().toISOString(),
    };

    if (!store.commentsByPage[page.id]) {
      store.commentsByPage[page.id] = [];
    }
    store.commentsByPage[page.id].push(comment);
    writePersistedStore(store);

    ui.draftByPage[page.id] = "";
    ui.errorByPage[page.id] = "";

    updateCommentCountBadges(page);
    renderCommentsPanel(page);
  }

  function updateCommentCountBadges(page) {
    var count = getCommentsForPage(page.id).length;
    var topBadge = doc.getElementById("topbar-comments-count");
    if (topBadge) topBadge.textContent = String(count);
    var panelBadge = doc.getElementById("panel-comments-count");
    if (panelBadge) panelBadge.textContent = String(count);
  }

  function renderCommentsPanel(page) {
    var panel = doc.getElementById("comments-panel");
    if (!panel) return;

    panel.className = "comments-panel" + (ui.commentsPanelOpen ? "" : " hidden");

    var comments = getCommentsForPage(page.id);
    var draft = ui.draftByPage[page.id] || "";
    var errorMsg = ui.errorByPage[page.id] || "";
    var readOnlyTrash = page.trashedAt !== null;
    var lacksRight = !ui.hasEditRight;
    var disabledComposer = readOnlyTrash || lacksRight;
    var utf16Len = countUtf16AfterLF(draft);

    var closeBtn = el(
      "button",
      {
        type: "button",
        class: "icon-btn",
        "aria-label": "Fermer le panneau des commentaires",
        title: "Fermer",
        "data-act": "ACT-002",
      },
      svgIcon("x", 16)
    );
    closeBtn.addEventListener("click", function () {
      ui.commentsPanelOpen = false;
      renderMain();
    });

    var header = el(
      "div",
      { class: "comments-panel-header" },
      el(
        "div",
        { class: "comments-panel-title-group" },
        el("h2", { class: "comments-panel-title" }, "Commentaires"),
        el(
          "span",
          { id: "panel-comments-count", class: "comments-count-pill" },
          String(comments.length)
        )
      ),
      closeBtn
    );

    var sessionBar = el(
      "div",
      { class: "comments-session-bar" },
      el(
        "span",
        { class: "comments-session-user" },
        el("span", { class: "comments-avatar", "aria-hidden": "true" }, "H"),
        el("span", {}, DATA.simulatedUser.name)
      ),
      el(
        "span",
        {},
        ui.hasEditRight
          ? "Droit d'édition [Simulation HYP-01]"
          : "Sans droit d'édition [Simulation OQ-02]"
      )
    );

    var list = el("div", {
      class: "comments-list",
      role: "list",
      "aria-label": "Liste des commentaires",
    });

    if (comments.length === 0) {
      list.appendChild(
        el("div", { class: "comments-empty" }, "Aucun commentaire pour l'instant.")
      );
    } else {
      for (var i = 0; i < comments.length; i += 1) {
        var c = comments[i];
        var initial = c.authorName ? c.authorName.charAt(0).toUpperCase() : "?";
        var card = el(
          "article",
          { class: "comment-card", role: "listitem", "data-comment-id": c.id },
          el(
            "div",
            { class: "comment-meta" },
            el(
              "span",
              { class: "comment-author" },
              el("span", { class: "comments-avatar", "aria-hidden": "true" }, initial),
              el("span", {}, c.authorName)
            ),
            el(
              "time",
              { class: "comment-timestamp", datetime: c.createdAt },
              formatTimestampLocal(c.createdAt)
            )
          ),
          el("p", { class: "comment-body" }, c.text)
        );
        list.appendChild(card);
      }
    }

    var composer = el("form", { class: "comments-composer", novalidate: "novalidate" });

    if (readOnlyTrash) {
      composer.appendChild(
        el(
          "div",
          { class: "comments-notice" },
          "Page dans la corbeille : ajout de commentaire désactivé (HYP-07 · OQ-10)."
        )
      );
    } else if (lacksRight) {
      composer.appendChild(
        el(
          "div",
          { class: "comments-notice" },
          "Droits insuffisants simulés : comportement à décider par le PO (OQ-02, lien AS2-45)."
        )
      );
    }

    var textarea = el("textarea", {
      id: "comment-input",
      class: "comments-input" + (errorMsg ? " has-error" : ""),
      placeholder: "Ajouter un commentaire…",
      "aria-label": "Saisir un commentaire",
      "data-act": "ACT-004",
    });
    textarea.value = draft;
    textarea.disabled = disabledComposer;

    var counter = el(
      "span",
      {
        id: "comment-counter",
        class: "comments-counter" + (utf16Len > MAX_UTF16 ? " over-limit" : ""),
        title: "Comptage en unités UTF-16 après normalisation LF (DEC-001 · HYP-04)",
      },
      utf16Len + " / " + MAX_UTF16
    );

    textarea.addEventListener("input", function () {
      ui.draftByPage[page.id] = textarea.value;
      var len = countUtf16AfterLF(textarea.value);
      counter.textContent = len + " / " + MAX_UTF16;
      if (len > MAX_UTF16) {
        counter.classList.add("over-limit");
      } else {
        counter.classList.remove("over-limit");
      }
    });

    composer.appendChild(textarea);

    if (errorMsg) {
      composer.appendChild(
        el(
          "p",
          { id: "comment-error", class: "comments-error", role: "alert" },
          errorMsg
        )
      );
    }

    var submitBtn = el(
      "button",
      {
        type: "submit",
        class: "comments-submit-btn",
        "data-act": "ACT-003",
      },
      "Publier"
    );
    submitBtn.disabled = disabledComposer;

    composer.appendChild(
      el("div", { class: "comments-composer-footer" }, counter, submitBtn)
    );

    composer.addEventListener("submit", function (event) {
      event.preventDefault();
      attemptPublish(page);
    });

    panel.replaceChildren(header, sessionBar, list, composer);
  }

  function renderScenariosBar(page) {
    var toggleCollapseBtn = el(
      "button",
      {
        type: "button",
        class: "scenario-btn",
        "data-act": "ACT-019",
      },
      ui.scenariosCollapsed ? "Afficher les scénarios" : "Masquer les scénarios"
    );
    toggleCollapseBtn.addEventListener("click", function () {
      ui.scenariosCollapsed = !ui.scenariosCollapsed;
      renderMain();
    });

    var resetBtn = el(
      "button",
      {
        type: "button",
        class: "scenario-btn reset-btn",
        "data-act": "ACT-018",
      },
      "Réinitialiser"
    );
    resetBtn.addEventListener("click", function () {
      clearPersistedStore();
      store = {
        pages: deepClone(DATA.initialPages),
        commentsByPage: deepClone(DATA.initialCommentsByPage),
      };
      ui.currentPageId = DATA.defaultPageId;
      ui.commentsPanelOpen = true;
      ui.draftByPage = {};
      ui.errorByPage = {};
      ui.serviceUnavailable = false;
      ui.hasEditRight = DATA.simulatedUser.hasEditRight;
      ui.activeModal = null;
      renderAll();
      showToast("Prototype réinitialisé aux données fictives initiales.");
    });

    function makeSimButton(actId, label, onClick, isActive) {
      var btn = el(
        "button",
        {
          type: "button",
          class: "scenario-btn" + (isActive ? " active-toggle" : ""),
          "data-act": actId,
        },
        "[Simulation] " + label
      );
      btn.addEventListener("click", onClick);
      return btn;
    }

    var btnAc1 = makeSimButton("ACT-010", "AC-1 · Pré-remplir nominal", function () {
      ui.currentPageId = "plan-de-lancement";
      ui.commentsPanelOpen = true;
      ui.serviceUnavailable = false;
      ui.hasEditRight = true;
      ui.draftByPage["plan-de-lancement"] = DATA.scenarios.ac1Text;
      ui.errorByPage["plan-de-lancement"] = "";
      renderAll();
      focusCommentInput();
    });

    var btnAc2 = makeSimButton("ACT-011", "AC-2 · Pré-remplir vide", function () {
      ui.currentPageId = "plan-de-lancement";
      ui.commentsPanelOpen = true;
      ui.serviceUnavailable = false;
      ui.hasEditRight = true;
      ui.draftByPage["plan-de-lancement"] = DATA.scenarios.ac2WhitespaceText;
      ui.errorByPage["plan-de-lancement"] = "";
      renderAll();
      focusCommentInput();
    });

    var btnAc3 = makeSimButton("ACT-012", "AC-3 · Pré-remplir 2 000 UTF-16", function () {
      ui.currentPageId = "plan-de-lancement";
      ui.commentsPanelOpen = true;
      ui.serviceUnavailable = false;
      ui.hasEditRight = true;
      ui.draftByPage["plan-de-lancement"] = DATA.scenarios.ac3Exact2000Text;
      ui.errorByPage["plan-de-lancement"] = "";
      renderAll();
      focusCommentInput();
    });

    var btnAc4 = makeSimButton("ACT-013", "AC-4 · Pré-remplir 2 001 UTF-16", function () {
      ui.currentPageId = "plan-de-lancement";
      ui.commentsPanelOpen = true;
      ui.serviceUnavailable = false;
      ui.hasEditRight = true;
      ui.draftByPage["plan-de-lancement"] = DATA.scenarios.ac4Over2001Text;
      ui.errorByPage["plan-de-lancement"] = "";
      renderAll();
      focusCommentInput();
    });

    var btnAc5 = makeSimButton(
      "ACT-014",
      ui.serviceUnavailable ? "AC-5 · Service indisponible : ACTIF" : "AC-5 · Simuler service indisponible",
      function () {
        ui.serviceUnavailable = !ui.serviceUnavailable;
        ui.commentsPanelOpen = true;
        if (ui.serviceUnavailable && !(ui.draftByPage[page.id] || "").trim()) {
          ui.draftByPage[page.id] = DATA.scenarios.ac1Text;
        }
        renderMain();
        showToast(
          ui.serviceUnavailable
            ? "Simulation activée : le service d'enregistrement renvoie une erreur."
            : "Simulation désactivée : le service d'enregistrement répond normalement."
        );
      },
      ui.serviceUnavailable
    );

    var btnReload = makeSimButton("ACT-015", "Recharger la page", function () {
      store = readPersistedStore();
      ui.draftByPage = {};
      ui.errorByPage = {};
      renderAll();
      showToast("Page rechargée depuis l'état persisté.");
    });

    var btnTrash = makeSimButton("ACT-016", "Page en corbeille (HYP-07)", function () {
      var trashed = getPageById("brouillon-archive");
      if (trashed && trashed.trashedAt === null) {
        trashed.trashedAt = "2026-12-06T14:05:00.000Z";
        writePersistedStore(store);
      }
      ui.currentPageId = "brouillon-archive";
      ui.commentsPanelOpen = true;
      renderAll();
    });

    var btnRights = makeSimButton(
      "ACT-017",
      ui.hasEditRight ? "Droits insuffisants (OQ-02)" : "Rétablir droit d'édition (HYP-01)",
      function () {
        ui.hasEditRight = !ui.hasEditRight;
        ui.commentsPanelOpen = true;
        renderMain();
      },
      !ui.hasEditRight
    );

    var statusBadge = ui.serviceUnavailable
      ? el("span", { class: "scenarios-badge error-active" }, "Service : INDISPONIBLE")
      : el("span", { class: "scenarios-badge" }, "AS2-87 · AS2-134 · review_required");

    return el(
      "section",
      { class: "scenarios-bar", "aria-label": "Panneau Scénarios de démonstration" },
      el(
        "div",
        { class: "scenarios-head" },
        el(
          "div",
          { class: "scenarios-head-left" },
          el("span", { class: "scenarios-title" }, "Scénarios"),
          statusBadge
        ),
        el("div", { class: "scenarios-head-actions" }, resetBtn, toggleCollapseBtn)
      ),
      el(
        "div",
        { class: "scenarios-list" + (ui.scenariosCollapsed ? " collapsed" : "") },
        btnAc1,
        btnAc2,
        btnAc3,
        btnAc4,
        btnAc5,
        btnReload,
        btnTrash,
        btnRights
      )
    );
  }

  function focusCommentInput() {
    var input = doc.getElementById("comment-input");
    if (input && !input.disabled) {
      input.focus();
    }
  }

  function renderMain() {
    var main = doc.getElementById("main");
    var page = getPageById(ui.currentPageId) || store.pages[0];
    if (!page) return;

    var readOnly = page.trashedAt !== null;
    var commentsCount = getCommentsForPage(page.id).length;

    var mobileBtn = el(
      "button",
      {
        type: "button",
        class: "icon-btn mobile-only",
        "aria-label": "Afficher les pages",
        title: "Afficher les pages",
        "data-act": "ACT-005",
      },
      svgIcon("menu", 16)
    );
    mobileBtn.addEventListener("click", function () {
      doc.body.classList.toggle("sidebar-open");
    });

    var breadcrumb = el("nav", { class: "breadcrumb", "aria-label": "Fil d'Ariane" });
    var chain = getAncestors(page);
    for (var i = 0; i < chain.length; i += 1) {
      (function (crumbPage, idx) {
        if (idx > 0) {
          breadcrumb.appendChild(
            el("span", { class: "crumb-sep", "aria-hidden": "true" }, "/")
          );
        }
        var iconSpan = el("span", { class: "page-icon", "aria-hidden": "true" });
        if (crumbPage.icon) iconSpan.textContent = crumbPage.icon;
        else iconSpan.appendChild(svgIcon("file", 14));
        var link = el(
          "a",
          {
            class: "crumb",
            href: "#/pages/" + crumbPage.id,
            "data-act": "ACT-008",
            "data-page-id": crumbPage.id,
          },
          iconSpan,
          el("span", {}, pageLabel(crumbPage))
        );
        link.addEventListener("click", function (event) {
          event.preventDefault();
          selectPage(crumbPage.id);
        });
        breadcrumb.appendChild(link);
      })(chain[i], i);
    }

    var toggleCommentsBtn = el(
      "button",
      {
        type: "button",
        class: "comments-toggle-btn" + (ui.commentsPanelOpen ? " active" : ""),
        "aria-expanded": String(ui.commentsPanelOpen),
        "aria-controls": "comments-panel",
        "data-act": "ACT-001",
      },
      svgIcon("messageSquare", 16),
      el("span", {}, "Commentaires"),
      el(
        "span",
        { id: "topbar-comments-count", class: "comments-count-pill" },
        String(commentsCount)
      )
    );
    toggleCommentsBtn.addEventListener("click", function () {
      ui.commentsPanelOpen = !ui.commentsPanelOpen;
      renderMain();
    });

    var topbar = el(
      "div",
      { class: "topbar" },
      mobileBtn,
      breadcrumb,
      el("span", { class: "save-status", role: "status" }, readOnly ? "" : "Enregistré"),
      el("div", { class: "topbar-actions" }, toggleCommentsBtn)
    );

    var banner = null;
    if (readOnly) {
      var restoreBtn = el(
        "button",
        { type: "button", class: "banner-btn", "data-act": "ACT-020" },
        "Restaurer la page"
      );
      restoreBtn.addEventListener("click", function () {
        page.trashedAt = null;
        writePersistedStore(store);
        renderAll();
        showToast("Page restaurée.");
      });
      banner = el(
        "div",
        { class: "trash-banner", role: "alert" },
        el("span", {}, "Cette page est dans la corbeille."),
        restoreBtn
      );
    }

    var cover = page.cover ? el("div", { class: "cover cover-" + page.cover }) : null;

    var headerClass =
      "page-header" +
      (page.cover ? " has-cover" : "") +
      (page.icon ? " has-icon" : "");
    var pageHeader = el("div", { class: headerClass });
    if (page.icon) {
      pageHeader.appendChild(
        el("div", { class: "page-emoji", "aria-hidden": "true" }, page.icon)
      );
    }
    pageHeader.appendChild(
      el("h1", { id: "page-title", class: "page-title" }, pageLabel(page))
    );

    var blocksContainer = el("div", { id: "page-blocks", class: "blocks" });
    for (var b = 0; b < page.blocks.length; b += 1) {
      blocksContainer.appendChild(renderBlock(page.blocks[b]));
    }

    var scroller = el(
      "div",
      { class: "scroller" },
      banner,
      cover,
      el("article", { class: "page" }, pageHeader, blocksContainer)
    );

    var commentsPanel = el("aside", {
      id: "comments-panel",
      class: "comments-panel" + (ui.commentsPanelOpen ? "" : " hidden"),
      "aria-label": "Panneau latéral des commentaires",
    });

    var workspace = el("div", { class: "main-workspace" }, scroller, commentsPanel);
    var scenariosBar = renderScenariosBar(page);

    main.replaceChildren(topbar, workspace, scenariosBar);
    renderCommentsPanel(page);
    doc.title = (page.icon ? page.icon + " " : "") + pageLabel(page) + " · Prototype AS2-87";
  }

  function renderModal() {
    var root = doc.getElementById("modal-root");
    if (!root) return;
    if (!ui.activeModal) {
      root.replaceChildren();
      return;
    }

    var closeModal = function () {
      ui.activeModal = null;
      renderModal();
    };

    var backdrop = el("div", { class: "modal-backdrop", "data-act": "ACT-022" });
    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) closeModal();
    });

    var closeBtn = el(
      "button",
      {
        type: "button",
        class: "icon-btn",
        "aria-label": "Fermer",
        "data-act": "ACT-022",
      },
      svgIcon("x", 16)
    );
    closeBtn.addEventListener("click", closeModal);

    var modal = el("div", { class: "modal", role: "dialog", "aria-modal": "true" });

    if (ui.activeModal === "search") {
      var input = el("input", {
        type: "search",
        class: "search-input",
        placeholder: "Rechercher une page…",
        value: ui.searchQuery,
        "aria-label": "Rechercher une page",
        "data-act": "ACT-021",
      });
      var results = el("div", { class: "search-results" });

      var drawResults = function () {
        var q = ui.searchQuery.trim().toLowerCase();
        var activePages = getActivePages().filter(function (p) {
          return !q || pageLabel(p).toLowerCase().indexOf(q) !== -1;
        });
        results.replaceChildren();
        if (activePages.length === 0) {
          results.appendChild(el("div", { class: "search-empty" }, "Aucune page trouvée."));
          return;
        }
        for (var i = 0; i < activePages.length; i += 1) {
          (function (p) {
            var item = el(
              "button",
              {
                type: "button",
                class: "search-item",
                "data-act": "ACT-008",
                "data-page-id": p.id,
              },
              el("span", { class: "page-icon", "aria-hidden": "true" }, p.icon || "📄"),
              el("span", { class: "search-title" }, pageLabel(p))
            );
            item.addEventListener("click", function () {
              closeModal();
              selectPage(p.id);
            });
            results.appendChild(item);
          })(activePages[i]);
        }
      };

      input.addEventListener("input", function () {
        ui.searchQuery = input.value;
        drawResults();
      });

      drawResults();
      modal.appendChild(
        el(
          "div",
          { class: "search" },
          el("div", { class: "search-bar" }, svgIcon("search", 18), input, closeBtn),
          results
        )
      );
      backdrop.appendChild(modal);
      root.replaceChildren(backdrop);
      input.focus();
      return;
    }

    if (ui.activeModal === "trash") {
      var trashed = getTrashedPages();
      var list = el("div", { class: "trash-list" });
      if (trashed.length === 0) {
        list.appendChild(el("div", { class: "search-empty" }, "La corbeille est vide."));
      } else {
        for (var t = 0; t < trashed.length; t += 1) {
          (function (p) {
            var openBtn = el(
              "button",
              {
                type: "button",
                class: "trash-item",
                "data-act": "ACT-008",
                "data-page-id": p.id,
              },
              el("span", { class: "page-icon", "aria-hidden": "true" }, p.icon || "📄"),
              el("span", { class: "trash-text" }, el("span", { class: "search-title" }, pageLabel(p)))
            );
            openBtn.addEventListener("click", function () {
              closeModal();
              selectPage(p.id);
            });
            list.appendChild(openBtn);
          })(trashed[t]);
        }
      }
      modal.appendChild(
        el(
          "div",
          { class: "trash" },
          el("div", { class: "modal-head" }, el("span", { style: "flex:1" }, "Corbeille"), closeBtn),
          list
        )
      );
      backdrop.appendChild(modal);
      root.replaceChildren(backdrop);
    }
  }

  function renderAll() {
    renderSidebar();
    renderMain();
    renderModal();
  }

  doc.getElementById("sidebar-scrim").addEventListener("click", function () {
    doc.body.classList.remove("sidebar-open");
  });

  doc.addEventListener("keydown", function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      ui.activeModal = "search";
      ui.searchQuery = "";
      renderModal();
    } else if (event.key === "Escape" && ui.activeModal) {
      ui.activeModal = null;
      renderModal();
    }
  });

  renderAll();
})(window, document);
