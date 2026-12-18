// ── Bilingual Interactive Engine v5: Bundled Spine + Zero-Overlap Orthogonal Routing + Focus Mode + Off-Screen Pills + Selection Dock ──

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
  const sourcesHeading = document.getElementById("sourcesHeading");
  const sourcesList = document.getElementById("sourcesList");
  const sourcesCaveat = document.getElementById("sourcesCaveat");

  // Off-Screen Edge Indicator Bars (Feature 2)
  const offscreenTopBar = document.getElementById("offscreenTopBar");
  const offscreenTopLabel = document.getElementById("offscreenTopLabel");
  const offscreenTopChips = document.getElementById("offscreenTopChips");
  const offscreenBottomBar = document.getElementById("offscreenBottomBar");
  const offscreenBottomLabel = document.getElementById("offscreenBottomLabel");
  const offscreenBottomChips = document.getElementById("offscreenBottomChips");

  // Floating Selection Dock (Feature 3)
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
  const drawerIncomingHeading = document.getElementById("drawerIncomingHeading");
  const drawerOutgoingHeading = document.getElementById("drawerOutgoingHeading");
  const drawerIncomingList = document.getElementById("drawerIncomingList");
  const drawerOutgoingList = document.getElementById("drawerOutgoingList");
  const incomingCount = document.getElementById("incomingCount");
  const outgoingCount = document.getElementById("outgoingCount");

  const LEVEL_COLORS = {
    1: "#f59e0b",
    2: "#10b981",
    3: "#3b82f6",
    4: "#a855f7",
    5: "#f43f5e"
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

  // Cross-language search index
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
    selectedId: null,       // Click-locked card (Select / Deselect)
    hoveredId: null,        // Live hover preview (ignored when selectedId is locked)
    traceMode: "direct",    // "direct" | "lineage"
    focusMode: false,       // Feature 1: hide unrelated cards to view whole chain in 1 frame
    legendFilter: "all",    // "all" | "l1".."l5" | "debated"
    searchQuery: "",
    activePrincipleKey: null, // { secIdx, itemIdx }
    drawerNodeId: null      // Currently open drawer card (non-blocking on desktop)
  };

  let DATA = LOCALES[state.lang];
  let nodeMap = new Map();
  let levelMap = new Map();
  let incomingMap = new Map();
  let outgoingMap = new Map();
  let activeEdgeRegistry = new Map(); // idx -> { edge, pathEl }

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

    levelMap = new Map();
    DATA.levels.forEach((l) => levelMap.set(l.id, l));

    incomingMap = new Map();
    outgoingMap = new Map();
    nodeMap.forEach((_, id) => {
      incomingMap.set(id, []);
      outgoingMap.set(id, []);
    });

    DATA.edges.forEach((edge, idx) => {
      edge.idx = idx;
      const fromNode = nodeMap.get(edge.from);
      edge.fromLevel = fromNode ? fromNode.level : 1;
      edge.colorClass = edge.type === "debated" ? "edge-debated" : `edge-l${edge.fromLevel}`;
      edge.pinClass = edge.type === "debated" ? "port-pin-debated" : `port-pin-l${edge.fromLevel}`;
      if (outgoingMap.has(edge.from)) outgoingMap.get(edge.from).push(edge);
      if (incomingMap.has(edge.to)) incomingMap.get(edge.to).push(edge);
    });
  }

  // ── 1. Render Chrome & Cards ──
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
    drawerIncomingHeading.textContent = ui.drawerIncomingTitle;
    drawerOutgoingHeading.textContent = ui.drawerOutgoingTitle;

    sourcesHeading.textContent = ui.sourcesHeading;
    sourcesCaveat.textContent = ui.sourcesCaveat;

    const dotClasses = ["ancient", "religious", "enlighten", "founder", "final"];
    const legendItems = [
      { filter: "all", dot: "all-line", label: ui.filterAll },
      ...DATA.levels.map((lvl, idx) => ({
        filter: lvl.key,
        dot: dotClasses[idx],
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

      const row = document.createElement("div");
      row.className = "nodes-row";

      if (lvl.id < 5) {
        DATA.nodes
          .filter((n) => n.level === lvl.id)
          .forEach((node) => row.appendChild(createNodeCard(node)));
      } else {
        row.appendChild(createConstitutionCard());
      }

      section.appendChild(row);
      treeContainer.appendChild(section);
    });

    sourcesList.innerHTML = DATA.sources.map((s) => `<li>${s}</li>`).join("");
  }

  function createNodeCard(node) {
    const ui = DATA.ui;
    const el = document.createElement("article");
    el.className = `node l${node.level}${node.debated ? " debated" : ""}`;
    el.id = node.id;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-pressed", "false");
    el.setAttribute("aria-label", `${node.title} — ${ui.cardAriaSuffix}`);

    const inCnt = (incomingMap.get(node.id) || []).length;
    const outCnt = (outgoingMap.get(node.id) || []).length;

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

    // Quick details button: selects card + opens non-blocking drawer
    el.querySelector(".card-details-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      selectNode(node.id, { toggleIfSame: false, openDrawerPanel: true });
    });

    // Hover preview ONLY when no card/principle/filter/search is locked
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

    // Click card body: clean Select / Deselect with FREE scrolling (no forced drawer blocking the view!)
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

    return el;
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
              .map(
                (item, iIdx) => `
                <li>
                  <button type="button" class="principle-btn" data-sec="${sIdx}" data-item="${iIdx}">
                    ${item.label}
                  </button>
                </li>`
              )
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

  // ── 2. Graph Traversal (Direct vs Full Lineage BFS) ──
  function computeDirect(id) {
    const nodes = new Map([[id, 0]]);
    const edgeDists = new Map();
    (incomingMap.get(id) || []).forEach((e) => {
      nodes.set(e.from, 1);
      edgeDists.set(e.idx, 1);
    });
    (outgoingMap.get(id) || []).forEach((e) => {
      nodes.set(e.to, 1);
      edgeDists.set(e.idx, 1);
    });
    return { nodes, edgeDists };
  }

  function computeFullLineage(id) {
    const nodes = new Map([[id, 0]]);
    const edgeDists = new Map();

    const upQueue = [[id, 0]];
    const upVisited = new Set([id]);
    while (upQueue.length) {
      const [curr, dist] = upQueue.shift();
      for (const e of incomingMap.get(curr) || []) {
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
      for (const e of outgoingMap.get(curr) || []) {
        edgeDists.set(e.idx, Math.min(edgeDists.get(e.idx) ?? 99, dist + 1));
        if (!downVisited.has(e.to)) {
          downVisited.add(e.to);
          nodes.set(e.to, Math.min(nodes.get(e.to) ?? 99, dist + 1));
          downQueue.push([e.to, dist + 1]);
        }
      }
    }

    return { nodes, edgeDists };
  }

  // Resolve the current logical highlight state (which nodes & edges are active)
  function computeHighlightModel() {
    const ui = DATA.ui;

    // 1. Search
    if (state.searchQuery) {
      const q = normalizeText(state.searchQuery);
      const matched = new Map();
      nodeMap.forEach((_, id) => {
        if ((combinedSearchIndex.get(id) || "").includes(q)) matched.set(id, 0);
      });
      return {
        mode: "search",
        activeNodes: matched,
        activeEdges: new Map(),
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
        const pEdges = new Map();
        DATA.edges.forEach((e) => {
          if (pNodes.has(e.from) && pNodes.has(e.to)) pEdges.set(e.idx, 1);
        });
        return {
          mode: "principle",
          principleLabel: item.label,
          activeNodes: pNodes,
          activeEdges: pEdges,
          dimSpine: true,
          allowFocus: true,
          bannerMsg: ui.statusPrinciple(item.label)
        };
      }
    }

    // 3. Selected or Hovered Node
    const focusId = state.selectedId || state.hoveredId;
    if (focusId) {
      const graph = state.traceMode === "lineage" ? computeFullLineage(focusId) : computeDirect(focusId);
      const title = nodeMap.get(focusId)?.title || "";
      const modeLabel = state.traceMode === "lineage" ? ui.traceLineage : ui.traceDirect;
      return {
        mode: state.selectedId ? "selected" : "hover",
        focusId,
        activeNodes: graph.nodes,
        activeEdges: graph.edgeDists,
        dimSpine: true,
        allowFocus: Boolean(state.selectedId),
        bannerMsg: state.selectedId ? ui.statusPinned(title, modeLabel) : ""
      };
    }

    // 4. Legend Filter
    if (state.legendFilter !== "all") {
      const f = state.legendFilter;
      if (f === "debated") {
        const dNodes = new Map();
        const dEdges = new Map();
        DATA.nodes.forEach((n) => { if (n.debated) dNodes.set(n.id, 0); });
        DATA.edges.forEach((e) => {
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
        DATA.edges.forEach((e) => {
          const fromLvl = nodeMap.get(e.from)?.level;
          const toLvl = nodeMap.get(e.to)?.level;
          if (fromLvl === levelNum || (levelNum === 5 && toLvl === 5)) {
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
          dimSpine: true,
          allowFocus: false,
          bannerMsg: ui.statusLevel(lvlObj.numFa, lvlObj.title)
        };
      }
    }

    // 5. Calm Resting State (Bundled Spine only!)
    return {
      mode: "idle",
      activeNodes: null,
      activeEdges: new Map(),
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

  // Convert orthogonal waypoints into crisp SVG path with rounded corners
  function buildRoundedOrthogonalPath(rawPts, cornerRadius = 8) {
    // Remove duplicate/near-duplicate consecutive points
    const pts = [];
    for (const p of rawPts) {
      const prev = pts[pts.length - 1];
      if (!prev || Math.hypot(p.x - prev.x, p.y - prev.y) > 0.8) {
        pts.push(p);
      }
    }
    // Remove collinear middle points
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
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    return el;
  }

  let currentModel = computeHighlightModel();

  function drawGraph(model) {
    svg.innerHTML = "";
    activeEdgeRegistry.clear();

    const wWidth = treeWrapper.clientWidth;
    if (wWidth < 50) return;

    // 1. Collect all visible card rects and group into visual rows
    const rects = new Map();
    const visibleCards = [];
    nodeMap.forEach((node, id) => {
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
    rows.forEach((row) => {
      row.cards.forEach((c) => cardRowIndex.set(c.id, row.index));
    });

    // Horizontal corridors: corridor[0] above row 0; corridor[i] between row i-1 and row i; corridor[rows.length] below last row
    const corridors = [];
    corridors.push({
      y: Math.max(8, rows[0].top - 22),
      minY: Math.max(4, rows[0].top - 34),
      maxY: rows[0].top - 8
    });
    for (let i = 1; i < rows.length; i++) {
      const topGap = rows[i - 1].bottom;
      const botGap = rows[i].top;
      corridors.push({
        y: (topGap + botGap) / 2,
        minY: topGap + 8,
        maxY: botGap - 8
      });
    }
    const lastR = rows[rows.length - 1];
    corridors.push({
      y: lastR.bottom + 22,
      minY: lastR.bottom + 8,
      maxY: lastR.bottom + 36
    });

    // 2. Draw Plan 2 Minimal Bundled Spine Layer (Clean resting skeleton, ZERO card crossings!)
    const spineGroup = svgEl("g", { class: `spine-layer${model.dimSpine ? " dimmed" : ""}` });

    for (let r = 0; r < rows.length - 1; r++) {
      const upperRow = rows[r];
      const lowerRow = rows[r + 1];
      const corrY = corridors[r + 1].y;
      const lvl = Math.min(4, upperRow.level);

      const upperXs = [];
      const lowerXs = [];

      upperRow.cards.forEach((c) => {
        const hasOut = (outgoingMap.get(c.id) || []).some((e) => rects.has(e.to));
        if (hasOut) upperXs.push({ x: c.rect.cx, y: c.rect.bottom });
      });

      lowerRow.cards.forEach((c) => {
        const hasIn = (incomingMap.get(c.id) || []).some((e) => rects.has(e.from));
        if (hasIn) lowerXs.push({ x: c.rect.cx, y: c.rect.top });
      });

      const allXs = [...upperXs.map((p) => p.x), ...lowerXs.map((p) => p.x)];
      if (allXs.length < 2) {
        // Still connect a single vertical link cleanly if 1-to-1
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

      // Single crisp horizontal spine rail
      spineGroup.appendChild(
        svgEl("line", {
          x1: xMin.toFixed(1),
          y1: corrY.toFixed(1),
          x2: xMax.toFixed(1),
          y2: corrY.toFixed(1),
          class: `spine-rail spine-l${lvl}`
        })
      );

      // Short vertical stems from upper row down to rail
      upperXs.forEach((p) => {
        spineGroup.appendChild(
          svgEl("line", {
            x1: p.x.toFixed(1),
            y1: p.y.toFixed(1),
            x2: p.x.toFixed(1),
            y2: corrY.toFixed(1),
            class: `spine-stem spine-l${lvl}`
          })
        );
        spineGroup.appendChild(
          svgEl("circle", {
            cx: p.x.toFixed(1),
            cy: corrY.toFixed(1),
            r: "1.9",
            class: `spine-dot spine-dot-l${lvl}`
          })
        );
      });

      // Short vertical stems from rail down to lower row
      lowerXs.forEach((p) => {
        spineGroup.appendChild(
          svgEl("line", {
            x1: p.x.toFixed(1),
            y1: corrY.toFixed(1),
            x2: p.x.toFixed(1),
            y2: p.y.toFixed(1),
            class: `spine-stem spine-l${lvl}`
          })
        );
        spineGroup.appendChild(
          svgEl("circle", {
            cx: p.x.toFixed(1),
            cy: corrY.toFixed(1),
            r: "1.9",
            class: `spine-dot spine-dot-l${lvl}`
          })
        );
      });
    }

    svg.appendChild(spineGroup);

    // 3. Draw Active Orthogonal Routed Paths (when any card/principle/filter is active)
    if (!model.activeEdges || model.activeEdges.size === 0) return;

    const activeEdgesList = [];
    model.activeEdges.forEach((dist, edgeIdx) => {
      const edge = DATA.edges[edgeIdx];
      if (!edge) return;
      if (!rects.has(edge.from) || !rects.has(edge.to)) return;
      activeEdgesList.push({ edge, dist });
    });

    if (!activeEdgesList.length) return;

    // Sort so secondary lines draw first and primary lines render crisply on top
    activeEdgesList.sort((a, b) => b.dist - a.dist);

    // Compute distributed ports on each card to prevent overlapping attachment points
    const outPortsByCard = new Map(); // cardId -> [edgeIdx...]
    const inPortsByCard = new Map();  // cardId -> [edgeIdx...]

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

    const outPortX = new Map(); // edgeIdx -> x
    const inPortX = new Map();  // edgeIdx -> x

    function assignDistributedX(groupMap, targetMap, sortByOtherEnd) {
      groupMap.forEach((edgesArr, key) => {
        const cardId = key.split(":")[0];
        const rect = rects.get(cardId);
        // Sort left-to-right by the opposite end's center X to reduce crossings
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
        edgesArr.forEach((e, idx) => {
          targetMap.set(e.idx, startX + idx * step);
        });
      });
    }

    assignDistributedX(outPortsByCard, outPortX, "to");
    assignDistributedX(inPortsByCard, inPortX, "from");

    // Outer Side Highway bounds (strictly outside all visible cards!)
    const globalMinLeft = Math.min(...visibleCards.map((c) => c.rect.left));
    const globalMaxRight = Math.max(...visibleCards.map((c) => c.rect.right));
    const leftHighwayOuter = Math.max(6, globalMinLeft - 12);
    const rightHighwayOuter = Math.min(wWidth - 6, globalMaxRight + 12);

    // Parallel lane counters per horizontal corridor & per side highway
    const corridorUseCount = new Map();
    let leftHwCount = 0;
    let rightHwCount = 0;

    function allocCorridorY(cIdx) {
      const corr = corridors[Math.max(0, Math.min(corridors.length - 1, cIdx))];
      const n = corridorUseCount.get(cIdx) || 0;
      corridorUseCount.set(cIdx, n + 1);
      // Alternating centered offsets: 0, +4.5, -4.5, +9, -9...
      const dir = n % 2 === 0 ? 1 : -1;
      const mag = Math.ceil(n / 2) * 4.5;
      const rawY = corr.y + (n === 0 ? 0 : dir * mag);
      return Math.max(corr.minY, Math.min(corr.maxY, rawY));
    }

    function allocHighwayX(side) {
      if (side === "left") {
        const idx = leftHwCount++;
        const x = leftHighwayOuter - (idx % 6) * 5;
        return Math.max(5, x);
      } else {
        const idx = rightHwCount++;
        const x = rightHighwayOuter + (idx % 6) * 5;
        return Math.min(wWidth - 5, x);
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

      if (fromRow === toRow) {
        // Same visual row: arch orthogonally through corridor ABOVE this row
        y1 = rFrom.top;
        y2 = rTo.top;
        const laneY = allocCorridorY(fromRow);
        waypoints = [
          { x: x1, y: y1 },
          { x: x1, y: laneY },
          { x: x2, y: laneY },
          { x: x2, y: y2 }
        ];
      } else if (toRow === fromRow + 1) {
        // Adjacent downward row: clean orthogonal step in the corridor between them
        y1 = rFrom.bottom;
        y2 = rTo.top;
        if (Math.abs(x1 - x2) < 6) {
          const mx = (x1 + x2) / 2;
          waypoints = [
            { x: mx, y: y1 },
            { x: mx, y: y2 }
          ];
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
        // Skip-row (multi-tier or upward): exit to horizontal corridor -> outer Side Highway -> target corridor -> target top!
        // Guaranteed 0% card overlap!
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

      // Crisp terminal pin dots at card attachment edges
      const pinR = dist === 1 ? "2.6" : "2.0";
      pinGroup.appendChild(svgEl("circle", { cx: waypoints[0].x.toFixed(1), cy: waypoints[0].y.toFixed(1), r: pinR, class: `port-pin ${edge.pinClass}` }));
      const endPt = waypoints[waypoints.length - 1];
      pinGroup.appendChild(svgEl("circle", { cx: endPt.x.toFixed(1), cy: endPt.y.toFixed(1), r: pinR, class: `port-pin ${edge.pinClass}` }));
    });

    svg.appendChild(activeGroup);
    svg.appendChild(pinGroup);
    svg.appendChild(hitGroup);
  }

  // ── 4. Edge Tooltip with Viewport Clamping ──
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
    if (left + tRect.width > window.innerWidth - pad) {
      left = Math.max(pad, clientX - tRect.width - 16);
    }
    if (top + tRect.height > window.innerHeight - pad) {
      top = Math.max(pad, clientY - tRect.height - 16);
    }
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
    if (!hit) {
      hideTooltip();
      return;
    }
    const idx = Number(hit.dataset.idx);
    const entry = activeEdgeRegistry.get(idx);
    if (!entry) return;

    if (hoveredEdgePath && hoveredEdgePath !== entry.pathEl) {
      hoveredEdgePath.classList.remove("hovered");
    }
    hoveredEdgePath = entry.pathEl;
    hoveredEdgePath.classList.add("hovered");
    showTooltip(entry.edge, e.clientX, e.clientY);
  });

  svg.addEventListener("mouseleave", hideTooltip);

  // ── 5. Off-Screen Edge Indicators (Feature 2) ──
  function updateOffscreenIndicators() {
    const ui = DATA.ui;
    const isPersistentSelection = Boolean(state.selectedId || state.activePrincipleKey);

    if (!isPersistentSelection || !currentModel.activeNodes) {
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
      // Skip the primary selected card itself (the Floating Dock already returns to it)
      if (id === state.selectedId) return;
      const el = document.getElementById(id);
      if (!el || el.classList.contains("focus-hidden") || el.offsetParent === null) return;

      const r = el.getBoundingClientRect();
      const node = nodeMap.get(id);
      if (!node) return;

      if (r.bottom < topThreshold) {
        above.push({ id, node, top: r.top });
      } else if (r.top > bottomThreshold) {
        below.push({ id, node, top: r.top });
      }
    });

    above.sort((a, b) => a.top - b.top);
    below.sort((a, b) => a.top - b.top);

    renderOffscreenBar(offscreenTopBar, offscreenTopLabel, offscreenTopChips, above, ui.offscreenAbove);
    renderOffscreenBar(offscreenBottomBar, offscreenBottomLabel, offscreenBottomChips, below, ui.offscreenBelow);
  }

  function renderOffscreenBar(barEl, labelEl, chipsEl, items, labelFn) {
    if (!items.length) {
      barEl.hidden = true;
      return;
    }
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
    // Trigger reflow to restart animation cleanly
    void el.offsetWidth;
    el.classList.add("jump-pulse");
    setTimeout(() => el.classList.remove("jump-pulse"), 1350);
  }

  // ── 6. Floating Selection Dock (Feature 3) ──
  function updateSelectionDock() {
    const ui = DATA.ui;

    if (state.selectedId) {
      const node = nodeMap.get(state.selectedId);
      if (!node) {
        selectionDock.hidden = true;
        return;
      }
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
      if (!item) {
        selectionDock.hidden = true;
        return;
      }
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

  // ── 7. Master Visual Sync (Cards + Focus Mode + Banner + Dock + SVG + Off-Screen Pills) ──
  function updateEverything() {
    // Auto-disable Focus Mode if no persistent selection/principle is active
    if (!state.selectedId && !state.activePrincipleKey) {
      state.focusMode = false;
    }

    currentModel = computeHighlightModel();
    const allNodeEls = document.querySelectorAll(".node");
    const principleBtns = document.querySelectorAll(".principle-btn");

    // Principle buttons active state
    principleBtns.forEach((btn) => {
      const sIdx = Number(btn.dataset.sec);
      const iIdx = Number(btn.dataset.item);
      const isAct =
        state.activePrincipleKey &&
        state.activePrincipleKey.secIdx === sIdx &&
        state.activePrincipleKey.itemIdx === iIdx;
      btn.classList.toggle("active", Boolean(isAct));
    });

    // Apply Focus Mode visibility + opacity/selection classes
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

      if (!isIncluded) {
        el.style.opacity = "0.22";
      } else if (dist <= 1) {
        el.style.opacity = "1";
      } else {
        el.style.opacity = "0.88";
      }
    });

    // Collapse empty tiers cleanly when Focus Mode is active
    document.querySelectorAll(".level").forEach((sec) => {
      if (!applyFocus) {
        sec.classList.remove("focus-hidden-level");
        return;
      }
      const hasVisible = sec.querySelector(".node:not(.focus-hidden)") !== null;
      sec.classList.toggle("focus-hidden-level", !hasVisible);
    });

    // Status Banner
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
    traceBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.traceMode);
    });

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
      // Deselect on second click!
      state.selectedId = null;
      state.focusMode = false;
      closeDrawer();
      updateEverything();
      return;
    }

    state.selectedId = id;
    updateEverything();

    if (openDrawerPanel) {
      openDrawer(id);
    } else if (state.drawerNodeId) {
      // Keep drawer synced if it's already open on desktop
      openDrawer(id);
    }
  }

  function openDrawer(id) {
    const node = nodeMap.get(id);
    if (!node) return;
    state.drawerNodeId = id;

    const lvl = levelMap.get(node.level);
    const ui = DATA.ui;

    drawerLevelPill.textContent = `${ui.drawerLevelPrefix} ${lvl.numFa}: ${lvl.title}`;
    drawerLevelPill.style.borderColor = `var(${lvl.colorVar})`;

    drawerBadges.innerHTML = (node.badges || [])
      .map((b) => {
        if (b === "new") return `<span class="node-badge new">${ui.badgeNew}</span>`;
        if (b === "debated") return `<span class="node-badge debated">${ui.badgeDebated}</span>`;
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

    const out = outgoingMap.get(id) || [];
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

    try {
      localStorage.setItem("constitution_genealogy_lang", newLang);
    } catch (_) {}

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", newLang);
      window.history.replaceState({}, "", url.toString());
    }

    hideTooltip();
    rebuildLocaleStructures();
    renderChrome();
    renderTree();

    if (openId) openDrawer(openId);
    updateEverything();
  }

  // ── 10. Event Bindings ──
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

    state.legendFilter = state.legendFilter === f && f !== "all" ? "all" : f;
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

  // Clicking empty background deselects cleanly
  treeWrapper.addEventListener("click", (e) => {
    if (!e.target.closest(".node") && (state.selectedId || state.activePrincipleKey)) {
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
