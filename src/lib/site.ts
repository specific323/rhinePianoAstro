export const site = {
  nameZh: "萊茵古典鋼琴工作室",
  nameEn: "Rhine Classical Music Studio",
  short: "萊茵",
  tagline: "陪伴孩子，在琴聲裡長大",
  taglineEn: "Where stillness meets sound.",
  address: {
    line1: "324 桃園市平鎮區",
    line2: "廣達里廣成街 3 號二樓",
    full: "324桃園市平鎮區廣達里廣成街3號二樓",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=324%E6%A1%83%E5%9C%92%E5%B8%82%E5%B9%B3%E9%8E%AE%E5%8D%80%E5%BB%A3%E9%81%94%E9%87%8C%E5%BB%A3%E6%88%90%E8%A1%973%E8%99%9F%E4%BA%8C%E6%A8%93",
    embedUrl: "https://maps.google.com/maps?q=324桃園市平鎮區廣達里廣成街3號二樓&output=embed&hl=zh-TW&z=17",
  },
  phone: "0975 060 752",
  email: "gggnnneee@icloud.com",
  hours: [
    ["週一 — 週五", "13:00 — 20:00"],
    ["週六", "09:00 — 19:00"],
    ["週日", "15:00 — 20:00"],
  ] as const,
};

export const nav = [
  { href: "/", label: "首頁", en: "HOME", op: "I" },
  { href: "/about", label: "關於我們", en: "ABOUT", op: "II" },
  { href: "/teachers", label: "師資", en: "FACULTY", op: "III" },
  { href: "/courses", label: "課程", en: "CURRICULUM", op: "IV" },
  { href: "/recital", label: "音樂會", en: "RECITAL", op: "V" },
  { href: "/contact", label: "聯絡", en: "CONTACT", op: "VI" },
] as const;

export const teachers = [
  {
    nameZh: "恩藝老師",
    nameEn: "CHI, En-Yi",
    title: "創辦教師",
    founder: true,
    degree: "輔仁大學音樂研究所 · 主修鋼琴演奏",
    bio: "自幼學習鋼琴、師承多位國內外名師。長年於桃園地區於鋼琴以及音樂藝術教育深耕，教學風格細膩且多元，不求速成但求穩定且紮實的音樂涵養與演奏技能，重視每位孩子的個別差異。",
    quote: "我教的不只是技巧，是陪孩子慢慢認識自己。",
    motif: "hands" as const,
    photo: "/images/teachers/chi-en-yi.webp",
    photoAlt: "恩藝老師與學生於發表會合照",
    objectPosition: "center",
  },
  {
    nameZh: "芊懿老師",
    nameEn: "CHIEN-YI",
    title: "鋼琴・聲樂教師",
    founder: false,
    degree: "國立台北藝術大學 · 鋼琴 · 聲樂",
    bio: "自新明國中音樂班、中壢高中音樂班，一路走到國立台北藝術大學，從小浸潤於專業音樂教育，累積豐富的比賽與演出舞台經驗。鋼琴與聲樂並重，是工作室培育出的傑出學生之一。教學風格清新溫柔，善於鼓勵，擅長透過遊戲與歌唱，讓孩子在輕鬆中自然地愛上音樂。",
    quote: "每個孩子都值得被鼓勵，在音樂裡找到屬於自己的自信。",
    motif: "score" as const,
    photo: "/images/teachers/chien-yi.webp",
    photoAlt: "芊懿老師",
    objectPosition: "right",
  },
] as const;

export type TeacherMotif = (typeof teachers)[number]["motif"];

export const courses = [
  {
    no: "01",
    titleZh: "古典鋼琴教學",
    titleEn: "Classical Piano",
    body: "從識譜、手型到音色，課程依每位學生的進度與個性量身設計。技巧是基礎，但我們更在意的，是孩子在一次次練習中，慢慢聽懂自己彈出來的聲音是什麼。",
    meta: [
      ["適合對象", "6 歲以上至成人"],
      ["上課方式", "個別課 · 每堂 50 分鐘"],
      ["師資", "主理教師 / 客席教師"],
    ],
  },
  {
    no: "02",
    titleZh: "小提琴教學",
    titleEn: "Violin",
    body: "弦樂有一種接近人聲的溫度。課程從弓法、音準的紮實訓練出發，逐步帶領學生進入弦樂的歌唱性與表達層次。從第一首曲子到奏鳴曲，按照每個人的節奏，慢慢走。",
    meta: [
      ["適合對象", "5 歲以上至成人"],
      ["上課方式", "個別課 · 每堂 50 分鐘"],
      ["師資", "客席弦樂教師"],
    ],
  },
  {
    no: "03",
    titleZh: "音樂鑑賞",
    titleEn: "Music Appreciation",
    body: "不一定要會演奏，才能深刻感受音樂。這門課從聆聽出發，帶你認識作曲家、時代脈絡與曲式結構，讓音樂從背景聲音，變成真正可以閱讀、可以對話的語言。適合對音樂有好奇心、卻不知從哪裡進入的大人與孩子。",
    meta: [
      ["適合對象", "國小以上至成人"],
      ["上課方式", "小班制 · 每堂 60 分鐘"],
      ["師資", "主理教師"],
    ],
  },
  {
    no: "04",
    titleZh: "音樂與手作",
    titleEn: "Music + Crafts",
    body: "聲音不只用耳朵感受。每期圍繞不同主題，讓孩子透過動手 — 製作樂器、繪製節奏、拼貼音樂地圖 — 在觸覺與想像之間，建立對音樂最初的親密感。",
    meta: [
      ["適合對象", "5 — 10 歲"],
      ["上課方式", "主題式工作坊 · 每期 4 堂"],
      ["師資", "幼兒音樂教師"],
    ],
  },
] as const;

export const milestones = [
  { value: 22, suffix: "+", unit: "年", label: "教學經歷" },
  { value: 30, suffix: "+", unit: "場", label: "演奏發表" },
  { value: 100, suffix: "+", unit: "位", label: "陪伴學生" },
] as const;
