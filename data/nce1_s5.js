// New Concept English Book 1 - Stage 5 (Lessons 97-120)
window.NCE1_DATA.lessons.push(
    // =========================================================================
    // LESSON 97-98: A small blue case
    // =========================================================================
    {
      id: "nce-97",
      stage: 5,
      code: "Lesson 97-98",
      title: "A small blue case 一只小蓝箱子",
      grammarTitle: "名词性物主代词 mine / yours / his / hers / ours / theirs",
      pepBridge: "联动新PEP五下 Unit 5 Whose dog is it?（名词性物主代词）",
      sceneDesc: "霍尔先生昨天把一只小蓝箱子落在了开往伦敦的火车上，他去失物招领处认领……",
      teacherSummary: "《新概念1》语法详解 · Lesson 97-98 核心目标：① 掌握名词性物主代词（mine / yours / his / hers / ours / theirs）独立作主语、表语或宾语，相当于“形容词性物主代词 + 名词”；② 掌握 belong to sb.（属于某人），后接人称代词宾格；③ 复习一般过去时与现在完成时的衔接（left / You've given me...）。",
      words: [
        {
          id: "nw-97-leave", en: "leave", pos: "v.", zh: "遗留，落下；离开，出发", ipa: "/liːv/", icon: "schoolbag",
          chunks: [{ t: "l", s: "/l/", k: "c" }, { t: "ea", s: "/iː/", k: "v" }, { t: "ve", s: "/v/", k: "s" }],
          tip: "过去式和过去分词都是 left，表示“把某物落在某地”用 leave sth. + 地点！",
          exampleEn: "I left a suitcase on the train to London yesterday.", exampleZh: "我昨天把一只手提箱落在开往伦敦的火车上了。"
        },
        {
          id: "nw-97-describe", en: "describe", pos: "v.", zh: "描述，形容，描绘", ipa: "/dɪˈskraɪb/", icon: "speech",
          chunks: [{ t: "de", s: "/dɪ/", k: "c" }, { t: "scr", s: "/skr/", k: "d" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "be", s: "/b/", k: "s" }],
          tip: "魔法 e 结构 i_e 发 /aɪ/，Can you describe it? 是失物招领高频句！",
          exampleEn: "Can you describe the small blue case, sir?", exampleZh: "先生，您能描述一下那只小蓝箱子吗？"
        },
        {
          id: "nw-97-zip", en: "zip", pos: "n./v.", zh: "拉链；拉上拉链，快速移动", ipa: "/zɪp/", icon: "schoolbag",
          chunks: [{ t: "z", s: "/z/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
          tip: "像拉拉链发出的“滋啪”声！美式英语也常说 zipper。",
          exampleEn: "It's a small blue case and it's got a zip.", exampleZh: "它是一只带拉链的小蓝箱子。"
        },
        {
          id: "nw-97-label", en: "label", pos: "n./v.", zh: "标签，标记；贴标签", ipa: "/ˈleɪbl/", icon: "ticket",
          chunks: [{ t: "la", s: "/leɪ/", k: "v" }, { t: "bel", s: "/bl/", k: "s" }],
          tip: "行李箱、衣服上的“标签”都叫 label！",
          exampleEn: "There's a label on the handle with my name and address on it.", exampleZh: "提手上有个标签，上面写着我的姓名和地址。"
        },
        {
          id: "nw-97-handle", en: "handle", pos: "n./v.", zh: "提手，把手；处理，应付", ipa: "/ˈhændl/", icon: "handbag",
          chunks: [{ t: "han", s: "/hæn/", k: "c" }, { t: "dle", s: "/dl/", k: "s" }],
          tip: "hand（手）+ le = 手握的地方，即“提手/把手”！",
          exampleEn: "There is a white label on the handle.", exampleZh: "提手上有一个白色的标签。"
        },
        {
          id: "nw-97-address", en: "address", pos: "n./v.", zh: "地址，住址；演讲，称呼", ipa: "/əˈdres/", icon: "office",
          chunks: [{ t: "ad", s: "/ə/", k: "v" }, { t: "dr", s: "/dr/", k: "d" }, { t: "ess", s: "/es/", k: "s" }],
          tip: "双 d 双 s 要记牢：ad-dress，写信和认领物品必备词！",
          exampleEn: "What's your name and address?", exampleZh: "您的姓名和地址是什么？"
        },
        {
          id: "nw-97-pence", en: "pence", pos: "n.", zh: "便士（penny 的复数）", ipa: "/pens/", icon: "gift",
          chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "en", s: "/en/", k: "v" }, { t: "ce", s: "/s/", k: "s" }],
          tip: "英国货币单位：1 penny，2 pence，100 pence = 1 pound！",
          exampleEn: "Three pounds fifty pence, please.", exampleZh: "请付三英镑五十便士。"
        },
        {
          id: "nw-97-belong", en: "belong", pos: "v.", zh: "属于，归属；适应", ipa: "/bɪˈlɒŋ/", icon: "key",
          chunks: [{ t: "be", s: "/bɪ/", k: "c" }, { t: "l", s: "/l/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "ng", s: "/ŋ/", k: "d" }],
          tip: "固定搭配 belong to + 人称宾格/人名，没有被动语态和进行时！",
          exampleEn: "This case doesn't belong to me!", exampleZh: "这只箱子不属于我！"
        },
        {
          id: "nw-97-mine", en: "mine", pos: "pron.", zh: "我的（东西）", ipa: "/maɪn/", icon: "schoolbag",
          chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ne", s: "/n/", k: "s" }],
          tip: "名词性物主代词，mine = my + 名词，后面绝对不再加名词！",
          exampleEn: "That blue case is mine, not yours.", exampleZh: "那只蓝箱子是我的，不是你的。"
        }
      ],
      dialogue: [
        {
          speaker: "霍尔先生", avatar: "steve", side: "left",
          en: "I left a suitcase on the train to London the other day.", zh: "前几天我把一只手提箱落在开往伦敦的火车上了。",
          xray: [
            { en: "I left", zh: "我落下", color: "red" },
            { en: "a suitcase", zh: "一只手提箱", color: "green" },
            { en: "on the train to London", zh: "在去伦敦的火车上", color: "purple" },
            { en: "the other day.", zh: "前几天", color: "yellow" }
          ],
          grammar: {
            point: "leave sth. + 地点 & the other day",
            rule: "语法详解：表示“把东西忘在某处”必须用 leave（不能用 forget + 地点）；the other day 意为“前几天”，常与一般过去时连用。",
            pattern: "I left my schoolbag in the classroom yesterday."
          }
        },
        {
          speaker: "服务员", avatar: "villager", side: "right",
          en: "Can you describe it, sir? Is this case yours?", zh: "先生，您能描述一下吗？这只箱子是您的吗？",
          xray: [
            { en: "Is", zh: "是……吗", color: "red" },
            { en: "this case", zh: "这只箱子", color: "blue" },
            { en: "yours?", zh: "您的（箱子）", color: "yellow" }
          ],
          grammar: {
            point: "名词性物主代词 yours = your case",
            rule: "语法详解：名词性物主代词（mine / yours / his / hers / ours / theirs）自带“名词”属性，可直接作表语，避免重复前面的 case。",
            pattern: "Is this blue umbrella hers?"
          }
        },
        {
          speaker: "霍尔先生", avatar: "steve", side: "left",
          en: "No, that's not mine. Mine is a small blue case with a zip.", zh: "不，那不是我的。我的是一只带拉链的小蓝箱子。",
          xray: [
            { en: "Mine", zh: "我的（箱子）", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "a small blue case", zh: "一只小蓝箱子", color: "green" },
            { en: "with a zip.", zh: "带拉链的", color: "purple" }
          ],
          grammar: {
            point: "mine 独立作主语 & 介词短语 with a zip 作定语",
            rule: "语法详解：Mine 在句首直接作主语，指代 My case，谓语动词单复数由所指代名词决定；with a zip 表示“带有拉链的”。",
            pattern: "Hers is a red handbag with a black handle."
          }
        },
        {
          speaker: "霍尔先生", avatar: "steve", side: "left",
          en: "Wait! This case doesn't belong to me! You've given me the wrong case!", zh: "等等！这只箱子不属于我！您给错箱子了！",
          xray: [
            { en: "This case", zh: "这只箱子", color: "blue" },
            { en: "doesn't belong to", zh: "不属于", color: "orange" },
            { en: "me!", zh: "我（宾格）", color: "green" }
          ],
          grammar: {
            point: "belong to + 宾格 vs. be + 名词性物主代词",
            rule: "语法详解：This case belongs to me = This case is mine。注意 belong to 后面接人称代词宾格（me / him / her / us / them），不要接 mine！",
            pattern: "That key belongs to him. It is his."
          }
        }
      ],
      hinge: {
        title: "物主代词变形卡扣：形容词性 + 名词 ⇄ 名词性物主代词",
        explain: "不想重复说两次“箱子”，就把 my case 直接升级成一块独立积木 mine！",
        stateA: {
          label: "完整说法（带名词）",
          bricks: [
            { en: "This is", zh: "这是", color: "blue" },
            { en: "my case,", zh: "我的箱子", color: "green" },
            { en: "not", zh: "不是", color: "orange" },
            { en: "your case.", zh: "你的箱子", color: "purple" }
          ],
          full: "This is my case, not your case."
        },
        stateB: {
          label: "名词性物主代词（省名词）",
          bricks: [
            { en: "This case is", zh: "这只箱子是", color: "blue" },
            { en: "mine,", zh: "我的", color: "yellow" },
            { en: "not", zh: "不是", color: "orange" },
            { en: "yours.", zh: "你的", color: "yellow" }
          ],
          full: "This case is mine, not yours."
        },
        makePrompt: {
          goal: "用「mine / yours / his / hers / belongs to」造一个归属句！",
          placeholder: "例如：This blue case is mine. 或 That bag belongs to her.",
          keywords: ["mine", "yours", "his", "hers", "ours", "theirs", "belong"],
          slots: [
            { label: "选物品", options: ["This small blue case", "That notebook", "These keys", "This umbrella"] },
            { label: "选归属", options: ["is mine.", "is yours.", "is hers.", "belongs to me.", "belongs to him."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-97-1", zh: "这只箱子不是我的，是他的。", en: "This case is not mine. It is his.",
          tip: "mine = my case，his = his case，后面都不加名词！",
          bricks: [
            { en: "This case", zh: "这只箱子", color: "blue", role: "主语" },
            { en: "is not", zh: "不是", color: "orange", role: "否定谓语" },
            { en: "mine.", zh: "我的", color: "yellow", role: "名词性物主代词" },
            { en: "It is his.", zh: "它是他的", color: "green", role: "表归属" }
          ]
        },
        {
          id: "s-nce-97-2", zh: "这只箱子不属于我！", en: "This case doesn't belong to me!",
          tip: "belong to 后面接宾格 me，否定用 doesn't belong to！",
          bricks: [
            { en: "This case", zh: "这只箱子", color: "blue", role: "主语" },
            { en: "doesn't belong to", zh: "不属于", color: "orange", role: "动词短语" },
            { en: "me!", zh: "我", color: "green", role: "宾格" }
          ]
        },
        {
          id: "s-nce-97-3", zh: "提手上有一个写着我名字的标签。", en: "There is a label on the handle with my name on it.",
          tip: "with my name on it 作后置定语，说明标签上的内容！",
          bricks: [
            { en: "There is", zh: "有", color: "red", role: "存现结构" },
            { en: "a label", zh: "一个标签", color: "green", role: "主语" },
            { en: "on the handle", zh: "在提手上", color: "purple", role: "地点" },
            { en: "with my name on it.", zh: "写着我的名字", color: "yellow", role: "伴随定语" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 99-100: Ow!
    // =========================================================================
    {
      id: "nce-99",
      stage: 5,
      code: "Lesson 99-100",
      title: "Ow! 啊哟！",
      grammarTitle: "宾语从句 I think that... / I'm afraid that... / I'm sure that...",
      pepBridge: "联动新PEP六上 Unit 6 How do you feel?（就医与身体状况表达）",
      sceneDesc: "安迪不小心从楼梯上滑倒摔伤了后背，露西赶紧过来扶他并打电话叫医生……",
      teacherSummary: "《新概念1》语法详解 · Lesson 99-100 核心目标：① 掌握由 that 引导的宾语从句（置于 think / say / hope / be afraid / be sure 之后，口语中 that 常省略）；② 掌握宾语从句必须使用陈述语序；③ 掌握反身代词 hurt oneself（伤到自己）及就医表达 need an X-ray。",
      words: [
        {
          id: "nw-99-slip", en: "slip", pos: "v./n.", zh: "滑倒，滑落；纸条，小错", ipa: "/slɪp/", icon: "pe",
          chunks: [{ t: "sl", s: "/sl/", k: "d" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
          tip: "重读闭音节结尾，过去式双写 p 加 ed：slipped！",
          exampleEn: "I slipped and fell downstairs.", exampleZh: "我滑倒了，从楼梯上摔了下来。"
        },
        {
          id: "nw-99-fall", en: "fall", pos: "v./n.", zh: "落下，跌倒；秋天（美）", ipa: "/fɔːl/", icon: "leaf",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "all", s: "/ɔːl/", k: "v" }],
          tip: "不规则变化：fall - fell - fallen，fall downstairs = 摔下楼梯！",
          exampleEn: "Be careful! Don't fall downstairs.", exampleZh: "小心！别从楼梯上摔下去。"
        },
        {
          id: "nw-99-downstairs", en: "downstairs", pos: "adv./adj.", zh: "下楼，在楼下；楼下的", ipa: "/ˌdaʊnˈsteəz/", icon: "bedroom",
          chunks: [{ t: "down", s: "/daʊn/", k: "d" }, { t: "st", s: "/st/", k: "d" }, { t: "airs", s: "/eəz/", k: "v" }],
          tip: "down（向下）+ stairs（楼梯），反义词是 upstairs（上楼）！",
          exampleEn: "He fell downstairs and hurt his back.", exampleZh: "他摔下楼梯伤到了后背。"
        },
        {
          id: "nw-99-hurt", en: "hurt", pos: "v./adj.", zh: "伤，使疼痛；受伤的", ipa: "/hɜːt/", icon: "hospital",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "ur", s: "/ɜː/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "AAA 型不规则动词：hurt - hurt - hurt！",
          exampleEn: "Have you hurt yourself?", exampleZh: "你伤着自己了吗？"
        },
        {
          id: "nw-99-back", en: "back", pos: "n./adv.", zh: "背，后背；回来，向后", ipa: "/bæk/", icon: "strong",
          chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "ck", s: "/k/", k: "d" }],
          tip: "既可以指身体部位“后背”，也常作副词表示“回来”（come back）！",
          exampleEn: "I think that I've hurt my back.", exampleZh: "我想我把后背摔伤了。"
        },
        {
          id: "nw-99-stand", en: "stand", pos: "v./n.", zh: "站立，忍受；摊位，看台", ipa: "/stænd/", icon: "pe",
          chunks: [{ t: "st", s: "/st/", k: "d" }, { t: "a", s: "/æ/", k: "v" }, { t: "nd", s: "/nd/", k: "d" }],
          tip: "过去式 stood，stand up = 站起来！",
          exampleEn: "Try and stand up. Can you stand up?", exampleZh: "试着站起来。你能站起来吗？"
        },
        {
          id: "nw-99-help", en: "help", pos: "v./n.", zh: "帮助，帮忙；救命", ipa: "/help/", icon: "friendly",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "lp", s: "/lp/", k: "d" }],
          tip: "help sb. (to) do sth. 帮助某人做某事，to 可省略！",
          exampleEn: "Here. Let me help you.", exampleZh: "来，让我扶你一把。"
        },
        {
          id: "nw-99-sure", en: "sure", pos: "adj.", zh: "一定的，确信的，有把握的", ipa: "/ʃʊə/", icon: "speech",
          chunks: [{ t: "s", s: "/ʃ/", k: "c" }, { t: "ure", s: "/ʊə/", k: "v" }],
          tip: "be sure (that) + 完整句子 = 确信……！",
          exampleEn: "I'm sure that you need an X-ray.", exampleZh: "我肯定你需要拍张 X 光片。"
        },
        {
          id: "nw-99-xray", en: "X-ray", pos: "n.", zh: "X 光透视，X 光片", ipa: "/ˈeks reɪ/", icon: "doctor",
          chunks: [{ t: "X", s: "/eks/", k: "c" }, { t: "r", s: "/r/", k: "c" }, { t: "ay", s: "/eɪ/", k: "v" }],
          tip: "X 发音 /eks/ 以元音音素开头，所以“一张 X 光片”必须用 an X-ray！",
          exampleEn: "The doctor says you need an X-ray.", exampleZh: "医生说你需要拍一张 X 光片。"
        }
      ],
      dialogue: [
        {
          speaker: "安迪", avatar: "steve", side: "left",
          en: "Ow! I slipped and fell downstairs. I think that I've hurt my back.", zh: "啊哟！我滑倒从楼梯上摔下来了。我想我把背摔伤了。",
          xray: [
            { en: "I think", zh: "我认为", color: "blue" },
            { en: "that", zh: "（引导词）", color: "yellow" },
            { en: "I've hurt my back.", zh: "我伤到了我的背", color: "green" }
          ],
          grammar: {
            point: "that 引导的宾语从句（置于动词 think 后）",
            rule: "语法详解：把一个完整的陈述句装进 I think 后面作宾语，中间用连接词 that 挂钩（口语中 that 常可省略），从句保持“主语 + 谓语”的正常语序。",
            pattern: "I think (that) he has a cold."
          }
        },
        {
          speaker: "露西", avatar: "alex", side: "right",
          en: "Try and stand up. Let me help you.", zh: "试着站起来。让我来帮你。",
          xray: [
            { en: "Try and", zh: "试着去", color: "red" },
            { en: "stand up.", zh: "站起来", color: "green" },
            { en: "Let me help you.", zh: "让我帮你", color: "blue" }
          ],
          grammar: {
            point: "口语祈使句 Try and do sth. = Try to do sth.",
            rule: "语法详解：在祈使句或动词原形 try 后面，英国口语常用 try and do 表示“试着做……”，语气比 try to do 更亲切自然。",
            pattern: "Try and open the window."
          }
        },
        {
          speaker: "露西", avatar: "alex", side: "right",
          en: "I'm afraid that you can't get up. I'll phone the doctor at once.", zh: "恐怕你站不起来了。我马上给医生打电话。",
          xray: [
            { en: "I'm afraid", zh: "我恐怕", color: "orange" },
            { en: "that", zh: "（引导词）", color: "yellow" },
            { en: "you can't get up.", zh: "你站不起来", color: "green" }
          ],
          grammar: {
            point: "形容词后的宾语从句：be afraid / be sure + that 从句",
            rule: "语法详解：不仅动词（think/say/hope）后可接 that 宾语从句，表示心理感受的形容词（afraid / sure / sorry / glad）后面同样可以直接接 that 从句。",
            pattern: "I'm afraid (that) I can't go to the party."
          }
        },
        {
          speaker: "露西", avatar: "alex", side: "right",
          en: "The doctor says that he will come at once. I'm sure that you need an X-ray.", zh: "医生说他马上就来。我确信你需要拍张 X 光片。",
          xray: [
            { en: "The doctor says", zh: "医生说", color: "blue" },
            { en: "that", zh: "（引导词）", color: "yellow" },
            { en: "he will come at once.", zh: "他会马上过来", color: "green" }
          ],
          grammar: {
            point: "主句一般现在时 + 从句按实际需要选时态",
            rule: "语法详解：当主句谓语是现在时（says / think / am sure）时，宾语从句可根据实际情况使用任意时态（如 will come 将来时、have hurt 现在完成时、need 一般现在时）。",
            pattern: "I'm sure that she will pass the exam."
          }
        }
      ],
      hinge: {
        title: "乐高套娃积木：主句观点 + that + 完整小句子",
        explain: "想表达“我认为/恐怕/确信某件事”，把小句子直接卡进 that 挂钩后面！",
        stateA: {
          label: "单句陈述",
          bricks: [
            { en: "I've hurt", zh: "我伤到了", color: "red" },
            { en: "my back.", zh: "我的后背", color: "green" }
          ],
          full: "I've hurt my back."
        },
        stateB: {
          label: "升级为宾语从句",
          bricks: [
            { en: "I think", zh: "我认为", color: "blue" },
            { en: "that", zh: "（连接卡扣）", color: "yellow" },
            { en: "I've hurt my back.", zh: "我伤到了我的后背", color: "green" }
          ],
          full: "I think that I've hurt my back."
        },
        makePrompt: {
          goal: "用「I think that... / I'm afraid that... / I'm sure that...」造一个宾语从句！",
          placeholder: "例如：I'm sure that you need an X-ray.",
          keywords: ["think", "afraid", "sure", "says", "that"],
          slots: [
            { label: "选观点主句", options: ["I think that", "I'm afraid that", "I'm sure that", "The doctor says that"] },
            { label: "选从句内容", options: ["I've hurt my back.", "you can't get up.", "you need an X-ray.", "he will come at once."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-99-1", zh: "我想我把后背摔伤了。", en: "I think that I've hurt my back.",
          tip: "I think 后面用 that 接一个完整句子，组成宾语从句！",
          bricks: [
            { en: "I think", zh: "我想", color: "blue", role: "主句" },
            { en: "that", zh: "（连接词）", color: "yellow", role: "引导词" },
            { en: "I've hurt", zh: "我伤到了", color: "red", role: "从句谓语" },
            { en: "my back.", zh: "我的后背", color: "green", role: "从句宾语" }
          ]
        },
        {
          id: "s-nce-99-2", zh: "恐怕你站不起来了。", en: "I'm afraid that you can't get up.",
          tip: "I'm afraid that... 语气委婉，表示“恐怕……”。",
          bricks: [
            { en: "I'm afraid", zh: "我恐怕", color: "orange", role: "主句" },
            { en: "that", zh: "（连接词）", color: "yellow", role: "引导词" },
            { en: "you can't", zh: "你不能", color: "blue", role: "从句主情" },
            { en: "get up.", zh: "站起来", color: "green", role: "动词短语" }
          ]
        },
        {
          id: "s-nce-99-3", zh: "医生说他马上就来。", en: "The doctor says that he will come at once.",
          tip: "at once = 立刻、马上，主句现在时从句可用将来时！",
          bricks: [
            { en: "The doctor says", zh: "医生说", color: "blue", role: "主句" },
            { en: "that", zh: "（连接词）", color: "yellow", role: "引导词" },
            { en: "he will come", zh: "他将会来", color: "red", role: "将来时" },
            { en: "at once.", zh: "马上", color: "purple", role: "时间状语" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 101-102: A card from Jimmy
    // =========================================================================
    {
      id: "nce-101",
      stage: 5,
      code: "Lesson 101-102",
      title: "A card from Jimmy 吉米的明信片",
      grammarTitle: "直接引语转间接引语 He says he...（人称转换）",
      pepBridge: "联动新PEP六下 Unit 3 Where did you go?（旅行与明信片转述）",
      sceneDesc: "奶奶正在读吉米从苏格兰寄来的明信片，佩妮大声帮奶奶转述吉米写的内容……",
      teacherSummary: "《新概念1》语法详解 · Lesson 101-102 核心目标：① 掌握一般现在时主句（He says...）引导的间接引语，重点训练第一人称 I/my 随说话人转换为第三人称 he/his；② 复习现在完成时（has just arrived）、现在进行时（is staying）与一般将来时（will write）在间接引语中的保持不变；③ 掌握动词短语 speak up（大声点说）。",
      words: [
        {
          id: "nw-101-scotland", en: "Scotland", pos: "n.", zh: "苏格兰（英国北部地区）", ipa: "/ˈskɒtlənd/", icon: "park",
          chunks: [{ t: "Sc", s: "/sk/", k: "d" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "t", s: "/t/", k: "c" }, { t: "land", s: "/lənd/", k: "s" }],
          tip: "专有名词首字母必须大写，-land 表示“土地/地区”！",
          exampleEn: "He says he's just arrived in Scotland.", exampleZh: "他说他刚到苏格兰。"
        },
        {
          id: "nw-101-card", en: "card", pos: "n.", zh: "明信片，卡片，贺卡", ipa: "/kɑːd/", icon: "photo",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "ar", s: "/ɑː/", k: "v" }, { t: "d", s: "/d/", k: "c" }],
          tip: "postcard（明信片）的简称，ar 组合发长音 /ɑː/！",
          exampleEn: "Read Jimmy's card to me please, Penny.", exampleZh: "佩妮，请把吉米的明信片念给我听。"
        },
        {
          id: "nw-101-youth", en: "youth", pos: "n.", zh: "青年，青春，年轻人", ipa: "/juːθ/", icon: "student",
          chunks: [{ t: "y", s: "/j/", k: "c" }, { t: "ou", s: "/uː/", k: "v" }, { t: "th", s: "/θ/", k: "d" }],
          tip: "Youth Hostel = 青年旅社，旅行背包客最爱！",
          exampleEn: "He is staying at a Youth Hostel.", exampleZh: "他正住在一家青年旅社里。"
        },
        {
          id: "nw-101-hostel", en: "hostel", pos: "n.", zh: "招待所，旅社，学生宿舍", ipa: "/ˈhɒstl/", icon: "bedroom",
          chunks: [{ t: "ho", s: "/hɒ/", k: "v" }, { t: "st", s: "/st/", k: "d" }, { t: "el", s: "/l/", k: "s" }],
          tip: "注意与 hotel（酒店）区分：多一个 s 就是 hostel（旅社）！",
          exampleEn: "The Youth Hostel is clean and cheap.", exampleZh: "这家青年旅社既干净又便宜。"
        },
        {
          id: "nw-101-association", en: "association", pos: "n.", zh: "协会，社团，联合", ipa: "/əˌsəʊsiˈeɪʃn/", icon: "community",
          chunks: [{ t: "as", s: "/ə/", k: "v" }, { t: "so", s: "/səʊ/", k: "v" }, { t: "ci", s: "/si/", k: "c" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "tion", s: "/ʃn/", k: "s" }],
          tip: "Y.H.A. 就是 Youth Hostels Association（青年旅社协会）的缩写！",
          exampleEn: "He is a member of the Youth Hostels Association.", exampleZh: "他是青年旅社协会的会员。"
        },
        {
          id: "nw-101-soon", en: "soon", pos: "adv.", zh: "不久，很快，马上", ipa: "/suːn/", icon: "watch",
          chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "oo", s: "/uː/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
          tip: "oo 发长音 /uː/，常与一般将来时 will 连用！",
          exampleEn: "He says he will write a letter soon.", exampleZh: "他说他很快就会写信来。"
        },
        {
          id: "nw-101-write", en: "write", pos: "v.", zh: "写，写信，写作", ipa: "/raɪt/", icon: "pen",
          chunks: [{ t: "wr", s: "/r/", k: "d" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "te", s: "/t/", k: "s" }],
          tip: "wr 组合中 w 不发音！不规则变化：write - wrote - written。",
          exampleEn: "I will write a letter to my grandmother soon.", exampleZh: "我很快会给奶奶写一封信。"
        },
        {
          id: "nw-101-speak", en: "speak", pos: "v.", zh: "说话，讲话，说（某种语言）", ipa: "/spiːk/", icon: "speech",
          chunks: [{ t: "sp", s: "/sp/", k: "d" }, { t: "ea", s: "/iː/", k: "v" }, { t: "k", s: "/k/", k: "c" }],
          tip: "speak up = 大声点说！过去式 spoke，过去分词 spoken。",
          exampleEn: "Speak up, Penny! I can't hear you.", exampleZh: "大声点，佩妮！我听不见你说话。"
        },
        {
          id: "nw-101-arrive", en: "arrive", pos: "v.", zh: "到达，抵达", ipa: "/əˈraɪv/", icon: "busstop",
          chunks: [{ t: "ar", s: "/ə/", k: "v" }, { t: "r", s: "/r/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ve", s: "/v/", k: "s" }],
          tip: "arrive in + 大地方（国家/城市），arrive at + 小地方（车站/学校）！",
          exampleEn: "Jimmy has just arrived in Scotland.", exampleZh: "吉米刚刚到达苏格兰。"
        }
      ],
      dialogue: [
        {
          speaker: "奶奶", avatar: "villager", side: "left",
          en: "Read Jimmy's card to me please, Penny. What does he say?", zh: "佩妮，请把吉米的明信片念给我听。他写了什么？",
          xray: [
            { en: "Read", zh: "念，读", color: "red" },
            { en: "Jimmy's card", zh: "吉米的明信片", color: "green" },
            { en: "to me", zh: "给我听", color: "purple" }
          ],
          grammar: {
            point: "双宾语结构 read sth. to sb.",
            rule: "语法详解：read 接双宾语时可用 read sb. sth. 或 read sth. to sb.；询问明信片/信件上的内容用 What does he/it say?（不用 write）。",
            pattern: "Read this story to me, please."
          }
        },
        {
          speaker: "佩妮", avatar: "alex", side: "right",
          en: "He says he's just arrived in Scotland. He says he's staying at a Youth Hostel.", zh: "他说他刚到苏格兰。他说他正住在一家青年旅社里。",
          xray: [
            { en: "He says", zh: "他说", color: "blue" },
            { en: "he's just arrived", zh: "他刚刚到达", color: "red" },
            { en: "in Scotland.", zh: "在苏格兰", color: "purple" }
          ],
          grammar: {
            point: "直接引语变间接引语（一随主转换）",
            rule: "语法详解：吉米原话是 “I have just arrived in Scotland.” 转述给别人时，第一人称 I 要随主句主语 He 变成 he，have 随主语变成 has（缩写 he's）。",
            pattern: "She says she is staying in London."
          }
        },
        {
          speaker: "奶奶", avatar: "villager", side: "left",
          en: "Speak up, Penny! I'm afraid I can't hear you.", zh: "大声点，佩妮！恐怕我听不清你说什么。",
          xray: [
            { en: "Speak up,", zh: "大声点说", color: "red" },
            { en: "I'm afraid", zh: "恐怕", color: "orange" },
            { en: "I can't hear you.", zh: "我听不见你", color: "green" }
          ],
          grammar: {
            point: "动词短语 speak up & hear vs. listen",
            rule: "语法详解：speak up 表示“大声点说”；hear 强调“听见”的结果（I can't hear you），listen to 强调“听”的动作。",
            pattern: "Please speak up so everyone can hear you."
          }
        },
        {
          speaker: "佩妮", avatar: "alex", side: "right",
          en: "He says he'll write a letter soon. He hopes we are all well.", zh: "他说他很快就会写信来。他希望我们都安好。",
          xray: [
            { en: "He says", zh: "他说", color: "blue" },
            { en: "he'll write", zh: "他将写", color: "red" },
            { en: "a letter soon.", zh: "一封信很快", color: "green" }
          ],
          grammar: {
            point: "一般现在时主句下的间接引语时态",
            rule: "语法详解：当转述动词是现在时（says / hopes）时，只转换人称（I→he, you→we），从句的时态（will write / are）保持原样不变！",
            pattern: "He says he'll visit us next week."
          }
        }
      ],
      hinge: {
        title: "传话筒变形卡扣：原话 “I...” ⇄ 转述 He says he...",
        explain: "帮朋友传话时，把原话里的 I 换成 he/she，动词也跟着配对！",
        stateA: {
          label: "吉米的原话（直接引语）",
          bricks: [
            { en: "“I've just arrived", zh: "我刚到达", color: "red" },
            { en: "in Scotland.”", zh: "苏格兰", color: "purple" }
          ],
          full: "I've just arrived in Scotland."
        },
        stateB: {
          label: "佩妮转述（间接引语）",
          bricks: [
            { en: "He says", zh: "他说", color: "blue" },
            { en: "he's just arrived", zh: "他刚到达", color: "red" },
            { en: "in Scotland.", zh: "苏格兰", color: "purple" }
          ],
          full: "He says he's just arrived in Scotland."
        },
        makePrompt: {
          goal: "用「He says he... / She says she...」转述一句明信片上的话！",
          placeholder: "例如：He says he will write a letter soon.",
          keywords: ["says", "he's", "he will", "he'll", "she says"],
          slots: [
            { label: "选转述开头", options: ["He says", "She says", "Jimmy says"] },
            { label: "选转述内容", options: ["he's just arrived in Scotland.", "he's staying at a Youth Hostel.", "he'll write a letter soon.", "she hopes we are all well."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-101-1", zh: "他说他刚到苏格兰。", en: "He says he's just arrived in Scotland.",
          tip: "注意原话 I have 变第三人称 he has（he's）！",
          bricks: [
            { en: "He says", zh: "他说", color: "blue", role: "转述主句" },
            { en: "he's just arrived", zh: "他刚到达", color: "red", role: "现在完成时" },
            { en: "in Scotland.", zh: "在苏格兰", color: "purple", role: "地点" }
          ]
        },
        {
          id: "s-nce-101-2", zh: "他说他正住在一家青年旅社里。", en: "He says he's staying at a Youth Hostel.",
          tip: "stay at + 小地点，be staying 表示现阶段暂住！",
          bricks: [
            { en: "He says", zh: "他说", color: "blue", role: "转述主句" },
            { en: "he's staying", zh: "他正住在", color: "red", role: "现在进行时" },
            { en: "at a Youth Hostel.", zh: "一家青年旅社里", color: "purple", role: "地点" }
          ]
        },
        {
          id: "s-nce-101-3", zh: "他说他很快就会写信来。", en: "He says he'll write a letter soon.",
          tip: "主句 says 是一般现在时，从句将来时 he'll write 保持不变！",
          bricks: [
            { en: "He says", zh: "他说", color: "blue", role: "转述主句" },
            { en: "he'll write", zh: "他将会写", color: "red", role: "一般将来时" },
            { en: "a letter", zh: "一封信", color: "green", role: "宾语" },
            { en: "soon.", zh: "很快", color: "yellow", role: "时间" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 103-104: The French test
    // =========================================================================
    {
      id: "nce-103",
      stage: 5,
      code: "Lesson 103-104",
      title: "The French test 法语测验",
      grammarTitle: "too ... to ...（太……而不能）与 adj. + enough to ...",
      pepBridge: "联动新PEP六上 Unit 6（情绪安慰与考试评价）",
      sceneDesc: "法语考试刚结束，加里和理查德走出考场，互相聊起英语、数学和法语试卷的难易……",
      teacherSummary: "《新概念1》语法详解 · Lesson 103-104 核心目标：① 掌握 too + adj./adv. + (for sb.) to do sth. 表示“对某人来说太……以至于不能……”；② 掌握 adj./adv. + enough + (for sb.) to do sth.（注意 enough 必须放在形容词/副词后面）；③ 学会两者之间的同义转换（too difficult to answer = not easy enough to answer）。",
      words: [
        {
          id: "nw-103-exam", en: "exam", pos: "n.", zh: "考试，测验（examination 简称）", ipa: "/ɪɡˈzæm/", icon: "book",
          chunks: [{ t: "ex", s: "/ɪɡ/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "m", s: "/m/", k: "c" }],
          tip: "口语里常用 exam，常用搭配 pass/fail the exam！",
          exampleEn: "How was the exam, Richard?", exampleZh: "理查德，考试怎么样？"
        },
        {
          id: "nw-103-pass", en: "pass", pos: "v./n.", zh: "及格，通过；递给；通行证", ipa: "/pɑːs/", icon: "student",
          chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "a", s: "/ɑː/", k: "v" }, { t: "ss", s: "/s/", k: "d" }],
          tip: "反义词是 fail（不及格），pass in English = 英语及格！",
          exampleEn: "I think I passed in English and Mathematics.", exampleZh: "我想我英语和数学都及格了。"
        },
        {
          id: "nw-103-mathematics", en: "mathematics", pos: "n.", zh: "数学（常简写为 maths/math）", ipa: "/ˌmæθəˈmætɪks/", icon: "notebook",
          chunks: [{ t: "ma", s: "/mæ/", k: "v" }, { t: "the", s: "/θə/", k: "d" }, { t: "ma", s: "/mæ/", k: "v" }, { t: "tics", s: "/tɪks/", k: "s" }],
          tip: "虽然以 s 结尾，但它是单数学科名词（Mathematics is fun.）！",
          exampleEn: "Mathematics is my favourite subject.", exampleZh: "数学是我最喜欢的学科。"
        },
        {
          id: "nw-103-question", en: "question", pos: "n./v.", zh: "问题，考题；询问，质疑", ipa: "/ˈkwestʃən/", icon: "speech",
          chunks: [{ t: "qu", s: "/kw/", k: "d" }, { t: "e", s: "/e/", k: "v" }, { t: "s", s: "/s/", k: "c" }, { t: "tion", s: "/tʃən/", k: "s" }],
          tip: "answer the question = 回答问题，注意 tion 在 s 后发 /tʃən/！",
          exampleEn: "The questions were too difficult for me to answer.", exampleZh: "这些题太难了，我答不出来。"
        },
        {
          id: "nw-103-easy", en: "easy", pos: "adj.", zh: "容易的，轻松的，安逸的", ipa: "/ˈiːzi/", icon: "light",
          chunks: [{ t: "ea", s: "/iː/", k: "v" }, { t: "s", s: "/z/", k: "c" }, { t: "y", s: "/i/", k: "v" }],
          tip: "反义词 difficult / hard，修饰形容词时 enough 放在 easy 后面：easy enough！",
          exampleEn: "The English paper wasn't easy enough for me.", exampleZh: "英语试卷对我来说不够容易。"
        },
        {
          id: "nw-103-enough", en: "enough", pos: "adv./det.", zh: "足够地，充分地；足够的", ipa: "/ɪˈnʌf/", icon: "book",
          chunks: [{ t: "e", s: "/ɪ/", k: "v" }, { t: "n", s: "/n/", k: "c" }, { t: "ou", s: "/ʌ/", k: "v" }, { t: "gh", s: "/f/", k: "d" }],
          tip: "口诀“名后形前”反着记：enough 在名词前（enough time），在形容词后（easy enough）！",
          exampleEn: "The questions were easy enough for him to answer.", exampleZh: "这些问题对他来说足够简单，能答出来。"
        },
        {
          id: "nw-103-paper", en: "paper", pos: "n.", zh: "考卷，试卷；纸，报纸", ipa: "/ˈpeɪpə/", icon: "notebook",
          chunks: [{ t: "pa", s: "/peɪ/", k: "v" }, { t: "per", s: "/pə/", k: "s" }],
          tip: "作“纸”讲不可数，作“试卷/报纸”讲可数（the English paper）！",
          exampleEn: "The Maths paper was very long.", exampleZh: "数学试卷非常长。"
        },
        {
          id: "nw-103-fail", en: "fail", pos: "v./n.", zh: "未及格，失败，未能做到", ipa: "/feɪl/", icon: "book",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "ai", s: "/eɪ/", k: "v" }, { t: "l", s: "/l/", k: "c" }],
          tip: "ai 发 /eɪ/，fail in the exam = 考试不及格！",
          exampleEn: "I hope I haven't failed.", exampleZh: "我希望我没有不及格。"
        },
        {
          id: "nw-103-cheer", en: "cheer", pos: "v./n.", zh: "振作，欢呼，鼓舞", ipa: "/tʃɪə/", icon: "friendly",
          chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "eer", s: "/ɪə/", k: "v" }],
          tip: "Cheer up! = 振作起来！高兴点！安慰小伙伴的万能句！",
          exampleEn: "Cheer up! Perhaps we didn't do too badly.", exampleZh: "振作点！也许我们考得没那么糟。"
        }
      ],
      dialogue: [
        {
          speaker: "加里", avatar: "steve", side: "left",
          en: "How was the exam, Richard?", zh: "理查德，考试考得怎么样？",
          xray: [
            { en: "How", zh: "怎么样", color: "yellow" },
            { en: "was", zh: "过去是", color: "red" },
            { en: "the exam?", zh: "这次考试", color: "blue" }
          ],
          grammar: {
            point: "询问过去经历的感受：How was ...?",
            rule: "语法详解：How was + 名词? 用于询问已经结束的事情怎么样（如考试、假期、电影），回答常用 Not too bad / Great / Terrible。",
            pattern: "How was your weekend?"
          }
        },
        {
          speaker: "理查德", avatar: "alex", side: "right",
          en: "Not too bad. The questions were easy enough for me to answer.", zh: "不太糟。那些题对我来说足够简单，我都答出来了。",
          xray: [
            { en: "The questions were", zh: "那些题是", color: "blue" },
            { en: "easy enough", zh: "足够简单", color: "purple" },
            { en: "for me to answer.", zh: "对我来说能答出", color: "green" }
          ],
          grammar: {
            point: "adj. + enough + (for sb.) to do sth.",
            rule: "语法详解：enough 修饰形容词或副词时必须“靠后站”（easy enough，绝对不能说 enough easy），后面接 (for sb.) to do 表示“足够……可以做某事”。",
            pattern: "He is tall enough to reach the shelf."
          }
        },
        {
          speaker: "加里", avatar: "steve", side: "left",
          en: "The English and Maths papers weren't easy enough for me. I hope I haven't failed.", zh: "英语和数学试卷对我来说不够简单。我希望我没考砸。",
          xray: [
            { en: "The papers", zh: "这些试卷", color: "blue" },
            { en: "weren't", zh: "不是", color: "orange" },
            { en: "easy enough for me.", zh: "对我来说足够容易", color: "purple" }
          ],
          grammar: {
            point: "not + adj. + enough（不够……）",
            rule: "语法详解：在 be 动词后加 not，构成 not + 形容词 + enough，表示“不够……”，常可以和反义形容词的 too ... to 句型互换。",
            pattern: "The coffee isn't warm enough to drink."
          }
        },
        {
          speaker: "理查德", avatar: "alex", side: "right",
          en: "I'm sure I've failed in French. The questions were too difficult for me to answer.", zh: "我肯定法语不及格。那些题太难了，我根本答不出来。",
          xray: [
            { en: "The questions were", zh: "那些题", color: "blue" },
            { en: "too difficult", zh: "太难了", color: "orange" },
            { en: "for me to answer.", zh: "以至于我答不出", color: "green" }
          ],
          grammar: {
            point: "too + adj. + (for sb.) to do sth.（太……而不能）",
            rule: "语法详解：too ... to ... 结构自带否定含义（“太……以至于不能……”），句中不需要出现 not！注意：the questions 已作主语，answer 后不再加 them。",
            pattern: "This box is too heavy for me to carry."
          }
        }
      ],
      hinge: {
        title: "难度双向转换卡扣：too difficult to ⇄ not easy enough to",
        explain: "“太难而答不出”和“不够简单而答不出”说的是同一件事，试试一键切换！",
        stateA: {
          label: "too ... to 表达",
          bricks: [
            { en: "The questions were", zh: "这些题", color: "blue" },
            { en: "too difficult", zh: "太难", color: "orange" },
            { en: "for me to answer.", zh: "以至于我答不出", color: "green" }
          ],
          full: "The questions were too difficult for me to answer."
        },
        stateB: {
          label: "not ... enough to 表达",
          bricks: [
            { en: "The questions weren't", zh: "这些题不够", color: "orange" },
            { en: "easy enough", zh: "足够简单", color: "purple" },
            { en: "for me to answer.", zh: "让我答出来", color: "green" }
          ],
          full: "The questions weren't easy enough for me to answer."
        },
        makePrompt: {
          goal: "用「too ... to ...」或「... enough to ...」造一个描述难易/高矮/轻重的句子！",
          placeholder: "例如：The test was too difficult for me to pass.",
          keywords: ["too", "enough", "to"],
          slots: [
            { label: "选主语", options: ["The questions were", "This box is", "The exam was", "He is"] },
            { label: "选程度与动作", options: ["too difficult for me to answer.", "easy enough for me to answer.", "too heavy for me to carry.", "old enough to go to school."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-103-1", zh: "那些题太难了，我答不出来。", en: "The questions were too difficult for me to answer.",
          tip: "too + 形容词 + for sb. + to do，结构自带否定含义，不用加 not！",
          bricks: [
            { en: "The questions", zh: "那些问题", color: "blue", role: "主语" },
            { en: "were", zh: "是（过去）", color: "red", role: "系动词" },
            { en: "too difficult", zh: "太难", color: "orange", role: "程度表语" },
            { en: "for me to answer.", zh: "以至于我答不出", color: "green", role: "不定式" }
          ]
        },
        {
          id: "s-nce-103-2", zh: "英语试卷对我来说不够容易。", en: "The English paper wasn't easy enough for me.",
          tip: "enough 修饰形容词 easy 时必须放在后面（easy enough）！",
          bricks: [
            { en: "The English paper", zh: "英语试卷", color: "blue", role: "主语" },
            { en: "wasn't", zh: "不是", color: "orange", role: "否定" },
            { en: "easy enough", zh: "足够容易", color: "purple", role: "形+enough" },
            { en: "for me.", zh: "对我来说", color: "green", role: "对象" }
          ]
        },
        {
          id: "s-nce-103-3", zh: "振作起来！我想我英语及格了。", en: "Cheer up! I think I passed in English.",
          tip: "Cheer up! 用来鼓励别人，pass in + 学科表示“某科及格”！",
          bricks: [
            { en: "Cheer up!", zh: "振作起来！", color: "yellow", role: "鼓励" },
            { en: "I think", zh: "我想", color: "blue", role: "主句" },
            { en: "I passed", zh: "我及格了", color: "red", role: "从句" },
            { en: "in English.", zh: "在英语上", color: "purple", role: "学科" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 105-106: Full of mistakes
    // =========================================================================
    {
      id: "nce-105",
      stage: 5,
      code: "Lesson 105-106",
      title: "Full of mistakes 错误百出",
      grammarTitle: "动词不定式作宾补：want / tell / ask sb. (not) to do sth.",
      pepBridge: "联动新PEP五下/六上（发出指令、礼貌请求与拼写纠错）",
      sceneDesc: "老板把打字员桑德拉叫进办公室，因为她打的信里拼写错误百出，老板送了她一本词典……",
      teacherSummary: "《新概念1》语法详解 · Lesson 105-106 核心目标：① 掌握动词不定式作宾语补足语核心句型：want / tell / ask sb. to do sth.（想让/告诉/请某人做某事）；② 掌握其否定形式：tell / ask / want sb. not to do sth.（not 放在 to 前面）；③ 掌握短语 be full of（充满……）与拼写纠错表达。",
      words: [
        {
          id: "nw-105-spell", en: "spell", pos: "v.", zh: "拼写，拼出", ipa: "/spel/", icon: "book",
          chunks: [{ t: "sp", s: "/sp/", k: "d" }, { t: "e", s: "/e/", k: "v" }, { t: "ll", s: "/l/", k: "d" }],
          tip: "过去式可以是 spelled 或 spelt，How do you spell ...? 问拼写超实用！",
          exampleEn: "How do you spell 'intelligent'?", exampleZh: "“intelligent”这个词怎么拼？"
        },
        {
          id: "nw-105-intelligent", en: "intelligent", pos: "adj.", zh: "聪明的，有才智的，智能的", ipa: "/ɪnˈtelɪdʒənt/", icon: "light",
          chunks: [{ t: "in", s: "/ɪn/", k: "c" }, { t: "tel", s: "/tel/", k: "c" }, { t: "li", s: "/ɪ/", k: "v" }, { t: "gent", s: "/dʒənt/", k: "s" }],
          tip: "课文里桑德拉把双 l 拼成单 l 了！记住两个 l：in-tel-li-gent！",
          exampleEn: "You've typed 'intelligent' with only one 'l'.", exampleZh: "你打 intelligent 时只打了一个 l。"
        },
        {
          id: "nw-105-mistake", en: "mistake", pos: "n./v.", zh: "错误，失误；误解", ipa: "/mɪˈsteɪk/", icon: "notebook",
          chunks: [{ t: "mis", s: "/mɪs/", k: "c" }, { t: "ta", s: "/teɪ/", k: "v" }, { t: "ke", s: "/k/", k: "s" }],
          tip: "前缀 mis- 表示“错”，be full of mistakes = 错误百出！",
          exampleEn: "This letter is full of mistakes.", exampleZh: "这封信错误百出。"
        },
        {
          id: "nw-105-present", en: "present", pos: "n./adj.", zh: "礼物，赠品；现在的，出席的", ipa: "/ˈpreznt/", icon: "gift",
          chunks: [{ t: "pre", s: "/pre/", k: "v" }, { t: "sent", s: "/znt/", k: "s" }],
          tip: "作名词“礼物”时重音在前 /ˈpreznt/，相当于 gift！",
          exampleEn: "Here's a little present for you.", exampleZh: "这儿有件小礼物送给你。"
        },
        {
          id: "nw-105-dictionary", en: "dictionary", pos: "n.", zh: "词典，字典", ipa: "/ˈdɪkʃənri/", icon: "book",
          chunks: [{ t: "dic", s: "/dɪk/", k: "c" }, { t: "tion", s: "/ʃən/", k: "s" }, { t: "ary", s: "/ri/", k: "s" }],
          tip: "分三段记超轻松：dic + tion + ary！",
          exampleEn: "It's a dictionary. I hope it'll help you.", exampleZh: "这是一本词典。我希望它能帮到你。"
        },
        {
          id: "nw-105-carry", en: "carry", pos: "v.", zh: "携带，搬运，提着", ipa: "/ˈkæri/", icon: "schoolbag",
          chunks: [{ t: "ca", s: "/kæ/", k: "v" }, { t: "rr", s: "/r/", k: "d" }, { t: "y", s: "/i/", k: "v" }],
          tip: "三单形式变 y 为 i 加 es：carries；过去式 carried！",
          exampleEn: "I want him to carry this heavy box.", exampleZh: "我想让他搬这个重箱子。"
        },
        {
          id: "nw-105-correct", en: "correct", pos: "v./adj.", zh: "改正，纠正；正确的", ipa: "/kəˈrekt/", icon: "pen",
          chunks: [{ t: "cor", s: "/kə/", k: "c" }, { t: "re", s: "/re/", k: "v" }, { t: "ct", s: "/kt/", k: "d" }],
          tip: "既可作动词“改正错误”（correct the mistakes），又可作形容词“正确的”！",
          exampleEn: "Please correct the spelling mistakes in this letter.", exampleZh: "请改正这封信里的拼写错误。"
        },
        {
          id: "nw-105-keep", en: "keep", pos: "v.", zh: "保存，保留，保持，继续", ipa: "/kiːp/", icon: "key",
          chunks: [{ t: "k", s: "/k/", k: "c" }, { t: "ee", s: "/iː/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
          tip: "过去式和过去分词都是 kept，keep quiet = 保持安静！",
          exampleEn: "You can keep this dictionary on your desk.", exampleZh: "你可以把这本词典放在你桌上。"
        },
        {
          id: "nw-105-type", en: "type", pos: "v./n.", zh: "打字；类型，种类", ipa: "/taɪp/", icon: "computer",
          chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "y", s: "/aɪ/", k: "v" }, { t: "pe", s: "/p/", k: "s" }],
          tip: "用键盘打字就是 type，type it again = 重打一遍！",
          exampleEn: "I want you to type this letter again.", exampleZh: "我想让你把这封信再打一遍。"
        }
      ],
      dialogue: [
        {
          speaker: "老板", avatar: "villager", side: "left",
          en: "Where's Sandra, Bob? I want her to come to my office.", zh: "鲍勃，桑德拉在哪里？我想让她来我办公室。",
          xray: [
            { en: "I want", zh: "我想让", color: "red" },
            { en: "her", zh: "她（宾格）", color: "blue" },
            { en: "to come to my office.", zh: "来我办公室", color: "green" }
          ],
          grammar: {
            point: "want sb. to do sth.（想要某人做某事）",
            rule: "语法详解：英语不能说 want sb. do sth.，也不能说 want that sb. do，必须用 want + 宾格 + to + 动词原形！",
            pattern: "My mother wants me to clean my room."
          }
        },
        {
          speaker: "老板", avatar: "villager", side: "left",
          en: "Sandra, this letter is full of mistakes. I want you to type it again.", zh: "桑德拉，这封信错误百出。我要你把它重打一遍。",
          xray: [
            { en: "This letter", zh: "这封信", color: "blue" },
            { en: "is full of", zh: "充满了", color: "orange" },
            { en: "mistakes.", zh: "错误", color: "green" }
          ],
          grammar: {
            point: "固定短语 be full of & 不定式作宾补",
            rule: "语法详解：be full of + 名词 表示“装满/充满……”；I want you to type it again 中 to type it again 补充说明希望 you 做的动作。",
            pattern: "The basket is full of apples."
          }
        },
        {
          speaker: "桑德拉", avatar: "alex", side: "right",
          en: "I'm sorry about that, sir. I'll type it again right now.", zh: "对此我很抱歉，先生。我马上重新打一遍。",
          xray: [
            { en: "I'm sorry about that.", zh: "对此我很抱歉", color: "orange" },
            { en: "I'll type it again", zh: "我将重打它", color: "red" },
            { en: "right now.", zh: "立刻，马上", color: "purple" }
          ],
          grammar: {
            point: "be sorry about sth. & 立即决定用 will",
            rule: "语法详解：为某事道歉用 be sorry about + 名词/代词；临时决定去做某事用 I'll + 动词原形。",
            pattern: "I'm sorry about the mistake. I'll correct it."
          }
        },
        {
          speaker: "老板", avatar: "villager", side: "left",
          en: "And tell her not to make any mistakes! Here's a dictionary for you.", zh: "并且告诉她别再犯错了！这本词典送给你。",
          xray: [
            { en: "Tell her", zh: "告诉她", color: "blue" },
            { en: "not to make", zh: "不要犯", color: "orange" },
            { en: "any mistakes!", zh: "任何错误", color: "green" }
          ],
          grammar: {
            point: "否定不定式宾补：tell / ask / want sb. not to do sth.",
            rule: "语法详解：让某人“不要做某事”，只需在 to 前面加上 not（千万不要把 not 放在 to 后面或用 don't）！",
            pattern: "The teacher told us not to be late."
          }
        }
      ],
      hinge: {
        title: "指令积木卡扣：tell/want sb. to do ⇄ tell/want sb. not to do",
        explain: "想让某人“别做某事”，只要把橙色否定块 not 精准卡在 to 的前面！",
        stateA: {
          label: "肯定指令（要做）",
          bricks: [
            { en: "I want", zh: "我想让", color: "blue" },
            { en: "you", zh: "你", color: "purple" },
            { en: "to type it again.", zh: "再打一遍", color: "green" }
          ],
          full: "I want you to type it again."
        },
        stateB: {
          label: "否定指令（别做）",
          bricks: [
            { en: "I tell", zh: "我告诉", color: "blue" },
            { en: "you", zh: "你", color: "purple" },
            { en: "not to make", zh: "不要犯", color: "orange" },
            { en: "any mistakes.", zh: "任何错误", color: "green" }
          ],
          full: "I tell you not to make any mistakes."
        },
        makePrompt: {
          goal: "用「want / tell / ask sb. (not) to do」造一个办公室或教室指令句！",
          placeholder: "例如：The boss wants her to type the letter again.",
          keywords: ["want", "tell", "ask", "to", "not to"],
          slots: [
            { label: "选谁让谁", options: ["I want you", "The boss wants her", "Tell him", "Ask them"] },
            { label: "选做什么/不做什么", options: ["to type this letter again.", "to correct the mistakes.", "not to be late.", "not to make any mistakes."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-105-1", zh: "我想让你把这封信再打一遍。", en: "I want you to type this letter again.",
          tip: "want + 宾格 + to + 动词原形，千万别漏掉 to！",
          bricks: [
            { en: "I want", zh: "我想让", color: "blue", role: "主谓" },
            { en: "you", zh: "你", color: "purple", role: "宾语" },
            { en: "to type", zh: "去打", color: "red", role: "不定式宾补" },
            { en: "this letter again.", zh: "这封信再一遍", color: "green", role: "动作对象" }
          ]
        },
        {
          id: "s-nce-105-2", zh: "这封信错误百出。", en: "This letter is full of mistakes.",
          tip: "be full of = 充满……，mistake 是可数名词，记得加 s！",
          bricks: [
            { en: "This letter", zh: "这封信", color: "blue", role: "主语" },
            { en: "is full of", zh: "充满了", color: "orange", role: "系表短语" },
            { en: "mistakes.", zh: "错误", color: "green", role: "复数名词" }
          ]
        },
        {
          id: "s-nce-105-3", zh: "告诉他不要把书忘在教室里。", en: "Tell him not to leave his book in the classroom.",
          tip: "否定不定式：not 紧贴在 to 前面（not to leave）！",
          bricks: [
            { en: "Tell him", zh: "告诉他", color: "blue", role: "祈使+宾语" },
            { en: "not to leave", zh: "不要落下", color: "orange", role: "否定不定式" },
            { en: "his book", zh: "他的书", color: "green", role: "宾语" },
            { en: "in the classroom.", zh: "在教室里", color: "purple", role: "地点" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 107-108: It's too small.
    // =========================================================================
    {
      id: "nce-107",
      stage: 5,
      code: "Lesson 107-108",
      title: "It's too small. 太小了。",
      grammarTitle: "单音节形容词比较级 -er 与最高级 -est",
      pepBridge: "联动新PEP六下 Unit 1 How tall are you?（形容词比较级）",
      sceneDesc: "一位女士在服装店挑连衣裙，蓝色的太小，绿色的比蓝色的还小，她需要更大一号……",
      teacherSummary: "《新概念1》语法详解 · Lesson 107-108 核心目标：① 掌握单音节和部分双音节形容词的比较级（-er + than）与最高级（the + -est）变化规则（直接加、去e加、双写加、变y为i加）；② 掌握不规则变化 good/well → better → best，bad → worse → worst；③ 掌握购物高频表达 in fashion（流行）、as well（也）、my size（我的尺码）。",
      words: [
        {
          id: "nw-107-madam", en: "madam", pos: "n.", zh: "夫人，女士（尊称）", ipa: "/ˈmædəm/", icon: "dress",
          chunks: [{ t: "ma", s: "/mæ/", k: "v" }, { t: "dam", s: "/dəm/", k: "s" }],
          tip: "回文词（正读反读都一样），商店服务员尊称女顾客常用 madam！",
          exampleEn: "Do you like this dress, madam?", exampleZh: "夫人，您喜欢这条连衣裙吗？"
        },
        {
          id: "nw-107-smart", en: "smart", pos: "adj.", zh: "漂亮的，时髦的，精明的", ipa: "/smɑːt/", icon: "dress",
          chunks: [{ t: "sm", s: "/sm/", k: "d" }, { t: "ar", s: "/ɑː/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "夸衣服或打扮很时髦利落用 smart，比较级 smarter，最高级 smartest！",
          exampleEn: "It's a lovely dress. It's very smart.", exampleZh: "这条连衣裙很漂亮，非常时髦。"
        },
        {
          id: "nw-107-aswell", en: "as well", pos: "adv.", zh: "同样，也，还", ipa: "/æz wel/", icon: "speech",
          chunks: [{ t: "as", s: "/æz/", k: "c" }, { t: "w", s: "/w/", k: "c" }, { t: "ell", s: "/el/", k: "v" }],
          tip: "放在肯定句句末表示“也”，相当于 too，但前面一般不加逗号！",
          exampleEn: "This green dress is too small for me as well.", exampleZh: "这条绿裙子对我来说也太小了。"
        },
        {
          id: "nw-107-suit", en: "suit", pos: "v./n.", zh: "适于，合身；套装，西服", ipa: "/suːt/", icon: "coat",
          chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "ui", s: "/uː/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "suit 指颜色/款式适合某人，fit 指尺寸大小合身！",
          exampleEn: "It doesn't suit me at all.", exampleZh: "它一点也不适合我。"
        },
        {
          id: "nw-107-pretty", en: "pretty", pos: "adj./adv.", zh: "漂亮的，可爱的；相当", ipa: "/ˈprɪti/", icon: "dress",
          chunks: [{ t: "pr", s: "/pr/", k: "d" }, { t: "e", s: "/ɪ/", k: "v" }, { t: "tt", s: "/t/", k: "d" }, { t: "y", s: "/i/", k: "v" }],
          tip: "辅音+y 结尾，变 y 为 i 加 er/est：prettier / prettiest！",
          exampleEn: "This dress is prettier than that one.", exampleZh: "这条连衣裙比那条更漂亮。"
        },
        {
          id: "nw-107-smaller", en: "smaller", pos: "adj.", zh: "更小的（small 的比较级）", ipa: "/ˈsmɔːlə/", icon: "dress",
          chunks: [{ t: "sm", s: "/sm/", k: "d" }, { t: "all", s: "/ɔːl/", k: "v" }, { t: "er", s: "/ə/", k: "s" }],
          tip: "small → smaller → smallest，比较级后面常跟 than（比）！",
          exampleEn: "It's smaller than the blue one.", exampleZh: "它比那条蓝色的还要小。"
        },
        {
          id: "nw-107-larger", en: "larger", pos: "adj.", zh: "更大的（large 的比较级）", ipa: "/ˈlɑːdʒə/", icon: "shop",
          chunks: [{ t: "l", s: "/l/", k: "c" }, { t: "ar", s: "/ɑː/", k: "v" }, { t: "g", s: "/dʒ/", k: "c" }, { t: "er", s: "/ə/", k: "s" }],
          tip: "以不发音 e 结尾直接加 r/st：large → larger → largest！",
          exampleEn: "Have you got a larger dress in blue?", exampleZh: "你们有更大一号的蓝色连衣裙吗？"
        },
        {
          id: "nw-107-fashion", en: "fashion", pos: "n.", zh: "流行，时尚，风尚", ipa: "/ˈfæʃn/", icon: "dress",
          chunks: [{ t: "fa", s: "/fæ/", k: "v" }, { t: "sh", s: "/ʃ/", k: "d" }, { t: "ion", s: "/ən/", k: "s" }],
          tip: "in fashion = 正在流行；out of fashion = 过时了！",
          exampleEn: "Short skirts are in fashion now.", exampleZh: "短裙现在很流行。"
        },
        {
          id: "nw-107-size", en: "size", pos: "n.", zh: "尺码，尺寸，大小", ipa: "/saɪz/", icon: "shirt",
          chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ze", s: "/z/", k: "s" }],
          tip: "买衣服必问：What size do you wear? / It must be my size.",
          exampleEn: "I want a dress like that one, but it must be my size.", exampleZh: "我想要一条像那样的连衣裙，但必须是我的尺码。"
        }
      ],
      dialogue: [
        {
          speaker: "女顾客", avatar: "alex", side: "left",
          en: "I like the colour very much. It's a lovely dress, but it's too small for me.", zh: "我非常喜欢这个颜色。裙子很漂亮，但对我来说太小了。",
          xray: [
            { en: "It's a lovely dress,", zh: "它是一条可爱的裙子", color: "green" },
            { en: "but", zh: "但是", color: "yellow" },
            { en: "it's too small for me.", zh: "它对我来说太小了", color: "orange" }
          ],
          grammar: {
            point: "转折连词 but & too + adj. + for sb.",
            rule: "语法详解：购物时礼貌拒绝常用“先夸后转折”：I like..., but it's too small/big for me.",
            pattern: "The shoes are very nice, but they are too big for me."
          }
        },
        {
          speaker: "售货员", avatar: "villager", side: "right",
          en: "What about this one? Short skirts are in fashion now. Would you like to try it?", zh: "这条怎么样？现在流行短裙。您想试穿一下吗？",
          xray: [
            { en: "Short skirts", zh: "短裙", color: "blue" },
            { en: "are", zh: "处于", color: "red" },
            { en: "in fashion now.", zh: "正在流行", color: "purple" }
          ],
          grammar: {
            point: "代词 one 避免重复 & Would you like to do?",
            rule: "语法详解：this one 指代同类单数名词（this dress）；Would you like to try it? 是比 Do you want to 更礼貌的提议句型。",
            pattern: "Would you like to try the larger one?"
          }
        },
        {
          speaker: "女顾客", avatar: "alex", side: "left",
          en: "I'm afraid this green dress is too small for me as well. It's smaller than the blue one.", zh: "恐怕这条绿裙子对我来说也太小了。它比蓝的那条还小。",
          xray: [
            { en: "It's", zh: "它是", color: "blue" },
            { en: "smaller than", zh: "比……更小", color: "orange" },
            { en: "the blue one.", zh: "那条蓝色的", color: "green" }
          ],
          grammar: {
            point: "比较级核心句型：A + be + 形容词-er + than + B",
            rule: "语法详解：两者比较用“比较级 + than”。单音节词 small 直接加 -er 变 smaller；注意比较对象要对等（It 对比 the blue one）。",
            pattern: "My bag is heavier than yours."
          }
        },
        {
          speaker: "女顾客", avatar: "alex", side: "left",
          en: "Have you got a larger one? This is the smallest dress in the shop!", zh: "你们有更大一号的吗？这简直是店里最小的一条裙子了！",
          xray: [
            { en: "This is", zh: "这是", color: "blue" },
            { en: "the smallest dress", zh: "最小的裙子", color: "yellow" },
            { en: "in the shop!", zh: "在店里", color: "purple" }
          ],
          grammar: {
            point: "最高级核心句型：the + 形容词-est + 范围（in / of）",
            rule: "语法详解：三者及以上比较用最高级，前面必须戴上定冠词 the（the smallest），后面常用 in the shop / in our class 表示比较范围。",
            pattern: "He is the tallest boy in our class."
          }
        }
      ],
      hinge: {
        title: "三级升级卡扣：原级 small → 比较级 smaller → 最高级 the smallest",
        explain: "两件东西比大小加 -er 配 than，全店最小加 the 和 -est！",
        stateA: {
          label: "两者比较（-er + than）",
          bricks: [
            { en: "The green dress is", zh: "这条绿裙子", color: "blue" },
            { en: "smaller than", zh: "比……更小", color: "orange" },
            { en: "the blue one.", zh: "那条蓝色的", color: "green" }
          ],
          full: "The green dress is smaller than the blue one."
        },
        stateB: {
          label: "全店最高级（the + -est）",
          bricks: [
            { en: "This is", zh: "这是", color: "blue" },
            { en: "the smallest dress", zh: "最小的裙子", color: "yellow" },
            { en: "in the shop.", zh: "在店里", color: "purple" }
          ],
          full: "This is the smallest dress in the shop."
        },
        makePrompt: {
          goal: "用「-er than」或「the -est in ...」比较两件物品或全班/全店之最！",
          placeholder: "例如：This dress is prettier than that one.",
          keywords: ["smaller", "larger", "prettier", "smallest", "largest", "than", "the"],
          slots: [
            { label: "选物品", options: ["This green dress is", "That blue coat is", "My schoolbag is", "This room is"] },
            { label: "选比较级或最高级", options: ["smaller than the blue one.", "larger than that one.", "prettier than mine.", "the largest one in the shop."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-107-1", zh: "它比那条蓝色的还要小。", en: "It is smaller than the blue one.",
          tip: "两者比较用 比较级 + than，the blue one 指代 the blue dress！",
          bricks: [
            { en: "It is", zh: "它是", color: "blue", role: "主系" },
            { en: "smaller", zh: "更小的", color: "orange", role: "比较级" },
            { en: "than", zh: "比", color: "yellow", role: "比较连词" },
            { en: "the blue one.", zh: "那条蓝色的", color: "green", role: "比较对象" }
          ]
        },
        {
          id: "s-nce-107-2", zh: "这条连衣裙比那条更漂亮。", en: "This dress is prettier than that one.",
          tip: "辅音+y 结尾的 pretty，变 y 为 i 再加 er：prettier！",
          bricks: [
            { en: "This dress", zh: "这条裙子", color: "blue", role: "主语" },
            { en: "is", zh: "是", color: "red", role: "系动词" },
            { en: "prettier than", zh: "比……更漂亮", color: "orange", role: "比较级" },
            { en: "that one.", zh: "那一条", color: "green", role: "比较对象" }
          ]
        },
        {
          id: "s-nce-107-3", zh: "这是店里最大的一条裙子。", en: "This is the largest dress in the shop.",
          tip: "最高级前必须加 the，后接范围 in the shop！",
          bricks: [
            { en: "This is", zh: "这是", color: "blue", role: "主系" },
            { en: "the largest", zh: "最大的", color: "yellow", role: "最高级" },
            { en: "dress", zh: "裙子", color: "green", role: "名词" },
            { en: "in the shop.", zh: "在店里", color: "purple", role: "范围" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 109-110: A good idea
    // =========================================================================
    {
      id: "nce-109",
      stage: 5,
      code: "Lesson 109-110",
      title: "A good idea 好主意",
      grammarTitle: "多音节比较级 more / most 与 数量比较 less / fewer",
      pepBridge: "联动新PEP五上 Unit 3 What would you like?（饮食与数量表达）",
      sceneDesc: "夏洛特和简在厨房煮咖啡聊天，讨论放多少牛奶、多少糖，以及少吃甜食和少抽烟的好建议……",
      teacherSummary: "《新概念1》语法详解 · Lesson 109-110 核心目标：① 掌握少数量词的精准区分：a little / less / least 修饰不可数名词（sugar / milk / coffee），a few / fewer / fewest 修饰可数名词复数（biscuits / cigarettes）；② 掌握多音节形容词用 more / the most 构成比较级和最高级（more difficult / the most delicious）；③ 掌握提建议句型 Shall I ...? 与 That's a good idea.",
      words: [
        {
          id: "nw-109-idea", en: "idea", pos: "n.", zh: "主意，想法，念头", ipa: "/aɪˈdɪə/", icon: "light",
          chunks: [{ t: "i", s: "/aɪ/", k: "v" }, { t: "d", s: "/d/", k: "c" }, { t: "ea", s: "/ɪə/", k: "v" }],
          tip: "That's a good idea! = 好主意！赞同别人提议最地道的一句话！",
          exampleEn: "Shall I make some coffee? — That's a good idea!", exampleZh: "我煮点咖啡好吗？——好主意！"
        },
        {
          id: "nw-109-alittle", en: "a little", pos: "det./pron.", zh: "少许，一点儿（修饰不可数名词）", ipa: "/ə ˈlɪtl/", icon: "bowl",
          chunks: [{ t: "a", s: "/ə/", k: "v" }, { t: "li", s: "/lɪ/", k: "v" }, { t: "ttle", s: "/tl/", k: "s" }],
          tip: "a little 修饰不可数名词（milk / sugar / water），表示“有一点儿”！",
          exampleEn: "Do you want any milk? — Just a little, please.", exampleZh: "你要牛奶吗？——只要一点儿，谢谢。"
        },
        {
          id: "nw-109-teaspoonful", en: "teaspoonful", pos: "n.", zh: "一满茶匙（的量）", ipa: "/ˈtiːspuːnfʊl/", icon: "spoon",
          chunks: [{ t: "tea", s: "/tiː/", k: "v" }, { t: "spoon", s: "/spuːn/", k: "v" }, { t: "ful", s: "/fʊl/", k: "s" }],
          tip: "tea + spoon + ful 合成词！复数直接加 s：two teaspoonfuls。",
          exampleEn: "One and a half teaspoonfuls of sugar, please.", exampleZh: "请放一茶匙半的糖。"
        },
        {
          id: "nw-109-less", en: "less", pos: "det./adv.", zh: "较少的，更少的（little 的比较级）", ipa: "/les/", icon: "spoon",
          chunks: [{ t: "l", s: "/l/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "ss", s: "/s/", k: "d" }],
          tip: "little → less → least，只修饰不可数名词（less sugar / less money）！",
          exampleEn: "No, less than that. Just one teaspoonful.", exampleZh: "不，比那个再少点。一茶匙就行。"
        },
        {
          id: "nw-109-afew", en: "a few", pos: "det./pron.", zh: "几个，一些（修饰可数名词复数）", ipa: "/ə fjuː/", icon: "candy",
          chunks: [{ t: "a", s: "/ə/", k: "v" }, { t: "f", s: "/f/", k: "c" }, { t: "ew", s: "/juː/", k: "v" }],
          tip: "few → fewer → fewest，只修饰可数名词复数（fewer biscuits）！",
          exampleEn: "Eat a few biscuits instead.", exampleZh: "吃几块饼干代替吧。"
        },
        {
          id: "nw-109-pity", en: "pity", pos: "n.", zh: "令人遗憾的事，可惜，怜悯", ipa: "/ˈpɪti/", icon: "speech",
          chunks: [{ t: "pi", s: "/pɪ/", k: "v" }, { t: "t", s: "/t/", k: "c" }, { t: "y", s: "/i/", k: "v" }],
          tip: "What a pity! = 真可惜！太遗憾了！感叹句高频表达！",
          exampleEn: "What a pity! There isn't any milk left.", exampleZh: "真可惜！一点牛奶也没剩了。"
        },
        {
          id: "nw-109-instead", en: "instead", pos: "adv.", zh: "代替，反而，顶替", ipa: "/ɪnˈsted/", icon: "kitchen",
          chunks: [{ t: "in", s: "/ɪn/", k: "c" }, { t: "st", s: "/st/", k: "d" }, { t: "ea", s: "/e/", k: "v" }, { t: "d", s: "/d/", k: "c" }],
          tip: "instead 单独放句末（have tea instead），后接名词要加 of（instead of coffee）！",
          exampleEn: "I'll have a cup of tea instead.", exampleZh: "我改喝一杯茶吧。"
        },
        {
          id: "nw-109-advice", en: "advice", pos: "n.", zh: "建议，忠告，劝告（不可数）", ipa: "/ədˈvaɪs/", icon: "speech",
          chunks: [{ t: "ad", s: "/əd/", k: "c" }, { t: "v", s: "/v/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ce", s: "/s/", k: "s" }],
          tip: "超级易错点：advice 是不可数名词！不能说 an advice，要说 a piece of advice！",
          exampleEn: "That's very good advice!", exampleZh: "那是非常好的建议！"
        },
        {
          id: "nw-109-more", en: "more", pos: "det./adv.", zh: "更多的，更（many/much 比较级）", ipa: "/mɔː/", icon: "dinner",
          chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "ore", s: "/ɔː/", k: "v" }],
          tip: "既是 many/much 的比较级，也是多音节形容词比较级的前缀（more interesting）！",
          exampleEn: "This book is more interesting than that one.", exampleZh: "这本书比那本更有趣。"
        }
      ],
      dialogue: [
        {
          speaker: "夏洛特", avatar: "alex", side: "left",
          en: "Shall I make some coffee, Jane?", zh: "简，我煮点咖啡好吗？",
          xray: [
            { en: "Shall I", zh: "我……好吗", color: "yellow" },
            { en: "make", zh: "煮，做", color: "red" },
            { en: "some coffee?", zh: "一些咖啡", color: "green" }
          ],
          grammar: {
            point: "主动提议句型：Shall I / we + 动词原形?",
            rule: "语法详解：Shall I ...? 用于第一人称征求对方意见（“我做……好吗？”）；期待肯定回答时，疑问句中也用 some 而不用 any。",
            pattern: "Shall I open the window?"
          }
        },
        {
          speaker: "简", avatar: "villager", side: "right",
          en: "That's a good idea, Charlotte. Just a little milk and less sugar, please.", zh: "好主意，夏洛特。只要一点点牛奶和更少的糖，谢谢。",
          xray: [
            { en: "Just a little milk", zh: "只要一点儿牛奶", color: "green" },
            { en: "and", zh: "和", color: "yellow" },
            { en: "less sugar,", zh: "更少的糖", color: "orange" }
          ],
          grammar: {
            point: "不可数名词搭配 a little & less",
            rule: "语法详解：milk 和 sugar 都是不可数名词，表示“少一点”用 a little，“更少”用 less（绝对不能用 a few 或 fewer）。",
            pattern: "I have less homework today than yesterday."
          }
        },
        {
          speaker: "夏洛特", avatar: "alex", side: "left",
          en: "I eat fewer sweets now, and I drink more water instead.", zh: "我现在吃更少的糖果了，改喝更多的水。",
          xray: [
            { en: "I eat", zh: "我吃", color: "blue" },
            { en: "fewer sweets", zh: "更少的糖果", color: "orange" },
            { en: "and drink more water instead.", zh: "改喝更多的水", color: "green" }
          ],
          grammar: {
            point: "可数复数用 fewer，可数/不可数“更多”都用 more",
            rule: "语法详解：fewer 专管可数名词复数（fewer sweets / fewer books），less 专管不可数名词（less sugar），而 more 两者通吃！",
            pattern: "There are fewer people in the park today."
          }
        },
        {
          speaker: "简", avatar: "villager", side: "right",
          en: "That's the most useful advice! Making tea is more relaxing than working.", zh: "那是最有用的建议！泡茶比工作更让人放松。",
          xray: [
            { en: "That's", zh: "那是", color: "blue" },
            { en: "the most useful", zh: "最有用的", color: "yellow" },
            { en: "advice!", zh: "建议", color: "green" }
          ],
          grammar: {
            point: "多音节形容词比较级 more + adj. / 最高级 the most + adj.",
            rule: "语法详解：大多数双音节和多音节形容词（useful / relaxing / difficult / interesting）不能加 -er/-est，而是在前面加 more 或 the most。",
            pattern: "English is more interesting than Maths."
          }
        }
      ],
      hinge: {
        title: "可数 vs 不可数“更少”分拣器：less + 不可数 ⇄ fewer + 可数复数",
        explain: "数不清的（糖/水/钱）配 less，数得清的（饼干/书/人）配 fewer！",
        stateA: {
          label: "不可数名词用 less",
          bricks: [
            { en: "I want", zh: "我想要", color: "blue" },
            { en: "less", zh: "更少的", color: "orange" },
            { en: "sugar", zh: "糖（不可数）", color: "green" },
            { en: "in my coffee.", zh: "在咖啡里", color: "purple" }
          ],
          full: "I want less sugar in my coffee."
        },
        stateB: {
          label: "可数复数用 fewer",
          bricks: [
            { en: "I eat", zh: "我吃", color: "blue" },
            { en: "fewer", zh: "更少的", color: "yellow" },
            { en: "sweets", zh: "糖果（可数复数）", color: "green" },
            { en: "now.", zh: "现在", color: "purple" }
          ],
          full: "I eat fewer sweets now."
        },
        makePrompt: {
          goal: "用「less / fewer / more / the most」造一个比较句！",
          placeholder: "例如：I drink less coffee and eat fewer sweets now.",
          keywords: ["less", "fewer", "more", "most"],
          slots: [
            { label: "选开头", options: ["I want", "She has", "This book is", "That is"] },
            { label: "选比较结构", options: ["less sugar in my tea.", "fewer mistakes than before.", "more interesting than that one.", "the most useful advice."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-109-1", zh: "我只要一点点牛奶和更少的糖。", en: "I want just a little milk and less sugar.",
          tip: "milk 和 sugar 都是不可数名词，用 a little 和 less！",
          bricks: [
            { en: "I want", zh: "我想要", color: "blue", role: "主谓" },
            { en: "just a little milk", zh: "只要一点牛奶", color: "green", role: "不可数数量" },
            { en: "and", zh: "和", color: "yellow", role: "连词" },
            { en: "less sugar.", zh: "更少的糖", color: "orange", role: "比较级" }
          ]
        },
        {
          id: "s-nce-109-2", zh: "我现在吃更少的糖果了。", en: "I eat fewer sweets now.",
          tip: "sweets 是可数名词复数，“更少”必须用 fewer！",
          bricks: [
            { en: "I eat", zh: "我吃", color: "blue", role: "主谓" },
            { en: "fewer", zh: "更少的", color: "orange", role: "可数比较级" },
            { en: "sweets", zh: "糖果", color: "green", role: "复数名词" },
            { en: "now.", zh: "现在", color: "purple", role: "时间" }
          ]
        },
        {
          id: "s-nce-109-3", zh: "这本故事书比那本更有趣。", en: "This storybook is more interesting than that one.",
          tip: "多音节词 interesting 的比较级在前面加 more！",
          bricks: [
            { en: "This storybook", zh: "这本故事书", color: "blue", role: "主语" },
            { en: "is", zh: "是", color: "red", role: "系动词" },
            { en: "more interesting", zh: "更有趣的", color: "orange", role: "多音节比较级" },
            { en: "than that one.", zh: "比那一本", color: "green", role: "比较对象" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 111-112: The most expensive model
    // =========================================================================
    {
      id: "nce-111",
      stage: 5,
      code: "Lesson 111-112",
      title: "The most expensive model 最昂贵的型号",
      grammarTitle: "同级比较 as ... as / not as ... as 与 多音节最高级",
      pepBridge: "联动新PEP四下 Unit 6 Shopping（价格比较与购物对话）",
      sceneDesc: "弗里斯夫妇在电器店看电视机，最贵的型号买不起，便宜一点的又不如贵的好，店员提议分期付款……",
      teacherSummary: "《新概念1》语法详解 · Lesson 111-112 核心目标：① 掌握同级比较结构 as + 形容词/副词原级 + as（和……一样……），及其否定式 not as/so + 原级 + as（不如……）；② 复习多音节形容词的最高级（the most expensive）和降级比较（less expensive than）；③ 掌握价格与购买力表达 cost / afford / on instalments。",
      words: [
        {
          id: "nw-111-model", en: "model", pos: "n.", zh: "型号，式样；模型，模特", ipa: "/ˈmɒdl/", icon: "computer",
          chunks: [{ t: "mo", s: "/mɒ/", k: "v" }, { t: "del", s: "/dl/", k: "s" }],
          tip: "买电器或车时指“型号”，玩乐高时指“模型”！",
          exampleEn: "It's the most expensive model in the shop.", exampleZh: "它是店里最昂贵的型号。"
        },
        {
          id: "nw-111-afford", en: "afford", pos: "v.", zh: "买得起，负担得起", ipa: "/əˈfɔːd/", icon: "shop",
          chunks: [{ t: "af", s: "/ə/", k: "v" }, { t: "f", s: "/f/", k: "c" }, { t: "or", s: "/ɔː/", k: "v" }, { t: "d", s: "/d/", k: "c" }],
          tip: "常与 can / can't 连用：can't afford sth. / can't afford to do sth.！",
          exampleEn: "We can't afford all that money.", exampleZh: "我们负担不起那么多钱。"
        },
        {
          id: "nw-111-deposit", en: "deposit", pos: "n./v.", zh: "预付定金，押金；存款", ipa: "/dɪˈpɒzɪt/", icon: "gift",
          chunks: [{ t: "de", s: "/dɪ/", k: "c" }, { t: "po", s: "/pɒ/", k: "v" }, { t: "sit", s: "/zɪt/", k: "s" }],
          tip: "pay a deposit = 付定金！",
          exampleEn: "You can pay a deposit of thirty pounds.", exampleZh: "您可以先付三十英镑的定金。"
        },
        {
          id: "nw-111-instalment", en: "instalment", pos: "n.", zh: "分期付款（的一期）", ipa: "/ɪnˈstɔːlmənt/", icon: "office",
          chunks: [{ t: "in", s: "/ɪn/", k: "c" }, { t: "stal", s: "/stɔːl/", k: "v" }, { t: "ment", s: "/mənt/", k: "s" }],
          tip: "buy sth. on instalments = 分期付款买某物！",
          exampleEn: "You can buy this television on instalments.", exampleZh: "您可以分期付款买这台电视机。"
        },
        {
          id: "nw-111-price", en: "price", pos: "n.", zh: "价格，价钱，代价", ipa: "/praɪs/", icon: "shop",
          chunks: [{ t: "pr", s: "/pr/", k: "d" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ce", s: "/s/", k: "s" }],
          tip: "形容价格高用 high、低用 low（不说 expensive price）！",
          exampleEn: "Do you like the price of this model?", exampleZh: "你觉得这个型号的价格合适吗？"
        },
        {
          id: "nw-111-millionaire", en: "millionaire", pos: "n.", zh: "百万富翁，大富豪", ipa: "/ˌmɪljəˈneə/", icon: "gift",
          chunks: [{ t: "mil", s: "/mɪl/", k: "c" }, { t: "lion", s: "/jə/", k: "c" }, { t: "aire", s: "/neə/", k: "v" }],
          tip: "million（一百万）+ aire = 百万富翁！",
          exampleEn: "I always like the best, but I'm not a millionaire!", exampleZh: "我总是喜欢最好的，但我可不是百万富翁！"
        },
        {
          id: "nw-111-expensive", en: "expensive", pos: "adj.", zh: "昂贵的，花钱多的", ipa: "/ɪkˈspensɪv/", icon: "shop",
          chunks: [{ t: "ex", s: "/ɪk/", k: "c" }, { t: "pen", s: "/spen/", k: "v" }, { t: "sive", s: "/sɪv/", k: "s" }],
          tip: "三音节形容词，比较级 more/less expensive，最高级 the most expensive！",
          exampleEn: "This model is less expensive than that one.", exampleZh: "这个型号比那个便宜些。"
        },
        {
          id: "nw-111-cheap", en: "cheap", pos: "adj.", zh: "便宜的，廉价的", ipa: "/tʃiːp/", icon: "shop",
          chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "ea", s: "/iː/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
          tip: "expensive 的反义词，单音节词比较级直接加 er：cheaper！",
          exampleEn: "This watch is as cheap as that one.", exampleZh: "这块手表和那块一样便宜。"
        },
        {
          id: "nw-111-worth", en: "worth", pos: "adj./n.", zh: "值……钱的，值得的；价值", ipa: "/wɜːθ/", icon: "gift",
          chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "or", s: "/ɜː/", k: "v" }, { t: "th", s: "/θ/", k: "d" }],
          tip: "be worth + 钱/名词/doing 表示“值多少钱/值得做”！",
          exampleEn: "It's expensive, but it's worth every penny.", exampleZh: "它很贵，但每一分钱都花得值。"
        }
      ],
      dialogue: [
        {
          speaker: "弗里斯先生", avatar: "steve", side: "left",
          en: "I like this television very much. How much does it cost?", zh: "我非常喜欢这台电视机。它多少钱？",
          xray: [
            { en: "How much", zh: "多少钱", color: "yellow" },
            { en: "does it cost?", zh: "它花费", color: "red" }
          ],
          grammar: {
            point: "物品作主语问价钱：How much does it cost?",
            rule: "语法详解：cost 的主语必须是“物”（It costs 500 pounds.），不能用人作主语；询问价格除了 How much is it? 还可以用 How much does it cost?",
            pattern: "How much does this computer cost?"
          }
        },
        {
          speaker: "售货员", avatar: "villager", side: "right",
          en: "It's the most expensive model in the shop. It costs five hundred pounds.", zh: "这是店里最贵的型号，售价五百英镑。",
          xray: [
            { en: "It's", zh: "它是", color: "blue" },
            { en: "the most expensive model", zh: "最贵的型号", color: "yellow" },
            { en: "in the shop.", zh: "在店里", color: "purple" }
          ],
          grammar: {
            point: "多音节形容词最高级：the most + adj.",
            rule: "语法详解：expensive 是多音节词，最高级为 the most expensive，前面必须加 the，后接范围 in the shop。",
            pattern: "This is the most popular computer in the shop."
          }
        },
        {
          speaker: "弗里斯太太", avatar: "alex", side: "left",
          en: "That's too expensive for us. We can't afford all that money.", zh: "那对我们来说太贵了。我们出不起那么多钱。",
          xray: [
            { en: "We", zh: "我们", color: "blue" },
            { en: "can't afford", zh: "买不起", color: "orange" },
            { en: "all that money.", zh: "那么多钱", color: "green" }
          ],
          grammar: {
            point: "can't afford sth.（买不起/负担不起）",
            rule: "语法详解：afford 常与情态动词 can / could 的否定或疑问式连用，后接钱数、物品或 to do sth.",
            pattern: "I can't afford to buy a new car."
          }
        },
        {
          speaker: "售货员", avatar: "villager", side: "right",
          en: "This model's less expensive than that one. Of course, it's not as good as the expensive one.", zh: "这个型号比那个便宜些。当然，它不如贵的那台好。",
          xray: [
            { en: "It's", zh: "它", color: "blue" },
            { en: "not as good as", zh: "不如……一样好", color: "orange" },
            { en: "the expensive one.", zh: "那台贵的", color: "green" }
          ],
          grammar: {
            point: "同级比较否定式：not as/so + 原级 + as",
            rule: "语法详解：as ... as 中间必须放形容词/副词原级（good，不能用 better）；肯定式 as good as 表示“和……一样好”，否定式 not as good as 表示“不如……好”。",
            pattern: "This pen is not as expensive as that one."
          }
        }
      ],
      hinge: {
        title: "天平同级卡扣：as + 原级 + as（一样）⇄ not as + 原级 + as（不如）",
        explain: "两块 as 像天平两端，中间只放形容词原级（good / cheap / fast）！",
        stateA: {
          label: "一样好（肯定）",
          bricks: [
            { en: "This model is", zh: "这个型号", color: "blue" },
            { en: "as good as", zh: "和……一样好", color: "yellow" },
            { en: "the expensive one.", zh: "那个贵的", color: "green" }
          ],
          full: "This model is as good as the expensive one."
        },
        stateB: {
          label: "不如它好（否定）",
          bricks: [
            { en: "This model is", zh: "这个型号", color: "blue" },
            { en: "not as good as", zh: "不如……好", color: "orange" },
            { en: "the expensive one.", zh: "那个贵的", color: "green" }
          ],
          full: "This model is not as good as the expensive one."
        },
        makePrompt: {
          goal: "用「as ... as」或「not as ... as」或「the most ...」造一个比较句！",
          placeholder: "例如：This model is not as expensive as that one.",
          keywords: ["as", "most", "less", "expensive", "good"],
          slots: [
            { label: "选物品", options: ["This model is", "My computer is", "That watch is", "This TV is"] },
            { label: "选比较结构", options: ["not as good as the expensive one.", "as cheap as that one.", "less expensive than that one.", "the most expensive one in the shop."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-111-1", zh: "它是店里最昂贵的型号。", en: "It is the most expensive model in the shop.",
          tip: "多音节词 expensive 的最高级用 the most expensive！",
          bricks: [
            { en: "It is", zh: "它是", color: "blue", role: "主系" },
            { en: "the most expensive", zh: "最昂贵的", color: "yellow", role: "多音节最高级" },
            { en: "model", zh: "型号", color: "green", role: "名词" },
            { en: "in the shop.", zh: "在店里", color: "purple", role: "范围" }
          ]
        },
        {
          id: "s-nce-111-2", zh: "它不如那台贵的型号好。", en: "It is not as good as the expensive one.",
          tip: "not as + 原级 + as 表示“不如……”，中间必须用原级 good！",
          bricks: [
            { en: "It is", zh: "它是", color: "blue", role: "主系" },
            { en: "not as good as", zh: "不如……好", color: "orange", role: "同级否定" },
            { en: "the expensive one.", zh: "那台贵的", color: "green", role: "比较对象" }
          ]
        },
        {
          id: "s-nce-111-3", zh: "这个型号比那个便宜一些。", en: "This model is less expensive than that one.",
          tip: "less + 多音节形容词 + than 表示“不如……贵 / 更不……”！",
          bricks: [
            { en: "This model", zh: "这个型号", color: "blue", role: "主语" },
            { en: "is", zh: "是", color: "red", role: "系动词" },
            { en: "less expensive", zh: "没那么贵的", color: "orange", role: "降级比较" },
            { en: "than that one.", zh: "比那一个", color: "green", role: "比较对象" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 113-114: Small change
    // =========================================================================
    {
      id: "nce-113",
      stage: 5,
      code: "Lesson 113-114",
      title: "Small change 零钱",
      grammarTitle: "倒装附和句 So do I / Neither do I（我也一样 / 我也没有）",
      pepBridge: "联动新PEP六上 Unit 2 Ways to go to school（乘公交车情景）",
      sceneDesc: "在去特拉法加广场的公交车上，一位乘客递出一张十镑大钞，结果售票员和满车乘客都没零钱……",
      teacherSummary: "《新概念1》语法详解 · Lesson 113-114 核心目标：① 掌握肯定倒装附和句 So + 助动词/be/情态动词 + 主语（某人也一样）；② 掌握否定倒装附和句 Neither + 助动词/be/情态动词 + 主语（某人也不）；③ 掌握否定句中的“也”用 either，以及 none（一点也没有）与 no + 名词的用法。",
      words: [
        {
          id: "nw-113-conductor", en: "conductor", pos: "n.", zh: "售票员；乐队指挥；导体", ipa: "/kənˈdʌktə/", icon: "busstop",
          chunks: [{ t: "con", s: "/kən/", k: "c" }, { t: "du", s: "/dʌ/", k: "v" }, { t: "ct", s: "/kt/", k: "d" }, { t: "or", s: "/ə/", k: "s" }],
          tip: "公交车上卖票的是 conductor，开车的是 driver！",
          exampleEn: "The conductor asked the passengers for small change.", exampleZh: "售票员问乘客们有没有零钱。"
        },
        {
          id: "nw-113-fare", en: "fare", pos: "n.", zh: "车费，车票，船费", ipa: "/feə/", icon: "ticket",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "are", s: "/eə/", k: "v" }],
          tip: "Fares, please! 是英国公交车售票员的经典台词“请买票！”",
          exampleEn: "Fares, please! Trafalgar Square, please.", exampleZh: "请买票！——请买一张去特拉法加广场的票。"
        },
        {
          id: "nw-113-change", en: "change", pos: "v./n.", zh: "兑换（钱），改变；零钱", ipa: "/tʃeɪndʒ/", icon: "gift",
          chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "nge", s: "/ndʒ/", k: "s" }],
          tip: "small change = 零钱（不可数），change a ten-pound note = 找开十镑钞票！",
          exampleEn: "I'm sorry, sir. I can't change a ten-pound note.", exampleZh: "对不起，先生。我找不开十英镑的钞票。"
        },
        {
          id: "nw-113-note", en: "note", pos: "n./v.", zh: "纸币，钞票；笔记，便条", ipa: "/nəʊt/", icon: "notebook",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "o", s: "/əʊ/", k: "v" }, { t: "te", s: "/t/", k: "s" }],
          tip: "英国人称纸币为 note（a ten-pound note），硬币为 coin！",
          exampleEn: "He only had a ten-pound note in his pocket.", exampleZh: "他口袋里只有一张十英镑的纸币。"
        },
        {
          id: "nw-113-passenger", en: "passenger", pos: "n.", zh: "乘客，旅客", ipa: "/ˈpæsɪndʒə/", icon: "busstop",
          chunks: [{ t: "pa", s: "/pæ/", k: "v" }, { t: "ss", s: "/s/", k: "d" }, { t: "en", s: "/ɪn/", k: "v" }, { t: "ger", s: "/dʒə/", k: "s" }],
          tip: "坐公交、火车、飞机的人都叫 passenger！",
          exampleEn: "I'll ask some of the passengers.", exampleZh: "我去问问其他乘客。"
        },
        {
          id: "nw-113-none", en: "none", pos: "pron.", zh: "没有任何东西，全无，一个也没有", ipa: "/nʌn/", icon: "speech",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "o", s: "/ʌ/", k: "v" }, { t: "ne", s: "/n/", k: "s" }],
          tip: "none 单独使用不接名词，相当于 no + 前文提到的名词！",
          exampleEn: "I'm sorry. I've got none.", exampleZh: "对不起，我一点零钱也没有。"
        },
        {
          id: "nw-113-neither", en: "neither", pos: "adv./pron.", zh: "也不；两者都不", ipa: "/ˈnaɪðə/", icon: "speech",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "ei", s: "/aɪ/", k: "v" }, { t: "th", s: "/ð/", k: "d" }, { t: "er", s: "/ə/", k: "s" }],
          tip: "别人说否定句，你也一样时，用 Neither + 助动词 + I！",
          exampleEn: "I haven't got any small change. — Neither have I!", exampleZh: "我没零钱。——我也没有！"
        },
        {
          id: "nw-113-getoff", en: "get off", pos: "v.phr.", zh: "下（车、船、飞机）", ipa: "/ɡet ɒf/", icon: "busstop",
          chunks: [{ t: "g", s: "/ɡ/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "t", s: "/t/", k: "c" }, { t: "off", s: "/ɒf/", k: "v" }],
          tip: "上公交车是 get on，下公交车是 get off！",
          exampleEn: "You must get off the bus at the next stop.", exampleZh: "你必须在下一站下车。"
        },
        {
          id: "nw-113-tramp", en: "tramp", pos: "n.", zh: "流浪汉，乞丐", ipa: "/træmp/", icon: "coat",
          chunks: [{ t: "tr", s: "/tr/", k: "d" }, { t: "a", s: "/æ/", k: "v" }, { t: "mp", s: "/mp/", k: "d" }],
          tip: "课文最后两乘客笑着说：“我们俩又不是百万富翁！”",
          exampleEn: "Even the two passengers are not millionaires or tramps.", exampleZh: "那两位乘客既不是百万富翁，也不是流浪汉。"
        }
      ],
      dialogue: [
        {
          speaker: "售票员", avatar: "villager", side: "left",
          en: "I'm sorry, sir. I can't change a ten-pound note. Haven't you got any small change?", zh: "对不起，先生。我找不开十英镑的钞票。您没有零钱吗？",
          xray: [
            { en: "I can't change", zh: "我找不开", color: "orange" },
            { en: "a ten-pound note.", zh: "一张十镑钞票", color: "green" }
          ],
          grammar: {
            point: "复合形容词 ten-pound（连字符后名词用单数）",
            rule: "语法详解：用连字符把数词和名词连起来作定语时，名词必须用单数形式：a ten-pound note（不能说 ten-pounds note）。",
            pattern: "She is an eight-year-old girl."
          }
        },
        {
          speaker: "乘客甲", avatar: "steve", side: "right",
          en: "I've got no small change, I'm afraid. I can't get off here!", zh: "恐怕我一点零钱也没有。我不能在这儿下车！",
          xray: [
            { en: "I've got", zh: "我有", color: "blue" },
            { en: "no small change,", zh: "没有零钱", color: "orange" }
          ],
          grammar: {
            point: "have got no + 名词 = haven't got any + 名词",
            rule: "语法详解：I've got no small change 等同于 I haven't got any small change；no 相当于 not any。",
            pattern: "I have no time. = I don't have any time."
          }
        },
        {
          speaker: "乘客乙", avatar: "alex", side: "left",
          en: "I'm sorry. I've got none. I haven't got any either.", zh: "对不起，我一点也没有。我也没有零钱。",
          xray: [
            { en: "I haven't got", zh: "我没有", color: "orange" },
            { en: "any", zh: "任何（零钱）", color: "green" },
            { en: "either.", zh: "也（否定句）", color: "yellow" }
          ],
          grammar: {
            point: "否定句中的“也”用 either（不用 too）",
            rule: "语法详解：肯定句末尾“也”用 too / as well，否定句末尾“也”必须用 either（如 I can't swim either.）。",
            pattern: "He doesn't like coffee, and I don't like it either."
          }
        },
        {
          speaker: "乘客甲", avatar: "steve", side: "right",
          en: "Neither have I! I'm not a millionaire! — Neither am I! So I must stay on the bus.", zh: "我也没有！我又不是百万富翁！——我也不是！",
          xray: [
            { en: "Neither", zh: "也不", color: "yellow" },
            { en: "have", zh: "助动词", color: "red" },
            { en: "I!", zh: "我", color: "blue" }
          ],
          grammar: {
            point: "倒装附和句：So / Neither + 助动词/be/情态动词 + 主语",
            rule: "语法详解：附和肯定句用 So + 助/be/情 + 主语（I like tea. — So do I.）；附和否定句用 Neither + 助/be/情 + 主语（I haven't got any. — Neither have I.）。助动词必须与上句一致！",
            pattern: "I went to London yesterday. — So did I!"
          }
        }
      ],
      hinge: {
        title: "倒装附和卡扣：肯定用 So + 助 + I ⇄ 否定用 Neither + 助 + I",
        explain: "想说“我也一样/我也不”，把 So 或 Neither 放最前面，助动词和 I 交换位置！",
        stateA: {
          label: "附和肯定句（So）",
          bricks: [
            { en: "So", zh: "也一样", color: "yellow" },
            { en: "do", zh: "助动词", color: "red" },
            { en: "I!", zh: "我", color: "blue" }
          ],
          full: "So do I!"
        },
        stateB: {
          label: "附和否定句（Neither）",
          bricks: [
            { en: "Neither", zh: "也不", color: "orange" },
            { en: "have", zh: "助动词", color: "red" },
            { en: "I!", zh: "我", color: "blue" }
          ],
          full: "Neither have I!"
        },
        makePrompt: {
          goal: "用「So do/am/have/can I」或「Neither do/am/have/can I」造一个附和句！",
          placeholder: "例如：Neither have I! 或 So can I!",
          keywords: ["so", "neither", "do", "am", "have", "can", "did"],
          slots: [
            { label: "选肯定/否定", options: ["So", "Neither"] },
            { label: "选助动词与主语", options: ["do I!", "am I!", "have I!", "can I!", "did she!"] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-113-1", zh: "对不起，我找不开十英镑的钞票。", en: "I'm sorry, I can't change a ten-pound note.",
          tip: "ten-pound 有连字符作定语，pound 用单数！",
          bricks: [
            { en: "I'm sorry,", zh: "对不起", color: "yellow", role: "礼貌语" },
            { en: "I can't change", zh: "我找不开", color: "orange", role: "否定谓语" },
            { en: "a ten-pound note.", zh: "一张十镑纸币", color: "green", role: "宾语" }
          ]
        },
        {
          id: "s-nce-113-2", zh: "我没有零钱。——我也没有！", en: "I haven't got any small change. Neither have I!",
          tip: "上句用 haven't 否定，下句倒装附和用 Neither have I！",
          bricks: [
            { en: "I haven't got", zh: "我没有", color: "orange", role: "否定" },
            { en: "any small change.", zh: "任何零钱", color: "green", role: "宾语" },
            { en: "Neither", zh: "也不", color: "yellow", role: "否定倒装" },
            { en: "have I!", zh: "我有", color: "red", role: "助+主" }
          ]
        },
        {
          id: "s-nce-113-3", zh: "我喜欢音乐。——我也喜欢！", en: "I like music. So do I!",
          tip: "上句是一般现在时实义动词 like，下句用 So do I 附和！",
          bricks: [
            { en: "I like music.", zh: "我喜欢音乐", color: "blue", role: "肯定上句" },
            { en: "So", zh: "也一样", color: "yellow", role: "肯定倒装" },
            { en: "do", zh: "助动词", color: "red", role: "倒装助词" },
            { en: "I!", zh: "我", color: "green", role: "主语" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 115-116: Knock, knock!
    // =========================================================================
    {
      id: "nce-115",
      stage: 5,
      code: "Lesson 115-116",
      title: "Knock, knock! 敲门！",
      grammarTitle: "复合不定代词 some- / any- / no- / every- 全家桶",
      pepBridge: "联动新PEP五上/六下（做客、派对与不定代词）",
      sceneDesc: "海伦和吉姆受邀去朋友家做客，敲前门却没人应，透过窗户也空无一人，绕到后门才发现大家都在花园里……",
      teacherSummary: "《新概念1》语法详解 · Lesson 115-116 核心目标：① 掌握四大系列复合不定代词的组合规则：some-/any-/no-/every- + one/body/thing；② 牢记复合不定代词作主语时，谓语动词一律用单数（Everything is quiet / Everyone wants...）；③ 掌握形容词修饰复合不定代词必须后置（something cold / anything interesting）。",
      words: [
        {
          id: "nw-115-anyone", en: "anyone", pos: "pron.", zh: "任何人（用于疑问/否定句）", ipa: "/ˈeniwʌn/", icon: "friendly",
          chunks: [{ t: "a", s: "/e/", k: "v" }, { t: "ny", s: "/ni/", k: "c" }, { t: "one", s: "/wʌn/", k: "v" }],
          tip: "anyone = anybody，多用于疑问句和否定句！",
          exampleEn: "Isn't there anyone at home?", exampleZh: "家里一个人也没有吗？"
        },
        {
          id: "nw-115-knock", en: "knock", pos: "v./n.", zh: "敲，打；敲门声", ipa: "/nɒk/", icon: "window",
          chunks: [{ t: "kn", s: "/n/", k: "d" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "ck", s: "/k/", k: "d" }],
          tip: "kn 组合 k 不发音！knock at/on the door = 敲门！",
          exampleEn: "I'll knock again, Helen.", exampleZh: "海伦，我再敲一次门。"
        },
        {
          id: "nw-115-everything", en: "everything", pos: "pron.", zh: "一切事物，每件事，所有东西", ipa: "/ˈevriθɪŋ/", icon: "park",
          chunks: [{ t: "ev", s: "/ev/", k: "v" }, { t: "ry", s: "/ri/", k: "c" }, { t: "th", s: "/θ/", k: "d" }, { t: "ing", s: "/ɪŋ/", k: "s" }],
          tip: "作主语时谓语永远用单数：Everything is ready!",
          exampleEn: "Everything is very quiet.", exampleZh: "一切都非常安静。"
        },
        {
          id: "nw-115-quiet", en: "quiet", pos: "adj.", zh: "宁静的，安静的，轻声的", ipa: "/ˈkwaɪət/", icon: "library",
          chunks: [{ t: "qu", s: "/kw/", k: "d" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "et", s: "/ət/", k: "s" }],
          tip: "千万别和 quite（相当）搞混：e 在 t 前面是 quiet（安静）！",
          exampleEn: "It is very quiet in the house.", exampleZh: "房子里非常安静。"
        },
        {
          id: "nw-115-impossible", en: "impossible", pos: "adj.", zh: "不可能的，办不到的", ipa: "/ɪmˈpɒsəbl/", icon: "speech",
          chunks: [{ t: "im", s: "/ɪm/", k: "c" }, { t: "po", s: "/pɒ/", k: "v" }, { t: "ssi", s: "/sə/", k: "c" }, { t: "ble", s: "/bl/", k: "s" }],
          tip: "否定前缀 im- + possible（可能的）= 不可能的！",
          exampleEn: "That's impossible. Carol and Tom invited us to lunch.", exampleZh: "那不可能。卡罗尔和汤姆邀请我们来吃午饭的。"
        },
        {
          id: "nw-115-invite", en: "invite", pos: "v.", zh: "邀请，请求", ipa: "/ɪnˈvaɪt/", icon: "gift",
          chunks: [{ t: "in", s: "/ɪn/", k: "c" }, { t: "v", s: "/v/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "te", s: "/t/", k: "s" }],
          tip: "invite sb. to + 活动/地点，或 invite sb. to do sth.！",
          exampleEn: "They invited us to lunch today.", exampleZh: "他们今天邀请我们来吃午饭。"
        },
        {
          id: "nw-115-anything", en: "anything", pos: "pron.", zh: "任何东西，任何事", ipa: "/ˈeniθɪŋ/", icon: "window",
          chunks: [{ t: "a", s: "/e/", k: "v" }, { t: "ny", s: "/ni/", k: "c" }, { t: "th", s: "/θ/", k: "d" }, { t: "ing", s: "/ɪŋ/", k: "s" }],
          tip: "疑问句、否定句里用 anything，肯定句用 something！",
          exampleEn: "Look through the window. Can you see anything?", exampleZh: "透过窗户看看。你能看见什么吗？"
        },
        {
          id: "nw-115-nothing", en: "nothing", pos: "pron.", zh: "什么也没有，无事，无物", ipa: "/ˈnʌθɪŋ/", icon: "window",
          chunks: [{ t: "no", s: "/nʌ/", k: "v" }, { t: "th", s: "/θ/", k: "d" }, { t: "ing", s: "/ɪŋ/", k: "s" }],
          tip: "nothing = not anything，本身自带否定含义，不能再加 not！",
          exampleEn: "Nothing at all.", exampleZh: "什么也看不见。"
        },
        {
          id: "nw-115-lemonade", en: "lemonade", pos: "n.", zh: "柠檬水，柠檬汽水", ipa: "/ˌleməˈneɪd/", icon: "dinner",
          chunks: [{ t: "le", s: "/le/", k: "v" }, { t: "mo", s: "/mə/", k: "c" }, { t: "na", s: "/neɪ/", k: "v" }, { t: "de", s: "/d/", k: "s" }],
          tip: "lemon（柠檬）+ ade（饮料后缀）= 柠檬水！",
          exampleEn: "Come and have something to drink. Would you like some lemonade?", exampleZh: "过来喝点什么吧。要来点柠檬水吗？"
        }
      ],
      dialogue: [
        {
          speaker: "海伦", avatar: "alex", side: "left",
          en: "Isn't there anyone at home? Look through the window. Can you see anything?", zh: "家里一个人也没有吗？透过窗户看看，你能看见什么吗？",
          xray: [
            { en: "Isn't there", zh: "难道没有", color: "orange" },
            { en: "anyone", zh: "任何人", color: "yellow" },
            { en: "at home?", zh: "在家", color: "purple" }
          ],
          grammar: {
            point: "疑问句中的复合不定代词 anyone / anything",
            rule: "语法详解：在一般疑问句、否定疑问句（Isn't there...?）和否定句中，通常用 any- 系列（anyone / anybody / anything）。",
            pattern: "Is there anything in the box?"
          }
        },
        {
          speaker: "吉姆", avatar: "steve", side: "right",
          en: "Nothing at all. Everything's very quiet. I'm sure there's no one at home.", zh: "什么也看不见。一切都很安静。我肯定家里没人。",
          xray: [
            { en: "Everything's", zh: "一切都是", color: "blue" },
            { en: "very quiet.", zh: "非常安静", color: "green" },
            { en: "There's no one", zh: "没有人", color: "orange" }
          ],
          grammar: {
            point: "复合不定代词作主语一律视为单数",
            rule: "语法详解：Everything / Everyone / No one / Nothing 虽然语义可能指“大家/一切”，但在语法上全部当单数处理，谓语动词用 is 或动词三单！",
            pattern: "Everyone is here today."
          }
        },
        {
          speaker: "海伦", avatar: "alex", side: "left",
          en: "Let's try the back door. Look! Everyone's in the garden!", zh: "咱们去试试后门吧。看！大家全在花园里呢！",
          xray: [
            { en: "Everyone's", zh: "每个人都在", color: "blue" },
            { en: "in the garden!", zh: "在花园里", color: "purple" }
          ],
          grammar: {
            point: "every- 系列：everyone / everybody / everything",
            rule: "语法详解：everyone = everybody（每个人/大家），作主语用单数动词（Everyone is... / Everybody wants...）。",
            pattern: "Everybody likes summer holidays."
          }
        },
        {
          speaker: "卡罗尔", avatar: "villager", side: "right",
          en: "Hello, Helen! Come and have something cold to drink!", zh: "嗨，海伦！快来喝点冰凉的饮料吧！",
          xray: [
            { en: "Have", zh: "喝，吃", color: "red" },
            { en: "something cold", zh: "一些冰凉的东西", color: "yellow" },
            { en: "to drink!", zh: "用来喝的", color: "green" }
          ],
          grammar: {
            point: "形容词修饰不定代词必须“靠后站”",
            rule: "语法详解：修饰 something / anything / nothing 时，形容词必须放在不定代词后面（something cold / anything new，不能说 cold something）！",
            pattern: "I want to eat something sweet."
          }
        }
      ],
      hinge: {
        title: "不定代词四宫格：some-(肯定) / any-(疑否) / no-(全无) / every-(全部)",
        explain: "根据句子的肯定、疑问、否定语气，秒换前缀积木！",
        stateA: {
          label: "疑问句用 any-",
          bricks: [
            { en: "Can you see", zh: "你能看见", color: "blue" },
            { en: "anything", zh: "任何东西", color: "yellow" },
            { en: "in the room?", zh: "在房间里", color: "purple" }
          ],
          full: "Can you see anything in the room?"
        },
        stateB: {
          label: "肯定句表否定用 no- / 全部用 every-",
          bricks: [
            { en: "There is", zh: "有", color: "red" },
            { en: "nothing", zh: "什么也没有", color: "orange" },
            { en: "here.", zh: "在这儿", color: "purple" }
          ],
          full: "There is nothing here."
        },
        makePrompt: {
          goal: "用「anyone / anything / nothing / everyone / something + adj.」造一个句子！",
          placeholder: "例如：Everyone is in the garden. 或 Have something cold to drink!",
          keywords: ["anyone", "anything", "nothing", "everyone", "everything", "something", "no one"],
          slots: [
            { label: "选不定代词开头", options: ["Everyone is", "Everything is", "There is no one", "Would you like something"] },
            { label: "选后半句", options: ["in the garden.", "very quiet.", "at home.", "cold to drink?"] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-115-1", zh: "一切都非常安静，家里没有人。", en: "Everything is very quiet. There is no one at home.",
          tip: "Everything 和 no one 作主语，be 动词全部用单数 is！",
          bricks: [
            { en: "Everything is", zh: "一切都是", color: "blue", role: "单数主系" },
            { en: "very quiet.", zh: "非常安静", color: "green", role: "表语" },
            { en: "There is no one", zh: "没有人", color: "orange", role: "否定存现" },
            { en: "at home.", zh: "在家", color: "purple", role: "地点" }
          ]
        },
        {
          id: "s-nce-115-2", zh: "看！大家全在花园里！", en: "Look! Everyone is in the garden!",
          tip: "Everyone 意为“大家”，但语法上是单数，必须配 is！",
          bricks: [
            { en: "Look!", zh: "看！", color: "yellow", role: "引起注意" },
            { en: "Everyone", zh: "大家", color: "blue", role: "单数主语" },
            { en: "is", zh: "在", color: "red", role: "单数谓语" },
            { en: "in the garden!", zh: "花园里", color: "purple", role: "地点" }
          ]
        },
        {
          id: "s-nce-115-3", zh: "过来喝点冰凉的饮料吧！", en: "Come and have something cold to drink!",
          tip: "形容词 cold 修饰不定代词 something 时必须放在后面！",
          bricks: [
            { en: "Come and have", zh: "过来喝", color: "red", role: "祈使动词" },
            { en: "something cold", zh: "冰凉的东西", color: "yellow", role: "不定代词+形" },
            { en: "to drink!", zh: "来喝", color: "green", role: "不定式" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 117-118: Tommy's breakfast
    // =========================================================================
    {
      id: "nce-117",
      stage: 5,
      code: "Lesson 117-118",
      title: "Tommy's breakfast 汤米的早餐",
      grammarTitle: "过去进行时 was/were + doing 与 when / while 时间状语从句",
      pepBridge: "联动新PEP六下 Unit 2-3（过去事件叙述与双动作背景）",
      sceneDesc: "今天早上吃早饭时，爸爸把硬币掉在了地上，小汤米捡起两枚硬币吞进了肚子里……",
      teacherSummary: "《新概念1》语法详解 · Lesson 117-118 核心目标：① 掌握过去进行时的构成（was / were + 动词-ing），表示过去某一时刻或某段时间内正在进行的动作；② 掌握过去进行时与一般过去时的黄金配合：长动作（背景）用过去进行时，突然发生的短动作（打断）用一般过去时；③ 区分 when（可接长/短动作）与 while（通常接延续性的过去进行时）。",
      words: [
        {
          id: "nw-117-diningroom", en: "dining room", pos: "n.", zh: "饭厅，餐厅", ipa: "/ˈdaɪnɪŋ ruːm/", icon: "dinner",
          chunks: [{ t: "di", s: "/daɪ/", k: "v" }, { t: "ning", s: "/nɪŋ/", k: "s" }, { t: "room", s: "/ruːm/", k: "v" }],
          tip: "dine（用餐）去 e 加 ing 变 dining，注意不是双写 n！",
          exampleEn: "My husband was going into the dining room this morning.", exampleZh: "今天早上我丈夫正走进餐厅。"
        },
        {
          id: "nw-117-coin", en: "coin", pos: "n.", zh: "硬币，金属货币", ipa: "/kɔɪn/", icon: "gift",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "oi", s: "/ɔɪ/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
          tip: "oi 组合发 /ɔɪ/，硬币是 coin，纸币是 note！",
          exampleEn: "He dropped some coins on the floor.", exampleZh: "他把一些硬币掉在了地板上。"
        },
        {
          id: "nw-117-mouth", en: "mouth", pos: "n.", zh: "嘴，口腔", ipa: "/maʊθ/", icon: "speech",
          chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "ou", s: "/aʊ/", k: "v" }, { t: "th", s: "/θ/", k: "d" }],
          tip: "ou 发 /aʊ/，th 轻咬舌尖发 /θ/！",
          exampleEn: "Tommy put both coins into his mouth.", exampleZh: "汤米把两枚硬币都放进了嘴里。"
        },
        {
          id: "nw-117-swallow", en: "swallow", pos: "v./n.", zh: "吞下，咽下；燕子", ipa: "/ˈswɒləʊ/", icon: "dinner",
          chunks: [{ t: "sw", s: "/sw/", k: "d" }, { t: "a", s: "/ɒ/", k: "v" }, { t: "ll", s: "/l/", k: "d" }, { t: "ow", s: "/əʊ/", k: "v" }],
          tip: "一词多义超有趣：动词是“吞下”，名词是“燕子”！",
          exampleEn: "Tommy had already swallowed the two coins.", exampleZh: "汤米已经把那两枚硬币吞下去了。"
        },
        {
          id: "nw-117-later", en: "later", pos: "adv./adj.", zh: "后来，以后，较晚的", ipa: "/ˈleɪtə/", icon: "watch",
          chunks: [{ t: "la", s: "/leɪ/", k: "v" }, { t: "ter", s: "/tə/", k: "s" }],
          tip: "later that morning = 那天上午晚些时候，See you later! = 回头见！",
          exampleEn: "Later that morning, my husband phoned me from the office.", exampleZh: "那天上午晚些时候，我丈夫从办公室给我打来电话。"
        },
        {
          id: "nw-117-toilet", en: "toilet", pos: "n.", zh: "厕所，盥洗室，马桶", ipa: "/ˈtɔɪlɪt/", icon: "toilet",
          chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "oi", s: "/ɔɪ/", k: "v" }, { t: "let", s: "/lɪt/", k: "s" }],
          tip: "oi 发 /ɔɪ/，go to the toilet = 去洗手间！",
          exampleEn: "Tommy has been to the toilet three times this morning.", exampleZh: "汤米今天早上已经去了三次厕所了。"
        },
        {
          id: "nw-117-housework", en: "housework", pos: "n.", zh: "家务劳动，家务事（不可数）", ipa: "/ˈhaʊswɜːk/", icon: "sweep",
          chunks: [{ t: "house", s: "/haʊs/", k: "v" }, { t: "w", s: "/w/", k: "c" }, { t: "or", s: "/ɜː/", k: "v" }, { t: "k", s: "/k/", k: "c" }],
          tip: "注意区分：homework（家庭作业）vs. housework（家务活），都是不可数名词！",
          exampleEn: "When I was doing the housework, the phone rang.", exampleZh: "我正在做家务时，电话响了。"
        },
        {
          id: "nw-117-ring", en: "ring", pos: "v./n.", zh: "（铃）响，打电话；戒指，环", ipa: "/rɪŋ/", icon: "bell",
          chunks: [{ t: "r", s: "/r/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "ng", s: "/ŋ/", k: "d" }],
          tip: "不规则变化：ring - rang - rung！",
          exampleEn: "The telephone rang while I was cooking.", exampleZh: "我做饭的时候电话响了。"
        },
        {
          id: "nw-117-drop", en: "drop", pos: "v./n.", zh: "掉下，落下；水滴", ipa: "/drɒp/", icon: "toy",
          chunks: [{ t: "dr", s: "/dr/", k: "d" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
          tip: "重读闭音节双写 p 加 ed：dropped！",
          exampleEn: "He dropped some coins on the floor.", exampleZh: "他把一些硬币掉在了地上。"
        }
      ],
      dialogue: [
        {
          speaker: "妈妈", avatar: "alex", side: "left",
          en: "When my husband was going into the dining room this morning, he dropped some coins on the floor.", zh: "今天早上我丈夫正走进餐厅时，他把一些硬币掉在了地板上。",
          xray: [
            { en: "When my husband was going", zh: "当我丈夫正走时（长动作）", color: "yellow" },
            { en: "into the dining room,", zh: "进餐厅", color: "purple" },
            { en: "he dropped some coins.", zh: "他掉了些硬币（短动作）", color: "red" }
          ],
          grammar: {
            point: "过去进行时（长背景）+ 一般过去时（短打断）",
            rule: "语法详解：was/were + doing 描绘过去正在进行的“背景画面”，突然发生的短暂动作（dropped）用一般过去时！",
            pattern: "When I was walking to school, I met my friend."
          }
        },
        {
          speaker: "妈妈", avatar: "alex", side: "left",
          en: "While we were having breakfast, our little boy, Tommy, found two small coins on the floor.", zh: "我们正在吃早饭时，我们的小男孩汤米在地板上捡到了两枚小硬币。",
          xray: [
            { en: "While", zh: "在……期间", color: "yellow" },
            { en: "we were having breakfast,", zh: "我们正在吃早饭", color: "blue" },
            { en: "Tommy found two coins.", zh: "汤米捡到了两枚硬币", color: "red" }
          ],
          grammar: {
            point: "while 引导延续性动作（was/were + doing）",
            rule: "语法详解：while 意为“在……期间”，后面几乎总是接延续性的过去进行时（were having），主语是复数 we/you/they 时用 were。",
            pattern: "While she was reading, the doorbell rang."
          }
        },
        {
          speaker: "爸爸", avatar: "steve", side: "right",
          en: "How's Tommy? Has he had any trouble?", zh: "汤米怎么样了？他有什么不舒服吗？",
          xray: [
            { en: "How's Tommy?", zh: "汤米怎么样", color: "yellow" },
            { en: "Has he had", zh: "他有过……吗", color: "red" },
            { en: "any trouble?", zh: "任何麻烦", color: "green" }
          ],
          grammar: {
            point: "现在完成时询问至今的情况：Has he had...?",
            rule: "语法详解：从吞下硬币到现在为止的情况，用现在完成时 has/have + 过去分词（have 的过去分词是 had）。",
            pattern: "Have you had any news from him?"
          }
        },
        {
          speaker: "妈妈", avatar: "alex", side: "left",
          en: "When I was doing the housework, you phoned. Tommy's been to the toilet three times, but I haven't had any change yet!", zh: "我正在做家务时你打来了电话。汤米去了三次厕所了，可我还没见到一点“零钱”呢！",
          xray: [
            { en: "When I was doing", zh: "当我正在做", color: "yellow" },
            { en: "the housework,", zh: "家务", color: "green" },
            { en: "you phoned.", zh: "你打来电话", color: "red" }
          ],
          grammar: {
            point: "双关幽默 change（变化 / 零钱）& 过去进行时",
            rule: "语法详解：haven't had any change yet 一语双关，既指“病情没有任何变化”，又幽默地指“还没拉出零钱（硬币）”！",
            pattern: "While I was doing my homework, my dad came home."
          }
        }
      ],
      hinge: {
        title: "长短动作双轨卡扣：While + was/were doing（背景）+ did（突发）",
        explain: "过去正在做的长动作戴上 was/were + -ing，突然插进来的短动作保持过去式！",
        stateA: {
          label: "单数背景（was + doing）",
          bricks: [
            { en: "When I was doing", zh: "当我正在做", color: "yellow" },
            { en: "the housework,", zh: "家务", color: "green" },
            { en: "the phone rang.", zh: "电话响了", color: "red" }
          ],
          full: "When I was doing the housework, the phone rang."
        },
        stateB: {
          label: "复数背景（were + doing）",
          bricks: [
            { en: "While we were having", zh: "当我们正在吃", color: "yellow" },
            { en: "breakfast,", zh: "早饭", color: "green" },
            { en: "Tommy found two coins.", zh: "汤米捡到两枚硬币", color: "red" }
          ],
          full: "While we were having breakfast, Tommy found two coins."
        },
        makePrompt: {
          goal: "用「When / While ... was/were doing, ... did」造一个过去双动作句！",
          placeholder: "例如：While we were having dinner, the telephone rang.",
          keywords: ["when", "while", "was", "were", "ing"],
          slots: [
            { label: "选背景长动作", options: ["While we were having breakfast,", "When I was doing the housework,", "While he was reading a book,", "When they were walking home,"] },
            { label: "选突发短动作", options: ["the telephone rang.", "Tommy found two coins.", "he dropped his keys.", "it began to rain."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-117-1", zh: "我们正在吃早饭时，汤米在地上捡到了两枚硬币。", en: "While we were having breakfast, Tommy found two coins on the floor.",
          tip: "while 引导过去进行时（were having），主句突发动作用过去式 found！",
          bricks: [
            { en: "While we were having", zh: "当我们正吃着", color: "yellow", role: "背景长动作" },
            { en: "breakfast,", zh: "早饭", color: "green", role: "宾语" },
            { en: "Tommy found", zh: "汤米发现了", color: "red", role: "突发短动作" },
            { en: "two coins on the floor.", zh: "地上两枚硬币", color: "purple", role: "宾语+地点" }
          ]
        },
        {
          id: "s-nce-117-2", zh: "我正在做家务时，电话响了。", en: "When I was doing the housework, the telephone rang.",
          tip: "I 配 was doing，ring 的过去式是 rang！",
          bricks: [
            { en: "When I was doing", zh: "当我正在做", color: "yellow", role: "背景长动作" },
            { en: "the housework,", zh: "家务", color: "green", role: "宾语" },
            { en: "the telephone", zh: "电话", color: "blue", role: "主语" },
            { en: "rang.", zh: "响了", color: "red", role: "过去式" }
          ]
        },
        {
          id: "s-nce-117-3", zh: "他正走进餐厅时掉了一些硬币。", en: "When he was going into the dining room, he dropped some coins.",
          tip: "drop 双写 p 变 dropped，was going 表示“正往里走”！",
          bricks: [
            { en: "When he was going", zh: "当他正走进", color: "yellow", role: "过去进行时" },
            { en: "into the dining room,", zh: "餐厅", color: "purple", role: "方向地点" },
            { en: "he dropped", zh: "他掉落了", color: "red", role: "一般过去时" },
            { en: "some coins.", zh: "一些硬币", color: "green", role: "宾语" }
          ]
        }
      ]
    },

    // =========================================================================
    // LESSON 119-120: A true story
    // =========================================================================
    {
      id: "nce-119",
      stage: 5,
      code: "Lesson 119-120",
      title: "A true story 一个真实的故事",
      grammarTitle: "过去完成时 had + 过去分词（过去的过去）",
      pepBridge: "联动新PEP六下综合复习（故事叙述与四大核心时态收官）",
      sceneDesc: "乔治正躺在床上看书，两个小偷溜进他家厨房，结果被会说话的鹦鹉亨利吓跑了……",
      teacherSummary: "《新概念1》语法详解 · Lesson 119-120 核心目标：① 掌握过去完成时的构成（had + 过去分词，所有人称通用 had）；② 理解“过去的过去”时间轴：在过去某个动作之前已经完成的事情用 had done（如 After they had entered the house, they went into... / The thieves had already gone.）；③ 综合运用一般过去时、过去进行时和过去完成时讲述完整故事。",
      words: [
        {
          id: "nw-119-story", en: "story", pos: "n.", zh: "故事，小说，报道", ipa: "/ˈstɔːri/", icon: "book",
          chunks: [{ t: "st", s: "/st/", k: "d" }, { t: "or", s: "/ɔː/", k: "v" }, { t: "y", s: "/i/", k: "v" }],
          tip: "tell a story = 讲故事，复数变 y 为 i 加 es：stories！",
          exampleEn: "I want to tell you a true story.", exampleZh: "我想给你讲一个真实的故事。"
        },
        {
          id: "nw-119-happen", en: "happen", pos: "v.", zh: "发生，碰巧", ipa: "/ˈhæpən/", icon: "speech",
          chunks: [{ t: "ha", s: "/hæ/", k: "v" }, { t: "pp", s: "/p/", k: "d" }, { t: "en", s: "/ən/", k: "s" }],
          tip: "happen to sb. = 发生在某人身上，无被动语态！",
          exampleEn: "It happened to a friend of mine a year ago.", exampleZh: "这件事一年前发生在我一个朋友身上。"
        },
        {
          id: "nw-119-thief", en: "thief", pos: "n.", zh: "小偷，贼（复数 thieves）", ipa: "/θiːf/", icon: "policeman",
          chunks: [{ t: "th", s: "/θ/", k: "d" }, { t: "ie", s: "/iː/", k: "v" }, { t: "f", s: "/f/", k: "c" }],
          tip: "以 f 结尾的复数变化：变 f 为 v 加 es → thieves！",
          exampleEn: "Two thieves climbed into his kitchen.", exampleZh: "两个小偷爬进了他的厨房。"
        },
        {
          id: "nw-119-enter", en: "enter", pos: "v.", zh: "进入，参加，输入", ipa: "/ˈentə/", icon: "window",
          chunks: [{ t: "en", s: "/en/", k: "v" }, { t: "ter", s: "/tə/", k: "s" }],
          tip: "enter 本身就包含“进入里面”的意思，直接接地点，不加 into（enter the house）！",
          exampleEn: "After they had entered the house, they went into the dining room.", exampleZh: "他们进屋之后，走进了餐厅。"
        },
        {
          id: "nw-119-dark", en: "dark", pos: "adj./n.", zh: "黑暗的，深色的；黑暗", ipa: "/dɑːk/", icon: "light",
          chunks: [{ t: "d", s: "/d/", k: "c" }, { t: "ar", s: "/ɑː/", k: "v" }, { t: "k", s: "/k/", k: "c" }],
          tip: "反义词 bright / light，ar 发长音 /ɑː/！",
          exampleEn: "It was very dark, so they turned on a torch.", exampleZh: "屋里很黑，于是他们打开了手电筒。"
        },
        {
          id: "nw-119-torch", en: "torch", pos: "n.", zh: "手电筒（英），火炬", ipa: "/tɔːtʃ/", icon: "light",
          chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "or", s: "/ɔː/", k: "v" }, { t: "ch", s: "/tʃ/", k: "d" }],
          tip: "英国英语用 torch 表示手电筒，美国英语常用 flashlight！",
          exampleEn: "The thieves dropped the torch and ran away.", exampleZh: "小偷们扔下手电筒逃跑了。"
        },
        {
          id: "nw-119-voice", en: "voice", pos: "n.", zh: "（说话的）声音，嗓音", ipa: "/vɔɪs/", icon: "speech",
          chunks: [{ t: "v", s: "/v/", k: "c" }, { t: "oi", s: "/ɔɪ/", k: "v" }, { t: "ce", s: "/s/", k: "s" }],
          tip: "区分：voice（人/鹦鹉说话的声音）、noise（噪音）、sound（一切声音）！",
          exampleEn: "Suddenly, they heard a voice behind them.", exampleZh: "突然，他们听见身后有个声音。"
        },
        {
          id: "nw-119-parrot", en: "parrot", pos: "n.", zh: "鹦鹉", ipa: "/ˈpærət/", icon: "cat",
          chunks: [{ t: "pa", s: "/pæ/", k: "v" }, { t: "rr", s: "/r/", k: "d" }, { t: "ot", s: "/ət/", k: "s" }],
          tip: "故事里的英雄：乔治的鹦鹉亨利（George's parrot, Henry）！",
          exampleEn: "George's parrot, Henry, was still there!", exampleZh: "乔治的鹦鹉亨利还待在那里呢！"
        },
        {
          id: "nw-119-suddenly", en: "suddenly", pos: "adv.", zh: "突然地，忽然", ipa: "/ˈsʌdnli/", icon: "bell",
          chunks: [{ t: "su", s: "/sʌ/", k: "v" }, { t: "dd", s: "/d/", k: "d" }, { t: "en", s: "/n/", k: "s" }, { t: "ly", s: "/li/", k: "s" }],
          tip: "讲悬疑故事的神级过渡词：Suddenly, ...（突然……）！",
          exampleEn: "Suddenly, someone called, 'What's up?'", exampleZh: "突然，有人喊道：“什么事？”"
        }
      ],
      dialogue: [
        {
          speaker: "讲述者", avatar: "steve", side: "left",
          en: "While my friend, George, was reading in bed, two thieves climbed into his kitchen.", zh: "当我的朋友乔治正躺在床上看书时，两个小偷爬进了他的厨房。",
          xray: [
            { en: "While George was reading", zh: "当乔治正在看书", color: "yellow" },
            { en: "in bed,", zh: "在床上", color: "purple" },
            { en: "two thieves climbed into his kitchen.", zh: "两个小偷爬进厨房", color: "red" }
          ],
          grammar: {
            point: "故事开篇：While + 过去进行时，一般过去时",
            rule: "语法详解：用过去进行时（was reading）铺设安静的夜晚背景，再用一般过去时（climbed）引出突发事件，画面感瞬间拉满！",
            pattern: "While I was sleeping, the cat jumped onto the desk."
          }
        },
        {
          speaker: "讲述者", avatar: "steve", side: "left",
          en: "After they had entered the house, they went into the dining room. It was very dark, so they turned on a torch.", zh: "他们进屋之后，走进了餐厅。屋里很黑，于是他们打开了手电筒。",
          xray: [
            { en: "After they had entered", zh: "在他们已经进入之后（更早）", color: "orange" },
            { en: "the house,", zh: "房子", color: "green" },
            { en: "they went into the dining room.", zh: "他们走进餐厅（稍后）", color: "red" }
          ],
          grammar: {
            point: "过去完成时：had + 过去分词（过去的过去）",
            rule: "语法详解：小偷“先”进屋（had entered），“后”进餐厅（went into）。发生在另一个过去动作之前的动作，称为“过去的过去”，用 had + 过去分词！",
            pattern: "After I had finished my homework, I watched TV."
          }
        },
        {
          speaker: "鹦鹉亨利", avatar: "alex", side: "right",
          en: "What's up? What's up? — The thieves dropped the torch and ran away as quickly as they could.", zh: "“什么事？什么事？”——小偷们扔下手电筒，拼命逃跑了。",
          xray: [
            { en: "The thieves dropped the torch", zh: "小偷扔下手电筒", color: "red" },
            { en: "and ran away", zh: "并逃跑了", color: "orange" },
            { en: "as quickly as they could.", zh: "尽可能快地", color: "yellow" }
          ],
          grammar: {
            point: "固定表达 as + adv. + as sb. could（尽可能……地）",
            rule: "语法详解：as quickly as they could 意为“以他们最快的速度”，相当于 as quickly as possible；What's up? 口语中意为“怎么了/什么事？”。",
            pattern: "He ran as fast as he could to catch the bus."
          }
        },
        {
          speaker: "讲述者", avatar: "steve", side: "left",
          en: "George heard the noise and came downstairs quickly. The thieves had already gone, but his parrot was still there!", zh: "乔治听见响声赶紧下楼。小偷们早已逃之夭夭，但他的鹦鹉还在那里！",
          xray: [
            { en: "The thieves", zh: "小偷们", color: "blue" },
            { en: "had already gone,", zh: "早已走了（过去的过去）", color: "orange" },
            { en: "but his parrot was still there!", zh: "但他的鹦鹉还在", color: "green" }
          ],
          grammar: {
            point: "过去完成时 + already（早已……）",
            rule: "语法详解：在乔治下楼（came downstairs）之前，小偷就已经跑掉了，所以用过去完成时 had already gone（go 的过去分词是 gone）。",
            pattern: "When I arrived at the station, the train had already left."
          }
        }
      ],
      hinge: {
        title: "时间轴先后卡扣：先发生 had + 过去分词（过去的过去）→ 后发生 过去式",
        explain: "两件过去的事分先后：更早完成的那件装上 had + 过去分词，后发生的用一般过去时！",
        stateA: {
          label: "两件过去的事（普通陈述）",
          bricks: [
            { en: "They entered", zh: "他们进入了", color: "blue" },
            { en: "the house,", zh: "房子", color: "green" },
            { en: "then they went into", zh: "然后走进", color: "red" },
            { en: "the dining room.", zh: "餐厅", color: "purple" }
          ],
          full: "They entered the house, then they went into the dining room."
        },
        stateB: {
          label: "过去完成时精准排序（had + 过去分词）",
          bricks: [
            { en: "After they had entered", zh: "在他们进入之后（先）", color: "orange" },
            { en: "the house,", zh: "房子", color: "green" },
            { en: "they went into", zh: "他们走进（后）", color: "red" },
            { en: "the dining room.", zh: "餐厅", color: "purple" }
          ],
          full: "After they had entered the house, they went into the dining room."
        },
        makePrompt: {
          goal: "用「had + 过去分词」造一个表示“过去的过去”的句子！",
          placeholder: "例如：When George came downstairs, the thieves had already gone.",
          keywords: ["had", "already", "after", "before", "when"],
          slots: [
            { label: "选时间点（后发生）", options: ["When George came downstairs,", "When we arrived at the station,", "After they had entered the house,", "Before I went to bed,"] },
            { label: "选过去完成时或后续动作", options: ["the thieves had already gone.", "the train had already left.", "they went into the dining room.", "I had finished my homework."] }
          ]
        }
      },
      sentences: [
        {
          id: "s-nce-119-1", zh: "他们进屋之后，走进了餐厅。", en: "After they had entered the house, they went into the dining room.",
          tip: "先进屋用过去完成时 had entered，后进餐厅用一般过去时 went！",
          bricks: [
            { en: "After they had entered", zh: "在他们进屋之后", color: "orange", role: "过去完成时" },
            { en: "the house,", zh: "房子", color: "green", role: "宾语" },
            { en: "they went into", zh: "他们走进了", color: "red", role: "一般过去时" },
            { en: "the dining room.", zh: "餐厅", color: "purple", role: "地点" }
          ]
        },
        {
          id: "s-nce-119-2", zh: "乔治下楼时，小偷们早已逃走了。", en: "When George came downstairs, the thieves had already gone.",
          tip: "逃走发生在下楼之前，用 had already gone！",
          bricks: [
            { en: "When George came downstairs,", zh: "当乔治下楼时", color: "yellow", role: "过去时间点" },
            { en: "the thieves", zh: "小偷们", color: "blue", role: "主语" },
            { en: "had already gone.", zh: "早已走了", color: "orange", role: "过去完成时" }
          ]
        },
        {
          id: "s-nce-119-3", zh: "小偷们扔下手电筒，拼命逃跑了。", en: "The thieves dropped the torch and ran away as quickly as they could.",
          tip: "as quickly as they could = 尽可能快地！",
          bricks: [
            { en: "The thieves dropped", zh: "小偷们扔下", color: "red", role: "过去式1" },
            { en: "the torch", zh: "手电筒", color: "green", role: "宾语" },
            { en: "and ran away", zh: "并逃跑了", color: "orange", role: "过去式2" },
            { en: "as quickly as they could.", zh: "尽可能快地", color: "yellow", role: "方式状语" }
          ]
        }
      ]
    }
);
