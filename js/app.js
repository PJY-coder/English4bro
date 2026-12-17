// Main Application Router, HUD Updater, Toast & Modal Controller
window.App = (function () {
  let currentRoute = "home";

  function updateHud() {
    const s = window.Store.get();
    document.getElementById("hud-streak-val").textContent = s.streak || 1;
    document.getElementById("hud-emerald-val").textContent = s.emeralds || 0;
    document.getElementById("hud-level-val").textContent = window.Store.getLevel();
    const xpFill = document.getElementById("hud-xp-fill");
    if (xpFill) {
      xpFill.style.width = `${(s.xp || 0) % 100}%`;
    }

    const slimeBadge = document.getElementById("hud-slime-count");
    const count = s.errorSlimes.length;
    slimeBadge.textContent = count;
    slimeBadge.classList.toggle("zero", count === 0);

    document.querySelectorAll("[data-route]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.route === currentRoute);
    });
  }

  function navigate(route, params) {
    if (!window.Views || !window.Views[route]) {
      route = "home";
    }
    currentRoute = route;
    const main = document.getElementById("main-view");
    window.scrollTo({ top: 0, behavior: "instant" });
    window.Views[route].render(main, params || {});
    updateHud();
  }

  function toast(message, kind = "ok") {
    const layer = document.getElementById("toast-layer");
    const el = document.createElement("div");
    el.className = `toast-item ${kind === "warn" ? "toast-warn" : kind === "error" ? "toast-error" : ""}`;
    el.textContent = message;
    layer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function openModal(html) {
    const root = document.getElementById("modal-root");
    root.innerHTML = `<div class="modal-box">${html}</div>`;
    root.classList.add("open");
    root.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const root = document.getElementById("modal-root");
    root.classList.remove("open");
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = "";
  }

  function init() {
    document.querySelectorAll("[data-route]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.AudioFX.playSnap();
        navigate(btn.dataset.route);
      });
    });

    document.getElementById("btn-go-home").addEventListener("click", () => {
      window.AudioFX.playSnap();
      navigate("home");
    });

    const soundBtn = document.getElementById("btn-sound-toggle");
    soundBtn.addEventListener("click", () => {
      const muted = window.AudioFX.toggleMute();
      soundBtn.textContent = muted ? "🔇" : "🔊";
      toast(muted ? "已静音" : "已开启音效和语音朗读");
    });

    document.getElementById("modal-root").addEventListener("click", (e) => {
      if (e.target.id === "modal-root") closeModal();
    });

    navigate("home");
  }

  document.addEventListener("DOMContentLoaded", init);

  return { navigate, updateHud, toast, openModal, closeModal };
})();
