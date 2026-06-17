const ANSWERS = [
  { key: "yes", label: "是", icon: "Y", value: 1 },
  { key: "probably", label: "大概是", icon: "~", value: 0.78 },
  { key: "unknown", label: "不确定", icon: "?", value: 0.5 },
  { key: "probablyNo", label: "大概不是", icon: "-", value: 0.22 },
  { key: "no", label: "不是", icon: "N", value: 0 },
];

const DATASETS = {
  general: {
    modeLabel: "通用人物局",
    targetLabel: "人物",
    answerPlaceholder: "输入你想的人物",
    maxQuestions: 15,
    guess: {
      minQuestions: 8,
      ratioQuestions: 10,
      confidence: 0.72,
      ratio: 2.2,
      minRatioConfidence: 0.62,
      softGuessAfter: 12,
      softGuessConfidence: 0.58,
      fallbackGuessAfter: 15,
      fallbackGuessConfidence: 0.5,
      minEffectiveAnswers: 4,
      lowSignalConfidence: 0.42,
      lowSignalAfter: 10,
      wrongCooldown: 3,
      closeCooldown: 2,
      winThreshold: 72,
      minWinAnswers: 4,
    },
    art: "./assets/oracle-panel.svg",
    candidates: [
      person("wukong", "孙悟空", "《西游记》里的齐天大圣", "会七十二变，手持金箍棒，来自中国古典神魔世界。", ["fictional", "china", "asia", "male", "ancient", "literature", "magic", "nonhuman", "martialArts", "iconicCostume"], ["虚构", "中国文化", "神魔"]),
      person("holmes", "福尔摩斯", "贝克街的侦探", "以观察、推理和冷静分析闻名的英国文学角色。", ["fictional", "europe", "male", "literature", "detective"], ["虚构", "侦探", "文学"]),
      person("harry", "哈利·波特", "霍格沃茨学生", "额头有闪电伤疤，故事围绕魔法学校和成长展开。", ["fictional", "europe", "male", "literature", "magic", "young", "iconicCostume"], ["虚构", "魔法", "少年"]),
      person("ironman", "钢铁侠", "穿战甲的超级英雄", "天才、富豪、工程师，用高科技战甲改变战局。", ["fictional", "us", "male", "tech", "superhero", "movie", "iconicCostume"], ["虚构", "科技", "英雄"]),
      person("doraemon", "哆啦A梦", "来自未来的机器猫", "蓝色机器猫，口袋里总能拿出奇妙道具。", ["fictional", "asia", "nonhuman", "tech", "young", "iconicCostume"], ["虚构", "动画", "非人类"]),
      person("mickey", "米老鼠", "经典动画形象", "标志性的圆耳朵和红短裤，是流行文化里的长青符号。", ["fictional", "us", "nonhuman", "movie", "iconicCostume"], ["虚构", "动画", "符号"]),
      person("mario", "马里奥", "任天堂游戏角色", "穿背带裤、留胡子，常在游戏关卡里跳跃冒险。", ["fictional", "europe", "male", "game", "iconicCostume"], ["虚构", "游戏", "冒险"]),
      person("einstein", "爱因斯坦", "理论物理学家", "相对论让他成为现代科学最醒目的名字之一。", ["real", "europe", "male", "deceased", "scientist", "nobel"], ["真实", "科学", "诺奖"]),
      person("curie", "居里夫人", "放射性研究先驱", "两度获得诺贝尔奖，在科学史上极具分量。", ["real", "europe", "female", "deceased", "scientist", "nobel"], ["真实", "科学", "女性"]),
      person("shakespeare", "莎士比亚", "英国戏剧家", "写下众多经典戏剧和诗篇，影响了世界文学。", ["real", "europe", "male", "deceased", "writer", "literature", "ancient"], ["真实", "文学", "欧洲"]),
      person("libai", "李白", "唐代诗人", "诗风豪放浪漫，是中文诗歌传统里的代表人物。", ["real", "china", "asia", "male", "deceased", "writer", "literature", "ancient"], ["真实", "诗人", "中国"]),
      person("chan", "成龙", "动作电影演员", "以动作喜剧、惊险特技和武打风格闻名。", ["real", "china", "asia", "male", "alive", "performer", "movie", "martialArts"], ["真实", "电影", "武打"]),
      person("swift", "Taylor Swift", "唱作歌手", "以流行音乐、叙事歌词和大型巡演闻名。", ["real", "us", "female", "alive", "performer", "music", "writer"], ["真实", "音乐", "美国"]),
      person("mj", "Michael Jackson", "流行音乐标志", "舞台表现力和音乐作品让他成为流行文化代表人物。", ["real", "us", "male", "deceased", "performer", "music", "iconicCostume"], ["真实", "音乐", "舞台"]),
      person("obama", "Barack Obama", "美国政治人物", "曾任美国总统，公众形象与现代政治密切相关。", ["real", "us", "male", "alive", "politics"], ["真实", "政治", "美国"]),
      person("cleopatra", "Cleopatra", "古埃及统治者", "古代地中海世界里极具辨识度的女性统治者。", ["real", "female", "deceased", "ancient", "politics", "ruler"], ["真实", "统治者", "古代"]),
      person("davinci", "Leonardo da Vinci", "文艺复兴巨匠", "兼具艺术、科学与发明想象力的跨界天才。", ["real", "europe", "male", "deceased", "scientist", "visualArt", "inventor", "ancient"], ["真实", "艺术", "发明"]),
      person("jobs", "Steve Jobs", "科技公司创办者", "与个人电脑、智能手机和产品设计文化紧密相连。", ["real", "us", "male", "deceased", "tech", "inventor"], ["真实", "科技", "创业"]),
    ],
    questions: [
      question("fictional", "TA 是虚构角色吗？", "虚构", 1.25, true),
      question("female", "TA 是女性吗？", "女性", 1.08),
      question("alive", "TA 现在还在世吗？", "在世", 0.95),
      question("china", "TA 和中国文化强相关吗？", "中国", 1.06),
      question("us", "TA 和美国流行文化强相关吗？", "美国", 0.96),
      question("europe", "TA 主要来自欧洲语境吗？", "欧洲", 0.96),
      question("ancient", "TA 属于古代或历史久远的形象吗？", "古典", 0.94),
      question("nonhuman", "TA 不是普通人类吗？", "非人类", 1.05),
      question("magic", "TA 有魔法或超能力设定吗？", "魔法", 1.04),
      question("superhero", "TA 是超级英雄吗？", "英雄", 1.12),
      question("game", "TA 首先让人想到电子游戏吗？", "游戏", 1.1),
      question("detective", "TA 与侦探或推理强相关吗？", "侦探", 1.1),
      question("scientist", "TA 和科学发现强相关吗？", "科学", 1.08),
      question("nobel", "TA 获得过诺贝尔奖吗？", "诺奖", 1.08),
      question("writer", "TA 是作家、诗人或重要创作者吗？", "写作", 0.95),
      question("music", "TA 和音乐强相关吗？", "音乐", 1.04),
      question("movie", "TA 和电影或动画强相关吗？", "影视", 0.98),
      question("tech", "TA 和科技、发明或工程强相关吗？", "科技", 0.98),
      question("politics", "TA 是政治领袖或统治者吗？", "政治", 1.05),
      question("martialArts", "TA 以武打或格斗形象著称吗？", "武打", 1.02),
      question("visualArt", "TA 以绘画或视觉艺术闻名吗？", "视觉艺术", 1.03),
      question("iconicCostume", "TA 有非常醒目的造型符号吗？", "造型", 0.78),
    ],
  },
  football: {
    modeLabel: "足球运动员局",
    targetLabel: "球员",
    answerPlaceholder: "输入你想的球员",
    maxQuestions: 80,
    guess: {
      minQuestions: 20,
      ratioQuestions: 20,
      confidence: 0.66,
      ratio: 1.65,
      minRatioConfidence: 0.58,
      softGuessAfter: 22,
      softGuessConfidence: 0.56,
      fallbackGuessAfter: 28,
      fallbackGuessConfidence: 0.48,
      hardGate: false,
      minEffectiveAnswers: 8,
      lowSignalConfidence: 0.42,
      lowSignalAfter: 20,
      wrongCooldown: 5,
      closeCooldown: 2,
      winThreshold: 70,
      minWinAnswers: 5,
    },
    art: "./assets/stadium-panel.svg",
    candidates: [
      player("messi", "Lionel Messi", "阿根廷前场核心", "左脚、盘带、组织和世界杯冠军，让他成为现代足球的标志人物。", ["forward", "southAmerica", "argentina", "worldCup", "ballonDor", "ucl", "leftFoot", "barcelona", "dribble", "playmaker", "wideForward"], ["阿根廷", "左脚", "金球奖"]),
      player("cristiano", "Cristiano Ronaldo", "葡萄牙前锋", "强大的进球产量、欧冠履历和皇家马德里时期让他辨识度极高。", ["forward", "europe", "portugal", "ballonDor", "ucl", "realMadrid", "premierLeague", "serieA", "centerForward", "speed"], ["葡萄牙", "前锋", "欧冠"]),
      player("mbappe", "Kylian Mbappé", "法国速度型前锋", "世界杯冠军，爆发力和纵深冲击是他的鲜明标签。", ["forward", "europe", "france", "worldCup", "realMadrid", "bornAfter1990", "speed", "wideForward", "centerForward"], ["法国", "速度", "前锋"]),
      player("neymar", "Neymar", "巴西技术型前锋", "花式盘带和创造力突出，巴塞罗那经历让他极易被锁定。", ["forward", "southAmerica", "brazil", "ucl", "barcelona", "bornAfter1990", "dribble", "wideForward"], ["巴西", "盘带", "巴萨"]),
      player("salah", "Mohamed Salah", "埃及边锋", "左脚内切、速度和英超进球效率是他的关键线索。", ["forward", "africa", "egypt", "ucl", "leftFoot", "premierLeague", "bornAfter1990", "speed", "wideForward"], ["埃及", "左脚", "英超"]),
      player("haaland", "Erling Haaland", "挪威中锋", "禁区终结能力强，德甲和英超经历都很醒目。", ["forward", "europe", "norway", "ucl", "premierLeague", "bundesliga", "bornAfter1990", "centerForward"], ["挪威", "中锋", "德甲"]),
      player("bellingham", "Jude Bellingham", "英格兰中场", "年轻中场，皇家马德里经历和大范围覆盖能力很突出。", ["midfielder", "europe", "england", "realMadrid", "bornAfter1990", "playmaker"], ["英格兰", "中场", "皇马"]),
      player("vinicius", "Vinícius Júnior", "巴西边锋", "速度、盘带和皇家马德里的欧冠舞台构成鲜明画像。", ["forward", "southAmerica", "brazil", "ucl", "realMadrid", "bornAfter1990", "speed", "dribble", "wideForward"], ["巴西", "边锋", "皇马"]),
      player("debruyne", "Kevin De Bruyne", "比利时中场", "传球视野和英超、德甲经历让他在组织型球员中很突出。", ["midfielder", "europe", "belgium", "ucl", "premierLeague", "bundesliga", "bornAfter1990", "playmaker"], ["比利时", "组织", "英超"]),
      player("modric", "Luka Modrić", "克罗地亚中场", "金球奖、皇家马德里和中场调度是他的核心线索。", ["midfielder", "europe", "croatia", "ballonDor", "ucl", "realMadrid", "playmaker"], ["克罗地亚", "中场", "金球奖"]),
      player("lewandowski", "Robert Lewandowski", "波兰中锋", "顶级终结能力，德甲、巴塞罗那和欧冠履历鲜明。", ["forward", "europe", "poland", "ucl", "bundesliga", "barcelona", "centerForward"], ["波兰", "中锋", "德甲"]),
      player("kane", "Harry Kane", "英格兰中锋", "英超和德甲经历都存在，射术与回撤策应同样醒目。", ["forward", "europe", "england", "premierLeague", "bundesliga", "bornAfter1990", "centerForward", "playmaker"], ["英格兰", "中锋", "英超"]),
      player("zidane", "Zinedine Zidane", "法国中场大师", "世界杯冠军、金球奖和皇家马德里经典时刻构成他的标识。", ["midfielder", "europe", "france", "worldCup", "ballonDor", "ucl", "realMadrid", "classicEra", "playmaker"], ["法国", "中场", "经典"]),
      player("ronaldinho", "Ronaldinho", "巴西艺术型前场", "盘带、笑容、巴塞罗那和金球奖，让他拥有极强个人风格。", ["forward", "midfielder", "southAmerica", "brazil", "worldCup", "ballonDor", "ucl", "barcelona", "serieA", "classicEra", "dribble", "playmaker"], ["巴西", "盘带", "经典"]),
      player("r9", "Ronaldo Nazário", "巴西现象级中锋", "爆发力、世界杯冠军和多家豪门经历，是九十年代末到本世纪初的巨星。", ["forward", "southAmerica", "brazil", "worldCup", "ballonDor", "realMadrid", "barcelona", "serieA", "classicEra", "centerForward", "speed"], ["巴西", "中锋", "经典"]),
      player("pele", "Pelé", "巴西传奇前锋", "世界杯冠军和历史地位是他最显著的线索。", ["forward", "southAmerica", "brazil", "worldCup", "classicEra", "centerForward"], ["巴西", "世界杯", "传奇"]),
      player("maradona", "Diego Maradona", "阿根廷传奇核心", "左脚、盘带、世界杯和那不勒斯岁月让他极具辨识度。", ["midfielder", "forward", "southAmerica", "argentina", "worldCup", "leftFoot", "serieA", "classicEra", "dribble", "playmaker"], ["阿根廷", "左脚", "经典"]),
      player("buffon", "Gianluigi Buffon", "意大利门将", "世界杯冠军和意甲漫长履历，是门将位置的代表人物。", ["goalkeeper", "europe", "italy", "worldCup", "serieA", "classicEra"], ["意大利", "门将", "世界杯"]),
      player("neuer", "Manuel Neuer", "德国门将", "世界杯冠军、欧冠和德甲经历，让他成为现代门将代表。", ["goalkeeper", "europe", "germany", "worldCup", "ucl", "bundesliga"], ["德国", "门将", "德甲"]),
      player("maldini", "Paolo Maldini", "意大利后卫", "防守、意甲和欧冠荣誉构成他的清晰画像。", ["defender", "europe", "italy", "ucl", "serieA", "classicEra", "defensiveIcon"], ["意大利", "后卫", "经典"]),
      player("ramos", "Sergio Ramos", "西班牙后卫", "世界杯冠军、皇家马德里和欧冠履历使他很容易被辨认。", ["defender", "europe", "spain", "worldCup", "ucl", "realMadrid", "defensiveIcon"], ["西班牙", "后卫", "皇马"]),
      player("xavi", "Xavi", "西班牙组织型中场", "巴塞罗那、世界杯和传控体系是他的关键线索。", ["midfielder", "europe", "spain", "worldCup", "ucl", "barcelona", "classicEra", "playmaker"], ["西班牙", "巴萨", "组织"]),
      player("iniesta", "Andrés Iniesta", "西班牙中场", "世界杯决赛进球、巴塞罗那和细腻控球构成他的标签。", ["midfielder", "europe", "spain", "worldCup", "ucl", "barcelona", "classicEra", "playmaker"], ["西班牙", "中场", "巴萨"]),
    ],
    questions: [
      question("forward", "TA 主要是进攻球员吗？", "进攻", 1.18, true),
      question("midfielder", "TA 主要踢中场吗？", "中场", 1.16),
      question("defender", "TA 主要踢后卫吗？", "后卫", 1.16),
      question("goalkeeper", "TA 是门将吗？", "门将", 1.22),
      question("southAmerica", "TA 来自南美洲吗？", "南美", 1.04),
      question("europe", "TA 来自欧洲吗？", "欧洲", 1.02),
      question("africa", "TA 来自非洲吗？", "非洲", 1.08),
      question("worldCup", "TA 拿过世界杯冠军吗？", "世界杯", 1.08),
      question("ballonDor", "TA 拿过金球奖吗？", "金球奖", 1.08),
      question("ucl", "TA 拿过欧冠冠军吗？", "欧冠", 0.92),
      question("leftFoot", "TA 是左脚特征很明显的球员吗？", "左脚", 1.04),
      question("barcelona", "TA 曾效力巴塞罗那吗？", "巴萨", 1.06),
      question("realMadrid", "TA 曾效力皇家马德里吗？", "皇马", 1.06),
      question("premierLeague", "TA 曾在英超踢球吗？", "英超", 0.92),
      question("bundesliga", "TA 曾在德甲踢球吗？", "德甲", 0.94),
      question("serieA", "TA 曾在意甲踢球吗？", "意甲", 0.94),
      question("bornAfter1990", "TA 是 1990 年以后出生的吗？", "90 后", 0.82),
      question("classicEra", "TA 的代表性巅峰在 2010 年以前吗？", "经典时代", 0.88),
      question("speed", "TA 以速度或爆发力著称吗？", "速度", 0.78),
      question("dribble", "TA 以盘带或花式技术著称吗？", "盘带", 0.82),
      question("playmaker", "TA 以组织或传球著称吗？", "组织", 0.86),
      question("centerForward", "TA 更像传统中锋或终结者吗？", "中锋", 0.92),
      question("wideForward", "TA 更常让人想到边锋或边路前场吗？", "边路", 0.88),
      question("defensiveIcon", "TA 是防守位置的标志性人物吗？", "防守", 0.9),
      question("argentina", "TA 来自阿根廷吗？", "阿根廷", 0.9),
      question("brazil", "TA 来自巴西吗？", "巴西", 0.9),
      question("france", "TA 来自法国吗？", "法国", 0.86),
      question("portugal", "TA 来自葡萄牙吗？", "葡萄牙", 0.86),
      question("spain", "TA 来自西班牙吗？", "西班牙", 0.82),
      question("england", "TA 来自英格兰吗？", "英格兰", 0.82),
      question("italy", "TA 来自意大利吗？", "意大利", 0.82),
      question("germany", "TA 来自德国吗？", "德国", 0.82),
    ],
  },
};

