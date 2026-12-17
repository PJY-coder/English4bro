// Sandbox Base & Emerald Reward Shop (我的方块基地 + 现实奖励兑换店)
window.Views = window.Views || {};

window.Views.base = (function () {
  let selectedBlock = "wood";
  let eraseMode = false;
  let rightTab = "blocks"; // "blocks" | "real-rewards"
  const ROWS = 7;
  const COLS = 12;

  function render(container) {
    const state = window.Store.get();
    const blocks = window.REWARDS_DATA.blocks;
    const blockMap = {};
    blocks.forEach(b => { blockMap[b.id] = b; });

    const cellsHtml = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const key = `${r}-${c}`;
        const bid = state.baseGrid[key];
        const b = bid ? blockMap[bid] : null;
        cellsHtml.push(`
          <div class="base-cell ${b ? "filled" : ""}" data-cell="${key}"
            style="${b ? `background:${b.bg};` : ""}"
            title="${b ? b.name + "（点击替换，右键清除）" : "点击放置方块"}">
            ${b && !["grass", "wood", "stone", "lego-red", "lego-blue", "lego-yellow", "glass", "diamond", "gold"].includes(b.id) ? b.icon : ""}
          </div>
        `);
      }
    }

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🏰 我的乐高方块基地 & 绿宝石商店</h1>
          <p class="view-subtitle">用学英语赚来的钻石 💎 解锁稀有方块和乐高人仔，亲手搭建专属基地，或者兑换姐姐设定的现实奖励！</p>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <span class="tag-pill tag-emerald" style="font-size:15px; padding:7px 14px;">💎 当前绿宝石：${state.emeralds}</span>
        </div>
      </div>

      <div class="base-layout">
        <!-- Left: Interactive 12x7 Sandbox Canvas -->
        <div class="base-canvas-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn-block ${!eraseMode ? "btn-grass" : "btn-ghost"} btn-sm" id="btn-mode-build">🧱 搭建模式</button>
              <button class="btn-block ${eraseMode ? "btn-red" : "btn-ghost"} btn-sm" id="btn-mode-erase">⛏️ 拆除方块</button>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${window.REWARDS_DATA.blueprints.map(bp => `
                <button class="btn-block btn-ghost btn-sm btn-bp" data-bp="${bp.id}">📐 ${bp.name}</button>
              `).join("")}
              <button class="btn-block btn-ghost btn-sm" id="btn-clear-base">🧹 清空画布</button>
            </div>
          </div>

          <div class="base-grid" id="base-grid">
            ${cellsHtml.join("")}
          </div>

          <div style="margin-top:10px; font-size:13px; font-weight:800; color:#0c4a6e; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
            <span>💡 玩法：左键点击格子放置方块，右键点击可以直接敲掉！</span>
            <span>当前手拿：${eraseMode ? "⛏️ 拆除镐" : `${blockMap[selectedBlock]?.icon || "🧱"} ${blockMap[selectedBlock]?.name || ""}`}</span>
          </div>
        </div>

        <!-- Right: Block Inventory & Real Rewards Shop -->
        <div class="card" style="padding:16px;">
          <div style="display:flex; gap:6px; margin-bottom:12px;">
            <button class="btn-block ${rightTab === "blocks" ? "btn-blue" : "btn-ghost"} btn-sm" style="flex:1;" id="tab-blocks">🧱 建筑方块库</button>
            <button class="btn-block ${rightTab === "real-rewards" ? "btn-yellow" : "btn-ghost"} btn-sm" style="flex:1;" id="tab-real">🎁 现实奖励店</button>
          </div>

          ${rightTab === "blocks" ? `
            <p style="margin:0 0 8px; font-size:12.5px; color:var(--ink-muted); font-weight:700;">
              点击已解锁方块即可搭建；锁定的稀有方块可用绿宝石永久解锁！
            </p>
            <div class="block-palette">
              ${blocks.map(b => {
                const unlocked = state.unlockedBlocks.includes(b.id);
                const active = !eraseMode && selectedBlock === b.id;
                return `
                  <button class="palette-item ${active ? "selected" : ""} ${!unlocked ? "locked" : ""}" data-block-id="${b.id}">
                    <span style="width:28px; height:28px; border-radius:6px; background:${b.bg}; border:2px solid rgba(0,0,0,0.2); display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">
                      ${!["grass","wood","stone","lego-red","lego-blue","lego-yellow","glass","diamond","gold"].includes(b.id) ? b.icon : ""}
                    </span>
                    <span style="line-height:1.2;">
                      <div style="font-size:13px;">${b.name}</div>
                      <div style="font-size:11px; color:${unlocked ? "#059669" : "#b45309"};">
                        ${unlocked ? "已拥有" : `🔒 ${b.cost}💎解锁`}
                      </div>
                    </span>
                  </button>
                `;
              }).join("")}
            </div>
          ` : `
            <p style="margin:0 0 12px; font-size:12.5px; color:var(--ink-muted); font-weight:700;">
              学英语攒够钻石，就能向姐姐兑换现实奖励券！（奖励内容可在 🛡️ 姐姐看板里自定义）
            </p>
            ${state.realRewards.map(r => `
              <div class="reward-ticket">
                <div>
                  <div style="font-weight:900; font-size:14.5px;">${r.icon || "🎁"} ${r.title}</div>
                  <div style="font-size:12.5px; font-weight:800; color:#b45309; margin-top:2px;">需要 ${r.cost} 💎</div>
                </div>
                <button class="btn-block btn-emerald btn-sm btn-redeem-real" data-rid="${r.id}" ${state.emeralds < r.cost ? "disabled" : ""}>
                  兑换
                </button>
              </div>
            `).join("")}

            ${state.redemptions.length ? `
              <div style="margin-top:14px; padding-top:12px; border-top:2px solid var(--border-soft);">
                <div style="font-size:13px; font-weight:900; margin-bottom:8px;">🎟️ 我的兑换记录</div>
                ${state.redemptions.slice(0, 5).map(red => `
                  <div style="font-size:12.5px; font-weight:700; display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid #f1f5f9;">
                    <span>${red.icon} ${red.title}</span>
                    <span style="color:${red.status === "approved" ? "#059669" : "#d97706"};">
                      ${red.status === "approved" ? "✅已兑现" : "⏳待姐姐确认"}
                    </span>
                  </div>
                `).join("")}
              </div>
            ` : ""}
          `}
        </div>
      </div>
    `;

    bindEvents(container, blocks, state);
  }

  function bindEvents(container, blocks, state) {
    container.querySelector("#btn-mode-build").onclick = () => {
      eraseMode = false;
      window.AudioFX.playSnap();
      render(container);
    };
    container.querySelector("#btn-mode-erase").onclick = () => {
      eraseMode = true;
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelector("#tab-blocks").onclick = () => {
      rightTab = "blocks";
      window.AudioFX.playSnap();
      render(container);
    };
    container.querySelector("#tab-real").onclick = () => {
      rightTab = "real-rewards";
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelectorAll(".btn-bp").forEach(btn => {
      btn.onclick = () => {
        const bp = window.REWARDS_DATA.blueprints.find(x => x.id === btn.dataset.bp);
        if (bp) {
          window.Store.applyBlueprint(bp.cells);
          window.AudioFX.playCraft();
          window.App.toast(`📐 已载入「${bp.name}」，你可以在上面继续自由装饰！`);
          render(container);
        }
      };
    });

    container.querySelector("#btn-clear-base").onclick = () => {
      window.Store.applyBlueprint({});
      window.AudioFX.playSnap();
      render(container);
    };

    container.querySelectorAll("[data-cell]").forEach(cell => {
      cell.onclick = () => {
        const key = cell.dataset.cell;
        if (eraseMode) {
          window.Store.setBaseCell(key, null);
        } else {
          window.Store.setBaseCell(key, selectedBlock);
        }
        window.AudioFX.playSnap();
        render(container);
      };
      cell.oncontextmenu = (e) => {
        e.preventDefault();
        window.Store.setBaseCell(cell.dataset.cell, null);
        window.AudioFX.playSnap();
        render(container);
      };
    });

    container.querySelectorAll("[data-block-id]").forEach(btn => {
      btn.onclick = () => {
        const bid = btn.dataset.blockId;
        const b = blocks.find(x => x.id === bid);
        if (!b) return;
        if (state.unlockedBlocks.includes(bid)) {
          selectedBlock = bid;
          eraseMode = false;
          window.AudioFX.playSnap();
          render(container);
        } else {
          if (window.Store.unlockBlock(bid, b.cost)) {
            selectedBlock = bid;
            eraseMode = false;
            window.AudioFX.playFanfare();
            window.App.toast(`🎉 成功解锁稀有方块【${b.name}】！快去基地放一块试试！`);
            render(container);
          } else {
            window.AudioFX.playError();
            window.App.toast(`还需要 ${b.cost - state.emeralds} 颗绿宝石才能解锁【${b.name}】，快去合词/拼句赚宝石吧！`, "warn");
          }
        }
      };
    });

    container.querySelectorAll(".btn-redeem-real").forEach(btn => {
      btn.onclick = () => {
        const rid = btn.dataset.rid;
        if (window.Store.requestRealReward(rid)) {
          window.AudioFX.playFanfare();
          window.App.toast("🎟️ 兑换成功！快叫姐姐在「🛡️ 姐姐看板」确认兑现吧！");
          render(container);
        }
      };
    });
  }

  return { render };
})();
