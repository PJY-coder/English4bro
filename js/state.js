// Persistent LocalStorage State Store for BlockCraft English
window.Store = (function () {
  const KEY = "blockcraft_english_v1";

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      heroName: "乐高勇者",
      xp: 0,
      emeralds: 20, // starter emeralds so he can buy 1-2 blocks quickly
      streak: 1,
      lastActiveDate: todayStr(),
      placementDone: false,
      recommendedBiome: "pep-g3-warmup",

      daily: {
        date: todayStr(),
        phonicsDone: 0,
        wordsCrafted: 0,
        sentencesBuilt: 0,
        nceOrSlimeDone: 0,
        chestClaimed: false
      },

      wordStats: {},      // wordId -> { attempts, correct, mastered }
      sentenceDone: {},   // sentenceId -> true
      phonicsDone: {},    // phonicsItemId -> true
      nceDone: {},        // lessonId -> true
      mySentences: [],    // { id, unitId, unitLabel, text, date }
      errorSlimes: [],    // array of { type: 'word'|'sentence', id, en, pos, zh, ipa, misses }

      unlockedBlocks: ["grass", "wood", "stone", "lego-red", "lego-blue"],
      baseGrid: Object.assign({}, window.REWARDS_DATA.blueprints[0].cells),

      mentorPin: "1234",
      dailyGoalWords: 4,
      dailyGoalSentences: 2,
      realRewards: JSON.parse(JSON.stringify(window.REWARDS_DATA.defaultRealRewards)),
      redemptions: []     // { id, title, cost, date, status: 'pending'|'approved' }
    };
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const def = defaultState();
      const merged = Object.assign(def, parsed);
      merged.daily = Object.assign(def.daily, parsed.daily || {});
      // Check day rollover
      const today = todayStr();
      if (merged.daily.date !== today) {
        const yesterday = new Date(Date.now() - 86400000);
        const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
        merged.streak = merged.lastActiveDate === yStr ? (merged.streak || 1) + 1 : 1;
        merged.lastActiveDate = today;
        merged.daily = {
          date: today,
          phonicsDone: 0,
          wordsCrafted: 0,
          sentencesBuilt: 0,
          nceOrSlimeDone: 0,
          chestClaimed: false
        };
      }
      return merged;
    } catch (e) {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {}
    if (window.App && window.App.updateHud) {
      window.App.updateHud();
    }
  }

  function get() {
    return state;
  }

  function getLevel() {
    return Math.floor((state.xp || 0) / 100) + 1;
  }

  function addReward(xpGain, emeraldGain, reason) {
    const oldLv = getLevel();
    state.xp += xpGain;
    state.emeralds += emeraldGain;
    save();
    const newLv = getLevel();
    if (newLv > oldLv && window.App) {
      window.AudioFX.playFanfare();
      window.App.toast(`🎉 恭喜升级到 Lv.${newLv}！解锁更多荣耀！`);
    } else if (reason && window.App) {
      window.App.toast(`${reason}  +${emeraldGain}💎  +${xpGain}XP`);
    }
  }

  function recordWordAttempt(word, isCorrect, masteredNow = false) {
    const stat = state.wordStats[word.id] || { attempts: 0, correct: 0, mastered: false };
    stat.attempts += 1;
    if (isCorrect) {
      stat.correct += 1;
      if (masteredNow) {
        stat.mastered = true;
        state.daily.wordsCrafted += 1;
      }
    } else {
      addSlime({
        type: "word",
        id: word.id,
        en: word.en,
        pos: word.pos || "",
        zh: word.zh,
        ipa: word.ipa || ""
      });
    }
    state.wordStats[word.id] = stat;
    save();
  }

  function recordSentenceSuccess(sentence) {
    state.sentenceDone[sentence.id] = true;
    state.daily.sentencesBuilt += 1;
    save();
  }

  function saveCustomSentence(unitId, unitLabel, text) {
    const clean = (text || "").trim();
    if (!clean) return false;
    state.mySentences = state.mySentences || [];
    state.mySentences.unshift({
      id: "cs-" + Date.now(),
      unitId,
      unitLabel,
      text: clean,
      date: todayStr()
    });
    state.daily.sentencesBuilt += 1;
    addReward(25, 8, "✍️ 自己造句成功！");
    return true;
  }

  function deleteCustomSentence(csId) {
    state.mySentences = (state.mySentences || []).filter(x => x.id !== csId);
    save();
  }

  function recordSentenceMiss(sentence) {
    addSlime({
      type: "sentence",
      id: sentence.id,
      en: sentence.en,
      zh: sentence.zh,
      ipa: ""
    });
    save();
  }

  function recordPhonicsMastered(itemId) {
    state.daily.phonicsDone = (state.daily.phonicsDone || 0) + 1;
    if (!state.phonicsDone[itemId]) {
      state.phonicsDone[itemId] = true;
      addReward(15, 3, "🔊 解锁音标能量块！");
    } else {
      save();
    }
  }

  function recordNceLessonDone(lessonId) {
    const firstTime = !state.nceDone[lessonId];
    state.nceDone[lessonId] = true;
    state.daily.nceOrSlimeDone += 1;
    addReward(firstTime ? 40 : 20, firstTime ? 10 : 5, "🎭 完成新概念乐高剧场任务！");
  }

  function addSlime(entry) {
    const existing = state.errorSlimes.find(s => s.id === entry.id);
    if (existing) {
      existing.misses = (existing.misses || 1) + 1;
    } else {
      state.errorSlimes.push(Object.assign({ misses: 1 }, entry));
    }
  }

  function defeatSlime(id) {
    state.errorSlimes = state.errorSlimes.filter(s => s.id !== id);
    state.daily.nceOrSlimeDone += 1;
    addReward(20, 4, "💥 消灭错题史莱姆！");
  }

  function isDailyComplete() {
    return (
      (state.daily.phonicsDone || 0) >= 1 &&
      state.daily.wordsCrafted >= (state.dailyGoalWords || 4) &&
      state.daily.sentencesBuilt >= (state.dailyGoalSentences || 2)
    );
  }

  function claimDailyChest() {
    if (state.daily.chestClaimed || !isDailyComplete()) return false;
    state.daily.chestClaimed = true;
    addReward(60, 20, "🎁 领取今日冒险大宝箱！");
    window.AudioFX.playFanfare();
    return true;
  }

  function unlockBlock(blockId, cost) {
    if (state.unlockedBlocks.includes(blockId)) return true;
    if (state.emeralds < cost) return false;
    state.emeralds -= cost;
    state.unlockedBlocks.push(blockId);
    save();
    return true;
  }

  function setBaseCell(key, blockId) {
    if (!blockId) {
      delete state.baseGrid[key];
    } else {
      state.baseGrid[key] = blockId;
    }
    save();
  }

  function applyBlueprint(cells) {
    state.baseGrid = Object.assign({}, cells);
    save();
  }

  function requestRealReward(rewardId) {
    const r = state.realRewards.find(x => x.id === rewardId);
    if (!r || state.emeralds < r.cost) return false;
    state.emeralds -= r.cost;
    state.redemptions.unshift({
      id: "red-" + Date.now(),
      title: r.title,
      cost: r.cost,
      icon: r.icon || "🎁",
      date: todayStr(),
      status: "pending"
    });
    save();
    return true;
  }

  function approveRedemption(redId) {
    const item = state.redemptions.find(x => x.id === redId);
    if (item) {
      item.status = "approved";
      save();
    }
  }

  function addCustomReward(title, cost, icon) {
    state.realRewards.push({
      id: "rr-" + Date.now(),
      title,
      cost: Number(cost) || 30,
      icon: icon || "🎁"
    });
    save();
  }

  function removeCustomReward(rewardId) {
    state.realRewards = state.realRewards.filter(x => x.id !== rewardId);
    save();
  }

  function getAllWords() {
    const pepWords = window.PEP_DATA.biomes.flatMap(b => b.words.map(w => Object.assign({ source: b.title, unitId: b.id }, w)));
    const nceWords = window.NCE1_DATA.lessons.flatMap(l => l.words.map(w => Object.assign({ source: `新概念 ${l.code}`, unitId: l.id }, w)));
    return pepWords.concat(nceWords);
  }

  function encodeB64(obj) {
    const json = JSON.stringify(obj);
    return btoa(unescape(encodeURIComponent(json)));
  }

  function decodeB64(b64) {
    const json = decodeURIComponent(escape(atob(b64.trim())));
    return JSON.parse(json);
  }

  function exportProgressReport() {
    const allWords = getAllWords();
    const masteredW = Object.values(state.wordStats || {}).filter(x => x.mastered).length;
    const doneS = Object.keys(state.sentenceDone || {}).length;
    const doneN = Object.keys(state.nceDone || {}).length;
    const payload = {
      v: 1,
      t: todayStr(),
      heroName: state.heroName,
      xp: state.xp,
      emeralds: state.emeralds,
      streak: state.streak,
      lastActiveDate: state.lastActiveDate,
      daily: state.daily,
      wordStats: state.wordStats,
      sentenceDone: state.sentenceDone,
      phonicsDone: state.phonicsDone,
      nceDone: state.nceDone,
      mySentences: (state.mySentences || []).slice(0, 30),
      errorSlimes: state.errorSlimes,
      redemptions: state.redemptions,
      unlockedBlocks: state.unlockedBlocks,
      baseGrid: state.baseGrid
    };
    const code = "BC1:" + encodeB64(payload);
    return [
      `【方块英语战报 · ${state.heroName} (${todayStr()})】`,
      `等级 Lv.${getLevel()}｜已学习 ${state.streak || 1} 天｜钻石 ${state.emeralds}💎`,
      `已掌握单词 ${masteredW}/${allWords.length}｜已掌握句子 ${doneS}｜新概念通关 ${doneN} 组`,
      `---同步码（直接整段发给姐姐）---`,
      code
    ].join("\n");
  }

  function importProgressCode(rawText) {
    try {
      const m = String(rawText || "").match(/BC1:([A-Za-z0-9+/=]+)/);
      if (!m) return { ok: false, error: "没找到有效战报同步码（需包含 BC1:...）" };
      const data = decodeB64(m[1]);
      if (!data || data.v !== 1) return { ok: false, error: "同步码格式不支持" };
      const fields = [
        "heroName", "xp", "emeralds", "streak", "lastActiveDate", "daily",
        "wordStats", "sentenceDone", "phonicsDone", "nceDone", "mySentences",
        "errorSlimes", "redemptions", "unlockedBlocks", "baseGrid"
      ];
      fields.forEach(k => {
        if (data[k] !== undefined) state[k] = data[k];
      });
      save();
      return { ok: true, heroName: state.heroName, date: data.t || todayStr() };
    } catch (e) {
      return { ok: false, error: "同步码解析失败，请确认复制完整" };
    }
  }

  function exportMentorPlan() {
    const approvedIds = (state.redemptions || []).filter(r => r.status === "approved").map(r => r.id);
    const payload = {
      v: 1,
      t: todayStr(),
      heroName: state.heroName,
      dailyGoalWords: state.dailyGoalWords,
      dailyGoalSentences: state.dailyGoalSentences,
      realRewards: state.realRewards,
      approvedIds
    };
    const code = "BCPLAN1:" + encodeB64(payload);
    return [
      `【方块英语新计划 · 来自姐姐 (${todayStr()})】`,
      `每日目标：合词 ${state.dailyGoalWords} 个 + 拼句 ${state.dailyGoalSentences} 句｜奖励商店共 ${state.realRewards.length} 项`,
      `---计划码（复制到首页“导入计划”即可生效）---`,
      code
    ].join("\n");
  }

  function importMentorPlan(rawText) {
    try {
      const m = String(rawText || "").match(/BCPLAN1:([A-Za-z0-9+/=]+)/);
      if (!m) return { ok: false, error: "没找到有效计划码（需包含 BCPLAN1:...）" };
      const data = decodeB64(m[1]);
      if (!data || data.v !== 1) return { ok: false, error: "计划码格式不支持" };
      if (data.heroName) state.heroName = data.heroName;
      if (data.dailyGoalWords) state.dailyGoalWords = Number(data.dailyGoalWords);
      if (data.dailyGoalSentences) state.dailyGoalSentences = Number(data.dailyGoalSentences);
      if (Array.isArray(data.realRewards)) state.realRewards = data.realRewards;
      if (Array.isArray(data.approvedIds) && Array.isArray(state.redemptions)) {
        state.redemptions.forEach(r => {
          if (data.approvedIds.includes(r.id)) r.status = "approved";
        });
      }
      save();
      return { ok: true };
    } catch (e) {
      return { ok: false, error: "计划码解析失败，请确认复制完整" };
    }
  }

  function resetAll() {
    state = defaultState();
    save();
  }

  return {
    get,
    save,
    getLevel,
    addReward,
    recordWordAttempt,
    recordSentenceSuccess,
    saveCustomSentence,
    deleteCustomSentence,
    recordSentenceMiss,
    recordPhonicsMastered,
    recordNceLessonDone,
    defeatSlime,
    isDailyComplete,
    claimDailyChest,
    unlockBlock,
    setBaseCell,
    applyBlueprint,
    requestRealReward,
    approveRedemption,
    addCustomReward,
    removeCustomReward,
    getAllWords,
    exportProgressReport,
    importProgressCode,
    exportMentorPlan,
    importMentorPlan,
    resetAll
  };
})();