const ALIASES = {
  wukong: ["齐天大圣", "美猴王", "孙行者", "悟空"],
  holmes: ["Sherlock Holmes", "夏洛克福尔摩斯", "夏洛克"],
  harry: ["Harry Potter", "哈利波特"],
  ironman: ["Iron Man", "Tony Stark", "托尼史塔克", "托尼·斯塔克"],
  doraemon: ["机器猫", "多啦A梦", "Doraemon"],
  mickey: ["Mickey Mouse", "米奇", "米奇老鼠"],
  mario: ["Super Mario", "超级马里奥"],
  einstein: ["Albert Einstein", "阿尔伯特爱因斯坦"],
  curie: ["Marie Curie", "玛丽居里"],
  shakespeare: ["William Shakespeare", "威廉莎士比亚"],
  libai: ["李太白", "诗仙"],
  chan: ["Jackie Chan", "陈港生"],
  swift: ["泰勒斯威夫特", "泰勒", "Taylor Alison Swift"],
  mj: ["迈克尔杰克逊", "Michael Joseph Jackson"],
  obama: ["奥巴马", "贝拉克奥巴马"],
  cleopatra: ["克利奥帕特拉", "埃及艳后"],
  davinci: ["达芬奇", "Leonardo da Vinci", "列奥纳多达芬奇"],
  jobs: ["乔布斯", "Steven Jobs"],
  messi: ["梅西", "里奥梅西", "Leo Messi", "Messi"],
  "Théo Hernandez": ["Theo Hernandez", "Theo", "Théo", "特奥", "特奥·埃尔南德斯"],
  "Sergej Milinković-Savić": ["Sergej Milinkovic-Savic", "Milinkovic", "Milinković-Savić", "米林科维奇", "米林科维奇萨维奇"],
  cristiano: ["C罗", "Cristiano", "Ronaldo", "克里斯蒂亚诺罗纳尔多"],
  mbappe: ["姆巴佩", "Mbappe", "Kylian Mbappe"],
  neymar: ["内马尔", "Neymar Jr", "Neymar Junior"],
  salah: ["萨拉赫", "穆罕默德萨拉赫", "Mo Salah"],
  haaland: ["哈兰德", "Haaland", "Erling Braut Haaland"],
  bellingham: ["贝林厄姆", "Jude", "Bellingham"],
  vinicius: ["维尼修斯", "小熊", "Vini", "Vinicius Junior"],
  debruyne: ["德布劳内", "丁丁", "Kevin De Bruyne"],
  modric: ["莫德里奇", "魔笛", "Luka Modric"],
  lewandowski: ["莱万", "莱万多夫斯基", "Lewandowski"],
  kane: ["凯恩", "Harry Kane"],
  zidane: ["齐达内", "Zidane", "齐祖"],
  ronaldinho: ["罗纳尔迪尼奥", "小罗", "Ronaldinho Gaucho"],
  r9: ["罗纳尔多", "大罗", "R9", "Ronaldo"],
  pele: ["贝利", "Pele"],
  maradona: ["马拉多纳", "Diego Armando Maradona"],
  buffon: ["布冯", "Buffon"],
  neuer: ["诺伊尔", "Neuer"],
  maldini: ["马尔蒂尼", "Maldini"],
  ramos: ["拉莫斯", "Sergio Ramos"],
  xavi: ["哈维", "Xavi Hernandez"],
  iniesta: ["伊涅斯塔", "小白", "Andres Iniesta"],
};

