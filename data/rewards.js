// Sandbox Base Blocks, LEGO Pieces, Blueprints & Real-world Emerald Rewards
window.REWARDS_DATA = {
  blocks: [
    { id: "grass", name: "草方块", icon: "🟩", bg: "linear-gradient(180deg, #55b83b 0%, #55b83b 35%, #8b5a2b 35%, #744921 100%)", cost: 0, free: true },
    { id: "wood", name: "橡木板", icon: "🟫", bg: "linear-gradient(180deg, #c9965b 0%, #b17d42 100%)", cost: 0, free: true },
    { id: "stone", name: "圆石块", icon: "🪨", bg: "linear-gradient(135deg, #94a3b8 0%, #64748b 100%)", cost: 0, free: true },
    { id: "lego-red", name: "乐高红砖", icon: "🟥", bg: "#ef4444", cost: 0, free: true },
    { id: "lego-blue", name: "乐高蓝砖", icon: "🟦", bg: "#2563eb", cost: 0, free: true },
    { id: "lego-yellow", name: "乐高黄砖", icon: "🟨", bg: "#facc15", cost: 5 },
    { id: "glass", name: "透明玻璃", icon: "🪟", bg: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)", cost: 8 },
    { id: "torch", name: "红石火把", icon: "🔥", bg: "#fef3c7", cost: 10 },
    { id: "tree", name: "方块橡树", icon: "🌲", bg: "#dcfce7", cost: 10 },
    { id: "diamond", name: "钻石方块", icon: "💎", bg: "linear-gradient(135deg, #67e8f9 0%, #0284c7 100%)", cost: 18 },
    { id: "gold", name: "黄金方块", icon: "🪙", bg: "linear-gradient(135deg, #fde047 0%, #d97706 100%)", cost: 18 },
    { id: "wolf", name: "忠诚小狼", icon: "🐺", bg: "#f1f5f9", cost: 22 },
    { id: "minifig", name: "乐高骑士", icon: "🤖", bg: "#ede9fe", cost: 25 },
    { id: "trophy", name: "英语冠军杯", icon: "🏆", bg: "#fef9c3", cost: 35 }
  ],

  blueprints: [
    {
      id: "starter-cabin",
      name: "像素小木屋模板",
      cells: {
        "6-0": "grass", "6-1": "grass", "6-2": "grass", "6-3": "grass", "6-4": "grass", "6-5": "grass",
        "6-6": "grass", "6-7": "grass", "6-8": "grass", "6-9": "grass", "6-10": "grass", "6-11": "grass",
        "5-3": "wood", "5-4": "wood", "5-5": "wood", "5-6": "wood", "5-7": "wood",
        "4-3": "wood", "4-4": "lego-blue", "4-5": "wood", "4-6": "lego-blue", "4-7": "wood",
        "3-3": "wood", "3-4": "wood", "3-5": "wood", "3-6": "wood", "3-7": "wood",
        "2-4": "lego-red", "2-5": "lego-red", "2-6": "lego-red"
      }
    },
    {
      id: "lego-castle",
      name: "乐高迷你城堡模板",
      cells: {
        "6-0": "grass", "6-1": "grass", "6-2": "grass", "6-3": "grass", "6-4": "grass", "6-5": "grass",
        "6-6": "grass", "6-7": "grass", "6-8": "grass", "6-9": "grass", "6-10": "grass", "6-11": "grass",
        "5-2": "stone", "5-3": "stone", "5-4": "stone", "5-5": "wood", "5-6": "stone", "5-7": "stone", "5-8": "stone",
        "4-2": "stone", "4-3": "lego-blue", "4-4": "stone", "4-5": "wood", "4-6": "stone", "4-7": "lego-blue", "4-8": "stone",
        "3-2": "stone", "3-3": "stone", "3-4": "stone", "3-5": "stone", "3-6": "stone", "3-7": "stone", "3-8": "stone",
        "2-2": "lego-red", "2-4": "lego-red", "2-6": "lego-red", "2-8": "lego-red"
      }
    }
  ],

  defaultRealRewards: [
    { id: "rr-1", title: "畅玩 20 分钟《我的世界》", cost: 30, icon: "🎮" },
    { id: "rr-2", title: "自选一杯喜欢喝的奶茶 / 零食", cost: 40, icon: "🧋" },
    { id: "rr-3", title: "兑换一盒小乐高 / 盲袋人仔", cost: 100, icon: "🧱" }
  ]
};
