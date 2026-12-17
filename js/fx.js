// Lightweight Zero-Dependency LEGO & Minecraft Pixel Particle FX Engine
window.BlockFX = (function () {
  const PALETTES = {
    lego: ["#2563eb", "#ef4444", "#facc15", "#22c55e", "#f97316"],
    emerald: ["#10b981", "#38bdf8", "#fbbf24", "#4ade80", "#e0f2fe"],
    slime: ["#4ade80", "#22c55e", "#86efac", "#16a34a"],
    purple: ["#6d5bd0", "#a78bfa", "#38bdf8", "#facc15"]
  };

  function burst(anchor, paletteName = "lego", count = 14) {
    try {
      const colors = PALETTES[paletteName] || PALETTES.lego;
      let cx = window.innerWidth * 0.5;
      let cy = window.innerHeight * 0.42;

      if (anchor && typeof anchor.getBoundingClientRect === "function") {
        const r = anchor.getBoundingClientRect();
        if (r.width > 0 || r.height > 0) {
          cx = r.left + r.width / 2;
          cy = r.top + r.height / 2;
        }
      } else if (anchor && typeof anchor.clientX === "number") {
        cx = anchor.clientX;
        cy = anchor.clientY;
      }

      const layer = document.createElement("div");
      layer.className = "block-fx-layer";
      layer.style.left = `${cx}px`;
      layer.style.top = `${cy}px`;

      for (let i = 0; i < count; i++) {
        const p = document.createElement("span");
        p.className = "block-fx-cube";
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const dist = 42 + Math.random() * 58;
        const dx = Math.round(Math.cos(angle) * dist);
        const dy = Math.round(Math.sin(angle) * dist - 18);
        const rot = Math.round((Math.random() - 0.5) * 260);
        const size = 6 + Math.floor(Math.random() * 6);
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.background = colors[i % colors.length];
        p.style.setProperty("--fx-dx", `${dx}px`);
        p.style.setProperty("--fx-dy", `${dy}px`);
        p.style.setProperty("--fx-rot", `${rot}deg`);
        layer.appendChild(p);
      }

      document.body.appendChild(layer);
      setTimeout(() => {
        if (layer.parentNode) layer.parentNode.removeChild(layer);
      }, 620);
    } catch (e) {}
  }

  return { burst };
})();