const FOOTBALL_REGION_COUNTRIES = {
  region_europe: [
    "Albania", "ALB", "Armenia", "Austria", "Belgium", "BIH", "Bosnia and Herzegovina",
    "Bulgaria", "BUL", "Croatia", "Czech Republic", "Denmark", "England", "Estonia", "EST",
    "Finland", "FIN", "France", "GEO", "Georgia", "Germany", "Greece", "Hungary", "Iceland",
    "Ireland", "ISL", "Israel", "ISR", "Italy", "Kingdom of Denmark", "KOS", "Kosovo",
    "Lithuania", "LTU", "Luxembourg", "LUX", "MKD", "MNE", "Netherlands", "Northern Ireland",
    "Norway", "Poland", "Portugal", "Romania", "Russia", "Scotland", "Serbia", "Slovakia",
    "Slovenia", "Spain", "Sweden", "Switzerland", "Turkey", "Ukraine", "United Kingdom",
    "Wales",
  ],
  region_south_america: [
    "Argentina", "Brazil", "Chile", "CHI", "Colombia", "ECU", "Ecuador", "Paraguay", "PER",
    "Peru", "Suriname", "SUR", "Uruguay", "VEN", "Venezuela",
  ],
  region_africa: [
    "Algeria", "ANG", "Angola", "BFA", "Burkina Faso", "Cameroon", "Cape Verde", "COM",
    "Cote d'Ivoire", "Côte d'Ivoire", "CPV", "DR Congo", "Egypt", "EQG", "GAB", "Gambia",
    "GAM", "Ghana", "Guinea", "Guinea-Bissau", "Kenya", "KEN", "Libya", "Mali", "Morocco",
    "MTN", "NIG", "Nigeria", "Senegal", "Sierra Leone", "SLE", "South Africa", "Togo", "TOG",
    "Tunisia", "TUN", "Zambia", "ZAM", "Zimbabwe", "ZIM",
  ],
  region_asia: [
    "Australia", "China", "HKG", "Hong Kong", "IDN", "Indonesia", "Iran", "Japan", "Jordan",
    "Qatar", "Saudi Arabia", "South Korea",
  ],
  region_north_america: [
    "Canada", "Costa Rica", "CTA", "GLP", "Guadeloupe", "HAI", "Haiti", "Jamaica", "JAM",
    "Mexico", "Panama", "United States",
  ],
};

const FOOTBALL_REGION_COUNTRY_LOOKUP = Object.entries(FOOTBALL_REGION_COUNTRIES).reduce(
  (lookup, [region, countries]) => {
    countries.forEach((country) => {
      lookup.set(normalizeText(country), region);
    });
    return lookup;
  },
  new Map(),
);

