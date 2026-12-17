// Crafting Table View (工作台合词：3阶脚手架解决“音标不熟 + 不会拼写”)
window.Views = window.Views || {};

window.Views.crafting = (function () {
  let currentUnitId = "pep-g3-warmup";
  let lastPepUnitId = "pep-g3-warmup";
  let lastNceUnitId = "nce-1";
  let wordIdx = 0;
  let stage = 1; // 1 = 听音拆解(Decode), 2 = 音块工作台(Chunk Craft), 3 = 字母挑战(Letter Craft)
  let slowMode = false;

  // Stage 2 / 3 interactive state
  let placedTokens = []; // indices into currentBank
  let currentBank = [];
  let craftedNow = false;
  let showHint = false;

  function getUnits() {
    const pep = window.PEP_DATA.biomes.map(b => ({ id: b.id, label: b.title, tag: "PEP", track: "pep", words: b.words }));
    const nce = window.NCE1_DATA.lessons.map(l => ({
      id: l.id,
      label: `${l.code} · ${l.title}`,
      tag: "NCE1",
      track: "nce",
      stage: window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(l) : 1,
      words: l.words
    }));
    return pep.concat(nce);
  }

  function renderTrackDropdown(units, unit) {
    const isPep = unit.track === "pep";
    const pepUnits = units.filter(u => u.track === "pep");
    const nceUnits = units.filter(u => u.track === "nce");
    const stages = window.NCE1_DATA.stages || [{ id: 1, label: "第1卷 · L1-24" }];

    return `
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:12px 16px; border-radius:16px; background:#fff; border:1.5px solid var(--border-soft); box-shadow:var(--shadow-card); margin-bottom:18px;">
        <div style="display:flex; gap:8px; flex-shrink:0;">
          <button class="btn-block ${isPep ? "btn-blue" : "btn-ghost"} btn-sm" data-craft-track="pep">📗 学校课本</button>
          <button class="btn-block ${!isPep ? "btn-blue" : "btn-ghost"} btn-sm" data-craft-track="nce">📘 新概念拓展</button>
        </div>
        <select class="input-field" id="craft-unit-select" style="flex:1; min-width:240px; background:#f8fafc; cursor:pointer;">
          ${isPep
            ? pepUnits.map(u => `<option value="${u.id}" ${u.id === unit.id ? "selected" : ""}>${u.label}（${u.words.length} 词）</option>`).join("")
            : stages.map(st => {
                const groupItems = nceUnits.filter(u => u.stage === st.id);
                if (!groupItems.length) return "";
                return `
                  <optgroup label="📚 ${st.label}">
                    ${groupItems.map(u => `<option value="${u.id}" ${u.id === unit.id ? "selected" : ""}>${u.label}（${u.words.length} 词）</option>`).join("")}
                  </optgroup>
                `;
              }).join("")
          }
        </select>
      </div>
    `;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function prepareStage(word, nextStage) {
    stage = nextStage;
    placedTokens = [];
    craftedNow = false;
    showHint = false;

    if (stage === 2) {
      const correctChunks = word.chunks.map(c => c.t);
      const distractors = ["oo", "sh", "ing", "er", "ck", "at", "en", "op", "un"]
        .filter(d => !correctChunks.includes(d))
        .slice(0, 2);
      currentBank = shuffle(correctChunks.concat(distractors));
    } else if (stage === 3) {
      const letters = word.en.replace(/[^a-zA-Z]/g, "").split("");
      const extras = ["a", "e", "o", "s", "t", "r"].filter(ch => !letters.includes(ch)).slice(0, 2);
      currentBank = shuffle(letters.concat(extras));
    }
  }

  function render(container, params) {
    const units = getUnits();
    if (params && params.unitId && params.unitId !== currentUnitId) {
      currentUnitId = params.unitId;
      wordIdx = 0;
      stage = 1;
      craftedNow = false;
    }
    const unit = units.find(u => u.id === currentUnitId) || units[0];
    if (unit.track === "pep") lastPepUnitId = unit.id;
    else lastNceUnitId = unit.id;
    if (wordIdx >= unit.words.length) wordIdx = 0;
    const word = unit.words[wordIdx];
    const state = window.Store.get();

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">⚒️ 我的世界工作台 · 拼读合词</h1>
          <p class="view-subtitle">告别死记硬背！第 1 步先看音标听读音，第 2 步把音块放进工作台合成，第 3 步字母拼写拿双倍绿宝石！</p>
        </div>
        <button class="btn-block ${slowMode ? "btn-yellow" : "btn-ghost"} btn-sm" id="craft-slow-toggle">
          🐢 慢速清晰读：${slowMode ? "开" : "关"}
        </button>
      </div>

      <!-- 2-Track Selector (学校课本 / 新概念拓展 + Dropdown) -->
      ${renderTrackDropdown(units, unit)}

      <div class="crafting-workspace">
        <!-- Left: Minecraft Crafting Frame -->
        <div class="mc-table-frame">
          <div class="mc-table-inner">
            <div class="stage-pills">
              <span class="stage-pill ${stage === 1 ? "active" : "done"}">1. 听音标拆音块</span>
              <span class="stage-pill ${stage === 2 ? "active" : stage > 2 ? "done" : ""}">2. 工作台音块合成</span>
              <span class="stage-pill ${stage === 3 ? "active" : ""}">3. 字母拼写大师</span>
            </div>

            ${stage === 1 ? renderStage1(word) : renderCraftStage(word)}
          </div>

          <!-- Word Expansion Tree (关联拓展词 + 实用词组 + 进阶例句) -->
          ${renderExpansionCard(word, unit)}
        </div>

        <!-- Right: Unit Hotbar / Inventory -->
        <div class="hotbar-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:17px;">🎒 本关单词物品栏 (${wordIdx + 1}/${unit.words.length})</strong>
            <span class="tag-pill tag-emerald">已合成 ${unit.words.filter(w => state.wordStats[w.id]?.mastered).length}/${unit.words.length}</span>
          </div>
          <p style="font-size:13px; color:var(--ink-muted); margin:6px 0 0; font-weight:600;">
            点击下方任意单词可随时切换学习，合成成功后会点亮绿色对勾！
          </p>

          <div class="word-list-mini">
            ${unit.words.map((w, i) => {
              const mastered = state.wordStats[w.id] && state.wordStats[w.id].mastered;
              return `
                <button class="word-chip-item ${i === wordIdx ? "current" : ""} ${mastered ? "mastered" : ""}" data-widx="${i}" style="flex-direction:column; align-items:flex-start; gap:3px;">
                  <div style="display:flex; align-items:center; gap:5px; width:100%; flex-wrap:wrap;">
                    <span>${mastered ? "✅" : "⬜"} ${w.en}</span>
                    ${w.pos ? `<span class="pos-badge" style="font-size:10.5px; padding:0 5px;">${w.pos}</span>` : ""}
                  </div>
                  <div style="color:var(--ink-muted); font-size:11.5px; font-weight:700; width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${w.zh}</div>
                </button>
              `;
            }).join("")}
          </div>

          <div style="margin-top:16px; padding:12px; background:#eff6ff; border-radius:12px; border:2px solid #bfdbfe;">
            <div style="font-size:13px; font-weight:900; color:#1e40af; margin-bottom:4px;">💡 记忆小技巧</div>
            <div style="font-size:13px; font-weight:700; color:#1e3a8a; line-height:1.5;">${word.tip}</div>
          </div>

          <div style="margin-top:14px; display:flex; gap:8px;">
            <button class="btn-block btn-blue btn-sm" style="flex:1;" id="craft-go-lego">🧱 去拼本关乐高句子 →</button>
          </div>
        </div>
      </div>
    `;

    bindEvents(container, unit, word);
  }

  function lookupExpansion(word) {
    const map = window.WORD_EXPANSIONS || {};
    if (map[word.id]) return map[word.id];
    const lower = (word.en || "").trim().toLowerCase();
    if (map[lower]) return map[lower];
    return null;
  }

  function renderExpansionCard(word, unit) {
    const exp = lookupExpansion(word);
    if (!exp) return "";
    const hasRelated = Array.isArray(exp.related) && exp.related.length > 0;
    const hasPhrases = Array.isArray(exp.phrases) && exp.phrases.length > 0;
    const hasSentences = Array.isArray(exp.sentences) && exp.sentences.length > 0;
    return `
      <div class="expansion-card">
        <div class="expansion-header">
          <strong>🌳 词根词缀与词组拓展 · 由「${word.en}」滚雪球记词</strong>
          <span class="tag-pill tag-pep">点击听纯正美音</span>
        </div>

        ${hasRelated ? `
          <div class="expansion-section">
            <div class="expansion-label">🌱 词根词缀 / 派生词 / 合成词：</div>
            <div class="expansion-chips">
              ${exp.related.map(r => `
                <button class="exp-word-btn" data-exp-speak="${r.en}">
                  <span class="exp-rel">${r.rel}</span>
                  <strong>${r.en}</strong>
                  ${r.pos ? `<span class="pos-badge" style="font-size:10.5px; padding:0 5px;">${r.pos}</span>` : ""}
                  <span class="exp-ipa">${r.ipa}</span>
                  <span class="exp-zh">${r.zh} 🔊</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${hasPhrases ? `
          <div class="expansion-section">
            <div class="expansion-label">🧩 高频组合词组搭配：</div>
            <div class="expansion-chips">
              ${exp.phrases.map(p => `
                <button class="exp-phrase-btn" data-exp-speak="${p.en}">
                  <strong>${p.en}</strong>
                  <span>· ${p.zh} 🔊</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${hasSentences ? `
          <div class="expansion-section" style="margin-bottom:0;">
            <div class="expansion-label">📖 拓展进阶例句：</div>
            <div class="expansion-sentences">
              ${exp.sentences.map(st => `
                <button class="exp-sent-row" data-exp-speak="${st.en}">
                  <div>
                    <div class="exp-sent-en">${st.en}</div>
                    <div class="exp-sent-zh">${st.zh}</div>
                  </div>
                  <span class="btn-block btn-ghost btn-sm">🔊 朗读</span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderStage1(word) {
    return `
      <div class="word-showcase">
        <div class="pixel-item-stage">${window.Art.item(word.icon, 74)}</div>
        <div style="flex:1;">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="font-size:34px; font-weight:900; letter-spacing:0.5px;">${word.en}</span>
            ${word.pos ? `<span class="pos-badge" style="font-size:14px; padding:2px 9px;">${word.pos}</span>` : ""}
            <span class="ipa-badge">${word.ipa}</span>
          </div>
          <div style="font-size:17px; font-weight:800; color:var(--ink-muted); margin-top:4px;">${word.zh}</div>
          <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
            <button class="btn-block btn-yellow btn-sm" id="btn-w-speak">🔊 正常朗读</button>
            <button class="btn-block btn-ghost btn-sm" id="btn-w-slow">🐢 慢速听音标</button>
          </div>
        </div>
      </div>

      <div style="margin-bottom:16px;">
        <div style="font-size:13.5px; font-weight:800; color:var(--ink-muted); margin-bottom:8px;">
          🧩 自然拼读拆解（点击每个彩色音块听一听）：
        </div>
        <div class="phonics-chunks">
          ${word.chunks.map(c => `
            <button class="phonics-chunk chunk-${c.k}" data-speak-chunk="${c.t}">
              <span>${c.t}</span>
              <small>${c.s}</small>
            </button>
          `).join('<span style="font-weight:900; color:#94a3b8;">+</span>')}
        </div>
      </div>

      <div style="background:#fff; border:2px dashed #cbd5e1; border-radius:14px; padding:12px 14px; margin-bottom:18px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
        <div>
          <div style="font-size:15px; font-weight:900;">📖 例句：${word.exampleEn}</div>
          <div style="font-size:13px; color:var(--ink-muted); font-weight:700;">${word.exampleZh}</div>
        </div>
        <button class="btn-block btn-ghost btn-sm" id="btn-ex-speak">🔊 听例句</button>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
        <button class="btn-block btn-ghost" id="btn-prev-word">← 上一个</button>
        <button class="btn-block btn-grass btn-lg" id="btn-start-craft">⚒️ 我记住了！放上工作台合成 →</button>
      </div>
    `;
  }

  function renderCraftStage(word) {
    const isLetterMode = stage === 3;
    const expectedList = isLetterMode
      ? word.en.replace(/[^a-zA-Z]/g, "").split("")
      : word.chunks.map(c => c.t);

    return `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:10px;">
        <div>
          <span class="tag-pill ${isLetterMode ? "tag-nce" : "tag-phonics"}">
            ${isLetterMode ? "🔥 进阶挑战：字母拼写 (+8💎)" : "⚒️ 音块合成 (+5💎)"}
          </span>
          <h3 style="margin:6px 0 0; font-size:20px; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span>请合成：</span>
            ${word.pos ? `<span class="pos-badge">${word.pos}</span>` : ""}
            <span style="color:var(--lego-blue);">${word.zh}</span>
            <span class="ipa-badge">${word.ipa}</span>
          </h3>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn-block btn-yellow btn-sm" id="btn-w-speak">🔊 听发音</button>
          <button class="btn-block btn-ghost btn-sm" id="btn-craft-hint">🔍 提示</button>
        </div>
      </div>

      ${showHint ? `
        <div style="background:#fef9c3; border:2px solid #facc15; border-radius:12px; padding:8px 12px; font-weight:800; font-size:14px; margin-bottom:10px;">
          💡 偷偷看一眼音块：${word.chunks.map(c => `[${c.t}]`).join(" + ")}
        </div>
      ` : ""}

      <!-- Crafting Table Slots -->
      <div class="crafting-slots-row" id="craft-slots-row">
        ${expectedList.map((_, slotIdx) => {
          const bankIdx = placedTokens[slotIdx];
          const val = bankIdx !== undefined ? currentBank[bankIdx] : "";
          return `
            <button class="craft-slot ${val ? "filled" : ""} ${craftedNow ? "correct" : ""}" data-remove-slot="${slotIdx}" title="点击撤回">
              ${val || "?"}
            </button>
          `;
        }).join("")}
        <span class="craft-arrow">➡</span>
        <div class="craft-result-slot ${craftedNow ? "crafted" : ""}">
          ${craftedNow ? window.Art.item(word.icon, 60) : `<span style="font-size:26px; opacity:0.45;">❓</span>`}
        </div>
      </div>

      ${craftedNow ? `
        <div class="anim-pop" style="text-align:center; background:#ecfdf5; border:2px solid #34d399; border-radius:14px; padding:14px; margin-bottom:14px;">
          <div style="font-size:20px; font-weight:900; color:#065f46;">✨ 合成成功！获得【${word.en} · ${word.zh}】</div>
          <div style="font-size:13.5px; color:#047857; font-weight:700; margin-top:4px;">${word.exampleEn}（${word.exampleZh}）</div>
          <div style="display:flex; gap:10px; justify-content:center; margin-top:12px; flex-wrap:wrap;">
            ${stage === 2 ? `<button class="btn-block btn-purple" id="btn-try-stage3">🔥 挑战纯字母拼写 (+8💎)</button>` : ""}
            <button class="btn-block btn-grass" id="btn-next-word">合成下一个单词 →</button>
          </div>
        </div>
      ` : `
        <div style="text-align:center; font-size:13px; font-weight:800; color:var(--ink-muted); margin-bottom:6px;">
          点击下方${isLetterMode ? "字母方块" : "自然拼读音块"}放进工作台（点槽位可撤回）：
        </div>
        <div class="tile-bank">
          ${currentBank.map((tok, i) => `
            <button class="mc-tile" data-pick-tile="${i}" ${placedTokens.includes(i) ? "disabled" : ""}>${tok}</button>
          `).join("")}
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:16px;">
          <button class="btn-block btn-ghost btn-sm" id="btn-back-stage1">← 回到拆解页</button>
          <div style="display:flex; gap:8px;">
            <button class="btn-block btn-ghost btn-sm" id="btn-clear-slots">🧹 清空重放</button>
            <button class="btn-block btn-grass" id="btn-check-craft" ${placedTokens.length < expectedList.length ? "disabled" : ""}>⚒️ 点击合成！</button>
          </div>
        </div>
      `}
    `;
  }

  function bindEvents(container, unit, word) {
    container.querySelector("#craft-slow-toggle").onclick = () => {
      slowMode = !slowMode;
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelectorAll("[data-craft-track]").forEach(btn => {
      btn.onclick = () => {
        const track = btn.dataset.craftTrack;
        currentUnitId = track === "pep" ? lastPepUnitId : lastNceUnitId;
        wordIdx = 0;
        stage = 1;
        craftedNow = false;
        window.AudioFX.playSnap();
        render(container);
      };
    });

    const unitSelect = container.querySelector("#craft-unit-select");
    if (unitSelect) {
      unitSelect.onchange = () => {
        currentUnitId = unitSelect.value;
        wordIdx = 0;
        stage = 1;
        craftedNow = false;
        window.AudioFX.playSnap();
        render(container);
      };
    }

    container.querySelectorAll("[data-widx]").forEach(btn => {
      btn.onclick = () => {
        wordIdx = Number(btn.dataset.widx);
        stage = 1;
        craftedNow = false;
        window.AudioFX.playSnap();
        render(container);
      };
    });

    const goLego = container.querySelector("#craft-go-lego");
    if (goLego) {
      goLego.onclick = () => window.App.navigate("lego", { unitId: unit.id });
    }

    const speakBtn = container.querySelector("#btn-w-speak");
    if (speakBtn) speakBtn.onclick = () => window.AudioFX.speak(word.en, { slow: slowMode });

    const slowBtn = container.querySelector("#btn-w-slow");
    if (slowBtn) slowBtn.onclick = () => window.AudioFX.speak(word.en, { slow: true });

    const exBtn = container.querySelector("#btn-ex-speak");
    if (exBtn) exBtn.onclick = () => window.AudioFX.speak(word.exampleEn, { slow: slowMode });

    container.querySelectorAll("[data-speak-chunk]").forEach(btn => {
      btn.onclick = () => {
        window.AudioFX.playSnap();
        window.AudioFX.speak(btn.dataset.speakChunk, { slow: true });
      };
    });

    container.querySelectorAll("[data-exp-speak]").forEach(btn => {
      btn.onclick = () => {
        window.AudioFX.speak(btn.dataset.expSpeak, { slow: slowMode });
      };
    });

    const prevBtn = container.querySelector("#btn-prev-word");
    if (prevBtn) {
      prevBtn.onclick = () => {
        wordIdx = (wordIdx - 1 + unit.words.length) % unit.words.length;
        stage = 1;
        render(container);
      };
    }

    const startCraft = container.querySelector("#btn-start-craft");
    if (startCraft) {
      startCraft.onclick = () => {
        window.AudioFX.playSnap();
        prepareStage(word, 2);
        render(container);
        window.AudioFX.speak(word.en, { slow: slowMode });
      };
    }

    const backS1 = container.querySelector("#btn-back-stage1");
    if (backS1) {
      backS1.onclick = () => {
        stage = 1;
        render(container);
      };
    }

    const hintBtn = container.querySelector("#btn-craft-hint");
    if (hintBtn) {
      hintBtn.onclick = () => {
        showHint = !showHint;
        window.AudioFX.playSnap();
        render(container);
      };
    }

    const clearBtn = container.querySelector("#btn-clear-slots");
    if (clearBtn) {
      clearBtn.onclick = () => {
        placedTokens = [];
        window.AudioFX.playSnap();
        render(container);
      };
    }

    container.querySelectorAll("[data-pick-tile]").forEach(btn => {
      btn.onclick = () => {
        const expectedLen = stage === 3 ? word.en.replace(/[^a-zA-Z]/g, "").length : word.chunks.length;
        if (placedTokens.length >= expectedLen) return;
        placedTokens.push(Number(btn.dataset.pickTile));
        window.AudioFX.playSnap();
        render(container);
      };
    });

    container.querySelectorAll("[data-remove-slot]").forEach(btn => {
      btn.onclick = () => {
        if (craftedNow) return;
        const idx = Number(btn.dataset.removeSlot);
        if (idx < placedTokens.length) {
          placedTokens.splice(idx, 1);
          window.AudioFX.playSnap();
          render(container);
        }
      };
    });

    const checkBtn = container.querySelector("#btn-check-craft");
    if (checkBtn) {
      checkBtn.onclick = () => {
        const built = placedTokens.map(i => currentBank[i]).join("").replace(/[^a-zA-Z]/g, "");
        const target = word.en.replace(/[^a-zA-Z]/g, "");
        if (built.toLowerCase() === target.toLowerCase()) {
          craftedNow = true;
          window.AudioFX.playCraft();
          if (window.BlockFX) window.BlockFX.burst(container.querySelector("#btn-check-craft"), "emerald", 16);
          window.AudioFX.speak(word.en, { slow: false });
          window.Store.recordWordAttempt(word, true, true);
          window.Store.addReward(stage === 3 ? 25 : 15, stage === 3 ? 8 : 5, `⚒️ 成功合成 ${word.en}`);
          render(container);
        } else {
          window.AudioFX.playError();
          window.Store.recordWordAttempt(word, false, false);
          window.App.toast("差一点点！已加入错题史莱姆，再听一遍发音试试看！", "warn");
          const row = container.querySelector("#craft-slots-row");
          if (row) {
            row.classList.remove("anim-shake");
            void row.offsetWidth;
            row.classList.add("anim-shake");
          }
          window.AudioFX.speak(word.en, { slow: true });
        }
      };
    }

    const tryS3 = container.querySelector("#btn-try-stage3");
    if (tryS3) {
      tryS3.onclick = () => {
        window.AudioFX.playSnap();
        prepareStage(word, 3);
        render(container);
      };
    }

    const nextWordBtn = container.querySelector("#btn-next-word");
    if (nextWordBtn) {
      nextWordBtn.onclick = () => {
        wordIdx = (wordIdx + 1) % unit.words.length;
        stage = 1;
        craftedNow = false;
        window.AudioFX.playSnap();
        render(container);
      };
    }
  }

  return { render };
})();
