// Home View: Clean 2-Stage Adventure Hub (Daily Quest + Unified Dual-Track Walking LEGO Maps)
window.Views = window.Views || {};

window.Views.home = (function () {
  // Inline chapter detail drawer state
  let pepOpen = false;
  let nceOpen = false;
  let selectedPepId = null;
  let selectedNceId = null;
  let selectedNceStage = null;

  function shortPepLabel(biome) {
    if (biome.id === "pep-g3-warmup") return { icon: "🌿", short: "热身" };
    if (biome.id === "pep-g4-u1") return { icon: "🏠", short: "Unit 1" };
    if (biome.id === "pep-g4-u2") return { icon: "🤝", short: "Unit 2" };
    if (biome.id === "pep-g4-u3") return { icon: "🏘️", short: "Unit 3" };
    if (biome.id === "pep-g4-u4") return { icon: "🚒", short: "Unit 4" };
    if (biome.id === "pep-g4-u5") return { icon: "⛅", short: "Unit 5" };
    if (biome.id === "pep-g4-u6") return { icon: "🍂", short: "Unit 6" };
    if (biome.id === "pep-g4-revision") return { icon: "🌟", short: "Revision" };
    return { icon: "🧱", short: biome.levelTag || "单元" };
  }

  function shortNceLabel(lesson) {
    const code = (lesson.code || "").replace("Lesson ", "L");
    return { icon: "🎭", short: code || lesson.id };
  }

  function computePepProgress(state) {
    const biomes = window.PEP_DATA.biomes;
    const nodes = biomes.map((b, idx) => {
      const wordsMastered = b.words.filter(w => state.wordStats[w.id] && state.wordStats[w.id].mastered).length;
      const wordsAttempted = b.words.filter(w => state.wordStats[w.id] && state.wordStats[w.id].attempts > 0).length;
      const sentsTotal = (b.sentences || []).length;
      const sentsDone = (b.sentences || []).filter(sent => state.sentenceDone[sent.id]).length;
      const totalItems = b.words.length + sentsTotal;
      const doneItems = wordsMastered + sentsDone;
      const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;
      const started = wordsAttempted > 0 || sentsDone > 0;
      const completed = totalItems > 0 && (pct >= 80 || doneItems === totalItems);
      const meta = shortPepLabel(b);
      return {
        idx, id: b.id, item: b, icon: meta.icon, short: meta.short,
        wordsMastered, wordsTotal: b.words.length, sentsDone, sentsTotal,
        pct, started, completed
      };
    });

    let lastStartedIdx = -1;
    nodes.forEach((n, i) => { if (n.started) lastStartedIdx = i; });

    let walkerIdx = 0;
    let walkerBubble = "准备出发";
    if (lastStartedIdx === -1) {
      const recIdx = biomes.findIndex(b => b.id === state.recommendedBiome);
      walkerIdx = recIdx >= 0 ? recIdx : 0;
      walkerBubble = "准备出发";
    } else if (nodes.every(n => n.completed)) {
      walkerIdx = nodes.length - 1;
      walkerBubble = "全册通关🏆";
    } else if (nodes[lastStartedIdx].completed && lastStartedIdx < nodes.length - 1) {
      walkerIdx = lastStartedIdx + 1;
      walkerBubble = "下一关";
    } else {
      walkerIdx = lastStartedIdx;
      walkerBubble = "正在学";
    }

    const totalWords = nodes.reduce((sum, n) => sum + n.wordsTotal, 0);
    const totalMastered = nodes.reduce((sum, n) => sum + n.wordsMastered, 0);
    const totalSents = nodes.reduce((sum, n) => sum + n.sentsTotal, 0);
    const totalSentsDone = nodes.reduce((sum, n) => sum + n.sentsDone, 0);
    const overallPct = Math.round(((totalMastered + totalSentsDone) / Math.max(1, totalWords + totalSents)) * 100);

    return {
      nodes, walkerIdx, walkerBubble, currentNode: nodes[walkerIdx],
      totalWords, totalMastered, totalSents, totalSentsDone, overallPct
    };
  }

  function computeNceProgress(state) {
    const lessons = window.NCE1_DATA.lessons;
    const nodes = lessons.map((l, idx) => {
      const theaterDone = Boolean(state.nceDone[l.id]);
      const wordsMastered = l.words.filter(w => state.wordStats[w.id] && state.wordStats[w.id].mastered).length;
      const wordsAttempted = l.words.filter(w => state.wordStats[w.id] && state.wordStats[w.id].attempts > 0).length;
      const sentsTotal = (l.sentences || []).length;
      const sentsDone = (l.sentences || []).filter(sent => state.sentenceDone[sent.id]).length;
      const totalItems = l.words.length + sentsTotal + 1;
      const doneItems = wordsMastered + sentsDone + (theaterDone ? 1 : 0);
      const pct = Math.round((doneItems / Math.max(1, totalItems)) * 100);
      const started = theaterDone || wordsAttempted > 0 || sentsDone > 0;
      const completed = theaterDone && pct >= 60;
      const meta = shortNceLabel(l);
      return {
        idx, id: l.id, item: l, icon: meta.icon, short: meta.short,
        theaterDone, wordsMastered, wordsTotal: l.words.length, sentsDone, sentsTotal,
        pct, started, completed
      };
    });

    let lastStartedIdx = -1;
    nodes.forEach((n, i) => { if (n.started) lastStartedIdx = i; });

    let walkerIdx = 0;
    let walkerBubble = "准备出发";
    if (lastStartedIdx === -1) {
      walkerIdx = 0;
      walkerBubble = "准备出发";
    } else if (nodes.every(n => n.completed)) {
      walkerIdx = nodes.length - 1;
      walkerBubble = "全册通关🏆";
    } else if (nodes[lastStartedIdx].completed && lastStartedIdx < nodes.length - 1) {
      walkerIdx = lastStartedIdx + 1;
      walkerBubble = "下一课";
    } else {
      walkerIdx = lastStartedIdx;
      walkerBubble = "正在学";
    }

    const totalWords = nodes.reduce((sum, n) => sum + n.wordsTotal, 0);
    const totalMastered = nodes.reduce((sum, n) => sum + n.wordsMastered, 0);
    const theaterPassed = nodes.filter(n => n.theaterDone).length;
    const overallPct = Math.round(nodes.reduce((sum, n) => sum + n.pct, 0) / Math.max(1, nodes.length));

    return {
      nodes, walkerIdx, walkerBubble, currentNode: nodes[walkerIdx],
      totalWords, totalMastered, theaterPassed, overallPct
    };
  }

  function getBlockTier(node, isPep) {
    if (node.completed || node.pct >= 80) return isPep ? "gold" : "diamond";
    if (node.pct >= 40) return "grass";
    if (node.started || node.pct > 0) return "dirt";
    return "stone";
  }

  function renderUnifiedTrackCard(type, prog, isOpen, selectedNode, state) {
    const isPep = type === "pep";
    const figType = isPep ? "hero" : "steve";
    const stages = !isPep && window.NCE1_DATA.stages ? window.NCE1_DATA.stages : null;
    const walkerStage = !isPep && window.NCE1_DATA.getStage
      ? window.NCE1_DATA.getStage(prog.currentNode.item)
      : 1;
    const viewStage = !isPep ? (selectedNceStage || walkerStage) : 1;
    const visibleNodes = isPep
      ? prog.nodes
      : prog.nodes.filter(n => (window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(n.item) : 1) === viewStage);

    const localWalkerIdx = visibleNodes.findIndex(n => n.id === prog.currentNode.id);
    let fillPct = 0;
    if (localWalkerIdx >= 0) {
      fillPct = visibleNodes.length > 1 ? Math.round((localWalkerIdx / (visibleNodes.length - 1)) * 100) : 100;
    } else if (!isPep && viewStage < walkerStage) {
      fillPct = 100;
    }

    return `
      <div class="unified-track-card ${isPep ? "track-pep" : "track-nce"}">
        <div class="lego-stud-bar ${isPep ? "stud-grass" : "stud-purple"}" aria-hidden="true"></div>
        <div class="unified-track-head">
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <span class="tag-pill ${isPep ? "tag-pep" : "tag-nce"}">${isPep ? "人教版 PEP 四年级上册 · 2024新版" : "新概念英语第 1 册 · 全册 L1–144"}</span>
              <span class="track-pct-text">总进度 <span class="pixel-num">${prog.overallPct}%</span></span>
              <span class="block-legend-inline" title="方块颜色代表章节掌握度">⬜未开始 → 🟫起步 → 🟩进阶 → ${isPep ? "🟨金块通关" : "💎钻石通关"}</span>
            </div>
            <h3 class="unified-track-title">${isPep ? "学校课本" : "新概念拓展"}</h3>
            <p class="unified-track-sub">
              ${isPep
                ? `当前走到 <strong>${prog.currentNode.short}</strong> · 已掌握 <span class="pixel-num">${prog.totalMastered}/${prog.totalWords}</span> 词 · 点击任意方块展开学习`
                : `当前走到 <strong>${prog.currentNode.short}</strong> · 已通关 <span class="pixel-num">${prog.theaterPassed}/${prog.nodes.length}</span> 组 · 点击任意方块展开学习`}
            </p>
          </div>
          <button class="btn-block btn-ghost btn-sm" id="${isPep ? "btn-toggle-pep" : "btn-toggle-nce"}" aria-expanded="${isOpen}">
            ${isOpen ? "收起详情 ▴" : "展开详情 ▾"}
          </button>
        </div>

        ${stages ? `
          <div class="stage-pills-row">
            ${stages.map(st => `
              <button class="stage-chip ${st.id === viewStage ? "active" : ""}" data-nce-stage="${st.id}" title="${st.desc || ""}">
                ${st.id === walkerStage ? "🚩 " : ""}${st.short}
              </button>
            `).join("")}
          </div>
        ` : ""}

        <!-- Walking LEGO Minifigure over Minecraft Block Path -->
        <div class="map-trail-scroll">
          <div class="map-trail" style="min-width:${Math.max(460, visibleNodes.length * 56)}px;">
            <div class="map-trail-line">
              <div class="map-trail-fill" style="width:${fillPct}%;"></div>
            </div>
            ${visibleNodes.map(n => {
              const isWalkerHere = n.id === prog.currentNode.id;
              const isSelected = isOpen && selectedNode && n.id === selectedNode.id;
              const tier = getBlockTier(n, isPep);
              const cls = [
                n.completed ? "done" : "",
                isWalkerHere ? "active" : "",
                isSelected ? "selected" : ""
              ].filter(Boolean).join(" ");
              return `
                <button class="map-node ${cls}" data-map-pick="${type}" data-id="${n.id}" title="${isPep ? n.item.title : `${n.item.code} ${n.item.title}`}（进度 ${n.pct}%）">
                  ${isWalkerHere ? `
                    <div class="map-walker">
                      <span class="map-walker-bubble">${prog.walkerBubble}</span>
                      <div class="map-walker-fig">${window.Art.minifig(figType, 38)}</div>
                      <div class="map-walker-shadow"></div>
                    </div>
                  ` : ""}
                  <div class="map-node-tile mc-block-tile">${window.Art.mcBlock(tier, 36)}</div>
                  <span class="map-node-label">${n.short}</span>
                  <span class="map-node-pct pixel-num">${n.pct}%</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Inline Expandable Chapter Detail Strip (No Nested Card Sprawl!) -->
        ${isOpen && selectedNode ? renderInlineDetail(type, selectedNode, state) : ""}
      </div>
    `;
  }

  function renderInlineDetail(type, node, state) {
    if (type === "pep") {
      const b = node.item;
      const isRec = state.recommendedBiome === b.id;
      return `
        <div class="track-detail-panel">
          <div class="track-detail-top">
            <div>
              <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <h4 class="track-detail-title">${b.title}</h4>
                <span class="tag-pill tag-pep">${isRec ? "⭐ 推荐起点" : b.levelTag}</span>
              </div>
              <p class="track-detail-desc">${b.subtitle}</p>
            </div>
            <div class="track-detail-stat">${node.pct}%</div>
          </div>

          <div class="progress-track" style="height:8px; margin:10px 0 12px;">
            <div class="progress-fill" style="width:${node.pct}%;"></div>
          </div>

          <div class="track-detail-footer">
            <span class="track-detail-meta">词库 ${node.wordsMastered}/${node.wordsTotal} 词 · 乐高拼句 ${node.sentsDone}/${node.sentsTotal} 句</span>
            <div class="track-detail-actions">
              <button class="btn-block btn-blue btn-sm" data-jump="crafting" data-unit="${b.id}">⚒️ 开始工作台合词</button>
              <button class="btn-block btn-ghost btn-sm" data-jump="lego" data-unit="${b.id}">🧱 乐高拼句</button>
            </div>
          </div>
        </div>
      `;
    }

    const l = node.item;
    return `
      <div class="track-detail-panel">
        <div class="track-detail-top">
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <h4 class="track-detail-title">${l.code} · ${l.title}</h4>
              <span class="tag-pill ${node.theaterDone ? "tag-emerald" : "tag-nce"}">${node.theaterDone ? "✅ 已通关" : "情景对话"}</span>
            </div>
            <p class="track-detail-desc"><strong>核心语法：</strong>${l.grammarTitle}</p>
            <p class="track-detail-bridge">🔗 ${l.pepBridge}</p>
          </div>
          <div class="track-detail-stat" style="color:var(--lego-purple);">${node.pct}%</div>
        </div>

        <div class="progress-track" style="height:8px; margin:10px 0 12px;">
          <div class="progress-fill" style="width:${node.pct}%; background:var(--lego-purple);"></div>
        </div>

        <div class="track-detail-footer">
          <span class="track-detail-meta">核心词 ${node.wordsMastered}/${node.wordsTotal} 词 · 拼句 ${node.sentsDone}/${node.sentsTotal} 句</span>
          <div class="track-detail-actions">
            <button class="btn-block btn-blue btn-sm" data-jump="nce" data-unit="${l.id}">🎭 进入新概念剧场</button>
            <button class="btn-block btn-ghost btn-sm" data-jump="crafting" data-unit="${l.id}">⚒️ 合本课词</button>
            <button class="btn-block btn-ghost btn-sm" data-jump="lego" data-unit="${l.id}">🧱 拼句</button>
          </div>
        </div>
      </div>
    `;
  }

  const CASTLE_PARTS = [
    "草坪地基", "石头底座", "橡木大门", "城堡主墙",
    "左侧瞭望塔", "右侧瞭望塔", "乐高红屋顶", "黄金旗帜塔尖"
  ];
  const VILLAGE_BUILDINGS = [
    "像素小屋", "村民咖啡馆", "社区小商店",
    "蒸汽火车站", "乐高图书馆", "星空灯塔"
  ];

  function renderBuildShowcase(pepProg, nceProg) {
    const castleBuilt = pepProg.nodes.filter(n => n.completed).length;
    const nextCastlePart = castleBuilt < CASTLE_PARTS.length
      ? `再通关 <strong>${pepProg.nodes[castleBuilt].short}</strong> 解锁：${CASTLE_PARTS[castleBuilt]}`
      : "🎉 方块城堡已全部竣工！";

    const stages = window.NCE1_DATA.stages || [];
    const builtStages = stages
      .filter(st => {
        const list = nceProg.nodes.filter(n => (window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(n.item) : 1) === st.id);
        return list.length > 0 && list.every(n => n.completed);
      })
      .map(st => st.id);
    const nextStageIdx = stages.findIndex(st => !builtStages.includes(st.id));
    const nextVillageTip = nextStageIdx >= 0
      ? `通关 <strong>第${nextStageIdx + 1}卷</strong> 解锁：${VILLAGE_BUILDINGS[nextStageIdx]}`
      : "🎉 新概念小镇 6 座建筑全部点亮！";

    return `
      <section class="build-showcase-card" aria-label="学习建造工地">
        <div class="lego-stud-bar" aria-hidden="true"></div>
        <div class="build-showcase-head">
          <div>
            <h3>🏗️ 边学边盖 · 我的建造工地</h3>
          </div>
          <button class="btn-block btn-ghost btn-sm" id="btn-build-go-base">🏰 去基地自由搭积木 →</button>
        </div>
        <div class="build-showcase-grid">
          <div class="build-scene-box">
            <div class="build-scene-meta">
              <span>🟩 学校课本城堡</span>
              <span class="tag-pill tag-pep">已建 <span class="pixel-num">${castleBuilt}/8</span> 层</span>
            </div>
            ${window.Art.castleScene(castleBuilt)}
            <div class="build-scene-next">🔨 下一步：${nextCastlePart}</div>
          </div>

          <div class="build-scene-box">
            <div class="build-scene-meta">
              <span>🎭 新概念小镇</span>
              <span class="tag-pill tag-nce">已建 <span class="pixel-num">${builtStages.length}/6</span> 座</span>
            </div>
            ${window.Art.nceVillageScene(builtStages)}
            <div class="build-scene-next">🔨 下一步：${nextVillageTip}</div>
          </div>
        </div>
      </section>
    `;
  }

  function render(container) {
    const s = window.Store.get();
    const goalP = 1;
    const goalW = s.dailyGoalWords || 4;
    const goalS = s.dailyGoalSentences || 2;
    const pDone = Math.min(s.daily.phonicsDone || 0, goalP);
    const wDone = Math.min(s.daily.wordsCrafted, goalW);
    const sDone = Math.min(s.daily.sentencesBuilt, goalS);

    const totalDone = (pDone >= goalP ? 1 : 0) + (wDone >= goalW ? 1 : 0) + (sDone >= goalS ? 1 : 0);
    const pct = Math.round(((pDone / goalP + wDone / goalW + sDone / goalS) / 3) * 100);
    const allComplete = window.Store.isDailyComplete();

    const allWords = window.Store.getAllWords();
    const masteredWordsCount = Object.values(s.wordStats).filter(x => x.mastered).length;
    const sentencesCount = Object.keys(s.sentenceDone).length;

    const pepProg = computePepProgress(s);
    const nceProg = computeNceProgress(s);

    if (!selectedPepId || !pepProg.nodes.some(n => n.id === selectedPepId)) {
      selectedPepId = pepProg.currentNode.id;
    }
    if (!selectedNceStage) {
      selectedNceStage = window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(nceProg.currentNode.item) : 1;
    }
    if (!selectedNceId || !nceProg.nodes.some(n => n.id === selectedNceId)) {
      selectedNceId = nceProg.currentNode.id;
    }

    const activePepNode = pepProg.nodes.find(n => n.id === selectedPepId) || pepProg.nodes[0];
    const stageNceNodes = nceProg.nodes.filter(n => (window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(n.item) : 1) === selectedNceStage);
    const activeNceNode = stageNceNodes.find(n => n.id === selectedNceId) || stageNceNodes[0] || nceProg.nodes[0];

    container.innerHTML = `
      <!-- Stage 1: Left Hero Profile + Right Daily 10-Min Quest (Phonics · Words · Sentences) -->
      <section class="home-hero">
        <div class="hero-side-card">
          <div class="lego-stud-bar stud-blue" aria-hidden="true"></div>
          <div class="card-body-pad">
            <div class="hero-avatar-row">
              <div class="hero-avatar-box">${window.Art.minifig("hero", 56)}</div>
              <div>
                <div class="hero-name">${s.heroName} · <span class="pixel-num">Lv.${window.Store.getLevel()}</span></div>
                <div class="hero-meta">已学习 <span class="pixel-num">${s.streak || 1}</span> 天 · 拥有 <span class="pixel-num">${s.emeralds}</span> 💎 钻石</div>
              </div>
            </div>

            <div class="hero-stats-grid" style="grid-template-columns: repeat(2, 1fr); margin:14px 0;">
              <div class="mini-stat">
                <strong class="pixel-num">${masteredWordsCount}/${allWords.length}</strong>
                <span>已掌握单词</span>
              </div>
              <div class="mini-stat">
                <strong class="pixel-num">${sentencesCount}</strong>
                <span>已掌握句子</span>
              </div>
            </div>

            <div style="display:flex; gap:8px;">
              <button class="btn-block btn-blue btn-sm" style="flex:1;" id="btn-go-base-hero">🏰 进入我的基地</button>
              <button class="btn-block btn-ghost btn-sm" id="btn-sync-student" title="把学习进度发给姐姐，或导入姐姐的新计划">📤 同步进度</button>
            </div>
          </div>
        </div>

        <div class="quest-card">
          <div class="lego-stud-bar stud-grass" aria-hidden="true"></div>
          <div class="card-body-pad">
            <div class="quest-top">
              <div>
                <h2>🗺️ 今日 10 分钟冒险任务</h2>
                <p>每天完成音标、单词、句子 3 个小目标拿钻石，再去基地搭积木</p>
              </div>
              ${allComplete && !s.daily.chestClaimed
                ? `<button class="btn-block btn-blue btn-sm anim-bob" id="btn-claim-chest">🎁 领取今日宝箱 (+20💎)</button>`
                : s.daily.chestClaimed
                  ? `<span class="tag-pill tag-emerald">✅ 今日宝箱已领</span>`
                  : `<span class="tag-pill tag-phonics">进度 <span class="pixel-num">${totalDone}/3</span></span>`
              }
            </div>

            <div class="progress-track" aria-label="今日任务进度">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>

            <div class="quest-steps">
              <button class="quest-step ${pDone >= goalP ? "done" : ""}" data-jump="phonics">
                <div class="quest-step-head">
                  <span>STEP 1 · 音标</span>
                  <span class="pixel-num">${pDone >= goalP ? "✅" : `${pDone}/${goalP}`}</span>
                </div>
                <div class="quest-step-title">🔊 练习 ${goalP} 个音标</div>
                <div class="quest-step-meta">听音标发音 · 玩找单词游戏</div>
              </button>

              <button class="quest-step ${wDone >= goalW ? "done" : ""}" data-jump="crafting" data-unit="${pepProg.currentNode.id}">
                <div class="quest-step-head">
                  <span>STEP 2 · 单词</span>
                  <span class="pixel-num">${wDone >= goalW ? "✅" : `${wDone}/${goalW}`}</span>
                </div>
                <div class="quest-step-title">⚒️ 合成 ${goalW} 个单词</div>
                <div class="quest-step-meta">听音标 → 拼音块 → 拼字母</div>
              </button>

              <button class="quest-step ${sDone >= goalS ? "done" : ""}" data-jump="lego" data-unit="${pepProg.currentNode.id}">
                <div class="quest-step-head">
                  <span>STEP 3 · 句子</span>
                  <span class="pixel-num">${sDone >= goalS ? "✅" : `${sDone}/${goalS}`}</span>
                </div>
                <div class="quest-step-title">🧱 拼出 ${goalS} 个句子</div>
                <div class="quest-step-meta">彩色积木看懂英语语序</div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Build Showcase: Turn learning into building Castle & Village -->
      ${renderBuildShowcase(pepProg, nceProg)}

      <!-- Stage 2: Stacked Dual-Track Walking LEGO Maps (Top: 学校课本, Bottom: 新概念拓展) -->
      <section class="unified-tracks-grid" aria-label="双轨学习进度与章节选择">
        ${renderUnifiedTrackCard("pep", pepProg, pepOpen, activePepNode, s)}
        ${renderUnifiedTrackCard("nce", nceProg, nceOpen, activeNceNode, s)}
      </section>
    `;

    // Bindings
    const claimBtn = container.querySelector("#btn-claim-chest");
    if (claimBtn) {
      claimBtn.addEventListener("click", () => {
        if (window.Store.claimDailyChest()) render(container);
      });
    }

    container.querySelector("#btn-go-base-hero").addEventListener("click", () => window.App.navigate("base"));
    const syncStuBtn = container.querySelector("#btn-sync-student");
    if (syncStuBtn) syncStuBtn.addEventListener("click", () => openStudentSyncModal(container));
    const buildBaseBtn = container.querySelector("#btn-build-go-base");
    if (buildBaseBtn) buildBaseBtn.addEventListener("click", () => window.App.navigate("base"));

    container.querySelector("#btn-toggle-pep").addEventListener("click", () => {
      window.AudioFX.playSnap();
      pepOpen = !pepOpen;
      render(container);
    });

    container.querySelector("#btn-toggle-nce").addEventListener("click", () => {
      window.AudioFX.playSnap();
      nceOpen = !nceOpen;
      render(container);
    });

    container.querySelectorAll("[data-nce-stage]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.AudioFX.playSnap();
        selectedNceStage = Number(btn.dataset.nceStage);
        const firstInStage = nceProg.nodes.find(n => (window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(n.item) : 1) === selectedNceStage);
        if (firstInStage) selectedNceId = firstInStage.id;
        render(container);
      });
    });

    container.querySelectorAll("[data-map-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.AudioFX.playSnap();
        const type = btn.dataset.mapPick;
        const id = btn.dataset.id;
        if (type === "pep") {
          pepOpen = true;
          selectedPepId = id;
        } else {
          nceOpen = true;
          selectedNceId = id;
          const matched = nceProg.nodes.find(n => n.id === id);
          if (matched && window.NCE1_DATA.getStage) {
            selectedNceStage = window.NCE1_DATA.getStage(matched.item);
          }
        }
        render(container);
      });
    });

    container.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.AudioFX.playSnap();
        window.App.navigate(btn.dataset.jump, { unitId: btn.dataset.unit });
      });
    });
  }

  // Interactive 3-Question Placement Check
  function openPlacementModal() {
    const questions = [
      {
        title: "第 1 关 · 听音辨音标（音标基础）",
        prompt: "点击喇叭听单词，猜猜它是哪个词？",
        speak: "cake",
        options: [
          { label: "cat (猫)", ok: false },
          { label: "cake (蛋糕)", ok: true },
          { label: "book (书)", ok: false }
        ]
      },
      {
        title: "第 2 关 · 单词拼写直觉",
        prompt: "“游乐场/操场” 是由 play(玩) + 哪一块拼成的？",
        speak: "playground",
        options: [
          { label: "ground (场地)", ok: true },
          { label: "bag (包)", ok: false },
          { label: "desk (课桌)", ok: false }
        ]
      },
      {
        title: "第 3 关 · 句子意思理解",
        prompt: "乐高村民问：\"Is this your handbag?\" 他在问什么？",
        speak: "Is this your handbag?",
        options: [
          { label: "你的书包在哪里？", ok: false },
          { label: "这是你的手提包吗？", ok: true },
          { label: "我喜欢你的手提包。", ok: false }
        ]
      }
    ];

    let idx = 0;
    let score = 0;

    function showStep() {
      const q = questions[idx];
      window.App.openModal(`
        <div class="modal-header">
          <h3>🧭 勇者战力摸底测试 (${idx + 1}/3)</h3>
          <button class="modal-close" id="pm-close">✕</button>
        </div>
        <p style="font-weight:800; color:var(--lego-blue); margin:0 0 8px;">${q.title}</p>
        <p style="font-size:15px; font-weight:700; margin:0 0 14px;">${q.prompt}</p>
        <button class="btn-block btn-blue btn-sm" id="pm-speak" style="margin-bottom:16px;">🔊 听一遍英语发音</button>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${q.options.map((o, i) => `
            <button class="btn-block btn-ghost pm-opt" data-idx="${i}" style="justify-content:flex-start; padding:13px 16px;">${o.label}</button>
          `).join("")}
        </div>
      `);

      window.AudioFX.speak(q.speak);
      document.getElementById("pm-close").onclick = window.App.closeModal;
      document.getElementById("pm-speak").onclick = () => window.AudioFX.speak(q.speak);
      document.querySelectorAll(".pm-opt").forEach(btn => {
        btn.onclick = () => {
          const picked = q.options[Number(btn.dataset.idx)];
          if (picked.ok) { score++; window.AudioFX.playSnap(); }
          else { window.AudioFX.playError(); }
          idx++;
          if (idx < questions.length) showStep();
          else showResult();
        };
      });
    }

    function showResult() {
      const s = window.Store.get();
      s.placementDone = true;
      let recBiome = "pep-g3-warmup";
      let advice = "建议先从「🌿 新手草原 · 三年级核心词」和「🔊 音标矿洞」起步，把短元音和魔法 e 摸透，3 天就能轻松跟上四年级！";
      if (score === 3) {
        recBiome = "pep-g4-u1";
        advice = "太棒了，基础语感不错！推荐直接从「🏠 Unit 1 · Helping at home」出发，同步搭配《新概念1》第 1 课！";
      } else if (score === 2) {
        recBiome = "pep-g3-warmup";
        advice = "很有潜力！推荐先在「🌿 新手草原」热身 1 天补齐音标拼读，然后直奔四上 Unit 1 Helping at home！";
      }
      s.recommendedBiome = recBiome;
      window.Store.addReward(20, 5, "🧭 完成战力测评！");
      window.AudioFX.playFanfare();

      window.App.openModal(`
        <div class="modal-header">
          <h3>🏆 测评完成！得分 ${score} / 3</h3>
          <button class="modal-close" id="pm-done-close">✕</button>
        </div>
        <div style="background:#f8fafc; border:1.5px solid var(--border-soft); border-radius:14px; padding:16px; margin-bottom:16px; font-weight:700; line-height:1.6;">
          ${advice}
        </div>
        <div style="display:flex; gap:10px; justify-content:flex-end;">
          <button class="btn-block btn-ghost" id="pm-go-phonics">先逛音标矿洞</button>
          <button class="btn-block btn-blue" id="pm-go-rec">立刻开始第一关 →</button>
        </div>
      `);
      document.getElementById("pm-done-close").onclick = () => { window.App.closeModal(); window.App.navigate("home"); };
      document.getElementById("pm-go-phonics").onclick = () => { window.App.closeModal(); window.App.navigate("phonics"); };
      document.getElementById("pm-go-rec").onclick = () => { window.App.closeModal(); window.App.navigate("crafting", { unitId: recBiome }); };
    }

    showStep();
  }

  function openStudentSyncModal(homeContainer) {
    const report = window.Store.exportProgressReport();
    window.App.openModal(`
      <div class="modal-header">
        <h3>📤 微信同步进度 / 导入新计划</h3>
        <button class="modal-close" id="stu-sync-close">✕</button>
      </div>

      <div style="margin-bottom:16px;">
        <div style="font-size:13.5px; font-weight:900; margin-bottom:6px;">1️⃣ 把今天的学习进度发给姐姐</div>
        <textarea class="input-field" id="stu-export-box" rows="4" readonly style="font-size:12px; font-family:var(--font-mono); background:#f8fafc;">${report}</textarea>
        <button class="btn-block btn-blue btn-sm" id="btn-copy-report" style="margin-top:8px; width:100%;">📋 一键复制战报（粘贴到微信发给姐姐）</button>
      </div>

      <div style="border-top:1.5px solid var(--border-soft); padding-top:14px;">
        <div style="font-size:13.5px; font-weight:900; margin-bottom:6px;">2️⃣ 收到姐姐发来的新计划 / 新奖励？</div>
        <textarea class="input-field" id="stu-plan-input" rows="3" placeholder="把姐姐微信发来的【方块英语新计划】整段粘贴在这里..." style="font-size:12.5px;"></textarea>
        <button class="btn-block btn-ghost btn-sm" id="btn-import-plan" style="margin-top:8px; width:100%;">📥 导入姐姐的新计划（不会丢失我的学习进度）</button>
      </div>
    `);

    document.getElementById("stu-sync-close").onclick = window.App.closeModal;
    document.getElementById("btn-copy-report").onclick = async () => {
      const box = document.getElementById("stu-export-box");
      try {
        await navigator.clipboard.writeText(box.value);
        window.AudioFX.playCraft();
        window.App.toast("✅ 战报已复制！直接去微信粘贴发送给姐姐即可");
      } catch (e) {
        box.select();
        document.execCommand("copy");
        window.App.toast("✅ 已选中战报，按 Ctrl+C / Cmd+C 复制发微信");
      }
    };
    document.getElementById("btn-import-plan").onclick = () => {
      const raw = document.getElementById("stu-plan-input").value;
      const res = window.Store.importMentorPlan(raw);
      if (res.ok) {
        window.AudioFX.playFanfare();
        window.App.closeModal();
        window.App.toast("🎉 已同步姐姐的新计划和奖励商店！");
        render(homeContainer);
      } else {
        window.AudioFX.playError();
        window.App.toast(res.error, "error");
      }
    };
  }

  return { render };
})();