const FOOTBALL_WORLD_CUP_2022_COUNTRIES = new Set([
  "Argentina", "Australia", "Belgium", "Brazil", "Cameroon", "Canada", "Costa Rica", "Croatia",
  "Denmark", "ECU", "Ecuador", "England", "France", "Germany", "Ghana", "Iran", "Japan",
  "Mexico", "Morocco", "Netherlands", "Poland", "Portugal", "Qatar", "Saudi Arabia", "Senegal",
  "Serbia", "South Korea", "Spain", "Switzerland", "Tunisia", "TUN", "United States", "Uruguay",
  "Wales",
].map(normalizeText));

const FOOTBALL_WORLD_CUP_NAMES = new Set([
  "Achraf Hakimi", "Adrien Rabiot", "Aleksandar Mitrovic", "Aleksandar Mitrović",
  "Alphonso Davies", "Antoine Griezmann", "Antonio Rudiger", "Antonio Rüdiger", "Aymeric Laporte",
  "Bernardo Silva", "Bruno Fernandes", "Bukayo Saka", "Casemiro", "Christian Pulisic",
  "Cristiano Ronaldo", "Dani Carvajal", "Darwin Nunez", "Darwin Núñez", "Dayot Upamecano",
  "Declan Rice", "Dominik Livakovic", "Dominik Livaković", "Eduardo Camavinga", "Fabinho",
  "Federico Valverde", "Ferran Torres", "Frenkie de Jong", "Gavi", "Gianluigi Donnarumma",
  "Harry Kane", "Heung-min Son", "Hirving Lozano", "Ivan Perisic", "Ivan Perišić",
  "Joao Cancelo", "João Cancelo", "Joshua Kimmich", "Jude Bellingham", "Jules Kounde",
  "Jules Koundé", "Kalidou Koulibaly", "Karim Benzema", "Kingsley Coman", "Kylian Mbappe",
  "Kylian Mbappé", "Lautaro Martinez", "Lautaro Martínez", "Leon Goretzka", "Lionel Messi",
  "Luka Modric", "Luka Modrić", "Marcos Acuna", "Marcos Acuña", "Marquinhos",
  "Mateo Kovacic", "Mateo Kovačić", "Memphis Depay", "N'Golo Kante", "N'Golo Kanté",
  "Neymar", "Neymar Jr", "Nico Williams", "Olivier Giroud", "Pedri", "Raphael Varane",
  "Raphinha", "Robert Lewandowski", "Rodri", "Rodrigo De Paul", "Rodrygo", "Ruben Dias",
  "Rúben Dias", "Ruben Neves", "Rúben Neves", "Sadio Mane", "Sadio Mané",
  "Serge Gnabry", "Sergej Milinkovic-Savic", "Sergej Milinković-Savić", "Son Heung-min",
  "Thibaut Courtois", "Theo Hernandez", "Théo Hernandez", "Vinicius Junior", "Vinícius Júnior",
  "Virgil van Dijk", "Yassine Bounou", "Youssef En-Nesyri",
].map(normalizeText));

const FOOTBALL_EXTRA_QUESTIONS = [
  { id: "retired", text: "TA 已经退役了吗？", chip: "已退役", weight: 1.08, family: "career" },
  { id: "league_asia", text: "TA 现在在亚洲联赛踢球吗？", chip: "亚洲联赛", weight: 1.04, family: "scope" },
  { id: "region_europe", text: "TA 的国家队属于欧洲足球圈吗？", chip: "欧洲足球圈", weight: 1.02, family: "region" },
  { id: "region_south_america", text: "TA 的国家队属于南美足球圈吗？", chip: "南美足球圈", weight: 1.04, family: "region" },
  { id: "region_africa", text: "TA 的国家队属于非洲足球圈吗？", chip: "非洲足球圈", weight: 1.04, family: "region" },
  { id: "region_asia", text: "TA 的国家队属于亚洲足球圈吗？", chip: "亚洲足球圈", weight: 1.02, family: "region" },
  { id: "region_north_america", text: "TA 的国家队属于北美或中北美足球圈吗？", chip: "中北美", weight: 0.92, family: "region" },
  { id: "world_cup_2022_country", text: "TA 的国家队参加过 2022 世界杯吗？", chip: "2022世界杯国家队", weight: 0.98, family: "career" },
  { id: "world_cup_participant", text: "TA 本人参加过世界杯正赛吗？", chip: "世界杯正赛", weight: 0.82, family: "career" },
  { id: "age_under_25", text: "TA 现在还不到 25 岁吗？", chip: "25岁以下", weight: 0.98, family: "age" },
  { id: "age_29_plus", text: "TA 现在已经 29 岁或更大吗？", chip: "29岁以上", weight: 0.98, family: "age" },
  { id: "position_outfield", text: "TA 是非门将球员吗？", chip: "非门将", weight: 0.84, family: "position" },
  { id: "attacking_half", text: "TA 更偏中前场职责吗？", chip: "中前场", weight: 0.92, family: "position" },
  { id: "defensive_half", text: "TA 更偏防守或门将职责吗？", chip: "防守职责", weight: 0.9, family: "position" },
];

const MANUAL_FOOTBALL_STARS = [
  footballStar("star_messi", "Lionel Messi", "阿根廷前场核心", "世界杯冠军，长期代表巴塞罗那和阿根廷，是现代足球最具辨识度的球员之一。", ["forward", "midfielder", "country_argentina", "region_south_america", "world_cup_2022_country", "world_cup_participant", "position_outfield", "attacking_half"], ["梅西", "Messi", "Leo Messi"], ["阿根廷", "世界杯", "前场"], { country: "Argentina", position: "forward", age: 39, scope: "Major star", retired: false }),
  footballStar("star_son", "Son Heung-min", "韩国前锋", "亚洲足球代表人物，速度、射门和英超热刺时期让他极具知名度。", ["forward", "country_south_korea", "region_asia", "world_cup_2022_country", "world_cup_participant", "position_outfield", "attacking_half"], ["孙兴慜", "孙兴民", "Son", "Heung-min Son"], ["韩国", "亚洲", "前锋"], { country: "South Korea", position: "forward", age: 34, scope: "Major star", retired: false }),
  footballStar("star_r9", "Ronaldo Nazário", "巴西现象级中锋", "爆发力、世界杯冠军和多家豪门经历，是九十年代末到本世纪初的标志性前锋。", ["retired", "forward", "country_brazil", "region_south_america", "world_cup_participant", "position_outfield", "attacking_half"], ["大罗", "罗纳尔多", "R9", "Ronaldo"], ["巴西", "中锋", "已退役"], { country: "Brazil", position: "forward", age: 49, scope: "Retired legend", retired: true }),
  footballStar("star_ronaldinho", "Ronaldinho", "巴西艺术型前场", "盘带、创造力、巴塞罗那和金球奖让他拥有极强个人风格。", ["retired", "forward", "midfielder", "country_brazil", "region_south_america", "world_cup_participant", "position_outfield", "attacking_half"], ["小罗", "罗纳尔迪尼奥", "Ronaldinho Gaucho"], ["巴西", "盘带", "已退役"], { country: "Brazil", position: "forward", age: 46, scope: "Retired legend", retired: true }),
  footballStar("star_zlatan", "Zlatan Ibrahimović", "瑞典中锋", "身体、技术和鲜明个性兼具，曾效力多家欧洲豪门。", ["retired", "forward", "country_sweden", "region_europe", "world_cup_participant", "position_outfield", "attacking_half"], ["伊布", "伊布拉希莫维奇", "Zlatan", "Ibrahimovic"], ["瑞典", "中锋", "已退役"], { country: "Sweden", position: "forward", age: 44, scope: "Retired legend", retired: true }),
  footballStar("star_beckenbauer", "Franz Beckenbauer", "德国传奇后卫", "清道夫位置的代表人物，球员和教练生涯都极具历史地位。", ["retired", "defender", "country_germany", "region_europe", "world_cup_participant", "position_outfield", "defensive_half"], ["贝肯鲍尔", "足球皇帝", "Beckenbauer"], ["德国", "后卫", "已退役"], { country: "Germany", position: "defender", age: 78, scope: "Retired legend", retired: true }),
  footballStar("star_pele", "Pelé", "巴西传奇前锋", "三夺世界杯，是足球史上最重要的名字之一。", ["retired", "forward", "country_brazil", "region_south_america", "world_cup_participant", "position_outfield", "attacking_half"], ["贝利", "Pele"], ["巴西", "世界杯", "已退役"], { country: "Brazil", position: "forward", age: 82, scope: "Retired legend", retired: true }),
  footballStar("star_maradona", "Diego Maradona", "阿根廷传奇核心", "左脚、盘带、世界杯和那不勒斯岁月让他极具辨识度。", ["retired", "forward", "midfielder", "country_argentina", "region_south_america", "world_cup_participant", "position_outfield", "attacking_half"], ["马拉多纳", "Diego Armando Maradona"], ["阿根廷", "世界杯", "已退役"], { country: "Argentina", position: "midfielder", age: 60, scope: "Retired legend", retired: true }),
];

