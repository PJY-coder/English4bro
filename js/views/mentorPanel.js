// Sister Dashboard View (姐姐看板：学情雷达、薄弱词追踪、奖励自定义)
window.Views = window.Views || {};

window.Views.mentor = (function () {
  let unlocked = false;
  let selectedTrackId = null;

  function render(container) {
    const state = window.Store.get();

    if (!unlocked) {
      container.innerHTML = `
        <div class="card" style="max-width:440px; margin:40px auto; text-align:center;">
          <div style="font-size:46px; margin-bottom:8px;">🛡️</div>
          <h2 style="margin:0 0 6px;">姐姐看板</h2>
          <p style="font-size:14px; color:var(--ink-muted); font-weight:700; margin:0 0 18px;">
            输入密码查看弟弟的英语薄弱点、调整每日目标并管理现实奖励（默认密码：<code>1234</code>）
          </p>
          <input type="password" class="input-field" id="mentor-pin-input" placeholder="输入密码（默认 1234）" style="text-align:center; font-size:18px; letter-spacing:4px; margin-bottom:14px;" />
          <button class="btn-block btn-blue" style="width:100%;" id="btn-unlock-mentor">解锁姐姐看板</button>
        </div>
      `;

      const submit = () => {
        const val = container.querySelector("#mentor-pin-input").value.trim();
        if (val === (state.mentorPin || "1234")) {
          unlocked = true;
          window.AudioFX.playCraft();
          render(container);
        } else {
          window.AudioFX.playError();
          window.App.toast("密码不对哦（默认是 1234）", "error");
        }
      };

      container.querySelector("#btn-unlock-mentor").onclick = submit;
      container.querySelector("#mentor-pin-input").onkeydown = (e) => {
        if (e.key === "Enter") submit();
      };
      return;
    }

    const allWords = window.Store.getAllWords();
    const masteredWords = allWords.filter(w => state.wordStats[w.id]?.mastered).length;
    const totalPhonics = (window.PHONICS_DATA.ipaCategories || []).reduce((a, g) => a + g.items.length, 0);
    const donePhonics = (window.PHONICS_DATA.ipaCategories || [])
      .flatMap(g => g.items)
      .filter(it => state.phonicsDone[it.id]).length;
    const totalSentences = window.PEP_DATA.biomes.reduce((a, b) => a + (b.sentences || []).length, 0) +
      window.NCE1_DATA.lessons.reduce((a, l) => a + (l.sentences || []).length, 0);
    const doneSentences = Object.keys(state.sentenceDone).length;
    const doneNce = Object.keys(state.nceDone).length;

    const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

    // Weak words: either in errorSlimes or accuracy < 75%
    const weakWords = allWords.filter(w => {
      const st = state.wordStats[w.id];
      const inSlime = state.errorSlimes.some(s => s.id === w.id);
      if (inSlime) return true;
      if (st && st.attempts >= 2 && (st.correct / st.attempts) < 0.75) return true;
      return false;
    });

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🛡️ 姐姐看板</h1>
          <p class="view-subtitle">实时掌握弟弟的音标、拼写、句子理解进度，定制每日目标和现实奖励驱动他坚持打卡！</p>
        </div>
        <button class="btn-block btn-ghost btn-sm" id="btn-lock-mentor">🔒 退出并锁定看板</button>
      </div>

      <!-- Cross-Device WeChat Sync Card (No Cloud Required!) -->
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
          <div>
            <h3 style="margin:0 0 4px;">🔄 异地微信同步（免云端查看进度 & 远程改计划）</h3>
            <p style="margin:0; font-size:13px; color:var(--ink-muted); font-weight:600;">
              弟弟在首页点「📤 同步进度」发微信给你，粘贴到左侧即可查看他最新学情；你改完下方目标或奖励后，点右侧复制计划码发回给他即可生效。
            </p>
          </div>
        </div>
        <div style="display:grid; grid-template-columns:1.25fr 1fr; gap:14px; align-items:start;">
          <div style="background:#f8fafc; border:1.5px solid var(--border-soft); border-radius:12px; padding:12px;">
            <div style="font-size:13px; font-weight:900; margin-bottom:6px;">📥 第一步：导入弟弟微信发来的战报</div>
            <textarea class="input-field" id="mentor-import-progress" rows="3" placeholder="把弟弟发来的【方块英语战报】整段粘贴到这里..." style="font-size:12.5px; background:#fff;"></textarea>
            <button class="btn-block btn-blue btn-sm" id="btn-mentor-load-progress" style="margin-top:8px;">📥 加载弟弟最新进度</button>
          </div>
          <div style="background:#f8fafc; border:1.5px solid var(--border-soft); border-radius:12px; padding:12px;">
            <div style="font-size:13px; font-weight:900; margin-bottom:6px;">📤 第二步：把改好的计划/奖励发回给弟弟</div>
            <p style="margin:0 0 10px; font-size:12.5px; color:var(--ink-muted); font-weight:600; line-height:1.5;">
              修改完下方的每日目标、自定义奖励或点击「确认兑现」后，点下方按钮一键复制计划码发给弟弟导入（不会覆盖他正在学的进度）。
            </p>
            <button class="btn-block btn-ghost btn-sm" id="btn-mentor-copy-plan" style="width:100%;">📋 复制新计划发给弟弟</button>
          </div>
        </div>
      </div>

      <div class="mentor-grid">
        <!-- Card 1: Ability Radar -->
        <div class="card">
          <h3 style="margin:0 0 14px;">📊 四维能力掌握度</h3>
          ${renderBar("🔊 音标与自然拼读（矿洞）", donePhonics, totalPhonics, "#f59e0b")}
          ${renderBar("⚒️ 单词拼写合成（PEP + 新概念）", masteredWords, allWords.length, "#55b83b")}
          ${renderBar("🧱 乐高句型语序理解", doneSentences, totalSentences, "#2563eb")}
          ${renderBar("🎭 新概念第1册情景剧场", doneNce, window.NCE1_DATA.lessons.length, "#8b5cf6")}

          <div style="margin-top:14px; padding:12px; background:#f8fafc; border-radius:12px; font-size:13px; font-weight:700; color:var(--ink-muted);">
            今日打卡：合词 ${state.daily.wordsCrafted}/${state.dailyGoalWords} · 拼句 ${state.daily.sentencesBuilt}/${state.dailyGoalSentences} · 剧情/复习 ${state.daily.nceOrSlimeDone}/1
          </div>
        </div>

        <!-- Card 2: Weak Spots -->
        <div class="card">
          <h3 style="margin:0 0 10px;">🎯 当前薄弱词 & 错题追踪</h3>
          <p style="margin:0 0 12px; font-size:13px; color:var(--ink-muted); font-weight:600;">
            答错过的词会自动进入「史莱姆防卫战」提醒他复习：
          </p>
          ${weakWords.length === 0
            ? `<div style="padding:18px; background:#f0fdf4; border-radius:12px; color:#166534; font-weight:800; text-align:center;">🎉 目前没有积压的薄弱错题！</div>`
            : `<div style="display:flex; flex-direction:column; gap:8px;">
                ${weakWords.slice(0, 8).map(w => `
                  <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; background:#fef2f2; border:1.5px solid #fecaca; border-radius:10px;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <strong style="color:#991b1b;">${w.en}</strong>
                      ${w.pos ? `<span class="pos-badge" style="font-size:10.5px; padding:0 5px;">${w.pos}</span>` : ""}
                      <span style="font-size:12px; color:#64748b;">${w.ipa} · ${w.zh}</span>
                    </div>
                    <span class="tag-pill tag-nce" style="font-size:11px;">${w.source}</span>
                  </div>
                `).join("")}
              </div>`
          }
          <div style="margin-top:14px;">
            <button class="btn-block btn-grass btn-sm" id="mentor-go-slime">👾 带他去消灭错题史莱姆</button>
          </div>
        </div>

        <!-- Card 3: Daily Plan & Profile Settings -->
        <div class="card">
          <h3 style="margin:0 0 14px;">⚙️ 每日学习目标设置</h3>
          <div style="display:flex; flex-direction:column; gap:12px;">
            <label style="font-size:13px; font-weight:800;">
              弟弟的勇者昵称：
              <input class="input-field" id="set-hero-name" value="${state.heroName}" style="margin-top:5px;" />
            </label>
            <label style="font-size:13px; font-weight:800;">
              每日工作台合词目标（建议基础弱先设 4~5 个）：
              <input type="number" min="2" max="15" class="input-field" id="set-goal-words" value="${state.dailyGoalWords}" style="margin-top:5px;" />
            </label>
            <label style="font-size:13px; font-weight:800;">
              每日乐高拼句目标（建议 2~4 句）：
              <input type="number" min="1" max="10" class="input-field" id="set-goal-sentences" value="${state.dailyGoalSentences}" style="margin-top:5px;" />
            </label>
            <button class="btn-block btn-blue" id="btn-save-plan">💾 保存学习计划</button>
          </div>
        </div>

        <!-- Card 4: Real-world Emerald Rewards & Approvals -->
        <div class="card">
          <h3 style="margin:0 0 12px;">🎁 自定义现实奖励商店</h3>
          <div style="margin-bottom:12px;">
            ${state.realRewards.map(r => `
              <div class="reward-ticket">
                <span style="font-weight:800; font-size:13.5px;">${r.icon || "🎁"} ${r.title} (${r.cost}💎)</span>
                <button class="btn-block btn-ghost btn-sm btn-del-reward" data-rid="${r.id}">删除</button>
              </div>
            `).join("")}
          </div>

          <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:14px;">
            <input class="input-field" id="new-rew-title" placeholder="新增奖励，如：周末买盒小乐高" />
            <div style="display:flex; gap:8px; align-items:center;">
              <input type="number" class="input-field" id="new-rew-cost" placeholder="绿宝石" value="50" style="width:92px;" />
              <span style="font-size:13px; font-weight:800; color:var(--ink-muted); white-space:nowrap;">💎 绿宝石</span>
              <button class="btn-block btn-emerald btn-sm" id="btn-add-reward" style="margin-left:auto;">➕ 添加奖励</button>
            </div>
          </div>

          ${state.redemptions.length ? `
            <div style="border-top:2px solid var(--border-soft); padding-top:12px;">
              <strong style="font-size:14px;">🎟️ 弟弟的兑换申请（点击确认兑现）</strong>
              <div style="margin-top:8px; display:flex; flex-direction:column; gap:8px;">
                ${state.redemptions.map(red => `
                  <div style="display:flex; justify-content:space-between; align-items:center; background:#f8fafc; padding:8px 12px; border-radius:10px; font-size:13px; font-weight:800;">
                    <span>${red.icon} ${red.title}（${red.date}）</span>
                    ${red.status === "pending"
                      ? `<button class="btn-block btn-emerald btn-sm btn-approve-red" data-redid="${red.id}">✅ 确认兑现</button>`
                      : `<span style="color:#059669;">已兑现</span>`
                    }
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}
        </div>
      </div>

      <!-- Card 5: Original PEP / NCE1 MP3 Importer (Dropdown + Replace) -->
      ${(() => {
        const lessons = window.NCE1_DATA.lessons || [];
        const stages = window.NCE1_DATA.stages || [{ id: 1, label: "第1卷 · L1-24" }];
        if (!selectedTrackId || !lessons.some(l => l.id === selectedTrackId)) {
          selectedTrackId = lessons[0] ? lessons[0].id : "nce-1";
        }
        const activeMeta = window.OriginalAudio && window.OriginalAudio.getMeta(selectedTrackId);
        const boundCount = lessons.filter(l => window.OriginalAudio && window.OriginalAudio.getMeta(l.id)).length;
        return `
          <div class="card" style="margin-top:18px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
              <div>
                <h3 style="margin:0 0 6px;">📀 原版课本 / 新概念原版录音管理</h3>
                <p style="margin:0; font-size:13px; color:var(--ink-muted); font-weight:700;">
                  全站已内置离线演播级纯正美音。如电脑里有官方《新概念英语第 1 册》原版 MP3，下拉选择对应课次后点击右侧替换即可离线永久保存。
                </p>
              </div>
              <span class="tag-pill tag-nce">已替换原版：${boundCount} / ${lessons.length} 组</span>
            </div>

            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:14px; border-radius:14px; background:#f8fafc; border:1.5px solid var(--border-soft);">
              <select class="input-field" id="mentor-mp3-select" style="flex:1; min-width:260px; background:#fff; cursor:pointer;">
                ${stages.map(st => {
                  const groupLessons = lessons.filter(l => (window.NCE1_DATA.getStage ? window.NCE1_DATA.getStage(l) : 1) === st.id);
                  if (!groupLessons.length) return "";
                  return `
                    <optgroup label="📚 ${st.label}">
                      ${groupLessons.map(l => {
                        const m = window.OriginalAudio && window.OriginalAudio.getMeta(l.id);
                        return `<option value="${l.id}" ${l.id === selectedTrackId ? "selected" : ""}>${l.code} · ${l.title}${m ? "（✅ 已替换原版）" : ""}</option>`;
                      }).join("")}
                    </optgroup>
                  `;
                }).join("")}
              </select>

              <button class="btn-block btn-blue btn-sm" id="btn-mentor-replace-mp3">📀 替换原版 MP3</button>
              ${activeMeta ? `<button class="btn-block btn-ghost btn-sm" id="btn-mentor-del-mp3">恢复默认</button>` : ""}
            </div>

            <div style="margin-top:8px; font-size:12.5px; font-weight:700; color:${activeMeta ? "#059669" : "var(--ink-muted)"};">
              ${activeMeta ? `✅ 当前课次已绑定原版文件：${activeMeta.name}` : "当前课次使用：内置多角色纯正美音演播版"}
            </div>
            <input type="file" id="mentor-mp3-input" accept="audio/*" style="display:none;" />
          </div>
        `;
      })()}

      <div style="margin-top:22px; text-align:right;">
        <button class="btn-block btn-ghost btn-sm" id="btn-reset-all" style="color:#dc2626;">⚠️ 重置所有学习记录（慎点）</button>
      </div>
    `;

    function renderBar(label, cur, total, color) {
      const p = pct(cur, total);
      return `
        <div class="radar-row">
          <div class="radar-label">
            <span>${label}</span>
            <span>${cur}/${total} (${p}%)</span>
          </div>
          <div class="progress-track" style="height:11px;">
            <div class="progress-fill" style="width:${p}%; background:${color};"></div>
          </div>
        </div>
      `;
    }

    container.querySelector("#btn-lock-mentor").onclick = () => {
      unlocked = false;
      window.App.navigate("home");
    };

    const loadProgBtn = container.querySelector("#btn-mentor-load-progress");
    if (loadProgBtn) {
      loadProgBtn.onclick = () => {
        const raw = container.querySelector("#mentor-import-progress").value;
        const res = window.Store.importProgressCode(raw);
        if (res.ok) {
          window.AudioFX.playFanfare();
          window.App.toast(`✅ 已加载 ${res.heroName} 的最新学习进度（${res.date}）！`);
          render(container);
        } else {
          window.AudioFX.playError();
          window.App.toast(res.error, "error");
        }
      };
    }

    const copyPlanBtn = container.querySelector("#btn-mentor-copy-plan");
    if (copyPlanBtn) {
      copyPlanBtn.onclick = async () => {
        const planText = window.Store.exportMentorPlan();
        try {
          await navigator.clipboard.writeText(planText);
          window.AudioFX.playCraft();
          window.App.toast("✅ 新计划码已复制！直接发微信给弟弟粘贴导入即可");
        } catch (e) {
          window.App.openModal(`
            <div class="modal-header">
              <h3>📋 复制新计划发给弟弟</h3>
              <button class="modal-close" id="mp-plan-close">✕</button>
            </div>
            <textarea class="input-field" rows="5" readonly style="font-size:12px; font-family:var(--font-mono);">${planText}</textarea>
          `);
          document.getElementById("mp-plan-close").onclick = window.App.closeModal;
        }
      };
    }

    container.querySelector("#mentor-go-slime").onclick = () => window.App.navigate("slime");

    container.querySelector("#btn-save-plan").onclick = () => {
      state.heroName = container.querySelector("#set-hero-name").value.trim() || "乐高勇者";
      state.dailyGoalWords = Math.max(2, Math.min(15, Number(container.querySelector("#set-goal-words").value) || 4));
      state.dailyGoalSentences = Math.max(1, Math.min(10, Number(container.querySelector("#set-goal-sentences").value) || 2));
      window.Store.save();
      window.AudioFX.playCraft();
      window.App.toast("✅ 每日学习计划已更新！");
    };

    container.querySelector("#btn-add-reward").onclick = () => {
      const title = container.querySelector("#new-rew-title").value.trim();
      const cost = Number(container.querySelector("#new-rew-cost").value) || 30;
      if (!title) return;
      window.Store.addCustomReward(title, cost, "🎁");
      window.AudioFX.playEmerald();
      render(container);
    };

    container.querySelectorAll(".btn-del-reward").forEach(btn => {
      btn.onclick = () => {
        window.Store.removeCustomReward(btn.dataset.rid);
        render(container);
      };
    });

    container.querySelectorAll(".btn-approve-red").forEach(btn => {
      btn.onclick = () => {
        window.Store.approveRedemption(btn.dataset.redid);
        window.AudioFX.playFanfare();
        window.App.toast("✅ 已确认兑现奖励券！");
        render(container);
      };
    });

    container.querySelector("#btn-reset-all").onclick = () => {
      if (window.confirm("确定要清空所有进度、绿宝石和基地记录吗？此操作无法撤销。")) {
        window.Store.resetAll();
        window.App.toast("已重置全部数据");
        render(container);
      }
    };

    // Original MP3 Dropdown & Replace handlers
    const mp3Select = container.querySelector("#mentor-mp3-select");
    const mp3Input = container.querySelector("#mentor-mp3-input");
    const replaceBtn = container.querySelector("#btn-mentor-replace-mp3");
    const delBtn = container.querySelector("#btn-mentor-del-mp3");

    if (mp3Select) {
      mp3Select.onchange = () => {
        selectedTrackId = mp3Select.value;
        render(container);
      };
    }
    if (replaceBtn && mp3Input) {
      replaceBtn.onclick = () => mp3Input.click();
    }
    if (mp3Input) {
      mp3Input.onchange = async () => {
        const file = mp3Input.files && mp3Input.files[0];
        if (!file || !selectedTrackId) return;
        try {
          await window.OriginalAudio.saveTrack(selectedTrackId, file);
          window.AudioFX.playCraft();
          window.App.toast(`📀 原版录音已替换绑定：${file.name}`);
          render(container);
        } catch (e) {
          window.App.toast("导入失败，请选择有效的音频文件", "error");
        }
      };
    }
    if (delBtn) {
      delBtn.onclick = async () => {
        await window.OriginalAudio.removeTrack(selectedTrackId);
        window.App.toast("已移除原版录音，恢复内置多角色美音");
        render(container);
      };
    }
  }

  return { render };
})();
