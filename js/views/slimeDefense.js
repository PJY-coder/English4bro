// Slime Defense View (错题史莱姆防卫战：自动艾宾浩斯错题复习 + 自由巡逻模式)
window.Views = window.Views || {};

window.Views.slime = (function () {
  let patrolWord = null;
  let slimeHurt = false;
  let feedback = "";

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickTarget(state) {
    if (state.errorSlimes.length > 0) {
      return { mode: "error", item: state.errorSlimes[0] };
    }
    if (patrolWord) {
      return { mode: "patrol", item: patrolWord };
    }
    return null;
  }

  function buildOptions(target) {
    const allWords = window.Store.getAllWords();
    if (target.type === "sentence") {
      const allSentences = window.PEP_DATA.biomes.flatMap(b => b.sentences || [])
        .concat(window.NCE1_DATA.lessons.flatMap(l => l.sentences || []));
      const wrongs = shuffle(allSentences.filter(s => s.zh !== target.zh)).slice(0, 3).map(s => s.zh);
      return shuffle([target.zh].concat(wrongs));
    }
    const wrongs = shuffle(allWords.filter(w => w.zh !== target.zh)).slice(0, 3).map(w => w.zh);
    return shuffle([target.zh].concat(wrongs));
  }

  function render(container) {
    const state = window.Store.get();
    const targetInfo = pickTarget(state);

    if (!targetInfo) {
      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">👾 史莱姆防卫战 · 错题清剿基地</h1>
            <p class="view-subtitle">平时在工作台和乐高拼句里做错的词，会变成史莱姆来偷袭基地！打败它们就能彻底记住！</p>
          </div>
        </div>

        <div class="battle-arena">
          <div style="font-size:60px; margin-bottom:10px;">🛡️✨</div>
          <h2 style="margin:0 0 8px; font-size:26px; color:#14532d;">基地超级安全！目前没有错题史莱姆！</h2>
          <p style="font-size:15px; font-weight:700; color:#166534; max-width:520px; margin:0 auto 20px;">
            真厉害！你也可以开启「自由巡逻挑战」，随机抽取课本和新概念词汇练听力，继续赚绿宝石！
          </p>
          <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
            <button class="btn-block btn-grass btn-lg" id="btn-start-patrol">⚔️ 开启随机巡逻挑战 (+3💎/题)</button>
            <button class="btn-block btn-blue btn-lg" id="btn-slime-back-home">🗺️ 回地图继续闯关</button>
          </div>
        </div>
      `;

      container.querySelector("#btn-start-patrol").onclick = () => {
        const all = window.Store.getAllWords();
        patrolWord = Object.assign({ type: "word" }, all[Math.floor(Math.random() * all.length)]);
        feedback = "";
        slimeHurt = false;
        window.AudioFX.playSnap();
        render(container);
      };
      container.querySelector("#btn-slime-back-home").onclick = () => window.App.navigate("home");
      return;
    }

    const { mode, item } = targetInfo;
    const options = buildOptions(item);

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">👾 史莱姆防卫战 · ${mode === "error" ? `剩余 ${state.errorSlimes.length} 只错题怪` : "自由巡逻练习"}</h1>
          <p class="view-subtitle">听发音、看英文，选出正确中文发射乐高炮台消灭史莱姆！</p>
        </div>
        ${mode === "patrol" ? `<button class="btn-block btn-ghost btn-sm" id="btn-exit-patrol">退出巡逻</button>` : ""}
      </div>

      <div class="battle-arena">
        <div class="slime-stage">
          <div>
            ${window.Art.minifig("hero", 86)}
            <div style="font-weight:900; font-size:14px; color:#14532d; margin-top:6px;">🧱 乐高守卫者</div>
          </div>

          <div style="background:rgba(255,255,255,0.92); padding:18px 26px; border-radius:18px; border:3px solid #16a34a; min-width:260px;">
            <span class="tag-pill ${mode === "error" ? "tag-nce" : "tag-pep"}">${mode === "error" ? "🚨 错题复活怪" : "⚔️ 巡逻目标"}</span>
            <div style="font-size:30px; font-weight:900; margin:10px 0 4px; color:var(--ink); display:flex; align-items:center; justify-content:center; gap:8px; flex-wrap:wrap;">
              <span>${item.en}</span>
              ${item.pos ? `<span class="pos-badge" style="font-size:13px;">${item.pos}</span>` : ""}
            </div>
            ${item.ipa ? `<div style="margin-bottom:10px;"><span class="ipa-badge">${item.ipa}</span></div>` : ""}
            <button class="btn-block btn-yellow btn-sm" id="btn-slime-speak">🔊 听发音</button>
            <button class="btn-block btn-ghost btn-sm" id="btn-slime-slow" style="margin-left:6px;">🐢 慢速</button>
          </div>

          <div class="${slimeHurt ? "anim-shake" : "anim-bob"}">
            ${window.Art.slime(92, slimeHurt)}
            <div style="font-weight:900; font-size:14px; color:#14532d; margin-top:4px;">${slimeHurt ? "💥 遭到重击！" : "👾 错题史莱姆"}</div>
          </div>
        </div>

        <div class="options-grid">
          ${options.map(opt => `
            <button class="btn-block btn-blue btn-lg slime-opt" data-opt="${opt}">${opt}</button>
          `).join("")}
        </div>

        <div id="slime-fb" style="min-height:32px; margin-top:16px; font-size:16px; font-weight:900; color:#14532d;">
          ${feedback}
        </div>
      </div>
    `;

    window.AudioFX.speak(item.en);

    container.querySelector("#btn-slime-speak").onclick = () => window.AudioFX.speak(item.en);
    container.querySelector("#btn-slime-slow").onclick = () => window.AudioFX.speak(item.en, { slow: true });

    const exitBtn = container.querySelector("#btn-exit-patrol");
    if (exitBtn) {
      exitBtn.onclick = () => {
        patrolWord = null;
        render(container);
      };
    }

    container.querySelectorAll(".slime-opt").forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.opt === item.zh) {
          slimeHurt = true;
          window.AudioFX.playCraft();
          if (window.BlockFX) window.BlockFX.burst(btn, "slime", 16);
          feedback = `💥 完美命中！${item.en} = ${item.zh}`;
          render(container);
          setTimeout(() => {
            slimeHurt = false;
            feedback = "";
            if (mode === "error") {
              window.Store.defeatSlime(item.id);
            } else {
              window.Store.addReward(10, 3, "⚔️ 巡逻命中！");
              const all = window.Store.getAllWords();
              patrolWord = Object.assign({ type: "word" }, all[Math.floor(Math.random() * all.length)]);
            }
            render(container);
          }, 750);
        } else {
          window.AudioFX.playError();
          feedback = `差一点！再听一遍 ${item.en} 的发音想想看～`;
          container.querySelector("#slime-fb").textContent = feedback;
          window.AudioFX.speak(item.en, { slow: true });
        }
      };
    });
  }

  return { render };
})();