applyExternalFootballData();

for (const group of Object.values(DATASETS)) {
  for (const candidate of group.candidates) {
    const existing = candidate.aliases ? [...candidate.aliases] : [];
    const extra = ALIASES[candidate.id] || ALIASES[candidate.name] || [];
    candidate.aliases = new Set([...existing, ...extra]);
  }
}

const els = {
  body: document.body,
  sceneArt: document.querySelector("#sceneArt"),
  answerGrid: document.querySelector("#answerGrid"),
  questionZone: document.querySelector("#questionZone"),
  questionText: document.querySelector("#questionText"),
  modeLabel: document.querySelector("#modeLabel"),
  roundLabel: document.querySelector("#roundLabel"),
  confidenceLabel: document.querySelector("#confidenceLabel"),
  confidenceFill: document.querySelector("#confidenceFill"),
  poolLabel: document.querySelector("#poolLabel"),
  signalLabel: document.querySelector("#signalLabel"),
  signalList: document.querySelector("#signalList"),
  clueCount: document.querySelector("#clueCount"),
  clueTrail: document.querySelector("#clueTrail"),
  undoTopBtn: document.querySelector("#undoTopBtn"),
  undoBtn: document.querySelector("#undoBtn"),
  skipBtn: document.querySelector("#skipBtn"),
  restartTop: document.querySelector("#restartTop"),
  resultLayer: document.querySelector("#resultLayer"),
  closeResult: document.querySelector("#closeResult"),
  correctBtn: document.querySelector("#correctBtn"),
  wrongBtn: document.querySelector("#wrongBtn"),
  revealFromResultBtn: document.querySelector("#revealFromResultBtn"),
  revealForm: document.querySelector("#revealForm"),
  revealInput: document.querySelector("#revealInput"),
  revealStatus: document.querySelector("#revealStatus"),
  matchOutput: document.querySelector("#matchOutput"),
  resultKicker: document.querySelector("#resultKicker"),
  resultAvatar: document.querySelector("#resultAvatar"),
  resultName: document.querySelector("#resultName"),
  resultBio: document.querySelector("#resultBio"),
  resultTags: document.querySelector("#resultTags"),
  alternatives: document.querySelector("#alternatives"),
};

let dataset = DATASETS[els.body.dataset.mode] || DATASETS.general;
let state;
let currentQuestion = null;
let latestScores = [];

function person(id, name, title, bio, traits, tags) {
  return { id, name, title, bio, traits: new Set(traits), tags };
}

function player(id, name, title, bio, traits, tags) {
  return person(id, name, title, bio, traits, tags);
}

function question(id, text, chip, weight = 1, starter = false, family = null) {
  return { id, text, chip, weight, starter, family: family || questionFamilyFromId(id) };
}

function applyExternalFootballData() {
  if (!Array.isArray(window.FOOTBALL_PLAYERS) || !Array.isArray(window.FOOTBALL_DYNAMIC_QUESTIONS)) return;

  const candidates = window.FOOTBALL_PLAYERS.map((entry) => ({
    id: entry.id,
    name: entry.name,
    title: entry.title,
    bio: entry.bio,
    traits: new Set(entry.traits || []),
    tags: entry.tags || [],
    aliases: new Set(entry.aliases || []),
    meta: entry.meta || {},
  }));
  mergeManualFootballStars(candidates);
  candidates.forEach(enrichFootballCandidate);

  const questions = new Map();
  for (const entry of window.FOOTBALL_DYNAMIC_QUESTIONS) {
    const q = polishFootballQuestion(entry);
    if (footballQuestionHasSignal(candidates, q)) questions.set(q.id, q);
  }
  for (const q of FOOTBALL_EXTRA_QUESTIONS) {
    if (footballQuestionHasSignal(candidates, q)) questions.set(q.id, q);
  }

  DATASETS.football.candidates = candidates;
  DATASETS.football.questions = [...questions.values()];
  DATASETS.football.maxQuestions = Math.max(80, DATASETS.football.questions.length);
  DATASETS.football.source = window.FOOTBALL_DATA_SOURCE || null;
}

function questionFamilyFromId(id) {
  if (id.startsWith("club_")) return "club";
  if (id.startsWith("country_")) return "country";
  if (id.startsWith("age_")) return "age";
  if (id.startsWith("scope_") || id.startsWith("league_")) return "scope";
  if (id.startsWith("region_")) return "region";
  if (id.startsWith("world_cup_")) return "career";
  if (["forward", "midfielder", "defender", "goalkeeper", "position_outfield", "attacking_half", "defensive_half"].includes(id)) {
    return "position";
  }
  return "general";
}

function polishFootballQuestion(entry) {
  const overrides = {
    scope_big_five: ["TA 现在在欧洲五大联赛体系踢球吗？", "五大联赛"],
    scope_chinese_super_league: ["TA 现在在中超联赛踢球吗？", "中超"],
    scope_saudi_pro_league: ["TA 现在在沙特联赛踢球吗？", "沙特联赛"],
  };
  const [text, chip] = overrides[entry.id] || [entry.text, entry.chip];
  return {
    id: entry.id,
    text,
    chip,
    weight: entry.weight || 1,
    starter: Boolean(entry.starter),
    family: entry.family || questionFamilyFromId(entry.id),
  };
}

function enrichFootballCandidate(candidate) {
  const { traits, meta = {} } = candidate;
  const scope = normalizeText(meta.scope || "");
  const position = normalizeText(meta.position || "");
  const age = knownFootballAge(meta);
  const region = regionTraitForCountry(meta.country);

  if (region) traits.add(region);
  if (meta.retired === true) traits.add("retired");
  if (scope === "chinesesuperleague" || scope === "saudiproleague") traits.add("league_asia");
  if (age !== null) {
    if (age < 25) traits.add("age_under_25");
    if (age >= 29) traits.add("age_29_plus");
  }
  if (position && position !== "goalkeeper") traits.add("position_outfield");
  if (position === "forward" || position === "midfielder") traits.add("attacking_half");
  if (position === "defender" || position === "goalkeeper") traits.add("defensive_half");
  if (FOOTBALL_WORLD_CUP_2022_COUNTRIES.has(normalizeText(meta.country || ""))) {
    traits.add("world_cup_2022_country");
  }
  if (candidateMatchesNameSet(candidate, FOOTBALL_WORLD_CUP_NAMES)) {
    traits.add("world_cup_participant");
  }
}

function footballStar(id, name, title, bio, traits, aliases, tags, meta) {
  return { id, name, title, bio, traits, aliases, tags, meta };
}

function mergeManualFootballStars(candidates) {
  for (const star of MANUAL_FOOTBALL_STARS) {
    const existing = candidates.find((candidate) => sameFootballName(candidate.name, star.name));
    if (existing) {
      star.traits.forEach((trait) => existing.traits.add(trait));
      existing.aliases = new Set([...(existing.aliases || []), ...star.aliases]);
      existing.tags = [...new Set([...(existing.tags || []), ...star.tags])];
      existing.meta = { ...star.meta, ...(existing.meta || {}) };
      continue;
    }
    candidates.push({
      id: star.id,
      name: star.name,
      title: star.title,
      bio: star.bio,
      traits: new Set(star.traits),
      tags: star.tags,
      aliases: new Set([star.name, ...star.aliases]),
      meta: star.meta,
    });
  }
}

function sameFootballName(left, right) {
  return normalizeText(left) === normalizeText(right);
}

