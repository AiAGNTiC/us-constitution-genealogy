// ── Bilingual Interactive Engine v7: Collapsible Tier 6 (Rectangular Event Cards), Strict Tier 1-4 Isolation & Continuous Event->Roots Lineage ──

document.addEventListener("DOMContentLoaded", () => {
  const LOCALES = window.GENEALOGY_LOCALES;
  if (!LOCALES || !LOCALES.fa || !LOCALES.en) return;

  // Header & Toolbar DOM
  const siteH1 = document.getElementById("siteH1");
  const siteH2 = document.getElementById("siteH2");
  const methodologyNote = document.getElementById("methodologyNote");
  const metaDesc = document.getElementById("metaDesc");
  const langBtns = document.querySelectorAll(".lang-btn");

  const treeWrapper = document.getElementById("treeWrapper");
  const treeContainer = document.getElementById("treeContainer");
  const svg = document.getElementById("edgesLayer");
  const searchInput = document.getElementById("nodeSearch");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const legendBar = document.getElementById("legendBar");
  const btnTraceDirect = document.getElementById("btnTraceDirect");
  const btnTraceLineage = document.getElementById("btnTraceLineage");
  const traceBtns = document.querySelectorAll(".trace-btn");
  const btnFocusToggle = document.getElementById("btnFocusToggle");
  const btnFocusLabel = document.getElementById("btnFocusLabel");
  const statusBanner = document.getElementById("statusBanner");
  const statusText = document.getElementById("statusText");
  const resetViewBtn = document.getElementById("resetViewBtn");

  // Collapsible Sources DOM
  const sourcesAccordion = document.getElementById("sourcesAccordion");
  const sourcesToggleBtn = document.getElementById("sourcesToggleBtn");
  const sourcesHeading = document.getElementById("sourcesHeading");
  const sourcesCountPill = document.getElementById("sourcesCountPill");
  const sourcesToggleHint = document.getElementById("sourcesToggleHint");
  const sourcesPanel = document.getElementById("sourcesPanel");
  const sourcesList = document.getElementById("sourcesList");
  const sourcesCaveat = document.getElementById("sourcesCaveat");

  // Off-Screen Edge Indicator Bars
  const offscreenTopBar = document.getElementById("offscreenTopBar");
  const offscreenTopLabel = document.getElementById("offscreenTopLabel");
  const offscreenTopChips = document.getElementById("offscreenTopChips");
  const offscreenBottomBar = document.getElementById("offscreenBottomBar");
  const offscreenBottomLabel = document.getElementById("offscreenBottomLabel");
  const offscreenBottomChips = document.getElementById("offscreenBottomChips");

  // Floating Selection Dock
  const selectionDock = document.getElementById("selectionDock");
  const dockTargetBtn = document.getElementById("dockTargetBtn");
  const dockColorDot = document.getElementById("dockColorDot");
  const dockTitle = document.getElementById("dockTitle");
  const dockTraceBtn = document.getElementById("dockTraceBtn");
  const dockFocusBtn = document.getElementById("dockFocusBtn");
  const dockDetailsBtn = document.getElementById("dockDetailsBtn");
  const dockCloseBtn = document.getElementById("dockCloseBtn");

  // Drawer DOM
  const drawer = document.getElementById("detailDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const drawerLevelPill = document.getElementById("drawerLevelPill");
  const drawerBadges = document.getElementById("drawerBadges");
  const drawerTitle = document.getElementById("drawerTitle");
  const drawerSubtitle = document.getElementById("drawerSubtitle");
  const drawerYear = document.getElementById("drawerYear");
  const drawerBody = document.getElementById("drawerBody");
  const drawerNote = document.getElementById("drawerNote");
  const drawerNoteTitle = document.getElementById("drawerNoteTitle");
  const drawerNoteText = document.getElementById("drawerNoteText");
  const drawerTraceLabel = document.getElementById("drawerTraceLabel");
  const drawerTraceSwitch = document.getElementById("drawerTraceSwitch");
  const drawerPrinciplesSection = document.getElementById("drawerPrinciplesSection");
  const drawerPrinciplesHeading = document.getElementById("drawerPrinciplesHeading");
  const principlesCount = document.getElementById("principlesCount");
  const drawerPrincipleChips = document.getElementById("drawerPrincipleChips");
  const drawerIncomingHeading = document.getElementById("drawerIncomingHeading");
  const drawerOutgoingHeading = document.getElementById("drawerOutgoingHeading");
  const drawerIncomingList = document.getElementById("drawerIncomingList");
  const drawerOutgoingList = document.getElementById("drawerOutgoingList");
  const incomingCount = document.getElementById("incomingCount");
  const outgoingCount = document.getElementById("outgoingCount");
  const drawerRootsSection = document.getElementById("drawerRootsSection");
  const drawerRootsHeading = document.getElementById("drawerRootsHeading");
  const rootsCount = document.getElementById("rootsCount");
  const drawerRootChips = document.getElementById("drawerRootChips");

  const LEVEL_COLORS = {
    1: "#f59e0b",
    2: "#10b981",
    3: "#3b82f6",
    4: "#a855f7",
    5: "#f43f5e",
    6: "#06b6d4"
  };

  // ── Normalization & Formatting ──
  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/ة/g, "ه")
      .replace(/[أإآ]/g, "ا")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/\u200c/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatNumber(num) {
    if (state.lang === "fa") {
      return String(num).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
    }
    return String(num);
  }

  // Cross-language search index across ALL 87 nodes
  const combinedSearchIndex = new Map();
  ["fa", "en"].forEach((code) => {
    const D = LOCALES[code];
    D.nodes.forEach((n) => {
      const chunk = normalizeText([n.title, n.subtitle, n.year, n.summary, n.body, n.noteTitle, n.note].join(" "));
      combinedSearchIndex.set(n.id, (combinedSearchIndex.get(n.id) || "") + " " + chunk);
    });
    const cChunk = normalizeText([
      D.constitution.title,
      D.constitution.subtitle,
      D.constitution.majorNote,
      ...D.constitution.sections.flatMap((s) => [s.title, ...s.items.map((i) => i.label)])
    ].join(" "));
    combinedSearchIndex.set(D.constitution.id, (combinedSearchIndex.get(D.constitution.id) || "") + " " + cChunk);

    (D.events || []).forEach((ev) => {
      const eChunk = normalizeText([ev.title, ev.subtitle, ev.year, ev.summary, ev.body, ev.noteTitle, ev.note, ev.edgeReason].join(" "));
      combinedSearchIndex.set(ev.id, (combinedSearchIndex.get(ev.id) || "") + " " + eChunk);
    });
  });

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "en" || urlLang === "fa") return urlLang;
    try {
      const saved = localStorage.getItem("constitution_genealogy_lang");
      if (saved === "en" || saved === "fa") return saved;
    } catch (_) {}
    return "fa";
  }

  // ── Application State ──
  const state = {
    lang: detectInitialLang(),
    selectedId: null,         // Click-locked card (Tiers 1–4 or Tier 6)
    hoveredId: null,          // Hover preview
    traceMode: "direct",      // "direct" | "lineage"
    focusMode: false,         // Hide unrelated cards
    legendFilter: "all",      // "all" | "l1".."l6" | "debated"
    tier6Open: false,         // COLLAPSED by default! Expands only when user clicks an era tab
    activeEraTab: "featured", // Active tab once opened
    searchQuery: "",
    activePrincipleKey: null, // { secIdx, itemIdx }
    drawerNodeId: null,
    sourcesOpen: false
  };

  let DATA = LOCALES[state.lang];
  let allEdges = [];
  let coreEdgeCount = 0;
  let nodeMap = new Map();
  let levelMap = new Map();
  let principleMap = new Map();
  let principleToEvents = new Map();
  let incomingMap = new Map();
  let outgoingMap = new Map();
  let coreOutgoingMap = new Map(); // Only Tiers 1–5 edges (for strict bridging & Tier 1–4 isolation)
  let activeEdgeRegistry = new Map();

  function rebuildLocaleStructures() {
    DATA = LOCALES[state.lang];
    nodeMap = new Map();
    DATA.nodes.forEach((n) => nodeMap.set(n.id, n));
    nodeMap.set(DATA.constitution.id, {
      id: DATA.constitution.id,
      level: 5,
      title: DATA.constitution.title,
      subtitle: DATA.constitution.subtitle,
      year: DATA.ui.constitutionYear,
      body: DATA.ui.constitutionBody,
      noteTitle: DATA.constitution.majorNoteTitle,
      note: DATA.constitution.majorNote
    });

    (DATA.events || []).forEach((ev) => {
      nodeMap.set(ev.id, { ...ev, isEvent: true });
    });

    levelMap = new Map();
    DATA.levels.forEach((l) => levelMap.set(l.id, l));

    principleMap = new Map();
    principleToEvents = new Map();
    DATA.constitution.sections.forEach((sec, secIdx) => {
      sec.items.forEach((item, itemIdx) => {
        if (item.id) {
          principleMap.set(item.id, { secIdx, itemIdx, item });
          principleToEvents.set(item.id, []);
        }
      });
    });

    (DATA.events || []).forEach((ev) => {
      (ev.principles || []).forEach((pid) => {
        if (principleToEvents.has(pid)) principleToEvents.get(pid).push(ev.id);
      });
    });

    incomingMap = new Map();
    outgoingMap = new Map();
    coreOutgoingMap = new Map();
    nodeMap.forEach((_, id) => {
      incomingMap.set(id, []);
      outgoingMap.set(id, []);
      coreOutgoingMap.set(id, []);
    });

    coreEdgeCount = DATA.edges.length;
    allEdges = [
      ...DATA.edges.map((e) => ({ ...e, isCoreEdge: true })),
      ...(DATA.events || []).map((ev) => ({
        from: DATA.constitution.id,
        to: ev.id,
        reason: ev.edgeReason,
        isCoreEdge: false
      }))
    ];

    allEdges.forEach((edge, idx) => {
      edge.idx = idx;
      const fromNode = nodeMap.get(edge.from);
      edge.fromLevel = fromNode ? fromNode.level : 1;
      edge.colorClass = edge.type === "debated" ? "edge-debated" : `edge-l${edge.fromLevel}`;
      edge.pinClass = edge.type === "debated" ? "port-pin-debated" : `port-pin-l${edge.fromLevel}`;
      if (outgoingMap.has(edge.from)) outgoingMap.get(edge.from).push(edge);
      if (incomingMap.has(edge.to)) incomingMap.get(edge.to).push(edge);
      if (edge.isCoreEdge && coreOutgoingMap.has(edge.from)) {
        coreOutgoingMap.get(edge.from).push(edge);
      }
    });
  }

  // ── 1. Render Chrome, Sources & Tree ──
  function renderChrome() {
    const ui = DATA.ui;
    document.documentElement.lang = DATA.meta.lang;
    document.documentElement.dir = DATA.meta.dir;
    document.title = DATA.meta.pageTitle;
    if (metaDesc) metaDesc.setAttribute("content", DATA.meta.metaDescription);

    siteH1.textContent = ui.h1;
    siteH2.textContent = ui.h2;
    methodologyNote.innerHTML = ui.methodologyHtml;

    searchInput.placeholder = ui.searchPlaceholder;
    searchInput.setAttribute("aria-label", ui.searchAria);
    clearSearchBtn.setAttribute("aria-label", ui.clearSearchAria);
    btnTraceDirect.textContent = ui.traceDirect;
    btnTraceLineage.textContent = ui.traceLineage;
    btnFocusToggle.title = ui.focusToggleTitle;
    resetViewBtn.textContent = ui.resetView;

    dockTargetBtn.title = ui.dockBackTitle;
    dockDetailsBtn.textContent = ui.dockDetailsBtn;
    dockCloseBtn.setAttribute("aria-label", ui.dockDeselectAria);

    drawerClose.setAttribute("aria-label", ui.drawerCloseAria);
    drawerTraceLabel.textContent = ui.drawerTraceLabel;
    drawerPrinciplesHeading.textContent = ui.drawerRelatedPrinciplesTitle;
    drawerRootsHeading.textContent = ui.drawerIntellectualRootsTitle;
    drawerIncomingHeading.textContent = ui.drawerIncomingTitle;
    drawerOutgoingHeading.textContent = ui.drawerOutgoingTitle;

    sourcesHeading.textContent = ui.sourcesHeading;
    sourcesCountPill.textContent = ui.sourcesCountLabel(formatNumber(DATA.sources.length));
    sourcesCaveat.textContent = ui.sourcesCaveat;
    syncSourcesAccordion();

    const dotClasses = ["ancient", "religious", "enlighten", "founder", "final", "legacy"];
    const legendItems = [
      { filter: "all", dot: "all-line", label: ui.filterAll },
      ...DATA.levels.map((lvl, idx) => ({
        filter: lvl.key,
        dot: dotClasses[idx] || "legacy",
        label: lvl.title
      })),
      { filter: "debated", dot: "debated-line", label: ui.filterDebated }
    ];

    legendBar.innerHTML = legendItems
      .map(
        (it) => `
        <button type="button" class="legend-item${state.legendFilter === it.filter ? " active" : ""}" data-filter="${it.filter}">
          <span class="dot-line ${it.dot}"></span>${it.label}
        </button>`
      )
      .join("");

    langBtns.forEach((btn) => {
      const isCurrent = btn.dataset.lang === state.lang;
      btn.classList.toggle("active", isCurrent);
      btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
    });

    syncControlButtons();
  }

  function syncSourcesAccordion() {
    const ui = DATA.ui;
    sourcesAccordion.classList.toggle("open", state.sourcesOpen);
    sourcesToggleBtn.setAttribute("aria-expanded", state.sourcesOpen ? "true" : "false");
    sourcesPanel.hidden = !state.sourcesOpen;
    sourcesToggleHint.textContent = state.sourcesOpen ? ui.sourcesToggleHintOpen : ui.sourcesToggleHintClosed;
  }

  function renderTree() {
    treeContainer.innerHTML = "";

    DATA.levels.forEach((lvl) => {
      const section = document.createElement("section");
      section.className = "level";
      section.id = `level-${lvl.id}`;
      section.style.setProperty("--level-color", `var(${lvl.colorVar})`);

      const marker = document.createElement("div");
      marker.className = "level-marker";
      marker.innerHTML = `<span>${lvl.numFa}</span>${lvl.shortTitle}`;
      section.appendChild(marker);

      if (lvl.id < 5) {
        const row = document.createElement("div");
        row.className = "nodes-row";
        DATA.nodes
          .filter((n) => n.level === lvl.id)
          .forEach((node) => row.appendChild(createGenealogyCard(node)));
        section.appendChild(row);
      } else if (lvl.id === 5) {
        const row = document.createElement("div");
        row.className = "nodes-row";
        row.appendChild(createConstitutionCard());
        section.appendChild(row);
      } else if (lvl.id === 6) {
        section.appendChild(createTier6Container());
      }

      treeContainer.appendChild(section);
    });

    sourcesList.innerHTML = DATA.sources
      .map((s) => {
        if (typeof s === "string") return `<li>${s}</li>`;
        const linkHtml = s.url
          ? `<a class="source-link" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.linkLabel || "Link"} ↗</a>`
          : "";
        return `<li>${s.text}${linkHtml}</li>`;
      })
      .join("");
  }

  // Vertical Portrait Card for Tiers 1–4 (Genealogy Map)
  function createGenealogyCard(node) {
    const ui = DATA.ui;
    const el = document.createElement("article");
    el.className = `node l${node.level}${node.debated ? " debated" : ""}`;
    el.id = node.id;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-pressed", "false");
    el.setAttribute("aria-label", `${node.title} — ${ui.cardAriaSuffix}`);

    const inCnt = (incomingMap.get(node.id) || []).length;
    const outCnt = (coreOutgoingMap.get(node.id) || []).length;

    const badgesHtml = (node.badges || [])
      .map((b) => {
        if (b === "new") return `<span class="node-badge new">${ui.badgeNew}</span>`;
        if (b === "debated") return `<span class="node-badge debated">${ui.badgeDebated}</span>`;
        return "";
      })
      .join("");

    const detailsLabel = node.note ? `🔎 ${ui.cardDetailsBtn}` : ui.cardDetailsBtn;

    el.innerHTML = `
      <div class="node-header">
        <span class="node-title">${node.title}</span>
        <small class="node-subtitle">${node.subtitle}</small>
        ${badgesHtml ? `<div class="node-badges">${badgesHtml}</div>` : ""}
      </div>
      <div class="node-body">
        <p>${node.summary}</p>
      </div>
      <div class="node-meta-strip">
        <button type="button" class="card-details-btn${node.note ? " has-note" : ""}" aria-label="${ui.cardDetailsAria} ${node.title}">${detailsLabel}</button>
        <span class="conn-count" title="${ui.connTitle}">${formatNumber(inCnt)}↑ ${formatNumber(outCnt)}↓</span>
      </div>
      <div class="node-year">${node.year}</div>
    `;

    attachCardInteractions(el, node);
    return el;
  }

  // Distinct Horizontal Rectangular Dossier Card for Tier 6 Events
  function createEventCard(ev) {
    const ui = DATA.ui;
    const el = document.createElement("article");
    el.className = "node event-card l6";
    el.id = ev.id;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-pressed", "false");
    el.setAttribute("aria-label", `${ev.title} — ${ui.cardAriaSuffix}`);

    const detailsLabel = ev.note ? `🔎 ${ui.cardDetailsBtn}` : ui.cardDetailsBtn;
    const rootsCnt = (ev.roots || []).length;
    const starHtml = ev.featured ? `<span class="event-star-tag">★ ${ui.eventFeaturedBadge}</span>` : "";

    el.innerHTML = `
      <div class="event-year-col">
        <span class="event-year-text">${ev.year}</span>
        ${starHtml}
      </div>
      <div class="event-main-col">
        <div class="event-top-line">
          <span class="event-title">${ev.title}</span>
          <small class="event-subtitle">${ev.subtitle}</small>
        </div>
        <p class="event-summary">${ev.summary}</p>
        <div class="event-footer-row">
          <button type="button" class="card-details-btn${ev.note ? " has-note" : ""}" aria-label="${ui.cardDetailsAria} ${ev.title}">${detailsLabel}</button>
          <span class="event-roots-tag" title="${ui.drawerIntellectualRootsTitle}">${formatNumber(rootsCnt)}↑</span>
        </div>
      </div>
    `;

    attachCardInteractions(el, ev);
    return el;
  }

  function attachCardInteractions(el, node) {
    el.querySelector(".card-details-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      selectNode(node.id, { toggleIfSame: false, openDrawerPanel: true });
    });

    el.addEventListener("mouseenter", () => {
      if (state.selectedId || state.searchQuery || state.activePrincipleKey || state.legendFilter !== "all") return;
      state.hoveredId = node.id;
      updateEverything();
    });

    el.addEventListener("mouseleave", () => {
      if (state.hoveredId === node.id) {
        state.hoveredId = null;
        updateEverything();
      }
    });

    el.addEventListener("click", (e) => {
      e.stopPropagation();
      selectNode(node.id, { toggleIfSame: true, openDrawerPanel: false });
    });

    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectNode(node.id, { toggleIfSame: true, openDrawerPanel: false });
      }
    });
  }

  function createConstitutionCard() {
    const c = DATA.constitution;
    const ui = DATA.ui;
    const el = document.createElement("article");
    el.className = "node root l5";
    el.id = c.id;
    el.tabIndex = 0;

    const sectionsHtml = c.sections
      .map(
        (sec, sIdx) => `
        <div class="c-section">
          <h4>${sec.title}</h4>
          <ul>
            ${sec.items
              .map((item, iIdx) => {
                const evCount = item.id ? (principleToEvents.get(item.id) || []).length : 0;
                const badgeHtml = evCount > 0 ? `<span class="principle-event-badge">${formatNumber(evCount)}↓</span>` : "";
                return `
                <li>
                  <button type="button" class="principle-btn" data-sec="${sIdx}" data-item="${iIdx}" data-pid="${item.id || ""}">
                    ${item.label}${badgeHtml}
                  </button>
                </li>`;
              })
              .join("")}
          </ul>
        </div>`
      )
      .join("");

    el.innerHTML = `
      <div class="node-header">
        <span class="node-title">${c.title}</span>
        <small class="node-subtitle">${c.subtitle}</small>
      </div>
      <div class="node-body">
        <p class="root-hint">${ui.rootHint}</p>
        <div class="constitution-grid">${sectionsHtml}</div>
        <div class="major-note">
          <div class="major-note-title">🔎 ${c.majorNoteTitle}</div>
          <div>${c.majorNote}</div>
        </div>
      </div>
    `;

    el.querySelectorAll(".principle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const sIdx = Number(btn.dataset.sec);
        const iIdx = Number(btn.dataset.item);

        if (
          state.activePrincipleKey &&
          state.activePrincipleKey.secIdx === sIdx &&
          state.activePrincipleKey.itemIdx === iIdx
        ) {
          state.activePrincipleKey = null;
          state.focusMode = false;
        } else {
          closeDrawer();
          state.selectedId = null;
          state.hoveredId = null;
          state.searchQuery = "";
          searchInput.value = "";
          clearSearchBtn.hidden = true;
          state.legendFilter = "all";
          syncLegendButtons();
          state.activePrincipleKey = { secIdx: sIdx, itemIdx: iIdx };
        }
        updateEverything();
      });
    });

    return el;
  }

  // Tier 6 Container: Starts COLLAPSED (just sleek era tabs bar); opens on tab click!
  function createTier6Container() {
    const ui = DATA.ui;
    const container = document.createElement("div");
    container.className = "tier6-content";

    const header = document.createElement("div");
    header.className = "era-header-block";

    const sub = document.createElement("p");
    sub.className = "era-subtitle";
    sub.textContent = ui.eraSectionSubtitle;
    header.appendChild(sub);

    const barRow = document.createElement("div");
    barRow.className = "era-bar-row";

    const tabsBar = document.createElement("div");
    tabsBar.className = "era-tabs-bar";
    tabsBar.id = "eraTabsBar";
    tabsBar.setAttribute("role", "tablist");

    (DATA.eventEras || []).forEach((era) => {
      const cnt = countEventsInEra(era.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "era-tab-btn";
      btn.dataset.era = era.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", "false");
      btn.innerHTML = `<span>${era.label}</span><span class="era-tab-count">${formatNumber(cnt)}</span>`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        // Clicking the currently open tab collapses Tier 6 cleanly!
        if (state.tier6Open && state.activeEraTab === era.id && !state.activePrincipleKey && !state.searchQuery) {
          collapseTier6();
          return;
        }
        state.tier6Open = true;
        state.activeEraTab = era.id;
        // Clear any selected event that does not belong to the newly chosen era tab
        if (state.selectedId && nodeMap.get(state.selectedId)?.isEvent) {
          const ev = nodeMap.get(state.selectedId);
          if (!eventBelongsToTab(ev, era.id)) {
            state.selectedId = null;
            state.focusMode = false;
            closeDrawer();
          }
        }
        renderTier6EventsRow(true);
        updateEverything();
      });
      tabsBar.appendChild(btn);
    });
    barRow.appendChild(tabsBar);

    const collapseBtn = document.createElement("button");
    collapseBtn.type = "button";
    collapseBtn.className = "era-collapse-btn";
    collapseBtn.id = "eraCollapseBtn";
    collapseBtn.textContent = ui.eraCollapseBtn;
    collapseBtn.hidden = !state.tier6Open;
    collapseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      collapseTier6();
    });
    barRow.appendChild(collapseBtn);

    header.appendChild(barRow);

    const autoBanner = document.createElement("button");
    autoBanner.type = "button";
    autoBanner.className = "era-auto-banner";
    autoBanner.id = "eraAutoBanner";
    autoBanner.hidden = true;
    autoBanner.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!state.tier6Open) {
        state.tier6Open = true;
        renderTier6EventsRow(true);
        updateEverything();
      }
    });
    header.appendChild(autoBanner);

    container.appendChild(header);

    const eventsWrap = document.createElement("div");
    eventsWrap.className = "tier6-events-wrap";
    eventsWrap.id = "tier6EventsWrap";
    eventsWrap.hidden = !state.tier6Open;

    const eventsRow = document.createElement("div");
    eventsRow.className = "nodes-row tier6-events-row";
    eventsRow.id = "tier6EventsRow";
    eventsWrap.appendChild(eventsRow);

    container.appendChild(eventsWrap);
    return container;
  }

  function collapseTier6() {
    state.tier6Open = false;
    if (state.selectedId && nodeMap.get(state.selectedId)?.isEvent) {
      state.selectedId = null;
      state.focusMode = false;
      closeDrawer();
    }
    if (state.legendFilter === "l6") {
      state.legendFilter = "all";
      syncLegendButtons();
    }
    renderTier6EventsRow(true);
    updateEverything();
  }

  function countEventsInEra(eraId) {
    const evs = DATA.events || [];
    if (eraId === "all") return evs.length;
    if (eraId === "featured") return evs.filter((e) => e.featured).length;
    return evs.filter((e) => e.era === eraId).length;
  }

  function eventBelongsToTab(ev, tabId) {
    if (tabId === "all") return true;
    if (tabId === "featured") return Boolean(ev.featured);
    return ev.era === tabId;
  }

  function getDisplayedTier6State() {
    const allEvs = DATA.events || [];
    const ui = DATA.ui;

    if (state.searchQuery) {
      const q = normalizeText(state.searchQuery);
      const hits = allEvs.filter((ev) => (combinedSearchIndex.get(ev.id) || "").includes(q));
      return {
        events: state.tier6Open ? hits : [],
        isAutoFiltered: true,
        bannerText: hits.length > 0
          ? (state.tier6Open ? ui.eraAutoFilterNote(formatNumber(hits.length)) : ui.eraSearchCollapsedHint(formatNumber(hits.length)))
          : "",
        bannerClickable: !state.tier6Open && hits.length > 0
      };
    }

    if (state.activePrincipleKey) {
      const { secIdx, itemIdx } = state.activePrincipleKey;
      const item = DATA.constitution.sections[secIdx]?.items[itemIdx];
      if (item && item.id) {
        const linkedIds = new Set(principleToEvents.get(item.id) || []);
        const hits = allEvs.filter((ev) => linkedIds.has(ev.id));
        return {
          events: state.tier6Open ? hits : [],
          isAutoFiltered: true,
          bannerText: hits.length > 0
            ? (state.tier6Open ? ui.eraAutoFilterNote(formatNumber(hits.length)) : ui.eraPrincipleCollapsedHint(formatNumber(hits.length)))
            : "",
          bannerClickable: !state.tier6Open && hits.length > 0
        };
      }
    }

    if (!state.tier6Open) {
      return { events: [], isAutoFiltered: false, bannerText: "", bannerClickable: false };
    }

    const filtered = allEvs.filter((ev) => eventBelongsToTab(ev, state.activeEraTab) || ev.id === state.selectedId);
    return { events: filtered, isAutoFiltered: false, bannerText: "", bannerClickable: false };
  }

  let lastTier6Key = "";
  function renderTier6EventsRow(force = false) {
    const level6Sec = document.getElementById("level-6");
    const wrap = document.getElementById("tier6EventsWrap");
    const row = document.getElementById("tier6EventsRow");
    const tabsBar = document.getElementById("eraTabsBar");
    const collapseBtn = document.getElementById("eraCollapseBtn");
    const autoBanner = document.getElementById("eraAutoBanner");
    if (!row || !wrap) return;

    const { events, isAutoFiltered, bannerText, bannerClickable } = getDisplayedTier6State();

    if (level6Sec) level6Sec.classList.toggle("tier6-collapsed", !state.tier6Open);
    wrap.hidden = !state.tier6Open;
    if (collapseBtn) collapseBtn.hidden = !state.tier6Open;

    if (autoBanner) {
      if (bannerText) {
        autoBanner.textContent = bannerText;
        autoBanner.classList.toggle("clickable", bannerClickable);
        autoBanner.hidden = false;
      } else {
        autoBanner.hidden = true;
      }
    }

    if (tabsBar) {
      tabsBar.querySelectorAll(".era-tab-btn").forEach((btn) => {
        const active = state.tier6Open && !isAutoFiltered && btn.dataset.era === state.activeEraTab;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    const renderKey = `${state.lang}|${state.tier6Open}|${isAutoFiltered}|${events.map((e) => e.id).join(",")}`;
    if (!force && renderKey === lastTier6Key) return;
    lastTier6Key = renderKey;

    row.innerHTML = "";
    events.forEach((ev) => {
      row.appendChild(createEventCard({ ...ev, isEvent: true }));
    });
  }

  // ── 2. Graph Traversal ──
  // Rule A: Tiers 1–4 NEVER connect down to Tier 6 (terminate cleanly at Tier 5 Constitution!)
  // Rule B: Clicking ANY Tier 6 Event IMMEDIATELY traces its complete continuous pathway up into Tiers 1–4!
  function computeEventUpwardSubgraph(evNode, expandAllAncestors = false) {
    const roots = new Set(evNode.roots || []);
    const nodeDists = new Map([[evNode.id, 0], [DATA.constitution.id, 1]]);
    const edgeDists = new Map();

    // Direct Constitution -> Event edge
    (incomingMap.get(evNode.id) || []).forEach((e) => edgeDists.set(e.idx, 1));

    // For every root of this event, find the shortest directed path to node-constitution
    // preferring paths through other nodes already in `roots` so ZERO roots are ever unbridged!
    const bridgedNodes = new Set([DATA.constitution.id, ...roots]);
    const bridgedEdgeIdxs = new Set();

    roots.forEach((r) => {
      const queue = [[r, [r], []]];
      const visited = new Set([r]);
      let found = null;
      while (queue.length) {
        const [curr, nPath, ePath] = queue.shift();
        if (curr === DATA.constitution.id) {
          found = { nPath, ePath };
          break;
        }
        const outs = [...(coreOutgoingMap.get(curr) || [])];
        outs.sort((a, b) => {
          const aPref = a.to === DATA.constitution.id || roots.has(a.to) ? 0 : 1;
          const bPref = b.to === DATA.constitution.id || roots.has(b.to) ? 0 : 1;
          return aPref - bPref;
        });
        for (const e of outs) {
          if (!visited.has(e.to)) {
            visited.add(e.to);
            queue.push([e.to, [...nPath, e.to], [...ePath, e.idx]]);
          }
        }
      }
      if (found) {
        found.nPath.forEach((nid) => bridgedNodes.add(nid));
        found.ePath.forEach((eidx) => bridgedEdgeIdxs.add(eidx));
      }
    });

    // Include any core edge connecting two nodes inside `bridgedNodes`
    for (let i = 0; i < coreEdgeCount; i++) {
      const e = allEdges[i];
      if (bridgedNodes.has(e.from) && bridgedNodes.has(e.to)) {
        bridgedEdgeIdxs.add(e.idx);
      }
    }

    bridgedNodes.forEach((nid) => {
      if (nid === DATA.constitution.id) return;
      const n = nodeMap.get(nid);
      nodeDists.set(nid, n && n.level === 4 ? 1 : 2);
    });
    bridgedEdgeIdxs.forEach((eidx) => {
      const e = allEdges[eidx];
      edgeDists.set(eidx, e.to === DATA.constitution.id ? 1 : 2);
    });

    // In Full Lineage mode, also expand all upstream ancestors of the event's roots back to Tier 1
    if (expandAllAncestors) {
      const upQ = [...bridgedNodes].filter((id) => id !== DATA.constitution.id).map((id) => [id, 2]);
      const upVis = new Set(bridgedNodes);
      while (upQ.length) {
        const [curr, d] = upQ.shift();
        for (const e of incomingMap.get(curr) || []) {
          if (!e.isCoreEdge) continue;
          edgeDists.set(e.idx, Math.min(edgeDists.get(e.idx) ?? 99, d + 1));
          if (!upVis.has(e.from)) {
            upVis.add(e.from);
            nodeDists.set(e.from, Math.min(nodeDists.get(e.from) ?? 99, d + 1));
            upQ.push([e.from, d + 1]);
          }
        }
      }
    }

    return {
      nodes: nodeDists,
      edgeDists,
      linkedPrinciples: new Set(evNode.principles || [])
    };
  }

  function computeDirect(id) {
    const node = nodeMap.get(id);

    // Clicking a Tier 6 Event IMMEDIATELY shows its full continuous pathway up into Tiers 1–4!
    if (node && node.isEvent) {
      return computeEventUpwardSubgraph(node, false);
    }

    // Tiers 1–4: STRICTLY use core edges only (never connect down to Tier 6!)
    const nodes = new Map([[id, 0]]);
    const edgeDists = new Map();
    (incomingMap.get(id) || []).forEach((e) => {
      if (!e.isCoreEdge) return;
      nodes.set(e.from, 1);
      edgeDists.set(e.idx, 1);
    });
    (coreOutgoingMap.get(id) || []).forEach((e) => {
      nodes.set(e.to, 1);
      edgeDists.set(e.idx, 1);
    });
    return { nodes, edgeDists, linkedPrinciples: new Set() };
  }

  function computeFullLineage(id) {
    const node = nodeMap.get(id);

    if (node && node.isEvent) {
      return computeEventUpwardSubgraph(node, true);
    }

    // Tiers 1–4 Full Lineage: strictly stays inside Tiers 1–5 (stops at Constitution, NEVER touches Tier 6!)
    const nodes = new Map([[id, 0]]);
    const edgeDists = new Map();

    const upQueue = [[id, 0]];
    const upVisited = new Set([id]);
    while (upQueue.length) {
      const [curr, dist] = upQueue.shift();
      for (const e of incomingMap.get(curr) || []) {
        if (!e.isCoreEdge) continue;
        edgeDists.set(e.idx, Math.min(edgeDists.get(e.idx) ?? 99, dist + 1));
        if (!upVisited.has(e.from)) {
          upVisited.add(e.from);
          nodes.set(e.from, Math.min(nodes.get(e.from) ?? 99, dist + 1));
          upQueue.push([e.from, dist + 1]);
        }
      }
    }

    const downQueue = [[id, 0]];
    const downVisited = new Set([id]);
    while (downQueue.length) {
      const [curr, dist] = downQueue.shift();
      if (curr === DATA.constitution.id) continue;
      for (const e of coreOutgoingMap.get(curr) || []) {
        edgeDists.set(e.idx, Math.min(edgeDists.get(e.idx) ?? 99, dist + 1));
        if (!downVisited.has(e.to)) {
          downVisited.add(e.to);
          nodes.set(e.to, Math.min(nodes.get(e.to) ?? 99, dist + 1));
          downQueue.push([e.to, dist + 1]);
        }
      }
    }

    return { nodes, edgeDists, linkedPrinciples: new Set() };
  }

  function computeHighlightModel() {
    const ui = DATA.ui;

    // 1. Search
    if (state.searchQuery) {
      const q = normalizeText(state.searchQuery);
      const matched = new Map();
      nodeMap.forEach((n, id) => {
        if (n.isEvent && !state.tier6Open) return;
        if ((combinedSearchIndex.get(id) || "").includes(q)) matched.set(id, 0);
      });
      return {
        mode: "search",
        activeNodes: matched,
        activeEdges: new Map(),
        linkedPrinciples: new Set(),
        dimSpine: true,
        allowFocus: false,
        bannerMsg: ui.statusSearch(state.searchQuery, formatNumber(matched.size))
      };
    }

    // 2. Active Constitutional Principle
    if (state.activePrincipleKey) {
      const { secIdx, itemIdx } = state.activePrincipleKey;
      const item = DATA.constitution.sections[secIdx]?.items[itemIdx];
      if (item) {
        const pNodes = new Map();
        item.nodes.forEach((id) => pNodes.set(id, id === DATA.constitution.id ? 0 : 1));
        const linkedEvIds = item.id ? (principleToEvents.get(item.id) || []) : [];

        // ONLY attach Tier 6 events & edges if Tier 6 is actually OPEN!
        if (state.tier6Open) {
          linkedEvIds.forEach((evId) => pNodes.set(evId, 1));
        }

        const pEdges = new Map();
        allEdges.forEach((e) => {
          if (!e.isCoreEdge && !state.tier6Open) return;
          if (pNodes.has(e.from) && pNodes.has(e.to)) pEdges.set(e.idx, 1);
        });

        const msg = state.tier6Open && linkedEvIds.length > 0
          ? ui.statusPrincipleWithEvents(item.label, formatNumber(linkedEvIds.length))
          : ui.statusPrinciple(item.label);

        return {
          mode: "principle",
          principleLabel: item.label,
          activeNodes: pNodes,
          activeEdges: pEdges,
          linkedPrinciples: new Set(item.id ? [item.id] : []),
          dimSpine: true,
          allowFocus: true,
          bannerMsg: msg
        };
      }
    }

    // 3. Selected or Hovered Node
    const focusId = state.selectedId || state.hoveredId;
    if (focusId) {
      const focusedNode = nodeMap.get(focusId);
      const graph = state.traceMode === "lineage" ? computeFullLineage(focusId) : computeDirect(focusId);
      const title = focusedNode?.title || "";
      const modeLabel = state.traceMode === "lineage" ? ui.traceLineage : ui.traceDirect;
      const msg = state.selectedId
        ? (focusedNode?.isEvent ? ui.statusEventSelected(title) : ui.statusPinned(title, modeLabel))
        : "";
      return {
        mode: state.selectedId ? "selected" : "hover",
        focusId,
        activeNodes: graph.nodes,
        activeEdges: graph.edgeDists,
        linkedPrinciples: graph.linkedPrinciples,
        dimSpine: true,
        allowFocus: Boolean(state.selectedId),
        bannerMsg: msg
      };
    }

    // 4. Legend Filter
    if (state.legendFilter !== "all") {
      const f = state.legendFilter;
      if (f === "debated") {
        const dNodes = new Map();
        const dEdges = new Map();
        DATA.nodes.forEach((n) => { if (n.debated) dNodes.set(n.id, 0); });
        allEdges.forEach((e) => {
          if (e.type === "debated") {
            dNodes.set(e.from, 1);
            dNodes.set(e.to, 1);
            dEdges.set(e.idx, 1);
          }
        });
        return {
          mode: "filter",
          activeNodes: dNodes,
          activeEdges: dEdges,
          linkedPrinciples: new Set(),
          dimSpine: true,
          allowFocus: false,
          bannerMsg: ui.statusDebated
        };
      } else {
        const levelNum = Number(f.replace("l", ""));
        const lNodes = new Map();
        const lEdges = new Map();
        nodeMap.forEach((n, id) => {
          if (n.level === levelNum) lNodes.set(id, 0);
        });
        if (levelNum === 6 && state.tier6Open) {
          lNodes.set(DATA.constitution.id, 1);
        }
        allEdges.forEach((e) => {
          if (!e.isCoreEdge && (levelNum !== 6 || !state.tier6Open)) return;
          const fromLvl = nodeMap.get(e.from)?.level;
          const toLvl = nodeMap.get(e.to)?.level;
          const match =
            (levelNum < 6 && e.isCoreEdge && (fromLvl === levelNum || (levelNum === 5 && toLvl === 5))) ||
            (levelNum === 6 && state.tier6Open && toLvl === 6);
          if (match) {
            lEdges.set(e.idx, 1);
            if (!lNodes.has(e.from)) lNodes.set(e.from, 1);
            if (!lNodes.has(e.to)) lNodes.set(e.to, 1);
          }
        });
        const lvlObj = levelMap.get(levelNum);
        return {
          mode: "filter",
          activeNodes: lNodes,
          activeEdges: lEdges,
          linkedPrinciples: new Set(),
          dimSpine: true,
          allowFocus: false,
          bannerMsg: ui.statusLevel(lvlObj.numFa, lvlObj.title)
        };
      }
    }

    // 5. Calm Resting State
    return {
      mode: "idle",
      activeNodes: null,
      activeEdges: new Map(),
      linkedPrinciples: new Set(),
      dimSpine: false,
      allowFocus: false,
      bannerMsg: ""
    };
  }

  // ── 3. Plan 2 Bundled Spine + Zero-Overlap Orthogonal Active Router ──
  function getRectRelative(el) {
    const wRect = treeWrapper.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return {
      left: r.left - wRect.left,
      right: r.right - wRect.left,
      top: r.top - wRect.top,
      bottom: r.bottom - wRect.top,
      cx: r.left + r.width / 2 - wRect.left,
      cy: r.top + r.height / 2 - wRect.top,
      width: r.width,
      height: r.height
    };
  }

  function buildRoundedOrthogonalPath(rawPts, cornerRadius = 8) {
    const pts = [];
    for (const p of rawPts) {
      const prev = pts[pts.length - 1];
      if (!prev || Math.hypot(p.x - prev.x, p.y - prev.y) > 0.8) pts.push(p);
    }
    const clean = [];
    for (let i = 0; i < pts.length; i++) {
      const prev = clean[clean.length - 1];
      const curr = pts[i];
      const next = pts[i + 1];
      if (prev && next) {
        const sameX = Math.abs(prev.x - curr.x) < 0.8 && Math.abs(curr.x - next.x) < 0.8;
        const sameY = Math.abs(prev.y - curr.y) < 0.8 && Math.abs(curr.y - next.y) < 0.8;
        if (sameX || sameY) continue;
      }
      clean.push(curr);
    }
    if (clean.length < 2) return "";

    let d = `M ${clean[0].x.toFixed(1)} ${clean[0].y.toFixed(1)}`;
    for (let i = 1; i < clean.length - 1; i++) {
      const p0 = clean[i - 1];
      const p1 = clean[i];
      const p2 = clean[i + 1];
      const v1x = p0.x - p1.x;
      const v1y = p0.y - p1.y;
      const v2x = p2.x - p1.x;
      const v2y = p2.y - p1.y;
      const len1 = Math.hypot(v1x, v1y);
      const len2 = Math.hypot(v2x, v2y);
      const r = Math.min(cornerRadius, len1 / 2, len2 / 2);

      const ax = p1.x + (v1x / len1) * r;
      const ay = p1.y + (v1y / len1) * r;
      const bx = p1.x + (v2x / len2) * r;
      const by = p1.y + (v2y / len2) * r;
      d += ` L ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
    }
    const last = clean[clean.length - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    return d;
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }

  let currentModel = null;

  function drawGraph(model) {
    svg.innerHTML = "";
    activeEdgeRegistry.clear();
    if (!model) return;

    const wWidth = treeWrapper.clientWidth;
    if (wWidth < 50) return;

    const rects = new Map();
    const visibleCards = [];
    nodeMap.forEach((node, id) => {
      // Never measure Tier 6 when collapsed!
      if (node.isEvent && !state.tier6Open) return;
      const el = document.getElementById(id);
      if (!el || el.classList.contains("focus-hidden") || el.offsetParent === null) return;
      const r = getRectRelative(el);
      rects.set(id, r);
      visibleCards.push({ id, node, rect: r });
    });

    if (!visibleCards.length) return;
    visibleCards.sort((a, b) => a.rect.top - b.rect.top || a.rect.left - b.rect.left);

    const rows = [];
    for (const item of visibleCards) {
      const lastRow = rows[rows.length - 1];
      if (!lastRow || Math.abs(item.rect.top - lastRow.top) > 45) {
        rows.push({
          index: rows.length,
          level: item.node.level,
          top: item.rect.top,
          bottom: item.rect.bottom,
          left: item.rect.left,
          right: item.rect.right,
          cards: [item]
        });
      } else {
        lastRow.top = Math.min(lastRow.top, item.rect.top);
        lastRow.bottom = Math.max(lastRow.bottom, item.rect.bottom);
        lastRow.left = Math.min(lastRow.left, item.rect.left);
        lastRow.right = Math.max(lastRow.right, item.rect.right);
        lastRow.cards.push(item);
      }
    }

    const cardRowIndex = new Map();
    rows.forEach((row) => row.cards.forEach((c) => cardRowIndex.set(c.id, row.index)));

    const eraHeaderEl = document.querySelector(".era-header-block");
    const eraHeaderRect = (eraHeaderEl && eraHeaderEl.offsetParent !== null) ? getRectRelative(eraHeaderEl) : null;

    const corridors = [];
    corridors.push({
      y: Math.max(8, rows[0].top - 22),
      minY: Math.max(4, rows[0].top - 34),
      maxY: rows[0].top - 8
    });
    for (let i = 1; i < rows.length; i++) {
      let topGap = rows[i - 1].bottom;
      const botGap = rows[i].top;
      if (eraHeaderRect && rows[i - 1].level === 5 && rows[i].level === 6 && eraHeaderRect.bottom < botGap - 6) {
        topGap = eraHeaderRect.bottom;
      }
      corridors.push({
        y: (topGap + botGap) / 2,
        minY: topGap + 5,
        maxY: botGap - 5
      });
    }
    const lastR = rows[rows.length - 1];
    corridors.push({
      y: lastR.bottom + 22,
      minY: lastR.bottom + 8,
      maxY: lastR.bottom + 36
    });

    // 2. Plan 2 Bundled Spine Layer — ONLY between Tiers 1–5 (ZERO spine lines inside or above Tier 6!)
    const spineGroup = svgEl("g", { class: `spine-layer${model.dimSpine ? " dimmed" : ""}` });

    for (let r = 0; r < rows.length - 1; r++) {
      const upperRow = rows[r];
      const lowerRow = rows[r + 1];

      // Never draw resting spine lines touching Tier 6 (keeps Tier 6 ultra-clean and distinct!)
      if (upperRow.level >= 5 || lowerRow.level >= 6) continue;

      const corrY = corridors[r + 1].y;
      const lvl = Math.min(4, upperRow.level);

      const upperXs = [];
      const lowerXs = [];

      upperRow.cards.forEach((c) => {
        const hasOut = (coreOutgoingMap.get(c.id) || []).some((e) => rects.has(e.to));
        if (hasOut) upperXs.push({ x: c.rect.cx, y: c.rect.bottom });
      });

      lowerRow.cards.forEach((c) => {
        const hasIn = (incomingMap.get(c.id) || []).some((e) => e.isCoreEdge && rects.has(e.from));
        if (hasIn) lowerXs.push({ x: c.rect.cx, y: c.rect.top });
      });

      const allXs = [...upperXs.map((p) => p.x), ...lowerXs.map((p) => p.x)];
      if (allXs.length < 2) {
        if (upperXs.length === 1 && lowerXs.length === 1) {
          const p1 = upperXs[0];
          const p2 = lowerXs[0];
          const d = buildRoundedOrthogonalPath([
            { x: p1.x, y: p1.y },
            { x: p1.x, y: corrY },
            { x: p2.x, y: corrY },
            { x: p2.x, y: p2.y }
          ], 7);
          spineGroup.appendChild(svgEl("path", { d, class: `spine-rail spine-l${lvl}` }));
        }
        continue;
      }

      const xMin = Math.min(...allXs);
      const xMax = Math.max(...allXs);

      spineGroup.appendChild(svgEl("line", {
        x1: xMin.toFixed(1), y1: corrY.toFixed(1), x2: xMax.toFixed(1), y2: corrY.toFixed(1),
        class: `spine-rail spine-l${lvl}`
      }));

      upperXs.forEach((p) => {
        spineGroup.appendChild(svgEl("line", {
          x1: p.x.toFixed(1), y1: p.y.toFixed(1), x2: p.x.toFixed(1), y2: corrY.toFixed(1),
          class: `spine-stem spine-l${lvl}`
        }));
        spineGroup.appendChild(svgEl("circle", {
          cx: p.x.toFixed(1), cy: corrY.toFixed(1), r: "1.9", class: `spine-dot spine-dot-l${lvl}`
        }));
      });

      lowerXs.forEach((p) => {
        spineGroup.appendChild(svgEl("line", {
          x1: p.x.toFixed(1), y1: corrY.toFixed(1), x2: p.x.toFixed(1), y2: p.y.toFixed(1),
          class: `spine-stem spine-l${lvl}`
        }));
        spineGroup.appendChild(svgEl("circle", {
          cx: p.x.toFixed(1), cy: corrY.toFixed(1), r: "1.9", class: `spine-dot spine-dot-l${lvl}`
        }));
      });
    }

    svg.appendChild(spineGroup);

    // 3. Active Zero-Overlap Orthogonal Routed Paths
    if (!model.activeEdges || model.activeEdges.size === 0) return;

    const activeEdgesList = [];
    model.activeEdges.forEach((dist, edgeIdx) => {
      const edge = allEdges[edgeIdx];
      if (!edge) return;
      if (!rects.has(edge.from) || !rects.has(edge.to)) return;
      activeEdgesList.push({ edge, dist });
    });

    if (!activeEdgesList.length) return;
    activeEdgesList.sort((a, b) => b.dist - a.dist);

    const outPortsByCard = new Map();
    const inPortsByCard = new Map();

    activeEdgesList.forEach(({ edge }) => {
      const fr = cardRowIndex.get(edge.from);
      const tr = cardRowIndex.get(edge.to);
      const isSameRow = fr === tr;
      const outKey = isSameRow ? `${edge.from}:top` : `${edge.from}:bot`;
      const inKey = `${edge.to}:top`;

      if (!outPortsByCard.has(outKey)) outPortsByCard.set(outKey, []);
      outPortsByCard.get(outKey).push(edge);
      if (!inPortsByCard.has(inKey)) inPortsByCard.set(inKey, []);
      inPortsByCard.get(inKey).push(edge);
    });

    const outPortX = new Map();
    const inPortX = new Map();

    function assignDistributedX(groupMap, targetMap, sortByOtherEnd) {
      groupMap.forEach((edgesArr, key) => {
        const cardId = key.split(":")[0];
        const rect = rects.get(cardId);
        edgesArr.sort((a, b) => {
          const ax = rects.get(sortByOtherEnd === "to" ? a.to : a.from).cx;
          const bx = rects.get(sortByOtherEnd === "to" ? b.to : b.from).cx;
          return ax - bx;
        });
        const count = edgesArr.length;
        const usableWidth = Math.max(20, rect.width - 44);
        const step = count > 1 ? Math.min(20, usableWidth / (count - 1)) : 0;
        const totalSpan = step * (count - 1);
        const startX = rect.cx - totalSpan / 2;
        edgesArr.forEach((e, idx) => targetMap.set(e.idx, startX + idx * step));
      });
    }

    assignDistributedX(outPortsByCard, outPortX, "to");
    assignDistributedX(inPortsByCard, inPortX, "from");

    const globalMinLeft = Math.min(...visibleCards.map((c) => c.rect.left));
    const globalMaxRight = Math.max(...visibleCards.map((c) => c.rect.right));
    const leftHighwayOuter = Math.max(6, globalMinLeft - 12);
    const rightHighwayOuter = Math.min(wWidth - 6, globalMaxRight + 12);

    const corridorUseCount = new Map();
    let leftHwCount = 0;
    let rightHwCount = 0;

    function allocCorridorY(cIdx) {
      const corr = corridors[Math.max(0, Math.min(corridors.length - 1, cIdx))];
      const n = corridorUseCount.get(cIdx) || 0;
      corridorUseCount.set(cIdx, n + 1);
      const dir = n % 2 === 0 ? 1 : -1;
      const mag = Math.ceil(n / 2) * 4.5;
      const rawY = corr.y + (n === 0 ? 0 : dir * mag);
      return Math.max(corr.minY, Math.min(corr.maxY, rawY));
    }

    function allocHighwayX(side) {
      if (side === "left") {
        const idx = leftHwCount++;
        return Math.max(5, leftHighwayOuter - (idx % 6) * 5);
      } else {
        const idx = rightHwCount++;
        return Math.min(wWidth - 5, rightHighwayOuter + (idx % 6) * 5);
      }
    }

    const activeGroup = svgEl("g", { class: "active-edges-layer" });
    const pinGroup = svgEl("g", { class: "active-pins-layer" });
    const hitGroup = svgEl("g", { class: "active-hits-layer" });

    const midX = wWidth / 2;

    activeEdgesList.forEach(({ edge, dist }) => {
      const rFrom = rects.get(edge.from);
      const rTo = rects.get(edge.to);
      const fromRow = cardRowIndex.get(edge.from);
      const toRow = cardRowIndex.get(edge.to);

      const x1 = outPortX.get(edge.idx) ?? rFrom.cx;
      const x2 = inPortX.get(edge.idx) ?? rTo.cx;
      let y1, y2, waypoints;

      const isConstToEvent = edge.from === DATA.constitution.id && nodeMap.get(edge.to)?.level === 6;

      if (fromRow === toRow) {
        y1 = rFrom.top;
        y2 = rTo.top;
        const laneY = allocCorridorY(fromRow);
        waypoints = [
          { x: x1, y: y1 },
          { x: x1, y: laneY },
          { x: x2, y: laneY },
          { x: x2, y: y2 }
        ];
      } else if (isConstToEvent) {
        // Route cleanly below Constitution -> outer Side Highway (completely bypassing Era Tabs!) -> corridor above target event -> event top!
        y1 = rFrom.bottom;
        y2 = rTo.top;
        const exitY = rFrom.bottom + 14;
        const enterY = allocCorridorY(toRow);
        const side = x2 < midX ? "left" : "right";
        const hwX = allocHighwayX(side);
        waypoints = [
          { x: x1, y: y1 },
          { x: x1, y: exitY },
          { x: hwX, y: exitY },
          { x: hwX, y: enterY },
          { x: x2, y: enterY },
          { x: x2, y: y2 }
        ];
      } else if (toRow === fromRow + 1) {
        y1 = rFrom.bottom;
        y2 = rTo.top;
        if (Math.abs(x1 - x2) < 6) {
          const mx = (x1 + x2) / 2;
          waypoints = [{ x: mx, y: y1 }, { x: mx, y: y2 }];
        } else {
          const laneY = allocCorridorY(toRow);
          waypoints = [
            { x: x1, y: y1 },
            { x: x1, y: laneY },
            { x: x2, y: laneY },
            { x: x2, y: y2 }
          ];
        }
      } else {
        y1 = rFrom.bottom;
        y2 = rTo.top;
        const exitY = allocCorridorY(fromRow + 1);
        const enterY = allocCorridorY(toRow);
        const side = (x1 + x2) / 2 < midX ? "left" : "right";
        const hwX = allocHighwayX(side);
        waypoints = [
          { x: x1, y: y1 },
          { x: x1, y: exitY },
          { x: hwX, y: exitY },
          { x: hwX, y: enterY },
          { x: x2, y: enterY },
          { x: x2, y: y2 }
        ];
      }

      const d = buildRoundedOrthogonalPath(waypoints, 8);
      if (!d) return;

      const tierCls = dist === 1 ? "primary" : "secondary";
      const pathEl = svgEl("path", {
        d,
        class: `active-edge-line ${tierCls} ${edge.colorClass}`
      });
      const hitEl = svgEl("path", {
        d,
        class: "edge-hit",
        "data-idx": String(edge.idx)
      });

      activeGroup.appendChild(pathEl);
      hitGroup.appendChild(hitEl);
      activeEdgeRegistry.set(edge.idx, { edge, pathEl });

      const pinR = dist === 1 ? "2.6" : "2.0";
      pinGroup.appendChild(svgEl("circle", { cx: waypoints[0].x.toFixed(1), cy: waypoints[0].y.toFixed(1), r: pinR, class: `port-pin ${edge.pinClass}` }));
      const endPt = waypoints[waypoints.length - 1];
      pinGroup.appendChild(svgEl("circle", { cx: endPt.x.toFixed(1), cy: endPt.y.toFixed(1), r: pinR, class: `port-pin ${edge.pinClass}` }));
    });

    svg.appendChild(activeGroup);
    svg.appendChild(pinGroup);
    svg.appendChild(hitGroup);
  }

  // ── 4. Edge Tooltip ──
  const tooltip = document.createElement("div");
  tooltip.className = "edge-tooltip";
  tooltip.setAttribute("role", "tooltip");
  document.body.appendChild(tooltip);

  let hoveredEdgePath = null;

  function showTooltip(edge, clientX, clientY) {
    const fromTitle = nodeMap.get(edge.from)?.title || edge.from;
    const toTitle = nodeMap.get(edge.to)?.title || edge.to;
    const arrow = state.lang === "fa" ? "←" : "→";
    const badge = edge.type === "debated" ? DATA.ui.tooltipDebatedTag : "";
    tooltip.innerHTML = `<strong>${fromTitle} ${arrow} ${toTitle}${badge}</strong>${edge.reason}`;
    tooltip.classList.add("visible");

    const tRect = tooltip.getBoundingClientRect();
    const pad = 12;
    let left = clientX + 16;
    let top = clientY + 16;
    if (left + tRect.width > window.innerWidth - pad) left = Math.max(pad, clientX - tRect.width - 16);
    if (top + tRect.height > window.innerHeight - pad) top = Math.max(pad, clientY - tRect.height - 16);
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  function hideTooltip() {
    tooltip.classList.remove("visible");
    if (hoveredEdgePath) {
      hoveredEdgePath.classList.remove("hovered");
      hoveredEdgePath = null;
    }
  }

  svg.addEventListener("mousemove", (e) => {
    const hit = e.target.closest(".edge-hit");
    if (!hit) { hideTooltip(); return; }
    const idx = Number(hit.dataset.idx);
    const entry = activeEdgeRegistry.get(idx);
    if (!entry) return;
    if (hoveredEdgePath && hoveredEdgePath !== entry.pathEl) hoveredEdgePath.classList.remove("hovered");
    hoveredEdgePath = entry.pathEl;
    hoveredEdgePath.classList.add("hovered");
    showTooltip(entry.edge, e.clientX, e.clientY);
  });

  svg.addEventListener("mouseleave", hideTooltip);

  // ── 5. Off-Screen Edge Indicators ──
  function updateOffscreenIndicators() {
    const ui = DATA.ui;
    const isPersistentSelection = Boolean(state.selectedId || state.activePrincipleKey);

    if (!isPersistentSelection || !currentModel || !currentModel.activeNodes) {
      offscreenTopBar.hidden = true;
      offscreenBottomBar.hidden = true;
      return;
    }

    const vh = window.innerHeight;
    const topThreshold = 58;
    const bottomThreshold = vh - 96;
    const above = [];
    const below = [];

    currentModel.activeNodes.forEach((dist, id) => {
      if (id === state.selectedId) return;
      const el = document.getElementById(id);
      if (!el || el.classList.contains("focus-hidden") || el.offsetParent === null) return;
      const r = el.getBoundingClientRect();
      const node = nodeMap.get(id);
      if (!node) return;
      if (r.bottom < topThreshold) above.push({ id, node, top: r.top });
      else if (r.top > bottomThreshold) below.push({ id, node, top: r.top });
    });

    above.sort((a, b) => a.top - b.top);
    below.sort((a, b) => a.top - b.top);

    renderOffscreenBar(offscreenTopBar, offscreenTopLabel, offscreenTopChips, above, ui.offscreenAbove);
    renderOffscreenBar(offscreenBottomBar, offscreenBottomLabel, offscreenBottomChips, below, ui.offscreenBelow);
  }

  function renderOffscreenBar(barEl, labelEl, chipsEl, items, labelFn) {
    if (!items.length) { barEl.hidden = true; return; }
    const ui = DATA.ui;
    labelEl.textContent = labelFn(formatNumber(items.length));
    chipsEl.innerHTML = items
      .map(
        ({ id, node }) => `
        <button type="button" class="offscreen-chip" data-jump-card="${id}" title="${ui.offscreenJumpTitle}">
          <span class="chip-dot" style="background:${LEVEL_COLORS[node.level] || "#94a3b8"}"></span>
          <span>${node.title}</span>
        </button>`
      )
      .join("");

    chipsEl.querySelectorAll(".offscreen-chip").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToCardKeepingSelection(btn.dataset.jumpCard);
      });
    });
    barEl.hidden = false;
  }

  function jumpToCardKeepingSelection(cardId) {
    const el = document.getElementById(cardId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("jump-pulse");
    void el.offsetWidth;
    el.classList.add("jump-pulse");
    setTimeout(() => el.classList.remove("jump-pulse"), 1350);
  }

  // ── 6. Floating Selection Dock ──
  function updateSelectionDock() {
    const ui = DATA.ui;

    if (state.selectedId) {
      const node = nodeMap.get(state.selectedId);
      if (!node) { selectionDock.hidden = true; return; }
      dockColorDot.style.background = LEVEL_COLORS[node.level] || "#38bdf8";
      dockTitle.textContent = node.title;
      dockTraceBtn.hidden = false;
      dockTraceBtn.textContent = state.traceMode === "direct" ? ui.traceLineage : ui.traceDirect;
      dockFocusBtn.textContent = state.focusMode ? ui.focusFullMap : ui.focusConnectedOnly;
      dockFocusBtn.classList.toggle("active", state.focusMode);
      dockFocusBtn.setAttribute("aria-pressed", state.focusMode ? "true" : "false");
      dockDetailsBtn.hidden = false;
      selectionDock.hidden = false;
      return;
    }

    if (state.activePrincipleKey) {
      const { secIdx, itemIdx } = state.activePrincipleKey;
      const item = DATA.constitution.sections[secIdx]?.items[itemIdx];
      if (!item) { selectionDock.hidden = true; return; }
      dockColorDot.style.background = LEVEL_COLORS[5];
      dockTitle.textContent = `${ui.dockPrincipleLabel}: ${item.label}`;
      dockTraceBtn.hidden = true;
      dockFocusBtn.textContent = state.focusMode ? ui.focusFullMap : ui.focusConnectedOnly;
      dockFocusBtn.classList.toggle("active", state.focusMode);
      dockFocusBtn.setAttribute("aria-pressed", state.focusMode ? "true" : "false");
      dockDetailsBtn.hidden = true;
      selectionDock.hidden = false;
      return;
    }

    selectionDock.hidden = true;
  }

  // ── 7. Master Visual Sync ──
  function updateEverything() {
    if (!state.selectedId && !state.activePrincipleKey) {
      state.focusMode = false;
    }

    renderTier6EventsRow(false);

    currentModel = computeHighlightModel();
    const allNodeEls = document.querySelectorAll(".node");
    const principleBtns = document.querySelectorAll(".principle-btn");

    principleBtns.forEach((btn) => {
      const sIdx = Number(btn.dataset.sec);
      const iIdx = Number(btn.dataset.item);
      const pid = btn.dataset.pid;
      const isAct =
        state.activePrincipleKey &&
        state.activePrincipleKey.secIdx === sIdx &&
        state.activePrincipleKey.itemIdx === iIdx;
      btn.classList.toggle("active", Boolean(isAct));
      btn.classList.toggle(
        "event-linked",
        Boolean(!isAct && pid && currentModel.linkedPrinciples && currentModel.linkedPrinciples.has(pid))
      );
    });

    const applyFocus = state.focusMode && currentModel.allowFocus && currentModel.activeNodes;

    allNodeEls.forEach((el) => {
      const id = el.id;
      const isSelected = id === state.selectedId;

      if (!currentModel.activeNodes) {
        el.classList.remove("focus-hidden", "selected", "connected-highlight");
        el.style.opacity = "1";
        el.setAttribute("aria-pressed", "false");
        return;
      }

      const dist = currentModel.activeNodes.get(id);
      const isIncluded = dist !== undefined;

      el.classList.toggle("focus-hidden", Boolean(applyFocus && !isIncluded));
      el.classList.toggle("selected", isSelected);
      el.classList.toggle("connected-highlight", Boolean(isIncluded && !isSelected));
      el.setAttribute("aria-pressed", isSelected ? "true" : "false");

      if (!isIncluded) el.style.opacity = "0.22";
      else if (dist <= 1) el.style.opacity = "1";
      else el.style.opacity = "0.88";
    });

    document.querySelectorAll(".level").forEach((sec) => {
      if (!applyFocus) {
        sec.classList.remove("focus-hidden-level");
        return;
      }
      // Keep Tier 6 hidden during Focus Mode if it has no included visible cards
      const hasVisible = sec.querySelector(".node:not(.focus-hidden)") !== null;
      sec.classList.toggle("focus-hidden-level", !hasVisible);
    });

    if (currentModel.bannerMsg) {
      statusText.textContent = currentModel.bannerMsg;
      statusBanner.hidden = false;
    } else {
      statusBanner.hidden = true;
    }

    syncControlButtons();
    updateSelectionDock();
    scheduleRedraw();
  }

  function syncControlButtons() {
    const ui = DATA.ui;
    traceBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.mode === state.traceMode));
    const canFocus = Boolean(state.selectedId || state.activePrincipleKey);
    btnFocusToggle.disabled = !canFocus;
    btnFocusToggle.classList.toggle("active", state.focusMode && canFocus);
    btnFocusToggle.setAttribute("aria-pressed", state.focusMode && canFocus ? "true" : "false");
    btnFocusLabel.textContent = state.focusMode ? ui.focusFullMap : ui.focusConnectedOnly;
    drawerTraceSwitch.textContent =
      state.traceMode === "direct" ? ui.drawerSwitchToLineage : ui.drawerSwitchToDirect;
  }

  function syncLegendButtons() {
    legendBar.querySelectorAll(".legend-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.legendFilter);
    });
  }

  // ── 8. Select / Deselect & Detail Drawer Controller ──
  function selectNode(id, { toggleIfSame = true, openDrawerPanel = false } = {}) {
    state.activePrincipleKey = null;
    state.hoveredId = null;
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    state.legendFilter = "all";
    syncLegendButtons();

    if (toggleIfSame && state.selectedId === id) {
      state.selectedId = null;
      state.focusMode = false;
      closeDrawer();
      updateEverything();
      return;
    }

    state.selectedId = id;
    updateEverything();

    if (openDrawerPanel) openDrawer(id);
    else if (state.drawerNodeId) openDrawer(id);
  }

  function openDrawer(id) {
    const node = nodeMap.get(id);
    if (!node) return;
    state.drawerNodeId = id;

    const lvl = levelMap.get(node.level);
    const ui = DATA.ui;

    drawerLevelPill.textContent = `${ui.drawerLevelPrefix} ${lvl.numFa}: ${lvl.title}`;
    drawerLevelPill.style.borderColor = `var(${lvl.colorVar})`;

    const badges = [...(node.badges || [])];
    if (node.isEvent && node.featured) badges.push("featured");

    drawerBadges.innerHTML = badges
      .map((b) => {
        if (b === "new") return `<span class="node-badge new">${ui.badgeNew}</span>`;
        if (b === "debated") return `<span class="node-badge debated">${ui.badgeDebated}</span>`;
        if (b === "featured") return `<span class="node-badge featured">★ ${ui.eventFeaturedBadge}</span>`;
        return "";
      })
      .join("");

    drawerTitle.textContent = node.title;
    drawerSubtitle.textContent = node.subtitle || "";
    drawerYear.textContent = node.year ? `📍 ${node.year}` : "";
    drawerBody.innerHTML = node.body || node.summary || "";

    if (node.note) {
      drawerNoteTitle.textContent = `🔎 ${node.noteTitle || ui.defaultNoteTitle}`;
      drawerNoteText.innerHTML = node.note;
      drawerNote.hidden = false;
    } else {
      drawerNote.hidden = true;
    }

    syncControlButtons();

    if (node.isEvent && (node.principles || []).length) {
      const pList = node.principles.map((pid) => principleMap.get(pid)).filter(Boolean);
      principlesCount.textContent = formatNumber(pList.length);
      drawerPrincipleChips.innerHTML = pList
        .map(
          ({ secIdx, itemIdx, item }) => `
          <button type="button" class="drawer-pill-btn principle-pill" data-psec="${secIdx}" data-pitem="${itemIdx}">
            ⚖️ ${item.label}
          </button>`
        )
        .join("");
      drawerPrincipleChips.querySelectorAll(".principle-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedId = null;
          state.activePrincipleKey = { secIdx: Number(btn.dataset.psec), itemIdx: Number(btn.dataset.pitem) };
          closeDrawer();
          updateEverything();
          requestAnimationFrame(() => jumpToCardKeepingSelection(DATA.constitution.id));
        });
      });
      drawerPrinciplesSection.hidden = false;
    } else {
      drawerPrinciplesSection.hidden = true;
    }

    if (node.isEvent && (node.roots || []).length) {
      const rList = node.roots.map((rid) => nodeMap.get(rid)).filter(Boolean);
      rootsCount.textContent = formatNumber(rList.length);
      drawerRootChips.innerHTML = rList
        .map(
          (rn) => `
          <button type="button" class="drawer-pill-btn" data-jump-root="${rn.id}">
            <span class="chip-dot" style="background:${LEVEL_COLORS[rn.level]}"></span>
            <span>${rn.title}</span>
          </button>`
        )
        .join("");
      drawerRootChips.querySelectorAll("[data-jump-root]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tid = btn.dataset.jumpRoot;
          selectNode(tid, { toggleIfSame: false, openDrawerPanel: true });
          requestAnimationFrame(() => jumpToCardKeepingSelection(tid));
        });
      });
      drawerRootsSection.hidden = false;
    } else {
      drawerRootsSection.hidden = true;
    }

    const upIcon = state.lang === "fa" ? "↗" : "↖";
    const downIcon = state.lang === "fa" ? "↙" : "↘";

    const inc = incomingMap.get(id) || [];
    incomingCount.textContent = formatNumber(inc.length);
    if (inc.length) {
      drawerIncomingList.innerHTML = inc
        .map((e) => {
          const src = nodeMap.get(e.from);
          const debTag = e.type === "debated" ? `<span class="node-badge debated">${ui.badgeDebated}</span>` : "";
          return `
            <li class="drawer-link-card${e.type === "debated" ? " debated" : ""}">
              <button type="button" class="drawer-jump-btn" data-jump="${e.from}">
                ${upIcon} ${src ? src.title : e.from} ${debTag}
              </button>
              <p class="drawer-link-reason">${e.reason}</p>
            </li>`;
        })
        .join("");
    } else {
      drawerIncomingList.innerHTML = `<li class="drawer-empty">${ui.drawerIncomingEmpty}</li>`;
    }

    // For Tiers 1–4, only list core outgoing links (strict isolation from Tier 6)
    const out = node.isEvent ? [] : (coreOutgoingMap.get(id) || []);
    outgoingCount.textContent = formatNumber(out.length);
    if (out.length) {
      drawerOutgoingList.innerHTML = out
        .map((e) => {
          const dst = nodeMap.get(e.to);
          const debTag = e.type === "debated" ? `<span class="node-badge debated">${ui.badgeDebated}</span>` : "";
          return `
            <li class="drawer-link-card${e.type === "debated" ? " debated" : ""}">
              <button type="button" class="drawer-jump-btn" data-jump="${e.to}">
                ${downIcon} ${dst ? dst.title : e.to} ${debTag}
              </button>
              <p class="drawer-link-reason">${e.reason}</p>
            </li>`;
        })
        .join("");
    } else {
      drawerOutgoingList.innerHTML = `<li class="drawer-empty">${ui.drawerOutgoingEmpty}</li>`;
    }

    drawer.querySelectorAll(".drawer-jump-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.jump;
        if (targetId === DATA.constitution.id) {
          jumpToCardKeepingSelection(targetId);
          return;
        }
        selectNode(targetId, { toggleIfSame: false, openDrawerPanel: true });
        requestAnimationFrame(() => jumpToCardKeepingSelection(targetId));
      });
    });

    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add("visible");
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
    });
  }

  function closeDrawer() {
    state.drawerNodeId = null;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.remove("visible");
    setTimeout(() => {
      if (!drawer.classList.contains("open")) drawerBackdrop.hidden = true;
    }, 250);
  }

  function resetAll() {
    state.selectedId = null;
    state.hoveredId = null;
    state.activePrincipleKey = null;
    state.focusMode = false;
    state.legendFilter = "all";
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    syncLegendButtons();
    closeDrawer();
    updateEverything();
  }

  // ── 9. Language Switching ──
  function setLanguage(newLang, updateUrl = true) {
    if (newLang !== "fa" && newLang !== "en") return;
    const openId = state.drawerNodeId;
    state.lang = newLang;

    try { localStorage.setItem("constitution_genealogy_lang", newLang); } catch (_) {}

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", newLang);
      window.history.replaceState({}, "", url.toString());
    }

    hideTooltip();
    rebuildLocaleStructures();
    renderChrome();
    renderTree();
    renderTier6EventsRow(true);

    if (openId) openDrawer(openId);
    updateEverything();
  }

  // ── 10. Event Bindings ──
  sourcesToggleBtn.addEventListener("click", () => {
    state.sourcesOpen = !state.sourcesOpen;
    syncSourcesAccordion();
  });

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== state.lang) setLanguage(btn.dataset.lang, true);
    });
  });

  legendBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".legend-item");
    if (!btn) return;
    const f = btn.dataset.filter;
    state.selectedId = null;
    state.hoveredId = null;
    state.activePrincipleKey = null;
    state.focusMode = false;
    state.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    closeDrawer();

    const nextFilter = state.legendFilter === f && f !== "all" ? "all" : f;
    state.legendFilter = nextFilter;

    // If user explicitly clicks Tier 6 in the top Legend Bar, open Tier 6 and scroll to it!
    if (nextFilter === "l6") {
      state.tier6Open = true;
      renderTier6EventsRow(true);
      requestAnimationFrame(() => {
        const sec6 = document.getElementById("level-6");
        if (sec6) sec6.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    syncLegendButtons();
    updateEverything();
  });

  traceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.traceMode = btn.dataset.mode;
      updateEverything();
    });
  });

  function toggleFocusMode() {
    if (!state.selectedId && !state.activePrincipleKey) return;
    state.focusMode = !state.focusMode;
    updateEverything();
    if (state.focusMode && state.selectedId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(state.selectedId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }

  btnFocusToggle.addEventListener("click", toggleFocusMode);
  dockFocusBtn.addEventListener("click", toggleFocusMode);

  dockTargetBtn.addEventListener("click", () => {
    const targetId = state.selectedId || DATA.constitution.id;
    jumpToCardKeepingSelection(targetId);
  });

  dockTraceBtn.addEventListener("click", () => {
    state.traceMode = state.traceMode === "direct" ? "lineage" : "direct";
    updateEverything();
  });

  dockDetailsBtn.addEventListener("click", () => {
    if (!state.selectedId) return;
    if (state.drawerNodeId === state.selectedId) closeDrawer();
    else openDrawer(state.selectedId);
  });

  dockCloseBtn.addEventListener("click", resetAll);

  drawerTraceSwitch.addEventListener("click", () => {
    state.traceMode = state.traceMode === "direct" ? "lineage" : "direct";
    updateEverything();
  });

  searchInput.addEventListener("input", () => {
    const val = searchInput.value.trim();
    clearSearchBtn.hidden = !val;
    if (val) {
      state.selectedId = null;
      state.hoveredId = null;
      state.activePrincipleKey = null;
      state.focusMode = false;
      closeDrawer();
    }
    state.searchQuery = val;
    updateEverything();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    state.searchQuery = "";
    updateEverything();
    searchInput.focus();
  });

  resetViewBtn.addEventListener("click", resetAll);
  drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  treeWrapper.addEventListener("click", (e) => {
    if (!e.target.closest(".node") && !e.target.closest(".era-header-block") && (state.selectedId || state.activePrincipleKey)) {
      resetAll();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.drawerNodeId) closeDrawer();
      else resetAll();
    }
  });

  // ── 11. Resilient Redraw & Scroll Listeners ──
  let rafId = null;
  function scheduleRedraw() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      drawGraph(currentModel);
      updateOffscreenIndicators();
    });
  }

  let scrollRaf = null;
  window.addEventListener("scroll", () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = null;
      updateOffscreenIndicators();
    });
  }, { passive: true });

  setLanguage(state.lang, false);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleRedraw);
  }
  window.addEventListener("load", scheduleRedraw);

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(scheduleRedraw);
    ro.observe(treeWrapper);
  } else {
    window.addEventListener("resize", scheduleRedraw);
  }
});
