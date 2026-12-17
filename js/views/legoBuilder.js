// LEGO Sentence Builder View (乐高拼句工坊：每单元4-5句拼装 + 互动语法机关 + 自由自己造句台)
window.Views = window.Views || {};

window.Views.lego = (function () {
  let currentUnitId = "pep-g3-warmup";
  let lastPepUnitId = "pep-g3-warmup";
  let lastNceUnitId = "nce-1";
  let sentenceIdx = 0;
  let placed = [];       // indices into tray
  let tray = [];
  let showXray = true;   // Show Chinese role hints on bricks
  let showLegend = false; // Collapsible color legend to keep workspace minimal
  let solved = false;
  let hingeFlipped = false;

  // Custom sentence maker state
  let customDraft = "";
  let customFeedback = "";
  let slotChoices = {}; // slotIdx -> chosen string

  function getPacks() {
    const pep = window.PEP_DATA.biomes.map(b => ({
      id: b.id,
      label: b.title,
      track: "pep",
      sentences: b.sentences || [],
      hinge: b.hinge
    }));
    const nce = window.NCE1_DATA.lessons.map(l => ({
      id: l.id,
      label: `${l.code} · ${l.title}`,
      track: "nce",
      stage: window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(l) : 1,
      sentences: l.sentences || (l.sentencePuzzle ? [l.sentencePuzzle] : []),
      hinge: l.hinge
    }));
    return pep.concat(nce);
  }

  function renderTrackDropdown(packs, pack) {
    const isPep = pack.track === "pep";
    const pepPacks = packs.filter(p => p.track === "pep");
    const ncePacks = packs.filter(p => p.track === "nce");
    const stages = window.NCE1_DATA.stages || [{ id: 1, label: "第1卷 · L1-24" }];

    return `
      <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:12px 16px; border-radius:16px; background:#fff; border:1.5px solid var(--border-soft); box-shadow:var(--shadow-card); margin-bottom:18px;">
        <div style="display:flex; gap:8px; flex-shrink:0;">
          <button class="btn-block ${isPep ? "btn-blue" : "btn-ghost"} btn-sm" data-lego-track="pep">📗 学校课本</button>
          <button class="btn-block ${!isPep ? "btn-blue" : "btn-ghost"} btn-sm" data-lego-track="nce">📘 新概念拓展</button>
        </div>
        <select class="input-field" id="lego-pack-select" style="flex:1; min-width:240px; background:#f8fafc; cursor:pointer;">
          ${isPep
            ? pepPacks.map(p => `<option value="${p.id}" ${p.id === pack.id ? "selected" : ""}>${p.label}（${p.sentences.length} 句）</option>`).join("")
            : stages.map(st => {
                const groupItems = ncePacks.filter(p => p.stage === st.id);
                if (!groupItems.length) return "";
                return `
                  <optgroup label="📚 ${st.label}">
                    ${groupItems.map(p => `<option value="${p.id}" ${p.id === pack.id ? "selected" : ""}>${p.label}（${p.sentences.length} 句）</option>`).join("")}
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
    if (a.length > 1 && a.every((item, idx) => item._origIdx === idx)) {
      [a[0], a[1]] = [a[1], a[0]];
    }
    return a;
  }

  function initPuzzle(sentence) {
    placed = [];
    solved = false;
    tray = shuffle(sentence.bricks.map((b, i) => Object.assign({ _origIdx: i }, b)));
  }

  function resetUnitState() {
    sentenceIdx = 0;
    hingeFlipped = false;
    tray = [];
    customDraft = "";
    customFeedback = "";
    slotChoices = {};
  }

  function render(container, params) {
    const packs = getPacks();
    if (params && params.unitId && params.unitId !== currentUnitId) {
      currentUnitId = params.unitId;
      resetUnitState();
    }
    const pack = packs.find(p => p.id === currentUnitId) || packs[0];
    if (pack.track === "pep") lastPepUnitId = pack.id;
    else lastNceUnitId = pack.id;
    if (sentenceIdx >= pack.sentences.length) sentenceIdx = 0;
    const sentence = pack.sentences[sentenceIdx];
    if (!tray.length || tray.length !== sentence.bricks.length || !tray.some(t => t.en === sentence.bricks[0].en)) {
      initPuzzle(sentence);
    }

    const state = window.Store.get();

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🧱 乐高积木拼句工坊 · 一眼看懂英语句子</h1>
          <p class="view-subtitle">每个单元配备 4–5 个核心句型拼装，学完下方互动语法机关后，还能亲手「自己造句」赚绿宝石！</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn-block btn-ghost btn-sm" id="btn-toggle-legend">
            🎨 颜色说明：${showLegend ? "收起" : "查看"}
          </button>
          <button class="btn-block ${showXray ? "btn-yellow" : "btn-ghost"} btn-sm" id="btn-toggle-xray">
            🔍 中文标注：${showXray ? "开" : "关"}
          </button>
        </div>
      </div>

      <!-- Collapsible Color Role Legend -->
      ${showLegend ? `
        <div class="lego-legend">
          <span class="legend-chip" style="background:var(--lego-blue-soft); color:var(--lego-blue-dark);">🟦 蓝 = 主角(谁)</span>
          <span class="legend-chip" style="background:var(--lego-red-soft); color:var(--lego-red-dark);">🟥 红 = 动作/连接(是·有·在)</span>
          <span class="legend-chip" style="background:var(--lego-green-soft); color:var(--lego-green-dark);">🟩 绿 = 物品/地点/特征</span>
          <span class="legend-chip" style="background:var(--lego-yellow-soft); color:#854d0e;">🟨 黄 = 提问魔法块</span>
          <span class="legend-chip" style="background:var(--lego-purple-soft); color:var(--lego-purple-dark);">🟪 紫 = 修饰/所属</span>
          <span class="legend-chip" style="background:var(--lego-orange-soft); color:var(--lego-orange-dark);">🟧 橙 = 否定/变化</span>
        </div>
      ` : ""}

      <!-- 2-Track Selector (学校课本 / 新概念拓展 + Dropdown) -->
      ${renderTrackDropdown(packs, pack)}

      <!-- Main Builder Card -->
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            ${pack.sentences.map((st, idx) => {
              const done = Boolean(state.sentenceDone[st.id]);
              return `
                <button class="stage-pill ${idx === sentenceIdx ? "active" : done ? "done" : ""}" data-sidx="${idx}" style="cursor:pointer;">
                  ${done ? "✅ " : ""}第 ${idx + 1} 句
                </button>
              `;
            }).join("")}
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn-block btn-yellow btn-sm" id="btn-lego-listen">🔊 听目标英文</button>
            <button class="btn-block btn-ghost btn-sm" id="btn-lego-slow">🐢 慢速听</button>
          </div>
        </div>

        <h2 style="margin:6px 0 0; font-size:23px;">目标中文：${sentence.zh}</h2>

        <!-- Green LEGO Baseplate -->
        <div class="lego-plate" id="lego-plate">
          ${placed.length === 0
            ? `<div class="lego-plate-empty">👇 点击下方彩色乐高积木，按正确英语语序拼到底板上！</div>`
            : placed.map((trayIdx, pos) => {
                const b = tray[trayIdx];
                return `
                  <button class="lego-brick lego-${b.color} anim-pop" data-unplace="${pos}" title="点击取下">
                    <span class="brick-en">${b.en}</span>
                    ${showXray ? `<span class="brick-zh">${b.zh}</span>` : ""}
                  </button>
                `;
              }).join("")
          }
        </div>

        ${solved ? `
          <div class="anim-pop" style="background:#ecfdf5; border:2px solid #34d399; border-radius:16px; padding:16px; margin-bottom:14px;">
            <div style="font-size:19px; font-weight:900; color:#065f46;">🎉 咔哒！拼装完美：${sentence.en}</div>
            <div style="font-size:14px; font-weight:700; color:#047857; margin-top:5px;">💡 语法秘籍：${sentence.tip}</div>
            <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
              <button class="btn-block btn-yellow btn-sm" id="btn-replay-solved">🔊 跟读一遍</button>
              <button class="btn-block btn-grass" id="btn-next-sentence">拼下一句 (${((sentenceIdx + 1) % pack.sentences.length) + 1}/${pack.sentences.length}) →</button>
            </div>
          </div>
        ` : `
          <div style="font-size:13px; font-weight:800; color:var(--ink-muted); margin-bottom:8px;">
            🧱 零件盒（点积木听发音并卡到底板上）：
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:12px; padding:12px; background:#f8fafc; border-radius:16px; border:2px solid var(--border-soft);">
            ${tray.map((b, idx) => `
              <button class="lego-brick lego-${b.color}" data-pick-brick="${idx}" ${placed.includes(idx) ? 'style="opacity:0.25; pointer-events:none;"' : ""}>
                <span class="brick-en">${b.en}</span>
                ${showXray ? `<span class="brick-zh">${b.zh}</span>` : ""}
              </button>
            `).join("")}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; flex-wrap:wrap; gap:10px;">
            <span style="font-size:13px; font-weight:700; color:var(--ink-muted);">💡 提示：${sentence.tip}</span>
            <div style="display:flex; gap:8px;">
              <button class="btn-block btn-ghost btn-sm" id="btn-lego-clear">🧹 拆掉重拼</button>
              <button class="btn-block btn-grass" id="btn-lego-check" ${placed.length < sentence.bricks.length ? "disabled" : ""}>✅ 检查拼装 (+6💎)</button>
            </div>
          </div>
        `}
      </div>

      <!-- Interactive LEGO Grammar Hinge + Custom Sentence Studio -->
      ${pack.hinge ? renderHinge(pack.hinge, pack, state) : ""}
    `;

    bindEvents(container, pack, sentence);
  }

  function renderHinge(hinge, pack, state) {
    const active = hingeFlipped ? hinge.stateB : hinge.stateA;
    const mp = hinge.makePrompt;
    const unitCreations = (state.mySentences || []).filter(x => x.unitId === pack.id);

    return `
      <div class="lego-hinge-box">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <span class="tag-pill tag-phonics">⚙️ 互动语法机关</span>
            <h3 style="margin:6px 0 4px; font-size:19px;">${hinge.title}</h3>
            <p style="margin:0; font-size:14px; color:#78350f; font-weight:700;">${hinge.explain}</p>
          </div>
          <button class="btn-block btn-yellow" id="btn-flip-hinge">🔄 咔哒！翻转机关看变化</button>
        </div>

        <div style="margin-top:14px; background:rgba(255,255,255,0.9); border-radius:14px; padding:14px; border:2px solid #fde68a;">
          <div style="font-size:13px; font-weight:900; color:#92400e; margin-bottom:6px;">当前状态：${active.label}</div>
          <div class="hinge-stage">
            ${active.bricks.map(b => `
              <button class="lego-brick lego-${b.color} anim-pop hinge-brick" data-speak="${b.en}">
                <span class="brick-en">${b.en}</span>
                <span class="brick-zh">${b.zh}</span>
              </button>
            `).join("")}
            <button class="btn-block btn-ghost btn-sm" id="btn-hinge-speak" style="margin-left:auto;">🔊 朗读整句</button>
          </div>
        </div>

        ${mp ? `
          <!-- Interactive Make-Your-Own-Sentence Studio -->
          <div class="custom-sentence-studio">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <div>
                <span class="tag-pill tag-emerald">✍️ 轮到你来自己造句！(+8💎)</span>
                <div style="font-size:15px; font-weight:900; color:#14532d; margin-top:6px;">${mp.goal}</div>
              </div>
            </div>

            ${mp.slots && mp.slots.length ? `
              <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:12px; padding:12px; margin-bottom:12px;">
                <div style="font-size:12.5px; font-weight:800; color:var(--ink-muted); margin-bottom:8px;">
                  🧩 不会从零写？先点选下方积木灵感块自动填入输入框，再改成你想写的词：
                </div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  ${mp.slots.map((slot, sIdx) => `
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <span style="font-size:12px; font-weight:900; color:#475569; min-width:68px;">${slot.label}：</span>
                      ${slot.options.map(opt => `
                        <button class="example-word-btn btn-slot-pick ${slotChoices[sIdx] === opt ? "slot-picked" : ""}" data-sidx="${sIdx}" data-val="${opt}">
                          ${opt}
                        </button>
                      `).join("")}
                    </div>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <input type="text" class="input-field" id="custom-sentence-input"
                placeholder="${mp.placeholder}"
                value="${customDraft.replace(/"/g, "&quot;")}"
                style="flex:1; min-width:240px; font-size:15.5px; background:#fff;" />
              <button class="btn-block btn-yellow btn-sm" id="btn-custom-speak">🔊 听我造的句</button>
              <button class="btn-block btn-grass btn-sm" id="btn-custom-submit">✅ 提交造句 (+8💎)</button>
            </div>

            ${customFeedback ? `<div style="margin-top:8px; font-size:13.5px; font-weight:800;">${customFeedback}</div>` : ""}

            ${unitCreations.length ? `
              <div style="margin-top:14px; padding-top:12px; border-top:2px dashed #bbf7d0;">
                <div style="font-size:13px; font-weight:900; color:#166534; margin-bottom:8px;">📒 本关我的造句作品墙 (${unitCreations.length} 句)：</div>
                <div style="display:flex; flex-direction:column; gap:7px;">
                  ${unitCreations.slice(0, 6).map(item => `
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 12px; background:#fff; border:1.5px solid #86efac; border-radius:11px;">
                      <span style="font-size:14.5px; font-weight:900; color:var(--ink);">🧱 ${item.text}</span>
                      <div style="display:flex; gap:6px; flex-shrink:0;">
                        <button class="btn-block btn-ghost btn-sm btn-play-mine" data-text="${item.text.replace(/"/g, "&quot;")}">🔊 朗读</button>
                        <button class="btn-block btn-ghost btn-sm btn-del-mine" data-id="${item.id}">删除</button>
                      </div>
                    </div>
                  `).join("")}
                </div>
              </div>
            ` : ""}
          </div>
        ` : ""}
      </div>
    `;
  }

  function bindEvents(container, pack, sentence) {
    const legendBtn = container.querySelector("#btn-toggle-legend");
    if (legendBtn) {
      legendBtn.onclick = () => {
        showLegend = !showLegend;
        window.AudioFX.playSnap();
        render(container);
      };
    }

    container.querySelector("#btn-toggle-xray").onclick = () => {
      showXray = !showXray;
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelectorAll("[data-lego-track]").forEach(btn => {
      btn.onclick = () => {
        const track = btn.dataset.legoTrack;
        currentUnitId = track === "pep" ? lastPepUnitId : lastNceUnitId;
        resetUnitState();
        window.AudioFX.playSnap();
        render(container);
      };
    });

    const packSelect = container.querySelector("#lego-pack-select");
    if (packSelect) {
      packSelect.onchange = () => {
        currentUnitId = packSelect.value;
        resetUnitState();
        window.AudioFX.playSnap();
        render(container);
      };
    }

    container.querySelectorAll("[data-sidx]").forEach(btn => {
      if (btn.classList.contains("btn-slot-pick")) return;
      btn.onclick = () => {
        sentenceIdx = Number(btn.dataset.sidx);
        tray = [];
        window.AudioFX.playSnap();
        render(container);
      };
    });

    container.querySelector("#btn-lego-listen").onclick = () => window.AudioFX.speak(sentence.en);
    container.querySelector("#btn-lego-slow").onclick = () => window.AudioFX.speak(sentence.en, { slow: true });

    container.querySelectorAll("[data-pick-brick]").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.pickBrick);
        if (placed.includes(idx)) return;
        placed.push(idx);
        window.AudioFX.playSnap();
        window.AudioFX.speak(tray[idx].en);
        render(container);
      };
    });

    container.querySelectorAll("[data-unplace]").forEach(btn => {
      btn.onclick = () => {
        if (solved) return;
        const pos = Number(btn.dataset.unplace);
        placed.splice(pos, 1);
        window.AudioFX.playSnap();
        render(container);
      };
    });

    const clearBtn = container.querySelector("#btn-lego-clear");
    if (clearBtn) {
      clearBtn.onclick = () => {
        placed = [];
        window.AudioFX.playSnap();
        render(container);
      };
    }

    const checkBtn = container.querySelector("#btn-lego-check");
    if (checkBtn) {
      checkBtn.onclick = () => {
        const built = placed.map(i => tray[i].en).join(" ");
        const target = sentence.bricks.map(b => b.en).join(" ");
        if (built === target) {
          solved = true;
          window.AudioFX.playCraft();
          if (window.BlockFX) window.BlockFX.burst(container.querySelector("#lego-plate"), "lego", 18);
          window.AudioFX.speak(sentence.en);
          window.Store.recordSentenceSuccess(sentence);
          window.Store.addReward(20, 6, "🧱 乐高句子拼装成功！");
          render(container);
        } else {
          window.AudioFX.playError();
          window.Store.recordSentenceMiss(sentence);
          window.App.toast("积木顺序有点小乱！听一遍英文再调整看看！", "warn");
          const plate = container.querySelector("#lego-plate");
          if (plate) {
            plate.classList.remove("anim-shake");
            void plate.offsetWidth;
            plate.classList.add("anim-shake");
          }
          window.AudioFX.speak(sentence.en, { slow: true });
        }
      };
    }

    const replayBtn = container.querySelector("#btn-replay-solved");
    if (replayBtn) replayBtn.onclick = () => window.AudioFX.speak(sentence.en);

    const nextBtn = container.querySelector("#btn-next-sentence");
    if (nextBtn) {
      nextBtn.onclick = () => {
        sentenceIdx = (sentenceIdx + 1) % pack.sentences.length;
        tray = [];
        window.AudioFX.playSnap();
        render(container);
      };
    }

    const flipBtn = container.querySelector("#btn-flip-hinge");
    if (flipBtn && pack.hinge) {
      flipBtn.onclick = () => {
        hingeFlipped = !hingeFlipped;
        window.AudioFX.playSnap();
        const active = hingeFlipped ? pack.hinge.stateB : pack.hinge.stateA;
        window.AudioFX.speak(active.full);
        render(container);
      };
    }

    const hingeSpeak = container.querySelector("#btn-hinge-speak");
    if (hingeSpeak && pack.hinge) {
      hingeSpeak.onclick = () => {
        const active = hingeFlipped ? pack.hinge.stateB : pack.hinge.stateA;
        window.AudioFX.speak(active.full);
      };
    }

    container.querySelectorAll(".hinge-brick").forEach(btn => {
      btn.onclick = () => {
        window.AudioFX.playSnap();
        window.AudioFX.speak(btn.dataset.speak);
      };
    });

    // Custom Sentence Studio bindings
    const csInput = container.querySelector("#custom-sentence-input");
    if (csInput) {
      csInput.oninput = () => {
        customDraft = csInput.value;
      };
    }

    container.querySelectorAll(".btn-slot-pick").forEach(btn => {
      btn.onclick = () => {
        const sIdx = Number(btn.dataset.sidx);
        slotChoices[sIdx] = btn.dataset.val;
        const slots = (pack.hinge && pack.hinge.makePrompt && pack.hinge.makePrompt.slots) || [];
        const parts = slots.map((s, i) => slotChoices[i] || s.options[0]);
        customDraft = parts.join(" ");
        window.AudioFX.playSnap();
        window.AudioFX.speak(btn.dataset.val);
        render(container);
      };
    });

    const csSpeak = container.querySelector("#btn-custom-speak");
    if (csSpeak && csInput) {
      csSpeak.onclick = () => {
        const val = csInput.value.trim();
        if (!val) {
          window.App.toast("先点上面的积木灵感块，或者输入一句英文吧！", "warn");
          return;
        }
        window.AudioFX.speak(val);
      };
    }

    const csSubmit = container.querySelector("#btn-custom-submit");
    if (csSubmit && csInput) {
      csSubmit.onclick = () => {
        const val = csInput.value.trim();
        const words = val.match(/[a-zA-Z']+/g) || [];
        if (words.length < 3) {
          window.AudioFX.playError();
          customFeedback = `<span style="color:#dc2626;">再多写几个词哦！一个完整的英语句子至少需要 3 个英文单词～</span>`;
          render(container);
          return;
        }
        const mp = pack.hinge && pack.hinge.makePrompt;
        const lower = val.toLowerCase();
        const hitKw = !mp || !mp.keywords || mp.keywords.some(k => lower.includes(k));
        if (!hitKw) {
          window.AudioFX.playError();
          customFeedback = `<span style="color:#d97706;">试着用上本课核心语法词（${mp.keywords.join(" / ")}）再造一句看看！</span>`;
          render(container);
          return;
        }
        // Normalize first letter uppercase
        const formatted = val.charAt(0).toUpperCase() + val.slice(1);
        window.Store.saveCustomSentence(pack.id, pack.label, formatted);
        window.AudioFX.playCraft();
        if (window.BlockFX) window.BlockFX.burst(container.querySelector("#btn-save-custom"), "lego", 14);
        window.AudioFX.speak(formatted);
        customDraft = "";
        slotChoices = {};
        customFeedback = `<span style="color:#059669;">🎉 太棒了！你亲手造出了「${formatted}」，已存入下方造句作品墙！</span>`;
        render(container);
      };
    }

    container.querySelectorAll(".btn-play-mine").forEach(btn => {
      btn.onclick = () => window.AudioFX.speak(btn.dataset.text);
    });

    container.querySelectorAll(".btn-del-mine").forEach(btn => {
      btn.onclick = () => {
        window.Store.deleteCustomSentence(btn.dataset.id);
        render(container);
      };
    });
  }

  return { render };
})();