function knownFootballAge(meta = {}) {
  if (meta.age === null || meta.age === undefined || meta.age === "") return null;
  const age = Number(meta.age);
  return Number.isFinite(age) ? age : null;
}

function regionTraitForCountry(country) {
  return FOOTBALL_REGION_COUNTRY_LOOKUP.get(normalizeText(country || "")) || null;
}

function candidateMatchesNameSet(candidate, names) {
  return candidateTerms(candidate).some((term) => names.has(normalizeText(term)));
}

function footballQuestionHasSignal(candidates, q) {
  let yes = 0;
  for (const candidate of candidates) {
    if (candidate.traits.has(q.id)) yes += 1;
  }
  return yes > 0 && yes < candidates.length;
}

function answerMeta(key) {
  return ANSWERS.find((answer) => answer.key === key) || ANSWERS[2];
}

function newGame() {
  state = {
    answers: [],
    eliminated: new Set(),
    history: [],
    resultOpen: false,
    suppressedGuess: false,
    guessCooldownUntil: 0,
    lowSignalNoticeShown: false,
  };
  currentQuestion = null;
  hideResult();
  hideLowSignalNotice();
  clearRevealResult();
  render();
}

function pushHistory() {
  state.history.push({
    answers: state.answers.slice(),
    eliminated: [...state.eliminated],
    suppressedGuess: state.suppressedGuess,
    guessCooldownUntil: state.guessCooldownUntil,
    lowSignalNoticeShown: state.lowSignalNoticeShown,
  });
}

function restoreHistory() {
  const last = state.history.pop();
  if (!last) return;
  state.answers = last.answers;
  state.eliminated = new Set(last.eliminated);
  state.suppressedGuess = last.suppressedGuess;
  state.guessCooldownUntil = last.guessCooldownUntil;
  state.lowSignalNoticeShown = last.lowSignalNoticeShown;
  hideResult();
  hideLowSignalNotice();
  clearRevealResult();
  render();
}

function scoreCandidates() {
  const scores = dataset.candidates
    .filter((candidate) => !state.eliminated.has(candidate.id))
    .map((candidate) => {
      let penalty = 0;
      let total = 0;
      let matched = 0;
      let used = 0;
      for (const item of state.answers) {
        const q = dataset.questions.find((entry) => entry.id === item.questionId);
        if (!q) continue;
        const value = answerMeta(item.answerKey).value;
        if (item.answerKey === "unknown") {
          penalty += q.weight * 0.035;
          continue;
        }
        const expected = expectedForQuestion(candidate, q);
        if (expected === null) {
          penalty += q.weight * 0.012;
          continue;
        }
        const closeness = answerCloseness(value, expected);
        total += q.weight;
        matched += closeness * q.weight;
        used += 1;
        penalty += q.weight * Math.pow(value - expected, 2);
      }
      return {
        candidate,
        score: Math.exp(-penalty * 2.35),
        matchRate: total ? matched / total : 0,
        used,
      };
    })
    .sort((a, b) => b.score - a.score);

  const total = scores.reduce((sum, item) => sum + item.score, 0) || 1;
  return scores.map((item) => ({
    ...item,
    confidence: item.score / total,
  }));
}

function expectedForQuestion(candidate, q) {
  if (q.family === "age" && candidate.meta && knownFootballAge(candidate.meta) === null) {
    return null;
  }
  if (q.family === "club" && candidate.meta && !candidate.meta.club) return null;
  if (q.family === "country" && candidate.meta && !candidate.meta.country) return null;
  return candidate.traits.has(q.id) ? 1 : 0;
}

function answerCloseness(value, expected) {
  return Math.max(0, 1 - Math.abs(value - expected));
}

function chooseQuestion(scores) {
  const answered = new Set(state.answers.map((item) => item.questionId));
  const unanswered = dataset.questions.filter((q) => !answered.has(q.id));
  if (!unanswered.length) return null;

  const starter = unanswered.find((q) => q.starter);
  if (state.answers.length === 0 && starter) return starter;

  const questionPool = unanswered.filter((q) => isQuestionAllowedByRhythm(q));
  if (!questionPool.length) return null;

  const poolSize = dataset === DATASETS.football ? 18 : 10;
  const pool = scores.slice(0, Math.min(poolSize, scores.length));
  const poolTotal = pool.reduce((sum, item) => sum + item.score, 0) || 1;
  let best = null;

  for (const q of questionPool) {
    let yesWeight = 0;
    let knownWeight = 0;
    for (const item of pool) {
      const expected = expectedForQuestion(item.candidate, q);
      if (expected === null) continue;
      knownWeight += item.score;
      if (expected === 1) yesWeight += item.score;
    }
    const minCoverage = q.family === "age" ? 0.34 : 0.16;
    if (knownWeight <= poolTotal * minCoverage) continue;
    const noWeight = knownWeight - yesWeight;
    if (yesWeight <= 0.0001 || noWeight <= 0.0001) continue;
    const balance = 1 - Math.abs(yesWeight - noWeight) / knownWeight;
    const coverage = Math.min(1, knownWeight / poolTotal);
    const freshness = 1 + Math.min(state.answers.length, 8) * 0.025;
    const value = balance * q.weight * freshness * coverage * questionFamilyMultiplier(q);
    if (!best || value > best.value) best = { question: q, value };
  }

  return best ? best.question : questionPool[0];
}

function isQuestionAllowedByRhythm(q) {
  if (isQuestionLockedByPositive(q)) return false;
  const family = q.family || questionFamilyFromId(q.id);
  const cooldown = questionFamilyCooldown(family);
  return !cooldown || questionsSinceFamily(family) >= cooldown;
}

function questionFamilyCooldown(family) {
  if (family === "club") return 4;
  if (family === "country") return 3;
  if (dataset !== DATASETS.football) return 0;
  if (family === "age") return 2;
  if (family === "position") return 1;
  if (family === "region") return 1;
  if (family === "career") return 1;
  if (family === "scope") return 1;
  return 0;
}

function isQuestionLockedByPositive(q) {
  const family = q.family || questionFamilyFromId(q.id);
  if (family !== "club" && family !== "country") return false;
  return state.answers.some((item) => {
    const answeredQuestion = dataset.questions.find((entry) => entry.id === item.questionId);
    const answeredFamily = answeredQuestion ? answeredQuestion.family || questionFamilyFromId(answeredQuestion.id) : null;
    return answeredFamily === family && isPositiveAnswer(item.answerKey);
  });
}

function questionsSinceFamily(family) {
  for (let index = state.answers.length - 1; index >= 0; index -= 1) {
    const q = dataset.questions.find((entry) => entry.id === state.answers[index].questionId);
    const answeredFamily = q ? q.family || questionFamilyFromId(q.id) : null;
    if (answeredFamily === family) return state.answers.length - 1 - index;
  }
  return Infinity;
}

function isPositiveAnswer(answerKey) {
  return answerKey === "yes" || answerKey === "probably";
}

function questionFamilyMultiplier(q) {
  const family = q.family || questionFamilyFromId(q.id);
  if (dataset !== DATASETS.football) return 1;
  if (family === "club") return 0.36;
  if (family === "country") return 0.56;
  if (family === "age") return 1.2;
  if (family === "region") return 1.12;
  if (family === "scope") return 1.08;
  if (family === "career") return 1.08;
  if (family === "position") return 1.02;
  return 1;
}

function shouldGuess(scores) {
  if (state.suppressedGuess) return false;
  const settings = dataset.guess;
  if (!scores.length || state.answers.length < settings.minQuestions) return false;
  if (state.answers.length < state.guessCooldownUntil) return false;
  const top = scores[0];
  const second = scores[1];
  const ratio = second ? top.score / Math.max(second.score, 0.0001) : 99;
  const noQuestion = chooseQuestion(scores) === null;
  const effective = effectiveAnswerCount();
  const matchRate = top.matchRate || 0;
  if (settings.minEffectiveAnswers && effective < settings.minEffectiveAnswers) return false;
  if (
    settings.lowSignalAfter &&
    state.answers.length >= settings.lowSignalAfter &&
    matchRate < settings.lowSignalConfidence
  ) {
    return false;
  }
  const confident = matchRate >= settings.confidence;
  if (settings.hardGate) return state.answers.length >= settings.minQuestions && matchRate > 0.85;
  const separated =
    state.answers.length >= settings.ratioQuestions &&
    matchRate >= settings.minRatioConfidence &&
    ratio >= settings.ratio;
  const softLate =
    settings.softGuessAfter &&
    state.answers.length >= settings.softGuessAfter &&
    matchRate >= settings.softGuessConfidence;
  const fallbackLate =
    settings.fallbackGuessAfter &&
    state.answers.length >= settings.fallbackGuessAfter &&
    matchRate >= settings.fallbackGuessConfidence;
  return confident || separated || softLate || fallbackLate || state.answers.length >= dataset.maxQuestions || noQuestion;
}

