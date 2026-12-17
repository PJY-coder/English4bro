// Complete 48 IPA Phonics Lab View (48 国际音标矿洞：独立单音标真人发音 + 5词可刷新例词库 + 音标找单词游戏)
window.Views = window.Views || {};

window.Views.phonics = (function () {
  let activeTab = "chart48"; // "chart48" | "wordgame"
  let selectedId = "ipa-i-long";
  let slowMode = false;
  let exampleBatches = {}; // ipaId -> { list: [...] }

  // IPA-to-Word matching game state
  let gameTargetIpa = null;
  let gameCorrectWord = null;
  let gameOptions = []; // [{ en, pos, ipa, zh, isCorrect, sourceSymbol }]
  let gameFeedback = "";
  let gameAnswered = false;
  let gamePickedEn = null;
  let gameStreak = 0;

  function getAll48() {
    return window.PHONICS_DATA.ipaCategories.flatMap(cat =>
      cat.items.map(it => Object.assign({ catTitle: cat.title, catGroup: cat.group, catColor: cat.color }, it))
    );
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getDisplayedExamples(item) {
    const pool = item.examples || [];
    if (!exampleBatches[item.id]) {
      // Initial batch: first 5 (nice progression of primary -> middle school)
      exampleBatches[item.id] = { offset: 0, list: pool.slice(0, 5) };
    }
    return exampleBatches[item.id].list;
  }

  function refreshExamples(item) {
    const pool = item.examples || [];
    if (pool.length <= 5) return;
    const prev = exampleBatches[item.id] ? exampleBatches[item.id].list.map(x => x.en) : [];
    // Prioritize words NOT in the previous 5 so every click guarantees fresh words!
    const fresh = shuffle(pool.filter(x => !prev.includes(x.en)));
    const old = shuffle(pool.filter(x => prev.includes(x.en)));
    const nextList = fresh.concat(old).slice(0, 5);
    exampleBatches[item.id] = { list: nextList };
  }

  function nextWordGameRound() {
    const all = getAll48().filter(it => it.examples && it.examples.length > 0);
    const target = all[Math.floor(Math.random() * all.length)];
    const correctEx = target.examples[Math.floor(Math.random() * target.examples.length)];

    const usedWords = new Set([correctEx.en.toLowerCase()]);
    const options = [
      Object.assign({ isCorrect: true, sourceSymbol: target.symbol }, correctEx)
    ];

    // Prefer 1 distractor from the paired confusable phoneme (if any), then other phonemes
    const candidateIpas = [];
    if (target.pair) {
      const pairObj = all.find(x => x.id === target.pair);
      if (pairObj) candidateIpas.push(pairObj);
    }
    const others = shuffle(all.filter(x => x.id !== target.id && x.id !== target.pair));
    candidateIpas.push(...others);

    for (const ipaObj of candidateIpas) {
      if (options.length >= 4) break;
      const validWords = shuffle(ipaObj.examples).filter(ex => {
        const lower = ex.en.toLowerCase();
        if (usedWords.has(lower)) return false;
        // Make sure the distractor word does NOT also contain the target IPA symbol
        if ((ex.ipa || "").includes(target.symbol)) return false;
        return true;
      });
      if (validWords.length) {
        const pick = validWords[0];
        usedWords.add(pick.en.toLowerCase());
        options.push(Object.assign({ isCorrect: false, sourceSymbol: ipaObj.symbol }, pick));
      }
    }

    gameTargetIpa = target;
    gameCorrectWord = correctEx;
    gameOptions = shuffle(options);
    gameFeedback = "";
    gameAnswered = false;
    gamePickedEn = null;
  }

  function render(container) {
    const s = window.Store.get();
    const all48 = getAll48();
    const doneCount = all48.filter(it => s.phonicsDone[it.id]).length;

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🔊 48 国际音标矿洞 · 纯正独立单音标</h1>
          <p class="view-subtitle">完整收录全部 <strong>48 个国际音标</strong>（20 元音 + 28 辅音），点击音标播<strong>纯独立单音标真人发音</strong>，每个音标配小学～初中阶梯例词库可随时换一批！</p>
        </div>
        <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
          <span class="tag-pill tag-phonics">已点亮音标 ${doneCount} / 48</span>
          <button class="btn-block ${slowMode ? "btn-yellow" : "btn-ghost"} btn-sm" id="btn-slow-phonics">
            🐢 慢速清晰听：${slowMode ? "开" : "关"}
          </button>
        </div>
      </div>

      <div class="phonics-tabs">
        <button class="tab-chip ${activeTab === "chart48" ? "active" : ""}" data-tab="chart48">
          🗺️ 48 国际音标全图鉴 (20元音 + 28辅音)
        </button>
        <button class="tab-chip ${activeTab === "wordgame" ? "active" : ""}" data-tab="wordgame">
          🎮 音标找单词游戏 (+5💎)
        </button>
      </div>

      <div id="phonics-body"></div>
    `;

    container.querySelector("#btn-slow-phonics").onclick = () => {
      slowMode = !slowMode;
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelectorAll("[data-tab]").forEach(btn => {
      btn.onclick = () => {
        activeTab = btn.dataset.tab;
        if (activeTab === "wordgame" && !gameTargetIpa) nextWordGameRound();
        window.AudioFX.playSnap();
        render(container);
      };
    });

    const body = container.querySelector("#phonics-body");
    if (activeTab === "chart48") {
      renderChart48(body, all48, s);
    } else {
      renderWordGame(body);
    }
  }

  function renderChart48(body, all48, state) {
    const selected = all48.find(x => x.id === selectedId) || all48[0];
    const paired = selected.pair ? all48.find(x => x.id === selected.pair) : null;
    const isLearned = Boolean(state.phonicsDone[selected.id]);
    const displayedExamples = getDisplayedExamples(selected);

    body.innerHTML = `
      <div class="ipa48-layout">
        <!-- Left: Full 48-IPA Tile Board -->
        <div class="ipa48-board">
          ${window.PHONICS_DATA.ipaCategories.map(cat => `
            <div class="ipa-group-box">
              <div class="ipa-group-head">
                <div>
                  <strong style="font-size:16px;">${cat.title}</strong>
                  <span style="font-size:12.5px; color:var(--ink-muted); font-weight:700; margin-left:8px;">${cat.desc}</span>
                </div>
                <span class="tag-pill ${cat.color === "red" || cat.color === "orange" || cat.color === "yellow" ? "tag-phonics" : "tag-nce"}">${cat.group}</span>
              </div>
              <div class="ipa-tile-grid">
                ${cat.items.map(it => {
                  const learned = Boolean(state.phonicsDone[it.id]);
                  const active = it.id === selected.id;
                  return `
                    <button class="ipa-tile ipa-tile-${cat.color} ${active ? "selected" : ""} ${learned ? "learned" : ""}" data-ipa-id="${it.id}" title="点击播放 /${it.symbol}/ 纯单音标发音">
                      <span class="ipa-tile-sym">/${it.symbol}/</span>
                      <span class="ipa-tile-hint">${it.letters.split("/")[0].trim()}</span>
                      ${learned ? `<span class="ipa-check" aria-hidden="true">✓</span>` : ""}
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>

        <!-- Right: Sticky Phoneme Magnifier Detail Card -->
        <aside class="ipa-detail-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <span class="tag-pill tag-phonics">${selected.catTitle}</span>
            <span style="font-size:12.5px; font-weight:800; color:${isLearned ? "#059669" : "#94a3b8"};">
              ${isLearned ? "✅ 已点亮" : "点击下方听发音点亮 +3💎"}
            </span>
          </div>

          <div class="ipa-big-stage" style="margin-bottom:14px;">
            <div class="ipa-big-symbol">/${selected.symbol}/</div>
            <div style="font-size:13px; font-weight:800; color:var(--ink-muted); margin-top:4px;">
              常见字母组合：<strong style="color:var(--lego-blue);">${selected.letters}</strong>
            </div>
            <div style="display:flex; gap:8px; justify-content:center; margin-top:14px; flex-wrap:wrap;">
              <button class="btn-block btn-grass" id="btn-play-pure-ipa">🔊 听单音标纯发音</button>
              <button class="btn-block btn-ghost btn-sm" id="btn-play-pure-slow">🐢 慢速纯音标</button>
            </div>
          </div>

          ${paired ? `
            <div style="background:#eff6ff; border:2px solid #bfdbfe; border-radius:14px; padding:12px; margin-bottom:14px;">
              <div style="font-size:12.5px; font-weight:900; color:#1e40af; margin-bottom:8px;">⚖️ 易混配对音标一键对比：</div>
              <div style="display:flex; gap:8px;">
                <button class="btn-block btn-blue btn-sm" style="flex:1;" id="btn-cmp-a">🔊 /${selected.symbol}/</button>
                <button class="btn-block btn-purple btn-sm" style="flex:1;" id="btn-cmp-b">🔊 /${paired.symbol}/</button>
                <button class="btn-block btn-ghost btn-sm" id="btn-jump-pair">切换</button>
              </div>
            </div>
          ` : ""}

          <div>
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
              <span style="font-size:13.5px; font-weight:900; color:var(--ink);">
                📖 关联单词（共 ${selected.examples.length} 词）
              </span>
              <button class="btn-block btn-yellow btn-sm" id="btn-refresh-examples" title="换一批不同的单词">
                🔄 换一批
              </button>
            </div>
            <div style="display:flex; flex-direction:column; gap:7px;">
              ${displayedExamples.map(ex => `
                <button class="ipa-example-row anim-pop" data-word="${ex.en}">
                  <div style="min-width:0; flex:1;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <strong style="font-size:15.5px; color:var(--ink);">${ex.en}</strong>
                      <span class="pos-badge">${ex.pos || "n."}</span>
                      <span class="ipa-badge" style="font-size:12px; padding:1px 6px;">${ex.ipa}</span>
                    </div>
                    <div style="font-size:12.5px; font-weight:700; color:var(--ink-muted); margin-top:3px;">${ex.zh}</div>
                  </div>
                  <span style="font-size:15px; flex-shrink:0; margin-left:8px;">🔊</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div style="margin-top:12px; font-size:11.5px; color:var(--ink-light); font-weight:600; text-align:center;">
            🎙️ 单音标为独立真人教学录音 · 例词为纯正美音演播音频
          </div>
        </aside>
      </div>
    `;

    body.querySelectorAll("[data-ipa-id]").forEach(btn => {
      btn.onclick = () => {
        selectedId = btn.dataset.ipaId;
        const picked = all48.find(x => x.id === selectedId);
        if (picked) {
          window.AudioFX.playIpa(picked.file, { slow: slowMode });
          window.Store.recordPhonicsMastered(picked.id);
        }
        render(document.getElementById("main-view"));
      };
    });

    body.querySelector("#btn-play-pure-ipa").onclick = () => {
      window.AudioFX.playIpa(selected.file, { slow: false });
      window.Store.recordPhonicsMastered(selected.id);
      render(document.getElementById("main-view"));
    };

    body.querySelector("#btn-play-pure-slow").onclick = () => {
      window.AudioFX.playIpa(selected.file, { slow: true });
      window.Store.recordPhonicsMastered(selected.id);
    };

    body.querySelector("#btn-refresh-examples").onclick = () => {
      refreshExamples(selected);
      window.AudioFX.playSnap();
      render(document.getElementById("main-view"));
    };

    if (paired) {
      body.querySelector("#btn-cmp-a").onclick = () => window.AudioFX.playIpa(selected.file, { slow: slowMode });
      body.querySelector("#btn-cmp-b").onclick = () => window.AudioFX.playIpa(paired.file, { slow: slowMode });
      body.querySelector("#btn-jump-pair").onclick = () => {
        selectedId = paired.id;
        window.AudioFX.playIpa(paired.file, { slow: slowMode });
        render(document.getElementById("main-view"));
      };
    }

    body.querySelectorAll(".ipa-example-row").forEach(btn => {
      btn.onclick = () => window.AudioFX.speak(btn.dataset.word, { slow: slowMode });
    });
  }

  function renderWordGame(body) {
    if (!gameTargetIpa) nextWordGameRound();
    const target = gameTargetIpa;

    body.innerHTML = `
      <div class="card" style="max-width:720px; margin:0 auto; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
          <span class="tag-pill tag-phonics">🎮 音标找单词 · ${target.catTitle}</span>
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="tag-pill tag-emerald">🔥 连对：${gameStreak}</span>
            <button class="btn-block btn-ghost btn-sm" id="btn-wg-skip">🔄 换一题</button>
          </div>
        </div>

        <h2 style="margin:6px 0 6px; font-size:20px;">下面哪一个单词里藏着这个音标？</h2>
        <p style="margin:0 0 14px; font-size:13.5px; color:var(--ink-muted); font-weight:700;">
          先听目标音标发音，也可以点选项右下角小喇叭试听，选出包含该音标的单词！
        </p>

        <div class="ipa-big-stage" style="max-width:340px; margin:0 auto 18px; padding:16px;">
          <div class="ipa-big-symbol" style="font-size:44px;">/${target.symbol}/</div>
          <div style="font-size:12.5px; font-weight:800; color:var(--ink-muted); margin-top:4px;">
            提示常见字母：<strong style="color:var(--lego-blue);">${target.letters}</strong>
          </div>
          <div style="display:flex; justify-content:center; gap:8px; margin-top:12px;">
            <button class="btn-block btn-blue btn-sm" id="btn-wg-play">🔊 听这个音标</button>
            <button class="btn-block btn-ghost btn-sm" id="btn-wg-slow">🐢 慢速听</button>
          </div>
        </div>

        <div class="options-grid" style="text-align:left;">
          ${gameOptions.map(opt => {
            let border = "var(--border-soft)";
            let bg = "#fff";
            if (gameAnswered) {
              if (opt.isCorrect) {
                border = "#16a34a";
                bg = "#ecfdf3";
              } else if (opt.en === gamePickedEn) {
                border = "#dc2626";
                bg = "#fef2f2";
              }
            }
            return `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:14px 16px; border-radius:14px; border:2px solid ${border}; background:${bg}; transition:transform 0.12s ease;">
                <button class="wg-opt-pick" data-word="${opt.en}" style="flex:1; text-align:left; min-width:0;">
                  <div style="display:flex; align-items:center; gap:7px; flex-wrap:wrap;">
                    <strong style="font-size:19px; color:var(--ink);">${opt.en}</strong>
                    <span class="pos-badge">${opt.pos || "n."}</span>
                    ${gameAnswered ? `<span class="ipa-badge" style="font-size:12px; padding:1px 6px;">${opt.ipa}</span>` : ""}
                  </div>
                  <div style="font-size:13px; font-weight:700; color:var(--ink-muted); margin-top:4px;">${opt.zh}</div>
                </button>
                <button class="btn-block btn-ghost btn-sm wg-opt-speak" data-speak="${opt.en}" title="听单词美音">🔊</button>
              </div>
            `;
          }).join("")}
        </div>

        <div id="wg-fb" style="min-height:38px; margin-top:16px; font-weight:800; font-size:14.5px;">
          ${gameFeedback}
        </div>

        ${gameAnswered ? `
          <div style="margin-top:10px;">
            <button class="btn-block btn-blue" id="btn-wg-next">下一题 →</button>
          </div>
        ` : ""}
      </div>
    `;

    if (!gameAnswered) {
      window.AudioFX.playIpa(target.file, { slow: slowMode });
    }

    body.querySelector("#btn-wg-play").onclick = () => window.AudioFX.playIpa(target.file, { slow: false });
    body.querySelector("#btn-wg-slow").onclick = () => window.AudioFX.playIpa(target.file, { slow: true });
    body.querySelector("#btn-wg-skip").onclick = () => {
      window.AudioFX.playSnap();
      nextWordGameRound();
      renderWordGame(body);
    };

    body.querySelectorAll(".wg-opt-speak").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        window.AudioFX.speak(btn.dataset.speak, { slow: slowMode });
      };
    });

    const nextBtn = body.querySelector("#btn-wg-next");
    if (nextBtn) {
      nextBtn.onclick = () => {
        window.AudioFX.playSnap();
        nextWordGameRound();
        renderWordGame(body);
      };
    }

    body.querySelectorAll(".wg-opt-pick").forEach(btn => {
      btn.onclick = () => {
        if (gameAnswered) return;
        const picked = gameOptions.find(o => o.en === btn.dataset.word);
        if (!picked) return;
        gameAnswered = true;
        gamePickedEn = picked.en;
        if (picked.isCorrect) {
          gameStreak++;
          window.AudioFX.playCraft();
          if (window.BlockFX) window.BlockFX.burst(btn, "emerald", 14);
          window.AudioFX.speak(picked.en, { slow: false });
          window.Store.recordPhonicsMastered(target.id);
          window.Store.addReward(15, 5, `🎮 找对 /${target.symbol}/ 对应词 ${picked.en}！`);
          gameFeedback = `<span style="color:#15803d;">✅ 太棒了！<strong>${picked.en}</strong> (${picked.ipa}) 里正藏着音标 /${target.symbol}/！</span>`;
        } else {
          gameStreak = 0;
          window.AudioFX.playError();
          window.AudioFX.speak(gameCorrectWord.en, { slow: true });
          gameFeedback = `<span style="color:#dc2626;">再仔细听听！正确答案是 <strong>${gameCorrectWord.en}</strong> (${gameCorrectWord.ipa} · ${gameCorrectWord.zh})，你选的 ${picked.en} 读 ${picked.ipa}。</span>`;
        }
        renderWordGame(body);
      };
    });
  }

  return { render };
})();
