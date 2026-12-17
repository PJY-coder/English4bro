// New Concept English Book 1 (新概念英语第1册 · 全册 Lessons 1-144，共 72 组课文，分 6 卷)
window.NCE1_DATA = {
  stages: [
    { id: 1, label: "第1卷 · L1-24", short: "L1-24", desc: "入门问答·单复数·颜色物主" },
    { id: 2, label: "第2卷 · L25-48", short: "L25-48", desc: "There be·进行时·be going to" },
    { id: 3, label: "第3卷 · L49-72", short: "L49-72", desc: "一般现在时·四季·一般过去时" },
    { id: 4, label: "第4卷 · L73-96", short: "L73-96", desc: "不规则过去式·现在完成时·will" },
    { id: 5, label: "第5卷 · L97-120", short: "L97-120", desc: "比较级最高级·复合代词·过去进行" },
    { id: 6, label: "第6卷 · L121-144", short: "L121-144", desc: "定语从句·if条件句·被动语态" }
  ],
  getStage: function (lesson) {
    if (!lesson) return 1;
    if (lesson.stage) return lesson.stage;
    const m = String(lesson.id || "").match(/\d+/);
    const num = m ? Number(m[0]) : 1;
    return Math.min(6, Math.max(1, Math.ceil(num / 24)));
  },
  lessons: [
    {
      id: "nce-1",
      code: "Lesson 1-2",
      title: "Excuse me! 寻找丢失的手提包",
      grammarTitle: "一般疑问句：Is this your ...? 与肯定简答",
      pepBridge: "联动新PEP四上 Unit 6 衣物归属（coat/dress/shirt）",
      sceneDesc: "像素广场上，一位乐高先生捡到了一个手提包，急忙叫住前面的女士……",
      teacherSummary: "《新概念1》语法详解 · Lesson 1-2 核心目标：① 掌握 be 动词单数一般疑问句结构 Is this your + 名词?；② 区分事前礼貌打扰 Excuse me 与事后道歉 Sorry；③ 掌握肯定简略回答 Yes, it is.（注意 it is 不能缩写成 it's）。",
      words: [
        {
          id: "nw-excuse", en: "excuse", pos: "v./n.", zh: "原谅，劳驾；借口，理由", ipa: "/ɪkˈskjuːz/", icon: "speech",
          chunks: [{ t: "ex", s: "/ɪk/", k: "c" }, { t: "cu", s: "/skjuː/", k: "v" }, { t: "se", s: "/z/", k: "d" }],
          tip: "找人搭话先说 Excuse me!（事前打扰）",
          exampleEn: "Excuse me!", exampleZh: "打扰一下！"
        },
        {
          id: "nw-me", en: "me", pos: "pron.", zh: "我（I 的宾格）", ipa: "/miː/", icon: "friendly",
          chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "e", s: "/iː/", k: "v" }],
          tip: "放在动词或介词后面用宾格 me（Excuse me / Help me）！",
          exampleEn: "Excuse me, is this your pen?", exampleZh: "打扰一下，这是你的钢笔吗？"
        },
        {
          id: "nw-yes", en: "yes", pos: "adv./int.", zh: "是的，对，什么事", ipa: "/jes/", icon: "speech",
          chunks: [{ t: "y", s: "/j/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "s", s: "/s/", k: "c" }],
          tip: "读升调 Yes? 表示礼貌回应“什么事？”",
          exampleEn: "Yes, it is.", exampleZh: "是的，它是。"
        },
        {
          id: "nw-is", en: "is", pos: "v.", zh: "是，在（be动词第三人称单数）", ipa: "/ɪz/", icon: "toy",
          chunks: [{ t: "i", s: "/ɪ/", k: "v" }, { t: "s", s: "/z/", k: "c" }],
          tip: "单数主语（this/that/he/she/it）都配 is！",
          exampleEn: "This is my handbag.", exampleZh: "这是我的手提包。"
        },
        {
          id: "nw-this", en: "this", pos: "pron./det.", zh: "这，这个（指近处单数）", ipa: "/ðɪs/", icon: "speech",
          chunks: [{ t: "th", s: "/ð/", k: "d" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "s", s: "/s/", k: "c" }],
          tip: "th 咬舌震动发 /ð/，指手边近处的东西！",
          exampleEn: "Is this your handbag?", exampleZh: "这是你的手提包吗？"
        },
        {
          id: "nw-your", en: "your", pos: "pron./det.", zh: "你的，你们的", ipa: "/jɔː/", icon: "friendly",
          chunks: [{ t: "y", s: "/j/", k: "c" }, { t: "our", s: "/ɔː/", k: "d" }],
          tip: "形容词性物主代词，后面必须紧跟名词！",
          exampleEn: "Is this your watch?", exampleZh: "这是你的手表吗？"
        },
        {
          id: "nw-handbag", en: "handbag", pos: "n.", zh: "手提包，拎包", ipa: "/ˈhændbæɡ/", icon: "handbag",
          chunks: [{ t: "hand", s: "手", k: "s" }, { t: "bag", s: "包", k: "s" }],
          tip: "合成词：hand(手) + bag(包) = 手提包！",
          exampleEn: "Is this your handbag?", exampleZh: "这是你的手提包吗？"
        },
        {
          id: "nw-pardon", en: "pardon", pos: "int./n./v.", zh: "原谅，请再说一遍；宽恕", ipa: "/ˈpɑːdn/", icon: "speech",
          chunks: [{ t: "par", s: "/pɑː/", k: "d" }, { t: "don", s: "/dn/", k: "s" }],
          tip: "没听清别人说话，礼貌升调说 Pardon?",
          exampleEn: "Pardon?", exampleZh: "请再说一遍？"
        },
        {
          id: "nw-it", en: "it", pos: "pron.", zh: "它（指物或动物）", ipa: "/ɪt/", icon: "toy",
          chunks: [{ t: "i", s: "/ɪ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "回答 Is this...? 时主语换成 it（Yes, it is.）！",
          exampleEn: "Yes, it is.", exampleZh: "是的，它是。"
        },
        {
          id: "nw-thank-you", en: "thank you", pos: "int.", zh: "感谢你，谢谢你", ipa: "/θæŋk juː/", icon: "friendly",
          chunks: [{ t: "thank", s: "谢谢", k: "s" }, { t: "you", s: "你", k: "s" }],
          tip: "th 发清音 /θ/，后面加 very much 表示非常感谢！",
          exampleEn: "Thank you very much!", exampleZh: "非常感谢你！"
        },
        {
          id: "nw-very-much", en: "very much", pos: "adv.", zh: "非常地，很", ipa: "/ˈveri mʌtʃ/", icon: "speech",
          chunks: [{ t: "very", s: "非常", k: "s" }, { t: "much", s: "多", k: "s" }],
          tip: "放在动词短语后面表程度（Thank you very much）！",
          exampleEn: "I like it very much.", exampleZh: "我非常喜欢它。"
        },
        {
          id: "nw-watch", en: "watch", pos: "n./v.", zh: "手表；观看，注视，当心", ipa: "/wɒtʃ/", icon: "watch",
          chunks: [{ t: "wa", s: "/wɒ/", k: "v" }, { t: "tch", s: "/tʃ/", k: "d" }],
          tip: "tch 合体发 /tʃ/，Lesson 2 替换练习生词！",
          exampleEn: "Is this your watch?", exampleZh: "这是你的手表吗？"
        },
        {
          id: "nw-coat", en: "coat", pos: "n.", zh: "上衣，外衣，大衣", ipa: "/kəʊt/", icon: "coat",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "oa", s: "/əʊ/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "oa 发 /əʊ/，Lesson 2 替换生词！",
          exampleEn: "Is this your coat?", exampleZh: "这是你的大衣吗？"
        },
        {
          id: "nw-dress", en: "dress", pos: "n./v.", zh: "连衣裙，服装；穿衣，打扮", ipa: "/dres/", icon: "shirt",
          chunks: [{ t: "dr", s: "/dr/", k: "d" }, { t: "e", s: "/e/", k: "v" }, { t: "ss", s: "/s/", k: "c" }],
          tip: "dr 合体块，Lesson 2 替换生词！",
          exampleEn: "Is this your dress?", exampleZh: "这是你的连衣裙吗？"
        },
        {
          id: "nw-skirt", en: "skirt", pos: "n.", zh: "短裙，裙子", ipa: "/skɜːt/", icon: "shirt",
          chunks: [{ t: "sk", s: "/sk/", k: "d" }, { t: "ir", s: "/ɜː/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "对比 shirt(衬衫) 和 skirt(短裙)！",
          exampleEn: "Is this your skirt?", exampleZh: "这是你的短裙吗？"
        },
        {
          id: "nw-shirt", en: "shirt", pos: "n.", zh: "衬衫，衬衣", ipa: "/ʃɜːt/", icon: "shirt",
          chunks: [{ t: "sh", s: "/ʃ/", k: "d" }, { t: "ir", s: "/ɜː/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "sh + ir + t，短袖 T-shirt 也是它！",
          exampleEn: "Is this your shirt?", exampleZh: "这是你的衬衫吗？"
        },
        {
          id: "nw-car", en: "car", pos: "n.", zh: "小汽车，车厢", ipa: "/kɑː/", icon: "toy",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "ar", s: "/ɑː/", k: "d" }],
          tip: "ar 发长元音 /ɑː/，Lesson 2 必背生词！",
          exampleEn: "Is this your car?", exampleZh: "这是你的小汽车吗？"
        },
        {
          id: "nw-house", en: "house", pos: "n.", zh: "房子，住宅，屋子", ipa: "/haʊs/", icon: "bedroom",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "ou", s: "/aʊ/", k: "d" }, { t: "se", s: "/s/", k: "s" }],
          tip: "ou 发 /aʊ/，和 mouse(老鼠) 押韵！",
          exampleEn: "Is this your house?", exampleZh: "这是你的房子吗？"
        }
      ],
      dialogue: [
        {
          speaker: "乐高先生", avatar: "steve", side: "left",
          en: "Excuse me!", zh: "打扰一下！",
          xray: [{ en: "Excuse", zh: "原谅", color: "red" }, { en: "me!", zh: "我", color: "blue" }],
          grammar: {
            point: "事前礼貌打扰用语：Excuse me!",
            rule: "语法详解：向陌生人搭话、问路或请人让路前，用 Excuse me!（事前打扰）；做错事后道歉才用 Sorry!。me 是 I 的宾格，放在动词 excuse 后面。",
            pattern: "Excuse me! Is this your pen?"
          }
        },
        {
          speaker: "乐高女士", avatar: "alex", side: "right",
          en: "Yes?", zh: "什么事？",
          xray: [{ en: "Yes?", zh: "嗯？什么事？", color: "yellow" }],
          grammar: {
            point: "升调回应：Yes?",
            rule: "语法详解：别人喊你 Excuse me 时，用升调说 Yes? 不是“是的”，而是礼貌地回应“什么事？请讲？”。",
            pattern: "Yes? Can I help you?"
          }
        },
        {
          speaker: "乐高先生", avatar: "steve", side: "left",
          en: "Is this your handbag?", zh: "这是你的手提包吗？",
          xray: [
            { en: "Is", zh: "是……吗", color: "red" },
            { en: "this", zh: "这个", color: "blue" },
            { en: "your handbag?", zh: "你的手提包", color: "green" }
          ],
          grammar: {
            point: "一般疑问句语序：Is + this + your + 单数名词?",
            rule: "语法详解：① 陈述句 This is your handbag. 把 be 动词 Is 提到句首就变成一般疑问句，句尾读升调；② this 指近处单个物品；③ your 是形容词性物主代词，后面必须紧跟名词（handbag）。",
            pattern: "Is this your schoolbag?"
          }
        },
        {
          speaker: "乐高女士", avatar: "alex", side: "right",
          en: "Pardon?", zh: "对不起，请再说一遍？",
          xray: [{ en: "Pardon?", zh: "没听清，再说一遍？", color: "yellow" }],
          grammar: {
            point: "请求重复：Pardon?",
            rule: "语法详解：完整形式是 I beg your pardon?，当没听清对方的话时用升调说 Pardon?，比直接说 What? 礼貌得多！",
            pattern: "Pardon? Please say that again."
          }
        },
        {
          speaker: "乐高先生", avatar: "steve", side: "left",
          en: "Is this your handbag?", zh: "这是你的手提包吗？",
          xray: [
            { en: "Is", zh: "是……吗", color: "red" },
            { en: "this", zh: "这个", color: "blue" },
            { en: "your handbag?", zh: "你的手提包", color: "green" }
          ],
          grammar: {
            point: "重读关键词：your handbag",
            rule: "语法详解：重复问句时，可以适当放慢语速并清晰重读名词 handbag，帮助对方听清核心物品。",
            pattern: "Is this your watch?"
          }
        },
        {
          speaker: "乐高女士", avatar: "alex", side: "right",
          en: "Yes, it is. Thank you very much!", zh: "是的，它是。非常感谢你！",
          xray: [
            { en: "Yes, it is.", zh: "是的，它是", color: "green" },
            { en: "Thank you", zh: "谢谢你", color: "red" },
            { en: "very much!", zh: "非常", color: "purple" }
          ],
          grammar: {
            point: "必考易错点：Yes, it is.（不能缩写！）",
            rule: "语法详解：① 问句用 this，答句主语必须换成代词 it（不能答 Yes, this is）；② 肯定简略回答中 it is 绝对不能缩写成 Yes, it's!；③ very much 修饰动词短语 thank you，表示“非常”。",
            pattern: "Yes, it is. Thank you very much!"
          }
        }
      ],
      hinge: {
        title: "新概念第1课核心机关：陈述句 ↔ 疑问句翻转",
        explain: "把红色积木 is 移到蓝色积木 this 前面，句号变问号，立刻变成提问！翻转看完后再自己造一句吧！",
        stateA: {
          label: "陈述：这是你的手提包。",
          bricks: [
            { en: "This", zh: "这个", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "your handbag.", zh: "你的手提包", color: "green" }
          ],
          full: "This is your handbag."
        },
        stateB: {
          label: "疑问：这是你的手提包吗？",
          bricks: [
            { en: "Is", zh: "是……吗", color: "red" },
            { en: "this", zh: "这个", color: "blue" },
            { en: "your handbag?", zh: "你的手提包", color: "green" }
          ],
          full: "Is this your handbag?"
        },
        makePrompt: {
          goal: "用「Is this your ...?」或「This is my ...」自己造一个新概念句型！",
          placeholder: "例如：Is this your watch? 或 This is my car.",
          keywords: ["this", "is", "your", "my"],
          slots: [
            { label: "选句式", options: ["Is this your", "This is my"] },
            { label: "选物品", options: ["handbag?", "watch?", "coat?", "car.", "house."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-1-1", zh: "这是你的手提包吗？", en: "Is this your handbag?",
          tip: "问“是不是”，红色积木 Is 冲到最前面！",
          bricks: [
            { en: "Is", zh: "是……吗", color: "red", role: "提问连接" },
            { en: "this", zh: "这个", color: "blue", role: "主角" },
            { en: "your", zh: "你的", color: "purple", role: "所属" },
            { en: "handbag?", zh: "手提包", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-nce-1-2", zh: "是的，它是。非常感谢你！", en: "Yes, it is. Thank you very much!",
          tip: "肯定简答 Yes, it is. 绝不能缩写成 it's！",
          bricks: [
            { en: "Yes,", zh: "是的", color: "yellow", role: "应答" },
            { en: "it is.", zh: "它是", color: "blue", role: "主谓" },
            { en: "Thank you", zh: "谢谢你", color: "red", role: "感谢" },
            { en: "very much!", zh: "非常", color: "purple", role: "程度" }
          ]
        },
        {
          id: "s-nce-1-3", zh: "打扰一下，这是你的手表吗？", en: "Excuse me, is this your watch?",
          tip: "礼貌问陌生人先说 Excuse me，再接一般疑问句！",
          bricks: [
            { en: "Excuse me,", zh: "打扰一下", color: "yellow", role: "礼貌开头" },
            { en: "is", zh: "是……吗", color: "red", role: "提问连接" },
            { en: "this", zh: "这个", color: "blue", role: "主角" },
            { en: "your watch?", zh: "你的手表", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-nce-1-4", zh: "这是我的大衣。", en: "This is my coat.",
          tip: "陈述句顺序：蓝色主角(This) + 红色连接(is) + 绿色物品(my coat)！",
          bricks: [
            { en: "This", zh: "这", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "my coat.", zh: "我的大衣", color: "green", role: "物品" }
          ]
        }
      ]
    },

    {
      id: "nce-3",
      code: "Lesson 3-4",
      title: "Sorry, sir. 衣帽间乌龙事件",
      grammarTitle: "否定句 This is not... / Here is... / this vs that",
      pepBridge: "强化数字 five、礼貌用语 please / sorry",
      sceneDesc: "下雨天，方块先生在衣帽间拿错了一把伞，工作人员连忙道歉……",
      teacherSummary: "《新概念1》语法详解 · Lesson 3-4 核心目标：① 掌握否定句 This is not... 与否定简答 No, it isn't.；② 掌握倒装递物句 Here is your...；③ 对比近指指示代词 this 与远指指示代词 that；④ 了解敬称 sir 单独使用不加姓氏。",
      words: [
        {
          id: "nw-umbrella", en: "umbrella", pos: "n.", zh: "伞，雨伞", ipa: "/ʌmˈbrelə/", icon: "umbrella",
          chunks: [{ t: "um", s: "/ʌm/", k: "v" }, { t: "brel", s: "/brel/", k: "c" }, { t: "la", s: "/lə/", k: "s" }],
          tip: "三段拼读：um-brel-la，前面用 an（an umbrella）！",
          exampleEn: "This is not my umbrella.", exampleZh: "这不是我的雨伞。"
        },
        {
          id: "nw-please", en: "please", pos: "int./v.", zh: "请；使高兴，取悦", ipa: "/pliːz/", icon: "speech",
          chunks: [{ t: "pl", s: "/pl/", k: "d" }, { t: "ea", s: "/iː/", k: "d" }, { t: "se", s: "/z/", k: "s" }],
          tip: "请求别人帮忙，句首或句尾加 please！",
          exampleEn: "My coat and my umbrella, please.", exampleZh: "请把我的大衣和伞拿给我。"
        },
        {
          id: "nw-here", en: "here", pos: "adv.", zh: "这里，在这里，向这里", ipa: "/hɪə/", icon: "window",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "ere", s: "/ɪə/", k: "d" }],
          tip: "Here is... = 这是/给你……！",
          exampleEn: "Here is my ticket.", exampleZh: "这是我的票。"
        },
        {
          id: "nw-my", en: "my", pos: "pron./det.", zh: "我的", ipa: "/maɪ/", icon: "friendly",
          chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "y", s: "/aɪ/", k: "v" }],
          tip: "形容词性物主代词，后面必接名词（my ticket）！",
          exampleEn: "That is my umbrella.", exampleZh: "那把是我的雨伞。"
        },
        {
          id: "nw-ticket", en: "ticket", pos: "n.", zh: "票，门票，存衣牌", ipa: "/ˈtɪkɪt/", icon: "ticket",
          chunks: [{ t: "tick", s: "/tɪk/", k: "c" }, { t: "et", s: "/ɪt/", k: "s" }],
          tip: "tick + et，记住 ck 永远发 /k/！",
          exampleEn: "Here is my ticket.", exampleZh: "这是我的票。"
        },
        {
          id: "nw-number", en: "number", pos: "n./v.", zh: "数字，号码，数量；编号", ipa: "/ˈnʌmbə/", icon: "ticket",
          chunks: [{ t: "num", s: "/nʌm/", k: "v" }, { t: "ber", s: "/bə/", k: "s" }],
          tip: "Number five = 5号！",
          exampleEn: "Number five, please.", exampleZh: "请找5号。"
        },
        {
          id: "nw-five", en: "five", pos: "num.", zh: "五，五个", ipa: "/faɪv/", icon: "toy",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ve", s: "/v/", k: "d" }],
          tip: "魔法 e 结构 i_e，v 要上牙轻咬下唇震动！",
          exampleEn: "It is number five.", exampleZh: "它是5号。"
        },
        {
          id: "nw-sorry", en: "sorry", pos: "adj.", zh: "对不起的，抱歉的，难过的", ipa: "/ˈsɒri/", icon: "speech",
          chunks: [{ t: "sor", s: "/sɒ/", k: "v" }, { t: "ry", s: "/ri/", k: "s" }],
          tip: "事后道歉用 Sorry! 中间有两个 r！",
          exampleEn: "Sorry, sir.", exampleZh: "对不起，先生。"
        },
        {
          id: "nw-sir", en: "sir", pos: "n.", zh: "先生，阁下（尊称）", ipa: "/sɜː/", icon: "teacher",
          chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "ir", s: "/ɜː/", k: "d" }],
          tip: "sir 单独使用，后面绝不加姓氏！",
          exampleEn: "Thank you, sir.", exampleZh: "谢谢您，先生。"
        },
        {
          id: "nw-cloakroom", en: "cloakroom", pos: "n.", zh: "衣帽存放处，寄存处", ipa: "/ˈkləʊkruːm/", icon: "coat",
          chunks: [{ t: "cloak", s: "斗篷/大衣", k: "s" }, { t: "room", s: "房间", k: "s" }],
          tip: "合成词：cloak(斗篷/外套) + room(房间) = 衣帽间！",
          exampleEn: "My coat is in the cloakroom.", exampleZh: "我的大衣在衣帽间里。"
        },
        {
          id: "nw-suit", en: "suit", pos: "n./v.", zh: "一套西装，套装；适合", ipa: "/suːt/", icon: "coat",
          chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "ui", s: "/uː/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "Lesson 4 必背生词，ui 发长音 /uː/！",
          exampleEn: "Is this your suit?", exampleZh: "这是你的西装吗？"
        },
        {
          id: "nw-school", en: "school", pos: "n.", zh: "学校，学院，上课时间", ipa: "/skuːl/", icon: "classroom",
          chunks: [{ t: "sch", s: "/sk/", k: "d" }, { t: "ool", s: "/uːl/", k: "d" }],
          tip: "ch 在 school 里发 /k/！",
          exampleEn: "This is my school.", exampleZh: "这是我的学校。"
        },
        {
          id: "nw-son", en: "son", pos: "n.", zh: "儿子", ipa: "/sʌn/", icon: "student",
          chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "o", s: "/ʌ/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
          tip: "与 sun(太阳) 读音完全相同！",
          exampleEn: "Is this your son?", exampleZh: "这是你的儿子吗？"
        },
        {
          id: "nw-daughter", en: "daughter", pos: "n.", zh: "女儿", ipa: "/ˈdɔːtə/", icon: "friendly",
          chunks: [{ t: "daugh", s: "/dɔː/", k: "d" }, { t: "ter", s: "/tə/", k: "s" }],
          tip: "Lesson 4 必背生词，gh 不发音！",
          exampleEn: "Is this your daughter?", exampleZh: "这是你的女儿吗？"
        }
      ],
      dialogue: [
        {
          speaker: "方块先生", avatar: "steve", side: "left",
          en: "My coat and my umbrella, please.", zh: "请把我的大衣和雨伞拿给我。",
          xray: [
            { en: "My coat", zh: "我的大衣", color: "green" },
            { en: "and", zh: "和", color: "purple" },
            { en: "my umbrella,", zh: "我的伞", color: "green" },
            { en: "please.", zh: "请", color: "yellow" }
          ],
          grammar: {
            point: "省略祈使请求句：名词 + , please.",
            rule: "语法详解：口语中省略了 Give me...，直接说出要拿的东西并在句尾加逗号和 please，既简洁又礼貌；and 连接两个并列名词短语。",
            pattern: "My book and my pen, please."
          }
        },
        {
          speaker: "方块先生", avatar: "steve", side: "left",
          en: "Here is my ticket.", zh: "这是我的存衣牌。",
          xray: [
            { en: "Here", zh: "这里", color: "yellow" },
            { en: "is", zh: "是", color: "red" },
            { en: "my ticket.", zh: "我的票", color: "green" }
          ],
          grammar: {
            point: "倒装递物句型：Here is + 单数名词",
            rule: "语法详解：把东西递给对方时说 Here is...（口语常缩略为 Here's...），这是一个把副词 Here 放句首的倒装句，真正的主语是后面的 my ticket。",
            pattern: "Here is your key."
          }
        },
        {
          speaker: "衣帽间管家", avatar: "villager", side: "right",
          en: "Thank you, sir. Number five. Here is your umbrella and your coat.", zh: "谢谢您，先生。5号。这是您的伞和大衣。",
          xray: [
            { en: "Number five.", zh: "5号", color: "purple" },
            { en: "Here is", zh: "这里是", color: "red" },
            { en: "your umbrella and your coat.", zh: "您的伞和大衣", color: "green" }
          ],
          grammar: {
            point: "编号表达 Number + 数字 & 就近原则",
            rule: "语法详解：① 英语中表示“第几号”用 Number + 基数词（如 Number five 5号，首字母大写）；② Here is your umbrella and your coat 用 is 是因为紧跟在 be 动词后面的 umbrella 是单数（就近原则）。",
            pattern: "Number ten. Here is your ticket."
          }
        },
        {
          speaker: "方块先生", avatar: "steve", side: "left",
          en: "This is not my umbrella.", zh: "这不是我的伞。",
          xray: [
            { en: "This", zh: "这", color: "blue" },
            { en: "is not", zh: "不是", color: "red" },
            { en: "my umbrella.", zh: "我的伞", color: "green" }
          ],
          grammar: {
            point: "be 动词否定句：主语 + is + not + 表语",
            rule: "语法详解：把肯定句变成否定句，只需在 be 动词 (am/is/are) 后面直接加否定词 not！口语中 is not 可缩略为 isn't。",
            pattern: "This is not my schoolbag."
          }
        },
        {
          speaker: "衣帽间管家", avatar: "villager", side: "right",
          en: "Sorry, sir. Is this your umbrella?", zh: "对不起，先生。这把是您的伞吗？",
          xray: [
            { en: "Sorry, sir.", zh: "对不起，先生", color: "yellow" },
            { en: "Is", zh: "是……吗", color: "red" },
            { en: "this", zh: "这把", color: "blue" },
            { en: "your umbrella?", zh: "您的伞", color: "green" }
          ],
          grammar: {
            point: "Sorry vs Excuse me & 敬称 sir 用法",
            rule: "语法详解：① 拿错东西是已经做错了事，所以用 Sorry（不能用 Excuse me）；② sir 是对陌生男性的尊称，必须单独使用，后面绝不加姓氏（不能说 sir Smith）。",
            pattern: "Sorry, sir. Is this your coat?"
          }
        },
        {
          speaker: "方块先生", avatar: "steve", side: "left",
          en: "No, it isn't. Yes, that is my umbrella!", zh: "不，不是。对，那把才是我的伞！",
          xray: [
            { en: "No, it isn't.", zh: "不，不是", color: "red" },
            { en: "that", zh: "那把", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "my umbrella!", zh: "我的伞", color: "green" }
          ],
          grammar: {
            point: "否定简答 No, it isn't. & this / that 远近对比",
            rule: "语法详解：① 否定简略回答通常使用缩写 isn't（No, it isn't.）；② this 指离说话人近的单数物品（这把），that 指离说话人较远的单数物品（那把）。",
            pattern: "No, it isn't. That is my umbrella."
          }
        }
      ],
      hinge: {
        title: "乐高否定零件：插一块 not，立刻变“不是”！",
        explain: "想把“这是”变成“这不是”，只需要在红色积木 is 后面咔哒插一块 orange 否定积木 not！",
        stateA: {
          label: "肯定：这是我的伞",
          bricks: [
            { en: "This", zh: "这", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "my umbrella.", zh: "我的伞", color: "green" }
          ],
          full: "This is my umbrella."
        },
        stateB: {
          label: "否定：这不是我的伞",
          bricks: [
            { en: "This", zh: "这", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "not", zh: "不(否定块)", color: "orange" },
            { en: "my umbrella.", zh: "我的伞", color: "green" }
          ],
          full: "This is not my umbrella."
        },
        makePrompt: {
          goal: "用「This is not my ...」或「Here is your ...」自己造一句！",
          placeholder: "例如：This is not my ticket. 或 Here is your coat.",
          keywords: ["not", "isn't", "here"],
          slots: [
            { label: "选开头", options: ["This is not my", "That is my", "Here is your"] },
            { label: "选物品", options: ["umbrella.", "ticket.", "coat.", "suit."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-3-1", zh: "这不是我的雨伞。", en: "This is not my umbrella.",
          tip: "否定块 not 紧跟在红色积木 is 后面！",
          bricks: [
            { en: "This", zh: "这", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "not", zh: "不", color: "orange", role: "否定" },
            { en: "my umbrella.", zh: "我的雨伞", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-nce-3-2", zh: "这是我的存衣牌。", en: "Here is my ticket.",
          tip: "递给别人东西用倒装句：Here + is + 物品！",
          bricks: [
            { en: "Here", zh: "这里/给你", color: "yellow", role: "倒装开头" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "my ticket.", zh: "我的存衣牌", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-nce-3-3", zh: "不，它不是，那把才是我的伞。", en: "No, it isn't. That is my umbrella.",
          tip: "近处用 this，远处用 that；否定简答 No, it isn't.！",
          bricks: [
            { en: "No, it isn't.", zh: "不，不是", color: "orange", role: "否定简答" },
            { en: "That", zh: "那把", color: "blue", role: "远指主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "my umbrella.", zh: "我的伞", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-nce-3-4", zh: "请把我的大衣和雨伞拿给我。", en: "My coat and my umbrella, please.",
          tip: "礼貌请求直接说物品 + , please.！",
          bricks: [
            { en: "My coat", zh: "我的大衣", color: "green", role: "物品1" },
            { en: "and", zh: "和", color: "purple", role: "并列" },
            { en: "my umbrella,", zh: "我的雨伞", color: "green", role: "物品2" },
            { en: "please.", zh: "请", color: "yellow", role: "礼貌词" }
          ]
        }
      ]
    },

    {
      id: "nce-5",
      code: "Lesson 5-6",
      title: "Nice to meet you! 国际新同学",
      grammarTitle: "介绍他人 This is... / 不定冠词 a / 国籍形容词",
      pepBridge: "联动新PEP四上 Unit 2 My friends（介绍朋友与姓名）",
      sceneDesc: "布莱克先生把来自法国的新同学苏菲介绍给来自德国的新同学汉斯。",
      teacherSummary: "《新概念1》语法详解 · Lesson 5-6 核心目标：① 介绍第三方固定用 This is...；② 单数可数名词作表语前必须加不定冠词 a/an（a new student）；③ 国籍词（French/Chinese/German）首字母大写，作形容词时不加 a。",
      words: [
        {
          id: "nw-mr", en: "Mr.", pos: "n.", zh: "先生（用于姓氏前）", ipa: "/ˈmɪstə/", icon: "teacher",
          chunks: [{ t: "Mr.", s: "先生", k: "s" }],
          tip: "Mr. 后必须加姓氏（Mr. Blake），不能单独使用！",
          exampleEn: "Good morning, Mr. Blake.", exampleZh: "早上好，布莱克先生。"
        },
        {
          id: "nw-good", en: "good", pos: "adj./n.", zh: "好的，优秀的，有益的；好处", ipa: "/ɡʊd/", icon: "sun",
          chunks: [{ t: "g", s: "/ɡ/", k: "c" }, { t: "oo", s: "/ʊ/", k: "d" }, { t: "d", s: "/d/", k: "c" }],
          tip: "oo 发短音 /ʊ/，Good morning / Good job！",
          exampleEn: "Good morning!", exampleZh: "早上好！"
        },
        {
          id: "nw-morning", en: "morning", pos: "n.", zh: "早晨，上午", ipa: "/ˈmɔːnɪŋ/", icon: "sun",
          chunks: [{ t: "mor", s: "/mɔː/", k: "d" }, { t: "ning", s: "/nɪŋ/", k: "s" }],
          tip: "Good morning! 早上见面第一句！",
          exampleEn: "Good morning, Miss Sophie!", exampleZh: "早上好，苏菲小姐！"
        },
        {
          id: "nw-miss", en: "Miss", pos: "n./v.", zh: "小姐（未婚）；想念，错过", ipa: "/mɪs/", icon: "friendly",
          chunks: [{ t: "M", s: "/m/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "ss", s: "/s/", k: "c" }],
          tip: "首字母大写是“小姐”，小写 miss 是“想念/错过”！",
          exampleEn: "This is Miss Sophie.", exampleZh: "这位是苏菲小姐。"
        },
        {
          id: "nw-new", en: "new", pos: "adj.", zh: "新的，崭新的，不熟悉的", ipa: "/njuː/", icon: "student",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "ew", s: "/juː/", k: "d" }],
          tip: "反义词是 old（旧的/老的）！",
          exampleEn: "She is a new student.", exampleZh: "她是一名新学生。"
        },
        {
          id: "nw-student", en: "student", pos: "n.", zh: "学生，学员", ipa: "/ˈstjuːdnt/", icon: "student",
          chunks: [{ t: "stu", s: "/stjuː/", k: "v" }, { t: "dent", s: "/dnt/", k: "s" }],
          tip: "stu-dent 两段拼，跟书房 study 是亲戚词！",
          exampleEn: "She is a new student.", exampleZh: "她是一名新学生。"
        },
        {
          id: "nw-french", en: "French", pos: "adj./n.", zh: "法国的，法语的；法国人，法语", ipa: "/frentʃ/", icon: "book",
          chunks: [{ t: "Fr", s: "/fr/", k: "d" }, { t: "en", s: "/en/", k: "v" }, { t: "ch", s: "/tʃ/", k: "d" }],
          tip: "国籍语言词首字母永远大写！",
          exampleEn: "She is French.", exampleZh: "她是法国人。"
        },
        {
          id: "nw-german", en: "German", pos: "adj./n.", zh: "德国的；德国人，德语", ipa: "/ˈdʒɜːmən/", icon: "book",
          chunks: [{ t: "Ger", s: "/dʒɜː/", k: "d" }, { t: "man", s: "/mən/", k: "s" }],
          tip: "注意复数是 Germans（不是 Germen 哦）！",
          exampleEn: "Hans is German.", exampleZh: "汉斯是德国人。"
        },
        {
          id: "nw-nice", en: "nice", pos: "adj.", zh: "美好的，友好的，宜人的", ipa: "/naɪs/", icon: "friendly",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ce", s: "/s/", k: "d" }],
          tip: "魔法 e 结构 i_e，Nice to meet you!",
          exampleEn: "Nice to meet you!", exampleZh: "很高兴见到你！"
        },
        {
          id: "nw-meet", en: "meet", pos: "v.", zh: "遇见，结识，满足", ipa: "/miːt/", icon: "friendly",
          chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "ee", s: "/iː/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "双胞胎 ee 发长音 /iː/，m-ee-t！",
          exampleEn: "Nice to meet you!", exampleZh: "很高兴见到你！"
        },
        {
          id: "nw-japanese", en: "Japanese", pos: "adj./n.", zh: "日本的；日本人，日语", ipa: "/ˌdʒæpəˈniːz/", icon: "book",
          chunks: [{ t: "Japa", s: "/dʒæpə/", k: "c" }, { t: "nese", s: "/niːz/", k: "s" }],
          tip: "和 Chinese 同款 -ese 结尾！",
          exampleEn: "Naoko is Japanese.", exampleZh: "直子是日本人。"
        },
        {
          id: "nw-korean", en: "Korean", pos: "adj./n.", zh: "韩国的；韩国人，韩语", ipa: "/kəˈriːən/", icon: "book",
          chunks: [{ t: "Ko", s: "/kə/", k: "c" }, { t: "re", s: "/riː/", k: "v" }, { t: "an", s: "/ən/", k: "s" }],
          tip: "Korea(韩国) + n = Korean(韩国的/韩国人)！",
          exampleEn: "Chang-woo is Korean.", exampleZh: "昌宇是韩国人。"
        },
        {
          id: "nw-chinese", en: "Chinese", pos: "adj./n.", zh: "中国的；中国人，汉语/语文", ipa: "/ˌtʃaɪˈniːz/", icon: "book",
          chunks: [{ t: "Chi", s: "/tʃaɪ/", k: "d" }, { t: "nese", s: "/niːz/", k: "s" }],
          tip: "注意国家/语言单词首字母永远大写 C！",
          exampleEn: "I am Chinese.", exampleZh: "我是中国人。"
        },
        {
          id: "nw-too", en: "too", pos: "adv.", zh: "也，太，过于", ipa: "/tuː/", icon: "speech",
          chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "oo", s: "/uː/", k: "d" }],
          tip: "放在肯定句末尾表“也”（, too），放在形容词前表“太”（too big）！",
          exampleEn: "Nice to meet you, too!", exampleZh: "我也很高兴见到你！"
        },
        {
          id: "nw-make", en: "make", pos: "n./v.", zh: "（产品的）牌号；制作，使", ipa: "/meɪk/", icon: "toy",
          chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "ke", s: "/k/", k: "d" }],
          tip: "Lesson 6 中作名词指“品牌”（What make is it?），也常作动词“制作”！",
          exampleEn: "What make is it? It's a Volvo.", exampleZh: "它是什么牌子的？是沃尔沃。"
        },
        {
          id: "nw-american", en: "American", pos: "adj./n.", zh: "美国的；美国人", ipa: "/əˈmerɪkən/", icon: "book",
          chunks: [{ t: "A", s: "/ə/", k: "v" }, { t: "meri", s: "/merɪ/", k: "c" }, { t: "can", s: "/kən/", k: "s" }],
          tip: "元音音素开头，说“一辆美国车”要用 an American car！",
          exampleEn: "It is an American car.", exampleZh: "它是一辆美国车。"
        }
      ],
      dialogue: [
        {
          speaker: "布莱克老师", avatar: "villager", side: "left",
          en: "Good morning. This is Miss Sophie Dupont.", zh: "早上好。这位是苏菲·杜邦小姐。",
          xray: [
            { en: "Good morning.", zh: "早上好", color: "yellow" },
            { en: "This is", zh: "这位是", color: "blue" },
            { en: "Miss Sophie.", zh: "苏菲小姐", color: "green" }
          ],
          grammar: {
            point: "引荐他人固定句型：This is + 人名",
            rule: "语法详解：把某人介绍给另一人时，英语习惯说 This is...（不能直接说 She is Miss...）。Miss 用于未婚女性的姓氏或全名前，首字母大写。",
            pattern: "This is my friend, Tom."
          }
        },
        {
          speaker: "布莱克老师", avatar: "villager", side: "left",
          en: "Sophie is a new student. She is French.", zh: "苏菲是一名新学生。她是法国人。",
          xray: [
            { en: "Sophie", zh: "苏菲", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "a new student.", zh: "一名新学生", color: "green" }
          ],
          grammar: {
            point: "不定冠词 a/an + 形容词 + 单数名词 & 国籍形容词",
            rule: "语法详解：① 单数可数名词 student 前不能光秃秃的，必须加冠词 a（元音音素开头用 an，如 an Italian car）；② She is French 中 French 作形容词“法国的”，前面不加 a，且国籍词首字母必须大写！",
            pattern: "He is a new student. He is Chinese."
          }
        },
        {
          speaker: "汉斯", avatar: "steve", side: "right",
          en: "Nice to meet you!", zh: "很高兴认识你！",
          xray: [
            { en: "Nice", zh: "高兴/美好的", color: "purple" },
            { en: "to meet", zh: "见到", color: "red" },
            { en: "you!", zh: "你", color: "blue" }
          ],
          grammar: {
            point: "初次见面寒暄句：Nice to meet you!",
            rule: "语法详解：这是省略了 It is 的固定交际句（完整为 It is nice to meet you.），专门用于第一次见面认识新朋友；老朋友重逢要用 Nice to see you。",
            pattern: "Nice to meet you!"
          }
        },
        {
          speaker: "苏菲", avatar: "alex", side: "left",
          en: "Nice to meet you, too!", zh: "我也很高兴认识你！",
          xray: [
            { en: "Nice to meet you,", zh: "很高兴认识你", color: "green" },
            { en: "too!", zh: "也", color: "yellow" }
          ],
          grammar: {
            point: "副词 too（也）的位置",
            rule: "语法详解：too 表示“也”，用于肯定句末尾，前面通常加一个逗号（, too）。",
            pattern: "I am a student, too."
          }
        }
      ],
      hinge: {
        title: "乐高人称积木：He (他) vs She (她) + 国籍/身份",
        explain: "介绍男生用蓝色积木 He，介绍女生用 She，红色积木都配 is！",
        stateA: {
          label: "女生 She",
          bricks: [
            { en: "She", zh: "她", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "a new student.", zh: "一名新学生", color: "green" }
          ],
          full: "She is a new student."
        },
        stateB: {
          label: "男生 He",
          bricks: [
            { en: "He", zh: "他", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "a Chinese boy.", zh: "一个中国男孩", color: "green" }
          ],
          full: "He is a Chinese boy."
        },
        makePrompt: {
          goal: "用「This is ...」或「He/She is ...」介绍一位新朋友和他的国籍！",
          placeholder: "例如：This is Tom. He is Chinese.",
          keywords: ["this", "he", "she", "is"],
          slots: [
            { label: "选人称", options: ["He", "She", "This"] },
            { label: "选连接", options: ["is"] },
            { label: "选身份/国籍", options: ["a new student.", "Chinese.", "French.", "American."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-5-1", zh: "她是一名新学生。", en: "She is a new student.",
          tip: "蓝色(她) + 红色(是) + 绿色(一名新学生，别漏掉 a)！",
          bricks: [
            { en: "She", zh: "她", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "a new", zh: "一名新的", color: "purple", role: "修饰" },
            { en: "student.", zh: "学生", color: "green", role: "身份" }
          ]
        },
        {
          id: "s-nce-5-2", zh: "早上好，这位是苏菲小姐。", en: "Good morning. This is Miss Sophie.",
          tip: "介绍他人固定用 This is + 人名！",
          bricks: [
            { en: "Good morning.", zh: "早上好", color: "yellow", role: "问候" },
            { en: "This is", zh: "这位是", color: "blue", role: "引荐" },
            { en: "Miss Sophie.", zh: "苏菲小姐", color: "green", role: "人名" }
          ]
        },
        {
          id: "s-nce-5-3", zh: "我也很高兴认识你！", en: "Nice to meet you, too!",
          tip: "too 放在肯定句末尾，前面加逗号！",
          bricks: [
            { en: "Nice", zh: "高兴", color: "purple", role: "感受" },
            { en: "to meet", zh: "见到", color: "red", role: "动作" },
            { en: "you,", zh: "你", color: "blue", role: "对象" },
            { en: "too!", zh: "也", color: "yellow", role: "副词" }
          ]
        },
        {
          id: "s-nce-5-4", zh: "它是一辆美国小汽车。", en: "It is an American car.",
          tip: "American 以元音音素 /ə/ 开头，前面必须用 an！",
          bricks: [
            { en: "It", zh: "它", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "an American", zh: "一辆美国的", color: "purple", role: "冠词+国籍" },
            { en: "car.", zh: "小汽车", color: "green", role: "物品" }
          ]
        }
      ]
    },

    {
      id: "nce-7",
      code: "Lesson 7-8",
      title: "Are you a teacher? 猜猜我的职业",
      grammarTitle: "I am / Are you...? / 特殊疑问句 What's your job?",
      pepBridge: "联动新PEP四上 Unit 1 Helping at home & Unit 4 社区职业（job/nurse/police officer）",
      sceneDesc: "罗伯特在像素广场遇到新朋友，大家开始猜彼此的职业！",
      teacherSummary: "《新概念1》语法详解 · Lesson 7-8 核心目标：① 掌握 be 动词人称搭配（I am / You are）；② 掌握特殊疑问句 What's your job?（疑问词 What 置句首，句尾降调）；③ 谈论职业时单数职业名词前必加 a/an。",
      words: [
        {
          id: "nw-i", en: "I", pos: "pron.", zh: "我（主格，永远大写）", ipa: "/aɪ/", icon: "student",
          chunks: [{ t: "I", s: "/aɪ/", k: "v" }],
          tip: "不管在句子开头还是中间，I 永远大写！",
          exampleEn: "I am a student.", exampleZh: "我是一名学生。"
        },
        {
          id: "nw-am", en: "am", pos: "v.", zh: "是（be 动词第一人称单数）", ipa: "/æm/", icon: "toy",
          chunks: [{ t: "a", s: "/æ/", k: "v" }, { t: "m", s: "/m/", k: "c" }],
          tip: "我用 am，你用 are，is 跟着他她它！",
          exampleEn: "I am Chinese.", exampleZh: "我是中国人。"
        },
        {
          id: "nw-are", en: "are", pos: "v.", zh: "是（用于 you 及复数主语）", ipa: "/ɑː/", icon: "toy",
          chunks: [{ t: "are", s: "/ɑː/", k: "v" }],
          tip: "you 永远搭配 are！",
          exampleEn: "Are you a teacher?", exampleZh: "你是老师吗？"
        },
        {
          id: "nw-name", en: "name", pos: "n./v.", zh: "名字，名声；命名", ipa: "/neɪm/", icon: "speech",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "me", s: "/m/", k: "d" }],
          tip: "魔法 e 结构 a_e，What's your name?",
          exampleEn: "My name's Robert.", exampleZh: "我的名字叫罗伯特。"
        },
        {
          id: "nw-what", en: "what", pos: "pron./det.", zh: "什么，多么", ipa: "/wɒt/", icon: "speech",
          chunks: [{ t: "wh", s: "/w/", k: "d" }, { t: "a", s: "/ɒ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "最常用特殊疑问词！What's = What is！",
          exampleEn: "What's your job?", exampleZh: "你是做什么工作的？"
        },
        {
          id: "nw-nationality", en: "nationality", pos: "n.", zh: "国籍，民族", ipa: "/ˌnæʃəˈnæləti/", icon: "book",
          chunks: [{ t: "nation", s: "国家", k: "s" }, { t: "ality", s: "名词尾", k: "s" }],
          tip: "nation(国家) 变形而来！What nationality are you?",
          exampleEn: "What nationality are you?", exampleZh: "你是哪国人？"
        },
        {
          id: "nw-job", en: "job", pos: "n.", zh: "工作，职业，任务", ipa: "/dʒɒb/", icon: "ticket",
          chunks: [{ t: "j", s: "/dʒ/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "b", s: "/b/", k: "c" }],
          tip: "可数名词（a good job），区别于不可数的 work！",
          exampleEn: "What's your job?", exampleZh: "你是做什么工作的？"
        },
        {
          id: "nw-keyboard", en: "keyboard", pos: "n.", zh: "电脑键盘，琴键", ipa: "/ˈkiːbɔːd/", icon: "computer",
          chunks: [{ t: "key", s: "按键", k: "s" }, { t: "board", s: "板", k: "s" }],
          tip: "合成词：key(按键) + board(板) = 键盘！",
          exampleEn: "I'm a keyboard operator.", exampleZh: "我是一名电脑录入员。"
        },
        {
          id: "nw-operator", en: "operator", pos: "n.", zh: "操作人员，接线员", ipa: "/ˈɒpəreɪtə/", icon: "computer",
          chunks: [{ t: "oper", s: "/ɒpə/", k: "c" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "tor", s: "/tə/", k: "s" }],
          tip: "keyboard operator = 电脑录入员！",
          exampleEn: "She is a keyboard operator.", exampleZh: "她是一名电脑录入员。"
        },
        {
          id: "nw-engineer", en: "engineer", pos: "n.", zh: "工程师，技师", ipa: "/ˌendʒɪˈnɪə/", icon: "strong",
          chunks: [{ t: "en", s: "/en/", k: "v" }, { t: "gi", s: "/dʒɪ/", k: "c" }, { t: "neer", s: "/nɪə/", k: "s" }],
          tip: "元音开头，一名工程师要说 an engineer！",
          exampleEn: "He is an engineer.", exampleZh: "他是一名工程师。"
        },
        {
          id: "nw-teacher", en: "teacher", pos: "n.", zh: "老师，教师", ipa: "/ˈtiːtʃə/", icon: "teacher",
          chunks: [{ t: "tea", s: "/tiː/", k: "d" }, { t: "ch", s: "/tʃ/", k: "d" }, { t: "er", s: "/ə/", k: "s" }],
          tip: "teach(教) + er(人) = 老师！",
          exampleEn: "Are you a teacher?", exampleZh: "你是一名老师吗？"
        },
        {
          id: "nw-policeman", en: "policeman", pos: "n.", zh: "男警察", ipa: "/pəˈliːsmən/", icon: "policeman",
          chunks: [{ t: "police", s: "警察", k: "s" }, { t: "man", s: "男士", k: "s" }],
          tip: "合成词：police + man！",
          exampleEn: "He is a policeman.", exampleZh: "他是一名男警察。"
        },
        {
          id: "nw-policewoman", en: "policewoman", pos: "n.", zh: "女警察", ipa: "/pəˈliːswʊmən/", icon: "policeman",
          chunks: [{ t: "police", s: "警察", k: "s" }, { t: "woman", s: "女士", k: "s" }],
          tip: "合成词：police + woman！",
          exampleEn: "She is a policewoman.", exampleZh: "她是一名女警察。"
        },
        {
          id: "nw-taxi-driver", en: "taxi driver", pos: "n.", zh: "出租汽车司机", ipa: "/ˈtæksi ˈdraɪvə/", icon: "toy",
          chunks: [{ t: "taxi", s: "出租车", k: "s" }, { t: "driver", s: "司机", k: "s" }],
          tip: "drive(驾驶) + r = driver(司机)！",
          exampleEn: "My uncle is a taxi driver.", exampleZh: "我叔叔是一名出租车司机。"
        },
        {
          id: "nw-postman", en: "postman", pos: "n.", zh: "邮递员", ipa: "/ˈpəʊstmən/", icon: "ticket",
          chunks: [{ t: "post", s: "邮寄", k: "s" }, { t: "man", s: "男士", k: "s" }],
          tip: "post(邮件) + man = 邮递员！",
          exampleEn: "He is a postman.", exampleZh: "他是一名邮递员。"
        },
        {
          id: "nw-nurse", en: "nurse", pos: "n./v.", zh: "护士；护理，照料", ipa: "/nɜːs/", icon: "nurse",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "ur", s: "/ɜː/", k: "d" }, { t: "se", s: "/s/", k: "s" }],
          tip: "ur 发长元音 /ɜː/！",
          exampleEn: "She is a nurse.", exampleZh: "她是一名护士。"
        },
        {
          id: "nw-mechanic", en: "mechanic", pos: "n.", zh: "机械师，修理工", ipa: "/məˈkænɪk/", icon: "strong",
          chunks: [{ t: "me", s: "/mə/", k: "c" }, { t: "cha", s: "/kæ/", k: "d" }, { t: "nic", s: "/nɪk/", k: "s" }],
          tip: "ch 在这里发 /k/（和 school 一样）！",
          exampleEn: "He is a mechanic.", exampleZh: "他是一名机械师。"
        },
        {
          id: "nw-milkman", en: "milkman", pos: "n.", zh: "送牛奶的人", ipa: "/ˈmɪlkmən/", icon: "candy",
          chunks: [{ t: "milk", s: "牛奶", k: "s" }, { t: "man", s: "男士", k: "s" }],
          tip: "milk(牛奶) + man = 送奶工！",
          exampleEn: "That man is a milkman.", exampleZh: "那个男人是送奶工。"
        }
      ],
      dialogue: [
        {
          speaker: "罗伯特", avatar: "steve", side: "left",
          en: "I am a new student. My name's Robert.", zh: "我是新来的学生。我叫罗伯特。",
          xray: [
            { en: "I", zh: "我", color: "blue" },
            { en: "am", zh: "是", color: "red" },
            { en: "a new student.", zh: "一名新学生", color: "green" }
          ],
          grammar: {
            point: "第一人称 I am & 缩写 name's = name is",
            rule: "语法详解：① 主语 I 永远只和 am 搭配（口语缩为 I'm）；② My name's = My name is，因为 name 是单数名词，所以谓语用 is。",
            pattern: "I am a student. My name's Jack."
          }
        },
        {
          speaker: "苏菲", avatar: "alex", side: "right",
          en: "Nice to meet you. My name's Sophie.", zh: "很高兴认识你。我叫苏菲。",
          xray: [
            { en: "My name's", zh: "我的名字是", color: "blue" },
            { en: "Sophie.", zh: "苏菲", color: "green" }
          ],
          grammar: {
            point: "自我介绍结构：My name's + 名字",
            rule: "语法详解：英语人名是专有名词，首字母永远大写，前面不加冠词 a/the。",
            pattern: "My name's Lily."
          }
        },
        {
          speaker: "罗伯特", avatar: "steve", side: "left",
          en: "Are you a teacher?", zh: "你是老师吗？",
          xray: [
            { en: "Are", zh: "是……吗", color: "red" },
            { en: "you", zh: "你", color: "blue" },
            { en: "a teacher?", zh: "一名老师", color: "green" }
          ],
          grammar: {
            point: "第二人称一般疑问句：Are you a/an + 职业?",
            rule: "语法详解：① 陈述句 You are a teacher. 把 Are 提到句首变疑问句；② 英语里表示职业身份时，单数职业前必须加不定冠词 a 或 an（不能说 Are you teacher?）。",
            pattern: "Are you a nurse?"
          }
        },
        {
          speaker: "苏菲", avatar: "alex", side: "right",
          en: "No, I'm not. What's your job?", zh: "不，我不是。你是做什么工作的？",
          xray: [
            { en: "No, I'm not.", zh: "不，我不是", color: "orange" },
            { en: "What's", zh: "是什么", color: "yellow" },
            { en: "your job?", zh: "你的工作", color: "green" }
          ],
          grammar: {
            point: "否定答语 No, I'm not. & 特殊疑问句 What's your job?",
            rule: "语法详解：① 问句是 Are you...?，回答必须转换人称为 I（肯定 Yes, I am. / 否定 No, I'm not.）；② What's = What is，由特殊疑问词 What 引导的疑问句不能用 Yes/No 回答，朗读时句尾用降调！",
            pattern: "What's your father's job? He is a policeman."
          }
        }
      ],
      hinge: {
        title: "乐高口诀机：我用 am，你用 are！问职业别忘加 a/an",
        explain: "口诀记住永远不错：I 配 am，You 配 are，一问一答要互换！",
        stateA: {
          label: "问对方：你是老师吗？",
          bricks: [
            { en: "Are", zh: "是……吗", color: "red" },
            { en: "you", zh: "你", color: "blue" },
            { en: "a teacher?", zh: "一名老师", color: "green" }
          ],
          full: "Are you a teacher?"
        },
        stateB: {
          label: "回答：我是一名学生。",
          bricks: [
            { en: "I", zh: "我", color: "blue" },
            { en: "am", zh: "是", color: "red" },
            { en: "a student.", zh: "一名学生", color: "green" }
          ],
          full: "I am a student."
        },
        makePrompt: {
          goal: "用「Are you a/an ...?」或「I am a/an ...」造一个职业问答句！",
          placeholder: "例如：Are you a policeman? 或 I am an engineer.",
          keywords: ["am", "are", "is", "job"],
          slots: [
            { label: "选开头", options: ["Are you", "I am", "He is", "She is"] },
            { label: "选职业", options: ["a teacher?", "an engineer.", "a policeman.", "a nurse.", "a taxi driver."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-7-1", zh: "你是做什么工作的？", en: "What's your job?",
          tip: "黄色提问块 What's + 你的工作 your job！",
          bricks: [
            { en: "What's", zh: "是什么", color: "yellow", role: "提问" },
            { en: "your", zh: "你的", color: "purple", role: "所属" },
            { en: "job?", zh: "工作", color: "green", role: "名词" }
          ]
        },
        {
          id: "s-nce-7-2", zh: "你是一名老师吗？", en: "Are you a teacher?",
          tip: "Are 放句首变疑问句，单数职业 teacher 前必须加 a！",
          bricks: [
            { en: "Are", zh: "是……吗", color: "red", role: "提问连接" },
            { en: "you", zh: "你", color: "blue", role: "主角" },
            { en: "a teacher?", zh: "一名老师", color: "green", role: "职业" }
          ]
        },
        {
          id: "s-nce-7-3", zh: "不，我不是。我是一名工程师。", en: "No, I'm not. I'm an engineer.",
          tip: "engineer 以元音 /e/ 开头，所以用 an engineer！",
          bricks: [
            { en: "No, I'm not.", zh: "不，我不是", color: "orange", role: "否定答语" },
            { en: "I'm", zh: "我是", color: "blue", role: "主谓" },
            { en: "an engineer.", zh: "一名工程师", color: "green", role: "职业" }
          ]
        },
        {
          id: "s-nce-7-4", zh: "我叫罗伯特，我是新学生。", en: "My name's Robert. I am a new student.",
          tip: "I 配 am，name's = name is！",
          bricks: [
            { en: "My name's Robert.", zh: "我叫罗伯特", color: "purple", role: "自我介绍" },
            { en: "I", zh: "我", color: "blue", role: "主角" },
            { en: "am", zh: "是", color: "red", role: "连接" },
            { en: "a new student.", zh: "一名新学生", color: "green", role: "身份" }
          ]
        }
      ]
    },

    {
      id: "nce-9",
      code: "Lesson 9-10",
      title: "How are you today? 像素村的问候",
      grammarTitle: "How 引导问候句 + Look at... + 反义形容词",
      pepBridge: "联动新PEP四上 Unit 1 (tired/clean) & Unit 2 (外貌特征)",
      sceneDesc: "史蒂文和海伦在公园散步互相问候，还聊起了路过的乐高高个子！",
      teacherSummary: "《新概念1》语法详解 · Lesson 9-10 核心目标：① 掌握特殊疑问词 How 询问健康与近况（How are you?）；② 掌握形容词作表语（He is tall.）和作定语（that tall man）的两种位置；③ 掌握祈使句 Look at + 宾语。",
      words: [
        {
          id: "nw-hello", en: "hello", pos: "int.", zh: "喂，你好", ipa: "/həˈləʊ/", icon: "speech",
          chunks: [{ t: "hel", s: "/hə/", k: "c" }, { t: "lo", s: "/ləʊ/", k: "v" }],
          tip: "最经典的打招呼词！",
          exampleEn: "Hello, Helen!", exampleZh: "你好，海伦！"
        },
        {
          id: "nw-how", en: "how", pos: "adv.", zh: "怎么样，如何，多么", ipa: "/haʊ/", icon: "speech",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "ow", s: "/aʊ/", k: "d" }],
          tip: "问身体状况：How are you?",
          exampleEn: "How are you today?", exampleZh: "你今天好吗？"
        },
        {
          id: "nw-today", en: "today", pos: "adv./n.", zh: "今天，现今", ipa: "/təˈdeɪ/", icon: "sun",
          chunks: [{ t: "to", s: "/tə/", k: "c" }, { t: "day", s: "天", k: "s" }],
          tip: "to + day(一天) = 今天，在英语里常放句尾！",
          exampleEn: "How are you today?", exampleZh: "你今天好吗？"
        },
        {
          id: "nw-well", en: "well", pos: "adj./adv./n.", zh: "身体健康的；好地；水井", ipa: "/wel/", icon: "friendly",
          chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "ll", s: "/l/", k: "c" }],
          tip: "I'm very well = 我身体非常好！",
          exampleEn: "I'm very well, thank you.", exampleZh: "我很好，谢谢。"
        },
        {
          id: "nw-fine", en: "fine", pos: "adj./n.", zh: "美好的，晴朗的，健康的；罚款", ipa: "/faɪn/", icon: "sun",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ne", s: "/n/", k: "d" }],
          tip: "魔法 e 结构 i_e！",
          exampleEn: "I'm fine, thanks.", exampleZh: "我很好，谢谢。"
        },
        {
          id: "nw-thanks", en: "thanks", pos: "int./n.", zh: "谢谢，感谢", ipa: "/θæŋks/", icon: "friendly",
          chunks: [{ t: "th", s: "/θ/", k: "d" }, { t: "anks", s: "/æŋks/", k: "s" }],
          tip: "口语里 Thanks! = Thank you!",
          exampleEn: "I'm fine, thanks.", exampleZh: "我很好，谢谢。"
        },
        {
          id: "nw-goodbye", en: "goodbye", pos: "int./n.", zh: "再见，告别", ipa: "/ˌɡʊdˈbaɪ/", icon: "speech",
          chunks: [{ t: "good", s: "好", k: "s" }, { t: "bye", s: "拜", k: "s" }],
          tip: "good + bye = 再见！",
          exampleEn: "Goodbye, Helen!", exampleZh: "再见，海伦！"
        },
        {
          id: "nw-fat", en: "fat", pos: "adj./n.", zh: "胖的，肥的；脂肪", ipa: "/fæt/", icon: "strong",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "反义词是 thin（瘦的）！",
          exampleEn: "Look at that fat cat.", exampleZh: "看那只胖猫。"
        },
        {
          id: "nw-thin", en: "thin", pos: "adj.", zh: "瘦的，薄的，稀的", ipa: "/θɪn/", icon: "friendly",
          chunks: [{ t: "th", s: "/θ/", k: "d" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
          tip: "轻咬舌尖发 /θ/，反义词 fat！",
          exampleEn: "That boy is thin.", exampleZh: "那个男孩很瘦。"
        },
        {
          id: "nw-tall", en: "tall", pos: "adj.", zh: "高的，高大的", ipa: "/tɔːl/", icon: "strong",
          chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "all", s: "/ɔːl/", k: "d" }],
          tip: "反义词 short（矮的）！",
          exampleEn: "That man is very tall.", exampleZh: "那位男士很高。"
        },
        {
          id: "nw-short", en: "short", pos: "adj.", zh: "矮的，短的，短暂的", ipa: "/ʃɔːt/", icon: "friendly",
          chunks: [{ t: "sh", s: "/ʃ/", k: "d" }, { t: "or", s: "/ɔː/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "既表示“矮的”（反 tall），也表示“短的”（反 long）！",
          exampleEn: "She has short hair.", exampleZh: "她留着短发。"
        },
        {
          id: "nw-dirty", en: "dirty", pos: "adj.", zh: "脏的，肮脏的", ipa: "/ˈdɜːti/", icon: "shirt",
          chunks: [{ t: "dir", s: "/dɜː/", k: "d" }, { t: "ty", s: "/ti/", k: "s" }],
          tip: "反义词 clean（干净的）！",
          exampleEn: "His shoes are dirty.", exampleZh: "他的鞋子很脏。"
        },
        {
          id: "nw-clean", en: "clean", pos: "adj./v.", zh: "干净的；打扫，清理", ipa: "/kliːn/", icon: "classroom",
          chunks: [{ t: "cl", s: "/kl/", k: "d" }, { t: "ea", s: "/iː/", k: "d" }, { t: "n", s: "/n/", k: "c" }],
          tip: "反义词 dirty（脏的）！",
          exampleEn: "The classroom is clean.", exampleZh: "教室很干净。"
        },
        {
          id: "nw-hot", en: "hot", pos: "adj.", zh: "热的，辣的，热门的", ipa: "/hɒt/", icon: "sun",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "反义词 cold（冷的）！",
          exampleEn: "It is hot today.", exampleZh: "今天很热。"
        },
        {
          id: "nw-cold", en: "cold", pos: "adj./n.", zh: "冷的，寒冷的；感冒", ipa: "/kəʊld/", icon: "snow",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "old", s: "/əʊld/", k: "d" }],
          tip: "old 前面加 c = cold！",
          exampleEn: "It is very cold today.", exampleZh: "今天非常冷。"
        },
        {
          id: "nw-old", en: "old", pos: "adj.", zh: "老的，年老的，旧的", ipa: "/əʊld/", icon: "book",
          chunks: [{ t: "o", s: "/əʊ/", k: "v" }, { t: "ld", s: "/ld/", k: "d" }],
          tip: "反义词 young（年轻的）或 new（新的）！",
          exampleEn: "That is an old house.", exampleZh: "那是一栋老房子。"
        },
        {
          id: "nw-young", en: "young", pos: "adj.", zh: "年轻的，幼小的", ipa: "/jʌŋ/", icon: "student",
          chunks: [{ t: "y", s: "/j/", k: "c" }, { t: "ou", s: "/ʌ/", k: "v" }, { t: "ng", s: "/ŋ/", k: "d" }],
          tip: "反义词 old（年老的）！",
          exampleEn: "She is very young.", exampleZh: "她非常年轻。"
        },
        {
          id: "nw-busy", en: "busy", pos: "adj.", zh: "忙的，忙碌的，热闹的", ipa: "/ˈbɪzi/", icon: "computer",
          chunks: [{ t: "bu", s: "/bɪ/", k: "v" }, { t: "sy", s: "/zi/", k: "s" }],
          tip: "注意 u 发 /ɪ/！反义词 lazy（懒惰的）或 free（空闲的）！",
          exampleEn: "My father is very busy.", exampleZh: "我爸爸非常忙。"
        },
        {
          id: "nw-lazy", en: "lazy", pos: "adj.", zh: "懒的，懒惰的", ipa: "/ˈleɪzi/", icon: "cat",
          chunks: [{ t: "la", s: "/leɪ/", k: "v" }, { t: "zy", s: "/zi/", k: "s" }],
          tip: "和 busy 成对反义词！",
          exampleEn: "That cat is lazy!", exampleZh: "那只猫真懒！"
        }
      ],
      dialogue: [
        {
          speaker: "史蒂文", avatar: "steve", side: "left",
          en: "Hello, Helen. How are you today?", zh: "你好，海伦。你今天好吗？",
          xray: [
            { en: "How", zh: "怎么样", color: "yellow" },
            { en: "are", zh: "是", color: "red" },
            { en: "you", zh: "你", color: "blue" },
            { en: "today?", zh: "今天", color: "purple" }
          ],
          grammar: {
            point: "特殊疑问句：How + be + 主语?",
            rule: "语法详解：疑问副词 How 放在句首询问身体或状态；时间副词 today（今天）通常放在句尾，英语里时间状语和中文相反（中文放前面，英文放后面）。",
            pattern: "How is your mother today?"
          }
        },
        {
          speaker: "海伦", avatar: "alex", side: "right",
          en: "I'm very well, thank you. And you?", zh: "我非常好，谢谢。你呢？",
          xray: [
            { en: "I'm", zh: "我是", color: "blue" },
            { en: "very well,", zh: "非常好", color: "green" },
            { en: "And you?", zh: "你呢？", color: "yellow" }
          ],
          grammar: {
            point: "well 表示“身体好” & 反问 And you?",
            rule: "语法详解：① 回答身体状况用 well（形容词，专指身体健康）或 fine，very 是程度副词放在形容词前；② And you? 是 How are you? 的礼貌简略反问。",
            pattern: "I'm very well, thank you. And you?"
          }
        },
        {
          speaker: "史蒂文", avatar: "steve", side: "left",
          en: "I'm fine, thanks. Look at that tall man!", zh: "我很好，谢谢。看那个高个子男人！",
          xray: [
            { en: "I'm fine,", zh: "我很好", color: "green" },
            { en: "Look at", zh: "看", color: "red" },
            { en: "that tall man!", zh: "那个高个子男人", color: "blue" }
          ],
          grammar: {
            point: "祈使句 Look at... & 形容词作定语",
            rule: "语法详解：① look 是不及物动词，后面要接“看的对象”必须加介词 at（Look at + 名词）；② 形容词 tall 放在名词 man 前面作定语，描述人物特征。",
            pattern: "Look at that clean classroom!"
          }
        }
      ],
      hinge: {
        title: "乐高反义词开关：高的 ↔ 矮的，忙的 ↔ 懒的",
        explain: "英语里形容词就像可以随时替换的绿色积木块，放在 is 后面作表语！",
        stateA: {
          label: "高个子 tall",
          bricks: [
            { en: "He", zh: "他", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "very tall.", zh: "非常高的", color: "green" }
          ],
          full: "He is very tall."
        },
        stateB: {
          label: "矮个子 short",
          bricks: [
            { en: "He", zh: "他", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "very short.", zh: "非常矮的", color: "purple" }
          ],
          full: "He is very short."
        },
        makePrompt: {
          goal: "用「Look at ...」或「... is very + 形容词」造一个描述句！",
          placeholder: "例如：Look at that fat cat! 或 My brother is very busy.",
          keywords: ["look", "how", "is", "very"],
          slots: [
            { label: "选开头", options: ["Look at", "That boy is", "That cat is", "Today is"] },
            { label: "选形容词描述", options: ["that tall policeman!", "very busy.", "fat and lazy.", "very cold."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-9-1", zh: "你今天好吗？", en: "How are you today?",
          tip: "问“怎么样”派黄色块 How 出场，时间 today 放句尾！",
          bricks: [
            { en: "How", zh: "怎么样", color: "yellow", role: "提问" },
            { en: "are", zh: "是", color: "red", role: "连接" },
            { en: "you", zh: "你", color: "blue", role: "主角" },
            { en: "today?", zh: "今天", color: "purple", role: "时间" }
          ]
        },
        {
          id: "s-nce-9-2", zh: "我非常好，谢谢你。", en: "I'm very well, thank you.",
          tip: "回答身体健康常用 very well 或 fine！",
          bricks: [
            { en: "I'm", zh: "我是", color: "blue", role: "主谓" },
            { en: "very well,", zh: "非常好", color: "green", role: "状态" },
            { en: "thank you.", zh: "谢谢你", color: "yellow", role: "礼貌" }
          ]
        },
        {
          id: "s-nce-9-3", zh: "看那个高个子警察！", en: "Look at that tall policeman!",
          tip: "Look 后面必须加 at 才能接看的对象！",
          bricks: [
            { en: "Look at", zh: "看", color: "red", role: "动作" },
            { en: "that", zh: "那个", color: "purple", role: "远指" },
            { en: "tall", zh: "高个子的", color: "green", role: "修饰" },
            { en: "policeman!", zh: "警察", color: "blue", role: "人物" }
          ]
        },
        {
          id: "s-nce-9-4", zh: "那只肥猫非常懒。", en: "That fat cat is very lazy.",
          tip: "形容词既可以放名词前（fat cat），也可以放 is 后（is very lazy）！",
          bricks: [
            { en: "That fat cat", zh: "那只肥猫", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "very lazy.", zh: "非常懒的", color: "green", role: "特征" }
          ]
        }
      ]
    },

    {
      id: "nce-11",
      code: "Lesson 11-12",
      title: "Whose shirt is that? 谁的蓝衬衫？",
      grammarTitle: "物主疑问句 Whose ...? 与 名词所有格 's",
      pepBridge: "联动新PEP四上 Unit 6 Changing for the seasons（Whose 提问与衣物）",
      sceneDesc: "老师在教室里捡到一件白衬衫，询问这到底是谁的……",
      teacherSummary: "《新概念1》语法详解 · Lesson 11-12 核心目标：① 掌握特殊疑问词 Whose 询问物品归属（Whose + 名词 + is + this/that?）；② 掌握有生命名词所有格 's（Tim's shirt / my brother's book）；③ 颜色词作表语时不加冠词 a。",
      words: [
        {
          id: "nw-whose", en: "whose", pos: "pron./det.", zh: "谁的", ipa: "/huːz/", icon: "speech",
          chunks: [{ t: "wh", s: "/h/", k: "d" }, { t: "o", s: "/uː/", k: "v" }, { t: "se", s: "/z/", k: "s" }],
          tip: "问“谁的东西”就用黄色魔法词 Whose！",
          exampleEn: "Whose shirt is that?", exampleZh: "那是谁的衬衫？"
        },
        {
          id: "nw-blue", en: "blue", pos: "adj./n.", zh: "蓝色的，忧郁的；蓝色", ipa: "/bluː/", icon: "shirt",
          chunks: [{ t: "bl", s: "/bl/", k: "d" }, { t: "ue", s: "/uː/", k: "v" }],
          tip: "ue 发长音 /uː/！",
          exampleEn: "My shirt is blue.", exampleZh: "我的衬衫是蓝色的。"
        },
        {
          id: "nw-perhaps", en: "perhaps", pos: "adv.", zh: "大概，也许，可能", ipa: "/pəˈhæps/", icon: "speech",
          chunks: [{ t: "per", s: "/pə/", k: "c" }, { t: "haps", s: "/hæps/", k: "s" }],
          tip: "表猜测，近义词 maybe！",
          exampleEn: "Perhaps it is Tim's shirt.", exampleZh: "也许它是蒂姆的衬衫。"
        },
        {
          id: "nw-white", en: "white", pos: "adj./n.", zh: "白色的，纯洁的；白色", ipa: "/waɪt/", icon: "shirt",
          chunks: [{ t: "wh", s: "/w/", k: "d" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "te", s: "/t/", k: "d" }],
          tip: "魔法 e 结构 i_e，wh 发 /w/！",
          exampleEn: "Tim's shirt is white.", exampleZh: "蒂姆的衬衫是白色的。"
        },
        {
          id: "nw-catch", en: "catch", pos: "v./n.", zh: "接住，抓住，赶上（车）", ipa: "/kætʃ/", icon: "toy",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "tch", s: "/tʃ/", k: "d" }],
          tip: "扔东西给别人时喊一声 Catch!（接住！）",
          exampleEn: "Here you are. Catch!", exampleZh: "给你，接住！"
        },
        {
          id: "nw-father", en: "father", pos: "n.", zh: "父亲，爸爸", ipa: "/ˈfɑːðə/", icon: "strong",
          chunks: [{ t: "fa", s: "/fɑː/", k: "v" }, { t: "th", s: "/ð/", k: "d" }, { t: "er", s: "/ə/", k: "s" }],
          tip: "家人四剑客全以 -ther 结尾！",
          exampleEn: "This is my father's tie.", exampleZh: "这是我爸爸的领带。"
        },
        {
          id: "nw-mother", en: "mother", pos: "n.", zh: "母亲，妈妈", ipa: "/ˈmʌðə/", icon: "friendly",
          chunks: [{ t: "mo", s: "/mʌ/", k: "v" }, { t: "th", s: "/ð/", k: "d" }, { t: "er", s: "/ə/", k: "s" }],
          tip: "o 发短音 /ʌ/，th 咬舌震动发 /ð/！",
          exampleEn: "That is my mother's blouse.", exampleZh: "那是妈妈的女衬衫。"
        },
        {
          id: "nw-blouse", en: "blouse", pos: "n.", zh: "女衬衫，罩衫", ipa: "/blaʊz/", icon: "shirt",
          chunks: [{ t: "bl", s: "/bl/", k: "d" }, { t: "ou", s: "/aʊ/", k: "d" }, { t: "se", s: "/z/", k: "s" }],
          tip: "男衬衫多用 shirt，女衬衫用 blouse！",
          exampleEn: "Whose blouse is that?", exampleZh: "那是谁的女衬衫？"
        },
        {
          id: "nw-sister", en: "sister", pos: "n.", zh: "姐姐，妹妹，姐妹", ipa: "/ˈsɪstə/", icon: "friendly",
          chunks: [{ t: "sis", s: "/sɪs/", k: "c" }, { t: "ter", s: "/tə/", k: "s" }],
          tip: "sister's = 姐姐/妹妹的！",
          exampleEn: "It is my sister's dress.", exampleZh: "它是我姐姐的连衣裙。"
        },
        {
          id: "nw-tie", en: "tie", pos: "n./v.", zh: "领带，平局；系，捆绑", ipa: "/taɪ/", icon: "coat",
          chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "ie", s: "/aɪ/", k: "v" }],
          tip: "3 个字母超好拼，既能当名词“领带”也能当动词“系鞋带”！",
          exampleEn: "Whose tie is this?", exampleZh: "这是谁的领带？"
        },
        {
          id: "nw-brother", en: "brother", pos: "n.", zh: "哥哥，弟弟，兄弟", ipa: "/ˈbrʌðə/", icon: "friendly",
          chunks: [{ t: "bro", s: "/brʌ/", k: "c" }, { t: "th", s: "/ð/", k: "d" }, { t: "er", s: "/ə/", k: "s" }],
          tip: "father / mother / brother / sister 一家人！",
          exampleEn: "It is my brother's shirt.", exampleZh: "它是我哥哥的衬衫。"
        },
        {
          id: "nw-his", en: "his", pos: "pron./det.", zh: "他的", ipa: "/hɪz/", icon: "strong",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "s", s: "/z/", k: "c" }],
          tip: "形容词性物主代词，后接名词（his tie）！",
          exampleEn: "His shirt is white.", exampleZh: "他的衬衫是白色的。"
        },
        {
          id: "nw-her", en: "her", pos: "pron./det.", zh: "她的；她（宾格）", ipa: "/hɜː/", icon: "friendly",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "er", s: "/ɜː/", k: "d" }],
          tip: "形容词性物主代词（her handbag）！",
          exampleEn: "Her blouse is blue.", exampleZh: "她的女衬衫是蓝色的。"
        }
      ],
      dialogue: [
        {
          speaker: "老师", avatar: "villager", side: "left",
          en: "Whose shirt is that? Is this your shirt, Dave?", zh: "那是谁的衬衫？戴夫，这是你的衬衫吗？",
          xray: [
            { en: "Whose shirt", zh: "谁的衬衫", color: "yellow" },
            { en: "is", zh: "是", color: "red" },
            { en: "that?", zh: "那件", color: "blue" }
          ],
          grammar: {
            point: "物主疑问句：Whose + 名词 + is + that/this?",
            rule: "语法详解：Whose 意为“谁的”，可以像形容词一样直接修饰名词（Whose shirt），也可以单独放句首（Whose is that shirt?），两句意思完全相同！",
            pattern: "Whose schoolbag is this?"
          }
        },
        {
          speaker: "戴夫", avatar: "steve", side: "right",
          en: "No, sir. It's not my shirt. My shirt is blue.", zh: "不是，先生。它不是我的衬衫。我的衬衫是蓝色的。",
          xray: [
            { en: "My shirt", zh: "我的衬衫", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "blue.", zh: "蓝色的", color: "green" }
          ],
          grammar: {
            point: "否定缩写 It's not & 颜色形容词作表语",
            rule: "语法详解：① It is not 有两种常见缩写：It's not 和 It isn't，意思一样；② 颜色词 blue 单独放在 is 后面作表语时，前面不加冠词 a（不能说 is a blue）。",
            pattern: "My bag is not red. My bag is green."
          }
        },
        {
          speaker: "老师", avatar: "villager", side: "left",
          en: "Is this Tim's shirt?", zh: "这是蒂姆的衬衫吗？",
          xray: [
            { en: "Is", zh: "是……吗", color: "red" },
            { en: "this", zh: "这件", color: "blue" },
            { en: "Tim's shirt?", zh: "蒂姆的衬衫", color: "green" }
          ],
          grammar: {
            point: "名词所有格：人名 / 有生命名词 + 's",
            rule: "语法详解：在人名后面加 's 表示“某人的”（Tim's = 蒂姆的），它的作用和 my / your 完全一样，所以前面不能再加 a 或 the（不能说 a Tim's shirt）！",
            pattern: "Is this my brother's book?"
          }
        },
        {
          speaker: "蒂姆", avatar: "alex", side: "right",
          en: "Yes, sir! Thank you!", zh: "是的，先生！谢谢您！",
          xray: [{ en: "Yes, sir!", zh: "是的，先生！", color: "green" }],
          grammar: {
            point: "情景简短应答：Yes, sir!",
            rule: "语法详解：学生回答男老师或下级回答上级时常用 Yes, sir!，简洁且富有礼貌；如果是女老师则用 Miss 或 Madam。",
            pattern: "Yes, sir! That is my shirt."
          }
        }
      ],
      hinge: {
        title: "乐高所属标签：名字后面贴个 's = “……的”",
        explain: "想说“蒂姆的衬衫”或“哥哥的书”，只要在名字后面加一块 's 小卡扣！",
        stateA: {
          label: "问是谁的",
          bricks: [
            { en: "Whose shirt", zh: "谁的衬衫", color: "yellow" },
            { en: "is", zh: "是", color: "red" },
            { en: "that?", zh: "那件", color: "blue" }
          ],
          full: "Whose shirt is that?"
        },
        stateB: {
          label: "答：蒂姆的衬衫",
          bricks: [
            { en: "It", zh: "它", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "Tim's shirt.", zh: "蒂姆的衬衫", color: "green" }
          ],
          full: "It is Tim's shirt."
        },
        makePrompt: {
          goal: "用「Whose ... is this/that?」或「It is ...'s ...」自己造一个归属句！",
          placeholder: "例如：Whose tie is this? 或 It is my father's tie.",
          keywords: ["whose", "'s", "his", "her"],
          slots: [
            { label: "选开头", options: ["Whose", "It is my father's", "It is my brother's", "It is my sister's"] },
            { label: "选物品", options: ["tie is that?", "shirt is this?", "tie.", "book.", "blouse."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-11-1", zh: "那是谁的衬衫？", en: "Whose shirt is that?",
          tip: "Whose(谁的) 和它问的物品(shirt) 像连体乐高一样粘在一起放在最前面！",
          bricks: [
            { en: "Whose shirt", zh: "谁的衬衫", color: "yellow", role: "提问+物品" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "that?", zh: "那件", color: "blue", role: "主角" }
          ]
        },
        {
          id: "s-nce-11-2", zh: "这是蒂姆的衬衫吗？", en: "Is this Tim's shirt?",
          tip: "人名后加 's 表示“某人的”，前面不用再加 a/the！",
          bricks: [
            { en: "Is", zh: "是……吗", color: "red", role: "提问连接" },
            { en: "this", zh: "这件", color: "blue", role: "主角" },
            { en: "Tim's", zh: "蒂姆的", color: "purple", role: "所有格" },
            { en: "shirt?", zh: "衬衫", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-nce-11-3", zh: "它不是我的衬衫，我的衬衫是蓝色的。", en: "It's not my shirt. My shirt is blue.",
          tip: "颜色形容词 blue 作表语不加 a！",
          bricks: [
            { en: "It's not", zh: "它不是", color: "orange", role: "否定" },
            { en: "my shirt.", zh: "我的衬衫", color: "green", role: "物品" },
            { en: "My shirt is", zh: "我的衬衫是", color: "blue", role: "主谓" },
            { en: "blue.", zh: "蓝色的", color: "purple", role: "颜色" }
          ]
        },
        {
          id: "s-nce-11-4", zh: "也许它是我哥哥的领带。", en: "Perhaps it is my brother's tie.",
          tip: "perhaps（也许）放句首表推测，brother's 表“哥哥的”！",
          bricks: [
            { en: "Perhaps", zh: "也许", color: "yellow", role: "推测副词" },
            { en: "it is", zh: "它是", color: "blue", role: "主谓" },
            { en: "my brother's", zh: "我哥哥的", color: "purple", role: "所有格" },
            { en: "tie.", zh: "领带", color: "green", role: "物品" }
          ]
        }
      ]
    }
  ]
};