function effectiveAnswerCount() {
  return state.answers.filter((item) => item.answerKey !== "unknown").length;
}

function shouldShowLowSignalNotice(scores) {
  const settings = dataset.guess;
  if (!settings.lowSignalAfter || state.lowSignalNoticeShown) return false;
  if (state.answers.length < settings.lowSignalAfter) return false;
  const top = scores[0];
  if (!top) return false;
  return effectiveAnswerCount() < settings.minEffectiveAnswers || top.matchRate < settings.lowSignalConfidence;
}

function render() {
  dataset = DATASETS[els.body.dataset.mode] || DATASETS.general;
  latestScores = scoreCandidates();
  currentQuestion = chooseQuestion(latestScores);

  els.sceneArt.src = dataset.art;
  els.modeLabel.textContent = dataset.modeLabel;
  els.revealInput.placeholder = dataset.answerPlaceholder;
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === els.body.dataset.mode);
  });

  renderAnswers();
  renderStatus();
  renderSignals();
  renderClues();

  if (shouldShowLowSignalNotice(latestScores)) {
    state.lowSignalNoticeShown = true;
    showLowSignalNotice(latestScores[0] ? latestScores[0].matchRate : 0);
  }

  if (shouldGuess(latestScores)) {
    els.questionText.textContent = "我已经锁定一个答案。";
    els.roundLabel.textContent = `第 ${state.answers.length} 问`;
    setTimeout(() => showResult(latestScores), 180);
    return;
  }

  if (currentQuestion) {
    els.questionText.textContent = currentQuestion.text;
    els.roundLabel.textContent = `第 ${state.answers.length + 1} 问`;
  } else {
    const topRate = latestScores[0] ? latestScores[0].matchRate || 0 : 0;
    const enoughSignal =
      effectiveAnswerCount() >= (dataset.guess.minEffectiveAnswers || 0) &&
      topRate >= (dataset.guess.lowSignalConfidence || 0);
    els.questionText.textContent = enoughSignal
      ? "我已经没有更好的问题了。"
      : "线索还不够明确，请公布答案计算匹配率。";
    if (!dataset.guess.hardGate && enoughSignal) setTimeout(() => showResult(latestScores), 180);
  }
}

function renderAnswers() {
  if (!els.answerGrid.children.length) {
    els.answerGrid.innerHTML = ANSWERS.map(
      (answer) => `
        <button class="answer-button" type="button" data-answer="${answer.key}">
          <span class="answer-icon" aria-hidden="true">${answer.icon}</span>
          <span class="answer-label">${answer.label}</span>
        </button>
      `,
    ).join("");
  }

  els.answerGrid.querySelectorAll("[data-answer]").forEach((button) => {
    button.disabled = !currentQuestion && state.answers.length > 0;
  });
}

function renderStatus() {
  const confidence = latestScores[0] ? Math.round(displayedConfidence(latestScores[0]) * 100) : 0;
  const cooldown = Math.max(0, state.guessCooldownUntil - state.answers.length);
  const questionGap = Math.max(0, dataset.guess.minQuestions - state.answers.length);
  const effectiveGap = Math.max(0, (dataset.guess.minEffectiveAnswers || 0) - effectiveAnswerCount());
  els.confidenceLabel.textContent = `${confidence}%`;
  els.confidenceFill.style.width = `${Math.max(4, confidence)}%`;
  if (dataset.guess.hardGate) {
    const confidenceGap = Math.max(0, 86 - confidence);
    els.poolLabel.textContent = questionGap || confidenceGap
      ? `猜测门槛：还差 ${questionGap} 题 · ${confidenceGap}% 相关度 · ${latestScores.length} 个可能对象`
      : `${latestScores.length} 个可能对象 · 已达猜测门槛`;
  } else {
    if (cooldown) {
      els.poolLabel.textContent = `猜错冷却：至少再问 ${cooldown} 题 · ${latestScores.length} 个可能对象`;
    } else if (questionGap) {
      els.poolLabel.textContent = `再收集 ${questionGap} 题后考虑猜测 · ${latestScores.length} 个可能对象`;
    } else if (effectiveGap) {
      els.poolLabel.textContent = `还需要 ${effectiveGap} 个有效回答 · ${latestScores.length} 个可能对象`;
    } else {
      els.poolLabel.textContent = `${latestScores.length} 个可能对象`;
    }
  }
  els.undoBtn.disabled = state.history.length === 0;
  els.undoTopBtn.disabled = state.history.length === 0;
  els.skipBtn.disabled = !currentQuestion;
}

function renderSignals() {
  const top = latestScores.slice(0, 3);
  const cooldown = Math.max(0, state.guessCooldownUntil - state.answers.length);
  const topRate = top[0] ? displayedConfidence(top[0]) : 0;
  els.signalLabel.textContent = cooldown
    ? "继续收集"
    : topRate > 0.66
      ? "接近锁定"
      : topRate > 0.5
        ? "有方向"
      : "流动中";
  els.signalList.innerHTML = top
    .map((item, index) => {
      const width = Math.max(9, Math.round(displayedConfidence(item) * 100));
      return `
        <div class="signal-item">
          <div class="signal-row">
            <span>候选 ${index + 1}</span>
            <span>${width}%</span>
          </div>
          <div class="signal-bar" aria-hidden="true"><span style="width:${width}%"></span></div>
        </div>
      `;
    })
    .join("");
}

function displayedConfidence(item) {
  if (!item) return 0;
  const progress = Math.min(1, effectiveAnswerCount() / Math.max(1, dataset.guess.minQuestions));
  return (item.matchRate || 0) * (0.28 + progress * 0.72);
}

function renderClues() {
  els.clueCount.textContent = String(state.answers.length);
  if (!state.answers.length) {
    els.clueTrail.innerHTML = `<span class="empty-note">线索槽为空</span>`;
    return;
  }

  els.clueTrail.innerHTML = state.answers
    .slice(-8)
    .map((item) => {
      const q = dataset.questions.find((entry) => entry.id === item.questionId);
      const answer = answerMeta(item.answerKey);
      return `<span class="clue-chip"><strong>${answer.label}</strong> ${q ? q.chip : "线索"}</span>`;
    })
    .join("");
}

function answerQuestion(answerKey) {
  if (!currentQuestion) {
    if (!dataset.guess.hardGate) showResult(latestScores);
    return;
  }
  pushHistory();
  state.suppressedGuess = false;
  clearRevealResult();
  els.questionZone.classList.add("is-swapping");
  window.setTimeout(() => {
    state.answers.push({ questionId: currentQuestion.id, answerKey });
    els.questionZone.classList.remove("is-swapping");
    render();
  }, 170);
}

function showResult(scores) {
  if (state.resultOpen || !scores.length) return;
  state.resultOpen = true;
  const [top, ...rest] = scores;
  const candidate = top.candidate;
  const confidence = Math.round((top.matchRate || 0) * 100);

  els.resultKicker.textContent = `我猜是 | ${confidence}% 相关`;
  els.resultAvatar.textContent = initials(candidate.name);
  els.resultName.textContent = candidate.name;
  els.resultBio.textContent = `${candidate.title}。${candidate.bio}`;
  els.resultTags.innerHTML = candidate.tags.map((tag) => `<span>${tag}</span>`).join("");
  els.alternatives.innerHTML = rest
    .slice(0, 3)
    .map((item) => `<span class="alternative-pill">也可能是 ${item.candidate.name}</span>`)
    .join("");
  els.resultLayer.hidden = false;
  els.correctBtn.focus({ preventScroll: true });
}

