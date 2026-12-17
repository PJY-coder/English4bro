// Upgraded Studio American English Audio Engine
// Tier 1: Local pre-generated Neural American English MP3s (multi-character, natural intonation, pitch-preserved slow mode)
// Tier 2: Online authentic US Dictionary human audio (for dynamic/single words)
// Tier 3: Web Speech API fallback + Web Audio API LEGO/Minecraft SFX + Mic Shadowing
window.AudioFX = (function () {
  let ctx = null;
  let muted = false;
  let activeAudio = null;
  let cachedVoice = null;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function stopCurrentSpeech() {
    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function lookupLocalMp3(text, voice) {
    const map = window.AUDIO_MAP || {};
    const clean = (text || "").trim();
    if (!clean) return null;
    if (voice) {
      const exact = map[`${voice}::${clean}`];
      if (exact) return exact;
    }
    const jennyExact = map[`jenny::${clean}`];
    if (jennyExact) return jennyExact;
    return map[clean.toLowerCase()] || null;
  }

  function playAudioUrl(url, opts = {}) {
    return new Promise((resolve, reject) => {
      const audio = new Audio(url);
      audio.volume = muted ? 0 : 1;
      audio.playbackRate = opts.slow ? 0.74 : (opts.rate || 1.0);
      if ("preservesPitch" in audio) audio.preservesPitch = true;
      if ("webkitPreservesPitch" in audio) audio.webkitPreservesPitch = true;

      activeAudio = audio;
      audio.onended = () => {
        if (activeAudio === audio) activeAudio = null;
        if (opts.onEnd) opts.onEnd();
        resolve(true);
      };
      audio.onerror = () => {
        if (activeAudio === audio) activeAudio = null;
        reject(new Error("audio_load_error"));
      };
      audio.play().catch((err) => {
        if (activeAudio === audio) activeAudio = null;
        reject(err);
      });
    });
  }

  function pickEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return cachedVoice;
    const preferred =
      voices.find(v => /Google US English|Samantha|Ava|Allison|Microsoft Aria|Microsoft Jenny/i.test(v.name) && /^en/i.test(v.lang)) ||
      voices.find(v => /^en-US/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang));
    cachedVoice = preferred || null;
    return cachedVoice;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = pickEnglishVoice;
    pickEnglishVoice();
  }

  function speakWebSpeech(text, opts = {}) {
    if (!text || !("speechSynthesis" in window)) {
      if (opts.onEnd) opts.onEnd();
      return;
    }
    try {
      const u = new SpeechSynthesisUtterance(text);
      const voice = pickEnglishVoice();
      if (voice) u.voice = voice;
      u.lang = (voice && voice.lang) || "en-US";
      u.rate = opts.slow ? 0.7 : (opts.rate || 0.94);
      u.pitch = opts.pitch || 1.0;
      u.volume = muted ? 0 : 1;
      if (opts.onEnd) u.onend = opts.onEnd;
      window.speechSynthesis.speak(u);
    } catch (e) {
      if (opts.onEnd) opts.onEnd();
    }
  }

  function speak(text, opts = {}) {
    const clean = (text || "").trim();
    if (!clean) return;
    stopCurrentSpeech();

    // Tier 1: Local Studio American English Neural MP3
    const localUrl = lookupLocalMp3(clean, opts.voice || "jenny");
    if (localUrl) {
      playAudioUrl(localUrl, opts).catch(() => {
        // Tier 2: Online authentic US dictionary pronunciation (type=2 = US)
        const dictUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=2`;
        playAudioUrl(dictUrl, opts).catch(() => {
          // Tier 3: Web Speech fallback
          speakWebSpeech(clean, opts);
        });
      });
      return;
    }

    // For short phonics chunks or unmapped words: try online authentic US dictionary voice first, then Web Speech
    const dictUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&type=2`;
    playAudioUrl(dictUrl, opts).catch(() => {
      speakWebSpeech(clean, opts);
    });
  }

  function tone(freq, duration, type = "triangle", gainVal = 0.14, delay = 0) {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSnap() {
    tone(520, 0.06, "square", 0.08, 0);
    tone(780, 0.05, "triangle", 0.1, 0.03);
  }

  function playCraft() {
    tone(440, 0.09, "triangle", 0.12, 0);
    tone(660, 0.11, "triangle", 0.13, 0.07);
    tone(880, 0.18, "sine", 0.15, 0.14);
  }

  function playEmerald() {
    tone(987.77, 0.09, "sine", 0.13, 0);
    tone(1318.5, 0.22, "sine", 0.14, 0.08);
  }

  function playError() {
    tone(220, 0.11, "sawtooth", 0.07, 0);
    tone(175, 0.14, "sawtooth", 0.06, 0.09);
  }

  function playFanfare() {
    tone(523.25, 0.11, "triangle", 0.13, 0);
    tone(659.25, 0.11, "triangle", 0.13, 0.1);
    tone(783.99, 0.12, "triangle", 0.14, 0.2);
    tone(1046.5, 0.28, "sine", 0.16, 0.3);
  }

  function toggleMute() {
    muted = !muted;
    if (muted) stopCurrentSpeech();
    return muted;
  }

  function isMuted() {
    return muted;
  }

  function canRecognizeSpeech() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function startShadowing(targetText, onResult, onError) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (onError) onError("当前浏览器不支持麦克风识别，可以直接大声跟读练习！");
      return null;
    }
    try {
      stopCurrentSpeech();
      const rec = new SR();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (event) => {
        const heard = (event.results[0] && event.results[0][0] && event.results[0][0].transcript) || "";
        const norm = (s) => s.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim().split(/\s+/).filter(Boolean);
        const tWords = norm(targetText);
        const hWords = norm(heard);
        let match = 0;
        tWords.forEach(w => { if (hWords.includes(w)) match++; });
        const score = tWords.length ? Math.round((match / tWords.length) * 100) : 100;
        if (onResult) onResult({ heard, score });
      };
      rec.onerror = () => {
        if (onError) onError("没有听到声音或未开启麦克风权限，也可以自己大声跟读一遍哦！");
      };
      rec.start();
      return rec;
    } catch (e) {
      if (onError) onError("麦克风启动失败，可以直接跟读练习！");
      return null;
    }
  }

  function playIpa(file, opts = {}) {
    if (!file) return;
    stopCurrentSpeech();
    const url = `audio/ipa/${file}`;
    playAudioUrl(url, { slow: Boolean(opts.slow), rate: opts.slow ? 0.76 : 1.0, onEnd: opts.onEnd }).catch(() => {
      if (opts.onEnd) opts.onEnd();
    });
  }

  return {
    speak,
    playIpa,
    stopCurrentSpeech,
    playSnap,
    playCraft,
    playEmerald,
    playError,
    playFanfare,
    toggleMute,
    isMuted,
    canRecognizeSpeech,
    startShadowing
  };
})();
