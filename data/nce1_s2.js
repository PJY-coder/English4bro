// Stage 2 of New Concept English Book 1 (Lessons 25-48, 12 paired units)
window.NCE1_DATA.lessons.push(
  {
    id: "nce-25",
    stage: 2,
    code: "Lesson 25-26",
    title: "Mrs. Smith's kitchen 史密斯太太的厨房",
    grammarTitle: "There is a... 存在句型 & 方位介词",
    pepBridge: "联动新PEP四上 Home & Kitchen（房间布局与物品方位描述）",
    sceneDesc: "走进史密斯太太的小厨房，看看冰箱、电灶、桌子都在哪儿……",
    teacherSummary: "《新概念1》语法详解 · Lesson 25-26 核心目标：① 掌握单数存在句 There is a/an + 单数名词 + 方位短语，表示“某处有某物”；② 掌握定冠词 the 的回指用法（第一次提用 a，再次提用 the）；③ 熟练运用方位介词短语 on the right / on the left / in the middle of。",
    words: [
      {
        id: "nw-25-kitchen", en: "kitchen", pos: "n.", zh: "厨房，灶间", ipa: "/ˈkɪtʃɪn/", icon: "kitchen",
        chunks: [{ t: "k", s: "/k/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "tch", s: "/tʃ/", k: "d" }, { t: "en", s: "/ɪn/", k: "s" }],
        tip: "tch 组合发 /tʃ/，和 catch、watch 一样！",
        exampleEn: "Mrs. Smith's kitchen is small.", exampleZh: "史密斯太太的厨房很小。"
      },
      {
        id: "nw-25-refrigerator", en: "refrigerator", pos: "n.", zh: "电冰箱，冷藏库", ipa: "/rɪˈfrɪdʒəreɪtə/", icon: "kitchen",
        chunks: [{ t: "re", s: "/rɪ/", k: "c" }, { t: "fri", s: "/frɪ/", k: "v" }, { t: "ge", s: "/dʒə/", k: "d" }, { t: "ra", s: "/reɪ/", k: "v" }, { t: "tor", s: "/tə/", k: "s" }],
        tip: "口语中常简称为 fridge，长单词按音节切分超好记！",
        exampleEn: "There is a refrigerator in the kitchen.", exampleZh: "厨房里有一台电冰箱。"
      },
      {
        id: "nw-25-right", en: "right", pos: "n./adj./adv.", zh: "右边；正确的，合适的；正好", ipa: "/raɪt/", icon: "speech",
        chunks: [{ t: "r", s: "/r/", k: "c" }, { t: "igh", s: "/aɪ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
        tip: "igh 发长音 /aɪ/，短语 on the right = 在右边！",
        exampleEn: "The refrigerator is on the right.", exampleZh: "电冰箱在右边。"
      },
      {
        id: "nw-25-electric", en: "electric", pos: "adj.", zh: "带电的，电动的，用电的", ipa: "/ɪˈlektrɪk/", icon: "light",
        chunks: [{ t: "e", s: "/ɪ/", k: "v" }, { t: "lec", s: "/lek/", k: "c" }, { t: "tric", s: "/trɪk/", k: "s" }],
        tip: "以元音音素 /ɪ/ 开头，前面加冠词要用 an electric cooker！",
        exampleEn: "There is an electric cooker in the kitchen.", exampleZh: "厨房里有一个电灶。"
      },
      {
        id: "nw-25-left", en: "left", pos: "n./adj.", zh: "左边；左边的，左侧的", ipa: "/left/", icon: "speech",
        chunks: [{ t: "l", s: "/l/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "ft", s: "/ft/", k: "d" }],
        tip: "与 right 相对，on the left = 在左边！",
        exampleEn: "The cooker is on the left.", exampleZh: "电灶在左边。"
      },
      {
        id: "nw-25-cooker", en: "cooker", pos: "n.", zh: "炉子，炊具，厨灶", ipa: "/ˈkʊkə/", icon: "kitchen",
        chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "oo", s: "/ʊ/", k: "v" }, { t: "k", s: "/k/", k: "c" }, { t: "er", s: "/ə/", k: "s" }],
        tip: "注意！cook 是“厨师”，cooker 是“厨具/炉灶”，别弄混啦！",
        exampleEn: "The electric cooker is blue.", exampleZh: "那个电灶是蓝色的。"
      },
      {
        id: "nw-25-middle", en: "middle", pos: "n./adj.", zh: "中间，中央；中间的", ipa: "/ˈmɪdl/", icon: "desk",
        chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "ddle", s: "/dl/", k: "s" }],
        tip: "高频固定搭配：in the middle of（在……的中间）！",
        exampleEn: "There is a table in the middle of the room.", exampleZh: "房间中央有一张桌子。"
      },
      {
        id: "nw-25-bottle", en: "bottle", pos: "n.", zh: "瓶子，一瓶（的量）", ipa: "/ˈbɒtl/", icon: "bowl",
        chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "ttle", s: "/tl/", k: "s" }],
        tip: "以 -tle 结尾发 /tl/，a bottle of milk = 一瓶牛奶！",
        exampleEn: "There is a bottle on the table.", exampleZh: "桌子上有一个瓶子。"
      },
      {
        id: "nw-25-cup", en: "cup", pos: "n.", zh: "茶杯，杯子，奖杯", ipa: "/kʌp/", icon: "bowl",
        chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
        tip: "u 在闭音节发短音 /ʌ/，指带把手的杯子！",
        exampleEn: "The cup is clean.", exampleZh: "这个杯子是干净的。"
      }
    ],
    dialogue: [
      {
        speaker: "旁白", avatar: "villager", side: "left",
        en: "Mrs. Smith's kitchen is small. There is a refrigerator in the kitchen.", zh: "史密斯太太的厨房很小。厨房里有一台电冰箱。",
        xray: [
          { en: "There is", zh: "有（单数）", color: "red" },
          { en: "a refrigerator", zh: "一台电冰箱", color: "green" },
          { en: "in the kitchen.", zh: "在厨房里", color: "purple" }
        ],
        grammar: {
          point: "存在句型：There is a/an + 单数名词 + 地点",
          rule: "语法详解：英语表达“某地有某物”不用 have，而用 There be 句型！后面接单数可数名词时用 There is a/an...，地点状语通常放在句尾。",
          pattern: "There is a desk in the bedroom."
        }
      },
      {
        speaker: "艾力克斯", avatar: "alex", side: "right",
        en: "The refrigerator is white. It is on the right.", zh: "冰箱是白色的。它位于右侧。",
        xray: [
          { en: "The refrigerator", zh: "那台冰箱", color: "blue" },
          { en: "is", zh: "在", color: "red" },
          { en: "on the right.", zh: "在右边", color: "purple" }
        ],
        grammar: {
          point: "定冠词 the 回指 & 方位短语 on the right",
          rule: "语法详解：① 上句首次提到用 a refrigerator，本句再次提到特指这台冰箱，改用 the refrigerator；② “在右边/左边”固定用介词 on：on the right / on the left。",
          pattern: "The window is on the left."
        }
      },
      {
        speaker: "旁白", avatar: "villager", side: "left",
        en: "There is an electric cooker in the kitchen. The cooker is blue. It is on the left.", zh: "厨房里有一个电灶。电灶是蓝色的。它位于左侧。",
        xray: [
          { en: "There is", zh: "有", color: "red" },
          { en: "an electric cooker", zh: "一个电灶", color: "green" },
          { en: "in the kitchen.", zh: "在厨房里", color: "purple" }
        ],
        grammar: {
          point: "不定冠词 an 的选用",
          rule: "语法详解：electric 以元音音素 /ɪ/ 开头，所以前面必须用 an（an electric cooker），而不能用 a！",
          pattern: "There is an old table in the room."
        }
      },
      {
        speaker: "史蒂夫", avatar: "steve", side: "right",
        en: "There is a table in the middle of the room. There is a bottle on the table.", zh: "房间的中央有一张桌子。桌子上有一个瓶子。",
        xray: [
          { en: "There is", zh: "有", color: "red" },
          { en: "a table", zh: "一张桌子", color: "green" },
          { en: "in the middle of the room.", zh: "在房间中央", color: "purple" }
        ],
        grammar: {
          point: "方位短语：in the middle of & on",
          rule: "语法详解：in the middle of 表示“在……的中央”，of 后面接范围名词；on 表示“在物体表面上”（on the table）。",
          pattern: "There is a cup on the desk."
        }
      },
      {
        speaker: "艾力克斯", avatar: "alex", side: "right",
        en: "The bottle is empty. There is a cup on the table, too. The cup is clean.", zh: "瓶子是空的。桌子上也有一个杯子。杯子很干净。",
        xray: [
          { en: "The bottle", zh: "那个瓶子", color: "blue" },
          { en: "is", zh: "是", color: "red" },
          { en: "empty.", zh: "空的", color: "green" }
        ],
        grammar: {
          point: "too 放句尾表“也”",
          rule: "语法详解：肯定句末尾加逗号和 too，表示“也”（There is a cup on the table, too.），使连续描述更自然。",
          pattern: "There is a fork on the table, too."
        }
      }
    ],
    hinge: {
      title: "乐高存在句：There is 把物品“摆进”房间",
      explain: "中文说“厨房里有一台冰箱”，英语把“There is + 物品”放前面，地点放后面！",
      stateA: {
        label: "单数物品存在",
        bricks: [
          { en: "There is", zh: "有", color: "red" },
          { en: "a bottle", zh: "一个瓶子", color: "green" },
          { en: "on the table.", zh: "在桌子上", color: "purple" }
        ],
        full: "There is a bottle on the table."
      },
      stateB: {
        label: "指明具体方位",
        bricks: [
          { en: "The cooker", zh: "那个电灶", color: "blue" },
          { en: "is", zh: "在", color: "red" },
          { en: "on the left.", zh: "在左边", color: "purple" }
        ],
        full: "The cooker is on the left."
      },
      makePrompt: {
        goal: "用「There is a/an ... in/on ...」介绍房间里的一件物品！",
        placeholder: "例如：There is a cup on the table.",
        keywords: ["there is", "on", "in"],
        slots: [
          { label: "选存在句头", options: ["There is a bottle", "There is a cup", "There is an electric cooker", "There is a table"] },
          { label: "选方位地点", options: ["on the table.", "in the kitchen.", "on the right.", "in the middle of the room."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-25-1", zh: "厨房里有一台电冰箱。", en: "There is a refrigerator in the kitchen.",
        tip: "There is 放句首表“有”，地点 in the kitchen 放最后！",
        bricks: [
          { en: "There is", zh: "有", color: "red", role: "存在句头" },
          { en: "a refrigerator", zh: "一台电冰箱", color: "green", role: "单数物品" },
          { en: "in the kitchen.", zh: "在厨房里", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-25-2", zh: "房间中央有一张桌子。", en: "There is a table in the middle of the room.",
        tip: "in the middle of = 在……的中央，整块打包放句尾！",
        bricks: [
          { en: "There is", zh: "有", color: "red", role: "存在句头" },
          { en: "a table", zh: "一张桌子", color: "green", role: "单数物品" },
          { en: "in the middle of", zh: "在……中央", color: "yellow", role: "方位短语" },
          { en: "the room.", zh: "这个房间", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-25-3", zh: "那个电灶在左边。", en: "The cooker is on the left.",
        tip: "再次提到用 the，在左边用 on the left！",
        bricks: [
          { en: "The cooker", zh: "那个电灶", color: "blue", role: "主角" },
          { en: "is", zh: "在", color: "red", role: "连接" },
          { en: "on the left.", zh: "在左边", color: "purple", role: "方位" }
        ]
      }
    ]
  },

  {
    id: "nce-27",
    stage: 2,
    code: "Lesson 27-28",
    title: "Mrs. Smith's living room 史密斯太太的客厅",
    grammarTitle: "There are some... 复数存在句 & 复数方位",
    pepBridge: "联动新PEP四上 My Home（客厅家具、some/any 与复数方位）",
    sceneDesc: "来到宽敞的客厅，数一数电视机、扶手椅、杂志和墙上的画都在哪里……",
    teacherSummary: "《新概念1》语法详解 · Lesson 27-28 核心目标：① 掌握复数存在句 There are some + 复数名词 + 地点；② 掌握疑问句 Are there any...? 与否定句 There aren't any...（some 用于肯定句，any 用于疑问和否定句）；③ 掌握方位介词 near / on the wall / near the window。",
    words: [
      {
        id: "nw-27-living-room", en: "living room", pos: "n.", zh: "客厅，起居室", ipa: "/ˈlɪvɪŋ ruːm/", icon: "bedroom",
        chunks: [{ t: "liv", s: "/lɪv/", k: "c" }, { t: "ing", s: "/ɪŋ/", k: "s" }, { t: " room", s: "/ruːm/", k: "v" }],
        tip: "live 去掉 e 加 ing 变成 living，用来起居待客的房间就是客厅！",
        exampleEn: "Mrs. Smith's living room is large.", exampleZh: "史密斯太太的客厅很大。"
      },
      {
        id: "nw-27-near", en: "near", pos: "prep./adj.", zh: "靠近，在……附近；近的", ipa: "/nɪə/", icon: "window",
        chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "ear", s: "/ɪə/", k: "v" }],
        tip: "ear 组合发 /ɪə/，和 hear、dear 押韵！",
        exampleEn: "There is a television near the window.", exampleZh: "窗户附近有一台电视机。"
      },
      {
        id: "nw-27-window", en: "window", pos: "n.", zh: "窗户，橱窗", ipa: "/ˈwɪndəʊ/", icon: "window",
        chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "n", s: "/n/", k: "c" }, { t: "dow", s: "/dəʊ/", k: "v" }],
        tip: "ow 在词尾常发 /əʊ/，比如 yellow、snow、window！",
        exampleEn: "The armchairs are near the window.", exampleZh: "扶手椅在窗户附近。"
      },
      {
        id: "nw-27-armchair", en: "armchair", pos: "n.", zh: "扶手椅，单人沙发", ipa: "/ˈɑːmtʃeə/", icon: "desk",
        chunks: [{ t: "arm", s: "/ɑːm/", k: "v" }, { t: "ch", s: "/tʃ/", k: "d" }, { t: "air", s: "/eə/", k: "v" }],
        tip: "合成词：arm（手臂）+ chair（椅子）= 带扶手的椅子！",
        exampleEn: "There are some armchairs in the room.", exampleZh: "房间里有一些扶手椅。"
      },
      {
        id: "nw-27-magazine", en: "magazine", pos: "n.", zh: "杂志，期刊", ipa: "/ˌmæɡəˈziːn/", icon: "book",
        chunks: [{ t: "ma", s: "/mæ/", k: "v" }, { t: "ga", s: "/ɡə/", k: "c" }, { t: "zine", s: "/ziːn/", k: "v" }],
        tip: "重音在最后一个音节 /ziːn/ 上，复数直接加 s！",
        exampleEn: "There are some magazines on the television.", exampleZh: "电视机上有一些杂志。"
      },
      {
        id: "nw-27-newspaper", en: "newspaper", pos: "n.", zh: "报纸，新闻纸", ipa: "/ˈnjuːzpeɪpə/", icon: "book",
        chunks: [{ t: "news", s: "/njuːz/", k: "v" }, { t: "pa", s: "/peɪ/", k: "v" }, { t: "per", s: "/pə/", k: "s" }],
        tip: "合成词：news（新闻）+ paper（纸）= 报纸！",
        exampleEn: "There are some newspapers on the table.", exampleZh: "桌子上有一些报纸。"
      },
      {
        id: "nw-27-picture", en: "picture", pos: "n.", zh: "图画，照片，影片", ipa: "/ˈpɪktʃə/", icon: "picture",
        chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "c", s: "/k/", k: "c" }, { t: "ture", s: "/tʃə/", k: "s" }],
        tip: "词尾 -ture 常发 /tʃə/，如 picture、future！",
        exampleEn: "There are some pictures in the room.", exampleZh: "房间里有一些画。"
      },
      {
        id: "nw-27-wall", en: "wall", pos: "n.", zh: "墙，墙壁，城墙", ipa: "/wɔːl/", icon: "classroom",
        chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "all", s: "/ɔːl/", k: "v" }],
        tip: "all 家族发 /ɔːl/：ball、tall、small、wall！挂在墙上用 on the wall！",
        exampleEn: "The pictures are on the wall.", exampleZh: "画挂在墙上。"
      },
      {
        id: "nw-27-some", en: "some", pos: "det./pron.", zh: "一些，若干，某些", ipa: "/sʌm/", icon: "toy",
        chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "o", s: "/ʌ/", k: "v" }, { t: "me", s: "/m/", k: "s" }],
        tip: "肯定句里表示“一些”用 some，变疑问/否定句要换成 any！",
        exampleEn: "There are some books on the stereo.", exampleZh: "音响上有一些书。"
      }
    ],
    dialogue: [
      {
        speaker: "旁白", avatar: "villager", side: "left",
        en: "Mrs. Smith's living room is large. There is a television in the room.", zh: "史密斯太太的客厅很大。房间里有一台电视机。",
        xray: [
          { en: "There is", zh: "有（单数）", color: "red" },
          { en: "a television", zh: "一台电视机", color: "green" },
          { en: "in the room.", zh: "在房间里", color: "purple" }
        ],
        grammar: {
          point: "单数存在句回顾：There is a...",
          rule: "语法详解：描述客厅整体陈设时，单数大件物品用 There is a + 单数名词。",
          pattern: "There is a big sofa in the living room."
        }
      },
      {
        speaker: "艾力克斯", avatar: "alex", side: "right",
        en: "The television is near the window. There are some magazines on the television.", zh: "电视机靠近窗户。电视机上放着一些杂志。",
        xray: [
          { en: "There are", zh: "有（复数）", color: "red" },
          { en: "some magazines", zh: "一些杂志", color: "green" },
          { en: "on the television.", zh: "在电视机上", color: "purple" }
        ],
        grammar: {
          point: "复数存在句：There are some + 复数名词",
          rule: "语法详解：表示“有不止一个物品”时，be 动词必须换成复数 are，后面接 some + 可数名词复数（magazines）。",
          pattern: "There are some books on the desk."
        }
      },
      {
        speaker: "史蒂夫", avatar: "steve", side: "left",
        en: "There is a table in the room. There are some newspapers on the table.", zh: "房间里有一张桌子。桌子上有一些报纸。",
        xray: [
          { en: "There are", zh: "有（复数）", color: "red" },
          { en: "some newspapers", zh: "一些报纸", color: "green" },
          { en: "on the table.", zh: "在桌子上", color: "purple" }
        ],
        grammar: {
          point: "There is 与 There are 并列对比",
          rule: "语法详解：单数名词前用 There is a...，复数名词前用 There are some...，主谓一致是核心！",
          pattern: "There are some cups on the table."
        }
      },
      {
        speaker: "艾力克斯", avatar: "alex", side: "right",
        en: "There are some armchairs in the room. The armchairs are near the table.", zh: "房间里有一些扶手椅。扶手椅在桌子附近。",
        xray: [
          { en: "The armchairs", zh: "那些扶手椅", color: "blue" },
          { en: "are", zh: "在", color: "red" },
          { en: "near the table.", zh: "在桌子附近", color: "purple" }
        ],
        grammar: {
          point: "复数名词回指 + are + 方位",
          rule: "语法详解：再次提到复数物品时，用 The + 复数名词 + are + 方位短语（near the table）。",
          pattern: "The chairs are near the window."
        }
      },
      {
        speaker: "史蒂夫", avatar: "steve", side: "left",
        en: "Are there any pictures on the wall? Yes, there are some pictures on the wall.", zh: "墙上有画吗？是的，墙上有一些画。",
        xray: [
          { en: "Are there", zh: "有……吗", color: "red" },
          { en: "any pictures", zh: "一些画", color: "yellow" },
          { en: "on the wall?", zh: "在墙上", color: "purple" }
        ],
        grammar: {
          point: "复数存在句疑问式：Are there any...?",
          rule: "语法详解：There are some... 变一般疑问句时两步走：① 把 Are 提到 there 前面；② 把 some 变成 any！",
          pattern: "Are there any magazines on the desk?"
        }
      }
    ],
    hinge: {
      title: "乐高变身：some（肯定）↔ any（疑问/否定）",
      explain: "复数物品用 There are；肯定句带 some，一变疑问或否定句立刻把 some 换成 any！",
      stateA: {
        label: "肯定句（some）",
        bricks: [
          { en: "There are", zh: "有", color: "red" },
          { en: "some pictures", zh: "一些画", color: "green" },
          { en: "on the wall.", zh: "在墙上", color: "purple" }
        ],
        full: "There are some pictures on the wall."
      },
      stateB: {
        label: "疑问句（any）",
        bricks: [
          { en: "Are there", zh: "有……吗", color: "red" },
          { en: "any pictures", zh: "任何画", color: "yellow" },
          { en: "on the wall?", zh: "在墙上", color: "purple" }
        ],
        full: "Are there any pictures on the wall?"
      },
      makePrompt: {
        goal: "用「There are some ...」或「Are there any ...?」描述客厅里的多件物品！",
        placeholder: "例如：There are some magazines on the table.",
        keywords: ["there are", "are there", "some", "any"],
        slots: [
          { label: "选句型头", options: ["There are some", "Are there any"] },
          { label: "选复数物品", options: ["magazines", "newspapers", "armchairs", "pictures"] },
          { label: "选位置", options: ["on the table.", "on the wall?", "near the window.", "in the living room."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-27-1", zh: "电视机上有一些杂志。", en: "There are some magazines on the television.",
        tip: "magazines 是复数，所以用 There are some！",
        bricks: [
          { en: "There are", zh: "有（复数）", color: "red", role: "存在句头" },
          { en: "some magazines", zh: "一些杂志", color: "green", role: "复数物品" },
          { en: "on the television.", zh: "在电视机上", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-27-2", zh: "那些扶手椅在桌子附近。", en: "The armchairs are near the table.",
        tip: "复数主语配 are，near 表示“在……附近”！",
        bricks: [
          { en: "The armchairs", zh: "那些扶手椅", color: "blue", role: "复数主角" },
          { en: "are", zh: "在", color: "red", role: "连接" },
          { en: "near the table.", zh: "在桌子附近", color: "purple", role: "方位" }
        ]
      },
      {
        id: "s-nce-27-3", zh: "墙上有画吗？", en: "Are there any pictures on the wall?",
        tip: "疑问句 Are 提前，some 自动切换成 any！",
        bricks: [
          { en: "Are there", zh: "有……吗", color: "red", role: "疑问句头" },
          { en: "any pictures", zh: "一些画", color: "yellow", role: "复数物品" },
          { en: "on the wall?", zh: "在墙上", color: "purple", role: "地点" }
        ]
      }
    ]
  },

  {
    id: "nce-29",
    stage: 2,
    code: "Lesson 29-30",
    title: "Come in, Amy. 进来，艾米。",
    grammarTitle: "must 情态动词 & 祈使句（做家务指令）",
    pepBridge: "联动新PEP四上 Cleaning the Classroom（打扫卫生与礼貌指令）",
    sceneDesc: "卧室太乱啦！琼斯太太请艾米帮忙开窗透气、整理床铺、扫地除尘……",
    teacherSummary: "《新概念1》语法详解 · Lesson 29-30 核心目标：① 掌握情态动词 must + 动词原形（表示“必须做某事”，无人称变化）；② 掌握肯定祈使句（动词原形开头，如 Open the window. / Sweep the floor.）；③ 掌握日常家务动词短语（make the bed, dust the dressing table, air the room）。",
    words: [
      {
        id: "nw-29-shut", en: "shut", pos: "v.", zh: "关上，关闭，合拢", ipa: "/ʃʌt/", icon: "window",
        chunks: [{ t: "sh", s: "/ʃ/", k: "d" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
        tip: "和 close 是近义词，Shut the door! = 关上门！",
        exampleEn: "Shut the door, please.", exampleZh: "请关上门。"
      },
      {
        id: "nw-29-bedroom", en: "bedroom", pos: "n.", zh: "卧室，寝室", ipa: "/ˈbedruːm/", icon: "bedroom",
        chunks: [{ t: "bed", s: "/bed/", k: "c" }, { t: "room", s: "/ruːm/", k: "v" }],
        tip: "合成词：bed（床）+ room（房间）= 卧室！",
        exampleEn: "This bedroom is very untidy.", exampleZh: "这间卧室非常凌乱。"
      },
      {
        id: "nw-29-untidy", en: "untidy", pos: "adj.", zh: "乱的，不整齐的", ipa: "/ʌnˈtaɪdi/", icon: "sweep",
        chunks: [{ t: "un", s: "/ʌn/", k: "d" }, { t: "ti", s: "/taɪ/", k: "v" }, { t: "dy", s: "/di/", k: "s" }],
        tip: "否定前缀 un- + tidy（整齐的）= 不整齐的、凌乱的！",
        exampleEn: "The bedroom is very untidy.", exampleZh: "卧室非常乱。"
      },
      {
        id: "nw-29-must", en: "must", pos: "modal v.", zh: "必须，应当，一定", ipa: "/mʌst/", icon: "speech",
        chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "st", s: "/st/", k: "d" }],
        tip: "情态动词“大Boss”，后面永远直接跟动词原形！",
        exampleEn: "What must I do, Mrs. Jones?", exampleZh: "琼斯太太，我必须做什么？"
      },
      {
        id: "nw-29-open", en: "open", pos: "v./adj.", zh: "打开；开着的，开放的", ipa: "/ˈəʊpən/", icon: "window",
        chunks: [{ t: "o", s: "/əʊ/", k: "v" }, { t: "p", s: "/p/", k: "c" }, { t: "en", s: "/ən/", k: "s" }],
        tip: "反义词是 shut / close，Open the window! = 打开窗户！",
        exampleEn: "Open the window and air the room.", exampleZh: "打开窗户给房间通通风。"
      },
      {
        id: "nw-29-air", en: "air", pos: "v./n.", zh: "给……通风，晾干；空气", ipa: "/eə/", icon: "windy",
        chunks: [{ t: "air", s: "/eə/", k: "v" }],
        tip: "既能当名词“空气”，也能当动词“给房间通风”！",
        exampleEn: "Then air the room.", exampleZh: "然后给房间通通风。"
      },
      {
        id: "nw-29-wardrobe", en: "wardrobe", pos: "n.", zh: "大衣柜，衣橱", ipa: "/ˈwɔːdrəʊb/", icon: "coat",
        chunks: [{ t: "war", s: "/wɔː/", k: "v" }, { t: "d", s: "/d/", k: "c" }, { t: "robe", s: "/rəʊb/", k: "v" }],
        tip: "put ... in the wardrobe = 把……放进大衣柜！",
        exampleEn: "Put these clothes in the wardrobe.", exampleZh: "把这些衣服放进衣柜里。"
      },
      {
        id: "nw-29-dust", en: "dust", pos: "v./n.", zh: "掸掉灰尘；灰尘，尘土", ipa: "/dʌst/", icon: "cleaner",
        chunks: [{ t: "d", s: "/d/", k: "c" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "st", s: "/st/", k: "d" }],
        tip: "和 air 一样名动兼类：dust the table = 擦掉桌子上的灰尘！",
        exampleEn: "Dust the dressing table.", exampleZh: "掸掉梳妆台上的灰尘。"
      },
      {
        id: "nw-29-sweep", en: "sweep", pos: "v.", zh: "扫，清扫，席卷", ipa: "/swiːp/", icon: "sweep",
        chunks: [{ t: "sw", s: "/sw/", k: "d" }, { t: "ee", s: "/iː/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
        tip: "ee 发长音 /iː/，sweep the floor = 扫地！",
        exampleEn: "Then sweep the floor.", exampleZh: "然后扫扫地。"
      }
    ],
    dialogue: [
      {
        speaker: "琼斯太太", avatar: "villager", side: "left",
        en: "Come in, Amy. Shut the door, please. This bedroom's very untidy.", zh: "进来，艾米。请把门关上。这间卧室太乱了。",
        xray: [
          { en: "Shut", zh: "关上（动词原形）", color: "red" },
          { en: "the door,", zh: "门", color: "green" },
          { en: "please.", zh: "请", color: "yellow" }
        ],
        grammar: {
          point: "肯定祈使句：动词原形 + 宾语",
          rule: "语法详解：向别人发出请求、命令或指示时，省略主语 you，直接用动词原形开头（Come in / Shut the door），加上 please 更有礼貌。",
          pattern: "Open the window, please."
        }
      },
      {
        speaker: "艾米", avatar: "alex", side: "right",
        en: "What must I do, Mrs. Jones?", zh: "琼斯太太，我应该做些什么呢？",
        xray: [
          { en: "What", zh: "什么", color: "yellow" },
          { en: "must", zh: "必须", color: "red" },
          { en: "I", zh: "我", color: "blue" },
          { en: "do?", zh: "做（原形）", color: "green" }
        ],
        grammar: {
          point: "情态动词 must 的特殊疑问句",
          rule: "语法详解：结构为 What + must + 主语 + 动词原形？must 是情态动词，后面的动词永远保持原形（do），不需要加 s 或 ing！",
          pattern: "What must we do now?"
        }
      },
      {
        speaker: "琼斯太太", avatar: "villager", side: "left",
        en: "Open the window and air the room. Then put these clothes in the wardrobe.", zh: "打开窗户，给房间通通风。然后把这些衣服放进衣柜里。",
        xray: [
          { en: "Open the window", zh: "打开窗户", color: "red" },
          { en: "and", zh: "并且", color: "yellow" },
          { en: "air the room.", zh: "给房间通风", color: "green" }
        ],
        grammar: {
          point: "并列祈使句与顺序词 Then",
          rule: "语法详解：用 and 连接两个连续动作（Open ... and air ...），用 Then（然后）引出下一步指令，条理清晰。",
          pattern: "Put the books on the desk."
        }
      },
      {
        speaker: "琼斯太太", avatar: "villager", side: "left",
        en: "Then make the bed. Dust the dressing table. Then sweep the floor.", zh: "然后把床整理一下。掸掉梳妆台上的灰尘。再扫扫地。",
        xray: [
          { en: "make the bed", zh: "整理床铺", color: "green" },
          { en: "sweep", zh: "清扫", color: "red" },
          { en: "the floor.", zh: "地板", color: "blue" }
        ],
        grammar: {
          point: "高频家务固定搭配",
          rule: "语法详解：make the bed 不是“造床”，而是“整理床铺/铺床”；sweep the floor = 扫地；dust the table = 掸桌子的灰。",
          pattern: "You must make the bed and sweep the floor."
        }
      }
    ],
    hinge: {
      title: "乐高指令机：动词原形开头的祈使句 ↔ must 必须做",
      explain: "发指令直接拿动词原形打头；说“必须做某事”就在主语后卡上 must + 动词原形！",
      stateA: {
        label: "直接祈使句",
        bricks: [
          { en: "Open", zh: "打开", color: "red" },
          { en: "the window,", zh: "窗户", color: "green" },
          { en: "please.", zh: "请", color: "yellow" }
        ],
        full: "Open the window, please."
      },
      stateB: {
        label: "must 必须做",
        bricks: [
          { en: "I", zh: "我", color: "blue" },
          { en: "must", zh: "必须", color: "red" },
          { en: "sweep the floor.", zh: "扫地", color: "green" }
        ],
        full: "I must sweep the floor."
      },
      makePrompt: {
        goal: "用「must + 动词原形」或祈使句写一句打扫房间的指令！",
        placeholder: "例如：I must make the bed. 或 Sweep the floor, please.",
        keywords: ["must", "open", "shut", "sweep", "make", "dust"],
        slots: [
          { label: "选开头", options: ["I must", "You must", "Please"] },
          { label: "选家务动作", options: ["open the window.", "make the bed.", "sweep the floor.", "shut the door.", "air the room."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-29-1", zh: "琼斯太太，我必须做什么？", en: "What must I do, Mrs. Jones?",
        tip: "What + must + 主语 + 动词原形，问“我该做什么”！",
        bricks: [
          { en: "What", zh: "什么", color: "yellow", role: "疑问词" },
          { en: "must", zh: "必须", color: "red", role: "情态动词" },
          { en: "I", zh: "我", color: "blue", role: "主语" },
          { en: "do,", zh: "做", color: "green", role: "动词原形" },
          { en: "Mrs. Jones?", zh: "琼斯太太", color: "purple", role: "称呼" }
        ]
      },
      {
        id: "s-nce-29-2", zh: "打开窗户并给房间通风。", en: "Open the window and air the room.",
        tip: "两个动词原形 Open 和 air 用 and 连成祈使句！",
        bricks: [
          { en: "Open", zh: "打开", color: "red", role: "动作1" },
          { en: "the window", zh: "窗户", color: "green", role: "宾语1" },
          { en: "and", zh: "并且", color: "yellow", role: "连接词" },
          { en: "air the room.", zh: "给房间通风", color: "blue", role: "动作2" }
        ]
      },
      {
        id: "s-nce-29-3", zh: "然后整理床铺并扫地。", en: "Then make the bed and sweep the floor.",
        tip: "make the bed = 整理床铺，sweep the floor = 扫地！",
        bricks: [
          { en: "Then", zh: "然后", color: "yellow", role: "顺序词" },
          { en: "make the bed", zh: "整理床铺", color: "red", role: "家务1" },
          { en: "and", zh: "并且", color: "orange", role: "连接" },
          { en: "sweep the floor.", zh: "扫地", color: "green", role: "家务2" }
        ]
      }
    ]
  },

  {
    id: "nce-31",
    stage: 2,
    code: "Lesson 31-32",
    title: "Where's Sally? 萨莉在哪里？",
    grammarTitle: "现在进行时 be + doing（正在做某事）",
    pepBridge: "联动新PEP五下 Unit 5-6（正在进行的动作 be + V-ing）",
    sceneDesc: "杰克在花园里寻找萨莉和蒂姆，原来蒂姆正爬树，小狗正追着猫跑……",
    teacherSummary: "《新概念1》语法详解 · Lesson 31-32 核心目标：① 正式开启现在进行时：主语 + am/is/are + 动词-ing，表示说话此刻正在发生的动作；② 掌握特殊疑问句 What is he/she doing?；③ 掌握动词变 -ing 的三大规则（直接加 -ing / 去不发音 e 加 -ing / 重读闭音节双写尾字母加 -ing，如 sit → sitting, run → running）。",
    words: [
      {
        id: "nw-31-garden", en: "garden", pos: "n.", zh: "花园，果园，菜园", ipa: "/ˈɡɑːdn/", icon: "park",
        chunks: [{ t: "g", s: "/ɡ/", k: "c" }, { t: "ar", s: "/ɑː/", k: "v" }, { t: "den", s: "/dn/", k: "s" }],
        tip: "ar 发长音 /ɑː/，in the garden = 在花园里！",
        exampleEn: "She's in the garden, Jack.", exampleZh: "杰克，她在花园里。"
      },
      {
        id: "nw-31-under", en: "under", pos: "prep.", zh: "在……下面，在……以下", ipa: "/ˈʌndə/", icon: "park",
        chunks: [{ t: "u", s: "/ʌ/", k: "v" }, { t: "n", s: "/n/", k: "c" }, { t: "der", s: "/də/", k: "s" }],
        tip: "方位介词三剑客：in（里面）、on（上面）、under（下面）！",
        exampleEn: "She's sitting under the tree.", exampleZh: "她正坐在树下。"
      },
      {
        id: "nw-31-tree", en: "tree", pos: "n.", zh: "树，树木", ipa: "/triː/", icon: "park",
        chunks: [{ t: "tr", s: "/tr/", k: "d" }, { t: "ee", s: "/iː/", k: "v" }],
        tip: "tr 发 /tr/，ee 发长音 /iː/，climb the tree = 爬树！",
        exampleEn: "He's climbing the tree.", exampleZh: "他正在爬树。"
      },
      {
        id: "nw-31-climb", en: "climb", pos: "v.", zh: "爬，攀登，攀爬", ipa: "/klaɪm/", icon: "pe",
        chunks: [{ t: "cl", s: "/kl/", k: "d" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "mb", s: "/m/", k: "d" }],
        tip: "注意！末尾字母 b 不发音，读 /klaɪm/，现在分词 climbing！",
        exampleEn: "Tim is climbing the tree.", exampleZh: "蒂姆正在爬树。"
      },
      {
        id: "nw-31-run", en: "run", pos: "v.", zh: "跑，奔跑，经营", ipa: "/rʌn/", icon: "pe",
        chunks: [{ t: "r", s: "/r/", k: "c" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
        tip: "变 -ing 要双写 n：running！run after = 追赶！",
        exampleEn: "The dog is running across the grass.", exampleZh: "小狗正跑过草地。"
      },
      {
        id: "nw-31-grass", en: "grass", pos: "n.", zh: "草，草地，草坪", ipa: "/ɡrɑːs/", icon: "plant",
        chunks: [{ t: "gr", s: "/ɡr/", k: "d" }, { t: "a", s: "/ɑː/", k: "v" }, { t: "ss", s: "/s/", k: "d" }],
        tip: "不可数名词，不能加 s 变复数，across the grass = 穿过草地！",
        exampleEn: "It's running across the grass.", exampleZh: "它正跑过草地。"
      },
      {
        id: "nw-31-after", en: "after", pos: "prep./conj.", zh: "在……之后；追赶", ipa: "/ˈɑːftə/", icon: "dog",
        chunks: [{ t: "a", s: "/ɑː/", k: "v" }, { t: "f", s: "/f/", k: "c" }, { t: "ter", s: "/tə/", k: "s" }],
        tip: "run after = 追逐、追赶（像小狗追小猫）！",
        exampleEn: "It's running after a cat.", exampleZh: "它正在追一只猫。"
      },
      {
        id: "nw-31-sit", en: "sit", pos: "v.", zh: "坐，坐下，位于", ipa: "/sɪt/", icon: "desk",
        chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
        tip: "重读闭音节，变 -ing 必须双写 t → sitting！",
        exampleEn: "Sally is sitting under the tree.", exampleZh: "萨莉正坐在树下。"
      },
      {
        id: "nw-31-cat", en: "cat", pos: "n.", zh: "猫，猫科动物", ipa: "/kæt/", icon: "cat",
        chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
        tip: "经典 CVC 短元音词，a 发大口 /æ/！",
        exampleEn: "The dog is running after a cat.", exampleZh: "那只狗正在追一只猫。"
      }
    ],
    dialogue: [
      {
        speaker: "杰克", avatar: "steve", side: "left",
        en: "Where's Sally, Jean? What's she doing?", zh: "琼，萨莉在哪里？她正在做什么？",
        xray: [
          { en: "What's", zh: "什么+正在", color: "yellow" },
          { en: "she", zh: "她", color: "blue" },
          { en: "doing?", zh: "做（ing）", color: "red" }
        ],
        grammar: {
          point: "现在进行时特殊疑问句：What is + 主语 + doing?",
          rule: "语法详解：询问“某人此刻正在干什么”，用 What + am/is/are + 主语 + doing?，口语中 What is 常缩写为 What's。",
          pattern: "What is Tim doing in the garden?"
        }
      },
      {
        speaker: "琼", avatar: "alex", side: "right",
        en: "She's in the garden, Jack. She's sitting under the tree.", zh: "杰克，她在花园里。她正坐在树下。",
        xray: [
          { en: "She's", zh: "她正在", color: "blue" },
          { en: "sitting", zh: "坐着（双写t）", color: "red" },
          { en: "under the tree.", zh: "在树下", color: "purple" }
        ],
        grammar: {
          point: "现在进行时肯定句：be + V-ing（双写规则）",
          rule: "语法详解：现在进行时必须同时有 be 动词（am/is/are）和动词-ing，缺一不可！sit 以“辅+元+辅”重读闭音节结尾，双写 t 变为 sitting。",
          pattern: "He is sitting on the grass."
        }
      },
      {
        speaker: "杰克", avatar: "steve", side: "left",
        en: "Is Tim in the garden, too? What's he doing?", zh: "蒂姆也在花园里吗？他在做什么？",
        xray: [
          { en: "Is", zh: "在……吗", color: "red" },
          { en: "Tim", zh: "蒂姆", color: "blue" },
          { en: "in the garden, too?", zh: "也在花园里", color: "purple" }
        ],
        grammar: {
          point: "一般疑问句与现在进行时连问",
          rule: "语法详解：先用 Is Tim in the garden? 确认位置，再紧接 What's he doing? 追问正在进行的动作。",
          pattern: "Is the dog in the garden? What's it doing?"
        }
      },
      {
        speaker: "琼", avatar: "alex", side: "right",
        en: "Yes, he is. He's climbing the tree. And the dog is in the garden, too.", zh: "是的，他在。他正在爬树。小狗也在花园里。",
        xray: [
          { en: "He's", zh: "他正在", color: "blue" },
          { en: "climbing", zh: "爬（V-ing）", color: "red" },
          { en: "the tree.", zh: "那棵树", color: "green" }
        ],
        grammar: {
          point: "动词直接加 -ing：climb → climbing",
          rule: "语法详解：大多数动词直接加 -ing 构成现在分词（climb → climbing，read → reading），前面别忘了加 is！",
          pattern: "The boy is climbing the tree."
        }
      },
      {
        speaker: "琼", avatar: "alex", side: "right",
        en: "It's running across the grass. It's running after a cat.", zh: "它正跑过草地。它正在追一只猫。",
        xray: [
          { en: "It's", zh: "它正在", color: "blue" },
          { en: "running after", zh: "追赶", color: "red" },
          { en: "a cat.", zh: "一只猫", color: "green" }
        ],
        grammar: {
          point: "双写规则 run → running & 动词短语 run after",
          rule: "语法详解：run 也是重读闭音节，双写 n 变为 running；run across 表示“跑过（表面）”，run after 表示“追赶”。",
          pattern: "The dog is running across the grass."
        }
      }
    ],
    hinge: {
      title: "乐高进行时引擎：be 动词 + 动词-ing 双人组",
      explain: "想表达“正在做某事”，必须同时装上两块积木：be(am/is/are) + 动词-ing！",
      stateA: {
        label: "提问：正在做什么",
        bricks: [
          { en: "What is", zh: "什么+正在", color: "yellow" },
          { en: "Tim", zh: "蒂姆", color: "blue" },
          { en: "doing?", zh: "做", color: "red" }
        ],
        full: "What is Tim doing?"
      },
      stateB: {
        label: "回答：正在爬树",
        bricks: [
          { en: "He is", zh: "他正在", color: "blue" },
          { en: "climbing", zh: "爬", color: "red" },
          { en: "the tree.", zh: "那棵树", color: "green" }
        ],
        full: "He is climbing the tree."
      },
      makePrompt: {
        goal: "用「主语 + is + 动词-ing」描述花园里正在发生的动作！",
        placeholder: "例如：Sally is sitting under the tree.",
        keywords: ["is", "sitting", "climbing", "running"],
        slots: [
          { label: "选主角", options: ["Sally is", "Tim is", "The dog is"] },
          { label: "选正在做的动作", options: ["sitting under the tree.", "climbing the tree.", "running across the grass.", "running after a cat."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-31-1", zh: "她正坐在树下。", en: "She is sitting under the tree.",
        tip: "sit 变现在分词要双写 t → sitting，前面必须有 is！",
        bricks: [
          { en: "She", zh: "她", color: "blue", role: "主语" },
          { en: "is sitting", zh: "正坐着", color: "red", role: "现在进行时" },
          { en: "under the tree.", zh: "在树下", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-31-2", zh: "他正在爬树。", en: "He is climbing the tree.",
        tip: "be + climbing 表示此刻正在爬！",
        bricks: [
          { en: "He", zh: "他", color: "blue", role: "主语" },
          { en: "is climbing", zh: "正在爬", color: "red", role: "现在进行时" },
          { en: "the tree.", zh: "那棵树", color: "green", role: "宾语" }
        ]
      },
      {
        id: "s-nce-31-3", zh: "那只狗正在追一只猫。", en: "The dog is running after a cat.",
        tip: "run 双写 n 变 running，run after = 追赶！",
        bricks: [
          { en: "The dog", zh: "那只狗", color: "blue", role: "主语" },
          { en: "is running after", zh: "正在追赶", color: "red", role: "进行时短语" },
          { en: "a cat.", zh: "一只猫", color: "green", role: "宾语" }
        ]
      }
    ]
  },

  {
    id: "nce-33",
    stage: 2,
    code: "Lesson 33-34",
    title: "A fine day 晴朗的一天",
    grammarTitle: "天气表达 & 户外复数现在进行时（are + doing）",
    pepBridge: "联动新PEP四下 Unit 3 Weather（天气描述与户外活动）",
    sceneDesc: "阳光明媚的好天气！琼斯一家走到河边，看船航行、看飞机飞过桥梁……",
    teacherSummary: "《新概念1》语法详解 · Lesson 33-34 核心目标：① 掌握天气与自然场景描述（It is a fine day. / The sun is shining.）；② 掌握复数主语的现在进行时（主语复数 + are + V-ing，如 Mr. Jones and his family are walking...）；③ 掌握方位介词 over（在……正上方/越过）与 with（和……一起）。",
    words: [
      {
        id: "nw-33-day", en: "day", pos: "n.", zh: "日子，白天，一天", ipa: "/deɪ/", icon: "sun",
        chunks: [{ t: "d", s: "/d/", k: "c" }, { t: "ay", s: "/eɪ/", k: "v" }],
        tip: "ay 组合发 /eɪ/，a fine day = 晴朗的好天气！",
        exampleEn: "It is a fine day today.", exampleZh: "今天是个大晴天。"
      },
      {
        id: "nw-33-cloud", en: "cloud", pos: "n.", zh: "云，云朵", ipa: "/klaʊd/", icon: "cloudy",
        chunks: [{ t: "cl", s: "/kl/", k: "d" }, { t: "ou", s: "/aʊ/", k: "v" }, { t: "d", s: "/d/", k: "c" }],
        tip: "ou 发 /aʊ/，加 y 变成形容词 cloudy（多云的）！",
        exampleEn: "There are some clouds in the sky.", exampleZh: "天空中有几朵云。"
      },
      {
        id: "nw-33-sky", en: "sky", pos: "n.", zh: "天空，天际", ipa: "/skaɪ/", icon: "weather",
        chunks: [{ t: "sk", s: "/sk/", k: "d" }, { t: "y", s: "/aɪ/", k: "v" }],
        tip: "y 在单音节词尾发 /aɪ/，in the sky = 在天空中！",
        exampleEn: "The sun is shining in the sky.", exampleZh: "太阳在天空中照耀着。"
      },
      {
        id: "nw-33-sun", en: "sun", pos: "n.", zh: "太阳，阳光", ipa: "/sʌn/", icon: "sun",
        chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
        tip: "世界上独一无二的天体前面必须加 the：the sun！",
        exampleEn: "The sun is shining.", exampleZh: "阳光明媚（太阳正在照耀）。"
      },
      {
        id: "nw-33-shine", en: "shine", pos: "v.", zh: "照耀，发光，闪耀", ipa: "/ʃaɪn/", icon: "sun",
        chunks: [{ t: "sh", s: "/ʃ/", k: "d" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ne", s: "/n/", k: "s" }],
        tip: "以不发音的 e 结尾，变 -ing 要去 e：shine → shining！",
        exampleEn: "The sun is shining today.", exampleZh: "今天阳光灿烂。"
      },
      {
        id: "nw-33-family", en: "family", pos: "n.", zh: "家庭，家人，家属", ipa: "/ˈfæməli/", icon: "family",
        chunks: [{ t: "fa", s: "/fæ/", k: "v" }, { t: "mi", s: "/mə/", k: "c" }, { t: "ly", s: "/li/", k: "s" }],
        tip: "指家庭成员时可搭配 with his family（和他的家人一起）！",
        exampleEn: "Mr. Jones is with his family.", exampleZh: "琼斯先生和他的家人在一起。"
      },
      {
        id: "nw-33-walk", en: "walk", pos: "v./n.", zh: "走路，步行，散步", ipa: "/wɔːk/", icon: "pe",
        chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "al", s: "/ɔː/", k: "v" }, { t: "k", s: "/k/", k: "c" }],
        tip: "注意字母 l 不发音！walk over the bridge = 走过桥！",
        exampleEn: "They are walking over the bridge.", exampleZh: "他们正从桥上走过。"
      },
      {
        id: "nw-33-bridge", en: "bridge", pos: "n.", zh: "桥，桥梁", ipa: "/brɪdʒ/", icon: "community",
        chunks: [{ t: "br", s: "/br/", k: "d" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "dge", s: "/dʒ/", k: "d" }],
        tip: "dge 组合发 /dʒ/，和 fridge 押韵！",
        exampleEn: "There are some boats on the river under the bridge.", exampleZh: "桥下的河面上有一些小船。"
      },
      {
        id: "nw-33-aeroplane", en: "aeroplane", pos: "n.", zh: "飞机（英式，美式 airplane）", ipa: "/ˈeərəpleɪn/", icon: "windy",
        chunks: [{ t: "ae", s: "/eə/", k: "v" }, { t: "ro", s: "/rə/", k: "c" }, { t: "pl", s: "/pl/", k: "d" }, { t: "ane", s: "/eɪn/", k: "v" }],
        tip: "词尾 a_e 魔法 e 结构发 /eɪ/，fly over = 飞越！",
        exampleEn: "The aeroplane is flying over the river.", exampleZh: "飞机正从河上飞过。"
      }
    ],
    dialogue: [
      {
        speaker: "旁白", avatar: "villager", side: "left",
        en: "It is a fine day today. There are some clouds in the sky, but the sun is shining.", zh: "今天天气晴朗。天上有几朵云，但阳光灿烂。",
        xray: [
          { en: "The sun", zh: "太阳", color: "blue" },
          { en: "is shining.", zh: "正在照耀（去e加ing）", color: "red" }
        ],
        grammar: {
          point: "天气句型 It is a fine day & 去 e 加 -ing",
          rule: "语法详解：① 谈论天气、日期时常用非人称代词 It 作主语；② shine 以不发音的 e 结尾，变现在分词要去掉 e 再加 ing → shining！",
          pattern: "It is a fine day and the sun is shining."
        }
      },
      {
        speaker: "艾力克斯", avatar: "alex", side: "right",
        en: "Mr. Jones is with his family. They are walking over the bridge.", zh: "琼斯先生和他的家人在一起。他们正步行过桥。",
        xray: [
          { en: "They", zh: "他们", color: "blue" },
          { en: "are walking", zh: "正在步行", color: "red" },
          { en: "over the bridge.", zh: "走过桥", color: "purple" }
        ],
        grammar: {
          point: "复数现在进行时：They are + V-ing",
          rule: "语法详解：主语是复数（They / Mr. Jones and his family）时，be 动词用 are，搭配 walking 表示“正在步行”。",
          pattern: "We are walking in the park."
        }
      },
      {
        speaker: "史蒂夫", avatar: "steve", side: "left",
        en: "There are some boats on the river. Mr. Jones and his wife are looking at them.", zh: "河上有一些小船。琼斯先生和他的妻子正在看它们。",
        xray: [
          { en: "Mr. Jones and his wife", zh: "琼斯夫妇", color: "blue" },
          { en: "are looking at", zh: "正在看", color: "red" },
          { en: "them.", zh: "它们（宾格）", color: "green" }
        ],
        grammar: {
          point: "动词短语 look at + 宾格代词",
          rule: "语法详解：look 是不及物动词，“看某物”必须加介词 at（look at），介词后接人称代词宾格 them（指代上文的 some boats）。",
          pattern: "The children are looking at the birds."
        }
      },
      {
        speaker: "艾力克斯", avatar: "alex", side: "right",
        en: "Sally is looking at a big ship. The ship is going under the bridge.", zh: "萨莉正在看一艘大轮船。轮船正从桥下驶过。",
        xray: [
          { en: "The ship", zh: "大轮船", color: "blue" },
          { en: "is going", zh: "正在行进", color: "red" },
          { en: "under the bridge.", zh: "从桥下", color: "purple" }
        ],
        grammar: {
          point: "动态方位：going under the bridge",
          rule: "语法详解：go + 方位介词可以形象地表示移动方向，如 go under the bridge（从桥下穿过）。",
          pattern: "The boat is going under the bridge."
        }
      },
      {
        speaker: "史蒂夫", avatar: "steve", side: "left",
        en: "Tim is looking at an aeroplane. The aeroplane is flying over the river.", zh: "蒂姆正在看一架飞机。飞机正从河面上方飞过。",
        xray: [
          { en: "The aeroplane", zh: "那架飞机", color: "blue" },
          { en: "is flying", zh: "正在飞", color: "red" },
          { en: "over the river.", zh: "飞越河面", color: "purple" }
        ],
        grammar: {
          point: "介词 over 表示“从上方越过”",
          rule: "语法详解：over 表示在物体正上方或从上方跨过/飞越（不接触表面），与 under（在下方）正好是一对反义词！",
          pattern: "The bird is flying over the tree."
        }
      }
    ],
    hinge: {
      title: "乐高空间坐标：over（上方越过）↔ under（下方穿过）",
      explain: "搭配现在进行时，用 over 和 under 精准描述移动轨迹！",
      stateA: {
        label: "从上方飞越",
        bricks: [
          { en: "The aeroplane", zh: "飞机", color: "blue" },
          { en: "is flying", zh: "正在飞", color: "red" },
          { en: "over the river.", zh: "在河面上方", color: "purple" }
        ],
        full: "The aeroplane is flying over the river."
      },
      stateB: {
        label: "从下方穿过",
        bricks: [
          { en: "The ship", zh: "轮船", color: "blue" },
          { en: "is going", zh: "正在行驶", color: "red" },
          { en: "under the bridge.", zh: "在桥下面", color: "purple" }
        ],
        full: "The ship is going under the bridge."
      },
      makePrompt: {
        goal: "用「主语 + is/are + V-ing + over/under ...」描述户外场景！",
        placeholder: "例如：They are walking over the bridge.",
        keywords: ["is", "are", "over", "under", "shining", "walking", "flying"],
        slots: [
          { label: "选主角", options: ["They are", "The ship is", "The aeroplane is", "The sun is"] },
          { label: "选动作与方位", options: ["walking over the bridge.", "going under the bridge.", "flying over the river.", "shining in the sky."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-33-1", zh: "今天是个好天气，阳光明媚。", en: "It is a fine day and the sun is shining.",
        tip: "shine 去 e 加 ing 变成 shining！",
        bricks: [
          { en: "It is a fine day", zh: "今天天气晴朗", color: "yellow", role: "天气句" },
          { en: "and", zh: "并且", color: "orange", role: "连接" },
          { en: "the sun", zh: "太阳", color: "blue", role: "主语" },
          { en: "is shining.", zh: "正在照耀", color: "red", role: "现在进行时" }
        ]
      },
      {
        id: "s-nce-33-2", zh: "他们正步行过桥。", en: "They are walking over the bridge.",
        tip: "复数主语 They 配 are walking！",
        bricks: [
          { en: "They", zh: "他们", color: "blue", role: "复数主语" },
          { en: "are walking", zh: "正在步行", color: "red", role: "现在进行时" },
          { en: "over the bridge.", zh: "走过桥", color: "purple", role: "动态方位" }
        ]
      },
      {
        id: "s-nce-33-3", zh: "飞机正从河面上方飞过。", en: "The aeroplane is flying over the river.",
        tip: "over 表示从正上方飞越！",
        bricks: [
          { en: "The aeroplane", zh: "那架飞机", color: "blue", role: "主语" },
          { en: "is flying", zh: "正在飞", color: "red", role: "现在进行时" },
          { en: "over the river.", zh: "飞越河流", color: "purple", role: "动态方位" }
        ]
      }
    ]
  },

  {
    id: "nce-35",
    stage: 2,
    code: "Lesson 35-36",
    title: "Our village 我们的村庄",
    grammarTitle: "空间动态介词：across / along / between / into / out of",
    pepBridge: "联动新PEP五上 Unit 6 In a Nature Park（乡村自然风光与方位介词）",
    sceneDesc: "翻开我们村庄的相册：山谷、河岸、公园、学校，还有游过小河的人们……",
    teacherSummary: "《新概念1》语法详解 · Lesson 35-36 核心目标：① 系统掌握核心空间动态介词：across（横穿表面）、along（沿着）、between（在两者之间）、into（进入内部）、out of（从……出来）、beside（在……旁边）；② 在真实看图描述中综合运用 There be 与现在进行时。",
    words: [
      {
        id: "nw-35-photograph", en: "photograph", pos: "n.", zh: "照片，相片（简称 photo）", ipa: "/ˈfəʊtəɡrɑːf/", icon: "photo",
        chunks: [{ t: "ph", s: "/f/", k: "d" }, { t: "o", s: "/əʊ/", k: "v" }, { t: "to", s: "/tə/", k: "c" }, { t: "gr", s: "/ɡr/", k: "d" }, { t: "aph", s: "/ɑːf/", k: "s" }],
        tip: "两个 ph 都发 /f/！a photograph of = 一张……的照片！",
        exampleEn: "This is a photograph of our village.", exampleZh: "这是我们村庄的一张照片。"
      },
      {
        id: "nw-35-village", en: "village", pos: "n.", zh: "村庄，乡村", ipa: "/ˈvɪlɪdʒ/", icon: "community",
        chunks: [{ t: "v", s: "/v/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "ll", s: "/l/", k: "c" }, { t: "age", s: "/ɪdʒ/", k: "s" }],
        tip: "词尾 -age 在非重读音节发 /ɪdʒ/，如 village、orange！",
        exampleEn: "Our village is in a valley.", exampleZh: "我们的村庄坐落在一个山谷里。"
      },
      {
        id: "nw-35-valley", en: "valley", pos: "n.", zh: "山谷，溪谷", ipa: "/ˈvæli/", icon: "park",
        chunks: [{ t: "v", s: "/v/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "lley", s: "/li/", k: "s" }],
        tip: "ey 在词尾发 /i/，两山之间就是 valley！",
        exampleEn: "The village is in a valley.", exampleZh: "村庄位于山谷之中。"
      },
      {
        id: "nw-35-between", en: "between", pos: "prep.", zh: "在……之间（两者之间）", ipa: "/bɪˈtwiːn/", icon: "park",
        chunks: [{ t: "be", s: "/bɪ/", k: "c" }, { t: "tw", s: "/tw/", k: "d" }, { t: "ee", s: "/iː/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
        tip: "记住 between 专指“两者之间”，常搭配 between A and B！",
        exampleEn: "It is between two hills.", exampleZh: "它位于两座小山之间。"
      },
      {
        id: "nw-35-hill", en: "hill", pos: "n.", zh: "小山，丘陵，斜坡", ipa: "/hɪl/", icon: "park",
        chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "ll", s: "/l/", k: "d" }],
        tip: "比 mountain 矮的小山丘叫 hill！",
        exampleEn: "Our village is between two hills.", exampleZh: "我们的村庄在两座小山之间。"
      },
      {
        id: "nw-35-along", en: "along", pos: "prep./adv.", zh: "沿着，顺着；向前", ipa: "/əˈlɒŋ/", icon: "pe",
        chunks: [{ t: "a", s: "/ə/", k: "v" }, { t: "l", s: "/l/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "ng", s: "/ŋ/", k: "d" }],
        tip: "a + long（长的）= 沿着长长的路线走！",
        exampleEn: "My wife and I are walking along the banks of the river.", exampleZh: "我和妻子正沿着河岸散步。"
      },
      {
        id: "nw-35-bank", en: "bank", pos: "n.", zh: "河岸，堤岸；银行", ipa: "/bæŋk/", icon: "park",
        chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "nk", s: "/ŋk/", k: "d" }],
        tip: "一词多义！在河边是“河岸”，在城里是“银行”！",
        exampleEn: "We are walking along the banks of the river.", exampleZh: "我们正沿着河岸散步。"
      },
      {
        id: "nw-35-swim", en: "swim", pos: "v.", zh: "游泳，游动", ipa: "/swɪm/", icon: "swim",
        chunks: [{ t: "sw", s: "/sw/", k: "d" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "m", s: "/m/", k: "c" }],
        tip: "重读闭音节，变 -ing 必须双写 m → swimming！",
        exampleEn: "The boy is swimming across the river.", exampleZh: "那个男孩正游过河。"
      },
      {
        id: "nw-35-into", en: "into", pos: "prep.", zh: "进入，到……里面", ipa: "/ˈɪntuː/", icon: "classroom",
        chunks: [{ t: "in", s: "/ɪn/", k: "v" }, { t: "to", s: "/tuː/", k: "c" }],
        tip: "in（在里面）+ to（朝向）= 动态“进入”！反义短语是 out of！",
        exampleEn: "Some children are coming out of the building.", exampleZh: "一些孩子正从大楼里走出来。"
      }
    ],
    dialogue: [
      {
        speaker: "旁白", avatar: "villager", side: "left",
        en: "This is a photograph of our village. Our village is in a valley. It is between two hills.", zh: "这是我们村庄的一张照片。我们的村庄坐落在一个山谷里，位于两座小山之间。",
        xray: [
          { en: "It", zh: "它（村庄）", color: "blue" },
          { en: "is", zh: "位于", color: "red" },
          { en: "between two hills.", zh: "在两座小山之间", color: "purple" }
        ],
        grammar: {
          point: "静态方位介词：in（在……里）& between（在两者之间）",
          rule: "语法详解：in a valley 表示被山谷环绕；between 专用于两个事物之间（between two hills / between A and B）。",
          pattern: "The school is between the park and the shop."
        }
      },
      {
        speaker: "史蒂夫", avatar: "steve", side: "right",
        en: "The village is on a river. Here is another photograph of the village.", zh: "村庄靠近一条小河。这是村庄的另一张照片。",
        xray: [
          { en: "The village", zh: "村庄", color: "blue" },
          { en: "is", zh: "位于", color: "red" },
          { en: "on a river.", zh: "临河而建", color: "purple" }
        ],
        grammar: {
          point: "地理方位介词 on 表示“临近/紧靠（河、湖、海）”",
          rule: "语法详解：城镇或村庄位于河畔时，英语习惯用 on a river（临河而建），而不是 in a river（那样就泡在水里啦）！",
          pattern: "London is on the River Thames."
        }
      },
      {
        speaker: "旁白", avatar: "villager", side: "left",
        en: "My wife and I are walking along the banks of the river. We are on the left.", zh: "我和妻子正沿着河岸散步。我们在照片的左边。",
        xray: [
          { en: "My wife and I", zh: "我和妻子", color: "blue" },
          { en: "are walking", zh: "正在走", color: "red" },
          { en: "along the banks.", zh: "沿着河岸", color: "purple" }
        ],
        grammar: {
          point: "动态介词 along（沿着）& 礼貌语序",
          rule: "语法详解：① along 表示沿着一条线（道路、河岸）移动；② 英语习惯把“别人”放前面、“自己”放后面：My wife and I（不说 I and my wife）。",
          pattern: "They are walking along the street."
        }
      },
      {
        speaker: "艾力克斯", avatar: "alex", side: "right",
        en: "There is a boy in the water. He is swimming across the river.", zh: "水里有一个男孩。他正横渡小河游过去。",
        xray: [
          { en: "He", zh: "他", color: "blue" },
          { en: "is swimming", zh: "正在游（双写m）", color: "red" },
          { en: "across the river.", zh: "游过河", color: "purple" }
        ],
        grammar: {
          point: "动态介词 across（从表面横穿）& 双写 swim → swimming",
          rule: "语法详解：across 表示从一边横穿到另一边（如过马路 walk across the street、游过河 swim across the river）。",
          pattern: "The dog is running across the park."
        }
      },
      {
        speaker: "旁白", avatar: "villager", side: "left",
        en: "The school building is beside a park. Some children are coming out of the building. Some of them are going into the park.", zh: "学校大楼在公园旁边。一些孩子正从楼里走出来，其中一些正走进公园。",
        xray: [
          { en: "Some of them", zh: "他们中的一些", color: "blue" },
          { en: "are going", zh: "正在走", color: "red" },
          { en: "into the park.", zh: "进入公园", color: "purple" }
        ],
        grammar: {
          point: "反义动态介词：out of（出来）↔ into（进入）",
          rule: "语法详解：come out of 表示由内向外出来，go into 表示由外向内进去；beside 意为“在……旁边”。",
          pattern: "The students are going into the classroom."
        }
      }
    ],
    hinge: {
      title: "乐高空间方向盘：along / across / into / out of",
      explain: "换一块介词积木，动作的运动路线立刻完全改变！",
      stateA: {
        label: "沿着走 / 横穿游",
        bricks: [
          { en: "He is swimming", zh: "他正在游", color: "red" },
          { en: "across", zh: "横穿", color: "yellow" },
          { en: "the river.", zh: "这条河", color: "purple" }
        ],
        full: "He is swimming across the river."
      },
      stateB: {
        label: "走进 / 走出",
        bricks: [
          { en: "The children", zh: "孩子们", color: "blue" },
          { en: "are going", zh: "正在走", color: "red" },
          { en: "into the park.", zh: "进公园里", color: "purple" }
        ],
        full: "The children are going into the park."
      },
      makePrompt: {
        goal: "用「across / along / between / into / out of」造一个空间方位句！",
        placeholder: "例如：He is swimming across the river.",
        keywords: ["across", "along", "between", "into", "out of"],
        slots: [
          { label: "选主角与动作", options: ["He is swimming", "We are walking", "The children are going", "Our village is"] },
          { label: "选空间介词短语", options: ["across the river.", "along the banks.", "into the park.", "between two hills."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-35-1", zh: "我们的村庄位于两座小山之间。", en: "Our village is between two hills.",
        tip: "两者之间用 between！",
        bricks: [
          { en: "Our village", zh: "我们的村庄", color: "blue", role: "主语" },
          { en: "is", zh: "位于", color: "red", role: "连接" },
          { en: "between", zh: "在……之间", color: "yellow", role: "方位介词" },
          { en: "two hills.", zh: "两座小山", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-35-2", zh: "他正游过小河。", en: "He is swimming across the river.",
        tip: "swim 双写 m 变 swimming，横穿表面用 across！",
        bricks: [
          { en: "He", zh: "他", color: "blue", role: "主语" },
          { en: "is swimming", zh: "正在游泳", color: "red", role: "现在进行时" },
          { en: "across the river.", zh: "横渡小河", color: "purple", role: "动态方位" }
        ]
      },
      {
        id: "s-nce-35-3", zh: "他们中的一些正走进公园。", en: "Some of them are going into the park.",
        tip: "go into 表示“走进……里面”！",
        bricks: [
          { en: "Some of them", zh: "他们中的一些", color: "blue", role: "复数主语" },
          { en: "are going", zh: "正在走", color: "red", role: "现在进行时" },
          { en: "into the park.", zh: "进公园里", color: "purple", role: "动态方位" }
        ]
      }
    ]
  },

  {
    id: "nce-37",
    stage: 2,
    code: "Lesson 37-38",
    title: "Making a bookcase 做书架",
    grammarTitle: "一般将来时计划：be going to + 动词原形",
    pepBridge: "联动新PEP六上 Unit 3 My Weekend Plan（be going to 计划与打算）",
    sceneDesc: "乔治正在干活，原来他打算给女儿做一个书架，还准备把它漆成粉红色！",
    teacherSummary: "《新概念1》语法详解 · Lesson 37-38 核心目标：① 掌握一般将来时结构：主语 + am/is/are + going to + 动词原形，表示“打算、计划做某事”；② 区分现在进行时（What are you doing? 你正在做什么）与将来时计划（What are you going to do? 你打算做什么）；③ 掌握 give + 间接宾语 + 直接宾语（或 give sth. to sb.）。",
    words: [
      {
        id: "nw-37-work", en: "work", pos: "v./n.", zh: "工作，干活；作品", ipa: "/wɜːk/", icon: "office",
        chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "or", s: "/ɜː/", k: "v" }, { t: "k", s: "/k/", k: "c" }],
        tip: "w 后面的 or 常发 /ɜː/，如 work、word、world！",
        exampleEn: "You're working hard, George.", exampleZh: "乔治，你干活真卖力。"
      },
      {
        id: "nw-37-hard", en: "hard", pos: "adv./adj.", zh: "努力地，卖力地；硬的，困难的", ipa: "/hɑːd/", icon: "strong",
        chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "ar", s: "/ɑː/", k: "v" }, { t: "d", s: "/d/", k: "c" }],
        tip: "work hard = 努力工作，注意这里不用加 ly！",
        exampleEn: "George is working hard.", exampleZh: "乔治正在努力干活。"
      },
      {
        id: "nw-37-make", en: "make", pos: "v.", zh: "制作，做，使成为", ipa: "/meɪk/", icon: "toy",
        chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "ke", s: "/k/", k: "s" }],
        tip: "去 e 加 ing → making！make a bookcase = 做一个书架！",
        exampleEn: "I'm making a bookcase.", exampleZh: "我正在做一个书架。"
      },
      {
        id: "nw-37-bookcase", en: "bookcase", pos: "n.", zh: "书架，书橱", ipa: "/ˈbʊkkeɪs/", icon: "book",
        chunks: [{ t: "book", s: "/bʊk/", k: "v" }, { t: "c", s: "/k/", k: "c" }, { t: "ase", s: "/eɪs/", k: "v" }],
        tip: "合成词：book（书）+ case（箱子/柜子）= 书架！",
        exampleEn: "This bookcase isn't for me.", exampleZh: "这个书架不是给我的。"
      },
      {
        id: "nw-37-hammer", en: "hammer", pos: "n./v.", zh: "锤子，榔头；敲打", ipa: "/ˈhæmə/", icon: "toy",
        chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "mmer", s: "/mə/", k: "s" }],
        tip: "双写 m 只发一个 /m/，Give me that hammer! = 把那把锤子递给我！",
        exampleEn: "Give me that hammer please, Dan.", exampleZh: "丹，请把那把锤子递给我。"
      },
      {
        id: "nw-37-paint", en: "paint", pos: "v./n.", zh: "上漆，涂色，绘画；油漆", ipa: "/peɪnt/", icon: "picture",
        chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "ai", s: "/eɪ/", k: "v" }, { t: "nt", s: "/nt/", k: "d" }],
        tip: "ai 发 /eɪ/，paint it pink = 把它漆成粉红色！",
        exampleEn: "I'm going to paint it.", exampleZh: "我打算给它上漆。"
      },
      {
        id: "nw-37-pink", en: "pink", pos: "adj./n.", zh: "粉红色的；粉红色", ipa: "/pɪŋk/", icon: "spring",
        chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "nk", s: "/ŋk/", k: "d" }],
        tip: "nk 发 /ŋk/，和 think、drink、bank 同家族！",
        exampleEn: "I'm going to paint it pink.", exampleZh: "我打算把它漆成粉红色。"
      },
      {
        id: "nw-37-favourite", en: "favourite", pos: "adj./n.", zh: "最喜爱的（美式 favorite）", ipa: "/ˈfeɪvərɪt/", icon: "gift",
        chunks: [{ t: "fa", s: "/feɪ/", k: "v" }, { t: "vou", s: "/və/", k: "c" }, { t: "rite", s: "/rɪt/", k: "s" }],
        tip: "前面常加形容词性物主代词：her favourite colour（她最喜欢的颜色）！",
        exampleEn: "Pink's her favourite colour.", exampleZh: "粉红色是她最喜欢的颜色。"
      },
      {
        id: "nw-37-daughter", en: "daughter", pos: "n.", zh: "女儿", ipa: "/ˈdɔːtə/", icon: "child",
        chunks: [{ t: "d", s: "/d/", k: "c" }, { t: "augh", s: "/ɔː/", k: "v" }, { t: "ter", s: "/tə/", k: "s" }],
        tip: "augh 组合在这里发长音 /ɔː/，gh 不发音！",
        exampleEn: "It's for my daughter, Susan.", exampleZh: "这是给我女儿苏珊做的。"
      }
    ],
    dialogue: [
      {
        speaker: "丹", avatar: "steve", side: "left",
        en: "You're working hard, George. What are you doing?", zh: "乔治，你干得真卖力。你在做什么呢？",
        xray: [
          { en: "What are", zh: "什么+正在", color: "yellow" },
          { en: "you", zh: "你", color: "blue" },
          { en: "doing?", zh: "做（现在进行）", color: "red" }
        ],
        grammar: {
          point: "现在进行时询问此刻动作",
          rule: "语法详解：What are you doing? 问的是“此时此刻正在做什么”，用来与后文的 be going to 形成鲜明对比。",
          pattern: "What are you making now?"
        }
      },
      {
        speaker: "乔治", avatar: "villager", side: "right",
        en: "I'm making a bookcase. Give me that hammer please, Dan.", zh: "我正在做一个书架。丹，请把那把锤子递给我。",
        xray: [
          { en: "I'm making", zh: "我正在做", color: "red" },
          { en: "a bookcase.", zh: "一个书架", color: "green" }
        ],
        grammar: {
          point: "make 去 e 加 -ing & 祈使句双宾语 Give me...",
          rule: "语法详解：① make 变 making 要去掉不发音的 e；② Give me that hammer 采用“动词 + 人 + 物”双宾语结构。",
          pattern: "Give me that book, please."
        }
      },
      {
        speaker: "丹", avatar: "steve", side: "left",
        en: "Which hammer? This one? What are you going to do now, George?", zh: "哪一把锤子？这把吗？乔治，你现在打算做什么？",
        xray: [
          { en: "What are", zh: "什么", color: "yellow" },
          { en: "you", zh: "你", color: "blue" },
          { en: "going to do?", zh: "打算做（将来时）", color: "red" }
        ],
        grammar: {
          point: "一般将来时特殊疑问句：What + be + 主语 + going to do?",
          rule: "语法详解：be going to + 动词原形表示“计划/打算做某事”，这里的 going 不是“去哪里”，而是将来时的信号词！",
          pattern: "What are you going to do tomorrow?"
        }
      },
      {
        speaker: "乔治", avatar: "villager", side: "right",
        en: "I'm going to paint it. I'm going to paint it pink.", zh: "我打算给它上漆。我打算把它漆成粉红色。",
        xray: [
          { en: "I'm", zh: "我", color: "blue" },
          { en: "going to paint", zh: "打算漆", color: "red" },
          { en: "it pink.", zh: "把它（漆成）粉红色", color: "green" }
        ],
        grammar: {
          point: "be going to + 动词原形 & 宾语补足语",
          rule: "语法详解：① I am going to paint = 我打算上漆，to 后面必须接动词原形；② paint it pink 中 pink 补充说明漆后的颜色。",
          pattern: "She is going to paint the wall blue."
        }
      },
      {
        speaker: "乔治", avatar: "villager", side: "right",
        en: "This bookcase isn't for me. It's for my daughter, Susan. Pink's her favourite colour.", zh: "这个书架不是给我的。是给我女儿苏珊的。粉红色是她最喜欢的颜色。",
        xray: [
          { en: "It's", zh: "它是", color: "blue" },
          { en: "for my daughter,", zh: "给我女儿的", color: "purple" },
          { en: "Susan.", zh: "苏珊", color: "green" }
        ],
        grammar: {
          point: "介词 for 表示对象（给某人）",
          rule: "语法详解：for + 人 表示“为了某人/给某人”（for me / for my daughter），me 是宾格。",
          pattern: "This gift is for my sister."
        }
      }
    ],
    hinge: {
      title: "乐高时间机器：现在正在做 ↔ 将来打算做",
      explain: "把「V-ing」换成「going to + 动词原形」，句子就从“此刻正在做”跳到“接下来打算做”！",
      stateA: {
        label: "此刻正在做",
        bricks: [
          { en: "I am", zh: "我正在", color: "blue" },
          { en: "making", zh: "制作", color: "red" },
          { en: "a bookcase.", zh: "一个书架", color: "green" }
        ],
        full: "I am making a bookcase."
      },
      stateB: {
        label: "接下来打算做",
        bricks: [
          { en: "I am", zh: "我", color: "blue" },
          { en: "going to paint", zh: "打算上漆", color: "red" },
          { en: "it pink.", zh: "把它漆成粉色", color: "green" }
        ],
        full: "I am going to paint it pink."
      },
      makePrompt: {
        goal: "用「主语 + am/is/are + going to + 动词原形」说出你的计划！",
        placeholder: "例如：I am going to paint it pink.",
        keywords: ["going to"],
        slots: [
          { label: "选主语与be", options: ["I am going to", "He is going to", "We are going to"] },
          { label: "选计划动作", options: ["make a bookcase.", "paint it pink.", "sweep the floor.", "open the window."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-37-1", zh: "乔治，你现在打算做什么？", en: "What are you going to do now, George?",
        tip: "be going to + 动词原形 do = 打算做什么！",
        bricks: [
          { en: "What are", zh: "什么", color: "yellow", role: "疑问词+be" },
          { en: "you", zh: "你", color: "blue", role: "主语" },
          { en: "going to do", zh: "打算做", color: "red", role: "将来时" },
          { en: "now, George?", zh: "现在，乔治", color: "purple", role: "时间+称呼" }
        ]
      },
      {
        id: "s-nce-37-2", zh: "我打算把它漆成粉红色。", en: "I am going to paint it pink.",
        tip: "going to 后面必须接动词原形 paint！",
        bricks: [
          { en: "I am", zh: "我", color: "blue", role: "主语+be" },
          { en: "going to paint", zh: "打算上漆", color: "red", role: "将来时" },
          { en: "it pink.", zh: "把它漆成粉色", color: "green", role: "宾语+颜色" }
        ]
      },
      {
        id: "s-nce-37-3", zh: "粉红色是她最喜欢的颜色。", en: "Pink is her favourite colour.",
        tip: "her favourite colour = 她最喜欢的颜色！",
        bricks: [
          { en: "Pink", zh: "粉红色", color: "blue", role: "主语" },
          { en: "is", zh: "是", color: "red", role: "连接" },
          { en: "her favourite colour.", zh: "她最喜欢的颜色", color: "green", role: "表语" }
        ]
      }
    ]
  },

  {
    id: "nce-39",
    stage: 2,
    code: "Lesson 39-40",
    title: "Don't drop it! 别摔了！",
    grammarTitle: "否定祈使句 Don't... & 双宾语（give/show/send）",
    pepBridge: "联动新PEP五上 安全提示与物品摆放（Don't... 警示与双宾语）",
    sceneDesc: "彭妮捧着一只漂亮的花瓶，山姆紧张地喊着“别摔了”，商量把它摆在收音机上还是架子上……",
    teacherSummary: "《新概念1》语法详解 · Lesson 39-40 核心目标：① 掌握否定祈使句：Don't + 动词原形（表示“不要做某事”，如 Don't drop it! / Don't put it there!）；② 掌握双宾语的两种等价转换：动词 + 人 + 物 = 动词 + 物 + to + 人（如 Give me the vase = Give the vase to me）；③ 特别注意：当“物”是代词 it/them 时，必须用 Give it to me，不能说 Give me it！",
    words: [
      {
        id: "nw-39-front", en: "front", pos: "n./adj.", zh: "前面，正面；前面的", ipa: "/frʌnt/", icon: "classroom",
        chunks: [{ t: "fr", s: "/fr/", k: "d" }, { t: "o", s: "/ʌ/", k: "v" }, { t: "nt", s: "/nt/", k: "d" }],
        tip: "高频方位短语：in front of = 在……（外部的）前面！",
        exampleEn: "I'm going to put it in front of the window.", exampleZh: "我打算把它放在窗户前面。"
      },
      {
        id: "nw-39-careful", en: "careful", pos: "adj.", zh: "小心的，仔细的，谨慎的", ipa: "/ˈkeəfl/", icon: "speech",
        chunks: [{ t: "care", s: "/keə/", k: "v" }, { t: "ful", s: "/fl/", k: "s" }],
        tip: "care（小心）+ ful（充满）= 小心的！Be careful! = 当心！",
        exampleEn: "Be careful! Don't drop it!", exampleZh: "小心！别把它摔了！"
      },
      {
        id: "nw-39-vase", en: "vase", pos: "n.", zh: "花瓶，装饰瓶", ipa: "/vɑːz/", icon: "plant",
        chunks: [{ t: "v", s: "/v/", k: "c" }, { t: "a", s: "/ɑː/", k: "v" }, { t: "se", s: "/z/", k: "s" }],
        tip: "英音读 /vɑːz/，美音常读 /veɪs/，两种都对！",
        exampleEn: "What are you going to do with that vase?", exampleZh: "你打算怎么处理那个花瓶？"
      },
      {
        id: "nw-39-drop", en: "drop", pos: "v./n.", zh: "掉下，摔落，滴下；水滴", ipa: "/drɒp/", icon: "bowl",
        chunks: [{ t: "dr", s: "/dr/", k: "d" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
        tip: "Don't drop it! 是生活中超常用的紧急提醒！",
        exampleEn: "Don't drop it!", exampleZh: "别把它摔了！"
      },
      {
        id: "nw-39-flower", en: "flower", pos: "n.", zh: "花，花朵，花卉", ipa: "/ˈflaʊə/", icon: "spring",
        chunks: [{ t: "fl", s: "/fl/", k: "d" }, { t: "ow", s: "/aʊ/", k: "v" }, { t: "er", s: "/ə/", k: "s" }],
        tip: "ow 在这里发 /aʊ/，和 how、now、cow 一样！",
        exampleEn: "Those flowers are lovely, too.", exampleZh: "那些花也很可爱。"
      },
      {
        id: "nw-39-show", en: "show", pos: "v./n.", zh: "给……看，展示；演出", ipa: "/ʃəʊ/", icon: "picture",
        chunks: [{ t: "sh", s: "/ʃ/", k: "d" }, { t: "ow", s: "/əʊ/", k: "v" }],
        tip: "双宾语高频词：Show it to me! = 把它给我看看！",
        exampleEn: "Show me that photo, please.", exampleZh: "请把那张照片给我看看。"
      },
      {
        id: "nw-39-send", en: "send", pos: "v.", zh: "寄，送，派，发送", ipa: "/send/", icon: "delivery",
        chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "nd", s: "/nd/", k: "d" }],
        tip: "双宾语动词：send him a letter = send a letter to him！",
        exampleEn: "I'm going to send it to her.", exampleZh: "我打算把它寄给她。"
      },
      {
        id: "nw-39-take", en: "take", pos: "v.", zh: "带给，拿走，乘坐，花费", ipa: "/teɪk/", icon: "schoolbag",
        chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "ke", s: "/k/", k: "s" }],
        tip: "魔法 e 结构 a_e，take these flowers to her = 把这些花带给她！",
        exampleEn: "Take these flowers to your mother.", exampleZh: "把这些花带给你妈妈。"
      },
      {
        id: "nw-39-lovely", en: "lovely", pos: "adj.", zh: "可爱的，美丽的，令人愉快的", ipa: "/ˈlʌvli/", icon: "spring",
        chunks: [{ t: "love", s: "/lʌv/", k: "v" }, { t: "ly", s: "/li/", k: "s" }],
        tip: "注意！虽然以 -ly 结尾，但它是形容词（可爱的），不是副词！",
        exampleEn: "It's a lovely vase.", exampleZh: "它是一个漂亮的花瓶。"
      }
    ],
    dialogue: [
      {
        speaker: "山姆", avatar: "steve", side: "left",
        en: "What are you going to do with that vase, Penny?", zh: "彭妮，你打算怎么处置那个花瓶？",
        xray: [
          { en: "What are you", zh: "你……什么", color: "yellow" },
          { en: "going to do with", zh: "打算如何处置", color: "red" },
          { en: "that vase?", zh: "那个花瓶", color: "green" }
        ],
        grammar: {
          point: "固定句型：do with...（处理/处置）",
          rule: "语法详解：What ... do with sth.? 意为“打算怎么处理某物”，with 后面接处理的物品。",
          pattern: "What are you going to do with those flowers?"
        }
      },
      {
        speaker: "彭妮", avatar: "alex", side: "right",
        en: "I'm going to put it on this table, Sam.", zh: "山姆，我打算把它放在这张桌子上。",
        xray: [
          { en: "I'm going to put", zh: "我打算放", color: "red" },
          { en: "it", zh: "它", color: "blue" },
          { en: "on this table.", zh: "在这张桌子上", color: "purple" }
        ],
        grammar: {
          point: "put + 物品 + 地点",
          rule: "语法详解：put 是及物动词，后面既要说放什么（it），也要说放哪里（on this table）。",
          pattern: "Put the cup on the desk."
        }
      },
      {
        speaker: "山姆", avatar: "steve", side: "left",
        en: "Don't do that. Give it to me. Don't put it there. Put it here, on this shelf.", zh: "别那样做。把它给我。别放那儿，放这儿，这个架子上。",
        xray: [
          { en: "Don't", zh: "不要", color: "orange" },
          { en: "do that.", zh: "那样做", color: "red" },
          { en: "Give it to me.", zh: "把它给我", color: "green" }
        ],
        grammar: {
          point: "否定祈使句 Don't + 动词原形 & 代词双宾语",
          rule: "语法详解：① 祈使句变否定，只需在动词原形前加 Don't（Don't do / Don't put）；② 直接宾语是代词 it 时，必须用 Give it to me，不能说 Give me it！",
          pattern: "Don't open the door. Show it to me."
        }
      },
      {
        speaker: "山姆", avatar: "steve", side: "left",
        en: "Be careful! Don't drop it!", zh: "小心！别摔了！",
        xray: [
          { en: "Be careful!", zh: "小心！", color: "yellow" },
          { en: "Don't drop", zh: "别摔掉", color: "orange" },
          { en: "it!", zh: "它", color: "blue" }
        ],
        grammar: {
          point: "Be + 形容词构成祈使句",
          rule: "语法详解：careful 是形容词，不能单独开头作祈使句，必须请出原型 Be 帮忙：Be careful!（小心！）/ Be quiet!（安静！）",
          pattern: "Be careful! Don't break the cup!"
        }
      },
      {
        speaker: "彭妮", avatar: "alex", side: "right",
        en: "There we are! It's a lovely vase. Those flowers are lovely, too.", zh: "放好啦！这花瓶真漂亮。那些花也很漂亮。",
        xray: [
          { en: "Those flowers", zh: "那些花", color: "blue" },
          { en: "are", zh: "是", color: "red" },
          { en: "lovely, too.", zh: "也很漂亮", color: "green" }
        ],
        grammar: {
          point: "情景口语：There we are!",
          rule: "语法详解：There we are! 在把东西放好或事情完成时说，相当于中文的“好啦！大功告成！”。",
          pattern: "There we are! The room is tidy now."
        }
      }
    ],
    hinge: {
      title: "乐高警示牌：在动词前加 Don't = “别做！”",
      explain: "肯定祈使句前加一块橙色 Don't 积木就变禁止；双宾语遇到 it 必须用 to 连接！",
      stateA: {
        label: "否定禁止（Don't）",
        bricks: [
          { en: "Don't", zh: "不要", color: "orange" },
          { en: "drop", zh: "摔落", color: "red" },
          { en: "it!", zh: "它", color: "blue" }
        ],
        full: "Don't drop it!"
      },
      stateB: {
        label: "代词双宾语（to）",
        bricks: [
          { en: "Give", zh: "给", color: "red" },
          { en: "it", zh: "它", color: "blue" },
          { en: "to me.", zh: "给我", color: "purple" }
        ],
        full: "Give it to me."
      },
      makePrompt: {
        goal: "用「Don't + 动词原形」或「Give/Show it to ...」造一个提醒句！",
        placeholder: "例如：Don't drop it! 或 Give it to me.",
        keywords: ["don't", "give", "show", "to"],
        slots: [
          { label: "选开头", options: ["Don't drop", "Don't put", "Give it", "Show it"] },
          { label: "选后半句", options: ["it!", "it there!", "to me.", "to her."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-39-1", zh: "小心！别把它摔了！", en: "Be careful! Don't drop it!",
        tip: "形容词 careful 前加 Be，否定祈使句用 Don't + 动词原形！",
        bricks: [
          { en: "Be careful!", zh: "小心！", color: "yellow", role: "提醒" },
          { en: "Don't", zh: "不要", color: "orange", role: "否定" },
          { en: "drop", zh: "摔落", color: "red", role: "动词原形" },
          { en: "it!", zh: "它", color: "blue", role: "宾语" }
        ]
      },
      {
        id: "s-nce-39-2", zh: "别放在那儿，把它给我。", en: "Don't put it there. Give it to me.",
        tip: "直接宾语是代词 it 时，必须说 Give it to me！",
        bricks: [
          { en: "Don't put", zh: "别放", color: "orange", role: "否定动作" },
          { en: "it there.", zh: "把它在那儿", color: "purple", role: "宾语+地点" },
          { en: "Give it", zh: "把它给", color: "red", role: "动词+代词" },
          { en: "to me.", zh: "给我", color: "green", role: "对象" }
        ]
      },
      {
        id: "s-nce-39-3", zh: "我打算把它放在窗户前面。", en: "I am going to put it in front of the window.",
        tip: "in front of = 在……的前面！",
        bricks: [
          { en: "I am going to", zh: "我打算", color: "blue", role: "将来时" },
          { en: "put it", zh: "放它", color: "red", role: "动作" },
          { en: "in front of the window.", zh: "在窗户前面", color: "purple", role: "方位" }
        ]
      }
    ]
  },

  {
    id: "nce-41",
    stage: 2,
    code: "Lesson 41-42",
    title: "Penny's bag 彭妮的提包",
    grammarTitle: "不可数名词与量词（a piece / loaf / bar / bottle of）",
    pepBridge: "联动新PEP四上 Dinner's Ready（食物名词与不可数名词计量）",
    sceneDesc: "彭妮的提包沉甸甸的！打开一看：奶酪、面包、肥皂、巧克力、糖、咖啡、茶叶全在里面……",
    teacherSummary: "《新概念1》语法详解 · Lesson 41-42 核心目标：① 认识常见不可数名词（cheese, bread, soap, chocolate, sugar, coffee, tea, milk），它们没有复数形式，不能直接加 a/an；② 掌握“量词容器 + of + 不可数名词”精准表达数量（a piece of cheese, a loaf of bread, a bar of soap, a bottle of milk）；③ 掌握存在句中不可数名词作主语时 be 动词一律用 is（There is some bread...）。",
    words: [
      {
        id: "nw-41-cheese", en: "cheese", pos: "n.", zh: "奶酪，干酪", ipa: "/tʃiːz/", icon: "cake",
        chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "ee", s: "/iː/", k: "v" }, { t: "se", s: "/z/", k: "s" }],
        tip: "不可数名词！“一块奶酪”用 a piece of cheese！",
        exampleEn: "There is a piece of cheese in the bag.", exampleZh: "包里有一块奶酪。"
      },
      {
        id: "nw-41-bread", en: "bread", pos: "n.", zh: "面包", ipa: "/bred/", icon: "cake",
        chunks: [{ t: "br", s: "/br/", k: "d" }, { t: "ea", s: "/e/", k: "v" }, { t: "d", s: "/d/", k: "c" }],
        tip: "注意 ea 发短音 /e/！不可数，“一条面包”用 a loaf of bread！",
        exampleEn: "There is a loaf of bread on the table.", exampleZh: "桌上有一条面包。"
      },
      {
        id: "nw-41-soap", en: "soap", pos: "n.", zh: "肥皂，香皂", ipa: "/səʊp/", icon: "cleaner",
        chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "oa", s: "/əʊ/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
        tip: "oa 发 /əʊ/，不可数名词，“一块肥皂”用 a bar of soap！",
        exampleEn: "There is a bar of soap in the bag.", exampleZh: "包里有一块肥皂。"
      },
      {
        id: "nw-41-chocolate", en: "chocolate", pos: "n.", zh: "巧克力，巧克力糖", ipa: "/ˈtʃɒklət/", icon: "candy",
        chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "co", s: "/k/", k: "c" }, { t: "late", s: "/lət/", k: "s" }],
        tip: "中间的 o 弱读几乎听不见，“一块巧克力”用 a bar of chocolate！",
        exampleEn: "There is a bar of chocolate for you.", exampleZh: "有一块巧克力给你。"
      },
      {
        id: "nw-41-sugar", en: "sugar", pos: "n.", zh: "糖，食糖", ipa: "/ˈʃʊɡə/", icon: "candy",
        chunks: [{ t: "su", s: "/ʃʊ/", k: "d" }, { t: "gar", s: "/ɡə/", k: "s" }],
        tip: "特例！s 在这里发 /ʃ/，不是 /s/！a pound of sugar = 一磅糖！",
        exampleEn: "There is a pound of sugar in the kitchen.", exampleZh: "厨房里有一磅糖。"
      },
      {
        id: "nw-41-coffee", en: "coffee", pos: "n.", zh: "咖啡，咖啡粉", ipa: "/ˈkɒfi/", icon: "bowl",
        chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "ff", s: "/f/", k: "c" }, { t: "ee", s: "/i/", k: "v" }],
        tip: "不可数名词，half a pound of coffee = 半磅咖啡！",
        exampleEn: "There is half a pound of coffee.", exampleZh: "有半磅咖啡。"
      },
      {
        id: "nw-41-tea", en: "tea", pos: "n.", zh: "茶，茶叶，茶水", ipa: "/tiː/", icon: "bowl",
        chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "ea", s: "/iː/", k: "v" }],
        tip: "ea 发长音 /iː/，a quarter of a pound of tea = 四分之一磅茶叶！",
        exampleEn: "Is there any tea in the tin?", exampleZh: "罐子里有茶叶吗？"
      },
      {
        id: "nw-41-piece", en: "piece", pos: "n.", zh: "块，片，张，件", ipa: "/piːs/", icon: "cake",
        chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "ie", s: "/iː/", k: "v" }, { t: "ce", s: "/s/", k: "s" }],
        tip: "万能计量词：a piece of cheese / paper / bread！",
        exampleEn: "Give me a piece of cheese, please.", exampleZh: "请给我一块奶酪。"
      },
      {
        id: "nw-41-loaf", en: "loaf", pos: "n.", zh: "一条（面包）", ipa: "/ləʊf/", icon: "cake",
        chunks: [{ t: "l", s: "/l/", k: "c" }, { t: "oa", s: "/əʊ/", k: "v" }, { t: "f", s: "/f/", k: "c" }],
        tip: "面包专属量词：a loaf of bread（两条面包是 two loaves of bread）！",
        exampleEn: "There is a loaf of bread in Penny's bag.", exampleZh: "彭妮的包里有一条面包。"
      }
    ],
    dialogue: [
      {
        speaker: "山姆", avatar: "steve", side: "left",
        en: "Is that bag heavy, Penny?", zh: "彭妮，那个提包重吗？",
        xray: [
          { en: "Is", zh: "是……吗", color: "red" },
          { en: "that bag", zh: "那个包", color: "blue" },
          { en: "heavy?", zh: "重的", color: "green" }
        ],
        grammar: {
          point: "形容词作表语的一般疑问句",
          rule: "语法详解：Is + 主语 + 形容词？用来询问物品的状态或特征（heavy 重的 ↔ light 轻的）。",
          pattern: "Is that box heavy?"
        }
      },
      {
        speaker: "彭妮", avatar: "alex", side: "right",
        en: "Not very. Put it on this chair. What's in it?", zh: "不太重。把它放在这把椅子上吧。里面有什么？",
        xray: [
          { en: "What's", zh: "有什么", color: "yellow" },
          { en: "in it?", zh: "在它里面", color: "purple" }
        ],
        grammar: {
          point: "省略回答 Not very & 询问内部物品 What's in it?",
          rule: "语法详解：Not very = It is not very heavy，口语简洁自然；What's in it? 询问容器里面装着什么。",
          pattern: "What's in your schoolbag?"
        }
      },
      {
        speaker: "彭妮", avatar: "alex", side: "right",
        en: "A piece of cheese. A loaf of bread. A bar of soap. A bar of chocolate.", zh: "一块奶酪。一条面包。一块肥皂。一块巧克力。",
        xray: [
          { en: "A piece of", zh: "一块（量词）", color: "yellow" },
          { en: "cheese.", zh: "奶酪（不可数）", color: "green" },
          { en: "A loaf of", zh: "一条（量词）", color: "yellow" },
          { en: "bread.", zh: "面包（不可数）", color: "green" }
        ],
        grammar: {
          point: "不可数名词的精准量词搭配",
          rule: "语法详解：cheese / bread / soap / chocolate 都是不可数名词，不能说 a cheese 或 a bread，必须借助“量词 + of”：a piece of cheese / a loaf of bread / a bar of soap！",
          pattern: "There is a bar of chocolate on the desk."
        }
      },
      {
        speaker: "彭妮", avatar: "alex", side: "right",
        en: "A bottle of milk. A pound of sugar. Half a pound of coffee. A quarter of a pound of tea.", zh: "一瓶牛奶。一磅糖。半磅咖啡。四分之一磅茶叶。",
        xray: [
          { en: "A bottle of", zh: "一瓶", color: "yellow" },
          { en: "milk.", zh: "牛奶", color: "green" },
          { en: "A pound of", zh: "一磅", color: "yellow" },
          { en: "sugar.", zh: "糖", color: "green" }
        ],
        grammar: {
          point: "容器量词与重量量词",
          rule: "语法详解：液体常用 bottle/cup/glass（a bottle of milk），散装食物常用重量单位 pound（a pound of sugar / half a pound of coffee）。",
          pattern: "There is a bottle of milk in the refrigerator."
        }
      },
      {
        speaker: "山姆", avatar: "steve", side: "left",
        en: "Is that tin of tobacco for me? Well, it's certainly not for me!", zh: "那罐烟丝是给我的吗？嗯，肯定不是给我的！",
        xray: [
          { en: "Is", zh: "是……吗", color: "red" },
          { en: "that tin of tobacco", zh: "那罐烟丝", color: "blue" },
          { en: "for me?", zh: "给我的", color: "purple" }
        ],
        grammar: {
          point: "不可数名词存在句一律用 is",
          rule: "语法详解：无论是一罐（a tin of）还是一些（some）不可数名词，作主语时 be 动词都用单数 is（There is some sugar / Is that tin...）。",
          pattern: "There is some bread on the table."
        }
      }
    ],
    hinge: {
      title: "乐高量词转换器：a + 容器/形状 + of + 不可数名词",
      explain: "不可数名词不能直接戴 a 的帽子，必须先套上一块“量词 + of”乐高底座！",
      stateA: {
        label: "单件计量（a ... of）",
        bricks: [
          { en: "There is", zh: "有", color: "red" },
          { en: "a loaf of", zh: "一条", color: "yellow" },
          { en: "bread.", zh: "面包", color: "green" }
        ],
        full: "There is a loaf of bread."
      },
      stateB: {
        label: "泛指一些（some）",
        bricks: [
          { en: "There is", zh: "有（单数）", color: "red" },
          { en: "some", zh: "一些", color: "yellow" },
          { en: "cheese.", zh: "奶酪", color: "green" }
        ],
        full: "There is some cheese."
      },
      makePrompt: {
        goal: "用「There is a piece/loaf/bar/bottle of ...」说出包里的一件食物！",
        placeholder: "例如：There is a bottle of milk in the bag.",
        keywords: ["piece of", "loaf of", "bar of", "bottle of", "pound of"],
        slots: [
          { label: "选量词", options: ["There is a piece of", "There is a loaf of", "There is a bar of", "There is a bottle of"] },
          { label: "选不可数名词", options: ["cheese.", "bread.", "soap.", "chocolate.", "milk."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-41-1", zh: "桌子上有一块奶酪和一条面包。", en: "There is a piece of cheese and a loaf of bread on the table.",
        tip: "奶酪用 piece，面包用 loaf，中间用 of 连接！",
        bricks: [
          { en: "There is", zh: "有", color: "red", role: "存在句头" },
          { en: "a piece of cheese", zh: "一块奶酪", color: "green", role: "量词+食物1" },
          { en: "and a loaf of bread", zh: "和一条面包", color: "yellow", role: "量词+食物2" },
          { en: "on the table.", zh: "在桌子上", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-41-2", zh: "包里有一块巧克力和一瓶牛奶。", en: "There is a bar of chocolate and a bottle of milk in the bag.",
        tip: "巧克力用 bar，牛奶用 bottle！",
        bricks: [
          { en: "There is", zh: "有", color: "red", role: "存在句头" },
          { en: "a bar of chocolate", zh: "一块巧克力", color: "green", role: "量词+食物" },
          { en: "and a bottle of milk", zh: "和一瓶牛奶", color: "yellow", role: "量词+饮品" },
          { en: "in the bag.", zh: "在包里", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-41-3", zh: "厨房里有一磅糖。", en: "There is a pound of sugar in the kitchen.",
        tip: "sugar 是不可数名词，存在句用 There is！",
        bricks: [
          { en: "There is", zh: "有", color: "red", role: "存在句头" },
          { en: "a pound of", zh: "一磅", color: "yellow", role: "重量量词" },
          { en: "sugar", zh: "糖", color: "green", role: "不可数名词" },
          { en: "in the kitchen.", zh: "在厨房里", color: "purple", role: "地点" }
        ]
      }
    ]
  },

  {
    id: "nce-43",
    stage: 2,
    code: "Lesson 43-44",
    title: "Hurry up! 快点！",
    grammarTitle: "Is there any...? 不可数疑问句 & Can you see...?",
    pepBridge: "联动新PEP五上 厨房泡茶与寻找物品（can 能力与 any 提问）",
    sceneDesc: "彭妮想泡茶，却怎么也找不到茶壶和茶叶，原来茶壶就在她眼前！",
    teacherSummary: "《新概念1》语法详解 · Lesson 43-44 核心目标：① 掌握不可数名词存在句的疑问与否定：Is there any + 不可数名词? / There isn't any...；② 掌握情态动词 can 引导的疑问句与回答：Can you make the tea? / Can you see them?（Yes, I can. / No, I can't.）；③ 区分 in front of（在……前面）与 behind（在……后面）。",
    words: [
      {
        id: "nw-43-kettle", en: "kettle", pos: "n.", zh: "水壶，烧水壶", ipa: "/ˈketl/", icon: "kitchen",
        chunks: [{ t: "k", s: "/k/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "ttle", s: "/tl/", k: "s" }],
        tip: "和 bottle 一样以 -ttle 结尾发 /tl/！",
        exampleEn: "Is there any water in this kettle?", exampleZh: "这个水壶里有水吗？"
      },
      {
        id: "nw-43-behind", en: "behind", pos: "prep.", zh: "在……后面，落后于", ipa: "/bɪˈhaɪnd/", icon: "kitchen",
        chunks: [{ t: "be", s: "/bɪ/", k: "c" }, { t: "h", s: "/h/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "nd", s: "/nd/", k: "d" }],
        tip: "反义短语是 in front of（在……前面）！",
        exampleEn: "They're behind the teapot.", exampleZh: "它们在茶壶后面。"
      },
      {
        id: "nw-43-teapot", en: "teapot", pos: "n.", zh: "茶壶", ipa: "/ˈtiːpɒt/", icon: "bowl",
        chunks: [{ t: "tea", s: "/tiː/", k: "v" }, { t: "p", s: "/p/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
        tip: "合成词：tea（茶）+ pot（壶/罐）= 茶壶！",
        exampleEn: "I can see the teapot, but I can't see the tea.", exampleZh: "我能看见茶壶，但看不见茶叶。"
      },
      {
        id: "nw-43-now", en: "now", pos: "adv.", zh: "现在，此刻，如今", ipa: "/naʊ/", icon: "watch",
        chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "ow", s: "/aʊ/", k: "v" }],
        tip: "ow 发 /aʊ/，常放句尾或句首：Now I can see it!",
        exampleEn: "I can find them now.", exampleZh: "我现在能找到它们了。"
      },
      {
        id: "nw-43-find", en: "find", pos: "v.", zh: "找到，发现，发觉", ipa: "/faɪnd/", icon: "key",
        chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "nd", s: "/nd/", k: "d" }],
        tip: "i 在 nd 前常发长音 /aɪ/，比如 find、kind、behind！",
        exampleEn: "I can't find them.", exampleZh: "我找不到它们。"
      },
      {
        id: "nw-43-boil", en: "boil", pos: "v.", zh: "沸腾，烧开，煮沸", ipa: "/bɔɪl/", icon: "soup",
        chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "oi", s: "/ɔɪ/", k: "v" }, { t: "l", s: "/l/", k: "c" }],
        tip: "oi 发 /ɔɪ/，The kettle's boiling! = 水壶里的水开了！",
        exampleEn: "Hurry up! The kettle's boiling!", exampleZh: "快点！水开了！"
      },
      {
        id: "nw-43-water", en: "water", pos: "n./v.", zh: "水；浇水", ipa: "/ˈwɔːtə/", icon: "bowl",
        chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "a", s: "/ɔː/", k: "v" }, { t: "ter", s: "/tə/", k: "s" }],
        tip: "不可数名词，问有没有水要用 Is there any water?",
        exampleEn: "Yes, there is some water in the kettle.", exampleZh: "是的，水壶里有一些水。"
      },
      {
        id: "nw-43-cupboard", en: "cupboard", pos: "n.", zh: "碗橱，橱柜", ipa: "/ˈkʌbəd/", icon: "kitchen",
        chunks: [{ t: "cup", s: "/kʌ/", k: "v" }, { t: "board", s: "/bəd/", k: "s" }],
        tip: "发音彩蛋！中间的 p 不发音，读 /ˈkʌbəd/，不是 cup+board 哦！",
        exampleEn: "The cups are in the cupboard.", exampleZh: "杯子在碗橱里。"
      },
      {
        id: "nw-43-hurry", en: "hurry", pos: "v./n.", zh: "赶快，匆忙", ipa: "/ˈhʌri/", icon: "pe",
        chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "rry", s: "/ri/", k: "s" }],
        tip: "高频口语祈使句：Hurry up! = 快点！赶紧！",
        exampleEn: "Hurry up, Sam!", exampleZh: "快点，山姆！"
      }
    ],
    dialogue: [
      {
        speaker: "彭妮", avatar: "alex", side: "left",
        en: "Can you make the tea, Sam?", zh: "山姆，你会沏茶吗？",
        xray: [
          { en: "Can", zh: "能够/会……吗", color: "red" },
          { en: "you", zh: "你", color: "blue" },
          { en: "make the tea?", zh: "沏茶（原形）", color: "green" }
        ],
        grammar: {
          point: "情态动词 Can 引导的一般疑问句",
          rule: "语法详解：Can 放句首构成一般疑问句，后面动词用原形（make），make the tea 是固定短语“沏茶”。",
          pattern: "Can you make some coffee?"
        }
      },
      {
        speaker: "山姆", avatar: "steve", side: "right",
        en: "Yes, of course I can, Penny. Is there any water in this kettle?", zh: "彭妮，我当然会。这个水壶里有水吗？",
        xray: [
          { en: "Is there", zh: "有……吗（不可数）", color: "red" },
          { en: "any water", zh: "一些水", color: "yellow" },
          { en: "in this kettle?", zh: "在这个水壶里", color: "purple" }
        ],
        grammar: {
          point: "不可数名词存在句疑问式：Is there any...?",
          rule: "语法详解：water 是不可数名词，存在句一律用单数 Is there...，疑问句里搭配 any（不说 some）。",
          pattern: "Is there any milk in the bottle?"
        }
      },
      {
        speaker: "彭妮", avatar: "alex", side: "left",
        en: "Yes, there is. Where's the tea? It's over there, behind the teapot.", zh: "是的，有水。茶叶在哪儿？就在那边，茶壶后面。",
        xray: [
          { en: "It's", zh: "它在", color: "blue" },
          { en: "over there,", zh: "在那边", color: "yellow" },
          { en: "behind the teapot.", zh: "在茶壶后面", color: "purple" }
        ],
        grammar: {
          point: "简短回答 Yes, there is & 方位介词 behind",
          rule: "语法详解：Is there...? 的肯定回答是 Yes, there is.（不可缩写为 there's）；behind 表示“在……后面”。",
          pattern: "The cup is behind the bottle."
        }
      },
      {
        speaker: "山姆", avatar: "steve", side: "right",
        en: "Can you see it? I can see the teapot, but I can't see the tea.", zh: "你能看见吗？我能看见茶壶，但我看不见茶叶。",
        xray: [
          { en: "I can see", zh: "我能看见", color: "green" },
          { en: "the teapot,", zh: "茶壶", color: "blue" },
          { en: "but I can't see", zh: "但我看不见", color: "orange" },
          { en: "the tea.", zh: "茶叶", color: "blue" }
        ],
        grammar: {
          point: "can 与 can't 对比转折",
          rule: "语法详解：用 but 连接肯定 can 和否定 can't（cannot），清晰表达“能看见 A，但看不见 B”。",
          pattern: "I can see the cup, but I can't see the spoon."
        }
      },
      {
        speaker: "彭妮", avatar: "alex", side: "left",
        en: "There it is! It's in front of you! Hurry up, Sam! The kettle's boiling!", zh: "它就在那儿！就在你面前！快点，山姆！水开了！",
        xray: [
          { en: "Hurry up!", zh: "快点！", color: "yellow" },
          { en: "The kettle's", zh: "水壶正", color: "blue" },
          { en: "boiling!", zh: "沸腾着", color: "red" }
        ],
        grammar: {
          point: "倒装提示 There it is! & 现在进行时 boiling",
          rule: "语法详解：There it is!（就在那儿！）当主语是代词 it 时不倒装；The kettle's boiling 表示水壶里的水正在沸腾。",
          pattern: "There it is! It's in front of the window."
        }
      }
    ],
    hinge: {
      title: "乐高侦探镜：Is there any...? ↔ Can you see...?",
      explain: "找东西两连击：先问“有没有”（Is there any），再问“看得到吗”（Can you see）！",
      stateA: {
        label: "问有没有（不可数）",
        bricks: [
          { en: "Is there", zh: "有……吗", color: "red" },
          { en: "any water", zh: "一些水", color: "yellow" },
          { en: "in the kettle?", zh: "在水壶里", color: "purple" }
        ],
        full: "Is there any water in the kettle?"
      },
      stateB: {
        label: "问能不能看见",
        bricks: [
          { en: "Can you", zh: "你能……吗", color: "red" },
          { en: "see", zh: "看见", color: "green" },
          { en: "the teapot?", zh: "那个茶壶", color: "blue" }
        ],
        full: "Can you see the teapot?"
      },
      makePrompt: {
        goal: "用「Is there any ...?」或「Can you see ...?」向伙伴提问！",
        placeholder: "例如：Is there any tea in the cupboard?",
        keywords: ["is there any", "can you", "behind", "in front of"],
        slots: [
          { label: "选提问头", options: ["Is there any water", "Is there any tea", "Can you see the teapot", "Can you find the cups"] },
          { label: "选位置/结尾", options: ["in the kettle?", "in the cupboard?", "behind the bottle?", "now?"] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-43-1", zh: "这个水壶里有水吗？", en: "Is there any water in this kettle?",
        tip: "water 不可数用 Is there，疑问句用 any！",
        bricks: [
          { en: "Is there", zh: "有……吗", color: "red", role: "存在疑问" },
          { en: "any water", zh: "一些水", color: "yellow", role: "不可数名词" },
          { en: "in this kettle?", zh: "在这个水壶里", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-43-2", zh: "我能看见茶壶，但我看不见茶叶。", en: "I can see the teapot, but I can't see the tea.",
        tip: "can 和 can't 后都直接跟动词原形 see！",
        bricks: [
          { en: "I can see", zh: "我能看见", color: "green", role: "肯定能力" },
          { en: "the teapot,", zh: "茶壶", color: "blue", role: "宾语1" },
          { en: "but I can't see", zh: "但我看不见", color: "orange", role: "否定转折" },
          { en: "the tea.", zh: "茶叶", color: "blue", role: "宾语2" }
        ]
      },
      {
        id: "s-nce-43-3", zh: "快点，水开了！", en: "Hurry up! The kettle is boiling!",
        tip: "Hurry up! 是祈使句，is boiling 表示正在沸腾！",
        bricks: [
          { en: "Hurry up!", zh: "快点！", color: "yellow", role: "祈使提醒" },
          { en: "The kettle", zh: "水壶", color: "blue", role: "主语" },
          { en: "is boiling!", zh: "正在烧开", color: "red", role: "现在进行时" }
        ]
      }
    ]
  },

  {
    id: "nce-45",
    stage: 2,
    code: "Lesson 45-46",
    title: "The boss's letter 老板的信",
    grammarTitle: "情态动词 can / can't 表示能力与许可",
    pepBridge: "联动新PEP五上 Unit 4 What Can You Do?（技能与能力表达）",
    sceneDesc: "办公室里，老板要给帕梅拉一封信去打字，但字迹太潦草，连老板自己都认不出来！",
    teacherSummary: "《新概念1》语法详解 · Lesson 45-46 核心目标：① 全面掌握情态动词 can（能、会）与 can't（不能、不会）的肯定、否定及疑问用法；② 牢记情态动词铁律：can 没有人称和单复数变化（I/He/She/They can），后面永远接动词原形；③ 掌握名词所有格 the boss's letter 与 office 场景核心动词（type, read, ask）。",
    words: [
      {
        id: "nw-45-can", en: "can", pos: "modal v.", zh: "能够，会，可以", ipa: "/kæn/", icon: "strong",
        chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
        tip: "表示“能力”的超级积木，所有人称都用 can，后接动词原形！",
        exampleEn: "Can you come here a minute, Bob?", exampleZh: "鲍勃，你能过来一下吗？"
      },
      {
        id: "nw-45-boss", en: "boss", pos: "n.", zh: "老板，上司，首领", ipa: "/bɒs/", icon: "office",
        chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "ss", s: "/s/", k: "d" }],
        tip: "老板的信 = the boss's letter（词尾是 s 也可加 's 读 /ˈbɒsɪz/）！",
        exampleEn: "Where's the boss?", exampleZh: "老板在哪里？"
      },
      {
        id: "nw-45-minute", en: "minute", pos: "n.", zh: "分钟，一会儿，片刻", ipa: "/ˈmɪnɪt/", icon: "watch",
        chunks: [{ t: "mi", s: "/mɪ/", k: "v" }, { t: "nute", s: "/nɪt/", k: "s" }],
        tip: "a minute = 一会儿，come here a minute = 过来一下！",
        exampleEn: "Can you come here a minute please?", exampleZh: "请过来一下好吗？"
      },
      {
        id: "nw-45-ask", en: "ask", pos: "v.", zh: "请求，询问，要求", ipa: "/ɑːsk/", icon: "speech",
        chunks: [{ t: "a", s: "/ɑː/", k: "v" }, { t: "sk", s: "/sk/", k: "d" }],
        tip: "ask sb. to do sth. = 请某人做某事！",
        exampleEn: "Ask her to type this letter.", exampleZh: "请她把这封信打出来。"
      },
      {
        id: "nw-45-handwriting", en: "handwriting", pos: "n.", zh: "笔迹，书法，书写", ipa: "/ˈhændraɪtɪŋ/", icon: "pen",
        chunks: [{ t: "hand", s: "/hænd/", k: "c" }, { t: "wri", s: "/raɪ/", k: "v" }, { t: "ting", s: "/tɪŋ/", k: "s" }],
        tip: "合成词：hand（手）+ writing（书写）= 笔迹！注意 wr 中 w 不发音！",
        exampleEn: "The boss's handwriting is terrible!", exampleZh: "老板的字迹太糟糕了！"
      },
      {
        id: "nw-45-terrible", en: "terrible", pos: "adj.", zh: "糟糕的，可怕的，极坏的", ipa: "/ˈterəbl/", icon: "speech",
        chunks: [{ t: "te", s: "/te/", k: "v" }, { t: "rri", s: "/rə/", k: "c" }, { t: "ble", s: "/bl/", k: "s" }],
        tip: "词尾 -ble 发 /bl/，和 table、possible 一样！",
        exampleEn: "His handwriting is terrible.", exampleZh: "他的字写得太难认了。"
      },
      {
        id: "nw-45-type", en: "type", pos: "v./n.", zh: "打字；类型，品种", ipa: "/taɪp/", icon: "computer",
        chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "y", s: "/aɪ/", k: "v" }, { t: "pe", s: "/p/", k: "s" }],
        tip: "魔法 e 结构 y_e 发 /aɪ/，type a letter = 用电脑/打字机打信！",
        exampleEn: "Can Pamela type this letter for the boss?", exampleZh: "帕梅拉能帮老板打这封信吗？"
      },
      {
        id: "nw-45-letter", en: "letter", pos: "n.", zh: "信，函件；字母", ipa: "/ˈletə/", icon: "delivery",
        chunks: [{ t: "l", s: "/l/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "tter", s: "/tə/", k: "s" }],
        tip: "一词多义：既指“信件”，也指英文字母 A-Z 的“字母”！",
        exampleEn: "She can't read this letter.", exampleZh: "她看不懂这封信。"
      },
      {
        id: "nw-45-office", en: "office", pos: "n.", zh: "办公室，办事处", ipa: "/ˈɒfɪs/", icon: "office",
        chunks: [{ t: "o", s: "/ɒ/", k: "v" }, { t: "ff", s: "/f/", k: "c" }, { t: "ice", s: "/ɪs/", k: "s" }],
        tip: "next door = 隔壁，in her office = 在她的办公室里！",
        exampleEn: "She's next door in her office.", exampleZh: "她在隔壁她的办公室里。"
      }
    ],
    dialogue: [
      {
        speaker: "老板", avatar: "villager", side: "left",
        en: "Can you come here a minute please, Bob?", zh: "鲍勃，请过来一下好吗？",
        xray: [
          { en: "Can", zh: "可以……吗", color: "red" },
          { en: "you", zh: "你", color: "blue" },
          { en: "come here a minute?", zh: "过来一会儿", color: "green" }
        ],
        grammar: {
          point: "Can you...? 表示礼貌请求",
          rule: "语法详解：Can you + 动词原形 + please? 除了问能力，在口语中还常用来礼貌地请别人帮忙。",
          pattern: "Can you open the window, please?"
        }
      },
      {
        speaker: "鲍勃", avatar: "steve", side: "right",
        en: "Yes, sir? Where's Pamela? She's next door. She's in her office, sir.", zh: "什么事，先生？帕梅拉在哪儿？她在隔壁，在她的办公室里，先生。",
        xray: [
          { en: "She's", zh: "她在", color: "blue" },
          { en: "next door.", zh: "在隔壁", color: "purple" }
        ],
        grammar: {
          point: "方位短语 next door（在隔壁）",
          rule: "语法详解：next door 本身作表语或状语，前面不需要加 in 或 at（直接说 She is next door.）。",
          pattern: "My classroom is next door."
        }
      },
      {
        speaker: "老板", avatar: "villager", side: "left",
        en: "Can she type this letter for me? Ask her please.", zh: "她能帮我把这封信打出来吗？请问问她。",
        xray: [
          { en: "Can", zh: "能……吗", color: "red" },
          { en: "she", zh: "她（三单不变）", color: "blue" },
          { en: "type this letter", zh: "打这封信", color: "green" },
          { en: "for me?", zh: "帮我", color: "purple" }
        ],
        grammar: {
          point: "情态动词 can 无人称变化（Can she type...?）",
          rule: "语法详解：即使主语是第三人称单数 she，情态动词 can 和后面的动词原形 type 都不加 s！",
          pattern: "Can he swim across the river?"
        }
      },
      {
        speaker: "帕梅拉", avatar: "alex", side: "right",
        en: "Yes, of course I can. Here you are. Thank you, Bob. Bob!", zh: "是的，我当然能。给你。谢谢你，鲍勃。鲍勃！",
        xray: [
          { en: "Yes, of course", zh: "是的，当然", color: "yellow" },
          { en: "I can.", zh: "我能", color: "green" }
        ],
        grammar: {
          point: "热情肯定回答：Yes, of course I can.",
          rule: "语法详解：用 of course（当然）加强语气，比单独的 Yes, I can. 更热情、爽快！",
          pattern: "Can you help me? Yes, of course I can."
        }
      },
      {
        speaker: "帕梅拉", avatar: "alex", side: "right",
        en: "I can't type this letter. I can't read it! The boss's handwriting is terrible!", zh: "我打不了这封信。我根本看不懂！老板的笔迹太糟糕了！",
        xray: [
          { en: "I", zh: "我", color: "blue" },
          { en: "can't", zh: "不能/无法", color: "orange" },
          { en: "read it!", zh: "看懂它", color: "red" }
        ],
        grammar: {
          point: "can't + 动词原形表示“做不到”",
          rule: "语法详解：can 的否定形式是 cannot，口语常缩写为 can't，后接动词原形（can't type / can't read）。",
          pattern: "I can't lift this heavy box."
        }
      }
    ],
    hinge: {
      title: "乐高技能开关：can（会/能）↔ can't（不会/不能）",
      explain: "不管是 I、he 还是 she，can 和 can't 永远不变形，后面直接接动词原形！",
      stateA: {
        label: "能做到（can）",
        bricks: [
          { en: "She", zh: "她", color: "blue" },
          { en: "can", zh: "能够", color: "green" },
          { en: "type this letter.", zh: "打这封信", color: "red" }
        ],
        full: "She can type this letter."
      },
      stateB: {
        label: "做不到（can't）",
        bricks: [
          { en: "I", zh: "我", color: "blue" },
          { en: "can't", zh: "不能", color: "orange" },
          { en: "read it!", zh: "看懂它", color: "red" }
        ],
        full: "I can't read it!"
      },
      makePrompt: {
        goal: "用「主语 + can/can't + 动词原形」说说你会或不会做什么！",
        placeholder: "例如：She can type this letter, but she can't read it.",
        keywords: ["can", "can't"],
        slots: [
          { label: "选主语与能力", options: ["I can", "I can't", "She can", "Can you"] },
          { label: "选动作原形", options: ["type this letter.", "read his handwriting.", "make the tea.", "come here a minute?"] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-45-1", zh: "她能帮我把这封信打出来吗？", en: "Can she type this letter for me?",
        tip: "Can 放句首提问，主语是 she 后面动词也用原形 type！",
        bricks: [
          { en: "Can", zh: "能……吗", color: "red", role: "情态动词" },
          { en: "she", zh: "她", color: "blue", role: "主语" },
          { en: "type this letter", zh: "打这封信", color: "green", role: "动词原形+宾语" },
          { en: "for me?", zh: "帮我", color: "purple", role: "对象" }
        ]
      },
      {
        id: "s-nce-45-2", zh: "我打不了这封信，我看不懂它！", en: "I can't type this letter. I can't read it!",
        tip: "can't 后接动词原形 type 和 read！",
        bricks: [
          { en: "I can't", zh: "我不能", color: "orange", role: "否定能力" },
          { en: "type this letter.", zh: "打这封信", color: "green", role: "动作1" },
          { en: "I can't", zh: "我不能", color: "orange", role: "否定能力" },
          { en: "read it!", zh: "看懂它", color: "red", role: "动作2" }
        ]
      },
      {
        id: "s-nce-45-3", zh: "老板的笔迹太糟糕了！", en: "The boss's handwriting is terrible!",
        tip: "boss's 表示“老板的”，handwriting 是不可数名词用 is！",
        bricks: [
          { en: "The boss's", zh: "老板的", color: "purple", role: "所有格" },
          { en: "handwriting", zh: "笔迹", color: "blue", role: "主语" },
          { en: "is", zh: "是", color: "red", role: "连接" },
          { en: "terrible!", zh: "糟糕的", color: "green", role: "表语" }
        ]
      }
    ]
  },

  {
    id: "nce-47",
    stage: 2,
    code: "Lesson 47-48",
    title: "A cup of coffee 一杯咖啡",
    grammarTitle: "一般现在时：Do you like...? / Do you want...?",
    pepBridge: "联动新PEP三下-五上 饮食喜好（Do you like...? 与一般现在时）",
    sceneDesc: "克里斯汀邀请安喝咖啡，询问她喜欢不加奶还是加奶的咖啡，还有新鲜的饼干……",
    teacherSummary: "《新概念1》语法详解 · Lesson 47-48 核心目标：① 正式引入实义动词的一般现在时（表示长期喜好、习惯或意愿）：Do you like/want...?；② 掌握助动词 do / don't 的用法（Yes, I do. / No, I don't. / I don't like...）；③ 区分 Do you like...?（泛指长期喜好，常接不可数或复数名词）与 Do you want...?（此刻想要什么）。",
    words: [
      {
        id: "nw-47-like", en: "like", pos: "v.", zh: "喜欢，喜爱，想要", ipa: "/laɪk/", icon: "friendly",
        chunks: [{ t: "l", s: "/l/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ke", s: "/k/", k: "s" }],
        tip: "魔法 e 结构 i_e 发 /aɪ/，表长期喜好用 Do you like...?",
        exampleEn: "Do you like coffee, Ann?", exampleZh: "安，你喜欢喝咖啡吗？"
      },
      {
        id: "nw-47-want", en: "want", pos: "v.", zh: "想要，需要，希望", ipa: "/wɒnt/", icon: "gift",
        chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "a", s: "/ɒ/", k: "v" }, { t: "nt", s: "/nt/", k: "d" }],
        tip: "w 后的 a 常发 /ɒ/！want a cup = 想要一杯！",
        exampleEn: "Do you want a cup?", exampleZh: "你想要来一杯吗？"
      },
      {
        id: "nw-47-fresh", en: "fresh", pos: "adj.", zh: "新鲜的，清新的，刚做的", ipa: "/freʃ/", icon: "vegetable",
        chunks: [{ t: "fr", s: "/fr/", k: "d" }, { t: "e", s: "/e/", k: "v" }, { t: "sh", s: "/ʃ/", k: "d" }],
        tip: "sh 发 /ʃ/，fresh fruit / fresh eggs = 新鲜水果/新鲜鸡蛋！",
        exampleEn: "They're very fresh.", exampleZh: "它们非常新鲜。"
      },
      {
        id: "nw-47-egg", en: "egg", pos: "n.", zh: "鸡蛋，蛋", ipa: "/eɡ/", icon: "kitchen",
        chunks: [{ t: "e", s: "/e/", k: "v" }, { t: "gg", s: "/ɡ/", k: "d" }],
        tip: "以元音音素 /e/ 开头，“一个鸡蛋”要说 an egg！",
        exampleEn: "Do you like eggs?", exampleZh: "你喜欢吃鸡蛋吗？"
      },
      {
        id: "nw-47-butter", en: "butter", pos: "n.", zh: "黄油，奶油", ipa: "/ˈbʌtə/", icon: "cake",
        chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "tter", s: "/tə/", k: "s" }],
        tip: "不可数名词，涂在面包上的黄油就是 butter！",
        exampleEn: "I like bread and butter.", exampleZh: "我喜欢面包配黄油。"
      },
      {
        id: "nw-47-pure", en: "pure", pos: "adj.", zh: "纯净的，纯洁的，纯正的", ipa: "/pjʊə/", icon: "bowl",
        chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "ure", s: "/jʊə/", k: "v" }],
        tip: "pure honey = 纯天然蜂蜜，pure water = 纯净水！",
        exampleEn: "Do you want any pure honey?", exampleZh: "你想要一些纯蜂蜜吗？"
      },
      {
        id: "nw-47-honey", en: "honey", pos: "n.", zh: "蜂蜜；亲爱的（昵称）", ipa: "/ˈhʌni/", icon: "candy",
        chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "o", s: "/ʌ/", k: "v" }, { t: "ney", s: "/ni/", k: "s" }],
        tip: "o 发短音 /ʌ/，和 money（钱）是超级押韵好兄弟！",
        exampleEn: "I like pure honey.", exampleZh: "我喜欢纯蜂蜜。"
      },
      {
        id: "nw-47-biscuit", en: "biscuit", pos: "n.", zh: "饼干，小点心", ipa: "/ˈbɪskɪt/", icon: "cake",
        chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "sc", s: "/sk/", k: "d" }, { t: "uit", s: "/ɪt/", k: "s" }],
        tip: "字母 u 不发音！英式叫 biscuit，美式叫 cookie！",
        exampleEn: "Do you want a biscuit?", exampleZh: "你想要一块饼干吗？"
      },
      {
        id: "nw-47-choice", en: "choice", pos: "adj./n.", zh: "上等的，精选的；选择", ipa: "/tʃɔɪs/", icon: "gift",
        chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "oi", s: "/ɔɪ/", k: "v" }, { t: "ce", s: "/s/", k: "s" }],
        tip: "oi 发 /ɔɪ/，choice apples = 精选的上等苹果！",
        exampleEn: "These are choice apples.", exampleZh: "这些都是上等苹果。"
      }
    ],
    dialogue: [
      {
        speaker: "克里斯汀", avatar: "alex", side: "left",
        en: "Do you like coffee, Ann?", zh: "安，你喜欢喝咖啡吗？",
        xray: [
          { en: "Do", zh: "助动词（提问）", color: "red" },
          { en: "you", zh: "你", color: "blue" },
          { en: "like coffee?", zh: "喜欢咖啡", color: "green" }
        ],
        grammar: {
          point: "一般现在时疑问句：Do you + 动词原形...?",
          rule: "语法详解：当句子里没有 be 动词或 can/must，而是实义动词（like / want）时，必须请助动词 Do 到句首来帮忙提问！",
          pattern: "Do you like tea?"
        }
      },
      {
        speaker: "安", avatar: "villager", side: "right",
        en: "Yes, I do.", zh: "是的，我喜欢。",
        xray: [
          { en: "Yes,", zh: "是的", color: "yellow" },
          { en: "I do.", zh: "我喜欢（简答）", color: "green" }
        ],
        grammar: {
          point: "Do 提问，Do 回答",
          rule: "语法详解：用 Do you...? 提问，肯定简答是 Yes, I do.，否定简答是 No, I don't.，不能回答 Yes, I am.！",
          pattern: "Do you like milk? Yes, I do. / No, I don't."
        }
      },
      {
        speaker: "克里斯汀", avatar: "alex", side: "left",
        en: "Do you want a cup? Do you want any sugar?", zh: "你想来一杯吗？你要放点糖吗？",
        xray: [
          { en: "Do", zh: "助动词", color: "red" },
          { en: "you", zh: "你", color: "blue" },
          { en: "want any sugar?", zh: "想要一些糖", color: "green" }
        ],
        grammar: {
          point: "区分 like（长期喜好）与 want（此刻想要）",
          rule: "语法详解：Do you like coffee? 问平时喜不喜欢喝；Do you want a cup? 问现在要不要来一杯，两句层层递进。",
          pattern: "Do you want a biscuit?"
        }
      },
      {
        speaker: "安", avatar: "villager", side: "right",
        en: "Yes, please. Do you want any milk? No, thank you. I don't like milk in my coffee. I like black coffee.", zh: "好的，谢谢。要加牛奶吗？不用了，谢谢。我不喜欢在咖啡里加奶，我喜欢清咖啡。",
        xray: [
          { en: "I", zh: "我", color: "blue" },
          { en: "don't like", zh: "不喜欢（否定）", color: "orange" },
          { en: "milk in my coffee.", zh: "咖啡里加牛奶", color: "green" }
        ],
        grammar: {
          point: "一般现在时否定句：I don't + 动词原形",
          rule: "语法详解：实义动词变否定不能直接加 not（不能说 I like not），必须请助动词 don't 放在动词原形前面：I don't like...；black coffee 指不加奶的清咖啡。",
          pattern: "I don't like butter. I like honey."
        }
      },
      {
        speaker: "克里斯汀", avatar: "alex", side: "left",
        en: "Do you like biscuits? Yes, I do. Do you want one? Yes, please.", zh: "你喜欢吃饼干吗？是的，喜欢。想要一块吗？好的，谢谢。",
        xray: [
          { en: "Do you like", zh: "你喜欢……吗", color: "red" },
          { en: "biscuits?", zh: "饼干（泛指用复数）", color: "green" }
        ],
        grammar: {
          point: "表达泛指喜好：可数名词用复数",
          rule: "语法详解：说喜欢某类可数物品时，名词要用复数形式（Do you like biscuits / apples / eggs?）；后文用 one 指代“其中一块”。",
          pattern: "Do you like apples? Yes, I do."
        }
      }
    ],
    hinge: {
      title: "乐高助动词魔方：Do（提问）↔ don't（否定）",
      explain: "遇到实义动词 like / want，变疑问句头顶加 Do，变否定动词前加 don't！",
      stateA: {
        label: "疑问句（Do you...?）",
        bricks: [
          { en: "Do", zh: "助动词", color: "red" },
          { en: "you", zh: "你", color: "blue" },
          { en: "like coffee?", zh: "喜欢咖啡", color: "green" }
        ],
        full: "Do you like coffee?"
      },
      stateB: {
        label: "否定句（I don't...）",
        bricks: [
          { en: "I", zh: "我", color: "blue" },
          { en: "don't", zh: "不", color: "orange" },
          { en: "like milk.", zh: "喜欢牛奶", color: "green" }
        ],
        full: "I don't like milk."
      },
      makePrompt: {
        goal: "用「Do you like/want...?」或「I don't like ...」聊聊你的饮食喜好！",
        placeholder: "例如：Do you like biscuits? 或 I don't like milk.",
        keywords: ["do you", "don't", "like", "want"],
        slots: [
          { label: "选开头", options: ["Do you like", "Do you want", "I like", "I don't like"] },
          { label: "选食物饮品", options: ["coffee?", "a biscuit?", "pure honey.", "milk in my coffee.", "fresh eggs."] }
        ]
      }
    },
    sentences: [
      {
        id: "s-nce-47-1", zh: "安，你喜欢喝咖啡吗？", en: "Do you like coffee, Ann?",
        tip: "实义动词 like 变疑问，句首必须请助动词 Do 帮忙！",
        bricks: [
          { en: "Do", zh: "助动词", color: "red", role: "提问助动词" },
          { en: "you", zh: "你", color: "blue", role: "主语" },
          { en: "like", zh: "喜欢", color: "green", role: "动词原形" },
          { en: "coffee, Ann?", zh: "咖啡，安", color: "purple", role: "宾语+称呼" }
        ]
      },
      {
        id: "s-nce-47-2", zh: "我不喜欢在咖啡里加牛奶。", en: "I don't like milk in my coffee.",
        tip: "实义动词否定用 don't + 动词原形！",
        bricks: [
          { en: "I", zh: "我", color: "blue", role: "主语" },
          { en: "don't like", zh: "不喜欢", color: "orange", role: "否定谓语" },
          { en: "milk", zh: "牛奶", color: "green", role: "宾语" },
          { en: "in my coffee.", zh: "在我的咖啡里", color: "purple", role: "地点" }
        ]
      },
      {
        id: "s-nce-47-3", zh: "你喜欢吃饼干吗？想要一块吗？", en: "Do you like biscuits? Do you want one?",
        tip: "like 问长期喜好用复数 biscuits，want 问此刻需要用 one！",
        bricks: [
          { en: "Do you like", zh: "你喜欢……吗", color: "red", role: "问喜好" },
          { en: "biscuits?", zh: "饼干", color: "green", role: "复数泛指" },
          { en: "Do you want", zh: "你想要……吗", color: "yellow", role: "问需求" },
          { en: "one?", zh: "一块", color: "blue", role: "代词" }
        ]
      }
    ]
  }
);
