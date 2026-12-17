// Complete 48 International Phonetic Alphabet (IPA) Dataset
// Every example word includes part of speech (pos) and rich Chinese meanings (2-3 meanings where applicable)
// Isolated phoneme audio files live in audio/ipa/*.mp3 (48 pure single-phoneme recordings)
window.PHONICS_DATA = {
  ipaCategories: [
    {
      id: "monophthongs-long",
      title: "长元音 (5个)",
      group: "元音 · 20个",
      color: "red",
      desc: "带冒号 ː 的能量块！发音要拉长、饱满。",
      items: [
        {
          id: "ipa-i-long", symbol: "iː", file: "i.mp3", pair: "ipa-i-short", letters: "ee / ea / e",
          examples: [
            { en: "see", pos: "v.", zh: "看见，明白，会见", ipa: "/siː/" },
            { en: "meet", pos: "v.", zh: "遇见，结识，满足", ipa: "/miːt/" },
            { en: "clean", pos: "v./adj.", zh: "打扫，清理；干净的", ipa: "/kliːn/" },
            { en: "tree", pos: "n.", zh: "树，乔木", ipa: "/triː/" },
            { en: "green", pos: "adj./n.", zh: "绿色的，环保的；绿色", ipa: "/ɡriːn/" },
            { en: "sleep", pos: "v./n.", zh: "睡觉；睡眠", ipa: "/sliːp/" },
            { en: "sheep", pos: "n.", zh: "绵羊（单复同形）", ipa: "/ʃiːp/" },
            { en: "beach", pos: "n.", zh: "海滩，沙滩", ipa: "/biːtʃ/" },
            { en: "dream", pos: "n./v.", zh: "梦想，梦；做梦", ipa: "/driːm/" },
            { en: "believe", pos: "v.", zh: "相信，认为", ipa: "/bɪˈliːv/" }
          ]
        },
        {
          id: "ipa-a-long", symbol: "ɑː", file: "aa.mp3", pair: "ipa-uh", letters: "ar / a",
          examples: [
            { en: "car", pos: "n.", zh: "小汽车，车厢", ipa: "/kɑː/" },
            { en: "park", pos: "n./v.", zh: "公园；停放（车辆）", ipa: "/pɑːk/" },
            { en: "star", pos: "n./v.", zh: "星星，明星；主演", ipa: "/stɑː/" },
            { en: "farm", pos: "n./v.", zh: "农场；务农，耕种", ipa: "/fɑːm/" },
            { en: "card", pos: "n.", zh: "卡片，明信片，扑克牌", ipa: "/kɑːd/" },
            { en: "classroom", pos: "n.", zh: "教室，课堂", ipa: "/ˈklɑːsruːm/" },
            { en: "garden", pos: "n.", zh: "花园，菜园", ipa: "/ˈɡɑːdn/" },
            { en: "smart", pos: "adj.", zh: "聪明的，整洁的，智能的", ipa: "/smɑːt/" },
            { en: "market", pos: "n.", zh: "市场，集市", ipa: "/ˈmɑːkɪt/" },
            { en: "guitar", pos: "n.", zh: "吉他", ipa: "/ɡɪˈtɑː/" }
          ]
        },
        {
          id: "ipa-o-long", symbol: "ɔː", file: "openo.mp3", pair: "ipa-o-short", letters: "or / al / aw",
          examples: [
            { en: "door", pos: "n.", zh: "门，入口", ipa: "/dɔː/" },
            { en: "tall", pos: "adj.", zh: "高的，高大的", ipa: "/tɔːl/" },
            { en: "short", pos: "adj.", zh: "短的，矮的，短暂的", ipa: "/ʃɔːt/" },
            { en: "ball", pos: "n.", zh: "球，球状物，舞会", ipa: "/bɔːl/" },
            { en: "wall", pos: "n.", zh: "墙，城墙，墙壁", ipa: "/wɔːl/" },
            { en: "horse", pos: "n.", zh: "马", ipa: "/hɔːs/" },
            { en: "morning", pos: "n.", zh: "早晨，上午", ipa: "/ˈmɔːnɪŋ/" },
            { en: "sport", pos: "n.", zh: "体育运动，赛事", ipa: "/spɔːt/" },
            { en: "autumn", pos: "n.", zh: "秋天，秋季", ipa: "/ˈɔːtəm/" },
            { en: "airport", pos: "n.", zh: "机场，航空港", ipa: "/ˈeəpɔːt/" }
          ]
        },
        {
          id: "ipa-u-long", symbol: "uː", file: "u.mp3", pair: "ipa-u-short", letters: "oo / u / ue",
          examples: [
            { en: "school", pos: "n.", zh: "学校，学院，上课时间", ipa: "/skuːl/" },
            { en: "blue", pos: "adj./n.", zh: "蓝色的，忧郁的；蓝色", ipa: "/bluː/" },
            { en: "room", pos: "n.", zh: "房间，空间，余地", ipa: "/ruːm/" },
            { en: "food", pos: "n.", zh: "食物，食品", ipa: "/fuːd/" },
            { en: "moon", pos: "n.", zh: "月亮，月球", ipa: "/muːn/" },
            { en: "cool", pos: "adj./v.", zh: "凉爽的，酷的，冷静的；冷却", ipa: "/kuːl/" },
            { en: "ruler", pos: "n.", zh: "尺子，直尺，统治者", ipa: "/ˈruːlə/" },
            { en: "spoon", pos: "n.", zh: "勺子，调羹", ipa: "/spuːn/" },
            { en: "cartoon", pos: "n.", zh: "卡通片，漫画", ipa: "/kɑːˈtuːn/" },
            { en: "choose", pos: "v.", zh: "选择，挑选", ipa: "/tʃuːz/" }
          ]
        },
        {
          id: "ipa-er-long", symbol: "ɜː", file: "rev_epsilon.mp3", pair: "ipa-schwa", letters: "ir / ur / er",
          examples: [
            { en: "bird", pos: "n.", zh: "鸟，禽", ipa: "/bɜːd/" },
            { en: "shirt", pos: "n.", zh: "衬衫，衬衣", ipa: "/ʃɜːt/" },
            { en: "nurse", pos: "n./v.", zh: "护士；护理，照料", ipa: "/nɜːs/" },
            { en: "girl", pos: "n.", zh: "女孩，姑娘", ipa: "/ɡɜːl/" },
            { en: "work", pos: "v./n.", zh: "工作，运转；工作，作品", ipa: "/wɜːk/" },
            { en: "world", pos: "n.", zh: "世界，地球，领域", ipa: "/wɜːld/" },
            { en: "first", pos: "num./adv.", zh: "第一的，首要的；首先", ipa: "/fɜːst/" },
            { en: "circle", pos: "n./v.", zh: "圆圈，圈子；环绕，圈出", ipa: "/ˈsɜːkl/" },
            { en: "purple", pos: "adj./n.", zh: "紫色的；紫色", ipa: "/ˈpɜːpl/" },
            { en: "journey", pos: "n.", zh: "旅行，旅程", ipa: "/ˈdʒɜːni/" }
          ]
        }
      ]
    },
    {
      id: "monophthongs-short",
      title: "短元音 (7个)",
      group: "元音 · 20个",
      color: "orange",
      desc: "干脆利落、短促有力的能量核心块。",
      items: [
        {
          id: "ipa-i-short", symbol: "ɪ", file: "small_cap_i.mp3", pair: "ipa-i-long", letters: "i / y",
          examples: [
            { en: "pig", pos: "n.", zh: "猪，小猪", ipa: "/pɪɡ/" },
            { en: "big", pos: "adj.", zh: "大的，重要的，年长的", ipa: "/bɪɡ/" },
            { en: "this", pos: "pron./det.", zh: "这，这个", ipa: "/ðɪs/" },
            { en: "fish", pos: "n./v.", zh: "鱼，鱼肉；钓鱼", ipa: "/fɪʃ/" },
            { en: "milk", pos: "n./v.", zh: "牛奶；挤奶", ipa: "/mɪlk/" },
            { en: "swim", pos: "v./n.", zh: "游泳", ipa: "/swɪm/" },
            { en: "gift", pos: "n.", zh: "礼物，赠品，天赋", ipa: "/ɡɪft/" },
            { en: "bridge", pos: "n.", zh: "桥，桥梁，纽带", ipa: "/brɪdʒ/" },
            { en: "finish", pos: "v./n.", zh: "完成，结束；结尾", ipa: "/ˈfɪnɪʃ/" },
            { en: "ticket", pos: "n.", zh: "票，门票，存衣牌", ipa: "/ˈtɪkɪt/" }
          ]
        },
        {
          id: "ipa-e", symbol: "e", file: "e.mp3", pair: "ipa-ae", letters: "e / ea",
          examples: [
            { en: "pen", pos: "n.", zh: "钢笔，笔", ipa: "/pen/" },
            { en: "red", pos: "adj./n.", zh: "红色的；红色", ipa: "/red/" },
            { en: "desk", pos: "n.", zh: "课桌，书桌，办公桌", ipa: "/desk/" },
            { en: "bed", pos: "n.", zh: "床，花坛，河床", ipa: "/bed/" },
            { en: "egg", pos: "n.", zh: "蛋，鸡蛋", ipa: "/eɡ/" },
            { en: "bread", pos: "n.", zh: "面包", ipa: "/bred/" },
            { en: "friend", pos: "n.", zh: "朋友，友人，伙伴", ipa: "/frend/" },
            { en: "check", pos: "v./n.", zh: "检查，核对；支票，账单", ipa: "/tʃek/" },
            { en: "weather", pos: "n.", zh: "天气，气象", ipa: "/ˈweðə/" },
            { en: "memory", pos: "n.", zh: "记忆，记忆力，内存", ipa: "/ˈmeməri/" }
          ]
        },
        {
          id: "ipa-ae", symbol: "æ", file: "ae.mp3", pair: "ipa-e", letters: "a",
          examples: [
            { en: "cat", pos: "n.", zh: "猫，猫科动物", ipa: "/kæt/" },
            { en: "bag", pos: "n.", zh: "包，袋子，书包", ipa: "/bæɡ/" },
            { en: "apple", pos: "n.", zh: "苹果", ipa: "/ˈæpl/" },
            { en: "map", pos: "n./v.", zh: "地图；绘制地图", ipa: "/mæp/" },
            { en: "happy", pos: "adj.", zh: "开心的，快乐的，满意的", ipa: "/ˈhæpi/" },
            { en: "handbag", pos: "n.", zh: "手提包，拎包", ipa: "/ˈhændbæɡ/" },
            { en: "rabbit", pos: "n.", zh: "兔子，野兔", ipa: "/ˈræbɪt/" },
            { en: "planet", pos: "n.", zh: "行星，星球", ipa: "/ˈplænɪt/" },
            { en: "camera", pos: "n.", zh: "照相机，摄像机", ipa: "/ˈkæmrə/" },
            { en: "practice", pos: "n./v.", zh: "练习，实践，习惯", ipa: "/ˈpræktɪs/" }
          ]
        },
        {
          id: "ipa-o-short", symbol: "ɒ", file: "oopen.mp3", pair: "ipa-o-long", letters: "o / a",
          examples: [
            { en: "dog", pos: "n.", zh: "狗，犬", ipa: "/dɒɡ/" },
            { en: "hot", pos: "adj.", zh: "热的，辣的，热门的", ipa: "/hɒt/" },
            { en: "not", pos: "adv.", zh: "不，不是，没有", ipa: "/nɒt/" },
            { en: "box", pos: "n./v.", zh: "盒子，箱子；装箱，拳击", ipa: "/bɒks/" },
            { en: "clock", pos: "n.", zh: "时钟，挂钟", ipa: "/klɒk/" },
            { en: "shop", pos: "n./v.", zh: "商店，店铺；购物", ipa: "/ʃɒp/" },
            { en: "fox", pos: "n.", zh: "狐狸，狡猾的人", ipa: "/fɒks/" },
            { en: "rocket", pos: "n.", zh: "火箭，冲天炮", ipa: "/ˈrɒkɪt/" },
            { en: "hobby", pos: "n.", zh: "业余爱好，嗜好", ipa: "/ˈhɒbi/" },
            { en: "problem", pos: "n.", zh: "问题，难题，麻烦", ipa: "/ˈprɒbləm/" }
          ]
        },
        {
          id: "ipa-uh", symbol: "ʌ", file: "strut.mp3", pair: "ipa-a-long", letters: "u / o",
          examples: [
            { en: "duck", pos: "n./v.", zh: "鸭子，鸭肉；躲闪，低头", ipa: "/dʌk/" },
            { en: "cup", pos: "n.", zh: "杯子，奖杯", ipa: "/kʌp/" },
            { en: "sun", pos: "n.", zh: "太阳，阳光", ipa: "/sʌn/" },
            { en: "bus", pos: "n.", zh: "公交车，大巴", ipa: "/bʌs/" },
            { en: "study", pos: "n./v.", zh: "书房，研究；学习，攻读", ipa: "/ˈstʌdi/" },
            { en: "jump", pos: "v./n.", zh: "跳，跃；跳跃", ipa: "/dʒʌmp/" },
            { en: "lucky", pos: "adj.", zh: "幸运的，好运的", ipa: "/ˈlʌki/" },
            { en: "summer", pos: "n.", zh: "夏天，夏季", ipa: "/ˈsʌmə/" },
            { en: "country", pos: "n.", zh: "国家，乡村，乡下", ipa: "/ˈkʌntri/" },
            { en: "wonder", pos: "v./n.", zh: "想知道，惊奇；奇迹，奇观", ipa: "/ˈwʌndə/" }
          ]
        },
        {
          id: "ipa-u-short", symbol: "ʊ", file: "upsilon.mp3", pair: "ipa-u-long", letters: "oo / u",
          examples: [
            { en: "book", pos: "n./v.", zh: "书，本子；预订，预约", ipa: "/bʊk/" },
            { en: "good", pos: "adj./n.", zh: "好的，优秀的，有益的；好处", ipa: "/ɡʊd/" },
            { en: "look", pos: "v./n.", zh: "看，看起来；外表，表情", ipa: "/lʊk/" },
            { en: "foot", pos: "n.", zh: "脚，足，英尺，底部", ipa: "/fʊt/" },
            { en: "cook", pos: "v./n.", zh: "烹饪，做饭；厨师", ipa: "/kʊk/" },
            { en: "wood", pos: "n.", zh: "木头，木材，树林", ipa: "/wʊd/" },
            { en: "push", pos: "v./n.", zh: "推，按，催促；推力", ipa: "/pʊʃ/" },
            { en: "sugar", pos: "n.", zh: "糖，食糖", ipa: "/ˈʃʊɡə/" },
            { en: "cookie", pos: "n.", zh: "曲奇饼干，小甜饼", ipa: "/ˈkʊki/" },
            { en: "football", pos: "n.", zh: "足球，橄榄球", ipa: "/ˈfʊtbɔːl/" }
          ]
        },
        {
          id: "ipa-schwa", symbol: "ə", file: "schwa.mp3", pair: "ipa-er-long", letters: "er / a / o",
          examples: [
            { en: "teacher", pos: "n.", zh: "老师，教师", ipa: "/ˈtiːtʃə/" },
            { en: "brother", pos: "n.", zh: "哥哥，弟弟，兄弟", ipa: "/ˈbrʌðə/" },
            { en: "sofa", pos: "n.", zh: "沙发，长椅", ipa: "/ˈsəʊfə/" },
            { en: "panda", pos: "n.", zh: "熊猫，大熊猫", ipa: "/ˈpændə/" },
            { en: "banana", pos: "n.", zh: "香蕉", ipa: "/bəˈnɑːnə/" },
            { en: "doctor", pos: "n.", zh: "医生，大夫，博士", ipa: "/ˈdɒktə/" },
            { en: "water", pos: "n./v.", zh: "水，水域；浇水", ipa: "/ˈwɔːtə/" },
            { en: "cinema", pos: "n.", zh: "电影院，电影业", ipa: "/ˈsɪnəmə/" },
            { en: "police", pos: "n.", zh: "警察，警方", ipa: "/pəˈliːs/" },
            { en: "famous", pos: "adj.", zh: "著名的，出名的", ipa: "/ˈfeɪməs/" }
          ]
        }
      ]
    },
    {
      id: "diphthongs",
      title: "双元音 (8个)",
      group: "元音 · 20个",
      color: "yellow",
      desc: "从第一个音自然滑向第二个音，前重后轻。",
      items: [
        {
          id: "ipa-ei", symbol: "eɪ", file: "ei.mp3", letters: "a_e / ai / ay",
          examples: [
            { en: "cake", pos: "n.", zh: "蛋糕，糕饼", ipa: "/keɪk/" },
            { en: "name", pos: "n./v.", zh: "名字，名声；命名", ipa: "/neɪm/" },
            { en: "today", pos: "adv./n.", zh: "今天，现今", ipa: "/təˈdeɪ/" },
            { en: "rain", pos: "n./v.", zh: "雨，雨水；下雨", ipa: "/reɪn/" },
            { en: "play", pos: "v./n.", zh: "玩耍，演奏，比赛；戏剧", ipa: "/pleɪ/" },
            { en: "game", pos: "n.", zh: "游戏，比赛，运动会", ipa: "/ɡeɪm/" },
            { en: "train", pos: "n./v.", zh: "火车，列车；训练，培养", ipa: "/treɪn/" },
            { en: "brave", pos: "adj.", zh: "勇敢的，无畏的", ipa: "/breɪv/" },
            { en: "space", pos: "n.", zh: "太空，空间，空地", ipa: "/speɪs/" },
            { en: "holiday", pos: "n.", zh: "假期，节日", ipa: "/ˈhɒlədeɪ/" }
          ]
        },
        {
          id: "ipa-ai", symbol: "aɪ", file: "ai.mp3", letters: "i_e / igh / y",
          examples: [
            { en: "kite", pos: "n.", zh: "风筝", ipa: "/kaɪt/" },
            { en: "light", pos: "n./adj./v.", zh: "电灯，光线；轻的，浅色的；点亮", ipa: "/laɪt/" },
            { en: "nice", pos: "adj.", zh: "美好的，友好的，令人愉快的", ipa: "/naɪs/" },
            { en: "bike", pos: "n.", zh: "自行车，脚踏车", ipa: "/baɪk/" },
            { en: "time", pos: "n.", zh: "时间，次数，时代", ipa: "/taɪm/" },
            { en: "five", pos: "num.", zh: "五，五个", ipa: "/faɪv/" },
            { en: "night", pos: "n.", zh: "夜晚，夜间", ipa: "/naɪt/" },
            { en: "smile", pos: "v./n.", zh: "微笑；笑容", ipa: "/smaɪl/" },
            { en: "island", pos: "n.", zh: "岛，岛屿", ipa: "/ˈaɪlənd/" },
            { en: "science", pos: "n.", zh: "科学，自然科学", ipa: "/ˈsaɪəns/" }
          ]
        },
        {
          id: "ipa-oi", symbol: "ɔɪ", file: "oi.mp3", letters: "oy / oi",
          examples: [
            { en: "boy", pos: "n.", zh: "男孩，少年", ipa: "/bɔɪ/" },
            { en: "toy", pos: "n.", zh: "玩具，玩物", ipa: "/tɔɪ/" },
            { en: "coin", pos: "n.", zh: "硬币，金属货币", ipa: "/kɔɪn/" },
            { en: "joy", pos: "n.", zh: "欢乐，喜悦，乐趣", ipa: "/dʒɔɪ/" },
            { en: "oil", pos: "n.", zh: "油，石油，食用油", ipa: "/ɔɪl/" },
            { en: "join", pos: "v.", zh: "加入，参加，连接", ipa: "/dʒɔɪn/" },
            { en: "point", pos: "n./v.", zh: "要点，分数，小数点；指向", ipa: "/pɔɪnt/" },
            { en: "voice", pos: "n.", zh: "嗓音，说话声，意见", ipa: "/vɔɪs/" },
            { en: "noise", pos: "n.", zh: "噪音，吵闹声", ipa: "/nɔɪz/" },
            { en: "enjoy", pos: "v.", zh: "享受，喜爱，欣赏", ipa: "/ɪnˈdʒɔɪ/" }
          ]
        },
        {
          id: "ipa-ou", symbol: "əʊ", file: "ou.mp3", letters: "o_e / oa / ow",
          examples: [
            { en: "home", pos: "n./adv.", zh: "家，家乡，住所；在家，回家", ipa: "/həʊm/" },
            { en: "coat", pos: "n.", zh: "外套，大衣，皮毛", ipa: "/kəʊt/" },
            { en: "window", pos: "n.", zh: "窗户，橱窗，窗口", ipa: "/ˈwɪndəʊ/" },
            { en: "boat", pos: "n./v.", zh: "小船，艇；划船", ipa: "/bəʊt/" },
            { en: "snow", pos: "n./v.", zh: "雪，积雪；下雪", ipa: "/snəʊ/" },
            { en: "nose", pos: "n.", zh: "鼻子，嗅觉", ipa: "/nəʊz/" },
            { en: "cold", pos: "adj./n.", zh: "冷的，冷淡的；感冒，寒冷", ipa: "/kəʊld/" },
            { en: "robot", pos: "n.", zh: "机器人", ipa: "/ˈrəʊbɒt/" },
            { en: "golden", pos: "adj.", zh: "金色的，黄金般的，宝贵的", ipa: "/ˈɡəʊldən/" },
            { en: "moment", pos: "n.", zh: "片刻，瞬间，时刻", ipa: "/ˈməʊmənt/" }
          ]
        },
        {
          id: "ipa-au", symbol: "aʊ", file: "au.mp3", letters: "ou / ow",
          examples: [
            { en: "how", pos: "adv.", zh: "怎么样，如何，多么", ipa: "/haʊ/" },
            { en: "house", pos: "n.", zh: "房子，住宅，屋子", ipa: "/haʊs/" },
            { en: "brown", pos: "adj./n.", zh: "棕色的，褐色的；棕色", ipa: "/braʊn/" },
            { en: "mouse", pos: "n.", zh: "老鼠，电脑鼠标", ipa: "/maʊs/" },
            { en: "cloud", pos: "n.", zh: "云，云朵，云端", ipa: "/klaʊd/" },
            { en: "flower", pos: "n.", zh: "花，花朵，花卉", ipa: "/ˈflaʊə/" },
            { en: "mouth", pos: "n.", zh: "嘴，口腔，河口", ipa: "/maʊθ/" },
            { en: "mountain", pos: "n.", zh: "山，高山，山脉", ipa: "/ˈmaʊntən/" },
            { en: "tower", pos: "n.", zh: "塔，高楼，堡垒", ipa: "/ˈtaʊə/" },
            { en: "around", pos: "prep./adv.", zh: "在……周围，大约；到处", ipa: "/əˈraʊnd/" }
          ]
        },
        {
          id: "ipa-ia", symbol: "ɪə", file: "ia.mp3", letters: "ear / eer / ere",
          examples: [
            { en: "ear", pos: "n.", zh: "耳朵，听觉", ipa: "/ɪə/" },
            { en: "near", pos: "prep./adj./adv.", zh: "在……附近；近的；接近", ipa: "/nɪə/" },
            { en: "here", pos: "adv.", zh: "这里，在这里，向这里", ipa: "/hɪə/" },
            { en: "dear", pos: "adj./int.", zh: "亲爱的，昂贵的；哎呀", ipa: "/dɪə/" },
            { en: "year", pos: "n.", zh: "年，年度，年纪", ipa: "/jɪə/" },
            { en: "hear", pos: "v.", zh: "听见，听说，倾听", ipa: "/hɪə/" },
            { en: "deer", pos: "n.", zh: "鹿（单复同形）", ipa: "/dɪə/" },
            { en: "clear", pos: "adj./v.", zh: "清晰的，晴朗的，清澈的；清除", ipa: "/klɪə/" },
            { en: "cheer", pos: "v./n.", zh: "欢呼，鼓舞；欢呼声", ipa: "/tʃɪə/" },
            { en: "idea", pos: "n.", zh: "主意，想法，概念", ipa: "/aɪˈdɪə/" }
          ]
        },
        {
          id: "ipa-ea", symbol: "eə", file: "ea.mp3", letters: "air / ear / ere",
          examples: [
            { en: "chair", pos: "n.", zh: "椅子，座椅", ipa: "/tʃeə/" },
            { en: "where", pos: "adv./conj.", zh: "在哪里，到哪里", ipa: "/weə/" },
            { en: "bear", pos: "n./v.", zh: "熊；忍受，承受", ipa: "/beə/" },
            { en: "hair", pos: "n.", zh: "头发，毛发", ipa: "/heə/" },
            { en: "pear", pos: "n.", zh: "梨，梨树", ipa: "/peə/" },
            { en: "air", pos: "n.", zh: "空气，空中，氛围", ipa: "/eə/" },
            { en: "wear", pos: "v.", zh: "穿，戴，留（发/须）", ipa: "/weə/" },
            { en: "share", pos: "v./n.", zh: "分享，共用；份额", ipa: "/ʃeə/" },
            { en: "square", pos: "n./adj.", zh: "正方形，广场；平方的", ipa: "/skweə/" },
            { en: "careful", pos: "adj.", zh: "小心的，仔细的，谨慎的", ipa: "/ˈkeəfl/" }
          ]
        },
        {
          id: "ipa-ua", symbol: "ʊə", file: "ua.mp3", letters: "ure / oor / our",
          examples: [
            { en: "sure", pos: "adj./adv.", zh: "确信的，肯定的；当然", ipa: "/ʃʊə/" },
            { en: "poor", pos: "adj.", zh: "贫穷的，可怜的，差的", ipa: "/pʊə/" },
            { en: "tour", pos: "n./v.", zh: "旅行，观光，巡演", ipa: "/tʊə/" },
            { en: "pure", pos: "adj.", zh: "纯的，纯净的，纯粹的", ipa: "/pjʊə/" },
            { en: "cure", pos: "v./n.", zh: "治愈，解决；疗法", ipa: "/kjʊə/" },
            { en: "tourist", pos: "n.", zh: "游客，观光者", ipa: "/ˈtʊərɪst/" },
            { en: "usually", pos: "adv.", zh: "通常，一般地", ipa: "/ˈjuːʒʊəli/" },
            { en: "January", pos: "n.", zh: "一月", ipa: "/ˈdʒænjʊəri/" },
            { en: "valuable", pos: "adj.", zh: "宝贵的，贵重的，有价值的", ipa: "/ˈvæljʊəbl/" },
            { en: "Europe", pos: "n.", zh: "欧洲", ipa: "/ˈjʊərəp/" }
          ]
        }
      ]
    },
    {
      id: "consonants-voiceless",
      title: "清辅音 (11个)",
      group: "辅音 · 28个",
      color: "blue",
      desc: "送气发音，声带不震动。",
      items: [
        {
          id: "ipa-p", symbol: "p", file: "p.mp3", pair: "ipa-b", letters: "p / pp",
          examples: [
            { en: "pen", pos: "n.", zh: "钢笔，笔", ipa: "/pen/" },
            { en: "pig", pos: "n.", zh: "猪，小猪", ipa: "/pɪɡ/" },
            { en: "picture", pos: "n.", zh: "图画，照片，画面", ipa: "/ˈpɪktʃə/" },
            { en: "pencil", pos: "n.", zh: "铅笔", ipa: "/ˈpensl/" },
            { en: "panda", pos: "n.", zh: "熊猫，大熊猫", ipa: "/ˈpændə/" },
            { en: "pizza", pos: "n.", zh: "披萨，比萨饼", ipa: "/ˈpiːtsə/" },
            { en: "party", pos: "n.", zh: "派对，聚会，政党", ipa: "/ˈpɑːti/" },
            { en: "planet", pos: "n.", zh: "行星，星球", ipa: "/ˈplænɪt/" },
            { en: "project", pos: "n.", zh: "项目，工程，课题", ipa: "/ˈprɒdʒekt/" },
            { en: "popular", pos: "adj.", zh: "受欢迎的，流行的，通俗的", ipa: "/ˈpɒpjələ/" }
          ]
        },
        {
          id: "ipa-t", symbol: "t", file: "t.mp3", pair: "ipa-d", letters: "t / tt",
          examples: [
            { en: "toy", pos: "n.", zh: "玩具，玩物", ipa: "/tɔɪ/" },
            { en: "tall", pos: "adj.", zh: "高的，高大的", ipa: "/tɔːl/" },
            { en: "ticket", pos: "n.", zh: "票，门票，存衣牌", ipa: "/ˈtɪkɪt/" },
            { en: "table", pos: "n.", zh: "桌子，餐桌，表格", ipa: "/ˈteɪbl/" },
            { en: "tiger", pos: "n.", zh: "老虎", ipa: "/ˈtaɪɡə/" },
            { en: "tea", pos: "n.", zh: "茶，茶叶，茶点", ipa: "/tiː/" },
            { en: "today", pos: "adv./n.", zh: "今天，现今", ipa: "/təˈdeɪ/" },
            { en: "team", pos: "n.", zh: "队，团队，小组", ipa: "/tiːm/" },
            { en: "talent", pos: "n.", zh: "天赋，才能，人才", ipa: "/ˈtælənt/" },
            { en: "traffic", pos: "n.", zh: "交通，车流，流量", ipa: "/ˈtræfɪk/" }
          ]
        },
        {
          id: "ipa-k", symbol: "k", file: "k.mp3", pair: "ipa-g", letters: "k / c / ck",
          examples: [
            { en: "cat", pos: "n.", zh: "猫，猫科动物", ipa: "/kæt/" },
            { en: "key", pos: "n./adj.", zh: "钥匙，按键，答案；关键的", ipa: "/kiː/" },
            { en: "cake", pos: "n.", zh: "蛋糕，糕饼", ipa: "/keɪk/" },
            { en: "kite", pos: "n.", zh: "风筝", ipa: "/kaɪt/" },
            { en: "king", pos: "n.", zh: "国王，君主，大王", ipa: "/kɪŋ/" },
            { en: "candy", pos: "n.", zh: "糖果，甜食", ipa: "/ˈkændi/" },
            { en: "kitchen", pos: "n.", zh: "厨房", ipa: "/ˈkɪtʃɪn/" },
            { en: "castle", pos: "n.", zh: "城堡，堡垒", ipa: "/ˈkɑːsl/" },
            { en: "clever", pos: "adj.", zh: "聪明的，机灵的，巧妙的", ipa: "/ˈklevə/" },
            { en: "collect", pos: "v.", zh: "收集，收藏，领取", ipa: "/kəˈlekt/" }
          ]
        },
        {
          id: "ipa-f", symbol: "f", file: "f.mp3", pair: "ipa-v", letters: "f / ph",
          examples: [
            { en: "fan", pos: "n.", zh: "风扇，扇子，迷/粉丝", ipa: "/fæn/" },
            { en: "five", pos: "num.", zh: "五，五个", ipa: "/faɪv/" },
            { en: "friendly", pos: "adj.", zh: "友好的，亲切的", ipa: "/ˈfrendli/" },
            { en: "fish", pos: "n./v.", zh: "鱼，鱼肉；钓鱼", ipa: "/fɪʃ/" },
            { en: "face", pos: "n./v.", zh: "脸，表面；面对，朝向", ipa: "/feɪs/" },
            { en: "family", pos: "n.", zh: "家庭，家人，家族", ipa: "/ˈfæməli/" },
            { en: "photo", pos: "n.", zh: "照片，相片", ipa: "/ˈfəʊtəʊ/" },
            { en: "forest", pos: "n.", zh: "森林，林区", ipa: "/ˈfɒrɪst/" },
            { en: "future", pos: "n./adj.", zh: "未来，将来；未来的", ipa: "/ˈfjuːtʃə/" },
            { en: "fantastic", pos: "adj.", zh: "极好的，奇异的，了不起的", ipa: "/fænˈtæstɪk/" }
          ]
        },
        {
          id: "ipa-th", symbol: "θ", file: "th.mp3", pair: "ipa-dh", letters: "th",
          examples: [
            { en: "thank", pos: "v.", zh: "感谢，谢谢", ipa: "/θæŋk/" },
            { en: "three", pos: "num.", zh: "三，三个", ipa: "/θriː/" },
            { en: "maths", pos: "n.", zh: "数学（美式作 math）", ipa: "/mæθs/" },
            { en: "thin", pos: "adj.", zh: "瘦的，薄的，稀的", ipa: "/θɪn/" },
            { en: "think", pos: "v.", zh: "思考，认为，想", ipa: "/θɪŋk/" },
            { en: "mouth", pos: "n.", zh: "嘴，口腔，河口", ipa: "/maʊθ/" },
            { en: "tooth", pos: "n.", zh: "牙齿（复数 teeth）", ipa: "/tuːθ/" },
            { en: "earth", pos: "n.", zh: "地球，陆地，泥土", ipa: "/ɜːθ/" },
            { en: "healthy", pos: "adj.", zh: "健康的，有益健康的", ipa: "/ˈhelθi/" },
            { en: "thousand", pos: "num.", zh: "一千，数千", ipa: "/ˈθaʊznd/" }
          ]
        },
        {
          id: "ipa-s", symbol: "s", file: "s.mp3", pair: "ipa-z", letters: "s / c / ss",
          examples: [
            { en: "sun", pos: "n.", zh: "太阳，阳光", ipa: "/sʌn/" },
            { en: "sorry", pos: "adj.", zh: "对不起的，抱歉的，难过的", ipa: "/ˈsɒri/" },
            { en: "student", pos: "n.", zh: "学生，学员", ipa: "/ˈstjuːdnt/" },
            { en: "sister", pos: "n.", zh: "姐姐，妹妹，姐妹", ipa: "/ˈsɪstə/" },
            { en: "star", pos: "n./v.", zh: "星星，明星；主演", ipa: "/stɑː/" },
            { en: "city", pos: "n.", zh: "城市，都市", ipa: "/ˈsɪti/" },
            { en: "smile", pos: "v./n.", zh: "微笑；笑容", ipa: "/smaɪl/" },
            { en: "secret", pos: "n./adj.", zh: "秘密，秘诀；秘密的", ipa: "/ˈsiːkrət/" },
            { en: "science", pos: "n.", zh: "科学，自然科学", ipa: "/ˈsaɪəns/" },
            { en: "success", pos: "n.", zh: "成功，胜利，成功的人", ipa: "/səkˈses/" }
          ]
        },
        {
          id: "ipa-sh", symbol: "ʃ", file: "sh.mp3", pair: "ipa-zh", letters: "sh",
          examples: [
            { en: "shirt", pos: "n.", zh: "衬衫，衬衣", ipa: "/ʃɜːt/" },
            { en: "shoe", pos: "n.", zh: "鞋，鞋子", ipa: "/ʃuː/" },
            { en: "she", pos: "pron.", zh: "她", ipa: "/ʃiː/" },
            { en: "ship", pos: "n./v.", zh: "大船，轮船；运送", ipa: "/ʃɪp/" },
            { en: "fish", pos: "n./v.", zh: "鱼，鱼肉；钓鱼", ipa: "/fɪʃ/" },
            { en: "wash", pos: "v./n.", zh: "洗，清洗；洗涤", ipa: "/wɒʃ/" },
            { en: "sheep", pos: "n.", zh: "绵羊", ipa: "/ʃiːp/" },
            { en: "shine", pos: "v./n.", zh: "照耀，闪耀；光泽", ipa: "/ʃaɪn/" },
            { en: "shadow", pos: "n.", zh: "影子，阴影，暗影", ipa: "/ˈʃædəʊ/" },
            { en: "fresh", pos: "adj.", zh: "新鲜的，清新的，崭新的", ipa: "/freʃ/" }
          ]
        },
        {
          id: "ipa-ch", symbol: "tʃ", file: "ch.mp3", pair: "ipa-jh", letters: "ch / tch",
          examples: [
            { en: "chair", pos: "n.", zh: "椅子，座椅", ipa: "/tʃeə/" },
            { en: "teacher", pos: "n.", zh: "老师，教师", ipa: "/ˈtiːtʃə/" },
            { en: "watch", pos: "n./v.", zh: "手表；观看，注视，当心", ipa: "/wɒtʃ/" },
            { en: "chicken", pos: "n.", zh: "鸡，小鸡，鸡肉", ipa: "/ˈtʃɪkɪn/" },
            { en: "lunch", pos: "n.", zh: "午餐，午饭", ipa: "/lʌntʃ/" },
            { en: "child", pos: "n.", zh: "儿童，孩子（复数 children）", ipa: "/tʃaɪld/" },
            { en: "chess", pos: "n.", zh: "国际象棋", ipa: "/tʃes/" },
            { en: "chance", pos: "n.", zh: "机会，可能性，运气", ipa: "/tʃɑːns/" },
            { en: "change", pos: "v./n.", zh: "改变，更换；变化，零钱", ipa: "/tʃeɪndʒ/" },
            { en: "champion", pos: "n.", zh: "冠军，优胜者", ipa: "/ˈtʃæmpiən/" }
          ]
        },
        {
          id: "ipa-tr", symbol: "tr", file: "tr.mp3", pair: "ipa-dr", letters: "tr",
          examples: [
            { en: "tree", pos: "n.", zh: "树，乔木", ipa: "/triː/" },
            { en: "train", pos: "n./v.", zh: "火车；训练，培养", ipa: "/treɪn/" },
            { en: "try", pos: "v./n.", zh: "尝试，努力，试穿；尝试", ipa: "/traɪ/" },
            { en: "truck", pos: "n.", zh: "卡车，货车", ipa: "/trʌk/" },
            { en: "trip", pos: "n./v.", zh: "短途旅行；绊倒", ipa: "/trɪp/" },
            { en: "true", pos: "adj.", zh: "真的，真实的，正确的", ipa: "/truː/" },
            { en: "travel", pos: "v./n.", zh: "旅游，旅行，行进", ipa: "/ˈtrævl/" },
            { en: "traffic", pos: "n.", zh: "交通，车流", ipa: "/ˈtræfɪk/" },
            { en: "treasure", pos: "n./v.", zh: "宝藏，财富；珍视", ipa: "/ˈtreʒə/" },
            { en: "trust", pos: "v./n.", zh: "信任，信赖", ipa: "/trʌst/" }
          ]
        },
        {
          id: "ipa-ts", symbol: "ts", file: "ts.mp3", pair: "ipa-dz", letters: "ts",
          examples: [
            { en: "cats", pos: "n.", zh: "猫（复数）", ipa: "/kæts/" },
            { en: "hats", pos: "n.", zh: "帽子（复数）", ipa: "/hæts/" },
            { en: "coats", pos: "n.", zh: "外套，大衣（复数）", ipa: "/kəʊts/" },
            { en: "boats", pos: "n.", zh: "小船（复数）", ipa: "/bəʊts/" },
            { en: "kites", pos: "n.", zh: "风筝（复数）", ipa: "/kaɪts/" },
            { en: "ants", pos: "n.", zh: "蚂蚁（复数）", ipa: "/ænts/" },
            { en: "lights", pos: "n.", zh: "电灯，灯光（复数）", ipa: "/laɪts/" },
            { en: "sports", pos: "n.", zh: "体育运动（常用复数）", ipa: "/spɔːts/" },
            { en: "robots", pos: "n.", zh: "机器人（复数）", ipa: "/ˈrəʊbɒts/" },
            { en: "tickets", pos: "n.", zh: "票，门票（复数）", ipa: "/ˈtɪkɪts/" }
          ]
        },
        {
          id: "ipa-h", symbol: "h", file: "h.mp3", letters: "h / wh",
          examples: [
            { en: "home", pos: "n./adv.", zh: "家，住所；在家，回家", ipa: "/həʊm/" },
            { en: "handbag", pos: "n.", zh: "手提包，拎包", ipa: "/ˈhændbæɡ/" },
            { en: "how", pos: "adv.", zh: "怎么样，如何，多么", ipa: "/haʊ/" },
            { en: "happy", pos: "adj.", zh: "开心的，快乐的", ipa: "/ˈhæpi/" },
            { en: "hat", pos: "n.", zh: "帽子（常指有檐帽）", ipa: "/hæt/" },
            { en: "horse", pos: "n.", zh: "马", ipa: "/hɔːs/" },
            { en: "help", pos: "v./n.", zh: "帮助，援助，有用", ipa: "/help/" },
            { en: "hero", pos: "n.", zh: "英雄，勇士，男主角", ipa: "/ˈhɪərəʊ/" },
            { en: "history", pos: "n.", zh: "历史，历史课，经历", ipa: "/ˈhɪstri/" },
            { en: "holiday", pos: "n.", zh: "假期，假日，节日", ipa: "/ˈhɒlədeɪ/" }
          ]
        }
      ]
    },
    {
      id: "consonants-voiced",
      title: "浊辅音 (17个)",
      group: "辅音 · 28个",
      color: "purple",
      desc: "发音时声带震动。",
      items: [
        {
          id: "ipa-b", symbol: "b", file: "b.mp3", pair: "ipa-p", letters: "b / bb",
          examples: [
            { en: "book", pos: "n./v.", zh: "书，本子；预订", ipa: "/bʊk/" },
            { en: "bag", pos: "n.", zh: "包，袋子，书包", ipa: "/bæɡ/" },
            { en: "bedroom", pos: "n.", zh: "卧室，寝室", ipa: "/ˈbedruːm/" },
            { en: "boy", pos: "n.", zh: "男孩，少年", ipa: "/bɔɪ/" },
            { en: "ball", pos: "n.", zh: "球，球状物，舞会", ipa: "/bɔːl/" },
            { en: "bird", pos: "n.", zh: "鸟，禽", ipa: "/bɜːd/" },
            { en: "bus", pos: "n.", zh: "公交车，大巴", ipa: "/bʌs/" },
            { en: "build", pos: "v.", zh: "建造，搭建，建立", ipa: "/bɪld/" },
            { en: "bridge", pos: "n.", zh: "桥，桥梁", ipa: "/brɪdʒ/" },
            { en: "bright", pos: "adj.", zh: "明亮的，聪明的，鲜艳的", ipa: "/braɪt/" }
          ]
        },
        {
          id: "ipa-d", symbol: "d", file: "d.mp3", pair: "ipa-t", letters: "d / dd",
          examples: [
            { en: "dog", pos: "n.", zh: "狗，犬", ipa: "/dɒɡ/" },
            { en: "desk", pos: "n.", zh: "课桌，书桌", ipa: "/desk/" },
            { en: "door", pos: "n.", zh: "门，入口", ipa: "/dɔː/" },
            { en: "duck", pos: "n./v.", zh: "鸭子，鸭肉；躲闪", ipa: "/dʌk/" },
            { en: "dad", pos: "n.", zh: "爸爸，爹爹", ipa: "/dæd/" },
            { en: "dance", pos: "v./n.", zh: "跳舞；舞蹈，舞会", ipa: "/dɑːns/" },
            { en: "doctor", pos: "n.", zh: "医生，大夫，博士", ipa: "/ˈdɒktə/" },
            { en: "diamond", pos: "n.", zh: "钻石，菱形", ipa: "/ˈdaɪəmənd/" },
            { en: "diary", pos: "n.", zh: "日记，日记本", ipa: "/ˈdaɪəri/" },
            { en: "discover", pos: "v.", zh: "发现，发掘，查明", ipa: "/dɪˈskʌvə/" }
          ]
        },
        {
          id: "ipa-g", symbol: "ɡ", file: "g.mp3", pair: "ipa-k", letters: "g / gg",
          examples: [
            { en: "good", pos: "adj./n.", zh: "好的，优秀的；好处", ipa: "/ɡʊd/" },
            { en: "green", pos: "adj./n.", zh: "绿色的，环保的；绿色", ipa: "/ɡriːn/" },
            { en: "glasses", pos: "n.", zh: "眼镜（常用复数）", ipa: "/ˈɡlɑːsɪz/" },
            { en: "girl", pos: "n.", zh: "女孩，姑娘", ipa: "/ɡɜːl/" },
            { en: "game", pos: "n.", zh: "游戏，比赛", ipa: "/ɡeɪm/" },
            { en: "gift", pos: "n.", zh: "礼物，赠品，天赋", ipa: "/ɡɪft/" },
            { en: "grass", pos: "n.", zh: "草，草地，草坪", ipa: "/ɡrɑːs/" },
            { en: "gold", pos: "n./adj.", zh: "黄金，金币；金色的", ipa: "/ɡəʊld/" },
            { en: "guide", pos: "n./v.", zh: "向导，指南；引导，指导", ipa: "/ɡaɪd/" },
            { en: "galaxy", pos: "n.", zh: "星系，银河系", ipa: "/ˈɡæləksi/" }
          ]
        },
        {
          id: "ipa-v", symbol: "v", file: "v.mp3", pair: "ipa-f", letters: "v",
          examples: [
            { en: "very", pos: "adv./adj.", zh: "非常，很；正是的", ipa: "/ˈveri/" },
            { en: "five", pos: "num.", zh: "五，五个", ipa: "/faɪv/" },
            { en: "have", pos: "v.", zh: "有，吃/喝，进行", ipa: "/hæv/" },
            { en: "love", pos: "v./n.", zh: "爱，喜爱；爱，热爱", ipa: "/lʌv/" },
            { en: "river", pos: "n.", zh: "河，江，河流", ipa: "/ˈrɪvə/" },
            { en: "seven", pos: "num.", zh: "七，七个", ipa: "/ˈsevn/" },
            { en: "visit", pos: "v./n.", zh: "拜访，参观，游览", ipa: "/ˈvɪzɪt/" },
            { en: "village", pos: "n.", zh: "村庄，乡村", ipa: "/ˈvɪlɪdʒ/" },
            { en: "victory", pos: "n.", zh: "胜利，成功", ipa: "/ˈvɪktəri/" },
            { en: "adventure", pos: "n.", zh: "冒险，奇遇", ipa: "/ədˈventʃə/" }
          ]
        },
        {
          id: "ipa-dh", symbol: "ð", file: "dh.mp3", pair: "ipa-th", letters: "th",
          examples: [
            { en: "this", pos: "pron./det.", zh: "这，这个", ipa: "/ðɪs/" },
            { en: "that", pos: "pron./det.", zh: "那，那个", ipa: "/ðæt/" },
            { en: "brother", pos: "n.", zh: "哥哥，弟弟，兄弟", ipa: "/ˈbrʌðə/" },
            { en: "mother", pos: "n.", zh: "妈妈，母亲", ipa: "/ˈmʌðə/" },
            { en: "father", pos: "n.", zh: "爸爸，父亲", ipa: "/ˈfɑːðə/" },
            { en: "they", pos: "pron.", zh: "他们，她们，它们", ipa: "/ðeɪ/" },
            { en: "there", pos: "adv.", zh: "在那里，往那里", ipa: "/ðeə/" },
            { en: "weather", pos: "n.", zh: "天气，气象", ipa: "/ˈweðə/" },
            { en: "together", pos: "adv.", zh: "一起，共同", ipa: "/təˈɡeðə/" },
            { en: "smooth", pos: "adj.", zh: "光滑的，平坦的，顺利的", ipa: "/smuːð/" }
          ]
        },
        {
          id: "ipa-z", symbol: "z", file: "z.mp3", pair: "ipa-s", letters: "z / s",
          examples: [
            { en: "zoo", pos: "n.", zh: "动物园", ipa: "/zuː/" },
            { en: "nose", pos: "n.", zh: "鼻子，嗅觉", ipa: "/nəʊz/" },
            { en: "please", pos: "int./v.", zh: "请；使高兴，取悦", ipa: "/pliːz/" },
            { en: "zero", pos: "num./n.", zh: "零，零点", ipa: "/ˈzɪərəʊ/" },
            { en: "zebra", pos: "n.", zh: "斑马", ipa: "/ˈzebrə/" },
            { en: "music", pos: "n.", zh: "音乐，乐曲", ipa: "/ˈmjuːzɪk/" },
            { en: "busy", pos: "adj.", zh: "忙碌的，热闹的，占线的", ipa: "/ˈbɪzi/" },
            { en: "puzzle", pos: "n./v.", zh: "拼图，谜题；使困惑", ipa: "/ˈpʌzl/" },
            { en: "amazing", pos: "adj.", zh: "令人惊叹的，了不起的", ipa: "/əˈmeɪzɪŋ/" },
            { en: "museum", pos: "n.", zh: "博物馆", ipa: "/mjuˈziːəm/" }
          ]
        },
        {
          id: "ipa-zh", symbol: "ʒ", file: "zh.mp3", pair: "ipa-sh", letters: "s / si",
          examples: [
            { en: "usually", pos: "adv.", zh: "通常，一般地", ipa: "/ˈjuːʒuəli/" },
            { en: "treasure", pos: "n./v.", zh: "宝藏，财富；珍视", ipa: "/ˈtreʒə/" },
            { en: "television", pos: "n.", zh: "电视机，电视节目", ipa: "/ˈtelɪvɪʒn/" },
            { en: "pleasure", pos: "n.", zh: "愉快，快乐，荣幸", ipa: "/ˈpleʒə/" },
            { en: "measure", pos: "v./n.", zh: "测量，衡量；措施", ipa: "/ˈmeʒə/" },
            { en: "Asia", pos: "n.", zh: "亚洲", ipa: "/ˈeɪʒə/" },
            { en: "decision", pos: "n.", zh: "决定，抉择", ipa: "/dɪˈsɪʒn/" },
            { en: "casual", pos: "adj.", zh: "随意的，休闲的，偶然的", ipa: "/ˈkæʒuəl/" },
            { en: "vision", pos: "n.", zh: "视力，视野，愿景", ipa: "/ˈvɪʒn/" },
            { en: "garage", pos: "n.", zh: "车库，汽车修理厂", ipa: "/ˈɡærɑːʒ/" }
          ]
        },
        {
          id: "ipa-jh", symbol: "dʒ", file: "jh.mp3", pair: "ipa-ch", letters: "j / g / dge",
          examples: [
            { en: "job", pos: "n.", zh: "工作，职业，任务", ipa: "/dʒɒb/" },
            { en: "orange", pos: "n./adj.", zh: "橙子，橘子；橙色的", ipa: "/ˈɒrɪndʒ/" },
            { en: "fridge", pos: "n.", zh: "冰箱，电冰箱", ipa: "/frɪdʒ/" },
            { en: "jump", pos: "v./n.", zh: "跳，跃；跳跃", ipa: "/dʒʌmp/" },
            { en: "juice", pos: "n.", zh: "果汁，菜汁，汁液", ipa: "/dʒuːs/" },
            { en: "jacket", pos: "n.", zh: "夹克，短上衣", ipa: "/ˈdʒækɪt/" },
            { en: "page", pos: "n.", zh: "页，页面，网页", ipa: "/peɪdʒ/" },
            { en: "magic", pos: "n./adj.", zh: "魔法，魔术；神奇的", ipa: "/ˈmædʒɪk/" },
            { en: "giant", pos: "n./adj.", zh: "巨人，巨头；巨大的", ipa: "/ˈdʒaɪənt/" },
            { en: "energy", pos: "n.", zh: "能量，精力，能源", ipa: "/ˈenədʒi/" }
          ]
        },
        {
          id: "ipa-dr", symbol: "dr", file: "dr.mp3", pair: "ipa-tr", letters: "dr",
          examples: [
            { en: "dress", pos: "n./v.", zh: "连衣裙，服装；穿衣", ipa: "/dres/" },
            { en: "drink", pos: "v./n.", zh: "喝，饮；饮料", ipa: "/drɪŋk/" },
            { en: "draw", pos: "v.", zh: "画画，拉，吸引", ipa: "/drɔː/" },
            { en: "driver", pos: "n.", zh: "司机，驾驶员", ipa: "/ˈdraɪvə/" },
            { en: "dream", pos: "n./v.", zh: "梦想，梦；做梦", ipa: "/driːm/" },
            { en: "drum", pos: "n./v.", zh: "鼓；击鼓", ipa: "/drʌm/" },
            { en: "drop", pos: "v./n.", zh: "掉落，下降；水滴", ipa: "/drɒp/" },
            { en: "dragon", pos: "n.", zh: "龙，巨龙", ipa: "/ˈdræɡən/" },
            { en: "dry", pos: "adj./v.", zh: "干的，干燥的；弄干", ipa: "/draɪ/" },
            { en: "drawer", pos: "n.", zh: "抽屉", ipa: "/drɔː/" }
          ]
        },
        {
          id: "ipa-dz", symbol: "dz", file: "dz.mp3", pair: "ipa-ts", letters: "ds",
          examples: [
            { en: "birds", pos: "n.", zh: "鸟（复数）", ipa: "/bɜːdz/" },
            { en: "friends", pos: "n.", zh: "朋友（复数）", ipa: "/frendz/" },
            { en: "beds", pos: "n.", zh: "床（复数）", ipa: "/bedz/" },
            { en: "hands", pos: "n.", zh: "手，指针（复数）", ipa: "/hændz/" },
            { en: "cards", pos: "n.", zh: "卡片（复数）", ipa: "/kɑːdz/" },
            { en: "kids", pos: "n.", zh: "孩子们（复数）", ipa: "/kɪdz/" },
            { en: "words", pos: "n.", zh: "单词，话语（复数）", ipa: "/wɜːdz/" },
            { en: "clouds", pos: "n.", zh: "云朵（复数）", ipa: "/klaʊdz/" },
            { en: "roads", pos: "n.", zh: "道路，公路（复数）", ipa: "/rəʊdz/" },
            { en: "swords", pos: "n.", zh: "宝剑（复数）", ipa: "/sɔːdz/" }
          ]
        },
        {
          id: "ipa-m", symbol: "m", file: "m.mp3", letters: "m / mm",
          examples: [
            { en: "morning", pos: "n.", zh: "早晨，上午", ipa: "/ˈmɔːnɪŋ/" },
            { en: "meet", pos: "v.", zh: "遇见，结识，满足", ipa: "/miːt/" },
            { en: "room", pos: "n.", zh: "房间，空间，余地", ipa: "/ruːm/" },
            { en: "milk", pos: "n./v.", zh: "牛奶；挤奶", ipa: "/mɪlk/" },
            { en: "moon", pos: "n.", zh: "月亮，月球", ipa: "/muːn/" },
            { en: "map", pos: "n./v.", zh: "地图；绘制地图", ipa: "/mæp/" },
            { en: "monkey", pos: "n.", zh: "猴子", ipa: "/ˈmʌŋki/" },
            { en: "magic", pos: "n./adj.", zh: "魔法，魔术；神奇的", ipa: "/ˈmædʒɪk/" },
            { en: "museum", pos: "n.", zh: "博物馆", ipa: "/mjuˈziːəm/" },
            { en: "mountain", pos: "n.", zh: "高山，山脉", ipa: "/ˈmaʊntən/" }
          ]
        },
        {
          id: "ipa-n", symbol: "n", file: "n.mp3", letters: "n / nn / kn",
          examples: [
            { en: "nice", pos: "adj.", zh: "美好的，友好的，宜人的", ipa: "/naɪs/" },
            { en: "notebook", pos: "n.", zh: "笔记本，记事本", ipa: "/ˈnəʊtbʊk/" },
            { en: "nurse", pos: "n./v.", zh: "护士；护理，照料", ipa: "/nɜːs/" },
            { en: "name", pos: "n./v.", zh: "名字，名声；命名", ipa: "/neɪm/" },
            { en: "nine", pos: "num.", zh: "九，九个", ipa: "/naɪn/" },
            { en: "night", pos: "n.", zh: "夜晚，夜间", ipa: "/naɪt/" },
            { en: "new", pos: "adj.", zh: "新的，崭新的，不熟悉的", ipa: "/njuː/" },
            { en: "nature", pos: "n.", zh: "大自然，自然界，天性", ipa: "/ˈneɪtʃə/" },
            { en: "number", pos: "n.", zh: "数字，号码，数量", ipa: "/ˈnʌmbə/" },
            { en: "knight", pos: "n.", zh: "骑士，武士", ipa: "/naɪt/" }
          ]
        },
        {
          id: "ipa-ng", symbol: "ŋ", file: "ng.mp3", letters: "ng / n",
          examples: [
            { en: "strong", pos: "adj.", zh: "强壮的，坚固的，强烈的", ipa: "/strɒŋ/" },
            { en: "morning", pos: "n.", zh: "早晨，上午", ipa: "/ˈmɔːnɪŋ/" },
            { en: "long", pos: "adj./adv.", zh: "长的，长久的；长久地", ipa: "/lɒŋ/" },
            { en: "sing", pos: "v.", zh: "唱歌，鸣叫", ipa: "/sɪŋ/" },
            { en: "king", pos: "n.", zh: "国王，君主", ipa: "/kɪŋ/" },
            { en: "spring", pos: "n.", zh: "春天，泉水，弹簧", ipa: "/sprɪŋ/" },
            { en: "young", pos: "adj.", zh: "年轻的，幼小的", ipa: "/jʌŋ/" },
            { en: "wing", pos: "n.", zh: "翅膀，机翼", ipa: "/wɪŋ/" },
            { en: "blanket", pos: "n.", zh: "毯子，毛毯", ipa: "/ˈblæŋkɪt/" },
            { en: "building", pos: "n.", zh: "建筑物，大楼，建筑", ipa: "/ˈbɪldɪŋ/" }
          ]
        },
        {
          id: "ipa-l", symbol: "l", file: "l.mp3", letters: "l / ll",
          examples: [
            { en: "light", pos: "n./adj./v.", zh: "电灯，光；轻的；点亮", ipa: "/laɪt/" },
            { en: "school", pos: "n.", zh: "学校，学院", ipa: "/skuːl/" },
            { en: "tall", pos: "adj.", zh: "高的，高大的", ipa: "/tɔːl/" },
            { en: "lion", pos: "n.", zh: "狮子", ipa: "/ˈlaɪən/" },
            { en: "lake", pos: "n.", zh: "湖，湖泊", ipa: "/leɪk/" },
            { en: "leg", pos: "n.", zh: "腿，支架", ipa: "/leɡ/" },
            { en: "lucky", pos: "adj.", zh: "幸运的，好运的", ipa: "/ˈlʌki/" },
            { en: "library", pos: "n.", zh: "图书馆，藏书室", ipa: "/ˈlaɪbrəri/" },
            { en: "level", pos: "n./adj.", zh: "等级，关卡，水平；平的", ipa: "/ˈlevl/" },
            { en: "lantern", pos: "n.", zh: "灯笼，提灯", ipa: "/ˈlæntən/" }
          ]
        },
        {
          id: "ipa-r", symbol: "r", file: "r.mp3", letters: "r / rr / wr",
          examples: [
            { en: "red", pos: "adj./n.", zh: "红色的；红色", ipa: "/red/" },
            { en: "room", pos: "n.", zh: "房间，空间", ipa: "/ruːm/" },
            { en: "right", pos: "adj./adv./n.", zh: "正确的，右边的；权利", ipa: "/raɪt/" },
            { en: "run", pos: "v./n.", zh: "跑，经营，运行；跑步", ipa: "/rʌn/" },
            { en: "rain", pos: "n./v.", zh: "雨，雨水；下雨", ipa: "/reɪn/" },
            { en: "rabbit", pos: "n.", zh: "兔子", ipa: "/ˈræbɪt/" },
            { en: "river", pos: "n.", zh: "河流，江", ipa: "/ˈrɪvə/" },
            { en: "robot", pos: "n.", zh: "机器人", ipa: "/ˈrəʊbɒt/" },
            { en: "rocket", pos: "n.", zh: "火箭", ipa: "/ˈrɒkɪt/" },
            { en: "rescue", pos: "v./n.", zh: "营救，救援", ipa: "/ˈreskjuː/" }
          ]
        },
        {
          id: "ipa-j", symbol: "j", file: "j.mp3", letters: "y",
          examples: [
            { en: "yes", pos: "adv./int.", zh: "是的，对，好", ipa: "/jes/" },
            { en: "you", pos: "pron.", zh: "你，你们", ipa: "/juː/" },
            { en: "yellow", pos: "adj./n.", zh: "黄色的；黄色", ipa: "/ˈjeləʊ/" },
            { en: "year", pos: "n.", zh: "年，年度，年纪", ipa: "/jɪə/" },
            { en: "young", pos: "adj.", zh: "年轻的，幼小的", ipa: "/jʌŋ/" },
            { en: "yard", pos: "n.", zh: "院子，庭院，码（长度单位）", ipa: "/jɑːd/" },
            { en: "yesterday", pos: "adv./n.", zh: "昨天，昨日", ipa: "/ˈjestədeɪ/" },
            { en: "cute", pos: "adj.", zh: "可爱的，逗人喜爱的", ipa: "/kjuːt/" },
            { en: "music", pos: "n.", zh: "音乐，乐曲", ipa: "/ˈmjuːzɪk/" },
            { en: "universe", pos: "n.", zh: "宇宙，天地万物", ipa: "/ˈjuːnɪvɜːs/" }
          ]
        },
        {
          id: "ipa-w", symbol: "w", file: "w.mp3", letters: "w / wh",
          examples: [
            { en: "window", pos: "n.", zh: "窗户，橱窗，窗口", ipa: "/ˈwɪndəʊ/" },
            { en: "watch", pos: "n./v.", zh: "手表；观看，注视，当心", ipa: "/wɒtʃ/" },
            { en: "white", pos: "adj./n.", zh: "白色的，纯洁的；白色", ipa: "/waɪt/" },
            { en: "water", pos: "n./v.", zh: "水，水域；浇水", ipa: "/ˈwɔːtə/" },
            { en: "wall", pos: "n.", zh: "墙，城墙，墙壁", ipa: "/wɔːl/" },
            { en: "winter", pos: "n.", zh: "冬天，冬季", ipa: "/ˈwɪntə/" },
            { en: "wolf", pos: "n.", zh: "狼（复数 wolves）", ipa: "/wʊlf/" },
            { en: "world", pos: "n.", zh: "世界，地球，领域", ipa: "/wɜːld/" },
            { en: "wonderful", pos: "adj.", zh: "精彩的，极好的，绝妙的", ipa: "/ˈwʌndəfl/" },
            { en: "weekend", pos: "n.", zh: "周末，星期六和星期日", ipa: "/ˌwiːkˈend/" }
          ]
        }
      ]
    }
  ]
};
