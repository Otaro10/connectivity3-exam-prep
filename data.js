/* Connectivity 3 英文段考總複習 — 完整結構化資料檔 */
window.STUDY_DATA = {
  meta: {
    title: "Connectivity 3 英文段考總複習",
    subtitle: "Units 3–5 課本精華、TED 北極長泳、BBC 6 Minute English 與雙版本模擬考",
    examNote: "The exam paper has A/B version design（正式段考採 A/B 雙卷設計）",
    sources: [
      { label: "Connectivity 3 Student Book", detail: "Unit 3–5（SB p.25–60）及 Grammar Expander（p.130–134）" },
      { label: "老師檔案 Unit 3 What we read.docx", detail: "Unit 3 核心必考單字（含雙義辨析）與 22 題 QA" },
      { label: "TED Talk (HALd9FY5-VQ)", detail: "Lewis Pugh — How I swam the North Pole（完整逐字稿與關鍵詞）" },
      { label: "BBC 6 Minute English (ep-261105)", detail: "Could vaccines cure cancer?（官方逐字稿、詞彙與測驗）" }
    ],
    teacherPendingNotes: [
      "Unit 4 / Unit 5 老師額外發放的補充單字表（目前已完成課本 p.38, 40, 44, 46, 49, 50, 52, 54, 56, 58 完整詞彙整理）",
      "課堂討論過的 News English x1 新聞篇目（已在「新聞英文」分頁提供標題文法攻略與個人課堂紀錄區）",
      "老師專屬 U4U5QA 檔案原題（已在「口說討論」分頁建置 14 題高命中 U4/U5 QA，並支援自由新增老師題目）"
    ]
  },

  syllabus: [
    {
      id: "syl-ab",
      group: "考卷形式",
      title: "A / B 雙版本考卷設計",
      detail: "段考採 A/B 卷命題，考點對稱但題幹或選項順序不同。務必徹底理解觀念與句型，切勿死背選項字母。",
      target: "mock",
      ref: "Mock Exam A / B",
      status: "ready"
    },
    {
      id: "syl-vocab-book",
      group: "Vocabulary 單字",
      title: "U3–U5 Vocabulary List（課本 + Unit 3 補充檔）",
      detail: "包含書籍類型與描述、閱讀格式、Unit 3 補充檔 22 字、醫療程序、症狀、藥品與標示、災害種類、防災避難與傳染病。",
      target: "vocab",
      ref: "U3–U5 Vocab",
      status: "partial"
    },
    {
      id: "syl-vocab-ted",
      group: "Vocabulary 單字",
      title: "TED 影片單字：Lewis Pugh swims the North Pole",
      detail: "完整收錄演講真實逐字稿 39 個高頻單字與片語，附影片原句與中譯。",
      target: "ted",
      ref: "TED HALd9FY5-VQ",
      status: "ready"
    },
    {
      id: "syl-gram-p30",
      group: "Grammar 文法",
      title: "SB p.30 — Embedded Questions（間接問句／名詞子句）",
      detail: "if / whether 引導 yes/no 問句、直述句語序不可倒裝、標點符號判斷與 SB p.28 so/not 簡答。",
      target: "grammar",
      subTarget: "gram-p30",
      ref: "SB p.30 / p.130–131",
      status: "ready"
    },
    {
      id: "syl-gram-p40",
      group: "Grammar 文法",
      title: "SB p.40 — The Past Perfect（過去完成式）",
      detail: "had + p.p. 表達兩個過去事件中的先後順序，搭配 by / already / yet / before / after。",
      target: "grammar",
      subTarget: "gram-p40",
      ref: "SB p.40 / p.132–133",
      status: "ready"
    },
    {
      id: "syl-gram-p42",
      group: "Grammar 文法",
      title: "SB p.42 — Wish 表達遺憾與願望",
      detail: "現在狀態用過去式 / were；未來或能力用 would / could；過去遺憾用過去完成式；區分 wish 與 hope。",
      target: "grammar",
      subTarget: "gram-p42",
      ref: "SB p.42 / p.133",
      status: "ready"
    },
    {
      id: "syl-gram-p52",
      group: "Grammar 文法",
      title: "SB p.52 — Indirect Speech: Imperatives（祈使句轉述）",
      detail: "肯定祈使句轉 to + V、否定祈使句轉 not to + V，注意代名詞邏輯轉換與標點規則。",
      target: "grammar",
      subTarget: "gram-p52",
      ref: "SB p.52 / p.134",
      status: "ready"
    },
    {
      id: "syl-gram-p54",
      group: "Grammar 文法",
      title: "SB p.54 — Indirect Speech: say / tell 與時態後移",
      detail: "tell 接人稱受詞、say 不接；過去轉述動詞搭配時態後移規則及三種可不後移例外。",
      target: "grammar",
      subTarget: "gram-p54",
      ref: "SB p.54 / p.134",
      status: "ready"
    },
    {
      id: "syl-gram-review",
      group: "Grammar 文法",
      title: "Grammar Review in Class（課堂綜合複習）",
      detail: "全時態總覽與狀態動詞、動名詞 vs 不定詞高頻動詞表、主動 vs 被動語態速查與筆記區。",
      target: "grammar",
      subTarget: "gram-review",
      ref: "SB p.132 + 講義",
      status: "ready"
    },
    {
      id: "syl-read-p46",
      group: "Reading 閱讀",
      title: "SB p.46 — Choosing from the Options",
      detail: "比較傳統西醫、替代療法、互補療法與整合（全人）醫療照護四大學派。",
      target: "reading",
      subTarget: "read-p46",
      ref: "SB p.46",
      status: "ready"
    },
    {
      id: "syl-read-p56",
      group: "Reading 閱讀",
      title: "SB p.56 — Contagion: The Deadliest Outbreaks",
      detail: "地區性流行病 epidemic 與全球大流行 pandemic 差異、天花根除與疫苗史、四大公衛措施。",
      target: "reading",
      subTarget: "read-p56",
      ref: "SB p.56–57",
      status: "ready"
    },
    {
      id: "syl-read-bbc",
      group: "Reading 閱讀",
      title: "BBC 6 Minute English — Could vaccines cure cancer?",
      detail: "個人化 mRNA 癌症疫苗機制、6 大官方核心片語、WHO 問答與完整逐字稿。",
      target: "reading",
      subTarget: "read-bbc",
      ref: "ep-261105",
      status: "ready"
    },
    {
      id: "syl-read-news",
      group: "Reading 閱讀",
      title: "News English x1（課堂新聞主題延伸閱讀）",
      detail: "新聞標題文法省略規則、5W1H 倒金字塔速讀法、災害新聞標題改寫與個人課堂紀錄區。",
      target: "reading",
      subTarget: "read-news",
      ref: "課外新聞 × 1",
      status: "partial"
    },
    {
      id: "syl-lang",
      group: "Others 其他",
      title: "Language Use（SB p.39 & p.51 慣用語）",
      detail: "Unit 4 看診對話 8 大片語與 Unit 5 暴風雨新聞對話 7 大片語，含原版對話與克漏字。",
      target: "lang",
      ref: "SB p.39, p.51",
      status: "ready"
    },
    {
      id: "syl-discussion",
      group: "Others 其他",
      title: "Mini-Discussion（U4U5QA 口說短討論）",
      detail: "U4 & U5 主題 14 題高命中口說題（附範例回答、TTS 朗讀與個人擬答區）及 U3 老師原題。",
      target: "speaking",
      ref: "U4U5QA",
      status: "partial"
    },
    {
      id: "syl-listening",
      group: "Others 其他",
      title: "Listening（聽力技巧與 TTS 模擬測驗）",
      detail: "整合 U3–U5 課本聽力情境重點（閱讀格式、就醫紀錄、藥品標示、災害新聞、防災廣播）與 10 題語音模擬。",
      target: "listening",
      ref: "U3–U5 Listening",
      status: "ready"
    }
  ],

  vocabulary: [
    // ========== UNIT 3: SB p.26 Genres of books ==========
    { id: "v-u3-01", word: "novel", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（虛構）", zh: "長篇小說", enDef: "a long printed story about imaginary characters and events", example: "I didn't know U.S. author Philip Roth wrote twenty-seven novels during his life.", exampleZh: "我不知道美國作家菲利普・羅斯一生寫了二十七部長篇小說。" },
    { id: "v-u3-02", word: "crime fiction / mystery", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（虛構）", zh: "犯罪小說／推理懸疑小說", enDef: "stories about crimes, detectives, or unsolved secrets", example: "Have you read anything by Odette Sorell? They say her mysteries are great.", exampleZh: "你讀過奧黛特・索雷爾的作品嗎？大家說她的推理小說很棒。" },
    { id: "v-u3-03", word: "thriller", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（虛構）", zh: "驚悚小說", enDef: "a book with an exciting story, often about danger or espionage", example: "Actually, I'm not big on thrillers. The plots are way too complicated.", exampleZh: "其實我不太喜歡驚悚小說，情節實在太複雜了。" },
    { id: "v-u3-04", word: "fantasy", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（虛構）", zh: "奇幻小說", enDef: "a story involving magic and imaginary worlds", example: "Many teenagers enjoy reading fantasy novels set in magical kingdoms.", exampleZh: "許多青少年喜歡閱讀以魔法王國為背景的奇幻小說。" },
    { id: "v-u3-05", word: "romance", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（虛構）", zh: "浪漫愛情小說", enDef: "a story focused on a love relationship", example: "She always brings a lighthearted romance novel to read on vacation.", exampleZh: "她度假時總是會帶一本輕鬆的愛情小說來讀。" },
    { id: "v-u3-06", word: "science fiction", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（虛構）", zh: "科幻小說", enDef: "stories about imagined future science, space travel, or technology", example: "Dan enjoys reading science fiction about future civilizations.", exampleZh: "丹喜歡閱讀關於未來文明的科幻小說。" },
    { id: "v-u3-07", word: "current events", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（非虛構）", zh: "時事", enDef: "important political or social events happening right now", example: "Marcela reads digital news sites to stay informed about current events.", exampleZh: "瑪塞拉會看數位新聞網站以掌握時事。" },
    { id: "v-u3-08", word: "biography", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（非虛構）", zh: "傳記（他人撰寫）", enDef: "a book about a person's life written by someone else", example: "I just picked up a biography about the fashion designer Valentino.", exampleZh: "我剛買了一本關於時尚設計師范倫鐵諾的傳記。" },
    { id: "v-u3-09", word: "autobiography", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（非虛構）", zh: "自傳（本人撰寫）", enDef: "a book about a person's life written by that person", example: "The athlete wrote an inspiring autobiography about overcoming injury.", exampleZh: "這位運動員寫了一本講述克服傷痛的勵志自傳。" },
    { id: "v-u3-10", word: "travel book", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（非虛構）", zh: "旅遊書籍／遊記", enDef: "a book describing places and experiences while traveling", example: "She thinks that travel books are sometimes a waste of time.", exampleZh: "她覺得旅遊書有時候很浪費時間。" },
    { id: "v-u3-11", word: "self-help book", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.26 書籍類型（非虛構）", zh: "自我成長／勵志書籍", enDef: "a book giving advice on solving personal problems or improving life", example: "A good self-help book can offer practical tips for managing stress.", exampleZh: "一本好的自我成長書可以提供管理壓力的實用技巧。" },

    // ========== UNIT 3: SB p.28 Ways to describe a book ==========
    { id: "v-u3-12", word: "best-seller", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.28 書籍評價用語", zh: "暢銷書", enDef: "a book that is very popular and bought by many people", example: "She's always up on the latest best-sellers.", exampleZh: "她總是掌握最新的暢銷書資訊。" },
    { id: "v-u3-13", word: "page-turner", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.28 書籍評價用語", zh: "令人愛不釋手的書", enDef: "a book so interesting that you want to keep reading without stopping", example: "I've heard that mystery novel is a real page-turner.", exampleZh: "我聽說那本推理小說真的讓人欲罷不能。" },
    { id: "v-u3-14", word: "cliff-hanger", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.28 書籍評價用語", zh: "扣人心弦／懸疑未決的情節", enDef: "a story so exciting that you can't wait to find out what happens next", example: "The chapter ended on a cliff-hanger, so I had to keep reading.", exampleZh: "那一章停在懸念最緊張的地方，所以我不得不繼續讀下去。" },
    { id: "v-u3-15", word: "fast read", pos: "n. phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.28 書籍評價用語", zh: "輕鬆好讀、能快速讀完的書", enDef: "a book that is enjoyable and easy to finish in a short time", example: "This short novel is a fast read—perfect for a weekend flight.", exampleZh: "這本短篇小說很好讀，很適合在週末搭機時看。" },
    { id: "v-u3-16", word: "hard to follow", pos: "adj. phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.28 書籍評價用語", zh: "難以理解／情節難懂", enDef: "difficult to understand or keep track of", example: "My husband would like to know if the story was hard to follow.", exampleZh: "我先生想知道這個故事是不是很難懂。" },
    { id: "v-u3-17", word: "trash", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.28 書籍評價用語", zh: "劣質作品／垃圾（口語）", enDef: "something of very poor quality or offensive material", example: "No offense, but I thought the new thriller was just plain trash.", exampleZh: "無意冒犯，但我覺得那本新驚悚小說簡直就是爛透了。" },

    // ========== UNIT 3: SB p.32 Formats for reading & p.27 Zoom-In ==========
    { id: "v-u3-18", word: "hardcover", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.32 閱讀載體與格式", zh: "精裝書", enDef: "a book with a thick, stiff outer cover", example: "Hardcovers last longer on a bookshelf, but they are heavy to carry.", exampleZh: "精裝書在書架上比較耐用，但帶出門很重。" },
    { id: "v-u3-19", word: "paperback", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.32 閱讀載體與格式", zh: "平裝書", enDef: "a book with a flexible paper cover", example: "What's a disadvantage of paperbacks for her when she travels?", exampleZh: "對她來說，旅行時帶平裝書有什麼缺點？" },
    { id: "v-u3-20", word: "audiobook", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.32 閱讀載體與格式", zh: "有聲書", enDef: "a recording of a book being read aloud", example: "Edgar loves audiobooks because he likes listening while commuting.", exampleZh: "艾德格喜歡有聲書，因為他喜歡通勤時用聽的。" },
    { id: "v-u3-21", word: "e-reader", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.32 閱讀載體與格式", zh: "電子書閱讀器", enDef: "a handheld electronic device designed for reading digital books", example: "Why is this e-reader not working properly?", exampleZh: "為什麼這台電子書閱讀器沒辦法正常運作？" },
    { id: "v-u3-22", word: "podcast", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.32 閱讀載體與格式", zh: "播客／網路廣播節目", enDef: "a digital audio series that listeners can stream or download", example: "I listen to a 6-minute English podcast every morning.", exampleZh: "我每天早上都會聽六分鐘的英語播客節目。" },
    { id: "v-u3-23", word: "can't put it down", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.27 Zoom-In 片語", zh: "愛不釋手、停不下來", enDef: "to find a book so engaging that you cannot stop reading it", example: "Did you know she wrote a new thriller? I just can't put it down.", exampleZh: "你知道她寫了一本新的驚悚小說嗎？我簡直停不下來。" },
    { id: "v-u3-24", word: "not big on", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.27 Zoom-In 片語", zh: "不太喜歡／不太感興趣", enDef: "not very interested in or fond of something", example: "Me? I'm not big on books. I do my reading on my phone.", exampleZh: "我嗎？我不太愛看書，我都在手機上閱讀。" },
    { id: "v-u3-25", word: "be better off (doing)", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.27 Zoom-In 片語", zh: "⋯⋯會更好／更明智", enDef: "to be in a better situation if you do something else", example: "You'd be better off asking my sister Liz about non-fiction.", exampleZh: "非虛構類的書，你問我姊姊麗茲會更好。" },
    { id: "v-u3-26", word: "be up on", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.27 Zoom-In 片語", zh: "熟悉／隨時掌握最新資訊", enDef: "to be well-informed about the latest news or trends", example: "She's always up on the latest best-sellers.", exampleZh: "她總是很了解最新的暢銷書。" },
    { id: "v-u3-27", word: "hooked on", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.27 Zoom-In 片語", zh: "著迷於／對⋯⋯上癮", enDef: "enjoying something so much that you are strongly attracted to it", example: "When I was her age I was totally hooked on reading.", exampleZh: "我在她這個年紀時完全沉迷於閱讀。" },
    { id: "v-u3-28", word: "switch over to", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.27 Zoom-In 片語", zh: "轉換／改用⋯⋯", enDef: "to change from one habit, method, or system to another", example: "I've never switched over to reading on a screen.", exampleZh: "我從來沒有改用螢幕閱讀。" },
    { id: "v-u3-29", word: "nothing beats", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "SB p.27 Zoom-In 片語", zh: "沒有什麼比得上⋯⋯", enDef: "nothing is better than something", example: "To my mind, nothing beats the feeling of real paper in my hands.", exampleZh: "對我而言，沒有什麼比得上把實體紙本捧在手上的感覺。" },
    { id: "v-u3-30", word: "digital native", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "SB p.27 / p.34 閱讀關鍵字", zh: "數位原生代", enDef: "someone who has grown up using digital technology from childhood", example: "High school and college students, who are all digital natives, read fast on screens.", exampleZh: "身為數位原生代的高中生與大學生，在螢幕上讀得很快。" },

    // ========== UNIT 3: 老師 DOCX 必考單字（全部 22 字） ==========
    { id: "v-u3-31", word: "superb", pos: "adj.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "極棒的、卓越的", enDef: "of very high quality; excellent", example: "Do you think your health is in a superb condition?", exampleZh: "你覺得自己的健康狀況處於極佳的狀態嗎？" },
    { id: "v-u3-32", word: "dominating", pos: "adj.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "支配的、主導的", enDef: "having the most influence or control over something", example: "Has there been any news dominating social media these days?", exampleZh: "最近有任何佔據社群媒體版面的新聞嗎？" },
    { id: "v-u3-33", word: "fiction", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "虛構小說（總稱）", enDef: "literature describing imaginary events and people", example: "Do you prefer reading fiction or non-fiction?", exampleZh: "你比較喜歡讀虛構小說還是非虛構作品？" },
    { id: "v-u3-34", word: "issue", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字（多義）", zh: "①問題、議題 ②（報刊的）期", enDef: "(1) an important problem or topic; (2) one edition of a magazine or newspaper", example: "There's an article on marine life in the latest issue.", exampleZh: "最新一期雜誌裡有一篇關於海洋生物的文章。", note: "必考雙義：have issues with（與⋯⋯有問題）vs. the latest/next issue（最新／下一期）" },
    { id: "v-u3-35", word: "account for", pos: "v. phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字（多義）", zh: "①解釋、說明 ②佔⋯⋯比例／組成", enDef: "(1) to explain the reason for; (2) to form a particular amount or part of something", example: "It's difficult to account for the recent increase in violent crime.", exampleZh: "很難解釋近期暴力犯罪增加的原因。", note: "必考雙義：account for the difference（解釋差異）vs. account for the vast majority（佔絕大多數）" },
    { id: "v-u3-36", word: "visual aids", pos: "n. phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "視覺輔助教材", enDef: "images, charts, or videos used to support understanding", example: "Do most teachers use visual aids to get the main point across?", exampleZh: "大多數老師會用視覺輔助教材來傳達重點嗎？" },
    { id: "v-u3-37", word: "distraction", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "分心事物、干擾", enDef: "something that takes your attention away from what you are doing", example: "Turning off phone notifications helps eliminate distractions while studying.", exampleZh: "關掉手機通知有助於排除讀書時的干擾。" },
    { id: "v-u3-38", word: "involve", pos: "v.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "使參與、包含", enDef: "to include or engage someone actively in an activity", example: "I prefer teaching methods that actively involve students in learning.", exampleZh: "我偏好能讓學生主動參與學習的教學方式。" },
    { id: "v-u3-39", word: "object to", pos: "v. phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "反對（後接 N / V-ing）", enDef: "to express disagreement or disapproval of something", example: "Do you object to the label 'strawberry generation'?", exampleZh: "你反對「草莓族」這個標籤嗎？", note: "介系詞 to 後面接名詞或動名詞 V-ing" },
    { id: "v-u3-40", word: "skim", pos: "v.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "瀏覽、略讀", enDef: "to read text quickly to get only the main idea", example: "Which section do you skim first when you read the news?", exampleZh: "看新聞時你最先瀏覽哪一個版面？" },
    { id: "v-u3-41", word: "criticism", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "批評、評論", enDef: "the act of expressing disapproval or pointing out faults", example: "What's the most recent criticism you've gotten?", exampleZh: "你最近受到的批評是什麼？" },
    { id: "v-u3-42", word: "obtain a sense of satisfaction", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "獲得滿足感", enDef: "to gain a feeling of fulfillment or pleasure from doing something", example: "Finishing a challenging book helps me obtain a sense of satisfaction.", exampleZh: "讀完一本有挑戰性的書讓我獲得滿足感。" },
    { id: "v-u3-43", word: "exquisite", pos: "adj.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "精緻的、極其優美的", enDef: "extremely beautiful, delicate, or finely made", example: "Would you like to try an exquisite dinner at a Michelin-starred restaurant?", exampleZh: "你想在米其林星級餐廳品嚐精緻晚餐嗎？" },
    { id: "v-u3-44", word: "periodical", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "期刊、定期出版物", enDef: "a magazine or journal published at regular intervals", example: "Have you ever looked up information in academic periodicals?", exampleZh: "你曾在學術期刊裡查過資料嗎？" },
    { id: "v-u3-45", word: "cope with", pos: "v. phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "應付、處理", enDef: "to deal successfully with a difficult situation", example: "Are you able to cope with a part-time job and studies at the same time?", exampleZh: "你能同時應付打工和課業嗎？" },
    { id: "v-u3-46", word: "preserve", pos: "v.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "維護、保存", enDef: "to keep something in its original state or protect it from harm", example: "We should preserve the planet for future generations.", exampleZh: "我們應該為下一代維護這顆星球。" },
    { id: "v-u3-47", word: "on impulse", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "憑衝動、一時衝動", enDef: "acting suddenly without careful thought or planning", example: "Have you ever bought anything on impulse and regretted it?", exampleZh: "你曾一時衝動買下東西又後悔嗎？" },
    { id: "v-u3-48", word: "spiritual dimension", pos: "n. phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "精神層面、心靈面向", enDef: "the aspect of life related to inner meaning, values, or spirit", example: "Reading philosophy helps people explore their spiritual dimension.", exampleZh: "閱讀哲學有助於探索自己的精神層面。" },
    { id: "v-u3-49", word: "a wide array of", pos: "phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "大量的、各式各樣的", enDef: "a large and varied collection or range of things", example: "Educational publishers offer an array of digital materials.", exampleZh: "教育出版商提供各式各樣的數位教材。" },
    { id: "v-u3-50", word: "indication", pos: "n.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "顯示、跡象", enDef: "a sign that something exists or is likely to happen", example: "There are recent indications that speed doesn't improve learning outcomes.", exampleZh: "近期有跡象顯示閱讀速度並不一定能提升學習成效。" },
    { id: "v-u3-51", word: "offset", pos: "v.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "彌補、抵銷", enDef: "to balance or compensate for something undesirable", example: "Publishers try to offset the drawbacks of digital materials.", exampleZh: "出版商設法彌補數位教材的缺點。" },
    { id: "v-u3-52", word: "oppose / be opposed to", pos: "v. / adj. phr.", category: "u3", unit: "Unit 3", subtopic: "老師檔案 Unit 3 補充單字", zh: "反對", enDef: "to disagree strongly with a plan, action, or belief", example: "Many local residents are opposed to the new factory project.", exampleZh: "許多當地居民反對這項新工廠計畫。", note: "oppose + N（不加 to）vs. be opposed to + N/V-ing（要加 to）" },

    // ========== UNIT 4: SB p.38 Medical procedures ==========
    { id: "v-u4-01", word: "medical checkup", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.38 醫療檢查與程序", zh: "健康檢查", enDef: "a thorough medical examination to check general health", example: "I wish my dad had had a checkup last year.", exampleZh: "我真希望我爸去年有去做健康檢查。" },
    { id: "v-u4-02", word: "X-ray", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.38 醫療檢查與程序", zh: "X 光檢查", enDef: "a medical image taken to see inside the body, especially bones", example: "The assistant had already taken the patient's X-rays.", exampleZh: "助理已經幫病患照完 X 光了。" },
    { id: "v-u4-03", word: "filling", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.38 醫療檢查與程序", zh: "補牙填充物", enDef: "material placed into a decayed tooth by a dentist", example: "I missed my appointment to get a filling.", exampleZh: "我錯過了去補牙的預約。" },
    { id: "v-u4-04", word: "dental examination", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.38 醫療檢查與程序", zh: "牙科檢查", enDef: "a checkup of the teeth and gums by a dentist", example: "Regular dental examinations prevent serious tooth decay.", exampleZh: "定期牙科檢查能預防嚴重的蛀牙。" },
    { id: "v-u4-05", word: "shot", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.38 醫療檢查與程序", zh: "打針、注射（同 injection）", enDef: "an injection of medicine or vaccine", example: "Getting a flu shot makes some people a little nervous.", exampleZh: "打流感疫苗讓有些人有點緊張。" },
    { id: "v-u4-06", word: "eye test", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.38 醫療檢查與程序", zh: "視力檢查", enDef: "an examination of how well someone can see", example: "After the eye test, I wish I had gotten glasses years ago.", exampleZh: "做完視力檢查後，我真希望自己幾年前就配眼鏡了。" },
    { id: "v-u4-07", word: "blood test", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.38 醫療檢查與程序", zh: "抽血檢查", enDef: "a lab test of a blood sample to diagnose conditions", example: "The doctor ordered a blood test to rule out infection.", exampleZh: "醫師安排了抽血檢查以排除感染。" },
    { id: "v-u4-08", word: "surgery", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.38 醫療檢查與程序", zh: "外科手術", enDef: "a medical operation in which a doctor cuts open the body", example: "To be honest, surgery terrifies me. I hope I never need that!", exampleZh: "老實說，開刀讓我很害怕，希望我永遠不需要！" },

    // ========== UNIT 4: SB p.40 Symptoms & conditions ==========
    { id: "v-u4-09", word: "short of breath", pos: "adj. phr.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "呼吸急促、喘不過氣", enDef: "having difficulty breathing or needing more air", example: "She felt short of breath after climbing three flights of stairs.", exampleZh: "她爬了三層樓梯後覺得喘不過氣。" },
    { id: "v-u4-10", word: "swollen", pos: "adj.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "腫脹的", enDef: "larger than normal because of fluid or injury", example: "He has a swollen ankle after twisting it yesterday.", exampleZh: "他昨天扭到後腳踝腫了起來。" },
    { id: "v-u4-11", word: "rash", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "紅疹、皮疹", enDef: "an area of red, irritated spots on the skin", example: "I have a headache, a backache, a rash, and a sore throat.", exampleZh: "我頭痛、背痛、起紅疹，而且喉嚨痛。" },
    { id: "v-u4-12", word: "itch", pos: "n. / v.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "發癢、搔癢感", enDef: "an uncomfortable feeling on the skin that makes you want to scratch", example: "This cream helps calm the itch from mosquito bites.", exampleZh: "這條藥膏可以緩解蚊蟲叮咬的癢感。" },
    { id: "v-u4-13", word: "bruise", pos: "n. / v.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "瘀青", enDef: "a dark mark on the skin caused by hitting something", example: "How do you usually treat a bad bruise on your arm?", exampleZh: "你通常怎麼處理手臂上嚴重的瘀青？" },
    { id: "v-u4-14", word: "dizzy", pos: "adj.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "頭暈的、暈眩的", enDef: "feeling as if everything is spinning and you may lose balance", example: "He told the doctor that he felt dizzy after standing up too quickly.", exampleZh: "他告訴醫師站起來太快後覺得頭暈。" },
    { id: "v-u4-15", word: "nauseous", pos: "adj.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "噁心的、想吐的", enDef: "feeling as if you are going to vomit", example: "May cause dizziness or nausea. I felt really nauseous last month.", exampleZh: "可能引起頭暈或噁心。我上個月覺得非常想吐。" },
    { id: "v-u4-16", word: "throw up / vomit", pos: "v.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "嘔吐", enDef: "to eject food from the stomach through the mouth", example: "She was afraid she was going to throw up from food poisoning.", exampleZh: "她擔心自己會因為食物中毒而嘔吐。" },
    { id: "v-u4-17", word: "sneeze", pos: "v. / n.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "打噴嚏", enDef: "to expel air suddenly from the nose and mouth", example: "Smallpox used to spread through sneezing and contact with clothing.", exampleZh: "天花過去會透過打噴嚏及接觸衣物傳播。" },
    { id: "v-u4-18", word: "sore throat", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "喉嚨痛", enDef: "pain or irritation inside the throat", example: "I woke up with a bad sore throat and a cough.", exampleZh: "我醒來時喉嚨非常痛而且在咳嗽。" },
    { id: "v-u4-19", word: "runny nose", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "流鼻水", enDef: "a nose producing excess liquid, often from a cold or allergy", example: "If you have a runny nose, you may have picked up a virus.", exampleZh: "如果你流鼻水，可能是染上病毒了。" },
    { id: "v-u4-20", word: "fever", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.40 症狀與身體狀況", zh: "發燒", enDef: "an abnormally high body temperature", example: "Well, you're definitely running a fever.", exampleZh: "嗯，你確定正在發燒。" },

    // ========== UNIT 4: SB p.44 Medications & labels ==========
    { id: "v-u4-21", word: "prescription", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "處方藥／處方箋", enDef: "a medication that a doctor officially orders for a patient", example: "Jim has taken prescription painkillers for his severe back pain.", exampleZh: "吉姆吃了醫師開的處方止痛藥來緩解嚴重背痛。" },
    { id: "v-u4-22", word: "over-the-counter medication", pos: "n. phr.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "成藥（非處方藥）", enDef: "medicine you can buy legally without a doctor's prescription", example: "Ned's doctor suggested an over-the-counter medication for his cold.", exampleZh: "奈德的醫師建議他感冒吃非處方成藥。" },
    { id: "v-u4-23", word: "antacid", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "制酸劑、胃藥", enDef: "medicine that reduces excess acid in the stomach", example: "I've been taking an antacid for my upset stomach.", exampleZh: "我一直在吃胃藥來緩解胃不舒服。" },
    { id: "v-u4-24", word: "cold tablet", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "感冒錠", enDef: "a pill used to relieve common cold symptoms", example: "Take two cold tablets with a glass of water.", exampleZh: "配一杯水吃兩顆感冒錠。" },
    { id: "v-u4-25", word: "eye drops", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "眼藥水", enDef: "liquid medicine placed into the eyes", example: "Apply the eye drops twice a day after washing your hands.", exampleZh: "洗手後每天點兩次眼藥水。" },
    { id: "v-u4-26", word: "antibiotic", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "抗生素", enDef: "medicine that fights bacterial infections", example: "Doctors only prescribe antibiotics for bacterial infections, not viruses.", exampleZh: "醫師只會對細菌感染開抗生素，對病毒無效。" },
    { id: "v-u4-27", word: "painkiller", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "止痛藥", enDef: "a drug used to reduce or stop pain", example: "She packed painkillers in her emergency kit.", exampleZh: "她在急救包裡放了止痛藥。" },
    { id: "v-u4-28", word: "nasal spray / decongestant", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "鼻噴劑／緩解鼻塞藥", enDef: "medicine that clears a blocked nose", example: "A nasal spray can quickly relieve congestion.", exampleZh: "鼻噴劑能快速緩解鼻塞。" },
    { id: "v-u4-29", word: "antihistamine", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "抗組織胺（過敏藥）", enDef: "medicine that treats allergy symptoms like sneezing or itching", example: "An antihistamine may cause drowsiness, so don't drive.", exampleZh: "抗組織胺可能引起嗜睡，請勿開車。" },
    { id: "v-u4-30", word: "ointment", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "藥膏", enDef: "a smooth greasy substance rubbed on the skin to heal injuries", example: "I might use an ointment if I burned my hand while cooking.", exampleZh: "如果我煮飯時燙到手，可能會擦藥膏。" },
    { id: "v-u4-31", word: "dosage", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "劑量、用法用量", enDef: "the specific amount and frequency of medicine to take", example: "Dosage: Take two tablets in the morning before a meal.", exampleZh: "劑量：每天早上飯前服用兩錠。" },
    { id: "v-u4-32", word: "side effects", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.44 藥品與標示", zh: "副作用", enDef: "unwanted secondary effects caused by a medication or treatment", example: "Existing cancer treatments like chemotherapy have quite a few side effects.", exampleZh: "現有癌症療法如化療會有不少副作用。" },

    // ========== UNIT 4: SB p.46 Reading key words ==========
    { id: "v-u4-33", word: "conventional", pos: "adj.", category: "u4", unit: "Unit 4", subtopic: "SB p.46 閱讀關鍵字", zh: "傳統的、正統的（常指西醫）", enDef: "standard, scientifically tested Western medical practice", example: "Conventional Western medicine has made great progress over the last century.", exampleZh: "傳統西醫在過去一世紀取得了重大進展。" },
    { id: "v-u4-34", word: "alternative", pos: "adj. / n.", category: "u4", unit: "Unit 4", subtopic: "SB p.46 閱讀關鍵字", zh: "替代的（取代正統醫療）", enDef: "used instead of standard Western medicine", example: "About 30% of U.S. adults use alternative remedies instead of conventional medicine.", exampleZh: "約三成美國成年人改用替代療法而非傳統西醫。" },
    { id: "v-u4-35", word: "complementary", pos: "adj.", category: "u4", unit: "Unit 4", subtopic: "SB p.46 閱讀關鍵字", zh: "互補的（搭配正統醫療）", enDef: "used alongside conventional treatment to supplement it", example: "A patient may take a complementary approach such as massage to ease nausea.", exampleZh: "病患可能採取互補療法，例如按摩來緩解噁心。" },
    { id: "v-u4-36", word: "integrative / holistic", pos: "adj.", category: "u4", unit: "Unit 4", subtopic: "SB p.46 閱讀關鍵字", zh: "整合的／全人醫療的", enDef: "treating physical, emotional, and social needs together with standard medicine", example: "Some clinics offer an integrative or holistic approach to health care.", exampleZh: "有些診所提供整合型（全人）醫療照護。" },
    { id: "v-u4-37", word: "remedy", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.46 閱讀關鍵字", zh: "療法、補救辦法", enDef: "a treatment or medicine that relieves a disease or pain", example: "Chinese traditional remedies aim to maintain good health.", exampleZh: "中醫傳統療法著重於維持身體健康。" },
    { id: "v-u4-38", word: "acupuncture", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.46 閱讀關鍵字", zh: "針灸", enDef: "a therapy using thin needles inserted at specific points on the body", example: "Patients may choose acupuncture to ease side effects of cancer drugs.", exampleZh: "病患可能選擇針灸來減輕抗癌藥物的副作用。" },
    { id: "v-u4-39", word: "supplement", pos: "n. / v.", category: "u4", unit: "Unit 4", subtopic: "SB p.46 閱讀關鍵字", zh: "營養補充品／補充", enDef: "something added to a diet or treatment to improve it", example: "Some herbs and supplements can cause conventional drugs to stop working.", exampleZh: "某些草藥與補充品可能導致傳統藥物失效。" },
    { id: "v-u4-40", word: "ailment", pos: "n.", category: "u4", unit: "Unit 4", subtopic: "SB p.46 閱讀關鍵字", zh: "小病、不適症狀", enDef: "an illness, typically a minor one", example: "Describe the treatments you think are best for each ailment.", exampleZh: "描述你認為對每種病痛最有效的治療方式。" },

    // ========== UNIT 5: SB p.49 / 52 / 54 Disasters ==========
    { id: "v-u5-01", word: "volcanic eruption", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "火山爆發", enDef: "an explosion of lava, ash, and gas from a volcano", example: "A volcanic eruption is a natural disaster no one can prevent.", exampleZh: "火山爆發是沒人能預防的自然災害。" },
    { id: "v-u5-02", word: "forest fire", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "森林大火", enDef: "a large uncontrolled fire burning in a forest", example: "Dry weather and human carelessness can cause a forest fire.", exampleZh: "乾燥天氣加上人為疏忽可能引發森林大火。" },
    { id: "v-u5-03", word: "shipwreck", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "船難", enDef: "the destruction or sinking of a ship at sea", example: "Rescuers worked overnight after the tragic shipwreck.", exampleZh: "慘重的船難發生後，搜救人員連夜搶救。" },
    { id: "v-u5-04", word: "famine", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "饑荒", enDef: "an extreme shortage of food in a large region", example: "Long droughts often lead to severe famine.", exampleZh: "長期乾旱常會引發嚴重的饑荒。" },
    { id: "v-u5-05", word: "explosion", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "爆炸", enDef: "a violent bursting caused by energy or gas", example: "Dan told me to call the local police for information about the explosion.", exampleZh: "丹叫我打電話給當地警方詢問爆炸的消息。" },
    { id: "v-u5-06", word: "oil spill", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "漏油事件", enDef: "the accidental release of oil into the ocean or environment", example: "There was an oil spill near the beaches that killed birds and fish.", exampleZh: "海灘附近發生漏油事件，導致許多鳥類與魚群死亡。" },
    { id: "v-u5-07", word: "bridge collapse", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "橋樑倒塌", enDef: "a bridge suddenly falling down", example: "Authorities investigated the cause of the bridge collapse.", exampleZh: "當局調查這起橋樑倒塌的原因。" },
    { id: "v-u5-08", word: "train wreck", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "火車出軌／事故", enDef: "a serious accident involving a train", example: "People may be stuck in traffic because of the train wreck.", exampleZh: "民眾可能因為火車事故而塞在車陣中。" },
    { id: "v-u5-09", word: "drought", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "乾旱", enDef: "a long period with little or no rain", example: "They said the drought in Spain was terrible.", exampleZh: "他們說西班牙的乾旱非常嚴重。" },
    { id: "v-u5-10", word: "tornado", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "龍捲風", enDef: "a violently spinning column of air touching the ground", example: "Move away from all windows during a tornado.", exampleZh: "龍捲風來襲時請遠離所有窗戶。" },
    { id: "v-u5-11", word: "flood", pos: "n. / v.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "洪水／淹水", enDef: "an overflow of water onto normally dry land", example: "No one told us there was a flood downtown.", exampleZh: "沒有人告訴我們市中心淹水了。" },
    { id: "v-u5-12", word: "landslide", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "土石流／山崩", enDef: "a mass of earth, mud, or rocks sliding down a slope", example: "Heavy rain causes severe floods and landslides.", exampleZh: "豪雨引發嚴重的洪水和土石流。" },
    { id: "v-u5-13", word: "hurricane / typhoon", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "颶風／颱風", enDef: "a massive tropical storm with destructive winds", example: "The hurricane hit the coast with winds reaching 200 km/h.", exampleZh: "颶風以每小時兩百公里的風速襲擊海岸。" },
    { id: "v-u5-14", word: "tsunami / tidal wave", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.49/52/54 災害類型", zh: "海嘯", enDef: "a huge ocean wave usually triggered by an underwater earthquake", example: "She said it caused a tremendous tsunami as well.", exampleZh: "她說那也引發了一場巨大的海嘯。" },

    // ========== UNIT 5: SB p.50 / 58 Emergency supplies & readiness ==========
    { id: "v-u5-15", word: "flashlight", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "手電筒", enDef: "a portable battery-powered light", example: "He said to bring a flashlight and extra batteries.", exampleZh: "他說要帶手電筒和備用電池。" },
    { id: "v-u5-16", word: "antiseptic solution", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "消毒液／殺菌藥水", enDef: "liquid used to clean wounds and prevent infection", example: "Clean the cut with antiseptic solution before bandaging.", exampleZh: "包紮前先用消毒液清潔傷口。" },
    { id: "v-u5-17", word: "sterile gauze", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "無菌紗布", enDef: "germ-free thin cloth used to cover wounds", example: "You need scissors to cut sterile gauze if someone is injured.", exampleZh: "如果有人受傷，你需要剪刀來剪無菌紗布。" },
    { id: "v-u5-18", word: "hand-cranked radio", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "手搖式收音機", enDef: "an emergency radio powered by turning a handle", example: "A hand-cranked radio works even when batteries run out.", exampleZh: "即使電池沒電，手搖式收音機仍可使用。" },
    { id: "v-u5-19", word: "evacuate", pos: "v.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "撤離、疏散", enDef: "to remove people from a dangerous area to safety", example: "If people had to be evacuated, where would the shelter be?", exampleZh: "如果居民必須撤離，避難所會在哪裡？" },
    { id: "v-u5-20", word: "shelter", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "避難所", enDef: "a safe place for people evacuated from their homes", example: "People can find shelter in the high school gym.", exampleZh: "民眾可以在高中體育館避難。" },
    { id: "v-u5-21", word: "power outage", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "停電", enDef: "an interruption in the supply of electricity over an area", example: "Get candles and matches in case of a power outage.", exampleZh: "準備蠟燭和火柴以防停電。" },
    { id: "v-u5-22", word: "generator", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "發電機", enDef: "a machine that produces electricity during a power outage", example: "The hospital switched on its backup generator.", exampleZh: "醫院啟動了備用發電機。" },
    { id: "v-u5-23", word: "first-aid kit", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "急救箱", enDef: "a portable box of supplies to treat minor injuries", example: "Always keep a first-aid kit in your home and car.", exampleZh: "家裡和車上都要隨時備妥急救箱。" },
    { id: "v-u5-24", word: "non-perishable food", pos: "n. phr.", category: "u5", unit: "Unit 5", subtopic: "SB p.50/58 防災物資與應變", zh: "不易腐壞的食物（罐頭、乾糧）", enDef: "food that does not need refrigeration to stay fresh", example: "Pack bottled water and non-perishable food before a typhoon.", exampleZh: "颱風前準備瓶裝水和不易腐壞的乾糧罐頭。" },

    // ========== UNIT 5: SB p.56 Reading key words ==========
    { id: "v-u5-25", word: "inconvenience", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "不便、麻煩（程度輕於威脅）", enDef: "a slight problem or difficulty, not a serious danger", example: "Minor colds are more of an inconvenience than a true health threat.", exampleZh: "輕微感冒比較算是不便，而非真正的健康威脅。" },
    { id: "v-u5-26", word: "threat", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "威脅", enDef: "a serious danger or possibility of harm", example: "Deadly viruses pose a serious threat to public health.", exampleZh: "致命病毒對公共衛生構成嚴重威脅。" },
    { id: "v-u5-27", word: "contagious", pos: "adj.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "具傳染性的", enDef: "easily spread from one person to another", example: "Measles is a highly contagious childhood disease.", exampleZh: "麻疹是一種高度傳染性的兒童疾病。" },
    { id: "v-u5-28", word: "epidemic", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "地區性／區域性流行病", enDef: "a sudden spread of disease within a local community or region", example: "Outbreaks of Ebola began locally and created a regional epidemic.", exampleZh: "伊波拉疫情從當地爆發，進而形成區域流行病。" },
    { id: "v-u5-29", word: "pandemic", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "全球大流行", enDef: "a disease outbreak that spreads across countries worldwide", example: "COVID-19 spread across the globe and became a pandemic.", exampleZh: "COVID-19 擴散至全球，成為大流行病。" },
    { id: "v-u5-30", word: "complication", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "併發症", enDef: "an additional, often serious medical problem caused by a disease", example: "Measles can cause life-threatening complications.", exampleZh: "麻疹可能會引發危及生命的併發症。" },
    { id: "v-u5-31", word: "eradicate", pos: "v.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "根除、消滅", enDef: "to completely destroy or wipe out a disease worldwide", example: "A vaccine eradicated smallpox worldwide in 1980.", exampleZh: "疫苗在一九八〇年於全球根除了天花。" },
    { id: "v-u5-32", word: "inoculate", pos: "v.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "接種疫苗、種痘", enDef: "to introduce a mild form of a disease to build immunity", example: "Edward Jenner called inoculation with cowpox 'vaccination.'", exampleZh: "愛德華・詹納將接種牛痘稱為「疫苗接種」。" },
    { id: "v-u5-33", word: "immune", pos: "adj.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "免疫的", enDef: "protected against a disease and unable to catch it", example: "Cowpox could safely make a person immune to smallpox.", exampleZh: "牛痘能安全地讓人對天花產生免疫力。" },
    { id: "v-u5-34", word: "quarantine", pos: "v. / n.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "隔離（檢疫）", enDef: "to keep sick people separated from healthy people to stop spread", example: "Quarantining of sick people helps limit the spread of outbreaks.", exampleZh: "將病患隔離有助於限制疫情擴散。" },
    { id: "v-u5-35", word: "outbreak", pos: "n.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "（疾病）爆發", enDef: "a sudden start or rise of a disease or dangerous event", example: "Public health measures have contained deadly outbreaks for centuries.", exampleZh: "公衛措施數百年來一直用來控制致命疫情爆發。" },
    { id: "v-u5-36", word: "afflict", pos: "v.", category: "u5", unit: "Unit 5", subtopic: "SB p.56 傳染病閱讀關鍵字", zh: "折磨、肆虐", enDef: "to cause pain, suffering, or trouble to someone", example: "Smallpox afflicted Egyptians 3,000 years ago.", exampleZh: "天花早在三千年前就肆虐埃及人。" },

    // ========== TED: Lewis Pugh — How I swam the North Pole ==========
    { id: "v-ted-01", word: "late (father)", pos: "adj.", category: "ted", unit: "TED", subtopic: "演講開場與動機", zh: "已故的", enDef: "used before a noun to talk about someone who has died", example: "Perhaps the best place to start is with my late father.", exampleZh: "也許最棒的起點是從我已故的父親談起。" },
    { id: "v-ted-02", word: "atomic bomb", pos: "n.", category: "ted", unit: "TED", subtopic: "演講開場與動機", zh: "原子彈", enDef: "a powerful nuclear weapon", example: "He had watched the first British atomic bomb test go off.", exampleZh: "他曾親眼見證英國第一次原子彈試爆。" },
    { id: "v-ted-03", word: "intense", pos: "adj.", category: "ted", unit: "TED", subtopic: "演講開場與動機", zh: "強烈的、劇烈的", enDef: "very great or extreme in strength or degree", example: "The explosion was so loud and the light was so intense.", exampleZh: "爆炸聲非常巨大，光芒也極其強烈。" },
    { id: "v-ted-04", word: "fragile", pos: "adj.", category: "ted", unit: "TED", subtopic: "演講開場與動機", zh: "脆弱的", enDef: "easily broken, damaged, or harmed", example: "He wanted to show me just how fragile the world is.", exampleZh: "他想讓我明白這個世界有多麼脆弱。" },
    { id: "v-ted-05", word: "polar regions", pos: "n. phr.", category: "ted", unit: "TED", subtopic: "演講開場與動機", zh: "極地地區", enDef: "the cold areas around the North and South Poles", example: "Ever since I was six, I dreamed of going to the polar regions.", exampleZh: "從六歲起，我就夢想去極地地區。" },
    { id: "v-ted-06", word: "beyond all description", pos: "phr.", category: "ted", unit: "TED", subtopic: "北極暖化現況", zh: "難以言喻、超乎想像", enDef: "so extreme that words cannot fully describe it", example: "I have seen that place change beyond all description.", exampleZh: "我親眼看到那個地方產生難以言喻的劇變。" },
    { id: "v-ted-07", word: "glacier", pos: "n.", category: "ted", unit: "TED", subtopic: "北極暖化現況", zh: "冰川、冰河", enDef: "a huge, slow-moving mass of ice on land", example: "I have swum in front of glaciers which have retreated so much.", exampleZh: "我曾在大幅後退的冰河前方游泳。" },
    { id: "v-ted-08", word: "retreat", pos: "v.", category: "ted", unit: "TED", subtopic: "北極暖化現況", zh: "後退、退縮", enDef: "to move back or shrink (of ice or glaciers)", example: "Glaciers around the Arctic have retreated dramatically.", exampleZh: "北極各地的冰河已大幅消退。" },
    { id: "v-ted-09", word: "melt away", pos: "v. phr.", category: "ted", unit: "TED", subtopic: "北極暖化現況", zh: "融化消失", enDef: "to disappear gradually by turning into liquid", example: "23 percent of the Arctic sea ice cover just melted away.", exampleZh: "百分之二十三的北極海冰覆蓋面積就這樣融化消失了。" },
    { id: "v-ted-10", word: "shake the lapels of", pos: "idiom", category: "ted", unit: "TED", subtopic: "北極暖化現況", zh: "搖醒／引起高度警覺（原意：抓領口搖晃）", enDef: "to forcefully grab someone's attention about something urgent", example: "I wanted to shake the lapels of world leaders.", exampleZh: "我想把世界領袖搖醒，讓他們正視危機。" },
    { id: "v-ted-11", word: "symbolic", pos: "adj.", category: "ted", unit: "TED", subtopic: "北極暖化現況", zh: "象徵性的", enDef: "serving as a symbol to represent a larger idea or message", example: "I decided to do this symbolic swim at the top of the world.", exampleZh: "我決定在世界頂端進行這場具象徵意義的長泳。" },
    { id: "v-ted-12", word: "put it in perspective", pos: "phr.", category: "ted", unit: "TED", subtopic: "訓練與溫度比較", zh: "做個對照比較以便理解", enDef: "to compare something with familiar examples so people grasp its scale", example: "Just to put it in perspective, 27 degrees is a normal indoor pool.", exampleZh: "做個比較：二十七度是一般室內泳池的水溫。" },
    { id: "v-ted-13", word: "assemble", pos: "v.", category: "ted", unit: "TED", subtopic: "訓練與溫度比較", zh: "集結、組建", enDef: "to gather people or things together for a purpose", example: "I assembled this team of 29 people from 10 nations.", exampleZh: "我組建了一支來自十個國家、共二十九人的團隊。" },
    { id: "v-ted-14", word: "solo", pos: "adj. / adv.", category: "ted", unit: "TED", subtopic: "訓練與溫度比較", zh: "單人的、獨自的", enDef: "done by one person alone", example: "Some people think that swimming is a very solo sport.", exampleZh: "有些人以為游泳是非常孤單的個人運動。" },
    { id: "v-ted-15", word: "visualize", pos: "v.", category: "ted", unit: "TED", subtopic: "訓練與溫度比較", zh: "在腦海中想像畫面", enDef: "to form a clear mental image of something", example: "I had to visualize the swim from beginning to end.", exampleZh: "我必須在腦中從頭到尾演練這趟長泳。" },
    { id: "v-ted-16", word: "hitch a ride", pos: "phr.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "搭便車／搭順風船", enDef: "to travel free on someone else's vehicle or ship", example: "We hitched a ride on an icebreaker going to the North Pole.", exampleZh: "我們搭上前往北極的破冰船。" },
    { id: "v-ted-17", word: "icebreaker", pos: "n.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "破冰船", enDef: "a strong ship designed to break paths through frozen seas", example: "The icebreaker stopped and we walked down onto the ice.", exampleZh: "破冰船停了下來，我們走到冰層上。" },
    { id: "v-ted-18", word: "barely", pos: "adv.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "幾乎不、勉強才", enDef: "only just; almost not", example: "I could barely breathe.", exampleZh: "我幾乎無法呼吸。" },
    { id: "v-ted-19", word: "gasp for air", pos: "phr.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "大口喘氣", enDef: "to struggle to breathe by taking short, quick breaths", example: "I was gasping for air and hyperventilating.", exampleZh: "我大口喘氣而且換氣過度。" },
    { id: "v-ted-20", word: "hyperventilate", pos: "v.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "過度換氣", enDef: "to breathe abnormally fast and deep due to shock or panic", example: "Cold shock makes swimmers hyperventilate instantly.", exampleZh: "冰水休克會讓泳者瞬間過度換氣。" },
    { id: "v-ted-21", word: "numb", pos: "adj.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "麻木的、失去知覺的", enDef: "unable to feel anything, especially from extreme cold", example: "Within seconds my hands were numb.", exampleZh: "短短幾秒內我的雙手就完全麻木了。" },
    { id: "v-ted-22", word: "paradox", pos: "n.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "矛盾現象、弔詭之處", enDef: "a situation that combines seemingly opposite facts", example: "The paradox is that you're in freezing water, but actually you're on fire.", exampleZh: "矛盾的是你泡在冰水裡，身體卻感覺像在燃燒。" },
    { id: "v-ted-23", word: "sheer shock", pos: "n. phr.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "完全的震驚", enDef: "complete, pure surprise or alarm", example: "I looked down at my hands in sheer shock.", exampleZh: "我震驚地低頭看著自己的雙手。" },
    { id: "v-ted-24", word: "expand", pos: "v.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "膨脹、擴大", enDef: "to become larger in size or volume", example: "When water freezes, it expands; the cells in my fingers burst.", exampleZh: "水結冰時會膨脹，我手指裡的細胞因此破裂。" },
    { id: "v-ted-25", word: "burst", pos: "v.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "爆裂、破裂", enDef: "to break open suddenly from internal pressure", example: "The frozen cells expanded and they had burst.", exampleZh: "結凍的細胞膨脹並破裂了。" },
    { id: "v-ted-26", word: "agony", pos: "n.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "劇痛、極度痛苦", enDef: "extreme physical or mental pain", example: "I was in so much agony under the hot shower.", exampleZh: "我在熱水蓮蓬頭下痛苦萬分。" },
    { id: "v-ted-27", word: "defrost", pos: "v.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "解凍、退冰", enDef: "to warm something up until ice melts away", example: "I stood underneath the hot shower trying to defrost my fingers.", exampleZh: "我站在熱水下試圖讓手指解凍。" },
    { id: "v-ted-28", word: "go out the window", pos: "idiom", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "化為烏有、徹底落空", enDef: "to disappear or become impossible to achieve", example: "This dream I had since I was a young boy was just going out the window.", exampleZh: "我從小懷抱的這個夢想眼看就要化為烏有了。" },
    { id: "v-ted-29", word: "frostbitten", pos: "adj.", category: "ted", unit: "TED", subtopic: "測試游與凍傷危機", zh: "凍傷的", enDef: "severely damaged by freezing temperatures", example: "His hands were so badly frostbitten that he had to return to England.", exampleZh: "他的雙手凍傷得太嚴重，不得不返回英國。" },
    { id: "v-ted-30", word: "core body temperature", pos: "n. phr.", category: "ted", unit: "TED", subtopic: "正式挑戰與結論", zh: "核心體溫", enDef: "the internal temperature of the body's vital organs", example: "The doctor strapped on a chest monitor measuring my core body temperature.", exampleZh: "醫師幫我綁上胸帶監測器，測量我的核心體溫。" },
    { id: "v-ted-31", word: "scuttle forward", pos: "v. phr.", category: "ted", unit: "TED", subtopic: "正式挑戰與結論", zh: "快步往前衝", enDef: "to hurry forward quickly with short steps", example: "Lewis, don't look left, don't look right. Just scuttle forward and go for it.", exampleZh: "路易斯，別左顧右盼，快步往前衝就對了！" },
    { id: "v-ted-32", word: "extinct", pos: "adj.", category: "ted", unit: "TED", subtopic: "正式挑戰與結論", zh: "滅絕的", enDef: "no longer existing as a species", example: "To think that in 30, 40 years polar bears could become extinct.", exampleZh: "想到三四十年後北極熊可能滅絕，令人不寒而慄。" },
    { id: "v-ted-33", word: "against the current", pos: "phr.", category: "ted", unit: "TED", subtopic: "正式挑戰與結論", zh: "逆流", enDef: "moving opposite to the flow of water", example: "You did it against the current!", exampleZh: "你竟然逆流游完全程！" },
    { id: "v-ted-34", word: "manageable chunks", pos: "n. phr.", category: "ted", unit: "TED", subtopic: "三大氣候行動結論", zh: "可處理的小部分", enDef: "smaller, easier-to-handle pieces of a large problem", example: "We need to break this problem down into manageable chunks.", exampleZh: "我們需要把這個難題拆解成可處理的小目標。" },
    { id: "v-ted-35", word: "make cuts", pos: "v. phr.", category: "ted", unit: "TED", subtopic: "三大氣候行動結論", zh: "減少（碳排放）", enDef: "to reduce the amount of something (here, carbon emissions)", example: "Every single country is going to have to make cuts.", exampleZh: "每一個國家都必須削減排放量。" },
    { id: "v-ted-36", word: "heckle", pos: "v.", category: "ted", unit: "TED", subtopic: "三大氣候行動結論", zh: "起鬨喝倒采、打斷發言", enDef: "to interrupt a speaker with rude shouts or comments", example: "People were heckling me in the back saying climate change didn't exist.", exampleZh: "以前有人在後排嗆我，說氣候變遷根本不存在。" },
    { id: "v-ted-37", word: "have a good grasp of", pos: "phr.", category: "ted", unit: "TED", subtopic: "三大氣候行動結論", zh: "對⋯⋯有很好的理解掌握", enDef: "to understand something clearly and thoroughly", example: "They all have a very good grasp of climate change.", exampleZh: "他們都對氣候變遷有很清楚的理解。" },
    { id: "v-ted-38", word: "fundamental", pos: "adj.", category: "ted", unit: "TED", subtopic: "三大氣候行動結論", zh: "最根本的、基礎的", enDef: "forming a necessary base or core; most important", example: "We must ask ourselves a most fundamental question.", exampleZh: "我們必須問自己一個最根本的問題。" },
    { id: "v-ted-39", word: "sustainable", pos: "adj.", category: "ted", unit: "TED", subtopic: "三大氣候行動結論", zh: "永續的、可持續的", enDef: "able to continue over the long term without harming the environment", example: "What decision are we going to make to ensure a sustainable world?", exampleZh: "我們今天要做什麼決定，才能確保一個永續的世界？" },

    // ========== BBC 6 Minute English: Could vaccines cure cancer? ==========
    { id: "v-bbc-01", word: "a long time coming", pos: "idiom", category: "bbc", unit: "BBC", subtopic: "BBC 官方 6 大核心字", zh: "等待許久才實現的", enDef: "taking a long time to achieve or happen", example: "I guess this moment has been quite a long time coming, hasn't it?", exampleZh: "我想這個時刻真的等了非常久，對吧？" },
    { id: "v-bbc-02", word: "false dawn", pos: "n. phr.", category: "bbc", unit: "BBC", subtopic: "BBC 官方 6 大核心字", zh: "假曙光、空歡喜一場", enDef: "a situation where something appears to be improving, when actually it isn't", example: "There have been some false dawns in cancer vaccines.", exampleZh: "癌症疫苗的研發過去曾出現過幾次假曙光。" },
    { id: "v-bbc-03", word: "space", pos: "n.", category: "bbc", unit: "BBC", subtopic: "BBC 官方 6 大核心字", zh: "研究領域（熟詞僻義）", enDef: "field of research or area of activity", example: "There's been a lot of work in this space, and it's all been very encouraging.", exampleZh: "這個研究領域已經有許多投入，結果都很令人振奮。", note: "在新聞與學術英語中，in this space 常指「在這個領域／產業」" },
    { id: "v-bbc-04", word: "breakthrough", pos: "n.", category: "bbc", unit: "BBC", subtopic: "BBC 官方 6 大核心字", zh: "重大突破", enDef: "significant progress in something", example: "It's very exciting that there's this apparent breakthrough today.", exampleZh: "今天出現這項顯著突破令人非常興奮。" },
    { id: "v-bbc-05", word: "prime (something)", pos: "v.", category: "bbc", unit: "BBC", subtopic: "BBC 官方 6 大核心字", zh: "使⋯⋯準備就緒、預先啟動", enDef: "to get something ready for action", example: "It's a way of priming the immune system to the cancer.", exampleZh: "這是讓免疫系統準備好辨識並對抗癌細胞的方法。" },
    { id: "v-bbc-06", word: "promise", pos: "n.", category: "bbc", unit: "BBC", subtopic: "BBC 官方 6 大核心字", zh: "潛力、成功前景（熟詞僻義）", enDef: "positive potential; signs of future success", example: "This extraordinary technology is starting to reach its promise.", exampleZh: "這項非凡技術正開始實現它的潛力。", note: "除了「承諾」，reach its promise 指「發揮潛力／展現前景」" },
    { id: "v-bbc-07", word: "personalised", pos: "adj.", category: "bbc", unit: "BBC", subtopic: "BBC 延伸閱讀生醫詞彙", zh: "個人化／客製化的", enDef: "tailored specifically for an individual person", example: "The vaccine is personalised for each patient's removed tumour.", exampleZh: "疫苗會針對每位病患切除的腫瘤量身打造。" },
    { id: "v-bbc-08", word: "radiotherapy / chemotherapy", pos: "n.", category: "bbc", unit: "BBC", subtopic: "BBC 延伸閱讀生醫詞彙", zh: "放射治療／化學治療", enDef: "standard cancer treatments using radiation or strong drugs", example: "Radiotherapy and chemotherapy have quite a few side effects.", exampleZh: "放療和化療都有不少副作用。" },
    { id: "v-bbc-09", word: "immune system", pos: "n. phr.", category: "bbc", unit: "BBC", subtopic: "BBC 延伸閱讀生醫詞彙", zh: "免疫系統", enDef: "the body's natural defense against infections and disease", example: "A cancer vaccine helps the body's natural immune system fight the disease.", exampleZh: "癌症疫苗幫助人體天然的免疫系統對抗疾病。" },
    { id: "v-bbc-10", word: "tumour", pos: "n.", category: "bbc", unit: "BBC", subtopic: "BBC 延伸閱讀生醫詞彙", zh: "腫瘤（美式拼作 tumor）", enDef: "a mass of abnormal cells growing in the body", example: "The vaccine treats people after they've had a tumour removed.", exampleZh: "這支疫苗用於治療已經切除腫瘤的患者。" },
    { id: "v-bbc-11", word: "mutation", pos: "n.", category: "bbc", unit: "BBC", subtopic: "BBC 延伸閱讀生醫詞彙", zh: "突變", enDef: "a change in the DNA sequence of a cell", example: "Cancer cells are different from normal cells; they contain lots of mutations.", exampleZh: "癌細胞和正常細胞不同，含有許多突變。" },
    { id: "v-bbc-12", word: "sequence (DNA)", pos: "v.", category: "bbc", unit: "BBC", subtopic: "BBC 延伸閱讀生醫詞彙", zh: "定序（分析 DNA 序列）", enDef: "to identify the exact order of genetic code in DNA", example: "You sequence the DNA of the cancer cell to work out how it's different.", exampleZh: "你把癌細胞的 DNA 定序，以找出它和正常細胞的差異。" },
    { id: "v-bbc-13", word: "clinical trial", pos: "n. phr.", category: "bbc", unit: "BBC", subtopic: "BBC 延伸閱讀生醫詞彙", zh: "臨床試驗", enDef: "a carefully tested medical study involving human patients", example: "More trials are needed, but scientists are hopeful.", exampleZh: "還需要更多臨床試驗，但科學家抱持希望。" }
  ],

  grammar: [
    {
      id: "gram-p30",
      pageRef: "SB p.30",
      expanderRef: "SB p.28 + Grammar Expander p.130–131",
      title: "Embedded Questions 間接問句（名詞子句）",
      subtitle: "將直接問句嵌入主要子句中當受詞，語氣更禮貌，並遵守直述句語序。",
      summary: "當直接問句被放入 I don't know / Can you tell me 等子句後，就成為名詞子句（間接問句）。最重要鐵則只有兩個：① 用直述句語序（主詞在前、動詞在後，不可倒裝，也不可留助動詞 do/does/did）；② 句尾標點看「整句」是肯定句（.）還是問句（?）。",
      visualType: "word-order",
      formulas: [
        { type: "Yes / No 問句", rule: "主要子句 + if / whether (or not) + S + V", direct: "Did you like the article?", embedded: "Tell me if you liked the article." },
        { type: "Wh- 疑問詞問句", rule: "主要子句 + Wh-詞 + S + V", direct: "Where is the author from?", embedded: "Do you know where the author is from?" },
        { type: "含 do/does/did 問句", rule: "去掉 do/does/did，動詞恢復時態變化", direct: "Where does he live?", embedded: "Can you tell me where he lives?" },
        { type: "主詞即 Wh- 疑問詞", rule: "語序本來就對，直接保留", direct: "Who wrote the book?", embedded: "I don't know who wrote the book." },
        { type: "SB p.28 簡答搭配 so / not", rule: "think / believe → I don't think so.；guess / hope → I guess not. / I hope not.", direct: "Will this be his last novel?", embedded: "I hope not.（禁說 I don't hope so.）" }
      ],
      traps: [
        "絕對不可倒裝：Do you know where the author is from?（✗ Do you know where is the author from?）",
        "標點符號取決於「最外層主句」：I wonder what her name is.（句點）／ Do you know what her name is?（問號）",
        "whether 與 if 在間接問句中同義；口語常見 whether or not（不可寫成 if or not 相連）",
        "SB p.28 簡答陷阱：不可說 I don't guess so. 或 I don't hope so.，必須說 I guess not. / I hope not."
      ],
      commonIntros: [
        "Statements（句尾用 .）：I don't know... / I'd like to know... / I wonder... / I can't remember... / I'm not sure... / Tell me... / Let me know...",
        "Questions（句尾用 ?）：Do you know...? / Can you tell me...? / Could you explain...? / Would you mind telling me...?"
      ],
      drills: [
        {
          id: "gp30-1",
          q: "Change to an embedded question: \"Where is the author from?\" → Do you know _____?",
          options: ["where is the author from", "where the author is from", "if the author is from", "where does the author live"],
          answer: 1,
          explain: "間接問句必須恢復直述句語序（主詞 the author 在動詞 is 之前），且整句為問句，句尾加問號。"
        },
        {
          id: "gp30-2",
          q: "Select the grammatically CORRECT sentence (both word order and punctuation).",
          options: [
            "I'd like to know who is the author?",
            "Can you tell me how much does the newspaper cost?",
            "I wonder if their parents like any news websites.",
            "I'm not sure why did he dislike the book."
          ],
          answer: 2,
          explain: "A 的主句是直述句且倒裝；B 保留了助動詞 does；D 保留了助動詞 did。唯有 C 符合「直述句語序 + 句點」。"
        },
        {
          id: "gp30-3",
          q: "A: Will this be Grisham's last novel?  B: _____ (negative short answer)",
          options: ["I don't hope so.", "I hope not.", "I don't guess so.", "I'm not hoping so."],
          answer: 1,
          explain: "根據 SB p.28 規則，think/believe 否定簡答用 I don't think/believe so.；guess/hope 必須用 I guess not. / I hope not.。"
        },
        {
          id: "gp30-4",
          q: "\"When does next month's issue of Good Cooking come out?\" → I'd like to know _____.",
          options: [
            "when does next month's issue come out",
            "when next month's issue comes out",
            "if next month's issue come out",
            "when next month's issue coming out"
          ],
          answer: 1,
          explain: "去掉助動詞 does 後，單數主詞 issue 後的動詞須加 s 變成 comes out。"
        },
        {
          id: "gp30-5",
          q: "Choose the sentence that correctly replaces \"if\" with \"whether\" (Grammar Expander p.131).",
          options: [
            "Could you tell me whether are you going to be late?",
            "I wonder whether or not it's going to rain tomorrow.",
            "I wonder if or not the flight is canceled.",
            "We're not sure whether is the store open."
          ],
          answer: 1,
          explain: "whether or not 為標準搭配且後方採直述語序 it's going to rain；A、D 倒裝錯誤；C 不可寫成 if or not。"
        },
        {
          id: "gp30-6",
          q: "\"Why was the meeting canceled?\" → They'd like to understand _____.",
          options: [
            "why was the meeting canceled.",
            "why the meeting was canceled.",
            "why the meeting was canceled?",
            "if the meeting was canceled?"
          ],
          answer: 1,
          explain: "將 was 移至主詞 the meeting 之後，並因主句 They'd like to understand 為陳述句而用句點。"
        }
      ]
    },
    {
      id: "gram-p40",
      pageRef: "SB p.40",
      expanderRef: "Grammar Expander p.132–133",
      title: "The Past Perfect 過去完成式",
      subtitle: "使用 had + 過去分詞（p.p.），精準釐清「兩個過去事件」發生的先後順序。",
      summary: "當我們在敘述過去某件事（B）時，想強調另一件事（A）在它之前就已經完成，就用過去完成式（had + p.p.）標記較早發生的動作 A，而較晚發生的動作 B 用過去簡單式（V-ed）。口訣：「先發生用 had + p.p.，後發生用過去式」。",
      visualType: "timeline",
      formulas: [
        { type: "肯定句", rule: "S + had + p.p.（搭配 already / before / by）", direct: "1st: Lou saw the doctor.", embedded: "When Lou's wife called, he had already seen the doctor." },
        { type: "否定句", rule: "S + hadn't + p.p.（常搭配 yet）", direct: "1st: Called hospital; 2nd: Surgery began", embedded: "When I called the hospital, my dad's surgery hadn't begun yet." },
        { type: "疑問句", rule: "Had + S + p.p.?", direct: "Before seeing the doctor?", embedded: "The nurse asked if he had taken any medication before coming." },
        { type: "口語補充", rule: "前後順序已十分明確（有 before / after）時，可用過去簡單式", direct: "Eva had had / had problems...", embedded: "Eva had (OR had had) lots of dental problems before she saw the dentist." }
      ],
      traps: [
        "不要看到過去時間點（last night / yesterday）就亂用過去完成式！只有明確出現「兩個過去時間的比較」才需要 had + p.p.。",
        "特殊雙 had 結構：I wish my dad had had a checkup.（第一個 had 是助動詞，第二個 had 是「做／有」的 p.p.）",
        "搭配 by the time + S + 過去簡單式，另一子句固定用過去完成式：By the time she got out of bed, she had slept badly."
      ],
      drills: [
        {
          id: "gp40-1",
          q: "\"Bob realized that he couldn't call his dentist because he had left his phone in his car.\" Which happened FIRST?",
          options: ["Bob realized he couldn't call.", "Bob left his phone in his car.", "They happened at the exact same moment.", "The dentist called Bob."],
          answer: 1,
          explain: "had left（過去完成式）表示較早發生：先忘在車上，之後才發現不能打電話。"
        },
        {
          id: "gp40-2",
          q: "\"I called my doctor, but he had gone home.\" Which happened FIRST?",
          options: ["I called my doctor.", "My doctor went home.", "Both happened in the future.", "He stayed at the clinic."],
          answer: 1,
          explain: "had gone home 為過去完成式，代表醫師先回家了，我才打電話。"
        },
        {
          id: "gp40-3",
          q: "\"My shoulder started to hurt after I had finished my workout.\" Which happened FIRST?",
          options: ["My shoulder started to hurt.", "I finished my workout.", "They happened simultaneously.", "I called my doctor."],
          answer: 1,
          explain: "had finished 表示先完成健身，之後肩膀才開始痛。"
        },
        {
          id: "gp40-4",
          q: "By the time the call ended, we _____ everything we needed to. (Grammar Expander p.133)",
          options: ["discussed", "had already discussed", "have discussed", "are discussing"],
          answer: 1,
          explain: "by the time + 過去簡單式（ended）是過去完成式的典型訊號，應選 had already discussed。"
        },
        {
          id: "gp40-5",
          q: "When I got home last night, I realized I _____ my purse at the restaurant!",
          options: ["forget", "have forgotten", "had forgotten", "was forgetting"],
          answer: 2,
          explain: "「把皮包忘在餐廳」發生在「回家並發現（got / realized）」之前，故用 had forgotten。"
        },
        {
          id: "gp40-6",
          q: "The assistant had already taken the patient's X-rays when the dentist _____.",
          options: ["arrived", "had arrived", "has arrived", "arrives"],
          answer: 0,
          explain: "較早發生的動作已用 had already taken，較晚發生的動作（牙醫抵達）應使用過去簡單式 arrived。"
        }
      ]
    },
    {
      id: "gram-p42",
      pageRef: "SB p.42",
      expanderRef: "Grammar Expander p.133",
      title: "Wish 表達遺憾與願望（vs. Hope）",
      subtitle: "wish 後接名詞子句表示「與事實相反的願望或遺憾」，時態必須往過去退一格。",
      summary: "wish 用來表達對現在、未來或過去感到遺憾、希望狀況有所不同（但現實往往相反或難達成）。口訣：「對現在／未來遺憾 → 過去式 / were / would / could；對過去遺憾 → 過去完成式 had + p.p.」。切勿與表示樂觀期待的 hope 混淆！",
      visualType: "wish-matrix",
      formulas: [
        { type: "對現在狀態的遺憾", rule: "wish + S + 過去簡單式（be 動詞一律用 were / weren't）", direct: "I feel awful today.", embedded: "I wish (that) I felt better! / He wishes he weren't so sick." },
        { type: "對現在／未來行為與能力", rule: "wish + S + would / could + V 或 were (not) V-ing", direct: "You won't see a doctor.", embedded: "I wish you'd see a doctor. / Karen wishes she could stop coughing." },
        { type: "對過去事實的遺憾", rule: "wish + S + had (not) + p.p.", direct: "Derek canceled yesterday.", embedded: "Derek wishes (that) he hadn't canceled his appointment yesterday." },
        { type: "wish vs. hope 必考對照", rule: "hope 表樂觀希望（用現在式／未來式／can）", direct: "Optimism ≠ Regret", embedded: "I hope you feel better.（✗ I wish you feel better. / ✗ I hope you felt better.）" }
      ],
      traps: [
        "wish 後不可接原形現在式：I wish you felt better.（✗ I wish you feel better.）",
        "hope 後不可接假設語氣過去式：I hope you have a great time.（✗ I hope you had a great time. 指未來假期）",
        "講自己的「能力」用 could（I wish I could sleep.）；抱怨「別人一直做某事」常用 would（I wish he wouldn't cough with his mouth open.）。",
        "課本 SB p.39 Zoom-In 原句：\"I wish I hadn't gotten sick on my first trip to New Orleans!\"（對過去遺憾）"
      ],
      drills: [
        {
          id: "gp42-1",
          q: "I'm worried about being late. I really wish you _____ faster so we can get there on time.",
          options: ["drive", "would drive", "had driven", "have driven"],
          answer: 1,
          explain: "希望對方現在／接下來能改變行為（開快一點），用 wish + would + 原形動詞。"
        },
        {
          id: "gp42-2",
          q: "I _____ there were a good dentist near my home. I hate traveling so far!",
          options: ["hope", "wish", "expect", "want"],
          answer: 1,
          explain: "後方出現與現在事實相反的 there were，只有 wish 後可接假設語氣過去式。"
        },
        {
          id: "gp42-3",
          q: "This cold is awful. I wish I _____ skiing yesterday.",
          options: ["didn't go", "hadn't gone", "wouldn't go", "haven't gone"],
          answer: 1,
          explain: "有明顯過去時間 yesterday，表達「後悔昨天去滑雪」，須用過去完成式 hadn't gone。"
        },
        {
          id: "gp42-4",
          q: "We _____ you all have a great time on your vacation! (Grammar Expander p.133)",
          options: ["wish", "hope", "wished", "had hoped"],
          answer: 1,
          explain: "後方為現在簡單式 have，表達對未來假期的樂觀祝福，應使用 hope。"
        },
        {
          id: "gp42-5",
          q: "I called Meryl this morning. She said she _____ she didn't have such a bad cold.",
          options: ["hoped", "wished", "hopes", "wants"],
          answer: 1,
          explain: "後方 didn't have 表對當下重感冒的遺憾，因此應使用 wished。"
        },
        {
          id: "gp42-6",
          q: "This headache is killing me and there's a test tomorrow. I wish I _____ get some sleep.",
          options: ["can", "could", "will", "had"],
          answer: 1,
          explain: "表達現在無法入睡但渴望能做到的能力，應使用 wish I could get some sleep。"
        }
      ]
    },
    {
      id: "gram-p52",
      pageRef: "SB p.52",
      expanderRef: "Grammar Expander p.134",
      title: "Indirect Speech: Imperatives 間接引語祈使句",
      subtitle: "轉述他人的命令、警告或請求時，將祈使句改為「(not) to + 原形動詞」。",
      summary: "直接引語使用引號一字不漏紀錄原話；間接引語則不加引號，並把原話裡的命令／祈使句改成不定詞片語。同時務必根據說話者與聽話者的關係，合理轉換人稱代名詞（me → him/her, you → I/we 等）。",
      visualType: "imperative-transform",
      formulas: [
        { type: "肯定祈使句", rule: "S + said / told (+ 受詞) + to + V", direct: "He said, \"Bring a flashlight.\"", embedded: "He said to bring a flashlight." },
        { type: "否定祈使句", rule: "S + said / told (+ 受詞) + not to + V", direct: "The announcer said, \"Don't take the warning lightly.\"", embedded: "The announcer said not to take the warning lightly." },
        { type: "人稱代名詞邏輯轉換", rule: "依主語與聽者切換 me/my/you/your", direct: "Eric said, \"Tell me when you hear the news.\"", embedded: "Eric said to tell him when I hear the news." },
        { type: "直接引語標點規則 (p.134)", rule: "動詞後逗號、引號內首字大寫、句點在右引號內", direct: "Ellen said, \"Don't forget an umbrella.\"", embedded: "注意句點必須放在 ” 的左邊（引號裡面）。" }
      ],
      traps: [
        "否定位置陷阱：必須寫 not to go，不可寫成 to not go 或 don't go。",
        "直接引語中，美式英文標點（句點／逗號／問號）必須放在結束引號之內：\"Don't go out.\"",
        "remember：間接轉述祈使句時，即使主要動詞是 said，to 後方仍然保持「原形動詞」，不需時態後移！"
      ],
      drills: [
        {
          id: "gp52-1",
          q: "Rewrite in indirect speech: Martha told them, \"Don't go out until the danger is over.\"",
          options: [
            "Martha told them to not go out until the danger is over.",
            "Martha told them not to go out until the danger is over.",
            "Martha told them don't go out until the danger is over.",
            "Martha said them not to go out until the danger is over."
          ],
          answer: 1,
          explain: "否定祈使句轉述固定用 not to + V；而且 tell 接聽者 them 正確，不可用 said them。"
        },
        {
          id: "gp52-2",
          q: "Rewrite: Mark told me, \"Call me when you find out what's going on.\"",
          options: [
            "Mark told me to call me when you find out what's going on.",
            "Mark told me to call him when I find out what's going on.",
            "Mark said me to call him when I find out what's going on.",
            "Mark told me calling him when I find out what's going on."
          ],
          answer: 1,
          explain: "代名詞轉換：me（Mark 自己）→ him，you（對我說）→ I；祈使句 Call 改為 to call。"
        },
        {
          id: "gp52-3",
          q: "What were the speaker's original words? \"She told him to call her when the trains are running again.\"",
          options: [
            "\"Call me when the trains are running again.\"",
            "\"Call her when the trains are running again.\"",
            "\"Not to call me when the trains are running.\"",
            "\"To call him when the trains are running.\""
          ],
          answer: 0,
          explain: "反推原話時，間接引語的 her 還原為說話者第一人稱 me，to call 還原為祈使句 Call。"
        },
        {
          id: "gp52-4",
          q: "Which direct speech sentence is punctuated CORRECTLY? (Grammar Expander p.134)",
          options: [
            "Megan told me \"bring a flashlight\".",
            "Megan told me, \"Bring a flashlight.\"",
            "Megan told me, \"bring a flashlight.\"",
            "Megan told me: Bring a flashlight."
          ],
          answer: 1,
          explain: "動詞片語後加逗號、引號內首字大寫、句點置於右引號之內。"
        },
        {
          id: "gp52-5",
          q: "The radio news just said, \"Keep your doors and windows closed.\"",
          options: [
            "The radio news just said keeping our doors and windows closed.",
            "The radio news just said to keep our doors and windows closed.",
            "The radio news just told to keep your doors and windows closed.",
            "The radio news just said keep your doors and windows closed."
          ],
          answer: 1,
          explain: "未提及受詞聽者時使用 said，後接 to keep 並將 your 依聽眾角度轉為 our。"
        }
      ]
    },
    {
      id: "gram-p54",
      pageRef: "SB p.54",
      expanderRef: "Grammar Expander p.134",
      title: "Indirect Speech: say / tell 與時態後移",
      subtitle: "掌握 say 與 tell 的受詞規則，以及過去轉述時的動詞時態後移（Backshift）。",
      summary: "轉述陳述句時，先看「有沒有講出聽話者」決定用 tell 或 say；再看轉述動詞是過去式（said / told）還是現在式（says / tells），決定引語內的動詞要不要「往過去退一格」。",
      visualType: "backshift",
      formulas: [
        { type: "say vs. tell", rule: "tell + 聽話者 (told us / me)；say 不接聽者", direct: "I told my children... / I said...", embedded: "✗ No one said us... → ✓ No one told us there was a flood." },
        { type: "現在簡單式 → 過去簡單式", rule: "is/am/are → was/were；V → V-ed", direct: "\"Tom is here.\"", embedded: "She told me (that) Tom was there." },
        { type: "現在進行式 → 過去進行式", rule: "is/are V-ing → was/were V-ing", direct: "\"It's raining cats and dogs.\"", embedded: "I said (that) it was raining cats and dogs." },
        { type: "過去式／現在完成式 → 過去完成式", rule: "V-ed / have+p.p. → had + p.p.", direct: "\"We forgot the key.\"", embedded: "Ana said (that) they had forgotten the key." },
        { type: "情態助動詞後移", rule: "will → would；can → could；may → might", direct: "\"I'll be home soon.\"", embedded: "Bob said (that) he would be home soon." },
        { type: "例外：轉述動詞為現在式", rule: "says / tells → 子句不變時態！", direct: "She says, \"I'm arriving at 3:00.\"", embedded: "She says she's arriving at 3:00." }
      ],
      backshiftSamples: [
        { label: "現在簡單式", direct: "She told me, \"Tom is here.\"", indirect: "She told me (that) Tom was there.", rule: "is → was（一般現在式後移為過去簡單式）" },
        { label: "現在進行式", direct: "I said, \"It's raining cats and dogs.\"", indirect: "I said (that) it was raining cats and dogs.", rule: "is raining → was raining" },
        { label: "過去簡單式", direct: "She said, \"The earthquake in Chile was one of the worst.\"", indirect: "She said the earthquake in Chile had been one of the worst.", rule: "was → had been（過去式後移為過去完成式）" },
        { label: "現在完成式", direct: "He said, \"It hasn't rained for five months.\"", indirect: "He said it hadn't rained for five months.", rule: "hasn't rained → hadn't rained" },
        { label: "will → would", direct: "They said on TV, \"There will be a hurricane.\"", indirect: "They said on TV there would be a hurricane.", rule: "will be → would be" },
        { label: "can → could", direct: "The article said, \"People can find shelter in the gym.\"", indirect: "The article said people could find shelter in the gym.", rule: "can find → could find" },
        { label: "may → might", direct: "They told us, \"People may be stuck in traffic.\"", indirect: "They told us people might be stuck in traffic.", rule: "may be → might be" },
        { label: "不後移（科學真理）", direct: "They said, \"Tsunamis are caused by earthquakes.\"", indirect: "They said tsunamis are caused by earthquakes.（或 were）", rule: "科學或普遍事實可選擇維持現在式" }
      ],
      traps: [
        "say 後絕對不能直接接人稱受詞！不可寫 She said me...，必須寫 She told me... 或 She said to me...。",
        "轉述動詞為現在式（says / is saying）時，絕對「不」後移：They say the hurricane is expected tonight.（✗ was expected）",
        "Grammar Expander p.134 — 過去轉述時，以下 3 種情境「可選擇不後移」：① 剛說完（just said）；② 仍為事實（still true）；③ 科學或普遍真理（general truth）。"
      ],
      drills: [
        {
          id: "gp54-1",
          q: "Circle the correct verb: No one _____ us there was a flood downtown.",
          options: ["said", "told", "spoke", "saying"],
          answer: 1,
          explain: "後面直接接人稱受詞 us，必須使用 told。"
        },
        {
          id: "gp54-2",
          q: "They _____ the drought was terrible. (no listener mentioned)",
          options: ["told", "said", "told to", "asked"],
          answer: 1,
          explain: "沒有提及聽話對象，因此使用 said。"
        },
        {
          id: "gp54-3",
          q: "Change to indirect speech (shift tense): She said, \"It caused a tremendous tsunami.\"",
          options: [
            "She said it causes a tremendous tsunami.",
            "She said it had caused a tremendous tsunami.",
            "She told it had caused a tremendous tsunami.",
            "She said it would cause a tremendous tsunami."
          ],
          answer: 1,
          explain: "過去簡單式 caused 後移為過去完成式 had caused；且無聽者用 said。"
        },
        {
          id: "gp54-4",
          q: "They told us, \"People may be stuck in traffic because of the train wreck.\"",
          options: [
            "They told us people may had been stuck in traffic.",
            "They told us people might be stuck in traffic.",
            "They told us people could stuck in traffic.",
            "They said us people might be stuck in traffic."
          ],
          answer: 1,
          explain: "助動詞 may 後移為 might，後方維持原形 be stuck。"
        },
        {
          id: "gp54-5",
          q: "Which sentence follows the rule for a PRESENT reporting verb?",
          options: [
            "They say the hurricane was expected to arrive this evening.",
            "They say the hurricane is expected to arrive this evening.",
            "They tell the hurricane is expected to arrive this evening.",
            "They says the hurricane is expected to arrive this evening."
          ],
          answer: 1,
          explain: "轉述動詞為現在式 say，子句時態不後移，維持 is expected。"
        },
        {
          id: "gp54-6",
          q: "In which situation is keeping the original present tense OPTIONAL even with past reporting verb \"said\"?",
          options: [
            "A finished event ten years ago.",
            "A scientific or general truth (e.g., Tsunamis are caused by earthquakes).",
            "A hypothetical wish.",
            "A past perfect timeline."
          ],
          answer: 1,
          explain: "Grammar Expander p.134：剛說完的事、仍為真的事、科學或普遍真理三種情況可選擇不後移。"
        }
      ]
    },
    {
      id: "gram-review",
      pageRef: "課堂複習",
      expanderRef: "SB p.132 + 課堂講義補充（All Tenses / Gerunds vs Infinitives / Passive）",
      title: "Grammar Review in Class 課堂文法總整理",
      subtitle: "彙整全時態總覽、狀態動詞、動名詞與不定詞高頻動詞表及被動語態公式。",
      summary: "老師的段考範圍特別列出「+ Grammar review in class」，結合資料夾中的 t-006-all-tenses、infinitives_gerunds 與 Active vs Passive 講義以及課本 p.132，整理最容易出現在克漏字與改錯題的三張速查表。",
      visualType: "review-tables",
      tenseTable: [
        { tense: "Simple Present", usage: "事實、習慣、時刻表、狀態動詞", signal: "always, usually, every day", example: "Water freezes at 0°C. / Class meets every Tuesday." },
        { tense: "Present Continuous", usage: "此刻進行中、近期暫時活動、已規劃未來", signal: "now, right now, this year", example: "They're reading in the library. (禁用於狀態動詞)" },
        { tense: "Simple Past", usage: "過去明確時間完成的動作", signal: "yesterday, on Monday, in 2007", example: "I ate at that restaurant on Monday." },
        { tense: "Past Continuous", usage: "過去某時正在進行（常被過去式打斷）", signal: "at 5:00, while, when", example: "I was making dinner when the phone rang." },
        { tense: "Present Perfect", usage: "①至今未結束 ②過去不特定時間經驗", signal: "since, for, already, yet, ever", example: "I've read that book four times. (不加明確過去時間)" },
        { tense: "Present Perfect Cont.", usage: "強調過去持續至今仍在進行的動作", signal: "for an hour, all day, since 2018", example: "We've been living here since 2018." },
        { tense: "Past Perfect", usage: "過去兩個動作中「較早發生」者", signal: "by the time, already, before", example: "When I called, they had already left." }
      ],
      stativeVerbs: "appear, be, believe, belong, contain, cost, feel, hate, have (擁有), hear, know, like, look (看起來), love, need, notice, own, possess, prefer, remember, see, seem, smell, sound, suppose, taste, think (認為), understand, want, weigh",
      gerundInfinitive: {
        gerunds: "enjoy, suggest, miss, admit, deny, avoid, finish, get through, consider, keep, mind, practice, quit, recommend, appreciate, look forward to, object to",
        infinitives: "afford, agree, appear, decide, expect, happen, hope, learn, manage, offer, plan, promise, refuse, seem, wait, want, would like",
        both: "begin, start, continue, like, love, hate（意義相近）；remember / forget / stop / try（+ V-ing 表已做／嘗試；+ to V 表待做／停下來去做／設法）"
      },
      passiveRows: [
        { form: "現在簡單被動", structure: "am / is / are + p.p.", example: "Vaccines are designed for specific mutations." },
        { form: "過去簡單被動", structure: "was / were + p.p.", example: "Smallpox was eradicated in 1980." },
        { form: "現在完成被動", structure: "have / has been + p.p.", example: "Thousands of people have been killed." },
        { form: "未來／助動詞被動", structure: "will / can / must be + p.p.", example: "The tumor can be removed by surgery." },
        { form: "現在進行被動", structure: "am / is / are being + p.p.", example: "A new vaccine is being tested right now." }
      ],
      drills: [
        {
          id: "gprev-1",
          q: "Greg _____ to go home soon. (stative verb, SB p.132)",
          options: ["is wanting", "wants", "was wanting", "has been wanting"],
          answer: 1,
          explain: "want 為狀態動詞（non-action verb），不可使用進行式。"
        },
        {
          id: "gprev-2",
          q: "Dan enjoys _____ science fiction. (ilovepdf_merged.pdf)",
          options: ["to read", "reading", "read", "reads"],
          answer: 1,
          explain: "enjoy 後面固定接動名詞 V-ing。"
        },
        {
          id: "gprev-3",
          q: "The child denied _____ the piece of candy.",
          options: ["to steal", "stealing", "stole", "stolen"],
          answer: 1,
          explain: "deny 後面固定接動名詞 V-ing。"
        },
        {
          id: "gprev-4",
          q: "Dad, you promised _____ us to the beach today.",
          options: ["taking", "to take", "take", "took"],
          answer: 1,
          explain: "promise 後面固定接不定詞 to + V。"
        },
        {
          id: "gprev-5",
          q: "Margaret just happened _____ the lost car keys while looking for something else.",
          options: ["finding", "to find", "find", "found"],
          answer: 1,
          explain: "happen to + V 表示「碰巧⋯⋯」。"
        },
        {
          id: "gprev-6",
          q: "A new personalised cancer vaccine _____ in human trials right now.",
          options: ["tests", "is testing", "is being tested", "was tested"],
          answer: 2,
          explain: "right now 表示現在進行，且疫苗是「被測試」，故用現在進行被動 is being tested。"
        }
      ]
    }
  ],

  readings: [
    {
      id: "read-p46",
      tabLabel: "SB p.46 醫療照護",
      source: "Unit 4 Lesson 4 · SB p.46",
      title: "Choosing from the Options",
      subtitle: "比較傳統西醫、替代療法、互補療法與整合型（全人）醫療照護",
      paragraphs: [
        {
          en: "Conventional Western medicine has made great progress over the last century in the development of medications, surgical techniques, and treatments for many diseases, conditions, and injuries. However, the United Nations World Health Organization reports that a majority of the world's population uses some form of alternative approach to health care. This includes therapies that claim to maintain good health rather than fight disease, such as Ayurveda (from India), Chinese traditional remedies, and homeopathy (which originated in Germany), as well as mind and body practices such as meditation, tai chi, and yoga.",
          zh: "過去一世紀以來，傳統西醫在藥物研發、手術技術及各種疾病、病症與外傷的治療上取得了長足進步。然而，聯合國世界衛生組織報告指出，全球大多數人口仍使用某種形式的替代醫療照護。這包含宣稱著重維持健康而非對抗疾病的療法，例如印度阿育吠陀、中醫傳統療法與源自德國的順勢療法，以及冥想、太極拳與瑜珈等身心練習。"
        },
        {
          en: "While conventional treatments are scientifically tested, people tend to claim success with alternative approaches based on personal experience. For example, someone takes the herb echinacea to avoid catching colds and, if that person doesn't come down with one, he or she is convinced that echinacea works. According to a 2012 survey, about 30% of U.S. adults choose to use alternative remedies—instead of conventional medicine—for the treatment of a variety of conditions such as depression, neck and back pain, and the common cold. In both the U.S. and the U.K., use of alternative approaches has been increasing in recent years.",
          zh: "傳統醫療療法經過科學檢驗，而人們對替代療法的療效往往基於個人經驗。例如，有人服用紫錐菊草藥來預防感冒，如果沒感冒，他就會深信紫錐菊有效。根據 2012 年的一項調查，約 30% 的美國成年人會選擇使用替代療法（取代傳統西醫）來治療憂鬱症、頸背痛與一般感冒等各種狀況。近年來，美國與英國使用替代療法的比例都在增加。"
        },
        {
          en: "A growing number of patients, however, choose to take a \"complementary\" approach to their health care in which they see a doctor who practices conventional medicine but choose to supplement that treatment with another approach. For example, a patient taking conventional medications to fight cancer may choose acupuncture or massage to ease side effects of cancer medications such as stomach pain or nausea.",
          zh: "然而，越來越多病患選擇「互補」醫療方式：他們去看傳統西醫，同時搭配其他療法作為輔助。例如，服用傳統抗癌藥物的患者可能會選擇針灸或按摩，來緩解胃痛或噁心等藥物副作用。"
        },
        {
          en: "Some doctors and clinics offer an \"integrative\" (or \"holistic\") approach to health care—one that, in addition to conventional therapies, considers treatment of all patient needs, including physical, emotional, and social needs. For example: Pain relief (meditation, acupuncture, or massage therapy); Psychological support (social support groups, in which patients can share experiences); Exercise (physical therapy, tai chi, yoga); Dietary support (advice about food choices and vitamin supplements).",
          zh: "有些醫師與診所提供「整合型」（或稱「全人」）醫療照護——除了傳統療法外，也顧及病患各層面的需求，包含生理、心理情緒與社交需求。例如：疼痛舒緩（冥想、針灸或按摩治療）、心理支持（病友支持團體分享經驗）、運動（物理治療、太極拳、瑜珈）以及飲食支持（飲食選擇建議與維生素補充品）。"
        },
        {
          en: "Most conventional doctors support their patients' use of other therapies that complement conventional treatments. However, they request that their patients keep them informed because there are some herbs and supplements that can cause certain conventional medications to stop working. And there are some exercises and diets that can be dangerous in certain situations. Open communication allows doctors to support their patients' choices while keeping their patients safe.",
          zh: "大多數傳統西醫支持病患使用能輔助正統治療的其他療法。然而，他們要求病患務必主動告知，因為部分草藥與補充品可能使某些西藥失效，而特定運動或飲食在某些情況下也可能產生危險。坦誠溝通能讓醫師在確保安全的前提下，尊重並支持病患的選擇。"
        }
      ],
      glossary: ["conventional", "alternative", "complementary", "integrative", "holistic", "remedies", "meditation", "acupuncture", "supplements", "nausea", "come down with"],
      comparison: [
        { name: "Conventional 傳統西醫", core: "經科學檢驗的藥物、手術與標準療程", example: "開立處方止痛藥、進行手術" },
        { name: "Alternative 替代療法", core: "「取代」傳統西醫（多基於個人經驗）", example: "不吃成藥，改喝柳橙汁、雞湯與維他命 C" },
        { name: "Complementary 互補療法", core: "西醫為主，自行「搭配」非傳統療法緩解不適", example: "服抗癌藥同時去針灸或按摩；吃心臟藥並自行改善飲食" },
        { name: "Integrative / Holistic 整合全人", core: "醫師與診所整合生理、心理與社交等全部需求", example: "開關節炎處方藥「並建議」加入病友心理支持團體" }
      ],
      questions: [
        {
          id: "rp46-1",
          q: "[SB p.46 Ex. B-1] Tom is taking the medications his doctor prescribed for his heart. However, he has also decided to search online for ways to improve his diet.",
          options: ["a) conventional", "b) complementary", "c) alternative", "d) integrative"],
          answer: 1,
          explain: "Tom 照吃醫師開的處方藥，同時自行額外改善飲食來輔助（supplement），屬於 complementary 互補療法。"
        },
        {
          id: "rp46-2",
          q: "[SB p.46 Ex. B-2] Pam's doctor prescribed medication for her severe arthritis. He also suggested she join an online support group to chat with others dealing with the same issues.",
          options: ["a) conventional", "b) complementary", "c) alternative", "d) integrative"],
          answer: 3,
          explain: "醫師除了處方藥外，也主動照護病患的心理與社交需求（social support group），屬於 integrative / holistic 整合型療法。"
        },
        {
          id: "rp46-3",
          q: "[SB p.46 Ex. B-3] Jim has taken prescription painkillers for his severe back pain, but his doctor says she thinks surgery will correct the condition.",
          options: ["a) conventional", "b) complementary", "c) alternative", "d) integrative"],
          answer: 0,
          explain: "處方止痛藥與外科手術都是標準西醫療法（conventional approach）。"
        },
        {
          id: "rp46-4",
          q: "[SB p.46 Ex. B-4] Ned's doctor suggested an over-the-counter medication for his cold. However, Ned decided instead to drink orange juice, have chicken soup, and take vitamin C.",
          options: ["a) conventional", "b) complementary", "c) alternative", "d) integrative"],
          answer: 2,
          explain: "關鍵字 instead（取代而非搭配）：放棄成藥、完全改用居家自然療法，屬於 alternative approach。"
        },
        {
          id: "rp46-5",
          q: "Why do most conventional doctors ask patients to keep them informed about herbs and supplements?",
          options: [
            "Because herbs are always scientifically proven better than drugs.",
            "Because some herbs and supplements can stop conventional medications from working.",
            "Because doctors want to ban all forms of exercise.",
            "Because 92% of patients dislike open communication."
          ],
          answer: 1,
          explain: "最後一段明確指出：部分草藥與補充品可能導致某些傳統西藥失效，坦誠溝通才能確保病患安全。"
        }
      ]
    },
    {
      id: "read-p56",
      tabLabel: "SB p.56 傳染病與疫苗",
      source: "Unit 5 Lesson 3 · SB p.56–57",
      title: "Contagion: The Deadliest Outbreaks",
      subtitle: "理解 epidemic 與 pandemic 的差異、天花根除史與四大公衛防疫措施",
      paragraphs: [
        {
          en: "Everyone catches one or two colds or minor stomach viruses in a year, and these are, for the most part, more of an inconvenience than a true health threat. And most people over 50 remember local epidemics of contagious childhood diseases like measles, mumps, or chicken pox that seemed to spread to every child in their school or neighborhood. These are now largely prevented by routine vaccinations. Though some of these diseases, especially measles, can cause life-threatening complications, most people survive them with no long-term ill effects. Contagion is generally limited to local areas, not spread all over the world in a short period of time.",
          zh: "每個人一年都會得一兩次感冒或輕微腸胃病毒，這些多半算是不便，而非真正的健康威脅。大多數五十歲以上的人還記得像麻疹、腮腺炎或水痘等具傳染性兒童疾病的地區流行疫情，當時彷彿會傳染給學校或社區裡的每個孩子。如今這些大多透過常規疫苗接種來預防。雖然有些疾病（尤其是麻疹）可能造成危及生命的併發症，但大多數人康復後不會留下長期後遺症。這類傳染病通常侷限於當地，不會在短時間內擴散到全世界。"
        },
        {
          en: "Throughout history, however, outbreaks of some deadly contagious diseases, such as Ebola, have begun locally and then spread to create a regional epidemic. Others, such as influenza, SARS, MERS, and COVID-19, have spread more widely, reaching people in countries all over the world. Epidemics of this size are referred to as pandemics. Pandemics have occurred periodically for thousands of years.",
          zh: "然而縱觀歷史，某些致命傳染病（如伊波拉）從局部爆發後擴散成區域性流行病（epidemic）。其他如流感、SARS、MERS 與 COVID-19 則擴散得更廣，遍及世界各國。這種規模的疫情稱為全球大流行（pandemic）。大流行數千年來定期發生。"
        },
        {
          en: "There is evidence that one such deadly contagious disease, smallpox, afflicted Egyptians 3,000 years ago, but it's believed that it has infected humans for at least 10,000 years. In the twentieth century alone, smallpox killed between 300 and 500 million people before a vaccine eradicated it worldwide in 1980. Over the centuries, smallpox was responsible for repeated epidemics and pandemics on all continents of the globe, killing on average 30% of people infected.",
          zh: "有證據顯示天花這種致命傳染病早在三千年前就肆虐埃及人，而科學界認為它感染人類至少已有一萬年。光是在二十世紀，天花就奪走三億到五億條人命，直到 1980 年疫苗才在全球徹底根除它。數世紀以來，天花在世界各大洲反覆造成流行與大流行，平均致死率高達感染者的 30%。"
        },
        {
          en: "Attempts to prevent smallpox have existed since the late tenth century. At that time, Chinese doctors \"inoculated\" people with material taken from the skin of sick patients, hoping it would make healthy people immune so they would be unable to get the disease. Inoculation with smallpox virus, however, was dangerous because in some cases, patients developed the actual disease from it. In 1796, Edward Jenner discovered that inoculation with material from a related less serious disease, cowpox, could safely make a person immune to smallpox without the risk of causing smallpox. Jenner called inoculation with cowpox \"vaccination,\" from the word vacca, which is Latin for cow. Modern vaccinations for smallpox are made from another related virus—vaccinia, not cowpox.",
          zh: "預防天花的嘗試早在十世紀末就已存在。當時中國醫者從病患皮膚取樣替健康人「種痘」，希望讓他們產生免疫力。然而直接接種天花病毒十分危險，因為有時會導致接種者真的染病。1796 年，愛德華・詹納發現接種較輕微的相關疾病「牛痘」能安全讓人對天花免疫而不致感染天花。詹納把接種牛痘稱為「vaccination（疫苗接種）」，字源來自拉丁文的 vacca（牛）。現代天花疫苗則使用另一種相關病毒 vaccinia 製成，而非牛痘。"
        },
        {
          en: "Although there are successful vaccines against measles and smallpox (among others), epidemics and pandemics of other diseases continue to occur. Until there are vaccines or effective treatments for contagious diseases, public health measures can limit their spread. Some, such as these, have been used with success for hundreds of years: careful and frequent handwashing, wearing face masks, quarantining of sick people away from others, and social (physical) distancing.",
          zh: "儘管已有成功的麻疹與天花疫苗，其他疾病的流行與大流行仍持續發生。在疫苗或有效療法問世之前，公共衛生措施能有效限制傳播。以下這些做法數百年來都成效顯著：勤加仔細洗手、戴口罩、將病患隔離於他人之外，以及保持社交（身體）距離。"
        }
      ],
      glossary: ["inconvenience", "threat", "epidemics", "contagious", "vaccinations", "complications", "outbreaks", "pandemics", "afflicted", "infected", "eradicated", "inoculated", "immune", "quarantining"],
      factCards: [
        { event: "Plague of Justinian", date: "541–750 CE", spread: "商船上的老鼠與跳蚤（及人傳人）", deaths: "2,500–5,000 萬人（約當時全球人口 13%–26%）" },
        { event: "Black Death 黑死病", date: "1347–1352 CE", spread: "老鼠與跳蚤、人傳人", deaths: "5,000 萬人（五年內奪走歐洲約 60% 人口）" },
        { event: "Smallpox 天花", date: "10,000 BCE – 1979 CE", spread: "打噴嚏與接觸受感染衣物", deaths: "近百年內奪走 5 億人（1980 年起被疫苗根除）" }
      ],
      questions: [
        { id: "rp56-1", q: "[SB p.56 Ex. B-1] Which is more serious, a threat or an inconvenience?", options: ["a threat", "an inconvenience"], answer: 0, explain: "文章首句指出感冒比較像是不便（inconvenience），而非真正的健康威脅（threat），因此 threat 更嚴重。" },
        { id: "rp56-2", q: "[SB p.56 Ex. B-2] What's a contagious disease?", options: ["a disease people can catch from each other", "a serious disease"], answer: 0, explain: "contagious 強調「會在人與人之間傳染」，不一定都很嚴重。" },
        { id: "rp56-3", q: "[SB p.56 Ex. B-3] Who usually got measles, mumps, and chickenpox before there was a vaccine?", options: ["people over 50", "children"], answer: 1, explain: "文中稱其為 childhood diseases，會傳給學校或社區裡的每個孩子。" },
        { id: "rp56-4", q: "[SB p.56 Ex. B-4] What does a vaccination do?", options: ["It treats a disease.", "It prevents a disease."], answer: 1, explain: "傳統預防型疫苗（vaccination）用於預防（prevent）疾病；治療（treatment）才是對抗已發生的疾病。" },
        { id: "rp56-5", q: "[SB p.56 Ex. B-5] What are complications?", options: ["symptoms / additional serious problems", "remedies"], answer: 0, explain: "complications 是疾病引發的併發症，屬於症狀／額外健康問題，不是療法。" },
        { id: "rp56-6", q: "[SB p.56 Ex. B-6] What's another way to say someone is infected with a disease?", options: ["He or she has gotten it.", "He or she has died from it."], answer: 0, explain: "be infected with 指「已經感染／得到該疾病」，未必死亡。" },
        { id: "rp56-7", q: "[SB p.56 Ex. B-7] If a disease has been eradicated worldwide, what happens?", options: ["It has spread worldwide.", "No one in the world gets it anymore."], answer: 1, explain: "eradicated 意思是「徹底根除」，全球不再有人感染（如 1980 年後的天花）。" },
        { id: "rp56-8", q: "[SB p.56 Ex. B-8] What does a treatment do?", options: ["It prevents a disease.", "It fights a disease."], answer: 1, explain: "treatment 是對抗與治療（fights）疾病。" }
      ],
      confirmFacts: [
        { q: "What do most people over the age of 50 remember?", a: "The article says that most people over 50 remember local epidemics of contagious childhood diseases like measles, mumps, or chicken pox." },
        { q: "What can measles cause?", a: "The article says that measles can cause life-threatening complications." },
        { q: "What is a modern vaccine for smallpox made of?", a: "The article says that modern vaccinations for smallpox are made from another related virus called vaccinia, not cowpox." },
        { q: "What is an example of a successful public health measure?", a: "The article says that careful and frequent handwashing, wearing face masks, quarantining sick people, and social distancing have been used successfully." }
      ]
    },
    {
      id: "read-bbc",
      tabLabel: "BBC 癌症疫苗",
      source: "BBC Learning English · 6 Minute English · ep-261105 (05 Nov 2026)",
      sourceUrl: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2026/ep-261105",
      title: "Could vaccines cure cancer?",
      subtitle: "主持人 Georgie 與 Phil 探討個人化 mRNA 癌症疫苗與 6 個官方重點詞彙",
      quizBox: {
        question: "According to the World Health Organisation, what is the most common cancer worldwide?",
        options: ["a) lung cancer（肺癌）", "b) skin cancer（皮膚癌）", "c) stomach cancer（胃癌）"],
        answer: 0,
        note: "Phil 猜錯成 b) skin cancer，正確答案是 a) lung cancer（肺癌）！2024 年全球估計有 240 萬例。"
      },
      keyVocab: [
        { word: "a long time coming", def: "taking a long time to achieve（等待許久才實現）" },
        { word: "false dawn", def: "situation where something appears to be improving, when actually it isn't（假曙光／空歡喜）" },
        { word: "space", def: "field of research（研究領域）" },
        { word: "breakthrough", def: "significant progress in something（重大突破）" },
        { word: "prime (something)", def: "get (something) ready（預先啟動／準備就緒）" },
        { word: "promise", def: "positive potential（正向潛力／成功前景）" }
      ],
      paragraphs: [
        { speaker: "Georgie & Phil — 開場", en: "Georgie: Phil, have you had many vaccines in your life? So, these are injections to protect you from diseases.\nPhil: Oh, I've had loads. I had all the ones you have when you're a child, but I've also had some for travelling and working abroad so… yeah, I've had lots.\nGeorgie: Well, many of us will have had vaccines to stop us getting common diseases such as flu or Covid 19, but could injections help us fight more complicated diseases too? In this episode of 6 Minute English, we'll be looking at some new research that has scientists very excited, and we'll be asking the question, 'Could vaccines cure cancer?'", zh: "Georgie 問 Phil 打過多少疫苗（保護人免於疾病的注射）。Phil 說打過超多，除了小時候的，也為了出國旅行和工作打過。Georgie 指出，大家常打疫苗預防流感或 COVID-19，但打針也能對抗更複雜的疾病（癌症）嗎？" },
        { speaker: "Georgie — 背景介紹", en: "Scientists have been trying to develop a cancer vaccine for quite a long time. If you think about many existing cancer treatments, such as radiotherapy and chemotherapy, these have quite a few side effects. But the idea is that a cancer vaccine would help the body's natural immune system help fight the disease, which could have fewer side effects and also be more effective. Scientists are particularly hopeful about a new vaccine developed to treat skin cancer. Cancer cell biologist Anne Willis spoke to BBC Radio 4's Inside Science presenter Tom Whipple.", zh: "科學家長期致力於開發癌症疫苗。現有的放射治療與化療有不少副作用，而癌症疫苗的概念是協助人體天然免疫系統對抗癌細胞，副作用更少且可能更有效。科學家對新型皮膚癌疫苗特別寄予厚望。" },
        { speaker: "Tom Whipple & Anne Willis（訪談第一段）", en: "Tom Whipple: I guess this moment has been quite a long time coming, hasn't it? There's been some false dawns in cancer vaccines.\nAnne Willis: I mean, there's been a lot of work in this space, and it's all been very encouraging, particularly in the animal models, but getting this to translate into humans can be a much harder, longer process, so it's very exciting that there's this breakthrough – apparent breakthrough – that's come through today.", zh: "Tom 說這一天等了很久，過去也經歷不少「假曙光」。Anne 表示這個「研究領域（space）」的動物實驗一直很鼓舞人心，但轉化到人體試驗更困難且耗時，因此今天出現顯著「突破（breakthrough）」格外令人興奮。" },
        { speaker: "Georgie & Phil（疫苗原理介紹）", en: "Phil: This isn't a vaccine to prevent you from getting skin cancer, is it?\nGeorgie: No. The vaccine being tested is used to treat people after they've had a tumour removed. It's used to target any cancer cells that have been spread around the body, to stop the cancer from coming back, and the vaccine is made specially for each patient by looking at the cancerous cells in the tumour that's been removed.", zh: "重點區分！這款疫苗不是「預防」得皮膚癌，而是用於「腫瘤切除後」的治療，專門鎖定可能擴散到身體其他部位的殘餘癌細胞以防止復發，且會針對每位病患切除的腫瘤量身客製。" },
        { speaker: "Anne Willis（mRNA 機制核心）", en: "So, cancer cells are very different from normal cells. They contain lots of mutations. So, you sequence the DNA of the cancer cell to work out how it's different from a normal cell. And then, particularly for the bits of the cancer that's different on the surface of the cell, you take those bits of DNA and then you put them into the RNA vaccine, and then they'll make these bits of proteins that get recognised by the immune system. So, it's a way of priming the immune system to the cancer.", zh: "癌細胞含有許多突變，和正常細胞大不相同。科學家先將癌細胞 DNA 定序，找出細胞表面的差異片段，放入 RNA 疫苗中，促使身體產生可被免疫系統辨識的蛋白質片段，藉此「訓練／啟動（prime）」免疫系統去辨識並攻擊癌細胞。" },
        { speaker: "Tom Whipple & Anne Willis（展望與解答）", en: "Tom Whipple: Are you excited?\nAnne Willis: Oh, I mean, very! Anything that will improve lives of cancer patients is always wonderful. And actually, seeing that this extraordinary technology is, sort of, starting to reach its promise – this is very exciting for everybody.\nGeorgie: The answer to the quiz is actually lung cancer. In 2024, there were an estimated 2.4 million cases worldwide, according to the World Health Organisation.", zh: "Anne 興奮地說，能改善癌症病患生活的技術都是美好的，看到這項非凡技術開始發揮其「潛力（promise）」令人振奮。最後 Georgie 揭曉解答：全球最常見的癌症是肺癌（2024 年估計約 240 萬例）。" }
      ],
      glossary: ["a long time coming", "false dawns", "space", "breakthrough", "priming", "promise", "radiotherapy", "chemotherapy", "immune system", "tumour", "mutations", "sequence"],
      questions: [
        {
          id: "rbbc-1",
          q: "How is the cancer vaccine discussed in the episode DIFFERENT from traditional vaccines like the flu shot?",
          options: [
            "It prevents people from ever getting skin cancer.",
            "It treats patients after a tumour is removed to stop cancer from returning.",
            "It completely replaces surgery in every cancer case.",
            "It is mass-produced identically for every patient worldwide."
          ],
          answer: 1,
          explain: "Georgie 明確說：這不是預防得癌症的疫苗，而是切除腫瘤後用來清除殘餘癌細胞、防止復發的個人化治療疫苗。"
        },
        {
          id: "rbbc-2",
          q: "In the interview, Anne says \"there's been a lot of work in this space.\" What does \"space\" mean here?",
          options: ["Outer space", "An empty hospital room", "Field of research", "Personal freedom"],
          answer: 2,
          explain: "BBC 官方定義：space 在此指 field of research（研究領域）。"
        },
        {
          id: "rbbc-3",
          q: "What happens when a technology starts to \"reach its promise\"?",
          options: [
            "It experiences a false dawn.",
            "It realizes its positive potential.",
            "It gets canceled due to side effects.",
            "It returns to animal models."
          ],
          answer: 1,
          explain: "promise 在 BBC 詞彙表中定義為 positive potential（正向潛力／成功前景）。"
        },
        {
          id: "rbbc-4",
          q: "According to Anne Willis, what is the FIRST scientific step to create a personalised RNA cancer vaccine?",
          options: [
            "Injecting chemotherapy directly into the tumour.",
            "Sequencing the DNA of the cancer cell to find how it differs from a normal cell.",
            "Giving the patient antibiotics for two weeks.",
            "Running a survey about lung cancer cases."
          ],
          answer: 1,
          explain: "先對癌細胞 DNA 定序找出突變差異，再將細胞表面差異片段放進 RNA 疫苗以啟動免疫系統。"
        },
        {
          id: "rbbc-5",
          q: "What did Phil guess for the most common cancer worldwide, and what is the correct WHO answer?",
          options: [
            "Phil guessed lung cancer; the answer is skin cancer.",
            "Phil guessed skin cancer; the answer is lung cancer.",
            "Phil guessed stomach cancer; the answer is skin cancer.",
            "Phil guessed skin cancer; the answer is stomach cancer."
          ],
          answer: 1,
          explain: "Phil 猜 b) skin cancer，正確答案為 a) lung cancer（2024 年全球約 240 萬例）。"
        }
      ]
    },
    {
      id: "read-news",
      tabLabel: "News English 攻略",
      source: "課外新聞英文 × 1（搭配 SB p.55 新聞標題改寫）",
      title: "News English 新聞英文速讀與標題文法",
      subtitle: "考試會考 1 篇課堂討論過的新聞主題文章；先掌握新聞結構與標題省略法，再用下方表單紀錄課堂篇目。",
      headlineRules: [
        { rule: "省略 be 動詞與冠詞 (a/an/the)", example: "\"15,000 killed in huge earthquake\" = 15,000 people were killed in a huge earthquake." },
        { rule: "現在簡單式表「剛剛發生的過去事件」", example: "\"Hurricane hits Florida coast\" = A hurricane has just hit / hit the Florida coast." },
        { rule: "不定詞 to + V 表「未來將發生」", example: "\"Leaders to meet on climate change\" = Leaders are going to meet on climate change." },
        { rule: "倒金字塔結構（Inverted Pyramid）", example: "導言第一段（Lead）通常已交代 5W1H（Who / What / When / Where / Why / How），主旨題先讀首段！" }
      ],
      sbHeadlines: [
        { outlet: "North India Journal", headline: "Heavy rain causes severe floods and landslides. Thousands of houses underwater.", indirect: "The North India Journal says that heavy rain has caused severe floods and landslides, leaving thousands of houses underwater." },
        { outlet: "Daily Times", headline: "Severe drought in Catalonian region of Spain. Barcelona has to import water by ship from France.", indirect: "The Daily Times reports that there is a severe drought in Catalonia, and Barcelona has to import water by ship from France." },
        { outlet: "Houston Herald", headline: "Hurricane hits Florida coast. Winds reach 200 km/h. Storm will continue for the next two days.", indirect: "The Houston Herald says a hurricane hit the Florida coast with winds reaching 200 km/h and that the storm will continue for two days." },
        { outlet: "Weekly Gazette", headline: "15,000 killed in huge earthquake and tsunami. More than 80,000 homeless on Pacific coast.", indirect: "The Weekly Gazette says that 15,000 people were killed in a huge earthquake and tsunami, and more than 80,000 are homeless." }
      ]
    }
  ],

  tedTalk: {
    title: "How I swam the North Pole",
    speaker: "Lewis Pugh（耐力泳者與海洋環保倡議者）",
    event: "TEDGlobal 2009 · 2007 年 7 月北極挑戰紀錄",
    url: "https://www.youtube.com/watch?v=HALd9FY5-VQ",
    embedUrl: "https://www.youtube-nocookie.com/embed/HALd9FY5-VQ",
    metrics: [
      { label: "北極海水溫度", value: "-1.7°C", sub: "淡水結冰 0°C｜鐵達尼 5°C｜泳池 27°C" },
      { label: "挑戰距離與時間", value: "1 km / 20 min", sub: "逆流（against the current）完成" },
      { label: "腳下海水深度", value: "4,200 m", sub: "一片從未見過的墨黑深海" },
      { label: "北極海冰消退", value: "23%", sub: "長泳前兩年內融化消失的比例" },
      { label: "支援團隊規模", value: "29 人 / 10 國", sub: "非單人運動，全靠團隊協力" },
      { label: "手部知覺恢復", value: "4 個月", sub: "他仍堅定回答：Yes, absolutely worth it." }
    ],
    tempCompare: [
      { label: "一般室內泳池", temp: 27, pct: 100, tone: "warm" },
      { label: "英吉利海峽（當日早晨）", temp: 18, pct: 72, tone: "cool" },
      { label: "鐵達尼號落水海域", temp: 5, pct: 32, tone: "cold" },
      { label: "淡水結冰點", temp: 0, pct: 16, tone: "ice" },
      { label: "北極海水（挑戰現場）", temp: -1.7, pct: 10, tone: "extreme" }
    ],
    threeActions: [
      { title: "Break into manageable chunks", desc: "把龐大的氣候問題拆解成可處理的小區塊，就像來自 10 國的團隊一樣，每個國家都要各自減排（make cuts）。" },
      { title: "Look back at how far we've come", desc: "過去談氣候變遷常遭嗆聲（heckle），如今南非最貧困城鎮的 10 歲孩童都對氣候變遷有清楚理解（good grasp）。" },
      { title: "Ask the most fundamental question", desc: "問自己：「我們想住在什麼樣的世界？今天要做什麼決定，才能確保人類擁有永續（sustainable）的世界？」" }
    ],
    transcriptSections: [
      {
        heading: "1. 父親的啟蒙與極地夢想",
        summary: "已故父親講述英國首次原子彈試爆的震撼，並帶他走遍國家公園、介紹史考特與希拉蕊等探險家，讓 6 歲的他夢想前往北極。",
        text: "Today I want to talk to you about swimming across the North Pole, across the most northern place in the whole world. And perhaps the best place to start is with my late father. He was a great storyteller. One of the stories he told me so often when I was a young boy was of the first British atomic bomb test. He said that the explosion was so loud and the light was so intense, that he actually had to put his hands in front of his face to protect his eyes—and he could see an x-ray of his fingers. Watching that atomic bomb going off had a very big impact on him. Every holiday I had as a young boy was in a national park. What he was trying to do was to inspire me to protect the world, and show me just how fragile the world is. He also told me about great explorers: Captain Scott walking to the South Pole and Sir Edmund Hillary climbing Mount Everest. Ever since I was six years old, I dreamed of going to the polar regions."
      },
      {
        heading: "2. 北極融冰現況與象徵性長泳動機",
        summary: "七年前初訪北極後，親眼目睹薄冰上的北極熊與大幅退縮的冰河；前兩年內 23% 海冰消失，促使他用長泳「搖醒世界領袖」。",
        text: "Seven years ago, I went to the Arctic for the first time. But I have seen that place change beyond all description. I have seen polar bears walking across very, very thin ice in search of food. I have swum in front of glaciers which have retreated so much. In the two years before my swim, 23 percent of the Arctic sea ice cover just melted away. I wanted to really shake the lapels of world leaders to get them to understand what is happening. So I decided to do this symbolic swim at the top of the world, in a place which should be frozen over, but which now is rapidly unfreezing. The message was very clear: Climate change is for real, and we need to do something about it right now."
      },
      {
        heading: "3. 水溫對比、團隊組建與心理視覺化訓練",
        summary: "將 -1.7°C 放在生活化尺標上比較（原文含一處情緒性粗口已雅化為 f***ing），強調他靠 10 國 29 人團隊與「在腦中游過數百次」的意象訓練備戰。",
        text: "Just to put it in perspective, 27 degrees is the temperature of a normal indoor swimming pool. This morning, the temperature of the English Channel was 18 degrees. The passengers who fell off the Titanic fell into water of just five degrees centigrade. Fresh water freezes at zero. And the water at the North Pole is minus 1.7. It's f***ing freezing. (註：原文粗口已雅化) So I had to assemble an incredible team of 29 people from 10 nations. Some people think that swimming is a very solo sport—it couldn't be further from the truth for me. The most important thing was to train my mind and visualize the swim from beginning to end. I had to taste the salt water in my mouth and hear my coach screaming, \"Go! Don't slow down!\" I literally swam across the North Pole hundreds of times in my mind."
      },
      {
        heading: "4. 五分鐘測試游的劇痛與蘭諾・范恩斯的故事",
        summary: "搭破冰船進行 5 分鐘測試游後，手指細胞結冰膨脹破裂如香腸般腫大、完全無感，想起探險家 Ranulph Fiennes 凍傷自鋸手指而一度陷入絕望，好友 David 出言鼓舞。",
        text: "We hitched a ride on an icebreaker. On day four, we decided to do a quick five-minute test swim in minus 1.7 degrees. I could barely breathe. I was gasping for air, hyperventilating, and within seconds my hands were numb. The paradox is that you're in freezing cold water, but actually you're on fire. When I climbed out, I looked down in sheer shock: my fingers had swollen like sausages. Water freezes and expands, so the cells in my fingers had frozen, expanded, and burst. I was in agony trying to defrost them under a hot shower. This dream was just going out the window. The next morning I was in depression thinking of Sir Ranulph Fiennes, who fell through ice and after three minutes had fingers so badly frostbitten he ended up taking them off with a saw himself. Then my close friend David said: \"I know deep down you are going to make this swim to shake the lapels of world leaders. Have the courage to go in there, because we are going to look after you every moment.\""
      },
      {
        heading: "5. 墨黑深海挑戰成功與三大氣候行動",
        summary: "面對 4,200 公尺深的墨黑海水，逆流完成 1 公里長泳。雖然花了 4 個月才恢復手部知覺，他仍認為完全值得，並提出給全球的三項行動建議。",
        text: "When we arrived at the North Pole, there were open patches of sea everywhere. The doctor strapped on a chest monitor measuring my core body temperature and heart rate. Big chunks of white ice floated in completely black water—4,200 meters deep. I told myself, \"Don't look left, don't look right. Just scuttle forward and go for it.\" After the swim my teammate shouted, \"You did it against the current!\" It took me four months again to feel my hands. But was it worth it? Yes, absolutely it was. What can we do about climate change? First, break this problem down into manageable chunks—every single country has to make cuts. Second, look back at how far we have come: people used to heckle me, yet now even 10-year-old children in the poorest townships of South Africa have a very good grasp of climate change. Most importantly, ask ourselves a fundamental question: \"What type of world do we want to live in, and what decision are we going to make today to ensure that we all live in a sustainable world?\""
      }
    ],
    questions: [
      {
        id: "ted-1",
        q: "How much of the Arctic sea ice cover melted away in the two years before Lewis Pugh's swim?",
        options: ["10 percent", "18 percent", "23 percent", "40 percent"],
        answer: 2,
        explain: "演講原句：\"In the two years before my swim, 23 percent of the Arctic sea ice cover just melted away.\""
      },
      {
        id: "ted-2",
        q: "What was the water temperature at the North Pole during Pugh's swim?",
        options: ["0°C", "5°C", "-1.7°C", "-5°C"],
        answer: 2,
        explain: "對照表：淡水 0°C、鐵達尼號落水處 5°C、英吉利海峽 18°C、室內泳池 27°C、北極海水 -1.7°C。"
      },
      {
        id: "ted-3",
        q: "Why did Lewis Pugh's fingers swell like sausages after the five-minute test swim?",
        options: [
          "He was allergic to salt water.",
          "The water inside his finger cells froze, expanded, and burst the cells.",
          "His chest monitor cut off blood flow.",
          "A polar bear bit his gloves."
        ],
        answer: 1,
        explain: "水結冰時會膨脹（expand），導致手指細胞內的液體結冰膨脹並破裂（burst）。"
      },
      {
        id: "ted-4",
        q: "What does the idiom \"shake the lapels of world leaders\" mean?",
        options: [
          "Help politicians fix their suits.",
          "Forcefully grab world leaders' attention about an urgent crisis.",
          "Invite leaders to go swimming.",
          "Critique fashion designers in London."
        ],
        answer: 1,
        explain: "字面是抓住西裝領口搖晃，比喻強力喚醒世界領袖的警覺，讓他們正視氣候變遷。"
      },
      {
        id: "ted-5",
        q: "What does \"This dream was just going out the window\" mean?",
        options: [
          "His dream was becoming very popular.",
          "His dream was disappearing and seemed impossible to achieve.",
          "He opened his cabin window on the ship.",
          "He decided to travel by airplane instead."
        ],
        answer: 1,
        explain: "go out the window 指計畫或夢想「化為烏有、徹底落空」。"
      },
      {
        id: "ted-6",
        q: "How long did it take Lewis Pugh to feel his hands again after the North Pole swim?",
        options: ["Four days", "Four weeks", "Four months", "Four years"],
        answer: 2,
        explain: "演講結尾原句：\"It took me four months again to feel my hands.\""
      },
      {
        id: "ted-7",
        q: "Who encouraged Lewis Pugh to keep going after his disastrous test swim?",
        options: ["His late father", "Sir Ranulph Fiennes", "His close friend David", "Captain Scott"],
        answer: 2,
        explain: "好友 David（從 18 歲認識他）提醒他這趟長泳的歷史意義並承諾團隊會時刻保護他。"
      },
      {
        id: "ted-8",
        q: "Which of the following is NOT one of Lewis Pugh's three recommended actions on climate change?",
        options: [
          "Break the problem down into manageable chunks.",
          "Look back at how far awareness has come.",
          "Stop all international shipping immediately.",
          "Ask what decisions today ensure a sustainable world."
        ],
        answer: 2,
        explain: "三大行動為拆解小問題（各國減排）、回顧進步建立信心、問自己想留下什麼樣的永續世界。"
      }
    ]
  },

  languageUse: {
    p39: {
      pageRef: "SB p.39",
      title: "Unit 4 Zoom-In: At the Doctor's Office",
      subtitle: "Mick、Nora 與印度裔醫師在飯店研討會期間的就醫對話",
      dialogue: [
        { speaker: "Mick", text: "Good morning. . . . Nora, you don't look so well. Are you OK?" },
        { speaker: "Nora", text: "I woke up with an upset stomach. I think I've come down with some sort of virus . . . or maybe it was something I ate last night.", phrase: "come down with" },
        { speaker: "Mick", text: "You mean, food poisoning? What did you have at the dinner?" },
        { speaker: "Nora", text: "The \"New Orleans Catfish\" special. Ugh . . . I can't even think about it . . ." },
        { speaker: "Mick", text: "Did you get any sleep?" },
        { speaker: "Nora", text: "Not really. I just tossed and turned in bed all night. And when the alarm went off, I realized I hadn't slept a wink.", phrase: "tossed and turned / hadn't slept a wink" },
        { speaker: "Mick", text: "No wonder you look so tired! Look, let's put off your presentation till tomorrow so you can go see a doctor instead, OK?", phrase: "put off" },
        { speaker: "Nora", text: "Oh, I don't think that's necessary. It's probably nothing serious." },
        { speaker: "Mick", text: "Maybe. But better safe than sorry. I'm sure someone at the front desk can help you make an appointment." },
        { speaker: "Doctor", text: "Well, you're definitely running a fever. I think you probably picked up a virus. There's been one going around lately.", phrase: "picked up / going around" },
        { speaker: "Nora", text: "So it wasn't anything I ate?" },
        { speaker: "Doctor", text: "I doubt it. A fever is usually a sign of a virus.", phrase: "I doubt it" },
        { speaker: "Nora", text: "That's a relief. But I wish I hadn't gotten sick on my first trip to New Orleans!" },
        { speaker: "Doctor", text: "No worries. I'll give you something to settle your stomach. This bug usually lasts about twelve hours. So you'll be up and about in no time.", phrase: "up and about in no time" }
      ],
      phrases: [
        { expr: "come down with something", zh: "染上（感冒／病毒等小病）", en: "to become sick with an illness", ex: "I think I've come down with the flu." },
        { expr: "toss and turn all night", zh: "整晚輾轉反側睡不著", en: "to move restlessly in bed unable to sleep", ex: "Because of the stomachache, I tossed and turned all night." },
        { expr: "not sleep a wink", zh: "整晚完全沒合眼", en: "to not sleep at all", ex: "When the alarm went off, I realized I hadn't slept a wink." },
        { expr: "put off", zh: "延期、推遲（後接 N / V-ing）", en: "to postpone or delay something", ex: "Let's put off your presentation till tomorrow." },
        { expr: "pick up (a virus)", zh: "染上、得到（病毒／感冒）", en: "to catch an illness or virus", ex: "I think you probably picked up a virus at the hotel." },
        { expr: "go around", zh: "（疾病）正在流行傳播", en: "to be spreading among many people", ex: "There's been a nasty bug going around lately." },
        { expr: "I doubt it.", zh: "我看不見得／我很懷疑。", en: "I don't think that is true or likely.", ex: "So it wasn't anything I ate? — I doubt it." },
        { expr: "be up and about in no time", zh: "很快就會康復、活蹦亂跳", en: "to recover quickly and be active again", ex: "This bug lasts 12 hours, so you'll be up and about in no time." }
      ],
      extras: [
        { expr: "food poisoning", zh: "食物中毒" },
        { expr: "no wonder", zh: "難怪⋯⋯" },
        { expr: "better safe than sorry", zh: "小心駛得萬年船（有備無患）" },
        { expr: "run a fever", zh: "發燒" },
        { expr: "settle your stomach", zh: "讓胃舒服一點、止吐安胃" },
        { expr: "bug (口語)", zh: "小病毒、腸胃型感冒" }
      ],
      cloze: [
        { q: "I woke up with a sore throat and fever. I think I'm _____ the flu.", options: ["putting off", "coming down with", "going around", "tossing and turning"], answer: 1, explain: "come down with 表示「開始染上（某病）」。" },
        { q: "I worried about the exam so much that I _____ all night and didn't _____.", options: ["picked up / doubt it", "tossed and turned / sleep a wink", "put off / run a fever", "went around / feel a relief"], answer: 1, explain: "toss and turn（輾轉難眠）常搭配 didn't sleep a wink（完全沒睡著）。" },
        { q: "If I broke a tooth with no pain, I'd _____ going to the dentist until I got home.", options: ["put off", "pick up", "come down with", "settle"], answer: 0, explain: "put off + V-ing 表示「延後某件事」。" },
        { q: "Everyone in the office is coughing; a bad virus has been _____ lately.", options: ["going around", "up and about", "no wonder", "sleeping a wink"], answer: 0, explain: "go around 指「病毒在人群間流行」。" },
        { q: "Take this medicine and get some rest—you'll be _____ in no time!", options: ["better safe than sorry", "up and about", "tossing and turning", "coming down with"], answer: 1, explain: "up and about 指康復後恢復活動。" }
      ]
    },
    p51: {
      pageRef: "SB p.51",
      title: "Unit 5 Zoom-In: Preparing for a Monster Storm",
      subtitle: "Jack 與 Sarah 看著暴風雨即時新聞討論是否撤離與打包物資",
      dialogue: [
        { speaker: "Jack", text: "Hey Sarah, look at this breaking news! You know that monster storm in the Midwest?", phrase: "breaking news" },
        { speaker: "Sarah", text: "I just read about it online. They say it's going to hit here late tomorrow or early Wednesday. And it's already raining cats and dogs now!", phrase: "raining cats and dogs" },
        { speaker: "Jack", text: "Yeah. This is like the third huge storm in two months. What is going on with the weather?" },
        { speaker: "Sarah", text: "Who knows? They say it's global warming." },
        { speaker: "Jack", text: "Look at those pictures! Everything's underwater! And the people in boats! And that guy on the roof! What a catastrophe!", phrase: "What a catastrophe!" },
        { speaker: "Sarah", text: "And it's still coming down in buckets there. Man oh man. Is that what's in store for us?", phrase: "coming down in buckets / in store for us" },
        { speaker: "Jack", text: "Let's hope not. But everything's already so wet here from the last two storms. Mud everywhere." },
        { speaker: "Sarah", text: "You know, Jack, this is serious. The weather service said not to take it lightly.", phrase: "not to take it lightly" },
        { speaker: "Jack", text: "They're right. Should we go to your mom's? She's up in the hills." },
        { speaker: "Sarah", text: "We're OK for the time being. We won't know until tomorrow. We've got a tank full of gas, and lots of emergency supplies.", phrase: "for the time being" },
        { speaker: "Jack", text: "OK. What do you say we pack up the car now so we can leave on a moment's notice if necessary tomorrow?", phrase: "on a moment's notice" },
        { speaker: "Sarah", text: "Good idea. Then let's get a good night's sleep!" }
      ],
      phrases: [
        { expr: "breaking news", zh: "突發即時新聞", en: "important news happening right now", ex: "Hey, look at this breaking news about the storm!" },
        { expr: "raining cats and dogs / coming down in buckets", zh: "傾盆大雨、下超大雨", en: "raining very heavily (two idioms with the same meaning!)", ex: "Bring an umbrella—it's raining cats and dogs outside." },
        { expr: "What a catastrophe!", zh: "真是一場大災難！", en: "expressing shock at a terrible disaster", ex: "Everything's underwater! What a catastrophe!" },
        { expr: "be in store for (someone)", zh: "即將降臨在⋯⋯身上", en: "about to happen to someone in the future", ex: "Is that terrible flood what's in store for us?" },
        { expr: "not take (something) lightly", zh: "不可掉以輕心、務必嚴肅看待", en: "to treat something seriously, not casually", ex: "The weather service said not to take the warning lightly." },
        { expr: "for the time being", zh: "暫時、目前為止", en: "for right now, though it may change later", ex: "We're OK for the time being; let's wait till morning." },
        { expr: "on a moment's notice", zh: "一有通知就立刻（隨時出發）", en: "immediately, with very little warning", ex: "Pack the car so we can leave on a moment's notice." }
      ],
      cloze: [
        { q: "Look at the TV—there's _____ about an earthquake on the coast happening right now.", options: ["a catastrophe", "breaking news", "for the time being", "on a moment's notice"], answer: 1, explain: "happening right now 對應 breaking news（突發即時新聞）。" },
        { q: "Which TWO idioms both mean \"raining really hard\"?", options: [
          "in store for us / for the time being",
          "raining cats and dogs / coming down in buckets",
          "take it lightly / on a moment's notice",
          "breaking news / What a catastrophe"
        ], answer: 1, explain: "SB p.51 Ex. B 第 2 題原題：raining cats and dogs 與 coming down in buckets 都指傾盆大雨。" },
        { q: "The typhoon warning is serious; please do NOT _____.", options: ["take it lightly", "leave on a moment's notice", "come down with it", "sleep a wink"], answer: 0, explain: "not take it lightly = 不可掉以輕心。" },
        { q: "We are safe _____, but we should keep emergency supplies ready in case the river rises tonight.", options: ["on a moment's notice", "in store for us", "for the time being", "in buckets"], answer: 2, explain: "for the time being = 目前／暫時。" },
        { q: "Pack your bags now so our family can evacuate _____.", options: ["for the time being", "on a moment's notice", "cats and dogs", "in store"], answer: 1, explain: "on a moment's notice = 一有通知立刻出發。" }
      ]
    },
    socialLanguage: [
      { unit: "U3 p.29", situation: "引述大眾評價", expr: "They say... / I've heard..." },
      { unit: "U3 p.31", situation: "恍然大悟對方好點子", expr: "Duh! Why didn't I think of that?" },
      { unit: "U4 p.41", situation: "答應對方的建議", expr: "Will do. / I will." },
      { unit: "U4 p.43", situation: "懊悔自己的粗心", expr: "I could kick myself!" },
      { unit: "U4 p.43", situation: "安慰後悔失誤的人", expr: "That could happen to anyone. / It's not the end of the world. / Don't be so hard on yourself. / These things happen." },
      { unit: "U5 p.53", situation: "請對方稍等一下", expr: "Just a second. / One minute. / Hold on a sec." },
      { unit: "U5 p.53", situation: "感謝提醒", expr: "Thanks for the heads-up." },
      { unit: "U5 p.55", situation: "開啟近期新聞話題", expr: "You know that [earthquake] in [Albania]?" },
      { unit: "U5 p.55", situation: "不敢置信 / 回應不幸", expr: "You're kidding. — I wish I were. / How awful! / What a relief!" }
    ]
  },

  miniDiscussion: {
    u4u5qa: [
      {
        id: "qa-u4-1", unit: "U4",
        question: "Which medical procedures scare you the most, and why?",
        keywords: ["surgery", "blood test", "shot", "dental examination", "terrifies me"],
        pattern: "To be honest, ___ terrifies me because ___.",
        sample: "To be honest, surgery terrifies me the most because the idea of being put to sleep and cut open makes me very anxious. On the other hand, a routine eye test or medical checkup doesn't scare me at all."
      },
      {
        id: "qa-u4-2", unit: "U4",
        question: "If you came down with a bad illness or broke a tooth while traveling abroad, would you see a doctor there or wait until you got home?",
        keywords: ["come down with", "put off", "better safe than sorry", "running a fever"],
        pattern: "If I ___, I would ___ rather than put off seeing a doctor.",
        sample: "If I were running a high fever or in severe pain, I would definitely see a doctor locally—better safe than sorry! However, if I broke a tooth with no pain, I might put off seeing a dentist until I got back home."
      },
      {
        id: "qa-u4-3", unit: "U4",
        question: "Have you ever been too sick to go to class or work? Tell a story using the past perfect.",
        keywords: ["nauseous", "tossed and turned", "hadn't slept a wink", "had already + p.p."],
        pattern: "When I woke up, I realized I had already ___.",
        sample: "Yes. Last winter I woke up with a terrible sore throat and felt really dizzy. By the time my mom checked on me, I had already tossed and turned all night and hadn't slept a wink. So I had to text my teacher to explain why I couldn't come to class."
      },
      {
        id: "qa-u4-4", unit: "U4",
        question: "Tell us about one health or lifestyle regret using 'wish + past perfect'.",
        keywords: ["I could kick myself", "wish I had / hadn't", "checkup", "out of shape"],
        pattern: "I wish I had (not) ___, because now ___.",
        sample: "I wish I hadn't stayed up so late scrolling on my phone during midterm week. I ended up catching a bad cold and feeling short of breath during my presentation. I could kick myself, and now I hope I can keep a better sleep schedule."
      },
      {
        id: "qa-u4-5", unit: "U4",
        question: "What is the difference between 'wish' and 'hope'? Give one sentence with each about your health.",
        keywords: ["regret", "optimism", "simple past", "present tense"],
        pattern: "I wish I felt/had ___, and I hope I will ___.",
        sample: "'Wish' expresses a regret or impossible desire, while 'hope' expresses optimism for something possible. For example: I wish I didn't have a headache right now, and I hope I feel completely recovered before the exam."
      },
      {
        id: "qa-u4-6", unit: "U4",
        question: "When you have a bad cold or headache, do you prefer a conventional, alternative, complementary, or integrative approach?",
        keywords: ["over-the-counter", "remedy", "complementary", "side effects", "keep the doctor informed"],
        pattern: "I usually take a ___ approach because ___.",
        sample: "I usually take a complementary approach. For a bad cold, I take over-the-counter medication recommended by a doctor, and at the same time I drink hot ginger tea and get extra rest. I think open communication with doctors keeps this approach safe."
      },
      {
        id: "qa-u4-7", unit: "U4",
        question: "Why should patients always check medication labels and tell doctors about herbal supplements they take?",
        keywords: ["dosage", "warnings", "side effects", "dizziness", "stop working"],
        pattern: "It is essential to check ___ because ___.",
        sample: "Checking the dosage, warnings, and side effects helps prevent accidents like driving after taking an antihistamine that causes dizziness. Also, some herbs and supplements can cause conventional prescription drugs to stop working."
      },
      {
        id: "qa-u5-1", unit: "U5",
        question: "Compare natural disasters and human-made disasters. Which do you think are harder to cope with?",
        keywords: ["earthquake", "typhoon", "oil spill", "explosion", "bridge collapse"],
        pattern: "While ___ are natural disasters, ___ are often caused by humans.",
        sample: "Natural disasters like earthquakes and volcanic eruptions can't be prevented, so they are frightening and unpredictable. Human-made disasters like oil spills or explosions are terrible too, especially because they could have been avoided with better safety."
      },
      {
        id: "qa-u5-2", unit: "U5",
        question: "What five essential items should everyone keep in an emergency kit in Taiwan, and why?",
        keywords: ["flashlight", "hand-cranked radio", "non-perishable food", "first-aid kit", "power outage"],
        pattern: "We need ___ in case of a ___.",
        sample: "Living in Taiwan with frequent earthquakes and typhoons, we should keep bottled water, non-perishable food, a flashlight with extra batteries, a hand-cranked radio, and a first-aid kit in case of a power outage or evacuation."
      },
      {
        id: "qa-u5-3", unit: "U5",
        question: "If a weather service warned of a monster typhoon, what would you tell your family using indirect speech?",
        keywords: ["take it lightly", "on a moment's notice", "shelter", "evacuate"],
        pattern: "I would tell my family to ___ and not to ___.",
        sample: "I would tell my family not to take the warning lightly. I'd say to charge our phones, store clean water, and pack a bag so we could evacuate to a shelter on a moment's notice if flooding occurred."
      },
      {
        id: "qa-u5-4", unit: "U5",
        question: "Explain the difference between an epidemic and a pandemic, and name one example of each.",
        keywords: ["local / regional", "worldwide", "contagious", "Ebola", "COVID-19"],
        pattern: "An epidemic is limited to ___, whereas a pandemic spreads ___.",
        sample: "An epidemic is a disease outbreak limited to a local area or region, such as the West African Ebola epidemic. A pandemic spreads across countries all over the world, like influenza or COVID-19."
      },
      {
        id: "qa-u5-5", unit: "U5",
        question: "Before effective vaccines or treatments exist, which public health measures help limit contagious diseases?",
        keywords: ["handwashing", "face masks", "quarantine", "social distancing"],
        pattern: "Public health measures such as ___ can effectively limit ___.",
        sample: "Simple measures used for centuries—careful and frequent handwashing, wearing face masks, quarantining sick people away from others, and practicing social distancing—can significantly slow the spread of contagious diseases."
      },
      {
        id: "qa-u5-6", unit: "U5",
        question: "How is a personalised cancer vaccine (from BBC 6 Minute English) different from a smallpox vaccine?",
        keywords: ["prevent", "treat", "eradicate", "prime the immune system", "mutations"],
        pattern: "Unlike traditional vaccines that ___, cancer vaccines aim to ___.",
        sample: "The smallpox vaccine prevented infection and eventually eradicated the disease worldwide in 1980. In contrast, the new personalised mRNA cancer vaccine treats patients after tumour removal by sequencing mutations and priming the immune system to destroy remaining cancer cells."
      },
      {
        id: "qa-u5-7", unit: "U5 / TED",
        question: "What inspired you most about Lewis Pugh's North Pole swim, and what can young people do about climate change?",
        keywords: ["shake the lapels", "manageable chunks", "make cuts", "sustainable"],
        pattern: "I think Lewis Pugh showed us that ___.",
        sample: "I was inspired by his courage to swim in -1.7°C water just to shake the lapels of world leaders. Following his advice, young people can break climate change into manageable chunks—cutting waste, saving energy, and making sustainable choices every day."
      }
    ],
    u3TeacherOriginal: [
      "Do you think your health is in a superb (a) 極棒的 condition? What do you do to keep it? If not, what should you do to improve it?",
      "Has there been any news dominating (a) 支配的 the social media these days?",
      "Which genres do you like, a novel, a biography, a fantasy or a science fiction (n) 虛構小說?",
      "When was the last time you had issues (n) 問題 with your friends/family? vs. There's an article on marine life in the latest/next issue (n) 報刊的期.",
      "It's difficult to account (v) for 解釋 the recent increase in violent crime. vs. Do males account (v) for 組成 the vast majority of gadget lovers?",
      "Do most of your teachers use visual (a) 視覺的 aids (n) 輔助 to get the main point across in class?",
      "Can turning off your phone notifications help eliminate distractions (n) 分心 while studying?",
      "Do you prefer teaching methods that actively involve (v) 使參與 students in learning?",
      "Do you object (v) to 反對 the label \"strawberry generation\"?",
      "Which section do you skim (v) 瀏覽 first when you read the news?",
      "What's the most recent criticism (n) 批評 you've gotten, and how did you respond?",
      "What can you do to obtain a sense of satisfaction 滿足感?",
      "Would you like to try an exquisite (a) 精緻的 dinner at the Michelin-starred restaurant?",
      "Have you ever looked up any information in the periodicals (n) 期刊?",
      "Are you able to cope with 應付 a part-time job and school studies at the same time?",
      "Are you doing anything to preserve (v) 維護 the planet for future generations?",
      "Have you ever bought anything on impulse 衝動 and then regretted it?",
      "How can people explore their spiritual (a) 精神的 dimension (n) 層面?",
      "Does the supermarket offer a wide array (n) of 大量 fresh fruits and vegetables?",
      "Are there any indications (n) 顯示 that the economy is on an upswing?",
      "What can you do to help offset (v) 彌補 your carbon footprint?",
      "Many local residents oppose (v) 反對 the new factory project. vs. Many local residents are opposed (a) to the new factory project."
    ]
  },

  listening: {
    guide: [
      { page: "SB p.32", topic: "閱讀形式偏好與缺點", tips: "留意四位講者（Edgar / Coumba / Seth / Marcela）喜歡的格式（有聲書／平板／紙本／新聞）與他們提到紙本書或平裝書的缺點（太重、佔空間、通勤不便）。" },
      { page: "SB p.41", topic: "就醫對話 × 過去完成式", tips: "聽出哪個動作「先發生」（had + p.p.），例如先服藥才看診、整晚沒睡才起床、站起來太快才跌倒。" },
      { page: "SB p.44–45", topic: "醫師問診與處方標示", tips: "三大聽力考點：Dosage（劑量與飯前飯後）、Warnings（開車警告）、Side effects（頭暈 dizziness、噁心 nausea）。" },
      { page: "SB p.54", topic: "7 則災害新聞推論", tips: "從關鍵字判斷災害：no rain（drought）、corn/vegetable crops damaged（flood）、mud and stones down mountain（landslide）、go to basements（tornado）。" },
      { page: "SB p.58", topic: "防災廣播與間接引語", tips: "注意數字與否定陷阱！例如冰箱要調到 very cold 且不要亂開（NOT turn off），留意要準備的物資清單與避難所公告管道。" }
    ],
    drills: [
      {
        id: "lis-1",
        script: "I'm a big commuter, so traditional hardcovers are just too heavy in my backpack. That's why I switched over to audiobooks—I love listening to someone read to me on the train.",
        q: "Why does the speaker prefer audiobooks?",
        options: ["They are cheaper than websites.", "Print hardcovers are too heavy to carry while commuting.", "He never rides the train.", "Audiobooks have better pictures."],
        answer: 1,
        explain: "講者通勤背精裝書太重，因此改聽有聲書。"
      },
      {
        id: "lis-2",
        script: "Nurse: Have you taken any medication before coming to see Dr. Lin today? Patient: Yes, I took two painkillers an hour ago, and I also drank some ginger tea.",
        q: "What had the patient already done before seeing the doctor?",
        options: ["He had had surgery.", "He had taken painkillers and drunk ginger tea.", "He had bought eye drops.", "He had canceled the appointment."],
        answer: 1,
        explain: "看診前已經吃過兩顆止痛藥並喝了薑茶。"
      },
      {
        id: "lis-3",
        script: "Take one tablet in the morning after a meal. Warning: this antihistamine may cause dizziness or drowsiness, so do not operate heavy machinery or drive a car.",
        q: "What should the patient AVOID doing after taking this medicine?",
        options: ["Eating breakfast", "Drinking water", "Driving a car", "Going to sleep"],
        answer: 2,
        explain: "藥物警告明確提醒：do not drive a car。"
      },
      {
        id: "lis-4",
        script: "Breaking news from the coastal highway: after three days of nonstop rain, mud and large stones began sliding down the mountain, blocking both lanes.",
        q: "Which disaster is the reporter describing?",
        options: ["A drought", "A volcanic eruption", "A landslide", "A power outage"],
        answer: 2,
        explain: "泥土與石頭從山坡滑落（mud and large stones sliding down the mountain）指土石流／山崩（landslide）。"
      },
      {
        id: "lis-5",
        script: "This is an emergency announcement. A powerful storm is approaching. Please turn your refrigerators to the coldest setting and keep the doors closed in case of a power outage. Do not turn them off.",
        q: "What did the announcer say to do with refrigerators?",
        options: ["Turn them off immediately.", "Move them outside.", "Set them to the coldest temperature and keep them closed.", "Leave the doors open."],
        answer: 2,
        explain: "對應 SB p.58 經典陷阱題：調到最冷且不要打開，而非關掉。"
      },
      {
        id: "lis-6",
        script: "Man: You look exhausted. Did you sleep well? Woman: Not a wink. I tossed and turned all night because of this terrible earache.",
        q: "How did the woman sleep last night?",
        options: ["She slept very deeply.", "She did not sleep at all.", "She woke up only once.", "She took a long nap."],
        answer: 1,
        explain: "Not a wink（完全沒睡著）+ tossed and turned all night。"
      },
      {
        id: "lis-7",
        script: "If you miss your X-ray appointment today, don't be so hard on yourself. It could happen to anyone. Just call the clinic and reschedule.",
        q: "What is the speaker's attitude toward the listener?",
        options: ["Angry and impatient", "Reassuring and supportive", "Confused and scared", "Cold and indifferent"],
        answer: 1,
        explain: "Don't be so hard on yourself 與 It could happen to anyone 都是安慰鼓勵語氣。"
      },
      {
        id: "lis-8",
        script: "Officials report that it hasn't rained in this farming region for over five months. Local reservoirs are nearly empty and crops are drying up.",
        q: "What natural disaster is occurring?",
        options: ["A flood", "A hurricane", "A drought", "A tsunami"],
        answer: 2,
        explain: "超過五個月沒下雨、水庫見底即為乾旱（drought）。"
      },
      {
        id: "lis-9",
        script: "Unlike the smallpox vaccine that prevents infection, this experimental RNA vaccine is designed to prime the immune system after a tumour has already been removed.",
        q: "When is this experimental RNA vaccine given to patients?",
        options: ["During early childhood", "Before they ever get cancer", "After a tumour has been removed", "Instead of checking their DNA"],
        answer: 2,
        explain: "BBC 核心考點：用於切除腫瘤之後（after a tumour has been removed）。"
      },
      {
        id: "lis-10",
        script: "At the North Pole, I put on my goggles and jumped into minus 1.7 degree water. Within seconds, my hands went completely numb and I started hyperventilating.",
        q: "What happened to the speaker right after entering the water?",
        options: ["He swam calmly for an hour.", "His hands went numb and he breathed rapidly.", "He fell asleep on the ice.", "His goggles immediately melted."],
        answer: 1,
        explain: "雙手在幾秒內麻木（went numb）並開始過度換氣（hyperventilating）。"
      }
    ]
  },

  mockExams: {
    versionA: {
      id: "A",
      title: "段考模擬 A 卷（25 題）",
      subtitle: "對標正式段考範圍：單字 7 ＋ 文法 7 ＋ 慣用語 4 ＋ 閱讀 4 ＋ 聽力 3",
      questions: [
        // Part 1: Vocabulary (7)
        { part: "Vocabulary", q: "Turning off phone notifications helps eliminate _____ while studying from digital sources.", options: ["distractions", "complications", "dimensions", "periodicals"], answer: 0, explain: "eliminate distractions = 排除干擾／分心事物（U3 DOCX + SB p.34）。" },
        { part: "Vocabulary", q: "Women currently _____ 60 percent of the students in our medical program.", options: ["skim", "account for", "object to", "defrost"], answer: 1, explain: "account for 雙義之一為「佔⋯⋯比例／組成」。" },
        { part: "Vocabulary", q: "The doctor gave me a _____ for stronger antibiotics that I couldn't buy over the counter.", options: ["prescription", "supplement", "dosage", "bruise"], answer: 0, explain: "prescription 指醫師開立的處方箋／處方藥。" },
        { part: "Vocabulary", q: "Because of the storm, we packed bottled water and _____ food like canned beans and crackers.", options: ["contagious", "fragile", "non-perishable", "swollen"], answer: 2, explain: "non-perishable food = 不需冷藏、不易腐壞的食物。" },
        { part: "Vocabulary", q: "Smallpox was completely _____ worldwide in 1980 thanks to vaccination.", options: ["afflicted", "eradicated", "heckled", "retreated"], answer: 1, explain: "eradicated = 徹底根除、消滅（SB p.56）。" },
        { part: "Vocabulary", q: "Lewis Pugh swam across the North Pole to _____ of world leaders about melting sea ice.", options: ["shake the lapels", "put on impulse", "come down with", "account for"], answer: 0, explain: "shake the lapels of world leaders = 搖醒世界領袖的警覺。" },
        { part: "Vocabulary", q: "There have been several _____ in cancer research before scientists finally saw this breakthrough.", options: ["ice packs", "false dawns", "cliff-hangers", "droughts"], answer: 1, explain: "false dawn = 假曙光／看似有希望其實空歡喜（BBC 6 Minute English）。" },
        // Part 2: Grammar (7)
        { part: "Grammar", q: "Could you tell me _____?", options: ["where is the nearest shelter", "where the nearest shelter is", "where does the shelter be", "if is the shelter open"], answer: 1, explain: "SB p.30 間接問句須用直述句語序，主詞 the nearest shelter 在動詞 is 前。" },
        { part: "Grammar", q: "A: Do you think the new vaccine will be ready soon?  B: _____.", options: ["I don't hope so.", "I don't guess so.", "I hope not.", "I hope so."], answer: 3, explain: "肯定簡答用 I hope so.；否定才用 I hope not.。" },
        { part: "Grammar", q: "By the time the ambulance arrived, the hiker _____ from the cold for two hours.", options: ["suffered", "has suffered", "had suffered", "suffers"], answer: 2, explain: "SB p.40：by the time + 過去簡單式，另一子句用過去完成式 had suffered。" },
        { part: "Grammar", q: "I missed my blood test yesterday. I wish I _____ a reminder on my phone!", options: ["set", "had set", "would set", "have set"], answer: 1, explain: "SB p.42：對過去（yesterday）的遺憾須用 wish + had + p.p.。" },
        { part: "Grammar", q: "Everyone _____ the future will be healthier and more sustainable.", options: ["wishes", "hopes", "wished", "had hoped"], answer: 1, explain: "表達對未來的樂觀期待，且後方用 will be，應選 hopes。" },
        { part: "Grammar", q: "The fire chief warned the residents _____ back into the burning building.", options: ["to not go", "not to go", "don't go", "not going"], answer: 1, explain: "SB p.52：否定祈使句轉述固定為 not to + V。" },
        { part: "Grammar", q: "No one _____ us that the landslide had blocked the mountain road.", options: ["said", "told", "saying", "spoke"], answer: 1, explain: "SB p.54：後方有聽者受詞 us，必須使用 told。" },
        // Part 3: Language Use (4)
        { part: "Language Use", q: "I've been coughing all day. I think I've _____ a bad virus.", options: ["come down with", "put off", "switched over to", "objected to"], answer: 0, explain: "come down with = 染上（感冒／病毒）。" },
        { part: "Language Use", q: "You look exhausted! — Yeah, I didn't _____ because of this toothache.", options: ["run a fever", "sleep a wink", "take it lightly", "be in store"], answer: 1, explain: "not sleep a wink = 整晚完全沒睡。" },
        { part: "Language Use", q: "The weather service warned citizens not to _____ the typhoon _____.", options: ["take / lightly", "put / off", "pick / up", "be / in store"], answer: 0, explain: "not take ... lightly = 不可掉以輕心。" },
        { part: "Language Use", q: "We're safe _____, but our emergency bags are packed near the door.", options: ["in buckets", "on a moment's notice", "for the time being", "no wonder"], answer: 2, explain: "for the time being = 暫時、目前。" },
        // Part 4: Reading (4)
        { part: "Reading", q: "[SB p.46] A patient takes chemotherapy AND gets massage therapy to reduce nausea. This is a _____ approach.", options: ["conventional", "alternative", "complementary", "negligent"], answer: 2, explain: "西醫為主並搭配按摩緩解副作用，屬於 complementary 互補療法。" },
        { part: "Reading", q: "[SB p.56] What is the main difference between an epidemic and a pandemic?", options: [
          "Epidemics are caused by bacteria; pandemics by injury.",
          "Epidemics stay local or regional, while pandemics spread worldwide.",
          "Pandemics only affect children under ten.",
          "Epidemics can never be prevented by vaccines."
        ], answer: 1, explain: "SB p.56：epidemic 為局部或區域流行；pandemic 為全球大流行。" },
        { part: "Reading", q: "[BBC ep-261105] In the interview, \"prime the immune system\" means to _____.", options: [
          "shut down the immune system before surgery",
          "get the immune system ready to recognize cancer cells",
          "replace the immune system with antibiotics",
          "test the vaccine only on animals"
        ], answer: 1, explain: "prime = 使準備就緒，讓免疫系統辨識並對抗癌細胞。" },
        { part: "Reading", q: "[TED] Why did Lewis Pugh say \"swimming is not a solo sport\"?", options: [
          "He swam holding hands with polar bears.",
          "He relied on a team of 29 people from 10 nations to prepare and protect him.",
          "There were hundreds of swimmers racing him.",
          "Rules required two people in the water."
        ], answer: 1, explain: "他集結了來自十國共二十九人的支援團隊才能完成北極長泳。" },
        // Part 5: Listening (3)
        { part: "Listening", script: "The newspaper warned people not to touch any electrical wires lying on the road after the hurricane.", q: "What did the newspaper warn people NOT to do?", options: ["Turn on the TV", "Touch downed electrical wires", "Buy extra water", "Go to a shelter"], answer: 1, explain: "勿碰觸道路上的電線（electrical wires）。" },
        { part: "Listening", script: "Take this medicine twice daily with food. Possible side effects include mild nausea and dizziness.", q: "What is one possible side effect mentioned?", options: ["A broken tooth", "Mild dizziness", "A swollen ankle", "High fever"], answer: 1, explain: "副作用提到輕微噁心（mild nausea）與頭暈（dizziness）。" },
        { part: "Listening", script: "According to the WHO, lung cancer is the most common form of cancer worldwide, with an estimated 2.4 million cases in 2024.", q: "Which cancer is the most common worldwide according to the audio?", options: ["Skin cancer", "Stomach cancer", "Lung cancer", "Liver cancer"], answer: 2, explain: "WHO 資料顯示全球最常見癌症為肺癌（lung cancer）。" }
      ]
    },
    versionB: {
      id: "B",
      title: "段考模擬 B 卷（25 題）",
      subtitle: "與 A 卷考點完全對稱，但全面更換題幹與選項，杜絕死背答案！",
      questions: [
        // Part 1: Vocabulary (7)
        { part: "Vocabulary", q: "Many local residents are strongly _____ to building a new chemical factory near the river.", options: ["opposed", "immune", "numb", "symbolic"], answer: 0, explain: "be opposed to = 反對（U3 DOCX：oppose + N vs. be opposed to + N）。" },
        { part: "Vocabulary", q: "When I don't have much time, I just _____ the headlines to get the main news.", options: ["skim", "offset", "preserve", "burst"], answer: 0, explain: "skim = 瀏覽、略讀。" },
        { part: "Vocabulary", q: "Before buying cold medicine, always check the label for the correct _____.", options: ["dosage", "mutation", "outbreak", "famine"], answer: 0, explain: "dosage = 藥品劑量／用法用量（SB p.44）。" },
        { part: "Vocabulary", q: "After the earthquake caused a city-wide _____, residents used flashlights and candles.", options: ["power outage", "eye test", "side effect", "biography"], answer: 0, explain: "power outage = 停電（SB p.58）。" },
        { part: "Vocabulary", q: "Measles can lead to life-threatening _____, though routine vaccines prevent most cases.", options: ["complications", "paperbacks", "glaciers", "periodicals"], answer: 0, explain: "complications = 併發症（SB p.56）。" },
        { part: "Vocabulary", q: "He wants us to break climate change down into _____ so every country can take action.", options: ["manageable chunks", "false dawns", "visual aids", "best-sellers"], answer: 0, explain: "manageable chunks = 可處理的小部分（TED 結論一）。" },
        { part: "Vocabulary", q: "Scientists say this new mRNA technology is finally starting to reach its _____.", options: ["promise", "agony", "paradox", "trash"], answer: 0, explain: "reach its promise = 發揮正向潛力（BBC 6 Minute English）。" },
        // Part 2: Grammar (7)
        { part: "Grammar", q: "I wonder _____ next month's issue of the magazine comes out.", options: ["when does", "when", "whether does", "what is"], answer: 1, explain: "SB p.30：陳述句中的間接問句不加助動詞 does，且句尾用句點。" },
        { part: "Grammar", q: "A: Has she finished reading that thriller yet?  B: _____.", options: ["I guess not.", "I don't guess so.", "I don't hope so.", "I guess don't."], answer: 0, explain: "SB p.28：guess 否定簡答為 I guess not.，不可用 don't guess so。" },
        { part: "Grammar", q: "My back started to hurt right after I _____ lifting those heavy boxes.", options: ["finish", "have finished", "had finished", "am finishing"], answer: 2, explain: "SB p.40：先完成搬箱子（had finished），之後背部才開始痛。" },
        { part: "Grammar", q: "I feel awful today. I wish I _____ such a bad cold!", options: ["don't have", "didn't have", "won't have", "haven't had"], answer: 1, explain: "SB p.42：對「現在」狀態的遺憾，使用過去簡單式 didn't have。" },
        { part: "Grammar", q: "Our teacher _____ that all students stay safe during the typhoon.", options: ["wishes", "hopes", "wishing", "would wish"], answer: 1, explain: "表達希望學生保持安全，且用原形動詞 stay（樂觀期待），應選 hopes。" },
        { part: "Grammar", q: "The announcer said _____ the windows before the hurricane arrived.", options: ["to close", "closing", "closed", "close"], answer: 0, explain: "SB p.52：肯定祈使句轉述用 to + V。" },
        { part: "Grammar", q: "They say on the news that the storm _____ to hit the coast tonight.", options: ["was expected", "is expected", "had expected", "would expect"], answer: 1, explain: "SB p.54：轉述動詞為現在式 say，子句動詞不後移，維持 is expected。" },
        // Part 3: Language Use (4)
        { part: "Language Use", q: "The doctor thinks a nasty stomach bug has been _____ the hotel lately.", options: ["going around", "putting off", "breaking up", "switching over"], answer: 0, explain: "go around = 疾病正在流行。" },
        { part: "Language Use", q: "Rest well and drink water—you'll be _____ in no time!", options: ["up and about", "tossing and turning", "not big on", "in store"], answer: 0, explain: "up and about in no time = 很快就會康復。" },
        { part: "Language Use", q: "Look at the street—it's _____ outside! Don't drive unless necessary.", options: ["coming down in buckets", "going out the window", "hitching a ride", "hard to follow"], answer: 0, explain: "coming down in buckets = 傾盆大雨。" },
        { part: "Language Use", q: "We packed the car tonight so we can evacuate _____ if the flood worsens.", options: ["for the time being", "on a moment's notice", "no wonder", "on impulse"], answer: 1, explain: "on a moment's notice = 一有通知立刻出發。" },
        // Part 4: Reading (4)
        { part: "Reading", q: "[SB p.46] Instead of taking prescribed cold pills, Ned drank orange juice and chicken soup. This is an _____ approach.", options: ["alternative", "integrative", "complementary", "conventional"], answer: 0, explain: "完全「取代」西醫藥物改用自然療法，屬於 alternative。" },
        { part: "Reading", q: "[SB p.56] What is the origin of the word \"vaccination\"?", options: [
          "From a Greek word meaning fever.",
          "From the Latin word vacca, meaning cow.",
          "From the scientist Edward Jenner's hometown.",
          "From an ancient Egyptian text about measles."
        ], answer: 1, explain: "SB p.56：詹納使用牛痘接種，vaccination 來自拉丁文 vacca（牛）。" },
        { part: "Reading", q: "[BBC ep-261105] Why do scientists sequence a patient's tumour DNA?", options: [
          "To find out how cancer cells differ from normal cells and build a personalised vaccine.",
          "To prove that skin cancer is more common than lung cancer.",
          "To avoid doing any clinical trials.",
          "To make chemotherapy more painful."
        ], answer: 0, explain: "定序癌細胞 DNA 以找出突變差異，打造個人化 mRNA 疫苗。" },
        { part: "Reading", q: "[TED] What happened to explorer Sir Ranulph Fiennes after just three minutes in Arctic water?", options: [
          "He swam one kilometer effortlessly.",
          "His hands were so frostbitten he eventually removed damaged fingers himself.",
          "He became a champion indoor swimmer.",
          "His core temperature rose to 40°C."
        ], answer: 1, explain: "探險家 Fiennes 落水三分鐘嚴重凍傷，最後在工具棚自己鋸掉無法挽救的手指。" },
        // Part 5: Listening (3)
        { part: "Listening", script: "By the time Sarah reached the bus stop, the last bus had already left, so she had to walk home in the rain.", q: "What happened FIRST?", options: ["Sarah reached the bus stop.", "The last bus left.", "Sarah walked inside her house.", "The rain stopped."], answer: 1, explain: "had already left 為過去完成式，公車先開走，Sarah 才抵達。" },
        { part: "Listening", script: "Remember to pack a hand-cranked radio so you can listen to emergency updates even when the batteries are dead.", q: "Why does the speaker recommend a hand-cranked radio?", options: ["It plays music louder.", "It works even without battery power.", "It charges laptops automatically.", "It prevents flooding."], answer: 1, explain: "電池沒電時手搖收音機仍能運作接收緊急資訊。" },
        { part: "Listening", script: "Even the 10-year-old children in the poorest townships of South Africa now have a very good grasp of climate change.", q: "What point is the speaker making?", options: [
          "Climate awareness has come a long way around the world.",
          "Only rich countries care about the Arctic.",
          "Children shouldn't study science.",
          "People are still heckling him everywhere."
        ], answer: 0, explain: "說明全球對氣候變遷的認知已有顯著進步（look back at how far we've come）。" }
      ]
    }
  }
};
