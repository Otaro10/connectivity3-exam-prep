/* THE CONNECTIVITY EXAM — British Broadsheet & BBC Press Desk Engine */
(function () {
  "use strict";

  const DATA = window.STUDY_DATA;
  const STORAGE_KEY = "connectivity3_exam_prep_v1";

  const defaultState = {
    theme: "light",
    ttsRate: 1.0,
    checkedSyllabus: {},
    masteredVocab: {},
    favVocab: {},
    drillAnswers: {},
    qaDrafts: {},
    customQa: [],
    classNews: [],
    grammarNotes: "",
    mockBest: {},
    bilingual: true,
    readingSize: 1.05
  };

  let state = loadState();
  let currentRoute = "overview";
  let grammarTab = "gram-p30";
  let readingTab = "read-p46";
  let vocabMode = "list";
  let vocabCat = "all";
  let vocabStatusFilter = "all";
  let vocabQuery = "";
  let flashcardIdx = 0;
  let flashcardFlipped = false;
  let flashcardDir = "en-zh";
  let flashcardOrder = null;
  let spellIdx = 0;
  let spellResult = null;
  let backshiftIdx = 0;
  let langTab = "p39";
  let speakingFilter = "all";
  let tedEmbedOpen = false;
  let activeGloss = null;

  let mockVersion = "A";
  let mockQuestions = [];
  let mockAnswers = {};
  let mockSubmitted = false;
  let mockWrongOnly = false;

  const mainEl = document.getElementById("main-content");
  const toastEl = document.getElementById("toast");
  const searchPanelEl = document.getElementById("search-panel");
  const searchInputEl = document.getElementById("global-search-input");
  const searchResultsEl = document.getElementById("global-search-results");
  let toastTimer = null;

  /* ---------- Utilities ---------- */
  function cloneDefaults() { return JSON.parse(JSON.stringify(defaultState)); }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      return { ...cloneDefaults(), ...JSON.parse(raw) };
    } catch (_) {
      return cloneDefaults();
    }
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    updateProgressUI();
  }
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200);
  }
  function svgIcon(name, size) {
    const s = size || 15;
    const paths = {
      speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
      shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
      external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
      trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
      plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
      close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
    };
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
  }

  /* ---------- TTS ---------- */
  function speakText(text, customRate) {
    if (!("speechSynthesis" in window)) { showToast("此瀏覽器不支援語音朗讀功能"); return; }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text || "").replace(/f\*\*\*ing/gi, "freaking"));
      utter.lang = "en-US";
      utter.rate = customRate || state.ttsRate || 1.0;
      const voices = window.speechSynthesis.getVoices();
      const pref = voices.find((v) => v.lang === "en-US" && /natural|google|samantha|aria|jenny|microsoft/i.test(v.name))
        || voices.find((v) => v.lang.startsWith("en-US"))
        || voices.find((v) => v.lang.startsWith("en"));
      if (pref) utter.voice = pref;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast("無法啟動語音朗讀，請確認系統音效設定");
    }
  }

  /* ---------- Progress & Theme ---------- */
  function computeProgress() {
    const sylTotal = DATA.syllabus.length;
    const sylDone = DATA.syllabus.filter((s) => state.checkedSyllabus[s.id]).length;
    const vocabTotal = DATA.vocabulary.length;
    const vocabDone = DATA.vocabulary.filter((v) => state.masteredVocab[v.id]).length;
    const pct = Math.round(((sylDone / sylTotal) * 0.65 + (vocabDone / vocabTotal) * 0.35) * 100);
    return { sylDone, sylTotal, vocabDone, vocabTotal, pct };
  }

  function updateProgressUI() {
    const p = computeProgress();
    const tEl = document.getElementById("progress-text");
    const fEl = document.getElementById("progress-fill");
    const mEl = document.getElementById("utility-vocab-meta");
    const cEl = document.getElementById("nav-vocab-count");
    if (tEl) tEl.textContent = p.pct + "%";
    if (fEl) fEl.style.width = p.pct + "%";
    if (mEl) mEl.textContent = `已熟記 ${p.vocabDone}/${p.vocabTotal}`;
    if (cEl) cEl.textContent = `${p.vocabDone}/${p.vocabTotal}`;
  }

  function applyTheme() {
    const labelEl = document.getElementById("theme-label");
    if (state.theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      if (labelEl) labelEl.textContent = "日刊";
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (labelEl) labelEl.textContent = "夜讀";
    }
  }

  /* ---------- Routing ---------- */
  function syncNavTabs() {
    document.querySelectorAll("#desk-nav .desk-tab").forEach((btn) => {
      const isActive = btn.dataset.route === currentRoute;
      btn.classList.toggle("active", isActive);
      if (isActive && typeof btn.scrollIntoView === "function") {
        btn.scrollIntoView({ inline: "nearest", block: "nearest" });
      }
    });
  }

  function navigate(route, subTarget) {
    currentRoute = route;
    if (route === "grammar" && subTarget) grammarTab = subTarget;
    if (route === "reading" && subTarget) readingTab = subTarget;
    syncNavTabs();
    const hash = subTarget ? `#${route}/${subTarget}` : `#${route}`;
    if (location.hash !== hash) history.pushState(null, "", hash);
    activeGloss = null;
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function parseHash() {
    const raw = location.hash.replace(/^#/, "");
    if (!raw) return;
    const parts = raw.split("/");
    const valid = ["overview", "vocab", "grammar", "reading", "ted", "lang", "speaking", "listening", "mock"];
    if (valid.includes(parts[0])) {
      currentRoute = parts[0];
      if (parts[0] === "grammar" && parts[1] && DATA.grammar.some((g) => g.id === parts[1])) grammarTab = parts[1];
      if (parts[0] === "reading" && parts[1] && DATA.readings.some((r) => r.id === parts[1])) readingTab = parts[1];
    }
    syncNavTabs();
  }

  /* ---------- Global Search ---------- */
  function buildSearchIndex() {
    const items = [];
    DATA.vocabulary.forEach((v) => items.push({
      tag: `字彙 · ${v.unit}`,
      title: `${v.word} (${v.pos})`,
      sub: v.zh,
      hay: `${v.word} ${v.zh} ${v.enDef} ${v.subtopic} ${v.example}`.toLowerCase(),
      action: () => { vocabMode = "list"; vocabCat = "all"; vocabStatusFilter = "all"; vocabQuery = v.word; navigate("vocab"); }
    }));
    DATA.grammar.forEach((g) => items.push({
      tag: `文法 · ${g.pageRef}`,
      title: g.title,
      sub: g.subtitle,
      hay: `${g.pageRef} ${g.expanderRef} ${g.title} ${g.summary} ${(g.traps || []).join(" ")}`.toLowerCase(),
      action: () => navigate("grammar", g.id)
    }));
    DATA.readings.forEach((r) => items.push({
      tag: "精讀",
      title: r.title,
      sub: r.source,
      hay: `${r.tabLabel} ${r.source} ${r.title} ${r.subtitle}`.toLowerCase(),
      action: () => navigate("reading", r.id)
    }));
    DATA.languageUse.p39.phrases.forEach((p) => items.push({
      tag: "對話 · p.39",
      title: p.expr,
      sub: p.zh,
      hay: `${p.expr} ${p.zh} ${p.en} ${p.ex}`.toLowerCase(),
      action: () => { langTab = "p39"; navigate("lang"); }
    }));
    DATA.languageUse.p51.phrases.forEach((p) => items.push({
      tag: "對話 · p.51",
      title: p.expr,
      sub: p.zh,
      hay: `${p.expr} ${p.zh} ${p.en} ${p.ex}`.toLowerCase(),
      action: () => { langTab = "p51"; navigate("lang"); }
    }));
    DATA.tedTalk.transcriptSections.forEach((s) => items.push({
      tag: "北極特輯",
      title: s.heading,
      sub: s.summary,
      hay: `${s.heading} ${s.summary} ${s.text}`.toLowerCase(),
      action: () => navigate("ted")
    }));
    return items;
  }
  const SEARCH_INDEX = buildSearchIndex();

  function openSearch() {
    searchPanelEl.hidden = false;
    searchInputEl.focus();
    renderSearchResults(searchInputEl.value);
  }
  function closeSearch() { searchPanelEl.hidden = true; }
  function renderSearchResults(q) {
    const query = q.trim().toLowerCase();
    if (!query) {
      searchResultsEl.innerHTML = `<div class="search-empty">輸入英文單字、中文釋義、文法頁碼（如 p.42）或 BBC / TED 關鍵詞</div>`;
      return;
    }
    const hits = SEARCH_INDEX.filter((item) => item.hay.includes(query)).slice(0, 24);
    if (!hits.length) {
      searchResultsEl.innerHTML = `<div class="search-empty">找不到符合「${escapeHtml(q)}」的條目</div>`;
      return;
    }
    searchResultsEl.innerHTML = hits.map((h, i) => `
      <button type="button" class="search-result-item" data-search-idx="${i}">
        <span class="search-tag">${escapeHtml(h.tag)}</span>
        <span class="search-result-title">${escapeHtml(h.title)}</span>
        <span class="search-result-sub">${escapeHtml(h.sub)}</span>
      </button>
    `).join("");
    searchResultsEl.querySelectorAll("[data-search-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.searchIdx);
        closeSearch();
        hits[idx].action();
      });
    });
  }

  /* ---------- Render Router ---------- */
  function render() {
    if (currentRoute === "overview") renderOverview();
    else if (currentRoute === "vocab") renderVocab();
    else if (currentRoute === "grammar") renderGrammar();
    else if (currentRoute === "reading") renderReading();
    else if (currentRoute === "ted") renderTed();
    else if (currentRoute === "lang") renderLang();
    else if (currentRoute === "speaking") renderSpeaking();
    else if (currentRoute === "listening") renderListening();
    else if (currentRoute === "mock") renderMock();
    updateProgressUI();
  }

  /* ---------- Shared Quiz Renderer ---------- */
  function renderDrillList(items, prefix) {
    return items.map((item, idx) => {
      const qid = item.id || `${prefix}-${idx}`;
      const picked = state.drillAnswers[qid];
      const answered = picked !== undefined;
      return `
        <div class="quiz-item" data-qid="${escapeHtml(qid)}">
          <div class="quiz-header">
            <span class="quiz-num">${idx + 1}</span>
            <div class="quiz-question">${escapeHtml(item.q)}</div>
          </div>
          <div class="quiz-options">
            ${item.options.map((opt, oi) => {
              let cls = "quiz-opt";
              if (answered) {
                if (oi === item.answer) cls += " is-correct";
                else if (oi === picked && oi !== item.answer) cls += " is-wrong";
              }
              return `<button type="button" class="${cls}" data-drill-pick="${oi}" data-qid="${escapeHtml(qid)}" ${answered ? "disabled" : ""}><span><strong>${String.fromCharCode(65 + oi)}.</strong></span><span>${escapeHtml(opt)}</span></button>`;
            }).join("")}
          </div>
          ${answered ? `
            <div class="quiz-explain">
              <strong>${picked === item.answer ? "答對了。" : `正確答案為 ${String.fromCharCode(65 + item.answer)}。`}</strong>
              ${escapeHtml(item.explain || "")}
              <button type="button" class="text-btn" style="margin-left:10px;" data-drill-retry="${escapeHtml(qid)}">重做此題</button>
            </div>` : ""}
        </div>
      `;
    }).join("");
  }

  function bindDrillEvents() {
    mainEl.querySelectorAll("[data-drill-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.drillAnswers[btn.dataset.qid] = Number(btn.dataset.drillPick);
        saveState();
        render();
      });
    });
    mainEl.querySelectorAll("[data-drill-retry]").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete state.drillAnswers[btn.dataset.drillRetry];
        saveState();
        render();
      });
    });
  }

  /* ---------- VIEW 1: Frontpage Overview (Asymmetric Broadsheet) ---------- */
  function renderOverview() {
    const p = computeProgress();
    const groups = {};
    DATA.syllabus.forEach((item) => {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    });
    const bestA = state.mockBest.A != null ? `${state.mockBest.A}/25` : "未作答";
    const bestB = state.mockBest.B != null ? `${state.mockBest.B}/25` : "未作答";

    mainEl.innerHTML = `
      <div class="bbc-banner">
        <div>
          <span class="bbc-badge">EXAM BULLETIN</span>
          <h2 style="margin-top:8px;">正式段考採 A / B 雙版本命題</h2>
          <p>${escapeHtml(DATA.meta.examNote)} — 題幹與選項將對稱調整，請優先熟練文法語序與閱讀推論。</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn-ghost-white" data-jump-route="mock">前往 A/B 模擬試卷 ${svgIcon("arrowRight", 14)}</button>
          <button type="button" class="btn-ghost-white" data-jump-route="reading" data-jump-sub="read-bbc">BBC 癌症疫苗專欄</button>
        </div>
      </div>

      <div class="frontpage-grid">
        <section class="frontpage-main">
          <div class="section-header" style="margin-bottom:14px;">
            <div>
              <h1>段考範圍頭版檢核表</h1>
              <p>勾選已完成的複習單元，系統會自動計算總進度並儲存在你的瀏覽器裡。</p>
            </div>
          </div>
          ${Object.entries(groups).map(([groupName, items]) => `
            <section class="checklist-group">
              <h2 class="checklist-group-title">${escapeHtml(groupName)}</h2>
              ${items.map((item) => {
                const checked = !!state.checkedSyllabus[item.id];
                const badge = item.status === "ready"
                  ? `<span class="status-pill ready">已完整收錄</span>`
                  : `<span class="status-pill partial">已對齊課本</span>`;
                return `
                  <div class="checklist-row ${checked ? "is-done" : ""}">
                    <input type="checkbox" id="chk-${item.id}" data-syl-check="${item.id}" ${checked ? "checked" : ""}>
                    <label class="checklist-body" for="chk-${item.id}">
                      <div class="checklist-title">${escapeHtml(item.title)}</div>
                      <div class="checklist-detail">${escapeHtml(item.detail)}</div>
                    </label>
                    <div class="checklist-actions">
                      ${badge}
                      <button type="button" class="btn btn-sm" data-jump-route="${item.target}" data-jump-sub="${item.subTarget || ""}">開啟 ${svgIcon("arrowRight", 13)}</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </section>
          `).join("")}
        </section>

        <aside class="frontpage-side">
          <h2 class="press-h2" style="margin-top:0;">本期戰情室</h2>
          <div class="stat-strip">
            <div class="stat-cell">
              <div class="stat-val">${p.sylDone}/${p.sylTotal}</div>
              <div class="stat-lbl">考程項目完成</div>
            </div>
            <div class="stat-cell">
              <div class="stat-val">${p.vocabDone}/${p.vocabTotal}</div>
              <div class="stat-lbl">字彙熟記數</div>
            </div>
            <div class="stat-cell">
              <div class="stat-val">${escapeHtml(bestA)}</div>
              <div class="stat-lbl">模擬 A 卷最佳</div>
            </div>
            <div class="stat-cell">
              <div class="stat-val">${escapeHtml(bestB)}</div>
              <div class="stat-lbl">模擬 B 卷最佳</div>
            </div>
          </div>

          <div class="press-box is-accent" style="margin-bottom:16px;">
            <h3 class="press-h3" style="margin-top:0;">本期快速專題導覽</h3>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <button type="button" class="btn btn-primary" data-jump-route="reading" data-jump-sub="read-bbc">BBC：Could vaccines cure cancer?</button>
              <button type="button" class="btn btn-ink" data-jump-route="ted">北極暗色特輯：Lewis Pugh (-1.7°C)</button>
              <button type="button" class="btn" data-jump-route="lang">情境對話：SB p.39 醫務 × p.51 暴風雨</button>
              <button type="button" class="btn" data-jump-route="grammar" data-jump-sub="gram-p54">文法編輯室：時態後移電訊轉換器</button>
            </div>
          </div>

          <div class="press-box">
            <h3 class="press-h3" style="margin-top:0;">收錄來源與編輯註記</h3>
            <ul class="source-note-list">
              ${DATA.meta.sources.map((s) => `<li><strong>${escapeHtml(s.label)}：</strong>${escapeHtml(s.detail)}</li>`).join("")}
            </ul>
            <p style="margin:12px 0 4px; font-size:0.84rem; font-weight:700; color:var(--warning);">課堂專屬待補 3 項（已預留自訂欄）：</p>
            <ul class="source-note-list">
              ${DATA.meta.teacherPendingNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
            </ul>
          </div>
        </aside>
      </div>
    `;

    mainEl.querySelectorAll("[data-syl-check]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.checkedSyllabus[cb.dataset.sylCheck] = cb.checked;
        saveState();
        cb.closest(".checklist-row").classList.toggle("is-done", cb.checked);
      });
    });
    mainEl.querySelectorAll("[data-jump-route]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.dataset.jumpRoute, btn.dataset.jumpSub || undefined));
    });
  }

  /* ---------- VIEW 2: Vocabulary Dictionary Index & Flashcards ---------- */
  function getFilteredVocab() {
    const q = vocabQuery.trim().toLowerCase();
    return DATA.vocabulary.filter((v) => {
      if (vocabCat !== "all" && v.category !== vocabCat) return false;
      if (vocabStatusFilter === "mastered" && !state.masteredVocab[v.id]) return false;
      if (vocabStatusFilter === "todo" && state.masteredVocab[v.id]) return false;
      if (vocabStatusFilter === "fav" && !state.favVocab[v.id]) return false;
      if (q && !`${v.word} ${v.zh} ${v.enDef} ${v.subtopic} ${v.example}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }
  function buildFlashcardDeck(filtered) {
    if (!flashcardOrder) return filtered;
    const map = new Map(filtered.map((v) => [v.id, v]));
    const ordered = flashcardOrder.map((id) => map.get(id)).filter(Boolean);
    return ordered.length === filtered.length ? ordered : filtered;
  }

  function renderVocab() {
    const filtered = getFilteredVocab();
    const counts = {
      all: DATA.vocabulary.length,
      u3: DATA.vocabulary.filter((v) => v.category === "u3").length,
      u4: DATA.vocabulary.filter((v) => v.category === "u4").length,
      u5: DATA.vocabulary.filter((v) => v.category === "u5").length,
      ted: DATA.vocabulary.filter((v) => v.category === "ted").length,
      bbc: DATA.vocabulary.filter((v) => v.category === "bbc").length
    };

    let bodyHtml = "";
    if (vocabMode === "list") {
      bodyHtml = `
        <div class="vocab-summary-bar">
          <span>索引筆數：<strong class="tabular">${filtered.length}</strong> / ${counts.all}</span>
          <span>點選喇叭發音 · 星號收藏 · 勾選標記已熟記</span>
        </div>
        ${filtered.length === 0 ? `<div class="press-box" style="text-align:center;color:var(--ink-muted);margin-top:12px;">目前篩選條件沒有符合的字詞。</div>` : `
          <div class="vocab-list">
            ${filtered.map((v) => {
              const mastered = !!state.masteredVocab[v.id];
              const fav = !!state.favVocab[v.id];
              return `
                <div class="vocab-row ${mastered ? "is-mastered" : ""}">
                  <div>
                    <div class="vocab-word">${escapeHtml(v.word)}</div>
                    <div class="vocab-meta">
                      <span class="status-pill">${escapeHtml(v.unit)}</span>
                      <span>${escapeHtml(v.pos)}</span>
                      <span>${escapeHtml(v.subtopic)}</span>
                    </div>
                  </div>
                  <div>
                    <div class="vocab-zh">${escapeHtml(v.zh)}</div>
                    <div class="vocab-en-def">${escapeHtml(v.enDef)}</div>
                    ${v.note ? `<div class="vocab-note">${escapeHtml(v.note)}</div>` : ""}
                  </div>
                  <div>
                    <div class="vocab-ex">${escapeHtml(v.example)}</div>
                    <div class="vocab-ex-zh">${escapeHtml(v.exampleZh)}</div>
                  </div>
                  <div class="vocab-actions">
                    <button type="button" class="btn-icon" data-speak="${escapeHtml(v.word)}" title="朗讀單字" aria-label="朗讀 ${escapeHtml(v.word)}">${svgIcon("speaker", 15)}</button>
                    <button type="button" class="btn-icon ${fav ? "is-fav" : ""}" data-vocab-fav="${v.id}" title="收藏" aria-label="收藏 ${escapeHtml(v.word)}">${svgIcon("star", 15)}</button>
                    <button type="button" class="btn-icon ${mastered ? "is-success" : ""}" data-vocab-master="${v.id}" title="標記已熟記" aria-label="標記 ${escapeHtml(v.word)} 已熟記">${svgIcon("check", 15)}</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `}
      `;
    } else if (vocabMode === "flashcard") {
      const deck = buildFlashcardDeck(filtered);
      if (!deck.length) {
        bodyHtml = `<div class="press-box" style="text-align:center;color:var(--ink-muted);">目前篩選條件沒有閃卡。</div>`;
      } else {
        if (flashcardIdx >= deck.length) flashcardIdx = 0;
        const card = deck[flashcardIdx];
        const mastered = !!state.masteredVocab[card.id];
        const fav = !!state.favVocab[card.id];
        const showEnFirst = flashcardDir === "en-zh";
        bodyHtml = `
          <div class="flashcard-stage">
            <div class="flashcard-top">
              <span class="tabular">索引卡 ${flashcardIdx + 1} / ${deck.length} · ${escapeHtml(card.unit)}（${escapeHtml(card.subtopic)}）</span>
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button type="button" class="btn btn-sm" id="fc-dir-btn">${showEnFirst ? "英 → 中" : "中 → 英"}</button>
                <button type="button" class="btn btn-sm" id="fc-shuffle-btn">${svgIcon("shuffle", 14)} 隨機洗牌</button>
              </div>
            </div>
            <button type="button" class="flashcard" id="flashcard-surface" aria-label="點選或按空白鍵翻面">
              ${!flashcardFlipped ? `
                <div class="flashcard-word">${escapeHtml(showEnFirst ? card.word : card.zh)}</div>
                <div class="flashcard-pos">${escapeHtml(showEnFirst ? card.pos : `${card.unit} · ${card.pos}`)}</div>
                <div class="flashcard-hint">點選卡片或按 Space 翻面 · R 朗讀 · ← / → 換張 · 1 熟記 · 2 收藏</div>
              ` : `
                <div class="flashcard-word" style="font-size:1.6rem;">${escapeHtml(card.word)}</div>
                <div class="flashcard-answer">
                  <div class="flashcard-zh">${escapeHtml(card.zh)}</div>
                  <div class="flashcard-def">${escapeHtml(card.pos)} — ${escapeHtml(card.enDef)}</div>
                  <div class="flashcard-ex">${escapeHtml(card.example)}<div class="vocab-ex-zh" style="margin-top:4px;">${escapeHtml(card.exampleZh)}</div></div>
                </div>
              `}
            </button>
            <div class="flashcard-controls">
              <button type="button" class="btn" id="fc-prev-btn">${svgIcon("arrowLeft", 14)} 上一張</button>
              <button type="button" class="btn" data-speak="${escapeHtml(card.word)}">${svgIcon("speaker", 14)} 朗讀</button>
              <button type="button" class="btn ${fav ? "btn-primary" : ""}" id="fc-fav-btn">${svgIcon("star", 14)} ${fav ? "已收藏" : "收藏"}</button>
              <button type="button" class="btn ${mastered ? "btn-ink" : ""}" id="fc-master-btn">${svgIcon("check", 14)} ${mastered ? "已熟記" : "標記熟記"}</button>
              <button type="button" class="btn" id="fc-next-btn">下一張 ${svgIcon("arrowRight", 14)}</button>
            </div>
          </div>
        `;
      }
    } else {
      const deck = filtered;
      if (!deck.length) {
        bodyHtml = `<div class="press-box" style="text-align:center;color:var(--ink-muted);">目前篩選條件沒有聽寫題目。</div>`;
      } else {
        if (spellIdx >= deck.length) spellIdx = 0;
        const card = deck[spellIdx];
        bodyHtml = `
          <div class="spell-card">
            <div style="display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:0.82rem; color:var(--ink-secondary); margin-bottom:10px;">
              <span>DICTATION ${spellIdx + 1} / ${deck.length} · ${escapeHtml(card.unit)}</span>
              <span>${escapeHtml(card.pos)}</span>
            </div>
            <div style="font-size:1.35rem; font-weight:700; margin-bottom:6px;">${escapeHtml(card.zh)}</div>
            <div style="font-size:0.9rem; color:var(--ink-secondary); margin-bottom:14px;">英文定義：${escapeHtml(card.enDef)}</div>
            <button type="button" class="btn btn-ink" data-speak="${escapeHtml(card.word)}">${svgIcon("speaker", 15)} 播放單字發音</button>
            <div class="spell-input-row">
              <input type="text" id="spell-input" placeholder="請輸入英文單字或片語…" autocomplete="off" spellcheck="false">
              <button type="button" class="btn btn-primary" id="spell-check-btn">送出校對</button>
            </div>
            ${spellResult ? `<div class="spell-feedback ${spellResult.ok ? "ok" : "bad"}">${escapeHtml(spellResult.msg)}</div>` : ""}
            <div style="display:flex; justify-content:space-between; margin-top:16px; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" id="spell-prev-btn">${svgIcon("arrowLeft", 13)} 上一題</button>
              <button type="button" class="btn btn-sm" id="spell-reveal-btn">顯示解答</button>
              <button type="button" class="btn btn-sm" id="spell-next-btn">下一題 ${svgIcon("arrowRight", 13)}</button>
            </div>
          </div>
        `;
      }
    }

    mainEl.innerHTML = `
      <div class="section-header">
        <div>
          <h1>字彙索引與閃卡室</h1>
          <p>收錄 Unit 3–5 課本詞彙、老師 Unit 3 補充檔 22 字、TED 北極長泳 39 字與 BBC 癌症疫苗 13 字，總計 ${counts.all} 筆。</p>
        </div>
      </div>

      <div class="tab-bar" role="tablist">
        <button type="button" class="tab-btn ${vocabMode === "list" ? "active" : ""}" data-vmode="list">辭典索引清單</button>
        <button type="button" class="tab-btn ${vocabMode === "flashcard" ? "active" : ""}" data-vmode="flashcard">實體感索引閃卡</button>
        <button type="button" class="tab-btn ${vocabMode === "spell" ? "active" : ""}" data-vmode="spell">聽寫校對台</button>
      </div>

      <div class="toolbar">
        <select class="toolbar-select" id="vocab-cat-select" aria-label="依單元篩選">
          <option value="all" ${vocabCat === "all" ? "selected" : ""}>全部版面（${counts.all}）</option>
          <option value="u3" ${vocabCat === "u3" ? "selected" : ""}>Unit 3：What We Read（${counts.u3}）</option>
          <option value="u4" ${vocabCat === "u4" ? "selected" : ""}>Unit 4：Taking Care of Yourself（${counts.u4}）</option>
          <option value="u5" ${vocabCat === "u5" ? "selected" : ""}>Unit 5：Disasters &amp; Emergencies（${counts.u5}）</option>
          <option value="ted" ${vocabCat === "ted" ? "selected" : ""}>TED：Lewis Pugh（${counts.ted}）</option>
          <option value="bbc" ${vocabCat === "bbc" ? "selected" : ""}>BBC：6 Minute English（${counts.bbc}）</option>
        </select>
        <select class="toolbar-select" id="vocab-status-select" aria-label="依熟記狀態篩選">
          <option value="all" ${vocabStatusFilter === "all" ? "selected" : ""}>全部狀態</option>
          <option value="todo" ${vocabStatusFilter === "todo" ? "selected" : ""}>尚未熟記</option>
          <option value="mastered" ${vocabStatusFilter === "mastered" ? "selected" : ""}>已熟記</option>
          <option value="fav" ${vocabStatusFilter === "fav" ? "selected" : ""}>星號收藏</option>
        </select>
        <input type="search" class="toolbar-search" id="vocab-search-input" value="${escapeHtml(vocabQuery)}" placeholder="篩選單字、中文釋義或例句…">
      </div>
      ${bodyHtml}
    `;

    bindSpeakButtons();
    mainEl.querySelectorAll("[data-vmode]").forEach((btn) => btn.addEventListener("click", () => { vocabMode = btn.dataset.vmode; flashcardFlipped = false; spellResult = null; renderVocab(); }));
    document.getElementById("vocab-cat-select").addEventListener("change", (e) => { vocabCat = e.target.value; flashcardOrder = null; flashcardIdx = 0; spellIdx = 0; flashcardFlipped = false; spellResult = null; renderVocab(); });
    document.getElementById("vocab-status-select").addEventListener("change", (e) => { vocabStatusFilter = e.target.value; flashcardOrder = null; flashcardIdx = 0; spellIdx = 0; flashcardFlipped = false; spellResult = null; renderVocab(); });
    document.getElementById("vocab-search-input").addEventListener("input", (e) => {
      vocabQuery = e.target.value; flashcardOrder = null; flashcardIdx = 0; spellIdx = 0;
      const pos = e.target.selectionStart;
      renderVocab();
      const ni = document.getElementById("vocab-search-input");
      if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
    });
    mainEl.querySelectorAll("[data-vocab-fav]").forEach((btn) => btn.addEventListener("click", () => {
      const id = btn.dataset.vocabFav;
      if (state.favVocab[id]) delete state.favVocab[id]; else state.favVocab[id] = true;
      saveState(); renderVocab();
    }));
    mainEl.querySelectorAll("[data-vocab-master]").forEach((btn) => btn.addEventListener("click", () => {
      const id = btn.dataset.vocabMaster;
      if (state.masteredVocab[id]) delete state.masteredVocab[id]; else state.masteredVocab[id] = true;
      saveState(); renderVocab();
    }));

    if (vocabMode === "flashcard" && filtered.length) {
      const deck = buildFlashcardDeck(filtered);
      const card = deck[flashcardIdx];
      document.getElementById("flashcard-surface").addEventListener("click", () => { flashcardFlipped = !flashcardFlipped; renderVocab(); });
      document.getElementById("fc-prev-btn").addEventListener("click", () => { flashcardIdx = (flashcardIdx - 1 + deck.length) % deck.length; flashcardFlipped = false; renderVocab(); });
      document.getElementById("fc-next-btn").addEventListener("click", () => { flashcardIdx = (flashcardIdx + 1) % deck.length; flashcardFlipped = false; renderVocab(); });
      document.getElementById("fc-dir-btn").addEventListener("click", () => { flashcardDir = flashcardDir === "en-zh" ? "zh-en" : "en-zh"; flashcardFlipped = false; renderVocab(); });
      document.getElementById("fc-shuffle-btn").addEventListener("click", () => { flashcardOrder = deck.map((d) => d.id).sort(() => Math.random() - 0.5); flashcardIdx = 0; flashcardFlipped = false; renderVocab(); });
      document.getElementById("fc-fav-btn").addEventListener("click", () => { if (state.favVocab[card.id]) delete state.favVocab[card.id]; else state.favVocab[card.id] = true; saveState(); renderVocab(); });
      document.getElementById("fc-master-btn").addEventListener("click", () => { if (state.masteredVocab[card.id]) delete state.masteredVocab[card.id]; else state.masteredVocab[card.id] = true; saveState(); renderVocab(); });
    }
    if (vocabMode === "spell" && filtered.length) {
      const card = filtered[spellIdx];
      const input = document.getElementById("spell-input");
      const checkSpell = () => {
        const val = input.value.trim().toLowerCase();
        const target = card.word.toLowerCase();
        const coreTarget = target.split("/")[0].replace(/\(.*?\)/g, "").trim();
        if (val && (val === target || val === coreTarget)) {
          spellResult = { ok: true, msg: `校對正確！標準拼字：${card.word}` };
          state.masteredVocab[card.id] = true; saveState();
        } else {
          spellResult = { ok: false, msg: `拼字不符：「${input.value.trim() || "(空白)"}」→ 正解：${card.word}` };
        }
        renderVocab();
      };
      document.getElementById("spell-check-btn").addEventListener("click", checkSpell);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") checkSpell(); });
      document.getElementById("spell-reveal-btn").addEventListener("click", () => { spellResult = { ok: true, msg: `參考答案：${card.word}（${card.zh}）` }; renderVocab(); });
      document.getElementById("spell-prev-btn").addEventListener("click", () => { spellIdx = (spellIdx - 1 + filtered.length) % filtered.length; spellResult = null; renderVocab(); });
      document.getElementById("spell-next-btn").addEventListener("click", () => { spellIdx = (spellIdx + 1) % filtered.length; spellResult = null; renderVocab(); });
    }
  }

  /* ---------- VIEW 3: Grammar Stylebook ---------- */
  function renderGrammar() {
    const g = DATA.grammar.find((x) => x.id === grammarTab) || DATA.grammar[0];
    let visualHtml = "";

    if (g.visualType === "timeline") {
      visualHtml = `
        <div class="timeline-box">
          <svg class="timeline-svg" viewBox="0 0 680 155" role="img" aria-label="過去完成式時間軸：先發生事件用 had + p.p.，後發生事件用過去簡單式">
            <line x1="40" y1="88" x2="640" y2="88" stroke="currentColor" stroke-width="2.5"/>
            <polygon points="640,88 628,82 628,94" fill="currentColor"/>
            <rect x="161" y="79" width="18" height="18" fill="#b80000"/>
            <rect x="391" y="79" width="18" height="18" fill="currentColor"/>
            <circle cx="575" cy="88" r="6" fill="currentColor" fill-opacity="0.45"/>
            <text x="170" y="34" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">1st Event（較早發生）</text>
            <text x="170" y="54" text-anchor="middle" fill="#b80000" font-size="13" font-weight="700">Past Perfect: had + p.p.</text>
            <text x="170" y="124" text-anchor="middle" fill="currentColor" fill-opacity="0.82" font-size="12">Lou had already seen the doctor</text>
            <text x="400" y="34" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">2nd Event（較晚發生）</text>
            <text x="400" y="54" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">Simple Past: V-ed</text>
            <text x="400" y="124" text-anchor="middle" fill="currentColor" fill-opacity="0.82" font-size="12">when his wife called him.</text>
            <text x="575" y="124" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="12">NOW 現在</text>
          </svg>
        </div>
      `;
    } else if (g.visualType === "backshift" && g.backshiftSamples) {
      const sample = g.backshiftSamples[backshiftIdx] || g.backshiftSamples[0];
      visualHtml = `
        <div class="backshift-demo">
          <div style="font-weight:800; font-size:0.95rem; margin-bottom:10px;">報社電訊時態後移轉換器（點選情境即時對照）</div>
          <div class="backshift-pills">
            ${g.backshiftSamples.map((s, i) => `<button type="button" class="backshift-pill ${i === backshiftIdx ? "active" : ""}" data-bs-idx="${i}">${escapeHtml(s.label)}</button>`).join("")}
          </div>
          <div class="backshift-compare">
            <div class="backshift-pane">
              <div class="backshift-pane-label">DIRECT SPEECH 直接引語</div>
              <div class="backshift-pane-text">${escapeHtml(sample.direct)}</div>
            </div>
            <div class="backshift-pane is-target">
              <div class="backshift-pane-label" style="color:var(--bbc-red);">INDIRECT SPEECH 間接引語</div>
              <div class="backshift-pane-text">${escapeHtml(sample.indirect)}</div>
            </div>
          </div>
          <div style="margin-top:10px; font-size:0.86rem; color:var(--ink-secondary);"><strong>校對重點：</strong>${escapeHtml(sample.rule)}</div>
        </div>
      `;
    } else if (g.visualType === "review-tables") {
      visualHtml = `
        <h3 class="press-h3">全時態速查總覽（SB p.132 + t-006-all-tenses）</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>時態</th><th>核心用法</th><th>訊號詞</th><th>課本例句</th></tr></thead>
            <tbody>${g.tenseTable.map((row) => `<tr><td><strong>${escapeHtml(row.tense)}</strong></td><td>${escapeHtml(row.usage)}</td><td><code>${escapeHtml(row.signal)}</code></td><td>${escapeHtml(row.example)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
        <div class="press-box is-red" style="margin-bottom:16px;">
          <strong>Stative (Non-Action) 狀態動詞（不可用於進行式）：</strong><br>
          <span style="font-size:0.88rem;">${escapeHtml(g.stativeVerbs)}</span>
        </div>
        <h3 class="press-h3">動名詞 (V-ing) vs. 不定詞 (to + V) 高頻動詞表</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>類別</th><th>常見搭配動詞</th></tr></thead>
            <tbody>
              <tr><td><strong>只接 V-ing</strong></td><td>${escapeHtml(g.gerundInfinitive.gerunds)}</td></tr>
              <tr><td><strong>只接 to + V</strong></td><td>${escapeHtml(g.gerundInfinitive.infinitives)}</td></tr>
              <tr><td><strong>兩者皆可</strong></td><td>${escapeHtml(g.gerundInfinitive.both)}</td></tr>
            </tbody>
          </table>
        </div>
        <h3 class="press-h3">主動 vs. 被動語態核心公式</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>時態被動</th><th>結構公式</th><th>段考情境例句</th></tr></thead>
            <tbody>${g.passiveRows.map((p) => `<tr><td><strong>${escapeHtml(p.form)}</strong></td><td><code>${escapeHtml(p.structure)}</code></td><td>${escapeHtml(p.example)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
        <div class="press-box">
          <label class="field-label" for="grammar-notes-input">我的課堂文法補充筆記（自動存檔）</label>
          <textarea class="text-area" id="grammar-notes-input" placeholder="貼上老師課堂補充的文法重點或易錯題…">${escapeHtml(state.grammarNotes || "")}</textarea>
        </div>
      `;
    }

    mainEl.innerHTML = `
      <div class="section-header">
        <div>
          <h1>文法編輯室（Stylebook）</h1>
          <p>完整涵蓋 SB p.30、p.40、p.42、p.52、p.54、Grammar Expander p.130–134 與課堂綜合複習。</p>
        </div>
      </div>

      <div class="tab-bar" role="tablist">
        ${DATA.grammar.map((item) => `<button type="button" class="tab-btn ${item.id === g.id ? "active" : ""}" data-gram-tab="${item.id}">${escapeHtml(item.pageRef)}</button>`).join("")}
      </div>

      <div class="press-box is-accent" style="margin-bottom:16px;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:6px;">
          <h2 style="margin:0; font-family:var(--font-display); font-size:1.45rem;">${escapeHtml(g.title)}</h2>
          <span class="status-pill">${escapeHtml(g.expanderRef)}</span>
        </div>
        <p style="margin:0 0 8px; color:var(--ink-secondary);">${escapeHtml(g.subtitle)}</p>
        <p style="margin:0; font-weight:600;">${escapeHtml(g.summary)}</p>
      </div>

      ${visualHtml}

      ${g.formulas ? `
        <h3 class="press-h3">句型公式與課本對照例句</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>類型</th><th>結構規則</th><th>原句 / 情境</th><th>目標寫法</th></tr></thead>
            <tbody>${g.formulas.map((f) => `<tr><td><strong>${escapeHtml(f.type)}</strong></td><td>${escapeHtml(f.rule)}</td><td>${escapeHtml(f.direct)}</td><td><strong>${escapeHtml(f.embedded)}</strong></td></tr>`).join("")}</tbody>
          </table>
        </div>
      ` : ""}

      ${g.commonIntros ? `
        <div class="press-box" style="margin-bottom:14px;">
          <h3 class="press-h3" style="margin-top:0;">常用引導語與標點分類</h3>
          <ul class="trap-list">${g.commonIntros.map((ci) => `<li>${escapeHtml(ci)}</li>`).join("")}</ul>
        </div>
      ` : ""}

      ${g.traps ? `
        <div class="press-box is-warning" style="margin:14px 0;">
          <strong>編輯室校對警示（Be Careful! 必考陷阱）</strong>
          <ul class="trap-list">${g.traps.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
        </div>
      ` : ""}

      <h2 class="press-h2">隨堂校對測驗（${g.drills.length} 題）</h2>
      ${renderDrillList(g.drills, g.id)}
    `;

    mainEl.querySelectorAll("[data-gram-tab]").forEach((btn) => btn.addEventListener("click", () => {
      grammarTab = btn.dataset.gramTab;
      history.replaceState(null, "", `#grammar/${grammarTab}`);
      renderGrammar();
    }));
    mainEl.querySelectorAll("[data-bs-idx]").forEach((btn) => btn.addEventListener("click", () => {
      backshiftIdx = Number(btn.dataset.bsIdx); renderGrammar();
    }));
    const noteEl = document.getElementById("grammar-notes-input");
    if (noteEl) noteEl.addEventListener("input", () => { state.grammarNotes = noteEl.value; saveState(); });
    bindDrillEvents();
  }

  /* ---------- VIEW 4: Reading Room & BBC Special ---------- */
  function highlightGlossary(text, glossary) {
    let html = escapeHtml(text);
    if (!glossary || !glossary.length) return html;
    [...glossary].sort((a, b) => b.length - a.length).forEach((term) => {
      const safe = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      html = html.replace(new RegExp(`\\b(${safe})\\b`, "gi"), (m) => `<button type="button" class="gloss-term" data-gloss="${escapeHtml(term)}">${m}</button>`);
    });
    return html;
  }

  function findGlossDef(term) {
    const t = term.toLowerCase();
    const v = DATA.vocabulary.find((x) => {
      const w = x.word.toLowerCase();
      return w === t || w.startsWith(t) || t.startsWith(w.split(" /")[0].split(" (")[0]);
    });
    if (v) return `${v.word} (${v.pos})：${v.zh} — ${v.enDef}`;
    const extras = {
      remedies: "remedy (n.)：療法、補救辦法",
      meditation: "meditation (n.)：冥想、靜坐",
      supplements: "supplement (n.)：營養補充品／輔助",
      epidemics: "epidemic (n.)：地區性／區域性流行病",
      pandemics: "pandemic (n.)：全球大流行",
      vaccinations: "vaccination (n.)：疫苗接種（源自拉丁文 vacca 牛）",
      complications: "complication (n.)：併發症",
      outbreaks: "outbreak (n.)：（疾病）突然爆發",
      afflicted: "afflict (v.)：折磨、肆虐",
      infected: "infect (v.)：感染",
      eradicated: "eradicate (v.)：徹底根除",
      inoculated: "inoculate (v.)：接種疫苗、種痘",
      quarantining: "quarantine (v./n.)：隔離檢疫",
      priming: "prime (v.)：預先啟動、使準備就緒",
      "false dawns": "false dawn：假曙光、看似好轉其實空歡喜",
      mutations: "mutation (n.)：DNA 突變",
      "come down with": "come down with：染上（感冒或病毒）"
    };
    return extras[t] || `關鍵字「${term}」— 請參考字彙索引取得完整例句。`;
  }

  function renderReading() {
    const r = DATA.readings.find((x) => x.id === readingTab) || DATA.readings[0];
    document.documentElement.style.setProperty("--reading-size", `${state.readingSize}rem`);
    const isFeature = r.id === "read-p46" || r.id === "read-p56";

    let contentHtml = "";
    if (r.id === "read-news") {
      contentHtml = `
        <div class="press-box" style="margin-bottom:16px;">
          <h2 style="margin:0 0 6px; font-family:var(--font-display);">${escapeHtml(r.title)}</h2>
          <p style="margin:0 0 12px; color:var(--ink-secondary);">${escapeHtml(r.subtitle)}</p>
          <h3 class="press-h3">新聞標題省略文法與 5W1H 倒金字塔速讀</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>新聞規則</th><th>課本與實戰範例</th></tr></thead>
              <tbody>${r.headlineRules.map((hr) => `<tr><td><strong>${escapeHtml(hr.rule)}</strong></td><td>${escapeHtml(hr.example)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
          <h3 class="press-h3">SB p.55 災害新聞標題 → 間接引語改寫</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>媒體</th><th>頭版標題</th><th>間接引語改寫</th></tr></thead>
              <tbody>${r.sbHeadlines.map((sh) => `<tr><td><strong>${escapeHtml(sh.outlet)}</strong></td><td>${escapeHtml(sh.headline)}</td><td>${escapeHtml(sh.indirect)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        </div>
        <div class="press-box">
          <h3 class="press-h3" style="margin-top:0;">我的課堂 News English 電訊紀錄（自動存檔）</h3>
          <div class="form-grid">
            <div><label class="field-label" for="news-title-in">新聞標題</label><input class="text-input" id="news-title-in" type="text" placeholder="例如：Global leaders pledge new climate targets"></div>
            <div><label class="field-label" for="news-kw-in">關鍵單字</label><input class="text-input" id="news-kw-in" type="text" placeholder="例如：pledge, emission, renewable"></div>
          </div>
          <label class="field-label" for="news-sum-in">重點摘要 / 考點筆記</label>
          <textarea class="text-area" id="news-sum-in" placeholder="記錄 5W1H 重點或老師提示的考點…"></textarea>
          <div style="margin-top:10px;"><button type="button" class="btn btn-primary" id="news-add-btn">${svgIcon("plus", 14)} 新增新聞紀錄</button></div>
          <div style="margin-top:14px;">
            ${state.classNews.length === 0 ? `<div style="font-size:0.88rem; color:var(--ink-muted);">目前尚未新增課堂新聞紀錄。</div>` : state.classNews.map((n) => `
              <div class="saved-item-row">
                <div>
                  <div style="font-weight:700; ${n.done ? "text-decoration:line-through;color:var(--ink-muted);" : ""}">${escapeHtml(n.title)}</div>
                  ${n.keywords ? `<div style="font-size:0.82rem; color:var(--bbc-red); margin-top:2px;">關鍵字：${escapeHtml(n.keywords)}</div>` : ""}
                  ${n.summary ? `<div style="font-size:0.88rem; color:var(--ink-secondary); margin-top:4px; white-space:pre-line;">${escapeHtml(n.summary)}</div>` : ""}
                </div>
                <div style="display:flex; gap:6px; flex-shrink:0;">
                  <button type="button" class="btn-icon ${n.done ? "is-success" : ""}" data-news-toggle="${escapeHtml(n.id)}" title="標記已複習">${svgIcon("check", 14)}</button>
                  <button type="button" class="btn-icon" data-news-del="${escapeHtml(n.id)}" title="刪除">${svgIcon("trash", 14)}</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      contentHtml = `
        ${r.id === "read-bbc" ? `
          <div class="bbc-banner">
            <div>
              <span class="bbc-badge">BBC LEARNING ENGLISH · 6 MINUTE ENGLISH</span>
              <h2 style="margin-top:8px;">Could vaccines cure cancer?</h2>
              <p>Episode 261105 · 主持人 Georgie &amp; Phil · 個人化 mRNA 癌症疫苗專題</p>
            </div>
            <a class="btn-ghost-white" href="${escapeHtml(r.sourceUrl)}" target="_blank" rel="noopener noreferrer">${svgIcon("external", 14)} 開啟 BBC 原頁</a>
          </div>
        ` : ""}

        <div class="reading-toolbar">
          <div class="reading-toolbar-group">
            <button type="button" class="btn btn-sm ${state.bilingual ? "btn-ink" : ""}" id="toggle-bilingual-btn">${state.bilingual ? "雙語對照：開" : "純英文模式"}</button>
            <button type="button" class="btn btn-sm" id="font-dec-btn">A−</button>
            <button type="button" class="btn btn-sm" id="font-inc-btn">A+</button>
          </div>
          <span class="status-pill">${escapeHtml(r.source)}</span>
        </div>

        ${activeGloss ? `
          <div class="inline-gloss-box" id="inline-gloss-box">
            <div><strong>詞彙註腳：</strong>${escapeHtml(activeGloss.def)}</div>
            <button type="button" class="btn-icon" id="close-gloss-btn" aria-label="關閉註腳">${svgIcon("close", 14)}</button>
          </div>
        ` : ""}

        ${r.quizBox ? `
          <div class="press-box is-red" style="margin-bottom:16px;">
            <strong>BBC 官方本集 WHO 隨堂問答：</strong>${escapeHtml(r.quizBox.question)}
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
              ${r.quizBox.options.map((op, i) => `<button type="button" class="btn btn-sm" data-bbc-quiz="${i}">${escapeHtml(op)}</button>`).join("")}
            </div>
            <div id="bbc-quiz-msg" style="margin-top:8px; font-size:0.88rem;"></div>
          </div>
        ` : ""}

        ${r.keyVocab ? `
          <div class="table-wrap" style="margin-bottom:18px;">
            <table>
              <thead><tr><th>BBC 官方 6 大必考詞彙</th><th>英文釋義與中文</th></tr></thead>
              <tbody>${r.keyVocab.map((kv) => `<tr><td><strong>${escapeHtml(kv.word)}</strong></td><td>${escapeHtml(kv.def)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        ` : ""}

        <article class="reading-article ${isFeature ? "feature-article" : ""}">
          <h2>${escapeHtml(r.title)}</h2>
          <p class="reading-sub">${escapeHtml(r.subtitle)}（點選文中紅色虛線詞彙可查看即時註腳）</p>
          ${r.paragraphs.map((p, i) => `
            <section class="reading-para">
              <div class="reading-para-head">
                <span class="reading-speaker">${escapeHtml(p.speaker || `PARAGRAPH ${i + 1}`)}</span>
                <button type="button" class="btn-icon" data-speak="${escapeHtml(p.en)}" title="朗讀本段" aria-label="朗讀第 ${i + 1} 段">${svgIcon("speaker", 14)}</button>
              </div>
              <div class="reading-en">${highlightGlossary(p.en, r.glossary)}</div>
              ${state.bilingual ? `<div class="reading-zh">${escapeHtml(p.zh)}</div>` : ""}
            </section>
          `).join("")}
        </article>

        ${r.comparison ? `
          <h2 class="press-h2">四大醫療照護學派比較矩陣</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>類型</th><th>核心定義</th><th>課本情境舉例</th></tr></thead>
              <tbody>${r.comparison.map((c) => `<tr><td><strong>${escapeHtml(c.name)}</strong></td><td>${escapeHtml(c.core)}</td><td>${escapeHtml(c.example)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        ` : ""}

        ${r.factCards ? `
          <h2 class="press-h2">SB p.57 歷史重大疫病檔案</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>疫病名稱</th><th>年代</th><th>傳播途徑</th><th>死亡人數與影響</th></tr></thead>
              <tbody>${r.factCards.map((fc) => `<tr><td><strong>${escapeHtml(fc.event)}</strong></td><td>${escapeHtml(fc.date)}</td><td>${escapeHtml(fc.spread)}</td><td>${escapeHtml(fc.deaths)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        ` : ""}

        ${r.confirmFacts ? `
          <details class="clean-details">
            <summary>SB p.57 Confirm Facts（間接引語標準答句）</summary>
            <div class="details-body">${r.confirmFacts.map((cf) => `<p style="margin:0 0 10px;"><strong>Q: ${escapeHtml(cf.q)}</strong><br>${escapeHtml(cf.a)}</p>`).join("")}</div>
          </details>
        ` : ""}

        ${r.questions ? `<h2 class="press-h2">閱讀理解隨堂測驗（${r.questions.length} 題）</h2>${renderDrillList(r.questions, r.id)}` : ""}
      `;
    }

    mainEl.innerHTML = `
      <div class="section-header">
        <div>
          <h1>專題精讀與 BBC 科學版</h1>
          <p>收錄 SB p.46 醫療選擇、SB p.56 傳染病史、BBC 6 Minute English 癌症疫苗逐字稿與 News English 速讀攻略。</p>
        </div>
      </div>
      <div class="tab-bar" role="tablist">
        ${DATA.readings.map((item) => `<button type="button" class="tab-btn ${item.id === r.id ? "active" : ""}" data-read-tab="${item.id}">${escapeHtml(item.tabLabel)}</button>`).join("")}
      </div>
      ${contentHtml}
    `;

    bindSpeakButtons();
    mainEl.querySelectorAll("[data-read-tab]").forEach((btn) => btn.addEventListener("click", () => {
      readingTab = btn.dataset.readTab; activeGloss = null;
      history.replaceState(null, "", `#reading/${readingTab}`); renderReading();
    }));

    if (r.id === "read-news") {
      document.getElementById("news-add-btn").addEventListener("click", () => {
        const t = document.getElementById("news-title-in").value.trim();
        const k = document.getElementById("news-kw-in").value.trim();
        const s = document.getElementById("news-sum-in").value.trim();
        if (!t) { showToast("請先輸入新聞標題"); return; }
        state.classNews.unshift({ id: "news-" + Date.now(), title: t, keywords: k, summary: s, done: false });
        saveState(); showToast("已新增新聞紀錄"); renderReading();
      });
      mainEl.querySelectorAll("[data-news-toggle]").forEach((btn) => btn.addEventListener("click", () => {
        const item = state.classNews.find((x) => x.id === btn.dataset.newsToggle);
        if (item) { item.done = !item.done; saveState(); renderReading(); }
      }));
      mainEl.querySelectorAll("[data-news-del]").forEach((btn) => btn.addEventListener("click", () => {
        state.classNews = state.classNews.filter((x) => x.id !== btn.dataset.newsDel);
        saveState(); renderReading();
      }));
    } else {
      document.getElementById("toggle-bilingual-btn").addEventListener("click", () => { state.bilingual = !state.bilingual; saveState(); renderReading(); });
      document.getElementById("font-dec-btn").addEventListener("click", () => { state.readingSize = Math.max(0.92, +(state.readingSize - 0.08).toFixed(2)); saveState(); renderReading(); });
      document.getElementById("font-inc-btn").addEventListener("click", () => { state.readingSize = Math.min(1.3, +(state.readingSize + 0.08).toFixed(2)); saveState(); renderReading(); });
      mainEl.querySelectorAll("[data-gloss]").forEach((btn) => btn.addEventListener("click", () => {
        activeGloss = { word: btn.dataset.gloss, def: findGlossDef(btn.dataset.gloss) }; renderReading();
      }));
      const closeBtn = document.getElementById("close-gloss-btn");
      if (closeBtn) closeBtn.addEventListener("click", () => { activeGloss = null; renderReading(); });
      mainEl.querySelectorAll("[data-bbc-quiz]").forEach((btn) => btn.addEventListener("click", () => {
        const i = Number(btn.dataset.bbcQuiz);
        const msgEl = document.getElementById("bbc-quiz-msg");
        if (msgEl) msgEl.innerHTML = i === r.quizBox.answer
          ? `<strong style="color:var(--success);">答對了！</strong>${escapeHtml(r.quizBox.note)}`
          : `<strong style="color:var(--danger);">答案揭曉：</strong>${escapeHtml(r.quizBox.note)}`;
      }));
      if (r.questions) bindDrillEvents();
    }
  }

  /* ---------- VIEW 5: TED North Pole Dark Pull-Out Special ---------- */
  function renderTed() {
    const t = DATA.tedTalk;
    mainEl.innerHTML = `
      <div class="arctic-special">
        <div class="arctic-head">
          <div>
            <h1>${escapeHtml(t.title)}</h1>
            <p class="arctic-sub">${escapeHtml(t.speaker)} · ${escapeHtml(t.event)}</p>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-arctic-outline" id="ted-embed-toggle">${tedEmbedOpen ? "收合內嵌影片" : "展開 YouTube 內嵌"}</button>
            <a class="btn btn-arctic" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer">${svgIcon("external", 14)} 在 YouTube 開啟</a>
          </div>
        </div>
        ${tedEmbedOpen ? `<div class="video-embed-wrap"><iframe src="${escapeHtml(t.embedUrl)}" title="Lewis Pugh TED Talk" allowfullscreen loading="lazy"></iframe></div>` : ""}

        <div class="arctic-metrics-grid">
          ${t.metrics.map((m) => `
            <div class="arctic-metric">
              <div class="arctic-metric-val">${escapeHtml(m.value)}</div>
              <div class="arctic-metric-label">${escapeHtml(m.label)}</div>
              <div class="arctic-metric-sub">${escapeHtml(m.sub)}</div>
            </div>
          `).join("")}
        </div>

        <div class="press-box" style="margin-bottom:20px;">
          <h3 class="press-h3" style="margin-top:0; color:#ffffff;">水溫對比尺標（Put it in perspective）</h3>
          <div class="temp-chart">
            ${t.tempCompare.map((tc) => `
              <div class="temp-row">
                <span>${escapeHtml(tc.label)}</span>
                <div class="temp-track"><div class="temp-bar ${tc.tone}" style="width:${tc.pct}%;"></div></div>
                <span class="tabular" style="text-align:right; font-weight:700; color:#e0f2fe;">${tc.temp}°C</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="table-wrap" style="margin-bottom:24px;">
          <table>
            <thead><tr><th>#</th><th>氣候變遷三大行動</th><th>演講核心說明</th></tr></thead>
            <tbody>${t.threeActions.map((a, i) => `<tr><td class="tabular"><strong>${i + 1}</strong></td><td><strong>${escapeHtml(a.title)}</strong></td><td>${escapeHtml(a.desc)}</td></tr>`).join("")}</tbody>
          </table>
        </div>

        <h2 class="press-h2">北極現場逐字稿與段考導讀</h2>
        <article class="reading-article">
          ${t.transcriptSections.map((s) => `
            <section class="reading-para">
              <div class="reading-para-head">
                <span class="reading-speaker">${escapeHtml(s.heading)}</span>
                <button type="button" class="btn-icon" data-speak="${escapeHtml(s.text)}" title="朗讀本段">${svgIcon("speaker", 14)}</button>
              </div>
              <div class="reading-en">${escapeHtml(s.text)}</div>
              <div class="reading-zh"><strong>段落大意：</strong>${escapeHtml(s.summary)}</div>
            </section>
          `).join("")}
        </article>

        <h2 class="press-h2">北極特輯測驗（${t.questions.length} 題）</h2>
        ${renderDrillList(t.questions, "ted")}
      </div>
    `;

    bindSpeakButtons();
    document.getElementById("ted-embed-toggle").addEventListener("click", () => { tedEmbedOpen = !tedEmbedOpen; renderTed(); });
    bindDrillEvents();
  }

  /* ---------- VIEW 6: Language Use (Health Teal vs Hazard Amber) ---------- */
  function renderLang() {
    let bodyHtml = "";
    if (langTab === "p39" || langTab === "p51") {
      const sec = DATA.languageUse[langTab];
      const banner = langTab === "p39"
        ? `<div class="health-banner"><h2>${escapeHtml(sec.title)}</h2><p>${escapeHtml(sec.subtitle)} — SB p.39 醫療對話 8 大核心片語</p></div>`
        : `<div class="hazard-banner"><span class="hazard-tag">WEATHER ALERT · BREAKING WIRE</span><h2>${escapeHtml(sec.title)}</h2><p>${escapeHtml(sec.subtitle)} — SB p.51 暴風雨新聞 7 大核心片語</p></div>`;

      bodyHtml = `
        ${banner}
        <h3 class="press-h3">原版 Zoom-In 對話（支援逐句朗讀）</h3>
        <div class="dialogue-list">
          ${sec.dialogue.map((line) => `
            <div class="dialogue-row">
              <div class="dialogue-speaker">${escapeHtml(line.speaker)}</div>
              <div class="dialogue-text">
                ${escapeHtml(line.text)}
                ${line.phrase ? `<div class="dialogue-phrase-note">必考片語：${escapeHtml(line.phrase)}</div>` : ""}
              </div>
              <button type="button" class="btn-icon" data-speak="${escapeHtml(line.text)}" title="朗讀">${svgIcon("speaker", 14)}</button>
            </div>
          `).join("")}
        </div>
        <h3 class="press-h3">核心片語總表</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>片語 / 慣用語</th><th>中文意思</th><th>英文解釋</th><th>例句</th></tr></thead>
            <tbody>${sec.phrases.map((p) => `<tr><td><strong>${escapeHtml(p.expr)}</strong></td><td>${escapeHtml(p.zh)}</td><td>${escapeHtml(p.en)}</td><td>${escapeHtml(p.ex)}</td></tr>`).join("")}</tbody>
          </table>
        </div>
        ${sec.extras ? `<div class="press-box" style="margin-bottom:16px;"><h3 class="press-h3" style="margin-top:0;">對話延伸補充片語</h3><div style="display:flex; flex-wrap:wrap; gap:8px;">${sec.extras.map((ex) => `<span class="status-pill"><strong>${escapeHtml(ex.expr)}</strong>：${escapeHtml(ex.zh)}</span>`).join("")}</div></div>` : ""}
        <h2 class="press-h2">情境克漏字測驗（${sec.cloze.length} 題）</h2>
        ${renderDrillList(sec.cloze.map((c, i) => ({ ...c, id: `lu-${langTab}-${i}` })), `lu-${langTab}`)}
      `;
    } else {
      bodyHtml = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>單元頁碼</th><th>溝通情境</th><th>標準表達</th><th>朗讀</th></tr></thead>
            <tbody>${DATA.languageUse.socialLanguage.map((sl) => `<tr><td><span class="status-pill">${escapeHtml(sl.unit)}</span></td><td>${escapeHtml(sl.situation)}</td><td><strong>${escapeHtml(sl.expr)}</strong></td><td><button type="button" class="btn-icon" data-speak="${escapeHtml(sl.expr)}" title="朗讀">${svgIcon("speaker", 14)}</button></td></tr>`).join("")}</tbody>
          </table>
        </div>
      `;
    }

    mainEl.innerHTML = `
      <div class="section-header">
        <div>
          <h1>情境對話與慣用語（Language Use）</h1>
          <p>完整對應 SB p.39（Unit 4 醫療專欄）與 SB p.51（Unit 5 災情警報），另附 U3–U5 社交用語速查。</p>
        </div>
      </div>
      <div class="tab-bar" role="tablist">
        <button type="button" class="tab-btn ${langTab === "p39" ? "active" : ""}" data-lang-tab="p39">SB p.39 醫務對話</button>
        <button type="button" class="tab-btn ${langTab === "p51" ? "active" : ""}" data-lang-tab="p51">SB p.51 暴風雨警報</button>
        <button type="button" class="tab-btn ${langTab === "social" ? "active" : ""}" data-lang-tab="social">社交用語速查</button>
      </div>
      ${bodyHtml}
    `;

    bindSpeakButtons();
    mainEl.querySelectorAll("[data-lang-tab]").forEach((btn) => btn.addEventListener("click", () => { langTab = btn.dataset.langTab; renderLang(); }));
    if (langTab === "p39" || langTab === "p51") bindDrillEvents();
  }

  /* ---------- VIEW 7: Speaking Opinion Forum ---------- */
  function renderSpeaking() {
    const allItems = [
      ...DATA.miniDiscussion.u4u5qa,
      ...state.customQa.map((c) => ({ ...c, isCustom: true, keywords: [], pattern: "", sample: c.answer || "" }))
    ];
    const shown = allItems.filter((item) => speakingFilter === "all" || item.unit.includes(speakingFilter));

    mainEl.innerHTML = `
      <div class="section-header">
        <div>
          <h1>口說論壇（Mini-Discussion / U4U5QA）</h1>
          <p>針對 Unit 4 與 Unit 5 整理 14 題高命中口說題，附關鍵字、推薦句型、參考回答與個人擬答區。</p>
        </div>
      </div>
      <div class="tab-bar">
        <button type="button" class="tab-btn ${speakingFilter === "all" ? "active" : ""}" data-sp-filter="all">全部題目（${allItems.length}）</button>
        <button type="button" class="tab-btn ${speakingFilter === "U4" ? "active" : ""}" data-sp-filter="U4">Unit 4 醫療健康</button>
        <button type="button" class="tab-btn ${speakingFilter === "U5" ? "active" : ""}" data-sp-filter="U5">Unit 5 災害疫情</button>
      </div>
      ${shown.map((qa, idx) => `
        <article class="qa-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
            <div>
              <span class="status-pill" style="margin-bottom:6px;">${escapeHtml(qa.unit)}${qa.isCustom ? " · 自訂題目" : ""}</span>
              <h3 class="qa-q">${idx + 1}. ${escapeHtml(qa.question)}</h3>
            </div>
            <div style="display:flex; gap:6px; flex-shrink:0;">
              <button type="button" class="btn-icon" data-speak="${escapeHtml(qa.question)}" title="朗讀問題">${svgIcon("speaker", 14)}</button>
              ${qa.isCustom ? `<button type="button" class="btn-icon" data-qa-del="${escapeHtml(qa.id)}" title="刪除">${svgIcon("trash", 14)}</button>` : ""}
            </div>
          </div>
          ${qa.keywords && qa.keywords.length ? `<div class="qa-chips">${qa.keywords.map((kw) => `<span class="keyword-chip">${escapeHtml(kw)}</span>`).join("")}</div>` : ""}
          ${qa.pattern ? `<div style="font-size:0.86rem; color:var(--ink-secondary); margin-bottom:8px;"><strong>句型提示：</strong><code>${escapeHtml(qa.pattern)}</code></div>` : ""}
          ${qa.sample ? `
            <details class="clean-details" style="margin-top:8px;">
              <summary>展開參考回答與語音示範</summary>
              <div class="details-body">
                <div style="font-family:var(--font-serif); line-height:1.7; font-size:0.96rem;">${escapeHtml(qa.sample)}</div>
                <button type="button" class="btn btn-sm" style="margin-top:10px;" data-speak="${escapeHtml(qa.sample)}">${svgIcon("speaker", 13)} 朗讀參考回答</button>
              </div>
            </details>
          ` : ""}
          <div style="margin-top:12px;">
            <label class="field-label" for="draft-${escapeHtml(qa.id)}">我的口說擬答（自動存檔）</label>
            <textarea class="text-area" id="draft-${escapeHtml(qa.id)}" data-qa-draft="${escapeHtml(qa.id)}" placeholder="試著先寫下 2–3 句英文論點…">${escapeHtml(state.qaDrafts[qa.id] || "")}</textarea>
          </div>
        </article>
      `).join("")}
      <div class="press-box" style="margin-top:20px;">
        <h3 class="press-h3" style="margin-top:0;">新增老師專屬 U4U5QA 題目</h3>
        <div class="form-grid">
          <div><label class="field-label" for="cqa-unit">單元</label><select class="toolbar-select" id="cqa-unit" style="width:100%;"><option value="U4">Unit 4</option><option value="U5">Unit 5</option></select></div>
          <div><label class="field-label" for="cqa-q">英文題目</label><input class="text-input" id="cqa-q" type="text" placeholder="貼上老師 U4U5QA 原題…"></div>
        </div>
        <label class="field-label" for="cqa-a">參考回答或關鍵字（選填）</label>
        <textarea class="text-area" id="cqa-a" placeholder="可填入老師提示的關鍵字或範例回答…"></textarea>
        <button type="button" class="btn btn-primary" style="margin-top:10px;" id="cqa-add-btn">${svgIcon("plus", 14)} 加入論壇題庫</button>
      </div>
      <details class="clean-details" style="margin-top:18px;">
        <summary>附錄：Unit 3 老師原版 QA（Unit 3 What we read.docx，共 22 題）</summary>
        <div class="details-body"><ol style="margin:0; padding-left:20px; font-size:0.9rem; line-height:1.7;">${DATA.miniDiscussion.u3TeacherOriginal.map((q) => `<li style="margin-bottom:6px;">${escapeHtml(q)}</li>`).join("")}</ol></div>
      </details>
    `;

    bindSpeakButtons();
    mainEl.querySelectorAll("[data-sp-filter]").forEach((btn) => btn.addEventListener("click", () => { speakingFilter = btn.dataset.spFilter; renderSpeaking(); }));
    mainEl.querySelectorAll("[data-qa-draft]").forEach((el) => el.addEventListener("input", () => { state.qaDrafts[el.dataset.qaDraft] = el.value; saveState(); }));
    document.getElementById("cqa-add-btn").addEventListener("click", () => {
      const unit = document.getElementById("cqa-unit").value;
      const q = document.getElementById("cqa-q").value.trim();
      const a = document.getElementById("cqa-a").value.trim();
      if (!q) { showToast("請先輸入英文題目"); return; }
      state.customQa.push({ id: "cqa-" + Date.now(), unit, question: q, answer: a });
      saveState(); showToast("已新增口說題目"); renderSpeaking();
    });
    mainEl.querySelectorAll("[data-qa-del]").forEach((btn) => btn.addEventListener("click", () => {
      state.customQa = state.customQa.filter((x) => x.id !== btn.dataset.qaDel);
      saveState(); renderSpeaking();
    }));
  }

  /* ---------- VIEW 8: Listening Broadcast Desk ---------- */
  function renderListening() {
    mainEl.innerHTML = `
      <div class="section-header">
        <div>
          <h1>聽力廣播室（Audio Desk）</h1>
          <p>整合課本 Unit 3–5 五大聽力情境重點與 10 題語音模擬題（支援 0.85x 慢速 / 1.0x 常速播音）。</p>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>頁碼</th><th>聽力主題</th><th>關鍵字與陷阱提醒</th></tr></thead>
          <tbody>${DATA.listening.guide.map((g) => `<tr><td><span class="status-pill">${escapeHtml(g.page)}</span></td><td><strong>${escapeHtml(g.topic)}</strong></td><td>${escapeHtml(g.tips)}</td></tr>`).join("")}</tbody>
        </table>
      </div>
      <h2 class="press-h2">TTS 廣播模擬測驗（10 題）</h2>
      ${DATA.listening.drills.map((item, idx) => {
        const picked = state.drillAnswers[item.id];
        const answered = picked !== undefined;
        return `
          <div class="quiz-item">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="quiz-num">${idx + 1}</span>
                <span class="quiz-question">${escapeHtml(item.q)}</span>
              </div>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn btn-sm" data-speak-rate="0.85" data-speak="${escapeHtml(item.script)}">${svgIcon("speaker", 13)} 0.85x 慢速</button>
                <button type="button" class="btn btn-sm btn-primary" data-speak-rate="1.0" data-speak="${escapeHtml(item.script)}">${svgIcon("speaker", 13)} 1.0x 常速</button>
              </div>
            </div>
            <div class="quiz-options">
              ${item.options.map((opt, oi) => {
                let cls = "quiz-opt";
                if (answered) {
                  if (oi === item.answer) cls += " is-correct";
                  else if (oi === picked && oi !== item.answer) cls += " is-wrong";
                }
                return `<button type="button" class="${cls}" data-drill-pick="${oi}" data-qid="${item.id}" ${answered ? "disabled" : ""}><span><strong>${String.fromCharCode(65 + oi)}.</strong></span><span>${escapeHtml(opt)}</span></button>`;
              }).join("")}
            </div>
            ${answered ? `<div class="quiz-explain"><strong>${picked === item.answer ? "答對了。" : `正確答案為 ${String.fromCharCode(65 + item.answer)}。`}</strong>${escapeHtml(item.explain)} <button type="button" class="text-btn" style="margin-left:8px;" data-drill-retry="${item.id}">重做此題</button></div>` : ""}
            <details class="clean-details"><summary>查看廣播逐字稿</summary><div class="details-body" style="font-family:var(--font-serif); font-size:0.93rem;">${escapeHtml(item.script)}</div></details>
          </div>
        `;
      }).join("")}
    `;
    bindSpeakButtons();
    bindDrillEvents();
  }

  /* ---------- VIEW 9: Printed Mock Examination Paper A / B ---------- */
  function initMockQuestions(ver) {
    mockVersion = ver;
    mockAnswers = {};
    mockSubmitted = false;
    mockWrongOnly = false;
    if (ver === "A") mockQuestions = DATA.mockExams.versionA.questions;
    else if (ver === "B") mockQuestions = DATA.mockExams.versionB.questions;
    else mockQuestions = [...DATA.mockExams.versionA.questions, ...DATA.mockExams.versionB.questions].sort(() => Math.random() - 0.5).slice(0, 25);
  }

  function renderMock() {
    if (!mockQuestions.length) initMockQuestions("A");
    const verLabel = mockVersion === "mix" ? "MIXED SPRINT EDITION" : `VERSION ${mockVersion}`;

    let scoreBannerHtml = "";
    if (mockSubmitted) {
      let totalCorrect = 0;
      const parts = { Vocabulary: [0, 0], Grammar: [0, 0], "Language Use": [0, 0], Reading: [0, 0], Listening: [0, 0] };
      mockQuestions.forEach((q, idx) => {
        if (!parts[q.part]) parts[q.part] = [0, 0];
        parts[q.part][1] += 1;
        if (mockAnswers[idx] === q.answer) { totalCorrect += 1; parts[q.part][0] += 1; }
      });
      const pct = Math.round((totalCorrect / mockQuestions.length) * 100);
      scoreBannerHtml = `
        <div class="score-banner">
          <div class="score-head">
            <div>
              <div style="font-family:var(--font-mono); font-size:0.78rem; font-weight:700; color:var(--ink-secondary);">EXAMINATION RESULT · ${escapeHtml(verLabel)}</div>
              <div class="score-big">${totalCorrect} / ${mockQuestions.length} <span style="font-size:1.1rem; color:var(--ink-secondary);">（${pct} 分）</span></div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn ${mockWrongOnly ? "btn-primary" : ""}" id="mock-wrong-toggle">${mockWrongOnly ? "顯示全部試題" : "只複習錯題"}</button>
              <button type="button" class="btn" id="mock-retake-btn">重新作答本卷</button>
            </div>
          </div>
          <div class="breakdown-grid">
            ${Object.entries(parts).map(([name, [ok, tot]]) => `<div class="breakdown-cell"><div class="breakdown-cell-name">${escapeHtml(name)}</div><div class="breakdown-cell-val">${ok}/${tot}</div></div>`).join("")}
          </div>
        </div>
      `;
    }

    const displayed = mockQuestions.map((q, idx) => ({ q, idx })).filter(({ q, idx }) => !mockSubmitted || !mockWrongOnly || mockAnswers[idx] !== q.answer);

    mainEl.innerHTML = `
      <div class="tab-bar">
        <button type="button" class="tab-btn ${mockVersion === "A" ? "active" : ""}" data-mock-ver="A">試卷 A（25 題）</button>
        <button type="button" class="tab-btn ${mockVersion === "B" ? "active" : ""}" data-mock-ver="B">試卷 B（25 題）</button>
        <button type="button" class="tab-btn ${mockVersion === "mix" ? "active" : ""}" data-mock-ver="mix">隨機混合衝刺</button>
      </div>

      <div class="exam-sheet-head">
        <div class="exam-sheet-code">EXAMINATION PAPER · ${escapeHtml(verLabel)}</div>
        <h1 class="exam-sheet-title">Connectivity 3 英文科段考模擬試卷</h1>
        <p class="exam-sheet-sub">單字 7 · 文法 7 · 慣用語 4 · 閱讀 4 · 聽力 3｜共 25 題，滿分 100 分</p>
      </div>

      ${scoreBannerHtml}

      ${displayed.length === 0 ? `<div class="press-box is-success">本卷全數答對，無需訂正。</div>` : displayed.map(({ q, idx }) => {
        const picked = mockAnswers[idx];
        return `
          <div class="quiz-item">
            <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
              <div class="quiz-header" style="margin-bottom:0; flex:1;">
                <span class="quiz-num">${idx + 1}</span>
                <span class="status-pill">${escapeHtml(q.part)}</span>
                <span class="quiz-question">${escapeHtml(q.q)}</span>
              </div>
              ${q.script ? `<button type="button" class="btn btn-sm" data-speak="${escapeHtml(q.script)}">${svgIcon("speaker", 13)} 播放題音</button>` : ""}
            </div>
            <div class="quiz-options">
              ${q.options.map((opt, oi) => {
                let cls = "quiz-opt";
                if (!mockSubmitted && picked === oi) cls += " is-selected";
                if (mockSubmitted) {
                  if (oi === q.answer) cls += " is-correct";
                  else if (oi === picked && oi !== q.answer) cls += " is-wrong";
                }
                return `<button type="button" class="${cls}" data-mock-pick="${oi}" data-mock-idx="${idx}" ${mockSubmitted ? "disabled" : ""}><span><strong>${String.fromCharCode(65 + oi)}.</strong></span><span>${escapeHtml(opt)}</span></button>`;
              }).join("")}
            </div>
            ${mockSubmitted ? `<div class="quiz-explain"><strong>${picked === q.answer ? "答對了。" : `正確答案：${String.fromCharCode(65 + q.answer)}。`}</strong>${escapeHtml(q.explain)}${q.script ? `<div style="margin-top:4px; font-style:italic;">聽力原文：${escapeHtml(q.script)}</div>` : ""}</div>` : ""}
          </div>
        `;
      }).join("")}

      ${!mockSubmitted ? `
        <div class="press-box" style="margin-top:20px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
          <span class="tabular" style="font-size:0.9rem; color:var(--ink-secondary);">已作答 ${Object.keys(mockAnswers).length} / ${mockQuestions.length} 題</span>
          <button type="button" class="btn btn-primary" id="mock-submit-btn">交卷並產生診斷報表</button>
        </div>
      ` : ""}
    `;

    bindSpeakButtons();
    mainEl.querySelectorAll("[data-mock-ver]").forEach((btn) => btn.addEventListener("click", () => { initMockQuestions(btn.dataset.mockVer); renderMock(); }));
    mainEl.querySelectorAll("[data-mock-pick]").forEach((btn) => btn.addEventListener("click", () => { mockAnswers[Number(btn.dataset.mockIdx)] = Number(btn.dataset.mockPick); renderMock(); }));
    const submitBtn = document.getElementById("mock-submit-btn");
    if (submitBtn) submitBtn.addEventListener("click", () => {
      mockSubmitted = true;
      const ok = mockQuestions.reduce((acc, q, i) => acc + (mockAnswers[i] === q.answer ? 1 : 0), 0);
      if (state.mockBest[mockVersion] == null || ok > state.mockBest[mockVersion]) { state.mockBest[mockVersion] = ok; saveState(); }
      renderMock();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const wrongBtn = document.getElementById("mock-wrong-toggle");
    if (wrongBtn) wrongBtn.addEventListener("click", () => { mockWrongOnly = !mockWrongOnly; renderMock(); });
    const retakeBtn = document.getElementById("mock-retake-btn");
    if (retakeBtn) retakeBtn.addEventListener("click", () => { initMockQuestions(mockVersion); renderMock(); });
  }

  /* ---------- Event Binding Helpers ---------- */
  function bindSpeakButtons() {
    mainEl.querySelectorAll("[data-speak]").forEach((btn) => btn.addEventListener("click", (e) => {
      e.stopPropagation();
      speakText(btn.dataset.speak, btn.dataset.speakRate ? Number(btn.dataset.speakRate) : undefined);
    }));
  }

  document.querySelectorAll("#desk-nav .desk-tab").forEach((btn) => btn.addEventListener("click", () => navigate(btn.dataset.route)));
  document.getElementById("masthead-home-link").addEventListener("click", (e) => { e.preventDefault(); navigate("overview"); });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  });

  const rateLabel = document.getElementById("tts-rate-label");
  function syncRateLabel() { rateLabel.textContent = `${state.ttsRate}x`; }
  document.getElementById("tts-rate-btn").addEventListener("click", () => {
    state.ttsRate = state.ttsRate === 1.0 ? 0.85 : 1.0;
    syncRateLabel(); saveState();
    showToast(`預設英文朗讀語速：${state.ttsRate}x`);
  });

  document.getElementById("search-trigger").addEventListener("click", openSearch);
  document.getElementById("search-close-btn").addEventListener("click", closeSearch);
  searchInputEl.addEventListener("input", (e) => renderSearchResults(e.target.value));

  document.getElementById("btn-export-data").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "connectivity3-exam-progress.json";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("已匯出複習進度 JSON");
  });

  document.getElementById("btn-reset-data").addEventListener("click", () => {
    if (!window.confirm("確定要重設所有已勾選項目、單字熟記狀態、練習作答與筆記嗎？")) return;
    state = cloneDefaults();
    applyTheme(); syncRateLabel(); saveState(); render();
    showToast("已重設所有複習紀錄");
  });

  window.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    const typing = tag === "input" || tag === "textarea" || tag === "select";
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchPanelEl.hidden) openSearch(); else closeSearch();
      return;
    }
    if (e.key === "Escape" && !searchPanelEl.hidden) { closeSearch(); return; }
    if (currentRoute === "vocab" && vocabMode === "flashcard" && !typing && searchPanelEl.hidden) {
      const deck = buildFlashcardDeck(getFilteredVocab());
      if (!deck.length) return;
      if (e.key === " ") { e.preventDefault(); flashcardFlipped = !flashcardFlipped; renderVocab(); }
      else if (e.key === "ArrowRight") { flashcardIdx = (flashcardIdx + 1) % deck.length; flashcardFlipped = false; renderVocab(); }
      else if (e.key === "ArrowLeft") { flashcardIdx = (flashcardIdx - 1 + deck.length) % deck.length; flashcardFlipped = false; renderVocab(); }
      else if (e.key.toLowerCase() === "r") { speakText(deck[flashcardIdx].word); }
      else if (e.key === "1") { const id = deck[flashcardIdx].id; if (state.masteredVocab[id]) delete state.masteredVocab[id]; else state.masteredVocab[id] = true; saveState(); renderVocab(); }
      else if (e.key === "2") { const id = deck[flashcardIdx].id; if (state.favVocab[id]) delete state.favVocab[id]; else state.favVocab[id] = true; saveState(); renderVocab(); }
    }
  });

  window.addEventListener("popstate", () => { parseHash(); render(); });

  applyTheme();
  syncRateLabel();
  parseHash();
  render();
})();
