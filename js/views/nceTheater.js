// New Concept English Book 1 LEGO Theater (新概念乐高剧场：漫画点读 + X光拆句 + 配音)
window.Views = window.Views || {};

window.Views.nce = (function () {
  let currentLessonId = "nce-1";
  let activeStage = 1;
  let showXray = true;
  let showGrammar = true;
  let slowMode = false;
  let speakingLineIdx = -1;
  let dubFeedback = {}; // lineIdx -> message

  const avatarToVoice = {
    steve: "guy",
    alex: "aria",
    villager: "christopher"
  };

  function render(container, params) {
    if (params && params.unitId && window.NCE1_DATA.lessons.some(l => l.id === params.unitId)) {
      currentLessonId = params.unitId;
      dubFeedback = {};
      const picked = window.NCE1_DATA.lessons.find(l => l.id === currentLessonId);
      if (picked && window.NCE1_DATA.getStage) activeStage = window.NCE1_DATA.getStage(picked);
    }
    const lessons = window.NCE1_DATA.lessons;
    const lesson = lessons.find(l => l.id === currentLessonId) || lessons[0];
    const stages = window.NCE1_DATA.stages || [{ id: 1, label: "第1卷 · L1-24", short: "L1-24" }];
    const stageLessons = lessons.filter(l => (window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(l) : 1) === activeStage);
    const state = window.Store.get();
    const isDone = Boolean(state.nceDone[lesson.id]);
    const origMeta = window.OriginalAudio && window.OriginalAudio.getMeta(lesson.id);
    const origUrl = window.OriginalAudio && window.OriginalAudio.getUrl(lesson.id);

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🎭 新概念乐高剧场 · Book 1 情景对话</h1>
          <p class="view-subtitle">点人仔对话听标准英语，打开“X光拆句”一眼看懂每句话怎么拼出来的，还能开口配音！</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn-block ${showXray ? "btn-yellow" : "btn-ghost"} btn-sm" id="nce-toggle-xray">
            🔍 X光拆句：${showXray ? "开" : "关"}
          </button>
          <button class="btn-block ${showGrammar ? "btn-emerald" : "btn-ghost"} btn-sm" id="nce-toggle-grammar">
            📘 语法详解：${showGrammar ? "开" : "关"}
          </button>
          <button class="btn-block ${slowMode ? "btn-blue" : "btn-ghost"} btn-sm" id="nce-toggle-slow">
            🐢 慢速跟读：${slowMode ? "开" : "关"}
          </button>
        </div>
      </div>

      <div class="unit-selector-bar" style="margin-bottom:14px;">
        ${stages.map(st => {
          const stLessons = lessons.filter(l => (window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(l) : 1) === st.id);
          const stDone = stLessons.filter(l => state.nceDone[l.id]).length;
          return `
            <button class="tab-chip ${st.id === activeStage ? "active" : ""}" data-nce-stage="${st.id}" title="${st.desc || ""}">
              📚 ${st.label} (${stDone}/${stLessons.length})
            </button>
          `;
        }).join("")}
      </div>

      <div class="nce-layout">
        <!-- Left Lesson List -->
        <div class="nce-lesson-list">
          ${stageLessons.map(l => {
            const done = Boolean(state.nceDone[l.id]);
            return `
              <button class="nce-lesson-btn ${l.id === lesson.id ? "active" : ""}" data-nce-id="${l.id}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong style="font-size:14px; color:var(--lego-purple-dark);">${l.code}</strong>
                  <span>${done ? "✅" : "🎬"}</span>
                </div>
                <div style="font-size:14.5px; font-weight:900; color:var(--ink);">${l.title}</div>
                <div style="font-size:12px; color:var(--ink-muted); font-weight:700;">${l.grammarTitle}</div>
              </button>
            `;
          }).join("")}
        </div>

        <!-- Right Comic Stage -->
        <div class="comic-stage">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
            <div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
                <span class="tag-pill tag-nce">${lesson.code}</span>
                <span class="tag-pill tag-pep">🔗 ${lesson.pepBridge}</span>
              </div>
              <h2 style="margin:0; font-size:22px;">${lesson.title}</h2>
              <p style="margin:5px 0 0; font-size:14px; color:var(--ink-muted); font-weight:700;">📖 剧情背景：${lesson.sceneDesc}</p>
            </div>
            <button class="btn-block btn-purple" id="btn-play-all">▶️ 多角色纯正美音连播</button>
          </div>

          <!-- Original Recording Bar -->
          <div style="background:#f5f3ff; border:2px solid #ddd6fe; border-radius:14px; padding:12px 14px; margin-bottom:16px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
            ${origUrl ? `
              <div style="display:flex; align-items:center; gap:10px; flex:1; min-width:260px; flex-wrap:wrap;">
                <span class="tag-pill tag-emerald">📀 已绑定新概念原版录音</span>
                <strong style="font-size:13px; color:#4c1d95;">${origMeta.name}</strong>
                <audio id="nce-orig-player" controls src="${origUrl}" style="height:36px; flex:1; min-width:210px;"></audio>
              </div>
              <button class="btn-block btn-ghost btn-sm" id="btn-change-orig">更换原版MP3</button>
            ` : `
              <div style="font-size:13px; font-weight:800; color:#5b21b6;">
                🎧 当前已启用：<strong>多角色纯正美音演播版</strong>（男女声分角色朗读）· 如果电脑里有《新概念1》原版 MP3，也可以一键导入！
              </div>
              <button class="btn-block btn-ghost btn-sm" id="btn-import-orig">📀 导入本课原版录音 MP3</button>
            `}
            <input type="file" id="nce-orig-file-input" accept="audio/*" style="display:none;" />
          </div>

          <!-- Teacher's Book Lesson Grammar Overview -->
          ${showGrammar && lesson.teacherSummary ? `
            <div class="nce-teacher-banner">
              <strong>📘 语法详解 · 本课语法总纲</strong>
              <p>${lesson.teacherSummary}</p>
            </div>
          ` : ""}

          <!-- Dialogue Bubbles -->
          <div id="nce-dialogue-list">
            ${lesson.dialogue.map((line, idx) => `
              <div class="comic-line ${line.side === "right" ? "right" : ""} ${speakingLineIdx === idx ? "speaking" : ""}" data-line-idx="${idx}">
                <div class="minifig-badge">
                  ${window.Art.minifig(line.avatar, 54)}
                  <span class="minifig-name">${line.speaker}</span>
                </div>
                <div class="bubble-content">
                  <p class="bubble-en">${line.en}</p>
                  <p class="bubble-zh">${line.zh}</p>

                  ${showXray && line.xray ? `
                    <div class="xray-bar">
                      ${line.xray.map(x => `
                        <button class="lego-brick lego-${x.color}" style="padding:5px 10px; margin-top:6px;" data-speak-part="${x.en}" data-voice="${avatarToVoice[line.avatar] || "jenny"}">
                          <span class="brick-en" style="font-size:14px;">${x.en}</span>
                          <span class="brick-zh" style="font-size:10.5px;">${x.zh}</span>
                        </button>
                      `).join("")}
                    </div>
                  ` : ""}

                  <div class="bubble-controls">
                    <button class="btn-block btn-yellow btn-sm btn-speak-line" data-idx="${idx}">🔊 听这句</button>
                    <button class="btn-block btn-ghost btn-sm btn-dub-line" data-idx="${idx}">🎙️ 我来配音跟读</button>
                  </div>
                  ${dubFeedback[idx] ? `<div style="margin-top:6px; font-size:13px; font-weight:800; color:#059669;">${dubFeedback[idx]}</div>` : ""}

                  ${showGrammar && line.grammar ? `
                    <div class="nce-grammar-box">
                      <div class="nce-grammar-head">
                        <span class="tag-pill tag-emerald" style="font-size:11px;">📘 语法详解</span>
                        <strong>${line.grammar.point}</strong>
                      </div>
                      <p class="nce-grammar-rule">${line.grammar.rule}</p>
                      ${line.grammar.pattern ? `
                        <div class="nce-grammar-pattern">
                          <span>✨ 举一反三：<strong>${line.grammar.pattern}</strong></span>
                          <button class="btn-block btn-ghost btn-sm btn-speak-pattern" data-pattern="${line.grammar.pattern}">🔊 听例句</button>
                        </div>
                      ` : ""}
                    </div>
                  ` : ""}
                </div>
              </div>
            `).join("")}
          </div>

          <!-- Lesson Core Vocabulary Strip -->
          <div style="background:#f8fafc; border:2px solid var(--border-soft); border-radius:16px; padding:14px; margin-top:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
              <strong style="font-size:15px;">🎒 本课核心单词（点击听发音）：</strong>
              <div style="display:flex; gap:8px;">
                <button class="btn-block btn-grass btn-sm" id="nce-go-craft">⚒️ 去工作台合成本课词</button>
                <button class="btn-block btn-blue btn-sm" id="nce-go-lego">🧱 去拼本课乐高句</button>
              </div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              ${lesson.words.map(w => `
                <button class="example-word-btn nce-word-pill" data-word="${w.en}" style="display:inline-flex; align-items:center; gap:5px;">
                  <strong>${w.en}</strong>
                  ${w.pos ? `<span class="pos-badge" style="font-size:10.5px; padding:0 5px;">${w.pos}</span>` : ""}
                  <span style="color:#64748b;">${w.ipa}</span> · ${w.zh}
                </button>
              `).join("")}
            </div>
          </div>

          <!-- Finish Lesson CTA -->
          <div style="margin-top:18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-top:14px; border-top:2px solid var(--border-soft);">
            <span style="font-size:14px; font-weight:800; color:var(--ink-muted);">
              ${isDone ? "✅ 你已经通关本集剧场啦！随时可以回来复习配音。" : "✨ 听完对话并看懂 X 光拆句，就可以领取通关绿宝石啦！"}
            </span>
            <button class="btn-block btn-emerald btn-lg" id="btn-finish-nce">
              ${isDone ? "🔁 再次复习打卡 (+5💎)" : "🏆 我听懂读会啦！通关领奖 (+10💎)"}
            </button>
          </div>
        </div>
      </div>
    `;

    bindEvents(container, lesson);
  }

  function bindEvents(container, lesson) {
    container.querySelector("#nce-toggle-xray").onclick = () => {
      showXray = !showXray;
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelector("#nce-toggle-grammar").onclick = () => {
      showGrammar = !showGrammar;
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelectorAll(".btn-speak-pattern").forEach(btn => {
      btn.onclick = () => window.AudioFX.speak(btn.dataset.pattern, { slow: slowMode });
    });

    container.querySelector("#nce-toggle-slow").onclick = () => {
      slowMode = !slowMode;
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelectorAll("[data-nce-stage]").forEach(btn => {
      btn.onclick = () => {
        activeStage = Number(btn.dataset.nceStage);
        const allLessons = window.NCE1_DATA.lessons;
        const firstInStage = allLessons.find(l => (window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(l) : 1) === activeStage);
        if (firstInStage) currentLessonId = firstInStage.id;
        speakingLineIdx = -1;
        dubFeedback = {};
        window.AudioFX.playSnap();
        render(container);
      };
    });

    container.querySelectorAll("[data-nce-id]").forEach(btn => {
      btn.onclick = () => {
        currentLessonId = btn.dataset.nceId;
        speakingLineIdx = -1;
        dubFeedback = {};
        window.AudioFX.playSnap();
        render(container);
      };
    });

    const fileInput = container.querySelector("#nce-orig-file-input");
    const importBtn = container.querySelector("#btn-import-orig") || container.querySelector("#btn-change-orig");
    if (importBtn && fileInput) {
      importBtn.onclick = () => fileInput.click();
      fileInput.onchange = async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        try {
          await window.OriginalAudio.saveTrack(lesson.id, file);
          window.AudioFX.playCraft();
          window.App.toast(`📀 已导入原版录音：${file.name}（自动永久保存）`);
          render(container);
        } catch (e) {
          window.App.toast("导入失败，请换一个 MP3/WAV 文件试试", "error");
        }
      };
    }

    const origPlayer = container.querySelector("#nce-orig-player");
    if (origPlayer) {
      origPlayer.playbackRate = slowMode ? 0.78 : 1.0;
    }

    container.querySelectorAll("[data-speak-part]").forEach(btn => {
      btn.onclick = () => {
        window.AudioFX.playSnap();
        window.AudioFX.speak(btn.dataset.speakPart, { slow: slowMode, voice: btn.dataset.voice || "jenny" });
      };
    });

    container.querySelectorAll(".nce-word-pill").forEach(btn => {
      btn.onclick = () => window.AudioFX.speak(btn.dataset.word, { slow: slowMode });
    });

    container.querySelectorAll(".btn-speak-line").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.idx);
        const curLine = lesson.dialogue[idx];
        speakingLineIdx = idx;
        render(container);
        window.AudioFX.speak(curLine.en, {
          slow: slowMode,
          voice: avatarToVoice[curLine.avatar] || "jenny",
          onEnd: () => {
            speakingLineIdx = -1;
            const el = document.querySelector(`[data-line-idx="${idx}"]`);
            if (el) el.classList.remove("speaking");
          }
        });
      };
    });

    container.querySelectorAll(".btn-dub-line").forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.idx);
        const line = lesson.dialogue[idx];
        dubFeedback[idx] = "🎙️ 正在聆听，请大声读出这句英文…";
        render(container);
        window.AudioFX.startShadowing(
          line.en,
          (res) => {
            window.AudioFX.playEmerald();
            const stars = res.score >= 70 ? "⭐⭐⭐ 超棒配音！" : res.score >= 40 ? "⭐⭐ 很勇敢，再跟读一遍更流畅！" : "⭐ 开口就是胜利！";
            dubFeedback[idx] = `${stars}（识别到：${res.heard}）`;
            window.Store.addReward(8, 2, "🎙️ 勇敢开口配音！");
            render(container);
          },
          (msg) => {
            dubFeedback[idx] = `💡 ${msg}`;
            render(container);
          }
        );
      };
    });

    container.querySelector("#btn-play-all").onclick = () => {
      let i = 0;
      function playNext() {
        if (i >= lesson.dialogue.length) {
          speakingLineIdx = -1;
          render(container);
          return;
        }
        speakingLineIdx = i;
        render(container);
        const cur = lesson.dialogue[i];
        i++;
        window.AudioFX.speak(cur.en, { slow: slowMode, voice: avatarToVoice[cur.avatar] || "jenny", onEnd: playNext });
      }
      playNext();
    };

    container.querySelector("#nce-go-craft").onclick = () => window.App.navigate("crafting", { unitId: lesson.id });
    container.querySelector("#nce-go-lego").onclick = () => window.App.navigate("lego", { unitId: lesson.id });

    container.querySelector("#btn-finish-nce").onclick = () => {
      window.AudioFX.playFanfare();
      if (window.BlockFX) window.BlockFX.burst(container.querySelector("#btn-nce-complete"), "purple", 20);
      window.Store.recordNceLessonDone(lesson.id);
      render(container);
    };
  }

  return { render };
})();
