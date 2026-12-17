// Complete 2024/2025 New Curriculum Revised PEP Primary English Grade 4 Book 1
// 严格对照上传的《义务教育教科书 英语（PEP）四年级上册（2024审定版）》全册内容：
// 三年级热身 + Units 1–6 Appendix 2 完整单词表 + Appendix 4 常用句型 + Revision (Let's help!)
// Every word includes part of speech (pos) and rich meanings; every unit has 4-5 LEGO sentences + interactive grammar hinge + custom sentence maker!
window.PEP_DATA = {
  biomes: [
    {
      id: "pep-g3-warmup",
      track: "PEP 三年级热身补漏",
      title: "🌿 新手草原 · 三年级核心词",
      subtitle: "12 个三年级高频基础词，覆盖短元音与魔法 e，热身建立自信",
      color: "#55b83b",
      levelTag: "三年级补漏",
      words: [
        {
          id: "w-cat", en: "cat", pos: "n.", zh: "猫，猫科动物", ipa: "/kæt/", icon: "cat",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "短元音 a 发 /æ/，c-a-t 一口拼出 cat！",
          exampleEn: "It is a cute cat.", exampleZh: "它是一只可爱的猫。"
        },
        {
          id: "w-dog", en: "dog", pos: "n.", zh: "狗，犬", ipa: "/dɒɡ/", icon: "dog",
          chunks: [{ t: "d", s: "/d/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "g", s: "/ɡ/", k: "c" }],
          tip: "短元音 o 发 /ɒ/，d-o-g 合成小狗！",
          exampleEn: "This is my dog.", exampleZh: "这是我的小狗。"
        },
        {
          id: "w-book", en: "book", pos: "n./v.", zh: "书，本子；预订", ipa: "/bʊk/", icon: "book",
          chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "oo", s: "/ʊ/", k: "d" }, { t: "k", s: "/k/", k: "c" }],
          tip: "双胞胎 oo 发 /ʊ/，在 cook(做饭) 和 look(看) 里也一样读！",
          exampleEn: "I have a new book.", exampleZh: "我有一本新书。"
        },
        {
          id: "w-pen", en: "pen", pos: "n.", zh: "钢笔，笔", ipa: "/pen/", icon: "pen",
          chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
          tip: "短元音 e 发 /e/，p-e-n 拼成钢笔！",
          exampleEn: "My pen is blue.", exampleZh: "我的钢笔是蓝色的。"
        },
        {
          id: "w-pencil", en: "pencil", pos: "n.", zh: "铅笔", ipa: "/ˈpensl/", icon: "pen",
          chunks: [{ t: "pen", s: "/pen/", k: "s" }, { t: "cil", s: "/sl/", k: "s" }],
          tip: "pen(钢笔) + cil = pencil(铅笔)！",
          exampleEn: "I have a long pencil.", exampleZh: "我有一支长铅笔。"
        },
        {
          id: "w-bag", en: "bag", pos: "n.", zh: "包，袋子，书包", ipa: "/bæɡ/", icon: "schoolbag",
          chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "g", s: "/ɡ/", k: "c" }],
          tip: "和 cat 同款短元音 a /æ/，后面合成 handbag 全靠它！",
          exampleEn: "My bag is on the chair.", exampleZh: "我的包在椅子上。"
        },
        {
          id: "w-cake", en: "cake", pos: "n.", zh: "蛋糕，糕饼", ipa: "/keɪk/", icon: "cake",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "ke", s: "/k/", k: "d" }],
          tip: "魔法 e 结构 a_e，a 读本名 /eɪ/！",
          exampleEn: "Let's make a cake!", exampleZh: "我们一起做蛋糕吧！"
        },
        {
          id: "w-desk", en: "desk", pos: "n.", zh: "课桌，书桌", ipa: "/desk/", icon: "desk",
          chunks: [{ t: "d", s: "/d/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "sk", s: "/sk/", k: "d" }],
          tip: "d + e + sk 合体块，常见学习用品词！",
          exampleEn: "The book is on the desk.", exampleZh: "书在课桌上。"
        },
        {
          id: "w-chair", en: "chair", pos: "n.", zh: "椅子，座椅", ipa: "/tʃeə/", icon: "desk",
          chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "air", s: "/eə/", k: "d" }],
          tip: "ch + air(空气) = 椅子 chair！ch 正是四上 Unit 1 的核心发音！",
          exampleEn: "Sit on the chair, please.", exampleZh: "请坐在椅子上。"
        },
        {
          id: "w-red", en: "red", pos: "adj./n.", zh: "红色的；红色", ipa: "/red/", icon: "toy",
          chunks: [{ t: "r", s: "/r/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "d", s: "/d/", k: "c" }],
          tip: "r-e-d 三个字母秒拼！",
          exampleEn: "The apple is red.", exampleZh: "这个苹果是红色的。"
        },
        {
          id: "w-blue", en: "blue", pos: "adj./n.", zh: "蓝色的，忧郁的；蓝色", ipa: "/bluː/", icon: "toy",
          chunks: [{ t: "bl", s: "/bl/", k: "d" }, { t: "ue", s: "/uː/", k: "v" }],
          tip: "ue 发长元音 /uː/，乐高蓝砖就是 blue！",
          exampleEn: "My ruler is blue.", exampleZh: "我的尺子是蓝色的。"
        },
        {
          id: "w-apple", en: "apple", pos: "n.", zh: "苹果", ipa: "/ˈæpl/", icon: "candy",
          chunks: [{ t: "ap", s: "/æp/", k: "v" }, { t: "ple", s: "/l/", k: "s" }],
          tip: "开头短元音 /æ/，记住前面加 an：an apple！",
          exampleEn: "I like red apples.", exampleZh: "我喜欢红苹果。"
        }
      ],
      sentences: [
        {
          id: "s-warm-1", zh: "我有一本新书。", en: "I have a new book.",
          tip: "蓝色(谁) + 红色(有) + 绿色(什么东西) = 英语最稳的积木顺序！",
          bricks: [
            { en: "I", zh: "我", color: "blue", role: "主角" },
            { en: "have", zh: "有", color: "red", role: "动作" },
            { en: "a new book.", zh: "一本新书", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-warm-2", zh: "书在课桌上。", en: "The book is on the desk.",
          tip: "on 像积木叠在上面，表示“在……上面”！",
          bricks: [
            { en: "The book", zh: "这本书", color: "blue", role: "主角" },
            { en: "is", zh: "在/是", color: "red", role: "连接" },
            { en: "on the desk.", zh: "在课桌上", color: "green", role: "地点" }
          ]
        },
        {
          id: "s-warm-3", zh: "我的钢笔是蓝色的。", en: "My pen is blue.",
          tip: "主语 + is + 颜色形容词（颜色词前不加 a）！",
          bricks: [
            { en: "My pen", zh: "我的钢笔", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "blue.", zh: "蓝色的", color: "green", role: "颜色" }
          ]
        },
        {
          id: "s-warm-4", zh: "两只猫很可爱。", en: "Two cats are cute.",
          tip: "超过 1 个物品变复数（cats），红色积木要换成 are！",
          bricks: [
            { en: "Two cats", zh: "两只猫", color: "blue", role: "复数主角" },
            { en: "are", zh: "是(复数)", color: "orange", role: "连接" },
            { en: "cute.", zh: "可爱的", color: "green", role: "特征" }
          ]
        }
      ],
      hinge: {
        title: "乐高小机关：单数 is vs 复数 are",
        explain: "1 个东西用红色积木 is；2 个及以上换成 are！先点翻转看规律，再到下面自己造一句！",
        stateA: {
          label: "单数（1只猫）",
          bricks: [
            { en: "This cat", zh: "这只猫", color: "blue" },
            { en: "is", zh: "是(单数)", color: "red" },
            { en: "cute.", zh: "可爱的", color: "green" }
          ],
          full: "This cat is cute."
        },
        stateB: {
          label: "复数（2只猫）",
          bricks: [
            { en: "Two cats", zh: "两只猫", color: "blue" },
            { en: "are", zh: "是(复数)", color: "orange" },
            { en: "cute.", zh: "可爱的", color: "green" }
          ],
          full: "Two cats are cute."
        },
        makePrompt: {
          goal: "用「主语 + is / are + 特征」自己造一个英语句子！",
          placeholder: "例如：My dog is cute. 或 Three books are blue.",
          keywords: ["is", "are"],
          slots: [
            { label: "选主角", options: ["My dog", "This apple", "Two cats", "Three pens"] },
            { label: "选连接词", options: ["is", "are"] },
            { label: "选特征", options: ["cute.", "red.", "blue.", "big."] }
          ]
        }
      }
    },

    {
      id: "pep-g4-u1",
      track: "PEP 四年级上册 Unit 1",
      title: "🏠 Unit 1 · Helping at home",
      subtitle: "课后完整 20 词：家人职业、家务分工与 I can... 句型（语音 ch）",
      color: "#2563eb",
      levelTag: "四上 Unit 1",
      words: [
        {
          id: "w-u1-pe", en: "PE", pos: "n.", zh: "体育，体育课", ipa: "/ˌpiː ˈiː/", icon: "pe",
          chunks: [{ t: "P", s: "/piː/", k: "c" }, { t: "E", s: "/iː/", k: "v" }],
          tip: "Physical Education 的缩写，两个字母永远大写！",
          exampleEn: "He is a great PE teacher.", exampleZh: "他是一位很棒的体育老师。"
        },
        {
          id: "w-u1-job", en: "job", pos: "n.", zh: "工作，职业，活儿", ipa: "/dʒɒb/", icon: "office",
          chunks: [{ t: "j", s: "/dʒ/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "b", s: "/b/", k: "c" }],
          tip: "j-o-b 三个字母秒拼，问职业必用 What's your ...'s job?",
          exampleEn: "What's your mother's job?", exampleZh: "你妈妈是做什么工作的？"
        },
        {
          id: "w-u1-doctor", en: "doctor", pos: "n.", zh: "医生，大夫；博士", ipa: "/ˈdɒktə/", icon: "doctor",
          chunks: [{ t: "doc", s: "/dɒk/", k: "c" }, { t: "tor", s: "/tə/", k: "s" }],
          tip: "结尾是 -or 不是 -er，doc-tor 医生！",
          exampleEn: "She's a doctor.", exampleZh: "她是一名医生。"
        },
        {
          id: "w-u1-farmer", en: "farmer", pos: "n.", zh: "农场主，农民", ipa: "/ˈfɑːmə/", icon: "farmer",
          chunks: [{ t: "farm", s: "农场", k: "s" }, { t: "er", s: "人", k: "s" }],
          tip: "farm(农场) + er(人) = 农场主/农民！",
          exampleEn: "My grandpa is a farmer.", exampleZh: "我爷爷是一位农民。"
        },
        {
          id: "w-u1-nurse", en: "nurse", pos: "n./v.", zh: "护士；照料，护理", ipa: "/nɜːs/", icon: "nurse",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "ur", s: "/ɜː/", k: "d" }, { t: "se", s: "/s/", k: "s" }],
          tip: "ur 发长音 /ɜː/，医院里照料病人的白衣天使！",
          exampleEn: "My aunt is a nurse.", exampleZh: "我阿姨是一名护士。"
        },
        {
          id: "w-u1-office-worker", en: "office worker", pos: "n.", zh: "公司职员，上班族", ipa: "/ˈɒfɪs ˈwɜːkə/", icon: "office",
          chunks: [{ t: "office", s: "办公室", k: "s" }, { t: "worker", s: "工作者", k: "s" }],
          tip: "office(办公室) + worker(工作者) = 公司职员！",
          exampleEn: "My mother is an office worker.", exampleZh: "我妈妈是一名公司职员。"
        },
        {
          id: "w-u1-factory-worker", en: "factory worker", pos: "n.", zh: "工厂工人", ipa: "/ˈfæktri ˈwɜːkə/", icon: "factory",
          chunks: [{ t: "factory", s: "工厂", k: "s" }, { t: "worker", s: "工人", k: "s" }],
          tip: "factory(工厂) + worker(工人) = 工厂工人！",
          exampleEn: "My father is a factory worker.", exampleZh: "我爸爸是一名工厂工人。"
        },
        {
          id: "w-u1-busy", en: "busy", pos: "adj.", zh: "忙碌的，繁忙的，占线的", ipa: "/ˈbɪzi/", icon: "office",
          chunks: [{ t: "bu", s: "/bɪ/", k: "v" }, { t: "sy", s: "/zi/", k: "s" }],
          tip: "特殊读音！字母 u 在这里发 /ɪ/，读 /ˈbɪzi/！",
          exampleEn: "Mum and Dad are busy and tired.", exampleZh: "爸爸妈妈又忙又累。"
        },
        {
          id: "w-u1-tired", en: "tired", pos: "adj.", zh: "疲倦的，累的，厌倦的", ipa: "/ˈtaɪəd/", icon: "bedroom",
          chunks: [{ t: "tir", s: "/taɪə/", k: "d" }, { t: "ed", s: "/d/", k: "s" }],
          tip: "i_e 组合发 /aɪə/，工作一整天后很 tired（疲倦的）！",
          exampleEn: "My dad is very tired after work.", exampleZh: "我爸爸下班后非常累。"
        },
        {
          id: "w-u1-chore", en: "chore", pos: "n.", zh: "家庭杂务，日常家务", ipa: "/tʃɔː/", icon: "sweep",
          chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "ore", s: "/ɔː/", k: "d" }],
          tip: "Unit 1 核心拼读 ch 发 /tʃ/！do some chores = 做些家务！",
          exampleEn: "We can do some chores at home.", exampleZh: "我们可以在家做些家务。"
        },
        {
          id: "w-u1-cook", en: "cook", pos: "v./n.", zh: "烹饪，煮，做饭；厨师", ipa: "/kʊk/", icon: "cook",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "oo", s: "/ʊ/", k: "d" }, { t: "k", s: "/k/", k: "c" }],
          tip: "和 book 押韵！Unit 1 当动词“做饭”，Unit 4 当名词“厨师”！",
          exampleEn: "We can cook together.", exampleZh: "我们可以一起做饭。"
        },
        {
          id: "w-u1-clean", en: "clean", pos: "v./adj.", zh: "打扫，清理；干净的", ipa: "/kliːn/", icon: "sweep",
          chunks: [{ t: "cl", s: "/kl/", k: "d" }, { t: "ea", s: "/iː/", k: "d" }, { t: "n", s: "/n/", k: "c" }],
          tip: "ea 发长元音 /iː/，clean the room = 打扫房间！",
          exampleEn: "I can clean my room.", exampleZh: "我会打扫我的房间。"
        },
        {
          id: "w-u1-room", en: "room", pos: "n.", zh: "房间，室；空间", ipa: "/ruːm/", icon: "bedroom",
          chunks: [{ t: "r", s: "/r/", k: "c" }, { t: "oo", s: "/uː/", k: "d" }, { t: "m", s: "/m/", k: "c" }],
          tip: "双胞胎 oo 在这里发长音 /uː/，bedroom/living room 都有它！",
          exampleEn: "My room is clean now.", exampleZh: "我的房间现在很干净。"
        },
        {
          id: "w-u1-look-after", en: "look after", pos: "v. phr.", zh: "照顾，照料，照看", ipa: "/lʊk ˈɑːftə/", icon: "family",
          chunks: [{ t: "look", s: "看", k: "s" }, { t: "after", s: "在后面", k: "s" }],
          tip: "固定短语：一直跟在后面看着 = 照顾（look after my sister）！",
          exampleEn: "I can look after my baby sister.", exampleZh: "我能照顾我的小妹妹。"
        },
        {
          id: "w-u1-sweep", en: "sweep", pos: "v./n.", zh: "扫，打扫，清扫", ipa: "/swiːp/", icon: "sweep",
          chunks: [{ t: "sw", s: "/sw/", k: "d" }, { t: "ee", s: "/iː/", k: "d" }, { t: "p", s: "/p/", k: "c" }],
          tip: "ee 发长元音 /iː/，sweep the floor = 扫地！",
          exampleEn: "I can sweep the floor.", exampleZh: "我会扫地。"
        },
        {
          id: "w-u1-floor", en: "floor", pos: "n.", zh: "地板，地面；楼层", ipa: "/flɔː/", icon: "sweep",
          chunks: [{ t: "fl", s: "/fl/", k: "d" }, { t: "oor", s: "/ɔː/", k: "d" }],
          tip: "oor 发长元音 /ɔː/，和 door(门) 押韵！",
          exampleEn: "Let's sweep the floor together.", exampleZh: "我们一起扫地吧。"
        },
        {
          id: "w-u1-together", en: "together", pos: "adv.", zh: "在一起，共同，一起", ipa: "/təˈɡeðə/", icon: "family",
          chunks: [{ t: "to", s: "/tə/", k: "c" }, { t: "ge", s: "/ɡe/", k: "v" }, { t: "ther", s: "/ðə/", k: "s" }],
          tip: "三段节奏记：to-ge-ther，家人一起做事最开心！",
          exampleEn: "We cook and have fun together.", exampleZh: "我们一起做饭、一起玩乐。"
        },
        {
          id: "w-u1-people", en: "people", pos: "n.", zh: "人，人们；民族", ipa: "/ˈpiːpl/", icon: "family",
          chunks: [{ t: "peo", s: "/piː/", k: "v" }, { t: "ple", s: "/pl/", k: "s" }],
          tip: "天生就是复数名词（不用加 s）！many people = 许多人！",
          exampleEn: "Doctors help many people.", exampleZh: "医生帮助许多人。"
        },
        {
          id: "w-u1-child", en: "child", pos: "n.", zh: "儿童，小孩（复数 children）", ipa: "/tʃaɪld/", icon: "child",
          chunks: [{ t: "ch", s: "/tʃ/", k: "d" }, { t: "ild", s: "/aɪld/", k: "d" }],
          tip: "ch 发 /tʃ/！注意不规则复数是 children（孩子们）！",
          exampleEn: "I am a helpful child at home.", exampleZh: "我在家是一个乐于助人的孩子。"
        },
        {
          id: "w-u1-helpful", en: "helpful", pos: "adj.", zh: "有帮助的，有用的，乐于助人的", ipa: "/ˈhelpfl/", icon: "friendly",
          chunks: [{ t: "help", s: "帮助", k: "s" }, { t: "ful", s: "充满…的", k: "s" }],
          tip: "help(帮助) + ful(形容词后缀) = 乐于助人的！",
          exampleEn: "You are a great and helpful child!", exampleZh: "你真是一个棒极了又乐于助人的孩子！"
        }
      ],
      sentences: [
        {
          id: "s-u1-1", zh: "你妈妈是做什么工作的？", en: "What's your mother's job?",
          tip: "问某人职业的黄金句型：What's + 某人的 + job?（mother's 表示“妈妈的”）",
          bricks: [
            { en: "What's", zh: "是什么", color: "yellow", role: "提问" },
            { en: "your mother's", zh: "你妈妈的", color: "purple", role: "所属" },
            { en: "job?", zh: "职业/工作", color: "green", role: "关键词" }
          ]
        },
        {
          id: "s-u1-2", zh: "她是一名医生。", en: "She's a doctor.",
          tip: "回答职业别忘了加不定冠词 a 或 an（an office worker / a doctor）！",
          bricks: [
            { en: "She's", zh: "她是", color: "blue", role: "主角+是" },
            { en: "a", zh: "一名", color: "purple", role: "冠词" },
            { en: "doctor.", zh: "医生", color: "green", role: "职业" }
          ]
        },
        {
          id: "s-u1-3", zh: "他是一名工厂工人。", en: "He's a factory worker.",
          tip: "男的用 He's，factory worker 是一个整体职业名词词组！",
          bricks: [
            { en: "He's", zh: "他是", color: "blue", role: "主角+是" },
            { en: "a", zh: "一名", color: "purple", role: "冠词" },
            { en: "factory worker.", zh: "工厂工人", color: "green", role: "职业" }
          ]
        },
        {
          id: "s-u1-4", zh: "我会扫地。", en: "I can sweep the floor.",
          tip: "情态动词 can(能够/会) 后面直接跟动词原形（sweep / clean / cook）！",
          bricks: [
            { en: "I", zh: "我", color: "blue", role: "主角" },
            { en: "can", zh: "能够/会", color: "red", role: "情态动词" },
            { en: "sweep", zh: "扫", color: "red", role: "动作" },
            { en: "the floor.", zh: "地板", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-u1-5", zh: "我能照顾我的妹妹。", en: "I can look after my sister.",
          tip: "look after 是不可拆分的动词短语，表示“照顾”！",
          bricks: [
            { en: "I", zh: "我", color: "blue", role: "主角" },
            { en: "can", zh: "能够/会", color: "red", role: "情态动词" },
            { en: "look after", zh: "照顾", color: "red", role: "动作短语" },
            { en: "my sister.", zh: "我的妹妹", color: "green", role: "对象" }
          ]
        }
      ],
      hinge: {
        title: "乐高语法机关：问职业 vs 帮家里干活 (I can...)",
        explain: "Unit 1 两大核心：① 问职业用 What's ...'s job? + He's/She's a...；② 表达会做家务用 I can + 动词原形！",
        stateA: {
          label: "介绍家人职业",
          bricks: [
            { en: "My mother", zh: "我妈妈", color: "blue" },
            { en: "is", zh: "是", color: "red" },
            { en: "a nurse.", zh: "一名护士", color: "green" }
          ],
          full: "My mother is a nurse."
        },
        stateB: {
          label: "用 I can 帮家人做家务",
          bricks: [
            { en: "I", zh: "我", color: "blue" },
            { en: "can", zh: "能/会", color: "orange" },
            { en: "clean the room.", zh: "打扫房间", color: "green" }
          ],
          full: "I can clean the room."
        },
        makePrompt: {
          goal: "用「I can + 家务动词」或「My ... is a + 职业」造一句帮家人的句子！",
          placeholder: "例如：I can sweep the floor. 或 My father is a doctor.",
          keywords: ["can", "is"],
          slots: [
            { label: "选开头", options: ["I can", "We can", "My father is", "My mother is"] },
            { label: "选内容", options: ["sweep the floor.", "clean the room.", "cook together.", "look after my sister.", "a doctor.", "a farmer."] }
          ]
        }
      }
    },

    {
      id: "pep-g4-u2",
      track: "PEP 四年级上册 Unit 2",
      title: "🤝 Unit 2 · My friends",
      subtitle: "课后完整 14 词：外貌性格、球类游戏与第三人称单数（语音 sh）",
      color: "#16a34a",
      levelTag: "四上 Unit 2",
      words: [
        {
          id: "w-u2-his", en: "his", pos: "pron./det.", zh: "他的", ipa: "/hɪz/", icon: "friendly",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "s", s: "/z/", k: "c" }],
          tip: "男孩的用 his（His name is...），女孩的用 her！",
          exampleEn: "His name is Zhang Peng.", exampleZh: "他的名字叫张鹏。"
        },
        {
          id: "w-u2-strong", en: "strong", pos: "adj.", zh: "强壮的，结实的；强烈的", ipa: "/strɒŋ/", icon: "strong",
          chunks: [{ t: "str", s: "/str/", k: "d" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "ng", s: "/ŋ/", k: "d" }],
          tip: "开头三连辅音 str，末尾 ng 发后鼻音 /ŋ/！",
          exampleEn: "He is tall and strong.", exampleZh: "他又高又壮。"
        },
        {
          id: "w-u2-hair", en: "hair", pos: "n.", zh: "头发，毛发", ipa: "/heə/", icon: "child",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "air", s: "/eə/", k: "d" }],
          tip: "h + air(空气) = 头发 hair！不可数名词，不能加 s！",
          exampleEn: "He has nice short hair.", exampleZh: "他有一头好看的短发。"
        },
        {
          id: "w-u2-also", en: "also", pos: "adv.", zh: "也，同样，而且", ipa: "/ˈɔːlsəʊ/", icon: "speech",
          chunks: [{ t: "al", s: "/ɔːl/", k: "d" }, { t: "so", s: "/səʊ/", k: "s" }],
          tip: "also 通常放在句中（be 动词后、实义动词前）；too 放在句末！",
          exampleEn: "He's also kind.", exampleZh: "他也很友好。"
        },
        {
          id: "w-u2-kind", en: "kind", pos: "adj./n.", zh: "友好的，善良的；种类", ipa: "/kaɪnd/", icon: "friendly",
          chunks: [{ t: "k", s: "/k/", k: "c" }, { t: "ind", s: "/aɪnd/", k: "d" }],
          tip: "ind 发 /aɪnd/，和 find(找到) 押韵！",
          exampleEn: "My best friend is very kind.", exampleZh: "我最好的朋友非常善良友好。"
        },
        {
          id: "w-u2-quiet", en: "quiet", pos: "adj.", zh: "文静的，安静的，轻声的", ipa: "/ˈkwaɪət/", icon: "library",
          chunks: [{ t: "qu", s: "/kw/", k: "d" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "et", s: "/ət/", k: "s" }],
          tip: "qu 是固定搭档发 /kw/！Be quiet! = 请保持安静！",
          exampleEn: "She is a quiet girl.", exampleZh: "她是一个文静的女孩。"
        },
        {
          id: "w-u2-best", en: "best", pos: "adj./adv.", zh: "最好的；最", ipa: "/best/", icon: "friendly",
          chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "st", s: "/st/", k: "d" }],
          tip: "good 的最高级！best friend = 最好的朋友！",
          exampleEn: "Who's your best friend?", exampleZh: "谁是你最好的朋友？"
        },
        {
          id: "w-u2-read", en: "read", pos: "v.", zh: "阅读，看懂，朗读", ipa: "/riːd/", icon: "book",
          chunks: [{ t: "r", s: "/r/", k: "c" }, { t: "ea", s: "/iː/", k: "d" }, { t: "d", s: "/d/", k: "c" }],
          tip: "ea 发长元音 /iː/，read books = 看书！",
          exampleEn: "He often reads books with me.", exampleZh: "他经常和我一起看书。"
        },
        {
          id: "w-u2-chinese", en: "Chinese", pos: "n./adj.", zh: "中文，汉语，中国人；中国的", ipa: "/ˌtʃaɪˈniːz/", icon: "book",
          chunks: [{ t: "Chi", s: "/tʃaɪ/", k: "s" }, { t: "nese", s: "/niːz/", k: "s" }],
          tip: "语言和国家词首字母永远大写 C！help me with Chinese = 帮我学语文！",
          exampleEn: "He helps me with Chinese.", exampleZh: "他帮我学习语文。"
        },
        {
          id: "w-u2-play", en: "play", pos: "v./n.", zh: "玩耍，踢/打球，弹奏；戏剧", ipa: "/pleɪ/", icon: "playground",
          chunks: [{ t: "pl", s: "/pl/", k: "d" }, { t: "ay", s: "/eɪ/", k: "d" }],
          tip: "ay 发 /eɪ/，play games / play football / play basketball 都用它！",
          exampleEn: "We play games together.", exampleZh: "我们一起玩游戏。"
        },
        {
          id: "w-u2-game", en: "game", pos: "n.", zh: "游戏，比赛，运动项目", ipa: "/ɡeɪm/", icon: "toy",
          chunks: [{ t: "g", s: "/ɡ/", k: "c" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "me", s: "/m/", k: "d" }],
          tip: "魔法 e 结构 a_e，a 读本名 /eɪ/，和 name 押韵！",
          exampleEn: "Let's play a fun game!", exampleZh: "我们来玩个有趣的游戏吧！"
        },
        {
          id: "w-u2-football", en: "football", pos: "n.", zh: "足球运动，足球", ipa: "/ˈfʊtbɔːl/", icon: "football",
          chunks: [{ t: "foot", s: "脚", k: "s" }, { t: "ball", s: "球", k: "s" }],
          tip: "合成词：foot(脚) + ball(球) = 足球！球类前不加 the！",
          exampleEn: "We play football together.", exampleZh: "我们一起踢足球。"
        },
        {
          id: "w-u2-basketball", en: "basketball", pos: "n.", zh: "篮球运动，篮球", ipa: "/ˈbɑːskɪtbɔːl/", icon: "basketball",
          chunks: [{ t: "basket", s: "篮子", k: "s" }, { t: "ball", s: "球", k: "s" }],
          tip: "合成词：basket(篮筐) + ball(球) = 篮球！",
          exampleEn: "He plays basketball very well.", exampleZh: "他打篮球打得非常好。"
        },
        {
          id: "w-u2-always", en: "always", pos: "adv.", zh: "总是，一直，永远", ipa: "/ˈɔːlweɪz/", icon: "sun",
          chunks: [{ t: "al", s: "/ɔːl/", k: "d" }, { t: "ways", s: "/weɪz/", k: "s" }],
          tip: "频率副词老大（100%）：always(总是) > often(经常)！",
          exampleEn: "We always help each other.", exampleZh: "我们总是互相帮助。"
        }
      ],
      sentences: [
        {
          id: "s-u2-1", zh: "他的名字叫张鹏。", en: "His name is Zhang Peng.",
          tip: "介绍男生姓名用 His name is...，介绍女生用 Her name is...！",
          bricks: [
            { en: "His", zh: "他的", color: "purple", role: "所属" },
            { en: "name", zh: "名字", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "Zhang Peng.", zh: "张鹏", color: "green", role: "姓名" }
          ]
        },
        {
          id: "s-u2-2", zh: "他又高又壮。", en: "He's tall and strong.",
          tip: "用 and 把两个形容词积木连在一起描述朋友外貌！",
          bricks: [
            { en: "He's", zh: "他是", color: "blue", role: "主角+是" },
            { en: "tall", zh: "高的", color: "green", role: "特征1" },
            { en: "and", zh: "并且", color: "purple", role: "连接" },
            { en: "strong.", zh: "强壮的", color: "green", role: "特征2" }
          ]
        },
        {
          id: "s-u2-3", zh: "他也很友好。", en: "He's also kind.",
          tip: "also 放在 be 动词（is/are）的后面，表示“也”！",
          bricks: [
            { en: "He's", zh: "他是", color: "blue", role: "主角+是" },
            { en: "also", zh: "也", color: "purple", role: "副词" },
            { en: "kind.", zh: "友好的", color: "green", role: "性格" }
          ]
        },
        {
          id: "s-u2-4", zh: "他经常和我一起看书。", en: "He often reads books with me.",
          tip: "主角是第三人称单数 He/She 时，动词 read 要穿上 -s 盔甲变成 reads！",
          bricks: [
            { en: "He", zh: "他", color: "blue", role: "三单主角" },
            { en: "often", zh: "经常", color: "purple", role: "频率" },
            { en: "reads", zh: "阅读(+s)", color: "orange", role: "三单动词" },
            { en: "books with me.", zh: "和我一起看书", color: "green", role: "内容" }
          ]
        },
        {
          id: "s-u2-5", zh: "我们一起踢足球。", en: "We play football together.",
          tip: "主角是 We（我们）时，动词用原形 play，球类名词前不加 the！",
          bricks: [
            { en: "We", zh: "我们", color: "blue", role: "主角" },
            { en: "play", zh: "踢/玩", color: "red", role: "动作" },
            { en: "football", zh: "足球", color: "green", role: "运动" },
            { en: "together.", zh: "一起", color: "purple", role: "方式" }
          ]
        }
      ],
      hinge: {
        title: "乐高语法机关：动词原形 vs 第三人称单数加 -s",
        explain: "主角是 I / We / They 时动词用原形（read / play / help）；换成单数 He / She 时动词要加 -s（reads / plays / helps）！",
        stateA: {
          label: "主角是 I / We（动词原形）",
          bricks: [
            { en: "We", zh: "我们", color: "blue" },
            { en: "often", zh: "经常", color: "purple" },
            { en: "read", zh: "看书(原形)", color: "red" },
            { en: "books together.", zh: "一起看书", color: "green" }
          ],
          full: "We often read books together."
        },
        stateB: {
          label: "主角是 He / She（动词变身 +s！）",
          bricks: [
            { en: "He", zh: "他(单数)", color: "blue" },
            { en: "often", zh: "经常", color: "purple" },
            { en: "reads", zh: "看书(+s)", color: "orange" },
            { en: "books with me.", zh: "和我一起看书", color: "green" }
          ],
          full: "He often reads books with me."
        },
        makePrompt: {
          goal: "用「He/She often + 动词-s」或「We often + 动词原形」介绍你和朋友！",
          placeholder: "例如：He often helps me. 或 We play basketball together.",
          keywords: ["reads", "plays", "helps", "play", "read"],
          slots: [
            { label: "选主角", options: ["He often", "She always", "We often", "We always"] },
            { label: "选动作", options: ["reads books with me.", "plays football with me.", "helps me with Chinese.", "play games together.", "play basketball together."] }
          ]
        }
      }
    },

    {
      id: "pep-g4-u3",
      track: "PEP 四年级上册 Unit 3",
      title: "🏘️ Unit 3 · Places we live in",
      subtitle: "课后完整 18 词：社区设施、公园图书馆与 There is/are 句型（语音 ck）",
      color: "#ea580c",
      levelTag: "四上 Unit 3",
      words: [
        {
          id: "w-u3-afternoon", en: "afternoon", pos: "n.", zh: "下午，午后", ipa: "/ˌɑːftəˈnuːn/", icon: "sun",
          chunks: [{ t: "after", s: "在…之后", k: "s" }, { t: "noon", s: "中午", k: "s" }],
          tip: "合成词：after(之后) + noon(正午) = 下午！",
          exampleEn: "Good afternoon! Let's go to the park.", exampleZh: "下午好！我们去公园吧。"
        },
        {
          id: "w-u3-there", en: "there", pos: "adv./pron.", zh: "在那里；（与be连用表示存在）", ipa: "/ðeə/", icon: "park",
          chunks: [{ t: "th", s: "/ð/", k: "d" }, { t: "ere", s: "/eə/", k: "d" }],
          tip: "There is / There are = “某地有某物”，是全书最重要的句型之一！",
          exampleEn: "We often play there.", exampleZh: "我们经常在那里玩耍。"
        },
        {
          id: "w-u3-playground", en: "playground", pos: "n.", zh: "游乐场，操场，运动场", ipa: "/ˈpleɪɡraʊnd/", icon: "playground",
          chunks: [{ t: "play", s: "玩耍", k: "s" }, { t: "ground", s: "场地", k: "s" }],
          tip: "合成词：play(玩) + ground(地面/场地) = 游乐场/操场！",
          exampleEn: "There is a big playground.", exampleZh: "那里有一个大游乐场。"
        },
        {
          id: "w-u3-park", en: "park", pos: "n./v.", zh: "公园，园区；停放车辆", ipa: "/pɑːk/", icon: "park",
          chunks: [{ t: "p", s: "/p/", k: "c" }, { t: "ar", s: "/ɑː/", k: "d" }, { t: "k", s: "/k/", k: "c" }],
          tip: "ar 发长元音 /ɑː/，和 car 押韵！",
          exampleEn: "There is a nice park over there.", exampleZh: "那边有一个漂亮的公园。"
        },
        {
          id: "w-u3-over", en: "over", pos: "prep./adv.", zh: "在……的远端/对面；超过，结束", ipa: "/ˈəʊvə/", icon: "park",
          chunks: [{ t: "o", s: "/əʊ/", k: "v" }, { t: "ver", s: "/və/", k: "s" }],
          tip: "over there = 在那边，指远处的地方！",
          exampleEn: "Look! The shop is over there.", exampleZh: "看！商店就在那边。"
        },
        {
          id: "w-u3-hospital", en: "hospital", pos: "n.", zh: "医院", ipa: "/ˈhɒspɪtl/", icon: "hospital",
          chunks: [{ t: "hos", s: "/hɒs/", k: "c" }, { t: "pi", s: "/pɪ/", k: "v" }, { t: "tal", s: "/tl/", k: "s" }],
          tip: "三段节奏记：hos-pi-tal，医生和护士工作的地方！",
          exampleEn: "There is a hospital near my home.", exampleZh: "我家附近有一家医院。"
        },
        {
          id: "w-u3-shop", en: "shop", pos: "n./v.", zh: "商店，店铺；购物", ipa: "/ʃɒp/", icon: "shop",
          chunks: [{ t: "sh", s: "/ʃ/", k: "d" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "p", s: "/p/", k: "c" }],
          tip: "sh 发 /ʃ/，sh-o-p 一口拼出商店！",
          exampleEn: "Let's go to the shop and buy a gift.", exampleZh: "我们去商店买一份礼物吧。"
        },
        {
          id: "w-u3-toilet", en: "toilet", pos: "n.", zh: "厕所，卫生间，洗手间", ipa: "/ˈtɔɪlət/", icon: "toilet",
          chunks: [{ t: "toi", s: "/tɔɪ/", k: "d" }, { t: "let", s: "/lət/", k: "s" }],
          tip: "oi 发双元音 /ɔɪ/，出门找洗手间必备词！",
          exampleEn: "There is a clean toilet in the park.", exampleZh: "公园里有一个干净的卫生间。"
        },
        {
          id: "w-u3-bus-stop", en: "bus stop", pos: "n.", zh: "公共汽车站，公交站点", ipa: "/bʌs stɒp/", icon: "busstop",
          chunks: [{ t: "bus", s: "公交车", k: "s" }, { t: "stop", s: "站点/停", k: "s" }],
          tip: "bus(公交车) + stop(停靠站) = 公共汽车站！",
          exampleEn: "There is a bus stop near the library.", exampleZh: "图书馆附近有一个公交车站。"
        },
        {
          id: "w-u3-library", en: "library", pos: "n.", zh: "图书馆，图书室", ipa: "/ˈlaɪbrəri/", icon: "library",
          chunks: [{ t: "li", s: "/laɪ/", k: "v" }, { t: "bra", s: "/brə/", k: "c" }, { t: "ry", s: "/ri/", k: "s" }],
          tip: "三段拼读：li-bra-ry，看书借书的宝藏地！",
          exampleEn: "There are so many books in the library.", exampleZh: "图书馆里有好多好多书。"
        },
        {
          id: "w-u3-sport", en: "sport", pos: "n.", zh: "体育运动，运动会", ipa: "/spɔːt/", icon: "football",
          chunks: [{ t: "sp", s: "/sp/", k: "d" }, { t: "or", s: "/ɔː/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "or 发 /ɔː/，do some sports = 做些体育运动！",
          exampleEn: "Great! Let's do some sports.", exampleZh: "太棒了！我们一起做些运动吧。"
        },
        {
          id: "w-u3-walk", en: "walk", pos: "v./n.", zh: "散步，行走，步行", ipa: "/wɔːk/", icon: "park",
          chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "alk", s: "/ɔːk/", k: "d" }],
          tip: "字母 l 不发音！take a walk = 去散步！",
          exampleEn: "I often take a walk in the park.", exampleZh: "我经常在公园里散步。"
        },
        {
          id: "w-u3-community", en: "community", pos: "n.", zh: "社区，团体，社会", ipa: "/kəˈmjuːnəti/", icon: "community",
          chunks: [{ t: "com", s: "/kə/", k: "c" }, { t: "mu", s: "/mjuː/", k: "v" }, { t: "nity", s: "/nəti/", k: "s" }],
          tip: "Unit 3 & Unit 4 超核心主题词：我们居住的“社区”！",
          exampleEn: "I love my community very much.", exampleZh: "我非常爱我的社区。"
        },
        {
          id: "w-u3-favourite", en: "favourite", pos: "adj./n.", zh: "最喜欢的；特别喜爱的人或物", ipa: "/ˈfeɪvərɪt/", icon: "gift",
          chunks: [{ t: "fa", s: "/feɪ/", k: "v" }, { t: "vou", s: "/və/", k: "c" }, { t: "rite", s: "/rɪt/", k: "s" }],
          tip: "英式拼法 favourite（美式 favorite），表达最爱必用！",
          exampleEn: "My favourite place is the library.", exampleZh: "我最喜欢的地方是图书馆。"
        },
        {
          id: "w-u3-place", en: "place", pos: "n./v.", zh: "地方，场所，位置；放置", ipa: "/pleɪs/", icon: "community",
          chunks: [{ t: "pl", s: "/pl/", k: "d" }, { t: "a", s: "/eɪ/", k: "v" }, { t: "ce", s: "/s/", k: "s" }],
          tip: "a_e 魔法 e 发 /eɪ/，ce 发 /s/！",
          exampleEn: "The park is a quiet place.", exampleZh: "公园是一个安静的地方。"
        },
        {
          id: "w-u3-photo", en: "photo", pos: "n.", zh: "照片，相片", ipa: "/ˈfəʊtəʊ/", icon: "photo",
          chunks: [{ t: "ph", s: "/f/", k: "d" }, { t: "o", s: "/əʊ/", k: "v" }, { t: "to", s: "/təʊ/", k: "s" }],
          tip: "ph 组合发 /f/（提前预热 Unit 4 语音 ph）！",
          exampleEn: "There are many old photos in the museum.", exampleZh: "博物馆里有许多老照片。"
        },
        {
          id: "w-u3-story", en: "story", pos: "n.", zh: "故事，小说，经历", ipa: "/ˈstɔːri/", icon: "book",
          chunks: [{ t: "st", s: "/st/", k: "d" }, { t: "o", s: "/ɔː/", k: "v" }, { t: "ry", s: "/ri/", k: "s" }],
          tip: "复数要改 y 为 i 加 es：stories！",
          exampleEn: "I like reading funny stories.", exampleZh: "我喜欢读有趣的故事。"
        },
        {
          id: "w-u3-buy", en: "buy", pos: "v.", zh: "购买，买", ipa: "/baɪ/", icon: "shop",
          chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "uy", s: "/aɪ/", k: "d" }],
          tip: "和 bye(再见) 读音一模一样，都是 /baɪ/！",
          exampleEn: "We can buy books in this shop.", exampleZh: "我们可以在这家店里买书。"
        }
      ],
      sentences: [
        {
          id: "s-u3-1", zh: "那里有一个游乐场。", en: "There is a playground.",
          tip: "介绍社区里“有一个……”用 There is a + 单数名词！",
          bricks: [
            { en: "There", zh: "存在/有", color: "yellow", role: "引导词" },
            { en: "is", zh: "是(单数)", color: "red", role: "be动词" },
            { en: "a playground.", zh: "一个游乐场", color: "green", role: "单数地点" }
          ]
        },
        {
          id: "s-u3-2", zh: "我们社区里有一座图书馆。", en: "There is a library in our community.",
          tip: "英语中地点状语（in our community）通常放在句子最后面！",
          bricks: [
            { en: "There is", zh: "有(单数)", color: "red", role: "存在句" },
            { en: "a library", zh: "一座图书馆", color: "green", role: "物品/地点" },
            { en: "in our community.", zh: "在我们社区里", color: "purple", role: "大地点" }
          ]
        },
        {
          id: "s-u3-3", zh: "公园里有许多人。", en: "There are many people in the park.",
          tip: "many people 是复数，所以 There 后面必须配复数积木 are！",
          bricks: [
            { en: "There", zh: "存在/有", color: "yellow", role: "引导词" },
            { en: "are", zh: "是(复数)", color: "orange", role: "复数be" },
            { en: "many people", zh: "许多人", color: "blue", role: "复数名词" },
            { en: "in the park.", zh: "在公园里", color: "green", role: "地点" }
          ]
        },
        {
          id: "s-u3-4", zh: "让我们做些体育运动吧。", en: "Let's do some sports.",
          tip: "Let's = Let us，提出一起行动的建议，后接动词原形 do！",
          bricks: [
            { en: "Let's", zh: "让我们", color: "yellow", role: "建议" },
            { en: "do", zh: "做", color: "red", role: "动作" },
            { en: "some sports.", zh: "一些运动", color: "green", role: "活动" }
          ]
        },
        {
          id: "s-u3-5", zh: "我经常在那里散步。", en: "I often take a walk there.",
          tip: "take a walk = 散步，there 本身就是副词，前面不加 in/to！",
          bricks: [
            { en: "I", zh: "我", color: "blue", role: "主角" },
            { en: "often", zh: "经常", color: "purple", role: "频率" },
            { en: "take a walk", zh: "散步", color: "red", role: "动作短语" },
            { en: "there.", zh: "在那里", color: "green", role: "地点" }
          ]
        }
      ],
      hinge: {
        title: "乐高语法机关：There is (单数) ↔ There are (复数)",
        explain: "介绍社区有“1 个地方/东西”用 There is a ...；有“很多个”必须切换成 There are + 复数名词！",
        stateA: {
          label: "单个设施（There is）",
          bricks: [
            { en: "There", zh: "有", color: "yellow" },
            { en: "is", zh: "是(单数)", color: "red" },
            { en: "a park", zh: "一个公园", color: "green" },
            { en: "in our community.", zh: "在我们社区里", color: "purple" }
          ],
          full: "There is a park in our community."
        },
        stateB: {
          label: "多个事物（There are）",
          bricks: [
            { en: "There", zh: "有", color: "yellow" },
            { en: "are", zh: "是(复数)", color: "orange" },
            { en: "so many books", zh: "好多书(复数)", color: "green" },
            { en: "in the library.", zh: "在图书馆里", color: "purple" }
          ],
          full: "There are so many books in the library."
        },
        makePrompt: {
          goal: "用「There is a ...」或「There are ...」介绍你家附近的社区！",
          placeholder: "例如：There is a library in our community. 或 There are many shops.",
          keywords: ["there is", "there are"],
          slots: [
            { label: "选单复数开头", options: ["There is", "There are"] },
            { label: "选设施/事物", options: ["a playground", "a hospital", "a bus stop", "many people", "many books"] },
            { label: "选社区地点", options: ["in our community.", "in the park.", "in the library.", "over there."] }
          ]
        }
      }
    },

    {
      id: "pep-g4-u4",
      track: "PEP 四年级上册 Unit 4",
      title: "🚒 Unit 4 · Helping in the community",
      subtitle: "课后完整 14 词：社区英雄职业与现在进行时 be+doing（语音 ph）",
      color: "#dc2626",
      levelTag: "四上 Unit 4",
      words: [
        {
          id: "w-u4-firefighter", en: "firefighter", pos: "n.", zh: "消防队员，消防员", ipa: "/ˈfaɪəfaɪtə/", icon: "firefighter",
          chunks: [{ t: "fire", s: "火", k: "s" }, { t: "fighter", s: "战士", k: "s" }],
          tip: "超酷合成词：fire(火) + fighter(战士) = 与火战斗的消防员！",
          exampleEn: "Our neighbour is a firefighter.", exampleZh: "我们的邻居是一名消防员。"
        },
        {
          id: "w-u4-why", en: "why", pos: "adv.", zh: "为什么，为何", ipa: "/waɪ/", icon: "speech",
          chunks: [{ t: "wh", s: "/w/", k: "d" }, { t: "y", s: "/aɪ/", k: "v" }],
          tip: "提问原因用 Why?，回答常用 Because...！",
          exampleEn: "Why do you like firefighters?", exampleZh: "你为什么喜欢消防员？"
        },
        {
          id: "w-u4-driver", en: "driver", pos: "n.", zh: "司机，驾驶员", ipa: "/ˈdraɪvə/", icon: "driver",
          chunks: [{ t: "driv", s: "驾驶", k: "s" }, { t: "er", s: "人", k: "s" }],
          tip: "drive(开车) + r = 司机！school bus driver = 校车司机！",
          exampleEn: "He is a school bus driver.", exampleZh: "他是一名校车司机。"
        },
        {
          id: "w-u4-cleaner", en: "cleaner", pos: "n.", zh: "清洁工，保洁员；清洁剂", ipa: "/ˈkliːnə/", icon: "cleaner",
          chunks: [{ t: "clean", s: "打扫", k: "s" }, { t: "er", s: "人", k: "s" }],
          tip: "Unit 1 的 clean(打扫) + er(人) = 清洁工！",
          exampleEn: "The cleaner keeps our park clean.", exampleZh: "清洁工让我们的公园保持整洁。"
        },
        {
          id: "w-u4-cook", en: "cook", pos: "n./v.", zh: "厨师，炊事员；烹饪，做饭", ipa: "/kʊk/", icon: "cook",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "oo", s: "/ʊ/", k: "d" }, { t: "k", s: "/k/", k: "c" }],
          tip: "注意！cook 本身就是“厨师”（千万不要加 er，cooker 是锅/炊具！）",
          exampleEn: "My uncle is a great cook.", exampleZh: "我叔叔是一位很棒的厨师。"
        },
        {
          id: "w-u4-delivery-worker", en: "delivery worker", pos: "n.", zh: "快递员，配送员", ipa: "/dɪˈlɪvəri ˈwɜːkə/", icon: "delivery",
          chunks: [{ t: "delivery", s: "投递/快递", k: "s" }, { t: "worker", s: "工作者", k: "s" }],
          tip: "delivery(投递) + worker(人员) = 每天帮大家送包裹的快递员！",
          exampleEn: "The delivery worker is very busy.", exampleZh: "快递员非常忙碌。"
        },
        {
          id: "w-u4-police-officer", en: "police officer", pos: "n.", zh: "警察，警员", ipa: "/pəˈliːs ˈɒfɪsə/", icon: "policeman",
          chunks: [{ t: "police", s: "警察", k: "s" }, { t: "officer", s: "警官", k: "s" }],
          tip: "男女警察都可以叫 police officer，超实用！",
          exampleEn: "That police officer helps us cross the street.", exampleZh: "那位警察帮我们过马路。"
        },
        {
          id: "w-u4-a-lot-of", en: "a lot of", pos: "det. phr.", zh: "大量，许多", ipa: "/ə lɒt əv/", icon: "gift",
          chunks: [{ t: "a", s: "/ə/", k: "v" }, { t: "lot", s: "/lɒt/", k: "s" }, { t: "of", s: "/əv/", k: "s" }],
          tip: "万能“许多”词组：a lot of books / a lot of water 都能接！",
          exampleEn: "Volunteers help a lot of old people.", exampleZh: "志愿者帮助了许多老人。"
        },
        {
          id: "w-u4-now", en: "now", pos: "adv.", zh: "现在，此刻，目前", ipa: "/naʊ/", icon: "watch",
          chunks: [{ t: "n", s: "/n/", k: "c" }, { t: "ow", s: "/aʊ/", k: "d" }],
          tip: "看到 now（现在）就是信号灯：句子要用现在进行时 be + doing！",
          exampleEn: "They are cleaning the room now.", exampleZh: "他们现在正在打扫房间。"
        },
        {
          id: "w-u4-make-the-bed", en: "make the bed", pos: "v. phr.", zh: "铺床，整理床铺", ipa: "/meɪk ðə bed/", icon: "bedroom",
          chunks: [{ t: "make", s: "整理", k: "s" }, { t: "the", s: "这", k: "s" }, { t: "bed", s: "床", k: "s" }],
          tip: "固定短语！正在铺床时 make 要去 e 加 ing：making the bed！",
          exampleEn: "Chen Jie is making the bed.", exampleZh: "陈洁正在铺床。"
        },
        {
          id: "w-u4-old", en: "old", pos: "adj.", zh: "过去的，年纪大的，老的，旧的", ipa: "/əʊld/", icon: "family",
          chunks: [{ t: "o", s: "/əʊ/", k: "v" }, { t: "ld", s: "/ld/", k: "d" }],
          tip: "反义词是 young(年轻的) 或 new(新的)！old people's home = 养老院！",
          exampleEn: "He is singing old songs.", exampleZh: "他正在唱老歌。"
        },
        {
          id: "w-u4-tell", en: "tell", pos: "v.", zh: "讲述，告诉，辨别", ipa: "/tel/", icon: "speech",
          chunks: [{ t: "t", s: "/t/", k: "c" }, { t: "e", s: "/e/", k: "v" }, { t: "ll", s: "/l/", k: "c" }],
          tip: "tell a story / tell funny stories = 讲故事！",
          exampleEn: "Binbin is telling funny stories.", exampleZh: "彬彬正在讲有趣的故事。"
        },
        {
          id: "w-u4-everyone", en: "everyone", pos: "pron.", zh: "每人，人人，大家", ipa: "/ˈevriwʌn/", icon: "community",
          chunks: [{ t: "every", s: "每一个", k: "s" }, { t: "one", s: "人", k: "s" }],
          tip: "合成词：every + one = 每个人！作主语时当单数配 is！",
          exampleEn: "Everyone is so happy!", exampleZh: "每个人都好开心！"
        },
        {
          id: "w-u4-ms", en: "Ms", pos: "n.", zh: "女士（不指明婚否，用于姓氏前）", ipa: "/mɪz/", icon: "teacher",
          chunks: [{ t: "M", s: "/m/", k: "c" }, { t: "s", s: "/z/", k: "c" }],
          tip: "首字母必须大写 M，读 /mɪz/，称呼女老师或阿姨超礼貌！",
          exampleEn: "Ms Lu is a kind nurse.", exampleZh: "陆女士是一位善良的护士。"
        }
      ],
      sentences: [
        {
          id: "s-u4-1", zh: "我们的邻居是一名消防员。", en: "Our neighbour is a firefighter.",
          tip: "Our(我们的) + 名词作主语，单数配 is！",
          bricks: [
            { en: "Our neighbour", zh: "我们的邻居", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "a firefighter.", zh: "一名消防员", color: "green", role: "职业" }
          ]
        },
        {
          id: "s-u4-2", zh: "他是一名校车司机。", en: "He is a school bus driver.",
          tip: "school bus driver（校车司机）三个名词搭在一起当职业名！",
          bricks: [
            { en: "He", zh: "他", color: "blue", role: "主角" },
            { en: "is", zh: "是", color: "red", role: "连接" },
            { en: "a school bus driver.", zh: "一名校车司机", color: "green", role: "职业" }
          ]
        },
        {
          id: "s-u4-3", zh: "陈洁正在铺床。", en: "Chen Jie is making the bed.",
          tip: "现在进行时公式：主语 + is/are + 动词-ing！make 去 e 变 making！",
          bricks: [
            { en: "Chen Jie", zh: "陈洁", color: "blue", role: "单数主角" },
            { en: "is", zh: "正在(单数)", color: "red", role: "be动词" },
            { en: "making", zh: "整理(ing)", color: "orange", role: "进行动作" },
            { en: "the bed.", zh: "床铺", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-u4-4", zh: "他正在唱老歌。", en: "He is singing old songs.",
          tip: "sing 直接加 ing 变 singing，千万别漏掉前面的 is！",
          bricks: [
            { en: "He", zh: "他", color: "blue", role: "主角" },
            { en: "is", zh: "正在", color: "red", role: "be动词" },
            { en: "singing", zh: "唱(ing)", color: "orange", role: "进行动作" },
            { en: "old songs.", zh: "老歌", color: "green", role: "内容" }
          ]
        },
        {
          id: "s-u4-5", zh: "他们正在打扫房间。", en: "They are cleaning the room.",
          tip: "复数主角 They（他们）必须配 are + 动词-ing！",
          bricks: [
            { en: "They", zh: "他们", color: "blue", role: "复数主角" },
            { en: "are", zh: "正在(复数)", color: "red", role: "be动词" },
            { en: "cleaning", zh: "打扫(ing)", color: "orange", role: "进行动作" },
            { en: "the room.", zh: "房间", color: "green", role: "地点" }
          ]
        }
      ],
      hinge: {
        title: "乐高语法机关：现在进行时 be (is/are) + 动词-ing",
        explain: "描述“此刻正在做的事”，一定要让 be 动词（is/are）和动词 -ing 双剑合璧！漏掉任何一个积木都不完整！",
        stateA: {
          label: "单数主角正在做（is + doing）",
          bricks: [
            { en: "Chen Jie", zh: "陈洁", color: "blue" },
            { en: "is", zh: "正在(单数)", color: "red" },
            { en: "making the bed", zh: "铺床(ing)", color: "orange" },
            { en: "now.", zh: "现在", color: "purple" }
          ],
          full: "Chen Jie is making the bed now."
        },
        stateB: {
          label: "复数主角正在做（are + doing）",
          bricks: [
            { en: "They", zh: "他们", color: "blue" },
            { en: "are", zh: "正在(复数)", color: "red" },
            { en: "telling funny stories", zh: "讲趣事(ing)", color: "orange" },
            { en: "now.", zh: "现在", color: "purple" }
          ],
          full: "They are telling funny stories now."
        },
        makePrompt: {
          goal: "用「主语 + is/are + 动词-ing」造一个正在社区帮忙的句子！",
          placeholder: "例如：He is cleaning the room. 或 They are singing old songs.",
          keywords: ["is", "are", "ing"],
          slots: [
            { label: "选主角+be", options: ["He is", "She is", "They are", "We are"] },
            { label: "选正在做的事", options: ["making the bed.", "cleaning the room.", "singing old songs.", "telling funny stories.", "helping old people."] }
          ]
        }
      }
    },

    {
      id: "pep-g4-u5",
      track: "PEP 四年级上册 Unit 5",
      title: "⛅ Unit 5 · The weather and us",
      subtitle: "课后完整 24 词：天气变化、气温活动与 can/can't 句型（语音 th）",
      color: "#0284c7",
      levelTag: "四上 Unit 5",
      words: [
        {
          id: "w-u5-speak", en: "speak", pos: "v.", zh: "说话，发言，讲（某种语言）", ipa: "/spiːk/", icon: "speech",
          chunks: [{ t: "sp", s: "/sp/", k: "d" }, { t: "ea", s: "/iː/", k: "d" }, { t: "k", s: "/k/", k: "c" }],
          tip: "打电话常用 This is ... speaking!（我是……）",
          exampleEn: "Hello! Mark speaking.", exampleZh: "你好！我是马克（电话用语）。"
        },
        {
          id: "w-u5-weather", en: "weather", pos: "n.", zh: "天气，气象", ipa: "/ˈweðə/", icon: "weather",
          chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "ea", s: "/e/", k: "v" }, { t: "ther", s: "/ðə/", k: "s" }],
          tip: "Unit 5 核心词！注意 ea 发短音 /e/，th 咬舌发 /ð/！",
          exampleEn: "What's the weather like in Sydney?", exampleZh: "悉尼的天气怎么样？"
        },
        {
          id: "w-u5-sunny", en: "sunny", pos: "adj.", zh: "阳光充足的，晴朗的", ipa: "/ˈsʌni/", icon: "sun",
          chunks: [{ t: "sun", s: "太阳", k: "s" }, { t: "ny", s: "/ni/", k: "s" }],
          tip: "sun(太阳) 双写 n 加 y = 晴朗的！",
          exampleEn: "It's sunny and warm today.", exampleZh: "今天晴朗又温暖。"
        },
        {
          id: "w-u5-hot", en: "hot", pos: "adj.", zh: "热的，炎热的；辣的", ipa: "/hɒt/", icon: "sun",
          chunks: [{ t: "h", s: "/h/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "t", s: "/t/", k: "c" }],
          tip: "反义词是 cold(冷的)！hot dog = 热狗！",
          exampleEn: "It is very hot in summer.", exampleZh: "夏天非常热。"
        },
        {
          id: "w-u5-bad", en: "bad", pos: "adj.", zh: "令人不快的，坏的，糟糕的", ipa: "/bæd/", icon: "rainy",
          chunks: [{ t: "b", s: "/b/", k: "c" }, { t: "a", s: "/æ/", k: "v" }, { t: "d", s: "/d/", k: "c" }],
          tip: "短元音 a 发 /æ/，That's not bad! = 那还不错！",
          exampleEn: "That's not too bad.", exampleZh: "那还不算太糟。"
        },
        {
          id: "w-u5-cold", en: "cold", pos: "adj./n.", zh: "冷的，寒冷的；感冒", ipa: "/kəʊld/", icon: "snow",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "old", s: "/əʊld/", k: "d" }],
          tip: "c + old(老的) = cold(冷的)！",
          exampleEn: "It's cold and snowy in Beijing.", exampleZh: "北京又冷又下雪。"
        },
        {
          id: "w-u5-windy", en: "windy", pos: "adj.", zh: "多风的，风大的", ipa: "/ˈwɪndi/", icon: "windy",
          chunks: [{ t: "wind", s: "风", k: "s" }, { t: "y", s: "/i/", k: "v" }],
          tip: "wind(风) + y = 多风的！刮风最适合放风筝！",
          exampleEn: "It's cool and windy. Let's fly a kite!", exampleZh: "天气凉爽有风，我们去放风筝吧！"
        },
        {
          id: "w-u5-cloudy", en: "cloudy", pos: "adj.", zh: "多云的，阴天的", ipa: "/ˈklaʊdi/", icon: "cloudy",
          chunks: [{ t: "cloud", s: "云", k: "s" }, { t: "y", s: "/i/", k: "v" }],
          tip: "cloud(云) + y = 多云的！ou 发 /aʊ/！",
          exampleEn: "It is cloudy today.", exampleZh: "今天是多云天气。"
        },
        {
          id: "w-u5-rainy", en: "rainy", pos: "adj.", zh: "阴雨的，多雨的", ipa: "/ˈreɪni/", icon: "rainy",
          chunks: [{ t: "rain", s: "雨", k: "s" }, { t: "y", s: "/i/", k: "v" }],
          tip: "rain(雨) + y = 多雨的！",
          exampleEn: "On rainy days, we can read at home.", exampleZh: "下雨天，我们可以在家看书。"
        },
        {
          id: "w-u5-snowy", en: "snowy", pos: "adj.", zh: "多雪的，下雪的", ipa: "/ˈsnəʊi/", icon: "snow",
          chunks: [{ t: "snow", s: "雪", k: "s" }, { t: "y", s: "/i/", k: "v" }],
          tip: "snow(雪) + y = 下雪的！记住天气形容词大都以 -y 结尾！",
          exampleEn: "It's cold and snowy today.", exampleZh: "今天又冷又下雪。"
        },
        {
          id: "w-u5-cool", en: "cool", pos: "adj.", zh: "凉爽的，凉快的；酷的", ipa: "/kuːl/", icon: "windy",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "oo", s: "/uː/", k: "d" }, { t: "l", s: "/l/", k: "c" }],
          tip: "oo 发长音 /uː/，既能夸天气凉爽也能夸人“好酷”！",
          exampleEn: "It's cool and sunny in autumn.", exampleZh: "秋天凉爽又晴朗。"
        },
        {
          id: "w-u5-warm", en: "warm", pos: "adj./v.", zh: "温暖的，暖和的；使温暖", ipa: "/wɔːm/", icon: "sun",
          chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "ar", s: "/ɔː/", k: "d" }, { t: "m", s: "/m/", k: "c" }],
          tip: "w 后面的 ar 发 /ɔː/，春天的太阳暖洋洋 warm！",
          exampleEn: "It is warm in spring.", exampleZh: "春天很温暖。"
        },
        {
          id: "w-u5-tomorrow", en: "tomorrow", pos: "adv./n.", zh: "在明天；明天", ipa: "/təˈmɒrəʊ/", icon: "watch",
          chunks: [{ t: "to", s: "/tə/", k: "c" }, { t: "mor", s: "/mɒ/", k: "v" }, { t: "row", s: "/rəʊ/", k: "s" }],
          tip: "记住双写 r（tomorrow），和 today(今天) 一对记！",
          exampleEn: "It will be sunny tomorrow.", exampleZh: "明天将会是晴天。"
        },
        {
          id: "w-u5-rain", en: "rain", pos: "v./n.", zh: "下雨；雨，雨水", ipa: "/reɪn/", icon: "rainy",
          chunks: [{ t: "r", s: "/r/", k: "c" }, { t: "ai", s: "/eɪ/", k: "d" }, { t: "n", s: "/n/", k: "c" }],
          tip: "ai 发 /eɪ/！It's raining now = 现在正在下雨！",
          exampleEn: "It's raining now.", exampleZh: "现在正在下雨。"
        },
        {
          id: "w-u5-closed", en: "closed", pos: "adj.", zh: "关闭的，停业的，关着的", ipa: "/kləʊzd/", icon: "window",
          chunks: [{ t: "clos", s: "关", k: "s" }, { t: "ed", s: "/d/", k: "s" }],
          tip: "close(关) + d = 关着的，反义词是 open(开着的)！",
          exampleEn: "Oh no, the library is closed today.", exampleZh: "哦不，图书馆今天闭馆了。"
        },
        {
          id: "w-u5-film", en: "film", pos: "n.", zh: "电影，影片，胶卷", ipa: "/fɪlm/", icon: "film",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "lm", s: "/lm/", k: "d" }],
          tip: "see a film = 看电影（和 watch a movie 同义）！",
          exampleEn: "Let's go and see a film.", exampleZh: "我们去看一场电影吧。"
        },
        {
          id: "w-u5-idea", en: "idea", pos: "n.", zh: "想法，主意，办法", ipa: "/aɪˈdɪə/", icon: "light",
          chunks: [{ t: "i", s: "/aɪ/", k: "v" }, { t: "de", s: "/dɪ/", k: "c" }, { t: "a", s: "/ə/", k: "v" }],
          tip: "赞同别人提议时超地道口语：That's a good idea!（好主意！）",
          exampleEn: "That's a good idea!", exampleZh: "那真是个好主意！"
        },
        {
          id: "w-u5-fly", en: "fly", pos: "v./n.", zh: "操纵（风筝等），飞；苍蝇", ipa: "/flaɪ/", icon: "kite",
          chunks: [{ t: "fl", s: "/fl/", k: "d" }, { t: "y", s: "/aɪ/", k: "v" }],
          tip: "结尾 y 发 /aɪ/，fly a kite = 放风筝！",
          exampleEn: "We can fly a kite in the park.", exampleZh: "我们可以在公园里放风筝。"
        },
        {
          id: "w-u5-kite", en: "kite", pos: "n.", zh: "风筝", ipa: "/kaɪt/", icon: "kite",
          chunks: [{ t: "k", s: "/k/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "te", s: "/t/", k: "d" }],
          tip: "魔法 e 结构 i_e，i 读本名 /aɪ/！",
          exampleEn: "Look at my big red kite!", exampleZh: "看我的大红风筝！"
        },
        {
          id: "w-u5-snowman", en: "snowman", pos: "n.", zh: "雪人", ipa: "/ˈsnəʊmæn/", icon: "snowman",
          chunks: [{ t: "snow", s: "雪", k: "s" }, { t: "man", s: "人", k: "s" }],
          tip: "合成词：snow(雪) + man(人) = 雪人！make a snowman = 堆雪人！",
          exampleEn: "We can make a snowman on snowy days.", exampleZh: "下雪天我们可以堆雪人。"
        },
        {
          id: "w-u5-fun", en: "fun", pos: "n./adj.", zh: "享乐，乐趣；有趣的", ipa: "/fʌn/", icon: "toy",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "u", s: "/ʌ/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
          tip: "have fun = 玩得开心！和 sun(太阳) 押韵！",
          exampleEn: "We have fun in the snow.", exampleZh: "我们在雪地里玩得很开心。"
        },
        {
          id: "w-u5-their", en: "their", pos: "pron./det.", zh: "他们的，她们的，它们的", ipa: "/ðeə/", icon: "family",
          chunks: [{ t: "th", s: "/ð/", k: "d" }, { t: "eir", s: "/eə/", k: "d" }],
          tip: "和 Unit 3 的 there 读音一模一样，但 their 后面要接名词（their kites）！",
          exampleEn: "They are flying their kites.", exampleZh: "他们正在放他们的风筝。"
        },
        {
          id: "w-u5-swim", en: "swim", pos: "v./n.", zh: "游泳", ipa: "/swɪm/", icon: "swim",
          chunks: [{ t: "sw", s: "/sw/", k: "d" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "m", s: "/m/", k: "c" }],
          tip: "注意现在分词要双写 m：swimming！",
          exampleEn: "I can swim in the pool.", exampleZh: "我可以在泳池里游泳。"
        },
        {
          id: "w-u5-sydney", en: "Sydney", pos: "n.", zh: "悉尼（澳大利亚城市）", ipa: "/ˈsɪdni/", icon: "weather",
          chunks: [{ t: "Syd", s: "/sɪd/", k: "s" }, { t: "ney", s: "/ni/", k: "s" }],
          tip: "地名首字母永远大写 S！南半球悉尼和北京的季节刚好相反哦！",
          exampleEn: "It's hot and sunny in Sydney.", exampleZh: "悉尼又热又晴朗。"
        }
      ],
      sentences: [
        {
          id: "s-u5-1", zh: "悉尼的天气怎么样？", en: "What's the weather like in Sydney?",
          tip: "问天气黄金句型：What's the weather like in + 城市？（like 在这里意为“像……一样”）",
          bricks: [
            { en: "What's", zh: "怎么样", color: "yellow", role: "提问" },
            { en: "the weather", zh: "天气", color: "blue", role: "主角" },
            { en: "like", zh: "像", color: "purple", role: "介词" },
            { en: "in Sydney?", zh: "在悉尼", color: "green", role: "地点" }
          ]
        },
        {
          id: "s-u5-2", zh: "今天凉爽又晴朗。", en: "It's cool and sunny today.",
          tip: "说天气永远用 It's 做开头（It 代表天气）+ 天气形容词！",
          bricks: [
            { en: "It's", zh: "天气是", color: "blue", role: "天气主语" },
            { en: "cool and sunny", zh: "凉爽又晴朗的", color: "green", role: "天气词" },
            { en: "today.", zh: "今天", color: "purple", role: "时间" }
          ]
        },
        {
          id: "s-u5-3", zh: "现在正在下雨。", en: "It's raining now.",
          tip: "It's raining = It is raining，表示“此刻正在下雨”！",
          bricks: [
            { en: "It's", zh: "天正在", color: "blue", role: "主语+be" },
            { en: "raining", zh: "下雨(ing)", color: "orange", role: "进行动作" },
            { en: "now.", zh: "现在", color: "purple", role: "时间" }
          ]
        },
        {
          id: "s-u5-4", zh: "我们不能在公园打篮球。", en: "We can't play basketball in the park.",
          tip: "can't = cannot（不能），后面依然直接跟动词原形 play！",
          bricks: [
            { en: "We", zh: "我们", color: "blue", role: "主角" },
            { en: "can't", zh: "不能", color: "orange", role: "否定情态" },
            { en: "play basketball", zh: "打篮球", color: "red", role: "动作" },
            { en: "in the park.", zh: "在公园里", color: "green", role: "地点" }
          ]
        },
        {
          id: "s-u5-5", zh: "我们去看一场电影吧。", en: "Let's go and see a film.",
          tip: "下雨天去不了户外，用 Let's go and ... 提个室内好主意！",
          bricks: [
            { en: "Let's", zh: "让我们", color: "yellow", role: "建议" },
            { en: "go and see", zh: "去看", color: "red", role: "动作" },
            { en: "a film.", zh: "一场电影", color: "green", role: "活动" }
          ]
        }
      ],
      hinge: {
        title: "乐高语法机关：天气决定行动 — We can ↔ We can't",
        explain: "好天气用 can（能够），坏天气用 can't（不能），两者后面都要接动词原形！点击翻转看看下雨天和晴天怎么换活动！",
        stateA: {
          label: "晴天 / 刮风（We can...）",
          bricks: [
            { en: "We", zh: "我们", color: "blue" },
            { en: "can", zh: "可以", color: "red" },
            { en: "fly a kite", zh: "放风筝", color: "green" },
            { en: "in the park.", zh: "在公园里", color: "purple" }
          ],
          full: "We can fly a kite in the park."
        },
        stateB: {
          label: "下雨天（We can't...）",
          bricks: [
            { en: "We", zh: "我们", color: "blue" },
            { en: "can't", zh: "不能", color: "orange" },
            { en: "play basketball", zh: "打篮球", color: "green" },
            { en: "in the park.", zh: "在公园里", color: "purple" }
          ],
          full: "We can't play basketball in the park."
        },
        makePrompt: {
          goal: "用「It's + 天气」或「We can / can't + 活动」描述不同天气能做什么！",
          placeholder: "例如：It's snowy. We can make a snowman. 或 We can't swim today.",
          keywords: ["can", "can't", "it's"],
          slots: [
            { label: "选天气/主语", options: ["It's sunny. We can", "It's windy. We can", "It's snowy. We can", "It's rainy. We can't"] },
            { label: "选活动", options: ["play basketball.", "fly a kite.", "make a snowman.", "see a film.", "swim in the pool."] }
          ]
        }
      }
    },

    {
      id: "pep-g4-u6",
      track: "PEP 四年级上册 Unit 6",
      title: "🍂 Unit 6 · Changing for the seasons",
      subtitle: "课后完整 21 词：四季名称、衣物穿搭与 Whose 物主句型（语音 wh）",
      color: "#d97706",
      levelTag: "四上 Unit 6",
      words: [
        {
          id: "w-u6-whose", en: "whose", pos: "pron./det.", zh: "谁的", ipa: "/huːz/", icon: "speech",
          chunks: [{ t: "wh", s: "/h/", k: "d" }, { t: "ose", s: "/uːz/", k: "d" }],
          tip: "Unit 6 核心语音 wh：遇到字母 o 时，wh 发 /h/（如 who / whose）！",
          exampleEn: "Whose sweater is this?", exampleZh: "这件毛衣是谁的？"
        },
        {
          id: "w-u6-sweater", en: "sweater", pos: "n.", zh: "毛衣，针织套衫", ipa: "/ˈswetə/", icon: "sweater",
          chunks: [{ t: "sw", s: "/sw/", k: "d" }, { t: "ea", s: "/e/", k: "v" }, { t: "ter", s: "/tə/", k: "s" }],
          tip: "和 weather 一样，ea 在这里发短音 /e/！",
          exampleEn: "This warm sweater is my dad's.", exampleZh: "这件暖和的毛衣是我爸爸的。"
        },
        {
          id: "w-u6-sock", en: "sock", pos: "n.", zh: "短袜，袜子", ipa: "/sɒk/", icon: "sock",
          chunks: [{ t: "s", s: "/s/", k: "c" }, { t: "o", s: "/ɒ/", k: "v" }, { t: "ck", s: "/k/", k: "d" }],
          tip: "袜子通常成双出现，所以常说 socks（配 are these / They're）！",
          exampleEn: "Whose socks are these?", exampleZh: "这些袜子是谁的？"
        },
        {
          id: "w-u6-mine", en: "mine", pos: "pron.", zh: "我的（名词性物主代词）", ipa: "/maɪn/", icon: "friendly",
          chunks: [{ t: "m", s: "/m/", k: "c" }, { t: "i", s: "/aɪ/", k: "v" }, { t: "ne", s: "/n/", k: "d" }],
          tip: "魔法口诀：mine = my + 名词！后面不再加名词，直接当句尾！",
          exampleEn: "They're mine.", exampleZh: "它们是我的。"
        },
        {
          id: "w-u6-wear", en: "wear", pos: "v.", zh: "穿，戴，佩戴", ipa: "/weə/", icon: "coat",
          chunks: [{ t: "w", s: "/w/", k: "c" }, { t: "ear", s: "/eə/", k: "d" }],
          tip: "wear 既能表示“穿衣服”也能表示“戴手套/帽子/眼镜”！",
          exampleEn: "Wear a warm coat today.", exampleZh: "今天穿一件暖和的外套。"
        },
        {
          id: "w-u6-shirt", en: "shirt", pos: "n.", zh: "衬衫，衬衣", ipa: "/ʃɜːt/", icon: "shirt",
          chunks: [{ t: "sh", s: "/ʃ/", k: "d" }, { t: "ir", s: "/ɜː/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "sh + ir(/ɜː/) + t，和《新概念1》Lesson 11 完美联动！",
          exampleEn: "Can I wear this new shirt today?", exampleZh: "我今天能穿这件新衬衫吗？"
        },
        {
          id: "w-u6-coat", en: "coat", pos: "n.", zh: "大衣，外套，上衣", ipa: "/kəʊt/", icon: "coat",
          chunks: [{ t: "c", s: "/k/", k: "c" }, { t: "oa", s: "/əʊ/", k: "d" }, { t: "t", s: "/t/", k: "c" }],
          tip: "oa 发 /əʊ/，冬天保暖必穿外套！",
          exampleEn: "Put on your coat. It's cold.", exampleZh: "穿上你的外套，天很冷。"
        },
        {
          id: "w-u6-dress", en: "dress", pos: "n./v.", zh: "连衣裙，礼服；穿衣", ipa: "/dres/", icon: "dress",
          chunks: [{ t: "dr", s: "/dr/", k: "d" }, { t: "e", s: "/e/", k: "v" }, { t: "ss", s: "/s/", k: "c" }],
          tip: "dr 组合发 /dr/，夏天常穿连衣裙！",
          exampleEn: "I wear my blue dress in summer.", exampleZh: "我夏天穿我的蓝色连衣裙。"
        },
        {
          id: "w-u6-which", en: "which", pos: "pron./det.", zh: "哪一个，哪一些", ipa: "/wɪtʃ/", icon: "speech",
          chunks: [{ t: "wh", s: "/w/", k: "d" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "ch", s: "/tʃ/", k: "d" }],
          tip: "头尾都是双字母组合：wh(/w/) + i + ch(/tʃ/)！",
          exampleEn: "Which season do you like?", exampleZh: "你喜欢哪一个季节？"
        },
        {
          id: "w-u6-season", en: "season", pos: "n.", zh: "季节，时期", ipa: "/ˈsiːzn/", icon: "spring",
          chunks: [{ t: "sea", s: "/siː/", k: "d" }, { t: "son", s: "/zn/", k: "s" }],
          tip: "sea(大海) + son(儿子) = 季节！一年有四个 seasons！",
          exampleEn: "There are four seasons in a year.", exampleZh: "一年有四个季节。"
        },
        {
          id: "w-u6-winter", en: "winter", pos: "n.", zh: "冬天，冬季", ipa: "/ˈwɪntə/", icon: "winter",
          chunks: [{ t: "win", s: "/wɪn/", k: "c" }, { t: "ter", s: "/tə/", k: "s" }],
          tip: "win + ter = 冬天，冬天穿大衣堆雪人！",
          exampleEn: "I like winter because it snows a lot.", exampleZh: "我喜欢冬天，因为经常下雪。"
        },
        {
          id: "w-u6-snow", en: "snow", pos: "v./n.", zh: "下雪；雪，积雪", ipa: "/snəʊ/", icon: "snow",
          chunks: [{ t: "sn", s: "/sn/", k: "d" }, { t: "ow", s: "/əʊ/", k: "d" }],
          tip: "既是动词“下雪”(It snows a lot) 也是名词“雪”(play in the snow)！",
          exampleEn: "I can play in the snow.", exampleZh: "我可以在雪地里玩耍。"
        },
        {
          id: "w-u6-get-together", en: "get together", pos: "v. phr.", zh: "聚会，相聚，聚集", ipa: "/ɡet təˈɡeðə/", icon: "family",
          chunks: [{ t: "get", s: "聚", k: "s" }, { t: "together", s: "在一起", k: "s" }],
          tip: "Unit 1 的 together 再次登场！节日家人相聚就说 get together！",
          exampleEn: "My family gets together and has fun.", exampleZh: "我们一家人聚在一起玩得很开心。"
        },
        {
          id: "w-u6-spring", en: "spring", pos: "n.", zh: "春天，春季；泉水", ipa: "/sprɪŋ/", icon: "spring",
          chunks: [{ t: "spr", s: "/spr/", k: "d" }, { t: "i", s: "/ɪ/", k: "v" }, { t: "ng", s: "/ŋ/", k: "d" }],
          tip: "三连辅音 spr + ing，春天万物复苏，满眼绿色！",
          exampleEn: "Spring is green and full of life.", exampleZh: "春天绿意盎然，充满生机。"
        },
        {
          id: "w-u6-summer", en: "summer", pos: "n.", zh: "夏天，夏季", ipa: "/ˈsʌmə/", icon: "summer",
          chunks: [{ t: "sum", s: "/sʌm/", k: "c" }, { t: "mer", s: "/mə/", k: "s" }],
          tip: "双写 m！夏天蓝天烈日，穿 T 恤和连衣裙！",
          exampleEn: "Summer is hot and the days are long.", exampleZh: "夏天很热，白天很长。"
        },
        {
          id: "w-u6-autumn", en: "autumn", pos: "n.", zh: "秋天，秋季", ipa: "/ˈɔːtəm/", icon: "autumn",
          chunks: [{ t: "au", s: "/ɔː/", k: "d" }, { t: "tumn", s: "/təm/", k: "s" }],
          tip: "注意结尾字母 n 不发音！秋天落叶金黄！",
          exampleEn: "Autumn is orange and cool.", exampleZh: "秋天是橙色的，很凉爽。"
        },
        {
          id: "w-u6-t-shirt", en: "T-shirt", pos: "n.", zh: "T恤衫，短袖汗衫", ipa: "/ˈtiːʃɜːt/", icon: "shirt",
          chunks: [{ t: "T", s: "T字形", k: "c" }, { t: "shirt", s: "衬衫", k: "s" }],
          tip: "摊开像大写字母 T 的衬衫 = T-shirt！注意大写 T 和连字符！",
          exampleEn: "I wear a T-shirt in summer.", exampleZh: "我夏天穿 T 恤衫。"
        },
        {
          id: "w-u6-fall", en: "fall", pos: "v./n.", zh: "落下，跌倒；秋天（美式）", ipa: "/fɔːl/", icon: "leaf",
          chunks: [{ t: "f", s: "/f/", k: "c" }, { t: "all", s: "/ɔːl/", k: "d" }],
          tip: "all 家族（tall/ball/fall）！树叶落下，所以美国人也叫秋天 fall！",
          exampleEn: "The falling leaves are so pretty.", exampleZh: "飘落的树叶真漂亮。"
        },
        {
          id: "w-u6-leaf", en: "leaf", pos: "n.", zh: "叶，树叶（复数 leaves）", ipa: "/liːf/", icon: "leaf",
          chunks: [{ t: "l", s: "/l/", k: "c" }, { t: "ea", s: "/iː/", k: "d" }, { t: "f", s: "/f/", k: "c" }],
          tip: "不规则复数大考点：改 f 为 v 加 es → leaves！",
          exampleEn: "I like the orange leaves in autumn.", exampleZh: "我喜欢秋天橙色的树叶。"
        },
        {
          id: "w-u6-glove", en: "glove", pos: "n.", zh: "手套", ipa: "/ɡlʌv/", icon: "glove",
          chunks: [{ t: "gl", s: "/ɡl/", k: "d" }, { t: "ove", s: "/ʌv/", k: "d" }],
          tip: "g + love(爱) = 手套 glove！和 love 押韵！",
          exampleEn: "Wear your warm gloves in winter.", exampleZh: "冬天戴上你暖和的手套。"
        },
        {
          id: "w-u6-then", en: "then", pos: "adv.", zh: "然后，接着；那时，那么", ipa: "/ðen/", icon: "watch",
          chunks: [{ t: "th", s: "/ð/", k: "d" }, { t: "e", s: "/e/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
          tip: "th 咬舌发 /ð/，讲四季循环时用 Then spring comes again!（然后春天又来了！）",
          exampleEn: "Then spring comes again!", exampleZh: "然后春天又来了！"
        }
      ],
      sentences: [
        {
          id: "s-u6-1", zh: "这件毛衣是谁的？", en: "Whose sweater is this?",
          tip: "问单件物品归属：Whose + 单数物品 + is this?",
          bricks: [
            { en: "Whose", zh: "谁的", color: "yellow", role: "物主提问" },
            { en: "sweater", zh: "毛衣(单数)", color: "green", role: "物品" },
            { en: "is", zh: "是(单数)", color: "red", role: "be动词" },
            { en: "this?", zh: "这件", color: "blue", role: "近指" }
          ]
        },
        {
          id: "s-u6-2", zh: "这些袜子是谁的？", en: "Whose socks are these?",
          tip: "袜子/手套成双出现是复数！is this 要整体变身成 are these！",
          bricks: [
            { en: "Whose", zh: "谁的", color: "yellow", role: "物主提问" },
            { en: "socks", zh: "袜子(复数)", color: "green", role: "复数物品" },
            { en: "are", zh: "是(复数)", color: "orange", role: "复数be" },
            { en: "these?", zh: "这些", color: "blue", role: "复数近指" }
          ]
        },
        {
          id: "s-u6-3", zh: "它们是我的。", en: "They're mine.",
          tip: "回答复数物品用 They're + mine（我的），单数物品用 It's mine！",
          bricks: [
            { en: "They're", zh: "它们是", color: "blue", role: "复数主+be" },
            { en: "mine.", zh: "我的(袜子)", color: "purple", role: "物主代词" }
          ]
        },
        {
          id: "s-u6-4", zh: "你喜欢哪一个季节？", en: "Which season do you like?",
          tip: "在有限选项（四季）中选“哪一个”，用提问魔法块 Which！",
          bricks: [
            { en: "Which season", zh: "哪一个季节", color: "yellow", role: "提问" },
            { en: "do", zh: "助动词", color: "red", role: "疑问帮手" },
            { en: "you", zh: "你", color: "blue", role: "主角" },
            { en: "like?", zh: "喜欢", color: "green", role: "动作" }
          ]
        },
        {
          id: "s-u6-5", zh: "我可以在雪地里玩耍。", en: "I can play in the snow.",
          tip: "in the snow = 在雪地里，说说每个季节你最爱干什么！",
          bricks: [
            { en: "I", zh: "我", color: "blue", role: "主角" },
            { en: "can", zh: "可以", color: "red", role: "情态动词" },
            { en: "play", zh: "玩耍", color: "red", role: "动作" },
            { en: "in the snow.", zh: "在雪地里", color: "green", role: "地点" }
          ]
        }
      ],
      hinge: {
        title: "乐高语法机关：单数 is this ↔ 复数 are these（Whose 物主提问）",
        explain: "问 1 件衣服（sweater/coat/shirt）用 is this → It's mine；问成双衣物（socks/gloves）用 are these → They're mine！",
        stateA: {
          label: "单件衣物（is this）",
          bricks: [
            { en: "Whose", zh: "谁的", color: "yellow" },
            { en: "coat", zh: "外套(单数)", color: "green" },
            { en: "is", zh: "是(单数)", color: "red" },
            { en: "this?", zh: "这件", color: "blue" }
          ],
          full: "Whose coat is this?"
        },
        stateB: {
          label: "成双衣物（are these）",
          bricks: [
            { en: "Whose", zh: "谁的", color: "yellow" },
            { en: "gloves", zh: "手套(复数)", color: "green" },
            { en: "are", zh: "是(复数)", color: "orange" },
            { en: "these?", zh: "这些", color: "blue" }
          ],
          full: "Whose gloves are these?"
        },
        makePrompt: {
          goal: "用「Whose ... is this / are these?」或「I like + 季节」自己造一句！",
          placeholder: "例如：Whose shirt is this? 或 Whose socks are these?",
          keywords: ["whose", "season", "spring", "summer", "autumn", "winter"],
          slots: [
            { label: "选开头", options: ["Whose", "I like"] },
            { label: "选衣物或季节", options: ["sweater is this?", "coat is this?", "socks are these?", "gloves are these?", "winter. It snows a lot.", "spring. It is warm."] }
          ]
        }
      }
    },

    {
      id: "pep-g4-revision",
      track: "PEP 四年级上册 Revision · 期末综合复习",
      title: "🌟 Revision · Let's help!",
      subtitle: "全册综合复习 8 词 + 5 句：整合职业、社区、天气、四季与公益行动！",
      color: "#7c3aed",
      levelTag: "全册总复习",
      words: [
        {
          id: "w-rev-poster", en: "poster", pos: "n.", zh: "海报，招贴画，宣传单", ipa: "/ˈpəʊstə/", icon: "poster",
          chunks: [{ t: "post", s: "张贴", k: "s" }, { t: "er", s: "/ə/", k: "s" }],
          tip: "课本 Revision 重点词：give out some posters = 分发海报！",
          exampleEn: "We can give out some posters.", exampleZh: "我们可以分发一些宣传海报。"
        },
        {
          id: "w-rev-plant", en: "plant", pos: "n./v.", zh: "植物；种植，栽种", ipa: "/plɑːnt/", icon: "plant",
          chunks: [{ t: "pl", s: "/pl/", k: "d" }, { t: "a", s: "/ɑː/", k: "v" }, { t: "nt", s: "/nt/", k: "d" }],
          tip: "water the plants = 给植物浇水（water 在这里当动词“浇水”）！",
          exampleEn: "We can also water the plants.", exampleZh: "我们还可以给植物浇水。"
        },
        {
          id: "w-rev-centre", en: "centre", pos: "n.", zh: "中心，活动中心（美式 center）", ipa: "/ˈsentə/", icon: "community",
          chunks: [{ t: "cen", s: "/sen/", k: "c" }, { t: "tre", s: "/tə/", k: "s" }],
          tip: "children's centre = 儿童活动中心，课本 Revision 场景！",
          exampleEn: "My family helps at the children's centre.", exampleZh: "我们一家在儿童活动中心帮忙。"
        },
        {
          id: "w-rev-kindergarten", en: "kindergarten", pos: "n.", zh: "幼儿园", ipa: "/ˈkɪndəɡɑːtn/", icon: "child",
          chunks: [{ t: "kinder", s: "孩子们", k: "s" }, { t: "garten", s: "花园", k: "s" }],
          tip: "源自德语词：孩子的花园 = 幼儿园！分段读超容易记！",
          exampleEn: "We can read books to kids in the kindergarten.", exampleZh: "我们可以给幼儿园的小朋友读书。"
        },
        {
          id: "w-rev-dolphin", en: "dolphin", pos: "n.", zh: "海豚", ipa: "/ˈdɒlfɪn/", icon: "swim",
          chunks: [{ t: "dol", s: "/dɒl/", k: "c" }, { t: "ph", s: "/f/", k: "d" }, { t: "in", s: "/ɪn/", k: "s" }],
          tip: "复习 Unit 4 的 ph 组合发 /f/！",
          exampleEn: "The dolphin is swimming in the sea.", exampleZh: "海豚正在海里游泳。"
        },
        {
          id: "w-rev-elephant", en: "elephant", pos: "n.", zh: "大象", ipa: "/ˈelɪfənt/", icon: "strong",
          chunks: [{ t: "e", s: "/e/", k: "v" }, { t: "le", s: "/lɪ/", k: "c" }, { t: "phant", s: "/fənt/", k: "s" }],
          tip: "又是 ph 发 /f/！前面要加 an：an elephant！",
          exampleEn: "An elephant is very tall and strong.", exampleZh: "大象又高又壮。"
        },
        {
          id: "w-rev-better", en: "better", pos: "adj./adv.", zh: "更好的，较好的；更好地", ipa: "/ˈbetə/", icon: "friendly",
          chunks: [{ t: "bet", s: "/bet/", k: "c" }, { t: "ter", s: "/tə/", k: "s" }],
          tip: "good 的比较级！make our community better = 让社区变得更好！",
          exampleEn: "Let's make our community a better place!", exampleZh: "让我们把社区建设成一个更美好的地方！"
        },
        {
          id: "w-rev-plan", en: "plan", pos: "n./v.", zh: "计划，方案；打算，计划", ipa: "/plæn/", icon: "notebook",
          chunks: [{ t: "pl", s: "/pl/", k: "d" }, { t: "a", s: "/æ/", k: "v" }, { t: "n", s: "/n/", k: "c" }],
          tip: "make a plan = 制定计划，做好规划去帮助社区！",
          exampleEn: "That is a great plan!", exampleZh: "那真是一个很棒的计划！"
        }
      ],
      sentences: [
        {
          id: "s-rev-1", zh: "你能怎么帮助你的社区？", en: "How can you help your community?",
          tip: "用提问魔法块 How(怎么/如何) + can you + 动词原形 发起公益大讨论！",
          bricks: [
            { en: "How", zh: "如何/怎么", color: "yellow", role: "提问" },
            { en: "can", zh: "能够", color: "red", role: "情态动词" },
            { en: "you", zh: "你", color: "blue", role: "主角" },
            { en: "help your community?", zh: "帮助你的社区", color: "green", role: "行动" }
          ]
        },
        {
          id: "s-rev-2", zh: "我们可以分发一些海报。", en: "We can give out some posters.",
          tip: "give out = 分发，can 后接动词原形！",
          bricks: [
            { en: "We", zh: "我们", color: "blue", role: "主角" },
            { en: "can", zh: "可以", color: "red", role: "情态动词" },
            { en: "give out", zh: "分发", color: "red", role: "动作短语" },
            { en: "some posters.", zh: "一些海报", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-rev-3", zh: "我们还可以给植物浇水。", en: "We can also water the plants.",
          tip: "also 放在 can 后面、动词前面，串起第二个好点子！",
          bricks: [
            { en: "We can", zh: "我们可以", color: "blue", role: "主+情态" },
            { en: "also", zh: "也/还", color: "purple", role: "副词" },
            { en: "water", zh: "浇水", color: "red", role: "动作" },
            { en: "the plants.", zh: "植物", color: "green", role: "对象" }
          ]
        },
        {
          id: "s-rev-4", zh: "陈洁正在分发一些海报。", en: "Chen Jie is giving out some posters.",
          tip: "复习现在进行时：give 去 e 加 ing 变 giving，前面别忘加 is！",
          bricks: [
            { en: "Chen Jie", zh: "陈洁", color: "blue", role: "主角" },
            { en: "is", zh: "正在", color: "red", role: "be动词" },
            { en: "giving out", zh: "分发(ing)", color: "orange", role: "进行动作" },
            { en: "some posters.", zh: "一些海报", color: "green", role: "物品" }
          ]
        },
        {
          id: "s-rev-5", zh: "我们一家经常在儿童中心帮忙。", en: "My family often helps at the children's centre.",
          tip: "综合串联第三人称单数 helps + 地点状语 at the children's centre！",
          bricks: [
            { en: "My family", zh: "我们一家", color: "blue", role: "主角" },
            { en: "often", zh: "经常", color: "purple", role: "频率" },
            { en: "helps", zh: "帮忙(+s)", color: "orange", role: "三单动词" },
            { en: "at the children's centre.", zh: "在儿童活动中心", color: "green", role: "地点" }
          ]
        }
      ],
      hinge: {
        title: "期末总复习机关：计划行动 (can do) ↔ 正在行动 (be doing)",
        explain: "制订计划时说 We can + 动词原形；真正动手做时切换成 We are + 动词-ing！点翻转一次打通全册语法！",
        stateA: {
          label: "计划阶段（We can...）",
          bricks: [
            { en: "We", zh: "我们", color: "blue" },
            { en: "can", zh: "可以", color: "red" },
            { en: "water the plants", zh: "给植物浇水", color: "green" },
            { en: "in the park.", zh: "在公园里", color: "purple" }
          ],
          full: "We can water the plants in the park."
        },
        stateB: {
          label: "正在执行（We are + doing）",
          bricks: [
            { en: "We", zh: "我们", color: "blue" },
            { en: "are", zh: "正在", color: "red" },
            { en: "watering the plants", zh: "浇水(ing)", color: "orange" },
            { en: "in the park.", zh: "在公园里", color: "purple" }
          ],
          full: "We are watering the plants in the park."
        },
        makePrompt: {
          goal: "用「We can ...」或「We are ...-ing」写一句帮助社区的公益行动句！",
          placeholder: "例如：We can give out posters. 或 We are watering the plants.",
          keywords: ["can", "are", "is"],
          slots: [
            { label: "选开头", options: ["We can", "We are", "Chen Jie is"] },
            { label: "选公益行动", options: ["water the plants.", "give out some posters.", "watering the plants.", "giving out some posters.", "cleaning the park."] }
          ]
        }
      }
    }
  ]
};
