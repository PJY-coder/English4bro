// Custom Pixel-Art & LEGO Minifigure Inline SVG Renderer
window.Art = (function () {
  function minifig(type, size = 56) {
    const palettes = {
      steve: { hair: "#4a3220", skin: "#f5c29b", shirt: "#0ea5e9", pants: "#1d4ed8", stud: "#facc15" },
      alex: { hair: "#ea580c", skin: "#fde2c4", shirt: "#22c55e", pants: "#64748b", stud: "#fde047" },
      villager: { hair: "#78350f", skin: "#e6b89c", shirt: "#8b5cf6", pants: "#4c1d95", stud: "#a78bfa" },
      hero: { hair: "#1e293b", skin: "#f7c8a0", shirt: "#ef4444", pants: "#2563eb", stud: "#facc15" }
    };
    const p = palettes[type] || palettes.hero;
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- LEGO Head Stud -->
        <rect x="24" y="4" width="16" height="6" rx="2" fill="${p.stud}" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Blocky Head -->
        <rect x="16" y="10" width="32" height="24" rx="5" fill="${p.skin}" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Hair -->
        <path d="M16 15C16 12.2 18.2 10 21 10H43C45.8 10 48 12.2 48 15V19H16V15Z" fill="${p.hair}" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Eyes -->
        <rect x="23" y="21" width="4" height="5" rx="1" fill="#1e293b"/>
        <rect x="37" y="21" width="4" height="5" rx="1" fill="#1e293b"/>
        <!-- Smile -->
        <path d="M27 29Q32 32 37 29" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Torso -->
        <rect x="18" y="34" width="28" height="17" rx="3" fill="${p.shirt}" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Arms -->
        <rect x="10" y="35" width="8" height="14" rx="3" fill="${p.shirt}" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="46" y="35" width="8" height="14" rx="3" fill="${p.shirt}" stroke="#1e293b" stroke-width="2.5"/>
        <!-- Legs -->
        <rect x="20" y="51" width="10" height="10" rx="2" fill="${p.pants}" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="34" y="51" width="10" height="10" rx="2" fill="${p.pants}" stroke="#1e293b" stroke-width="2.5"/>
      </svg>
    `;
  }

  function slime(size = 86, hurt = false) {
    const body = hurt ? "#fca5a5" : "#4ade80";
    const inner = hurt ? "#ef4444" : "#22c55e";
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="14" width="48" height="42" rx="8" fill="${body}" stroke="#14532d" stroke-width="3"/>
        <rect x="14" y="20" width="36" height="30" rx="4" fill="${inner}" opacity="0.65"/>
        <rect x="18" y="26" width="8" height="8" rx="1.5" fill="#14532d"/>
        <rect x="38" y="26" width="8" height="8" rx="1.5" fill="#14532d"/>
        <rect x="20" y="28" width="3" height="3" fill="#fff"/>
        <rect x="40" y="28" width="3" height="3" fill="#fff"/>
        <rect x="27" y="39" width="10" height="5" rx="1.5" fill="#14532d"/>
        <rect x="14" y="18" width="8" height="4" rx="2" fill="#fff" opacity="0.55"/>
      </svg>
    `;
  }

  function item(iconKey, size = 62) {
    const map = {
      cat: { emoji: "🐱", bg: "#fef3c7", border: "#f59e0b" },
      dog: { emoji: "🐶", bg: "#ffedd5", border: "#ea580c" },
      book: { emoji: "📘", bg: "#dbeafe", border: "#2563eb" },
      pen: { emoji: "🖊️", bg: "#e0e7ff", border: "#4f46e5" },
      cake: { emoji: "🎂", bg: "#fce7f3", border: "#db2777" },
      desk: { emoji: "🪑", bg: "#fef3c7", border: "#b45309" },
      classroom: { emoji: "🏫", bg: "#dbeafe", border: "#1d4ed8" },
      window: { emoji: "🪟", bg: "#e0f2fe", border: "#0284c7" },
      blackboard: { emoji: "🖍️", bg: "#dcfce7", border: "#15803d" },
      light: { emoji: "💡", bg: "#fef9c3", border: "#ca8a04" },
      picture: { emoji: "🖼️", bg: "#ede9fe", border: "#7c3aed" },
      computer: { emoji: "💻", bg: "#e0f2fe", border: "#0369a1" },
      fan: { emoji: "🌀", bg: "#cffafe", border: "#0891b2" },
      schoolbag: { emoji: "🎒", bg: "#ffedd5", border: "#ea580c" },
      notebook: { emoji: "📓", bg: "#f3e8ff", border: "#9333ea" },
      candy: { emoji: "🍬", bg: "#fce7f3", border: "#ec4899" },
      toy: { emoji: "🧱", bg: "#fee2e2", border: "#dc2626" },
      key: { emoji: "🔑", bg: "#fef3c7", border: "#d97706" },
      strong: { emoji: "💪", bg: "#fee2e2", border: "#b91c1c" },
      friendly: { emoji: "🤝", bg: "#dcfce7", border: "#16a34a" },
      glasses: { emoji: "👓", bg: "#e0f2fe", border: "#0284c7" },
      bedroom: { emoji: "🛏️", bg: "#ede9fe", border: "#6d28d9" },
      study: { emoji: "📚", bg: "#dbeafe", border: "#1d4ed8" },
      kitchen: { emoji: "🍳", bg: "#ffedd5", border: "#ea580c" },
      speech: { emoji: "💬", bg: "#ede9fe", border: "#7c3aed" },
      handbag: { emoji: "👜", bg: "#fce7f3", border: "#be185d" },
      watch: { emoji: "⌚", bg: "#e2e8f0", border: "#475569" },
      umbrella: { emoji: "☂️", bg: "#dbeafe", border: "#2563eb" },
      coat: { emoji: "🧥", bg: "#ffedd5", border: "#c2410c" },
      ticket: { emoji: "🎫", bg: "#fef9c3", border: "#ca8a04" },
      student: { emoji: "🎓", bg: "#dbeafe", border: "#1d4ed8" },
      sun: { emoji: "☀️", bg: "#fef9c3", border: "#eab308" },
      teacher: { emoji: "👩‍🏫", bg: "#ede9fe", border: "#7c3aed" },
      nurse: { emoji: "🩺", bg: "#fee2e2", border: "#dc2626" },
      policeman: { emoji: "👮", bg: "#dbeafe", border: "#1e40af" },
      snow: { emoji: "❄️", bg: "#e0f2fe", border: "#0284c7" },
      shirt: { emoji: "👕", bg: "#dbeafe", border: "#2563eb" },
      beef: { emoji: "🥩", bg: "#fee2e2", border: "#dc2626" },
      chicken: { emoji: "🍗", bg: "#ffedd5", border: "#ea580c" },
      noodles: { emoji: "🍜", bg: "#fef3c7", border: "#d97706" },
      soup: { emoji: "🍲", bg: "#ffedd5", border: "#c2410c" },
      vegetable: { emoji: "🥦", bg: "#dcfce7", border: "#16a34a" },
      chopsticks: { emoji: "🥢", bg: "#fef3c7", border: "#b45309" },
      bowl: { emoji: "🥣", bg: "#e0f2fe", border: "#0284c7" },
      fork: { emoji: "🍴", bg: "#f1f5f9", border: "#64748b" },
      knife: { emoji: "🔪", bg: "#e2e8f0", border: "#475569" },
      spoon: { emoji: "🥄", bg: "#f1f5f9", border: "#64748b" },
      dinner: { emoji: "🍽️", bg: "#fef9c3", border: "#ca8a04" },
      family: { emoji: "👨‍👩‍👧‍👦", bg: "#fce7f3", border: "#db2777" },
      doctor: { emoji: "👨‍⚕️", bg: "#e0f2fe", border: "#0284c7" },
      cook: { emoji: "👨‍🍳", bg: "#fff7ed", border: "#ea580c" },
      driver: { emoji: "🚕", bg: "#fef08a", border: "#ca8a04" },
      farmer: { emoji: "👨‍🌾", bg: "#dcfce7", border: "#15803d" },
      football: { emoji: "⚽", bg: "#f1f5f9", border: "#334155" },
      basketball: { emoji: "🏀", bg: "#ffedd5", border: "#ea580c" },
      gift: { emoji: "🎁", bg: "#fce7f3", border: "#e11d48" },
      christmas: { emoji: "🎄", bg: "#dcfce7", border: "#15803d" },
      bell: { emoji: "🔔", bg: "#fef9c3", border: "#ca8a04" },
      pe: { emoji: "🏃", bg: "#dcfce7", border: "#16a34a" },
      office: { emoji: "💼", bg: "#dbeafe", border: "#2563eb" },
      factory: { emoji: "🏭", bg: "#e2e8f0", border: "#475569" },
      sweep: { emoji: "🧹", bg: "#fef3c7", border: "#d97706" },
      child: { emoji: "🧒", bg: "#ffedd5", border: "#ea580c" },
      playground: { emoji: "🛝", bg: "#fef9c3", border: "#eab308" },
      park: { emoji: "🌳", bg: "#dcfce7", border: "#15803d" },
      hospital: { emoji: "🏥", bg: "#fee2e2", border: "#dc2626" },
      shop: { emoji: "🏪", bg: "#fce7f3", border: "#db2777" },
      toilet: { emoji: "🚻", bg: "#e0f2fe", border: "#0284c7" },
      busstop: { emoji: "🚏", bg: "#fef3c7", border: "#d97706" },
      library: { emoji: "🏛️", bg: "#ede9fe", border: "#7c3aed" },
      community: { emoji: "🏘️", bg: "#ffedd5", border: "#ea580c" },
      photo: { emoji: "📷", bg: "#e0e7ff", border: "#4f46e5" },
      firefighter: { emoji: "🚒", bg: "#fee2e2", border: "#dc2626" },
      cleaner: { emoji: "🧽", bg: "#cffafe", border: "#0891b2" },
      delivery: { emoji: "📦", bg: "#fef3c7", border: "#b45309" },
      weather: { emoji: "⛅", bg: "#e0f2fe", border: "#0284c7" },
      windy: { emoji: "💨", bg: "#cffafe", border: "#0891b2" },
      cloudy: { emoji: "☁️", bg: "#f1f5f9", border: "#64748b" },
      rainy: { emoji: "🌧️", bg: "#dbeafe", border: "#1d4ed8" },
      film: { emoji: "🎬", bg: "#ede9fe", border: "#6d28d9" },
      kite: { emoji: "🪁", bg: "#fce7f3", border: "#ec4899" },
      snowman: { emoji: "⛄", bg: "#e0f2fe", border: "#0284c7" },
      swim: { emoji: "🏊", bg: "#cffafe", border: "#0284c7" },
      sweater: { emoji: "🧶", bg: "#ffedd5", border: "#ea580c" },
      sock: { emoji: "🧦", bg: "#fef3c7", border: "#d97706" },
      dress: { emoji: "👗", bg: "#fce7f3", border: "#db2777" },
      spring: { emoji: "🌸", bg: "#fce7f3", border: "#ec4899" },
      summer: { emoji: "🏖️", bg: "#fef9c3", border: "#eab308" },
      autumn: { emoji: "🍁", bg: "#ffedd5", border: "#ea580c" },
      winter: { emoji: "☃️", bg: "#e0f2fe", border: "#0284c7" },
      leaf: { emoji: "🍂", bg: "#fef3c7", border: "#b45309" },
      glove: { emoji: "🧤", bg: "#dbeafe", border: "#2563eb" },
      poster: { emoji: "🪧", bg: "#ede9fe", border: "#7c3aed" },
      plant: { emoji: "🪴", bg: "#dcfce7", border: "#16a34a" }
    };
    const cfg = map[iconKey] || { emoji: "🧱", bg: "#f1f5f9", border: "#64748b" };
    return `
      <div style="
        width:${size}px; height:${size}px;
        border-radius:14px;
        background:${cfg.bg};
        border:3px solid ${cfg.border};
        box-shadow: inset 0 3px 0 rgba(255,255,255,0.6), 0 3px 0 rgba(0,0,0,0.12);
        display:flex; align-items:center; justify-content:center;
        font-size:${Math.round(size * 0.54)}px;
        user-select:none;
      " aria-hidden="true">${cfg.emoji}</div>
    `;
  }

  function mcBlock(tier = "stone", size = 40) {
    const t = tier || "stone";
    if (t === "diamond") {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
          <rect width="32" height="32" rx="4" fill="#0ea5e9"/>
          <rect x="2" y="2" width="28" height="28" fill="#38bdf8"/>
          <rect x="4" y="4" width="24" height="24" fill="#7dd3fc"/>
          <rect x="6" y="6" width="8" height="6" fill="#e0f2fe"/>
          <rect x="18" y="10" width="6" height="6" fill="#0284c7" opacity="0.45"/>
          <rect x="8" y="18" width="6" height="6" fill="#0284c7" opacity="0.35"/>
          <rect x="18" y="20" width="6" height="4" fill="#e0f2fe" opacity="0.8"/>
          <rect x="0" y="28" width="32" height="4" fill="#0369a1" opacity="0.5"/>
        </svg>
      `;
    }
    if (t === "gold") {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
          <rect width="32" height="32" rx="4" fill="#d97706"/>
          <rect x="2" y="2" width="28" height="28" fill="#f59e0b"/>
          <rect x="4" y="4" width="24" height="24" fill="#fbbf24"/>
          <rect x="6" y="6" width="10" height="5" fill="#fef3c7"/>
          <rect x="18" y="14" width="6" height="6" fill="#b45309" opacity="0.35"/>
          <rect x="8" y="20" width="8" height="4" fill="#fef3c7" opacity="0.7"/>
          <rect x="0" y="28" width="32" height="4" fill="#92400e" opacity="0.45"/>
        </svg>
      `;
    }
    if (t === "grass") {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
          <rect width="32" height="32" rx="4" fill="#8b5a2b"/>
          <rect x="4" y="14" width="6" height="5" fill="#714620"/>
          <rect x="18" y="18" width="6" height="6" fill="#6b421e"/>
          <rect x="10" y="23" width="5" height="4" fill="#a16c3b"/>
          <rect x="0" y="0" width="32" height="11" fill="#3fa34d"/>
          <rect x="2" y="2" width="10" height="4" fill="#65c466"/>
          <rect x="16" y="3" width="8" height="4" fill="#2e8540"/>
          <rect x="4" y="11" width="6" height="3" fill="#3fa34d"/>
          <rect x="16" y="11" width="8" height="4" fill="#2e8540"/>
          <rect x="26" y="11" width="4" height="3" fill="#3fa34d"/>
          <rect x="0" y="28" width="32" height="4" fill="#5c3818" opacity="0.5"/>
        </svg>
      `;
    }
    if (t === "dirt") {
      return `
        <svg width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
          <rect width="32" height="32" rx="4" fill="#8b5a2b"/>
          <rect x="3" y="4" width="6" height="5" fill="#a16c3b"/>
          <rect x="16" y="5" width="7" height="5" fill="#6b421e"/>
          <rect x="6" y="15" width="7" height="6" fill="#6b421e"/>
          <rect x="20" y="16" width="6" height="5" fill="#a16c3b"/>
          <rect x="12" y="24" width="6" height="4" fill="#5c3818"/>
          <rect x="0" y="28" width="32" height="4" fill="#5c3818" opacity="0.5"/>
        </svg>
      `;
    }
    // Default: Stone Block (unstarted)
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">
        <rect width="32" height="32" rx="4" fill="#94a3b8"/>
        <rect x="2" y="2" width="28" height="28" fill="#cbd5e1"/>
        <rect x="4" y="5" width="9" height="4" fill="#e2e8f0"/>
        <rect x="17" y="7" width="8" height="5" fill="#94a3b8"/>
        <rect x="5" y="15" width="10" height="5" fill="#94a3b8"/>
        <rect x="19" y="18" width="7" height="4" fill="#e2e8f0"/>
        <rect x="9" y="23" width="8" height="4" fill="#64748b" opacity="0.45"/>
        <rect x="0" y="28" width="32" height="4" fill="#64748b" opacity="0.45"/>
      </svg>
    `;
  }

  // 8-Stage LEGO x Minecraft Castle SVG (each PEP unit completed unlocks 1 architectural layer!)
  function castleScene(builtSteps = 0) {
    const s = (n) => builtSteps >= n ? 'opacity="1"' : 'opacity="0.22" stroke="#64748b" stroke-dasharray="3 2"';
    return `
      <svg viewBox="0 0 260 120" width="100%" height="112" shape-rendering="crispEdges" aria-hidden="true">
        <!-- Soft sky backdrop -->
        <rect width="260" height="120" rx="10" fill="#f0f9ff"/>
        <!-- Subtle clouds -->
        <rect x="20" y="14" width="28" height="8" fill="#ffffff"/>
        <rect x="26" y="10" width="16" height="6" fill="#ffffff"/>
        <rect x="200" y="18" width="32" height="8" fill="#ffffff"/>
        <rect x="208" y="13" width="16" height="6" fill="#ffffff"/>

        <!-- Step 1: Grass Base & Cobble Path -->
        <g ${s(1)}>
          <rect x="10" y="96" width="240" height="18" fill="#8b5a2b"/>
          <rect x="10" y="92" width="240" height="8" fill="#3fa34d"/>
          <rect x="112" y="96" width="36" height="18" fill="#cbd5e1"/>
        </g>

        <!-- Step 2: Stone Foundation Wall -->
        <g ${s(2)}>
          <rect x="64" y="70" width="132" height="24" fill="#94a3b8"/>
          <rect x="68" y="74" width="20" height="8" fill="#cbd5e1"/>
          <rect x="172" y="74" width="20" height="8" fill="#cbd5e1"/>
        </g>

        <!-- Step 3: Oak Gate & Pillars -->
        <g ${s(3)}>
          <rect x="114" y="68" width="32" height="26" fill="#78350f"/>
          <rect x="118" y="72" width="24" height="22" fill="#92400e"/>
          <rect x="129" y="72" width="2" height="22" fill="#451a03"/>
          <rect x="124" y="82" width="3" height="3" fill="#fbbf24"/>
          <rect x="133" y="82" width="3" height="3" fill="#fbbf24"/>
        </g>

        <!-- Step 4: Upper Keep Wall & Windows -->
        <g ${s(4)}>
          <rect x="74" y="44" width="112" height="26" fill="#cbd5e1"/>
          <rect x="86" y="51" width="14" height="12" fill="#38bdf8"/>
          <rect x="123" y="51" width="14" height="12" fill="#38bdf8"/>
          <rect x="160" y="51" width="14" height="12" fill="#38bdf8"/>
          <rect x="92" y="51" width="2" height="12" fill="#fff"/>
          <rect x="129" y="51" width="2" height="12" fill="#fff"/>
          <rect x="166" y="51" width="2" height="12" fill="#fff"/>
        </g>

        <!-- Step 5: Left Watchtower -->
        <g ${s(5)}>
          <rect x="44" y="36" width="30" height="58" fill="#94a3b8"/>
          <rect x="40" y="30" width="38" height="8" fill="#64748b"/>
          <rect x="42" y="24" width="8" height="6" fill="#64748b"/>
          <rect x="55" y="24" width="8" height="6" fill="#64748b"/>
          <rect x="68" y="24" width="8" height="6" fill="#64748b"/>
          <rect x="54" y="46" width="10" height="12" fill="#38bdf8"/>
        </g>

        <!-- Step 6: Right Watchtower -->
        <g ${s(6)}>
          <rect x="186" y="36" width="30" height="58" fill="#94a3b8"/>
          <rect x="182" y="30" width="38" height="8" fill="#64748b"/>
          <rect x="184" y="24" width="8" height="6" fill="#64748b"/>
          <rect x="197" y="24" width="8" height="6" fill="#64748b"/>
          <rect x="210" y="24" width="8" height="6" fill="#64748b"/>
          <rect x="196" y="46" width="10" height="12" fill="#38bdf8"/>
        </g>

        <!-- Step 7: Red LEGO Brick Roof -->
        <g ${s(7)}>
          <rect x="82" y="36" width="96" height="8" fill="#ef4444"/>
          <rect x="94" y="28" width="72" height="8" fill="#dc2626"/>
          <rect x="108" y="20" width="44" height="8" fill="#ef4444"/>
          <rect x="120" y="14" width="20" height="6" fill="#b91c1c"/>
        </g>

        <!-- Step 8: Golden Flag & Diamond Spire -->
        <g ${s(8)}>
          <rect x="128" y="4" width="4" height="14" fill="#fbbf24"/>
          <rect x="132" y="4" width="18" height="9" fill="#f59e0b"/>
          <rect x="136" y="6" width="6" height="5" fill="#fef3c7"/>
          <rect x="56" y="14" width="6" height="8" fill="#38bdf8"/>
          <rect x="198" y="14" width="6" height="8" fill="#38bdf8"/>
        </g>
      </svg>
    `;
  }

  // 6-Building NCE1 Village Skyline SVG (each completed NCE1 stage unlocks 1 pixel building!)
  function nceVillageScene(builtStages = []) {
    const has = (n) => builtStages.includes(n) ? 'opacity="1"' : 'opacity="0.22" stroke="#64748b" stroke-dasharray="3 2"';
    return `
      <svg viewBox="0 0 260 120" width="100%" height="112" shape-rendering="crispEdges" aria-hidden="true">
        <rect width="260" height="120" rx="10" fill="#f5f3ff"/>
        <!-- Ground -->
        <rect x="10" y="96" width="240" height="18" fill="#8b5a2b"/>
        <rect x="10" y="92" width="240" height="6" fill="#3fa34d"/>

        <!-- Stage 1: Pixel Cottage -->
        <g ${has(1)}>
          <rect x="18" y="64" width="32" height="28" fill="#fef3c7"/>
          <rect x="14" y="56" width="40" height="8" fill="#ef4444"/>
          <rect x="20" y="50" width="28" height="6" fill="#dc2626"/>
          <rect x="29" y="76" width="10" height="16" fill="#92400e"/>
          <rect x="22" y="68" width="6" height="6" fill="#38bdf8"/>
        </g>

        <!-- Stage 2: Villager Cafe -->
        <g ${has(2)}>
          <rect x="56" y="58" width="34" height="34" fill="#ffedd5"/>
          <rect x="54" y="52" width="38" height="7" fill="#f97316"/>
          <rect x="60" y="66" width="12" height="10" fill="#38bdf8"/>
          <rect x="76" y="74" width="10" height="18" fill="#78350f"/>
        </g>

        <!-- Stage 3: Community Shop -->
        <g ${has(3)}>
          <rect x="96" y="54" width="36" height="38" fill="#dcfce7"/>
          <rect x="94" y="48" width="40" height="7" fill="#2e9e5b"/>
          <rect x="102" y="62" width="24" height="10" fill="#ffffff"/>
          <rect x="108" y="76" width="12" height="16" fill="#15803d"/>
        </g>

        <!-- Stage 4: Steam Train Station -->
        <g ${has(4)}>
          <rect x="138" y="50" width="36" height="42" fill="#dbeafe"/>
          <rect x="136" y="42" width="40" height="8" fill="#2563eb"/>
          <rect x="150" y="56" width="12" height="12" fill="#fef08a"/>
          <rect x="148" y="74" width="16" height="18" fill="#1e40af"/>
        </g>

        <!-- Stage 5: LEGO Library -->
        <g ${has(5)}>
          <rect x="180" y="44" width="36" height="48" fill="#ede9fe"/>
          <rect x="178" y="36" width="40" height="8" fill="#6d5bd0"/>
          <rect x="186" y="52" width="8" height="12" fill="#38bdf8"/>
          <rect x="202" y="52" width="8" height="12" fill="#38bdf8"/>
          <rect x="192" y="74" width="12" height="18" fill="#5b21b6"/>
        </g>

        <!-- Stage 6: Star Lighthouse -->
        <g ${has(6)}>
          <rect x="224" y="28" width="20" height="64" fill="#ffffff"/>
          <rect x="224" y="44" width="20" height="8" fill="#ef4444"/>
          <rect x="224" y="64" width="20" height="8" fill="#ef4444"/>
          <rect x="222" y="20" width="24" height="8" fill="#fbbf24"/>
          <rect x="228" y="12" width="12" height="8" fill="#38bdf8"/>
        </g>
      </svg>
    `;
  }

  return { minifig, slime, item, mcBlock, castleScene, nceVillageScene };
})();
