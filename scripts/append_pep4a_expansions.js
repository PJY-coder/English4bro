// Appends rich handcrafted Word Expansions for PEP 4A Unit 5, Unit 6, and Recycle 1-2
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = "/Users/russell/.gemini/antigravity/scratch/blockcraft-english";
const sb = { window: {} };
vm.createContext(sb);
vm.runInContext(fs.readFileSync(path.join(root, "data/wordExpansions.js"), "utf8"), sb);

const newExps = {
  // ===== PEP 4A Unit 5: Dinner's ready! =====
  "w-beef": {
    related: [
      { en: "pork", pos: "n.", ipa: "/pɔːk/", zh: "猪肉", rel: "同类词" },
      { en: "steak", pos: "n.", ipa: "/steɪk/", zh: "牛排", rel: "美食词" },
      { en: "meat", pos: "n.", ipa: "/miːt/", zh: "肉类", rel: "总称" },
      { en: "cow", pos: "n.", ipa: "/kaʊ/", zh: "奶牛，母牛", rel: "来源词" }
    ],
    phrases: [
      { en: "beef noodles", zh: "牛肉面" },
      { en: "some beef", zh: "一些牛肉" },
      { en: "roast beef", zh: "烤牛肉" }
    ],
    sentences: [
      { en: "Beef noodles are my favorite Chinese food.", zh: "牛肉面是我最喜欢的中国美食。" },
      { en: "Would you like some beef for dinner?", zh: "晚饭你想吃点牛肉吗？" }
    ]
  },
  "w-chicken": {
    related: [
      { en: "hen", pos: "n.", ipa: "/hen/", zh: "母鸡", rel: "同类词" },
      { en: "duck", pos: "n./v.", ipa: "/dʌk/", zh: "鸭子，鸭肉", rel: "同类词" },
      { en: "wing", pos: "n.", ipa: "/wɪŋ/", zh: "翅膀，鸡翅", rel: "部位词" },
      { en: "fried", pos: "adj.", ipa: "/fraɪd/", zh: "油炸的，炒的", rel: "烹饪词" }
    ],
    phrases: [
      { en: "chicken soup", zh: "鸡汤" },
      { en: "fried chicken", zh: "炸鸡" },
      { en: "chicken wings", zh: "鸡翅" }
    ],
    sentences: [
      { en: "Mom cooked delicious chicken soup for us.", zh: "妈妈为我们做了好喝的鸡汤。" },
      { en: "I'd like some chicken and rice, please.", zh: "请给我来点鸡肉和米饭。" }
    ]
  },
  "w-noodles": {
    related: [
      { en: "rice", pos: "n.", ipa: "/raɪs/", zh: "米饭，大米", rel: "主食词" },
      { en: "dumpling", pos: "n.", ipa: "/ˈdʌmplɪŋ/", zh: "饺子", rel: "中餐词" },
      { en: "bread", pos: "n.", ipa: "/bred/", zh: "面包", rel: "主食词" },
      { en: "hungry", pos: "adj.", ipa: "/ˈhʌŋɡri/", zh: "饥饿的", rel: "感受词" }
    ],
    phrases: [
      { en: "a bowl of noodles", zh: "一碗面条" },
      { en: "beef noodles", zh: "牛肉面" },
      { en: "instant noodles", zh: "方便面" }
    ],
    sentences: [
      { en: "I am hungry! I'd like a big bowl of noodles.", zh: "我饿了！我想吃一大碗面条。" },
      { en: "People eat long noodles on their birthdays.", zh: "人们过生日时会吃长寿面。" }
    ]
  },
  "w-soup": {
    related: [
      { en: "juice", pos: "n.", ipa: "/dʒuːs/", zh: "果汁", rel: "饮品词" },
      { en: "milk", pos: "n.", ipa: "/mɪlk/", zh: "牛奶", rel: "饮品词" },
      { en: "spoon", pos: "n.", ipa: "/spuːn/", zh: "勺子", rel: "餐具词" },
      { en: "hot", pos: "adj.", ipa: "/hɒt/", zh: "热的，烫的", rel: "温度词" }
    ],
    phrases: [
      { en: "vegetable soup", zh: "蔬菜汤" },
      { en: "tomato and egg soup", zh: "番茄蛋汤" },
      { en: "a bowl of soup", zh: "一碗汤" }
    ],
    sentences: [
      { en: "Be careful! The soup is very hot.", zh: "小心！这汤非常烫。" },
      { en: "Use a spoon to drink the vegetable soup.", zh: "用勺子喝蔬菜汤吧。" }
    ]
  },
  "w-vegetable": {
    related: [
      { en: "fruit", pos: "n.", ipa: "/fruːt/", zh: "水果", rel: "搭档词" },
      { en: "tomato", pos: "n.", ipa: "/təˈmɑːtəʊ/", zh: "番茄，西红柿", rel: "蔬菜词" },
      { en: "potato", pos: "n.", ipa: "/pəˈteɪtəʊ/", zh: "土豆，马铃薯", rel: "蔬菜词" },
      { en: "carrot", pos: "n.", ipa: "/ˈkærət/", zh: "胡萝卜", rel: "蔬菜词" }
    ],
    phrases: [
      { en: "fresh vegetables", zh: "新鲜蔬菜" },
      { en: "vegetable salad", zh: "蔬菜沙拉" },
      { en: "cut the vegetables", zh: "切蔬菜" }
    ],
    sentences: [
      { en: "Eating fresh vegetables helps you grow strong.", zh: "吃新鲜蔬菜能帮助你长得强壮。" },
      { en: "Let's make a healthy vegetable salad!", zh: "我们来做一份健康的蔬菜沙拉吧！" }
    ]
  },
  "w-chopsticks": {
    related: [
      { en: "spoon", pos: "n.", ipa: "/spuːn/", zh: "勺子", rel: "餐具词" },
      { en: "fork", pos: "n.", ipa: "/fɔːk/", zh: "叉子", rel: "餐具词" },
      { en: "bowl", pos: "n.", ipa: "/bəʊl/", zh: "碗", rel: "餐具词" },
      { en: "use", pos: "v./n.", ipa: "/juːz/", zh: "使用", rel: "动词" }
    ],
    phrases: [
      { en: "a pair of chopsticks", zh: "一双筷子" },
      { en: "use chopsticks", zh: "用筷子" },
      { en: "try chopsticks", zh: "试试用筷子" }
    ],
    sentences: [
      { en: "Can you pass me a pair of chopsticks?", zh: "你能递给我一双筷子吗？" },
      { en: "It is easy to eat noodles with chopsticks.", zh: "用筷子吃面条很方便。" }
    ]
  },
  "w-bowl": {
    related: [
      { en: "plate", pos: "n.", ipa: "/pleɪt/", zh: "盘子", rel: "餐具词" },
      { en: "cup", pos: "n.", ipa: "/kʌp/", zh: "杯子", rel: "餐具词" },
      { en: "dish", pos: "n.", ipa: "/dɪʃ/", zh: "碟子，一道菜", rel: "餐具词" },
      { en: "full", pos: "adj.", ipa: "/fʊl/", zh: "满的，饱的", rel: "形容词" }
    ],
    phrases: [
      { en: "a bowl of rice", zh: "一碗米饭" },
      { en: "pass me the bowl", zh: "把碗递给我" },
      { en: "wash the bowls", zh: "洗碗" }
    ],
    sentences: [
      { en: "Please pass me a clean bowl for the soup.", zh: "请递给我一个干净的碗盛汤。" },
      { en: "There is a big bowl of fruit on the table.", zh: "桌子上有一大碗水果。" }
    ]
  },
  "w-fork": {
    related: [
      { en: "knife", pos: "n.", ipa: "/naɪf/", zh: "餐刀", rel: "黄金搭档" },
      { en: "spoon", pos: "n.", ipa: "/spuːn/", zh: "勺子", rel: "餐具词" },
      { en: "plate", pos: "n.", ipa: "/pleɪt/", zh: "盘子", rel: "餐具词" },
      { en: "cut", pos: "v.", ipa: "/kʌt/", zh: "切，割", rel: "动作词" }
    ],
    phrases: [
      { en: "knife and fork", zh: "刀叉" },
      { en: "use a fork", zh: "用叉子" },
      { en: "pick up the fork", zh: "拿起叉子" }
    ],
    sentences: [
      { en: "Would you like a knife and fork for the beef?", zh: "吃牛肉你需要一副刀叉吗？" },
      { en: "Hold the fork in your left hand.", zh: "用左手拿叉子。" }
    ]
  },
  "w-knife": {
    related: [
      { en: "knives", pos: "n.", ipa: "/naɪvz/", zh: "刀（复数形式）", rel: "复数变形!" },
      { en: "sharp", pos: "adj.", ipa: "/ʃɑːp/", zh: "锋利的", rel: "形容词" },
      { en: "cut", pos: "v.", ipa: "/kʌt/", zh: "切，剪", rel: "动作词" },
      { en: "careful", pos: "adj.", ipa: "/ˈkeəfl/", zh: "小心的", rel: "安全词" }
    ],
    phrases: [
      { en: "a knife and fork", zh: "一副刀叉" },
      { en: "cut with a knife", zh: "用刀切" },
      { en: "be careful with the knife", zh: "用刀要小心" }
    ],
    sentences: [
      { en: "Be careful! That kitchen knife is very sharp.", zh: "小心！那把菜刀非常锋利。" },
      { en: "Remember: one knife, two knives!", zh: "记住：一把刀 knife，两把刀变 knives！" }
    ]
  },
  "w-spoon": {
    related: [
      { en: "teaspoon", pos: "n.", ipa: "/ˈtiːspuːn/", zh: "茶匙", rel: "合成词" },
      { en: "bowl", pos: "n.", ipa: "/bəʊl/", zh: "碗", rel: "餐具词" },
      { en: "soup", pos: "n.", ipa: "/suːp/", zh: "汤", rel: "食物词" },
      { en: "ice cream", pos: "n.", ipa: "/ˌaɪs ˈkriːm/", zh: "冰淇淋", rel: "甜品词" }
    ],
    phrases: [
      { en: "use a spoon", zh: "用勺子" },
      { en: "a spoon of sugar", zh: "一勺糖" },
      { en: "pass me the spoon", zh: "把勺子递给我" }
    ],
    sentences: [
      { en: "I use a small spoon to eat ice cream.", zh: "我用小勺子吃冰淇淋。" },
      { en: "Here is a spoon for your chicken soup.", zh: "给你一把勺子喝鸡汤。" }
    ]
  },
  "w-dinner": {
    related: [
      { en: "breakfast", pos: "n.", ipa: "/ˈbrekfəst/", zh: "早餐", rel: "三餐词" },
      { en: "lunch", pos: "n.", ipa: "/lʌntʃ/", zh: "午餐", rel: "三餐词" },
      { en: "supper", pos: "n.", ipa: "/ˈsʌpə/", zh: "晚餐，夜宵", rel: "近义词" },
      { en: "meal", pos: "n.", ipa: "/miːl/", zh: "一顿饭", rel: "总称" }
    ],
    phrases: [
      { en: "have dinner", zh: "吃晚饭" },
      { en: "for dinner", zh: "作为晚餐" },
      { en: "Dinner's ready!", zh: "晚饭准备好了！" }
    ],
    sentences: [
      { en: "What time do you usually have dinner?", zh: "你通常几点吃晚饭？" },
      { en: "Wash your hands—dinner's ready!", zh: "快去洗手，晚饭准备好啦！" }
    ]
  },
  "w-ready": {
    related: [
      { en: "prepare", pos: "v.", ipa: "/prɪˈpeə/", zh: "准备", rel: "初中动词" },
      { en: "start", pos: "v./n.", ipa: "/stɑːt/", zh: "开始", rel: "动作词" },
      { en: "finish", pos: "v.", ipa: "/ˈfɪnɪʃ/", zh: "完成", rel: "动作词" },
      { en: "excited", pos: "adj.", ipa: "/ɪkˈsaɪtɪd/", zh: "兴奋的", rel: "情绪词" }
    ],
    phrases: [
      { en: "be ready for", zh: "为……做好准备" },
      { en: "get ready", zh: "准备好" },
      { en: "Are you ready?", zh: "你准备好了吗？" }
    ],
    sentences: [
      { en: "Are you ready for our English adventure?", zh: "你准备好开始英语大冒险了吗？" },
      { en: "Get ready! The game is about to start.", zh: "准备好！游戏马上开始。" }
    ]
  },
  "w-help-yourself": {
    related: [
      { en: "welcome", pos: "int./adj.", ipa: "/ˈwelkəm/", zh: "欢迎，不必客气", rel: "礼貌词" },
      { en: "guest", pos: "n.", ipa: "/ɡest/", zh: "客人", rel: "场景词" },
      { en: "share", pos: "v./n.", ipa: "/ʃeə/", zh: "分享", rel: "动作词" },
      { en: "enjoy", pos: "v.", ipa: "/ɪnˈdʒɔɪ/", zh: "享受", rel: "动作词" }
    ],
    phrases: [
      { en: "Help yourself!", zh: "请自便！别客气！" },
      { en: "help yourself to", zh: "请随便吃/用……" },
      { en: "enjoy your meal", zh: "祝你用餐愉快" }
    ],
    sentences: [
      { en: "Help yourself to some fruit and candy!", zh: "请随便吃点水果和糖果！" },
      { en: "Make yourself at home and help yourself.", zh: "就像在自己家一样，别客气。" }
    ]
  },
  "w-pass": {
    related: [
      { en: "give", pos: "v.", ipa: "/ɡɪv/", zh: "给", rel: "近义词" },
      { en: "hand", pos: "v./n.", ipa: "/hænd/", zh: "递给；手", rel: "近义词" },
      { en: "exam", pos: "n.", ipa: "/ɪɡˈzæm/", zh: "考试", rel: "搭配(pass an exam)" },
      { en: "catch", pos: "v.", ipa: "/kætʃ/", zh: "接住", rel: "配对动作" }
    ],
    phrases: [
      { en: "pass me the bowl", zh: "把碗递给我" },
      { en: "pass the ball", zh: "传球" },
      { en: "pass the test", zh: "通过考试" }
    ],
    sentences: [
      { en: "Pass me the ball! I can score a goal!", zh: "把球传给我！我能进球！" },
      { en: "Study hard and you will easily pass the test.", zh: "认真学习，你会轻松通过考试的。" }
    ]
  },
  "w-try": {
    related: [
      { en: "taste", pos: "v./n.", ipa: "/teɪst/", zh: "品尝；味道", rel: "近义词" },
      { en: "practice", pos: "v./n.", ipa: "/ˈpræktɪs/", zh: "练习", rel: "学习词" },
      { en: "hard", pos: "adv./adj.", ipa: "/hɑːd/", zh: "努力地；困难的", rel: "搭配词" },
      { en: "best", pos: "adj./adv.", ipa: "/best/", zh: "最好的", rel: "搭配词" }
    ],
    phrases: [
      { en: "have a try", zh: "试一试" },
      { en: "try your best", zh: "尽你最大努力" },
      { en: "try on", zh: "试穿（衣服）" }
    ],
    sentences: [
      { en: "Don't be afraid—just have a try!", zh: "别害怕，大胆试一试！" },
      { en: "Try your best to build a cool sentence!", zh: "尽你最大努力造一个酷句子吧！" }
    ]
  },

  // ===== PEP 4A Unit 6: Meet my family! =====
  "w-parents": {
    related: [
      { en: "father", pos: "n.", ipa: "/ˈfɑːðə/", zh: "父亲", rel: "成员词" },
      { en: "mother", pos: "n.", ipa: "/ˈmʌðə/", zh: "母亲", rel: "成员词" },
      { en: "grandparents", pos: "n.", ipa: "/ˈɡrænpeərənts/", zh: "祖父母，外祖父母", rel: "合成词" },
      { en: "love", pos: "v./n.", ipa: "/lʌv/", zh: "爱", rel: "情感词" }
    ],
    phrases: [
      { en: "my parents", zh: "我的父母" },
      { en: "love my parents", zh: "爱我的父母" },
      { en: "parents' meeting", zh: "家长会" }
    ],
    sentences: [
      { en: "My parents work very hard every day.", zh: "我的父母每天工作都非常辛苦。" },
      { en: "I like going to the park with my parents.", zh: "我喜欢和父母一起去公园。" }
    ]
  },
  "w-cousin": {
    related: [
      { en: "brother", pos: "n.", ipa: "/ˈbrʌðə/", zh: "哥哥，弟弟", rel: "家人词" },
      { en: "sister", pos: "n.", ipa: "/ˈsɪstə/", zh: "姐姐，妹妹", rel: "家人词" },
      { en: "relative", pos: "n.", ipa: "/ˈrelətɪv/", zh: "亲戚", rel: "初中词" },
      { en: "playmate", pos: "n.", ipa: "/ˈpleɪmeɪt/", zh: "玩伴", rel: "合成词" }
    ],
    phrases: [
      { en: "my little cousin", zh: "我的小表弟/表妹" },
      { en: "visit my cousin", zh: "去拜访我的表亲" },
      { en: "play with my cousin", zh: "和表哥一起玩" }
    ],
    sentences: [
      { en: "My cousin likes playing Minecraft with me.", zh: "我表哥喜欢和我一起玩我的世界。" },
      { en: "How old is your cousin?", zh: "你的表弟多大了？" }
    ]
  },
  "w-uncle": {
    related: [
      { en: "aunt", pos: "n.", ipa: "/ɑːnt/", zh: "阿姨，姑姑", rel: "对应词" },
      { en: "grandpa", pos: "n.", ipa: "/ˈɡrænpɑː/", zh: "爷爷，外公", rel: "长辈词" },
      { en: "strong", pos: "adj.", ipa: "/strɒŋ/", zh: "强壮的", rel: "外貌词" },
      { en: "tall", pos: "adj.", ipa: "/tɔːl/", zh: "高的", rel: "外貌词" }
    ],
    phrases: [
      { en: "my uncle's job", zh: "我叔叔的工作" },
      { en: "tall and strong", zh: "又高又壮" },
      { en: "Uncle Sam", zh: "山姆叔叔" }
    ],
    sentences: [
      { en: "My uncle is tall and strong. He plays basketball well.", zh: "我叔叔又高又壮，他篮球打得很好。" },
      { en: "What is your uncle's job?", zh: "你叔叔是做什么工作的？" }
    ]
  },
  "w-aunt": {
    related: [
      { en: "uncle", pos: "n.", ipa: "/ˈʌŋkl/", zh: "叔叔，舅舅", rel: "对应词" },
      { en: "grandma", pos: "n.", ipa: "/ˈɡrænmɑː/", zh: "奶奶，外婆", rel: "长辈词" },
      { en: "kind", pos: "adj.", ipa: "/kaɪnd/", zh: "善良的，和蔼的", rel: "性格词" },
      { en: "pretty", pos: "adj.", ipa: "/ˈprɪti/", zh: "漂亮的", rel: "形容词" }
    ],
    phrases: [
      { en: "my aunt's house", zh: "我阿姨的家" },
      { en: "a kind aunt", zh: "一位和蔼的阿姨" },
      { en: "Aunt Mary", zh: "玛丽阿姨" }
    ],
    sentences: [
      { en: "My aunt is a nurse. She is very friendly.", zh: "我阿姨是一名护士，她非常友好。" },
      { en: "We are going to visit my aunt this weekend.", zh: "这个周末我们要去拜访我阿姨。" }
    ]
  },
  "w-baby-brother": {
    related: [
      { en: "baby", pos: "n.", ipa: "/ˈbeɪbi/", zh: "婴儿，宝宝", rel: "词根" },
      { en: "cute", pos: "adj.", ipa: "/kjuːt/", zh: "可爱的", rel: "形容词" },
      { en: "smile", pos: "v./n.", ipa: "/smaɪl/", zh: "微笑", rel: "动作词" },
      { en: "cry", pos: "v./n.", ipa: "/kraɪ/", zh: "哭泣", rel: "动作词" }
    ],
    phrases: [
      { en: "my baby brother", zh: "我的小宝宝弟弟" },
      { en: "take care of", zh: "照顾" },
      { en: "so cute", zh: "太可爱了" }
    ],
    sentences: [
      { en: "Look at my baby brother—he has big bright eyes!", zh: "看我的小宝宝弟弟，他有明亮的大眼睛！" },
      { en: "My baby brother is only two years old.", zh: "我的小弟弟才两岁。" }
    ]
  },
  "w-doctor": {
    related: [
      { en: "nurse", pos: "n.", ipa: "/nɜːs/", zh: "护士", rel: "搭档词" },
      { en: "hospital", pos: "n.", ipa: "/ˈhɒspɪtl/", zh: "医院", rel: "场所词" },
      { en: "dentist", pos: "n.", ipa: "/ˈdentɪst/", zh: "牙医", rel: "细分职业" },
      { en: "healthy", pos: "adj.", ipa: "/ˈhelθi/", zh: "健康的", rel: "相关词" }
    ],
    phrases: [
      { en: "see a doctor", zh: "看医生" },
      { en: "a great doctor", zh: "一位好医生" },
      { en: "Doctor Wang", zh: "王医生" }
    ],
    sentences: [
      { en: "If you have a cold, you should see a doctor.", zh: "如果你感冒了，应该去看医生。" },
      { en: "My mother is a doctor and she helps many people.", zh: "我妈妈是一名医生，她帮助了很多人。" }
    ]
  },
  "w-cook": {
    related: [
      { en: "chef", pos: "n.", ipa: "/ʃef/", zh: "主厨，大厨", rel: "进阶近义词" },
      { en: "kitchen", pos: "n.", ipa: "/ˈkɪtʃɪn/", zh: "厨房", rel: "场所词" },
      { en: "restaurant", pos: "n.", ipa: "/ˈrestrɒnt/", zh: "餐馆", rel: "场所词" },
      { en: "delicious", pos: "adj.", ipa: "/dɪˈlɪʃəs/", zh: "美味的", rel: "形容词" }
    ],
    phrases: [
      { en: "cook dinner", zh: "做晚饭" },
      { en: "a good cook", zh: "一名好厨师" },
      { en: "cooking class", zh: "烹饪课" }
    ],
    sentences: [
      { en: "My dad is a great cook—his beef noodles are amazing!", zh: "我爸爸是个大厨，他做的牛肉面太棒了！" },
      { en: "Watch out: a cook is a person, not a cooker!", zh: "注意：cook 才是厨师，cooker 是电饭锅哦！" }
    ]
  },
  "w-driver": {
    related: [
      { en: "drive", pos: "v.", ipa: "/draɪv/", zh: "驾驶，开车", rel: "动词词根" },
      { en: "taxi", pos: "n.", ipa: "/ˈtæksi/", zh: "出租车", rel: "交通词" },
      { en: "bus", pos: "n.", ipa: "/bʌs/", zh: "公交车", rel: "交通词" },
      { en: "pilot", pos: "n.", ipa: "/ˈpaɪlət/", zh: "飞行员", rel: "同类职业" }
    ],
    phrases: [
      { en: "bus driver", zh: "公交车司机" },
      { en: "taxi driver", zh: "出租车司机" },
      { en: "drive carefully", zh: "小心驾驶" }
    ],
    sentences: [
      { en: "The school bus driver greets us every morning.", zh: "校车司机每天早上都和我们打招呼。" },
      { en: "My uncle is a taxi driver in Beijing.", zh: "我叔叔在北京当出租车司机。" }
    ]
  },
  "w-farmer": {
    related: [
      { en: "farm", pos: "n./v.", ipa: "/fɑːm/", zh: "农场；务农", rel: "词根" },
      { en: "field", pos: "n.", ipa: "/fiːld/", zh: "田野，农田", rel: "场景词" },
      { en: "sheep", pos: "n.", ipa: "/ʃiːp/", zh: "绵羊", rel: "农场动物" },
      { en: "harvest", pos: "n./v.", ipa: "/ˈhɑːvɪst/", zh: "丰收，收获", rel: "初中词" }
    ],
    phrases: [
      { en: "on a farm", zh: "在农场上" },
      { en: "a hard-working farmer", zh: "一位勤劳的农民" },
      { en: "grow vegetables", zh: "种蔬菜" }
    ],
    sentences: [
      { en: "Farmers grow fresh vegetables and rice for us.", zh: "农民为我们种植新鲜蔬菜和大米。" },
      { en: "In Minecraft, I built a wheat farm like a real farmer!", zh: "在我的世界里，我像真正的农民一样建了一座小麦农场！" }
    ]
  },
  "w-nurse": {
    related: [
      { en: "doctor", pos: "n.", ipa: "/ˈdɒktə/", zh: "医生", rel: "搭档词" },
      { en: "hospital", pos: "n.", ipa: "/ˈhɒspɪtl/", zh: "医院", rel: "场所词" },
      { en: "medicine", pos: "n.", ipa: "/ˈmedsn/", zh: "药", rel: "医疗词" },
      { en: "care", pos: "v./n.", ipa: "/keə/", zh: "照顾，关心", rel: "动作词" }
    ],
    phrases: [
      { en: "take care of", zh: "照顾" },
      { en: "a kind nurse", zh: "一位善良的护士" },
      { en: "school nurse", zh: "校医室护士" }
    ],
    sentences: [
      { en: "The nurse smiled and gave me a sticker.", zh: "护士微微笑着给了我一张贴纸。" },
      { en: "Nurses work in hospitals to care for patients.", zh: "护士在医院工作照顾病人。" }
    ]
  },
  "w-people": {
    related: [
      { en: "person", pos: "n.", ipa: "/ˈpɜːsn/", zh: "一个人（单数）", rel: "单数对应" },
      { en: "crowd", pos: "n.", ipa: "/kraʊd/", zh: "人群", rel: "初中词" },
      { en: "human", pos: "n./adj.", ipa: "/ˈhjuːmən/", zh: "人类；人类的", rel: "进阶词" },
      { en: "everyone", pos: "pron.", ipa: "/ˈevriwʌn/", zh: "每个人", rel: "代词" }
    ],
    phrases: [
      { en: "how many people", zh: "多少人" },
      { en: "many people", zh: "许多人" },
      { en: "young people", zh: "年轻人" }
    ],
    sentences: [
      { en: "How many people are there in your family?", zh: "你家里有几口人？" },
      { en: "Many people love building with Lego bricks.", zh: "很多人都喜欢用乐高积木拼搭。" }
    ]
  },
  "w-but": {
    related: [
      { en: "and", pos: "conj.", ipa: "/ænd/", zh: "和，并且", rel: "并列连词" },
      { en: "or", pos: "conj.", ipa: "/ɔː/", zh: "或者，还是", rel: "选择连词" },
      { en: "because", pos: "conj.", ipa: "/bɪˈkɒz/", zh: "因为", rel: "原因连词" },
      { en: "so", pos: "conj./adv.", ipa: "/səʊ/", zh: "所以；如此", rel: "结果连词" }
    ],
    phrases: [
      { en: "small but strong", zh: "虽小但很强壮" },
      { en: "tired but happy", zh: "累但很开心" },
      { en: "not only ... but also", zh: "不仅……而且" }
    ],
    sentences: [
      { en: "My little puppy is small, but he can run very fast!", zh: "我的小狗很小，但它能跑得非常快！" },
      { en: "English looks hard at first, but it is fun with games.", zh: "英语一开始看起来难，但配上游戏就很有趣。" }
    ]
  },
  "w-little": {
    related: [
      { en: "small", pos: "adj.", ipa: "/smɔːl/", zh: "小的", rel: "近义词" },
      { en: "big", pos: "adj.", ipa: "/bɪɡ/", zh: "大的", rel: "反义词" },
      { en: "tiny", pos: "adj.", ipa: "/ˈtaɪni/", zh: "微小的", rel: "进阶词" },
      { en: "few", pos: "adj./pron.", ipa: "/fjuː/", zh: "很少的", rel: "数量词" }
    ],
    phrases: [
      { en: "a little", zh: "一点点" },
      { en: "little brother", zh: "小弟弟" },
      { en: "little by little", zh: "一点一点地，逐渐地" }
    ],
    sentences: [
      { en: "Learn a little every day, and you will make big progress!", zh: "每天学一点点，你就会取得大进步！" },
      { en: "This little Lego minifigure is my favorite.", zh: "这个小小的乐高人仔是我的最爱。" }
    ]
  },
  "w-puppy": {
    related: [
      { en: "dog", pos: "n.", ipa: "/dɒɡ/", zh: "狗", rel: "成年词" },
      { en: "kitten", pos: "n.", ipa: "/ˈkɪtn/", zh: "小猫", rel: "同类幼崽" },
      { en: "pet", pos: "n.", ipa: "/pet/", zh: "宠物", rel: "总称" },
      { en: "tail", pos: "n.", ipa: "/teɪl/", zh: "尾巴", rel: "部位词" }
    ],
    phrases: [
      { en: "a little puppy", zh: "一只小奶狗" },
      { en: "feed the puppy", zh: "喂小狗" },
      { en: "cute puppy", zh: "可爱的小狗" }
    ],
    sentences: [
      { en: "My family has five people and one cute puppy!", zh: "我家有五口人和一只可爱的小狗！" },
      { en: "The little puppy wags its tail when I come home.", zh: "我回家时小狗就会摇尾巴。" }
    ]
  },
  "w-football-player": {
    related: [
      { en: "team", pos: "n.", ipa: "/tiːm/", zh: "球队，团队", rel: "体育词" },
      { en: "goal", pos: "n.", ipa: "/ɡəʊl/", zh: "进球，目标", rel: "体育词" },
      { en: "match", pos: "n./v.", ipa: "/mætʃ/", zh: "比赛；匹配", rel: "赛事词" },
      { en: "coach", pos: "n.", ipa: "/kəʊtʃ/", zh: "教练", rel: "职业词" }
    ],
    phrases: [
      { en: "play football", zh: "踢足球" },
      { en: "football match", zh: "足球比赛" },
      { en: "a great player", zh: "一名优秀运动员/玩家" }
    ],
    sentences: [
      { en: "My cousin wants to be a famous football player.", zh: "我表哥想成为一名著名的足球运动员。" },
      { en: "We play football on the playground after school.", zh: "放学后我们在操场上踢足球。" }
    ]
  },
  "w-job": {
    related: [
      { en: "work", pos: "v./n.", ipa: "/wɜːk/", zh: "工作", rel: "近义词" },
      { en: "engineer", pos: "n.", ipa: "/ˌendʒɪˈnɪə/", zh: "工程师", rel: "职业词" },
      { en: "scientist", pos: "n.", ipa: "/ˈsaɪəntɪst/", zh: "科学家", rel: "职业词" },
      { en: "dream", pos: "n./v.", ipa: "/driːm/", zh: "梦想", rel: "理想词" }
    ],
    phrases: [
      { en: "Good job!", zh: "干得好！" },
      { en: "What's your job?", zh: "你是做什么工作的？" },
      { en: "dream job", zh: "梦想职业" }
    ],
    sentences: [
      { en: "Good job! You finished all six units!", zh: "干得好！你完成了全部六个单元！" },
      { en: "What's your aunt's job? She is a doctor.", zh: "你阿姨是做什么工作的？她是医生。" }
    ]
  },
  "w-basketball": {
    related: [
      { en: "football", pos: "n.", ipa: "/ˈfʊtbɔːl/", zh: "足球", rel: "球类词" },
      { en: "volleyball", pos: "n.", ipa: "/ˈvɒlibɔːl/", zh: "排球", rel: "球类词" },
      { en: "jump", pos: "v./n.", ipa: "/dʒʌmp/", zh: "跳", rel: "动作词" },
      { en: "sport", pos: "n.", ipa: "/spɔːt/", zh: "体育运动", rel: "总称" }
    ],
    phrases: [
      { en: "play basketball", zh: "打篮球" },
      { en: "basketball player", zh: "篮球运动员" },
      { en: "basketball court", zh: "篮球场" }
    ],
    sentences: [
      { en: "He is tall and strong, and he plays basketball very well.", zh: "他又高又壮，篮球打得非常好。" },
      { en: "Let's play basketball together this afternoon!", zh: "今天下午我们一起打篮球吧！" }
    ]
  },
  "w-family": {
    related: [
      { en: "home", pos: "n./adv.", ipa: "/həʊm/", zh: "家，住所", rel: "近义词" },
      { en: "member", pos: "n.", ipa: "/ˈmembə/", zh: "成员", rel: "搭配词" },
      { en: "together", pos: "adv.", ipa: "/təˈɡeðə/", zh: "一起", rel: "温馨词" },
      { en: "happy", pos: "adj.", ipa: "/ˈhæpi/", zh: "幸福的，开心的", rel: "情感词" }
    ],
    phrases: [
      { en: "family tree", zh: "家谱，家庭树" },
      { en: "family photo", zh: "全家福" },
      { en: "meet my family", zh: "见见我的家人" }
    ],
    sentences: [
      { en: "I love my big, warm, and happy family.", zh: "我爱我温暖幸福的大家庭。" },
      { en: "Look at this family photo on the wall!", zh: "看墙上这张全家福！" }
    ]
  },

  // ===== PEP 4A Recycle 1 & 2 =====
  "w-christmas": {
    related: [
      { en: "holiday", pos: "n.", ipa: "/ˈhɒlədeɪ/", zh: "假期，节日", rel: "同类词" },
      { en: "festival", pos: "n.", ipa: "/ˈfestɪvl/", zh: "节日", rel: "同类词" },
      { en: "winter", pos: "n.", ipa: "/ˈwɪntə/", zh: "冬天", rel: "季节词" },
      { en: "snow", pos: "n./v.", ipa: "/snəʊ/", zh: "雪；下雪", rel: "天气词" }
    ],
    phrases: [
      { en: "Merry Christmas!", zh: "圣诞快乐！" },
      { en: "Christmas tree", zh: "圣诞树" },
      { en: "Christmas Eve", zh: "平安夜" }
    ],
    sentences: [
      { en: "Merry Christmas and Happy New Year!", zh: "圣诞快乐，新年快乐！" },
      { en: "We put colorful lights on the Christmas tree.", zh: "我们在圣诞树上挂了彩灯。" }
    ]
  },
  "w-merry": {
    related: [
      { en: "happy", pos: "adj.", ipa: "/ˈhæpi/", zh: "快乐的", rel: "近义词" },
      { en: "joy", pos: "n.", ipa: "/dʒɔɪ/", zh: "欢乐", rel: "名词" },
      { en: "cheerful", pos: "adj.", ipa: "/ˈtʃɪəfl/", zh: "欢快的", rel: "进阶词" },
      { en: "wish", pos: "v./n.", ipa: "/wɪʃ/", zh: "祝愿；愿望", rel: "搭配动词" }
    ],
    phrases: [
      { en: "Merry Christmas", zh: "圣诞快乐" },
      { en: "make merry", zh: "欢庆，寻欢作乐" },
      { en: "a merry song", zh: "一首欢快的歌" }
    ],
    sentences: [
      { en: "We wish you a Merry Christmas!", zh: "我们祝你圣诞快乐！" },
      { en: "Everyone is singing a merry song at the party.", zh: "派对上大家都在唱一首欢快的歌。" }
    ]
  },
  "w-turkey": {
    related: [
      { en: "chicken", pos: "n.", ipa: "/ˈtʃɪkɪn/", zh: "鸡，鸡肉", rel: "同类词" },
      { en: "beef", pos: "n.", ipa: "/biːf/", zh: "牛肉", rel: "肉类词" },
      { en: "feast", pos: "n.", ipa: "/fiːst/", zh: "盛宴，大餐", rel: "进阶词" },
      { en: "delicious", pos: "adj.", ipa: "/dɪˈlɪʃəs/", zh: "美味的", rel: "形容词" }
    ],
    phrases: [
      { en: "roast turkey", zh: "烤火鸡" },
      { en: "some turkey", zh: "一些火鸡肉" },
      { en: "Christmas dinner", zh: "圣诞大餐" }
    ],
    sentences: [
      { en: "Would you like some roast turkey for dinner?", zh: "晚饭你想吃点烤火鸡吗？" },
      { en: "The turkey smells so good!", zh: "火鸡闻起来太香了！" }
    ]
  },
  "w-gift": {
    related: [
      { en: "present", pos: "n./adj.", ipa: "/ˈpreznt/", zh: "礼物；现在的", rel: "近义词" },
      { en: "surprise", pos: "n./v.", ipa: "/səˈpraɪz/", zh: "惊喜；使惊奇", rel: "情绪词" },
      { en: "box", pos: "n.", ipa: "/bɒks/", zh: "礼盒，盒子", rel: "包装词" },
      { en: "talent", pos: "n.", ipa: "/ˈtælənt/", zh: "天赋", rel: "引申义" }
    ],
    phrases: [
      { en: "birthday gift", zh: "生日礼物" },
      { en: "gift box", zh: "礼盒" },
      { en: "open a gift", zh: "拆礼物" }
    ],
    sentences: [
      { en: "I got a cool Lego set as my birthday gift!", zh: "我收到了一套超酷的乐高作为生日礼物！" },
      { en: "Thank you for this wonderful gift!", zh: "谢谢你送的这份超棒的礼物！" }
    ]
  },
  "w-bell": {
    related: [
      { en: "ring", pos: "v./n.", ipa: "/rɪŋ/", zh: "响铃，按铃；戒指", rel: "搭配动词" },
      { en: "doorbell", pos: "n.", ipa: "/ˈdɔːbel/", zh: "门铃", rel: "合成词" },
      { en: "sound", pos: "n./v.", ipa: "/saʊnd/", zh: "声音；听起来", rel: "感官词" },
      { en: "gold", pos: "n./adj.", ipa: "/ɡəʊld/", zh: "黄金；金色的", rel: "外观词" }
    ],
    phrases: [
      { en: "jingle bells", zh: "叮当响的铃铛" },
      { en: "ring the bell", zh: "按铃，摇铃" },
      { en: "school bell", zh: "学校上课铃" }
    ],
    sentences: [
      { en: "Listen! The school bell is ringing.", zh: "听！上课铃响了。" },
      { en: "Can you open the door? Someone rang the doorbell.", zh: "你能去开下门吗？有人按门铃了。" }
    ]
  },
  "w-song": {
    related: [
      { en: "sing", pos: "v.", ipa: "/sɪŋ/", zh: "唱歌", rel: "同源动词" },
      { en: "singer", pos: "n.", ipa: "/ˈsɪŋə/", zh: "歌手", rel: "职业词" },
      { en: "music", pos: "n.", ipa: "/ˈmjuːzɪk/", zh: "音乐", rel: "总称" },
      { en: "dance", pos: "v./n.", ipa: "/dɑːns/", zh: "跳舞；舞蹈", rel: "搭档词" }
    ],
    phrases: [
      { en: "sing a song", zh: "唱一首歌" },
      { en: "English song", zh: "英文歌" },
      { en: "favorite song", zh: "最喜欢的歌" }
    ],
    sentences: [
      { en: "Let's sing a happy English song together!", zh: "我们一起唱首欢快的英文歌吧！" },
      { en: "This song is easy and fun to learn.", zh: "这首歌学起来又简单又好玩。" }
    ]
  },
  "w-card": {
    related: [
      { en: "postcard", pos: "n.", ipa: "/ˈpəʊstkɑːd/", zh: "明信片", rel: "合成词" },
      { en: "letter", pos: "n.", ipa: "/ˈletə/", zh: "信，字母", rel: "同类词" },
      { en: "write", pos: "v.", ipa: "/raɪt/", zh: "写", rel: "动作词" },
      { en: "send", pos: "v.", ipa: "/send/", zh: "寄，发送", rel: "动作词" }
    ],
    phrases: [
      { en: "birthday card", zh: "生日贺卡" },
      { en: "make a card", zh: "制作一张卡片" },
      { en: "flashcard", zh: "单词闪卡" }
    ],
    sentences: [
      { en: "I drew a snowman on my Christmas card.", zh: "我在圣诞贺卡上画了一个雪人。" },
      { en: "Let's make a thank-you card for Mom!", zh: "我们来给妈妈做一张感谢卡吧！" }
    ]
  },
  "w-heavy": {
    related: [
      { en: "light", pos: "adj./n.", ipa: "/laɪt/", zh: "轻的；电灯", rel: "反义词" },
      { en: "weight", pos: "n.", ipa: "/weɪt/", zh: "重量", rel: "名词" },
      { en: "strong", pos: "adj.", ipa: "/strɒŋ/", zh: "强壮的", rel: "相关词" },
      { en: "carry", pos: "v.", ipa: "/ˈkæri/", zh: "搬运，提", rel: "动作词" }
    ],
    phrases: [
      { en: "so heavy", zh: "如此沉重" },
      { en: "heavy rain", zh: "大雨" },
      { en: "heavy traffic", zh: "交通拥挤" }
    ],
    sentences: [
      { en: "This box of Lego bricks is very heavy!", zh: "这箱乐高积木非常沉！" },
      { en: "Take an umbrella—there is heavy rain outside.", zh: "带把伞吧，外面下着大雨。" }
    ]
  }
};

const merged = Object.assign({}, sb.window.WORD_EXPANSIONS, newExps);
const out = "// Word Expansion Tree with Part of Speech (pos) for PEP & NCE1 core words\nwindow.WORD_EXPANSIONS = " + JSON.stringify(merged, null, 2) + ";\n";
fs.writeFileSync(path.join(root, "data/wordExpansions.js"), out, "utf8");
console.log("TOTAL_EXPANSIONS:", Object.keys(merged).length);