function hideResult() {
  state && (state.resultOpen = false);
  els.resultLayer.hidden = true;
}

function showLowSignalNotice(matchRate) {
  hideLowSignalNotice();
  const layer = document.createElement("div");
  const effective = effectiveAnswerCount();
  const needed = dataset.guess.minEffectiveAnswers || 0;
  layer.className = "notice-layer";
  layer.id = "lowSignalNotice";
  layer.innerHTML = `
    <section class="notice-sheet" role="dialog" aria-modal="true" aria-labelledby="noticeTitle">
      <p class="notice-kicker">线索不足</p>
      <h2 id="noticeTitle">我还需要更明确的线索</h2>
      <p>已经问到第 ${state.answers.length} 问，但当前最高相关度约 ${Math.round(matchRate * 100)}%，有效回答 ${effective}/${needed}。请尽量减少“不确定”，再给我几个明确回答。</p>
      <button class="primary-action notice-action" id="noticeContinue" type="button">继续提问</button>
    </section>
  `;
  document.body.append(layer);
  const button = layer.querySelector("#noticeContinue");
  button.addEventListener("click", hideLowSignalNotice);
  button.focus({ preventScroll: true });
}

function hideLowSignalNotice() {
  document.querySelector("#lowSignalNotice")?.remove();
}

function closeResultAndContinue() {
  hideResult();
  state.suppressedGuess = true;
  state.guessCooldownUntil = Math.max(
    state.guessCooldownUntil,
    state.answers.length + dataset.guess.closeCooldown,
  );
  render();
}

function markWrongGuess() {
  if (!latestScores.length) return;
  pushHistory();
  state.suppressedGuess = false;
  state.guessCooldownUntil = Math.max(
    state.guessCooldownUntil,
    state.answers.length + dataset.guess.wrongCooldown,
  );
  state.eliminated.add(latestScores[0].candidate.id);
  hideResult();
  render();
}

function clearRevealResult() {
  if (!els.matchOutput) return;
  els.matchOutput.hidden = true;
  els.matchOutput.innerHTML = "";
  els.revealStatus.textContent = "待验证";
}

function focusRevealInput() {
  hideResult();
  els.revealInput.focus({ preventScroll: false });
  els.revealInput.select();
}

function handleRevealSubmit(event) {
  event.preventDefault();
  const query = els.revealInput.value.trim();
  if (!query) {
    renderRevealNotice("请输入一个答案。", "待验证");
    return;
  }

  const matches = searchCandidates(query);
  if (!matches.length || matches[0].searchScore < 54) {
    const closest = matches.slice(0, 3).map((item) => item.candidate.name);
    renderRevealNotice(
      closest.length
        ? `没有在当前题库中确认这个${dataset.targetLabel}。接近项：${closest.join("、")}。`
        : `没有在当前题库中找到这个${dataset.targetLabel}。`,
      "未找到",
    );
    return;
  }

  renderMatchResult(matches);
}

function renderRevealNotice(message, status) {
  els.revealStatus.textContent = status;
  els.matchOutput.hidden = false;
  els.matchOutput.innerHTML = `<p class="match-detail">${message}</p>`;
}

function renderMatchResult(matches) {
  const [best, ...rest] = matches;
  const candidate = best.candidate;
  const match = computeAnswerMatch(candidate);
  const settings = dataset.guess;
  const enoughAnswers = match.used >= settings.minWinAnswers;
  const win = enoughAnswers && match.rate >= settings.winThreshold;
  const verdict = win ? "你胜出" : enoughAnswers ? "匹配不足" : "线索不足";
  const closest = rest
    .slice(0, 3)
    .map((item) => `<span class="alternative-pill">${item.candidate.name}</span>`)
    .join("");
  const conflicts = match.conflicts.length
    ? `<div class="conflict-list">${match.conflicts
        .slice(0, 4)
        .map((item) => `<span>${item}</span>`)
        .join("")}</div>`
    : "";

  els.revealStatus.textContent = verdict;
  els.matchOutput.hidden = false;
  els.matchOutput.innerHTML = `
    <div class="match-summary ${win ? "is-win" : ""}">
      <strong>${match.rate}%</strong>
      <span>最终匹配率</span>
    </div>
    <p class="match-detail">搜索到 ${candidate.name}。依据 ${match.used} 个有效回答，胜出线为 ${settings.winThreshold}%。</p>
    <p class="match-verdict">${verdict}</p>
    ${conflicts}
    ${closest ? `<div class="match-candidates">${closest}</div>` : ""}
  `;
}

function computeAnswerMatch(candidate) {
  let total = 0;
  let matched = 0;
  let used = 0;
  const conflicts = [];

  for (const item of state.answers) {
    if (item.answerKey === "unknown") continue;
    const q = dataset.questions.find((entry) => entry.id === item.questionId);
    if (!q) continue;
    const value = answerMeta(item.answerKey).value;
    const expected = expectedForQuestion(candidate, q);
    if (expected === null) continue;
    const closeness = answerCloseness(value, expected);
    total += q.weight;
    matched += closeness * q.weight;
    used += 1;
    if (closeness < 0.45) {
      conflicts.push(`${answerMeta(item.answerKey).label} · ${q.chip}`);
    }
  }

  return {
    conflicts,
    rate: total ? Math.round((matched / total) * 100) : 0,
    used,
  };
}

function searchCandidates(query) {
  const normalized = normalizeText(query);
  if (!normalized) return [];

  return dataset.candidates
    .map((candidate) => {
      const searchScore = candidateTerms(candidate).reduce((best, term) => {
        return Math.max(best, scoreTerm(normalized, normalizeText(term)));
      }, 0);
      return { candidate, searchScore };
    })
    .filter((item) => item.searchScore > 0)
    .sort((a, b) => b.searchScore - a.searchScore);
}

function candidateTerms(candidate) {
  return [
    candidate.name,
    candidate.title,
    ...candidate.tags,
    ...candidate.aliases,
  ];
}

function scoreTerm(query, term) {
  if (!term) return 0;
  if (term === query) return 100;
  if (term.startsWith(query)) return 92;
  if (term.includes(query)) return 84;
  if (query.includes(term) && term.length >= 3) return 72;
  const similarity = editSimilarity(query, term);
  return similarity >= 0.72 ? Math.round(similarity * 70) : 0;
}

function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\u4e00-\u9fa5]/g, "");
}

function editSimilarity(a, b) {
  if (!a || !b || Math.max(a.length, b.length) > 34) return 0;
  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let diagonal = previous[0];
    previous[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const current = previous[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      previous[j] = Math.min(previous[j] + 1, previous[j - 1] + 1, diagonal + cost);
      diagonal = current;
    }
  }
  return 1 - previous[b.length] / Math.max(a.length, b.length);
}

function initials(name) {
  const clean = name.replace(/[·.]/g, " ").trim();
  const parts = clean.split(/\s+/);
  if (/^[A-Za-z]/.test(clean) && parts.length > 1) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return clean.slice(0, 2);
}

els.answerGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-answer]");
  if (!button || button.disabled) return;
  answerQuestion(button.dataset.answer);
});

els.skipBtn.addEventListener("click", () => answerQuestion("unknown"));
els.undoBtn.addEventListener("click", restoreHistory);
els.undoTopBtn.addEventListener("click", restoreHistory);
els.restartTop.addEventListener("click", newGame);
els.closeResult.addEventListener("click", closeResultAndContinue);
els.correctBtn.addEventListener("click", newGame);
els.wrongBtn.addEventListener("click", markWrongGuess);
els.revealFromResultBtn.addEventListener("click", focusRevealInput);
els.revealForm.addEventListener("submit", handleRevealSubmit);
els.revealInput.addEventListener("input", () => {
  if (!els.revealInput.value.trim()) clearRevealResult();
});

document.addEventListener("keydown", (event) => {
  if (els.resultLayer.hidden === false && event.key === "Escape") {
    closeResultAndContinue();
    return;
  }
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
  const index = Number(event.key) - 1;
  if (index >= 0 && index < ANSWERS.length) answerQuestion(ANSWERS[index].key);
});

newGame();
