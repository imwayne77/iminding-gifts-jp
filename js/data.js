/*
 * 網站所有文字與商品資料都在這個檔案。
 * 每段文字都有 zh（中文）、ja（日文）、en（英文）三個版本，改的時候三個一起改。
 * 內容來源：獻烘焙官方商城 https://www.i-minding.com.tw （2026 年 12 月）
 */

const LANGS = [
  { code: 'zh', html: 'zh-Hant-TW', short: '中', label: '中文' },
  { code: 'ja', html: 'ja', short: '日', label: '日本語' },
  { code: 'en', html: 'en', short: 'EN', label: 'English' },
];

/* ---------- 介面文字 ---------- */
const UI = {
  brand: { zh: '獻 烘焙', ja: '獻 烘焙 Iminding', en: 'Iminding Bakery' },
  tagline: {
    zh: '做最好的禮，給最重要的人',
    ja: '最高の贈り物を、最も大切な人へ',
    en: 'The finest gift for those who matter most',
  },
  langLabel: { zh: '切換語言', ja: '言語を選ぶ', en: 'Choose language' },
  home: { zh: '回到選擇語言', ja: '言語選択に戻る', en: 'Back to language selection' },

  navAwards: { zh: '得獎', ja: '受賞歴', en: 'Awards' },
  navRolls: { zh: '包餡蛋捲', ja: 'エッグロール', en: 'Egg rolls' },
  navGifts: { zh: '千層與禮盒', ja: '千層・ギフト', en: 'Gift boxes' },
  navStores: { zh: '門市', ja: '店舗', en: 'Stores' },

  details: { zh: '看內容物', ja: '詳しく見る', en: 'See details' },
  close: { zh: '關閉', ja: '閉じる', en: 'Close' },
  prev: { zh: '上一張', ja: '前の写真', en: 'Previous photo' },
  next: { zh: '下一張', ja: '次の写真', en: 'Next photo' },
  perBox: { zh: '每盒', ja: '1箱', en: 'Per box' },
  contents: { zh: '內容量', ja: '内容量', en: 'Contents' },
  ingredients: { zh: '成分', ja: '原材料', en: 'Ingredients' },
  allergens: { zh: '過敏原', ja: 'アレルゲン', en: 'Allergens' },
  diet: { zh: '葷素', ja: '食の区分', en: 'Diet' },
  storage: { zh: '保存', ja: '保存方法', en: 'Storage' },
  size: { zh: '外盒尺寸', ja: '箱のサイズ', en: 'Box size' },
  origin: { zh: '產地', ja: '原産地', en: 'Origin' },
  taiwan: { zh: '台灣', ja: '台湾', en: 'Taiwan' },
  shopPage: { zh: '到官網商品頁', ja: '公式サイトの商品ページ（中国語）', en: 'Product page (in Chinese)' },
  map: { zh: '開啟地圖', ja: '地図を開く', en: 'Open map' },
  call: { zh: '電話', ja: '電話', en: 'Phone' },
  hours: { zh: '營業時間', ja: '営業時間', en: 'Hours' },
  address: { zh: '地址', ja: '住所', en: 'Address' },
  officialShop: { zh: '官方商城', ja: '公式オンラインショップ', en: 'Official online shop' },
  note: {
    zh: '商品內容與價格依官網 2026 年 12 月公告整理，實際供應以各門市現場與官網為準。',
    ja: '商品内容と価格は2026年12月時点の公式サイトに基づきます。最新の情報は各店舗または公式サイトでご確認ください。',
    en: 'Contents and prices follow the official website as of December 2026. Please check in store or online for current availability.',
  },
};

/* ---------- 得獎 ---------- */
const AWARDS = {
  title: {
    zh: 'iTQi 最高三星，連續兩年',
    ja: 'iTQi最高位の三ツ星を、2年連続で',
    en: 'Three stars from iTQi, two years running',
  },
  intro: {
    zh: 'iTQi 國際風味評鑑設於比利時布魯塞爾，由米其林星級主廚與侍酒師盲測評分，三星是最高等級。得獎的是我們的千層捲捲酥。',
    ja: 'iTQi（国際味覚審査機構）はベルギー・ブリュッセルにあり、ミシュラン星付きシェフやソムリエがブラインドで審査します。三ツ星はその最高位。受賞したのは「ミルフィーユロール（千層捲捲酥）」です。',
    en: 'At the International Taste Institute in Brussels, Michelin-starred chefs and sommeliers score every entry blind, and three stars is the top grade. The winner is our Mille-Feuille Roll (千層捲捲酥).',
  },
  itqi: [
    { year: '2026', score: '90.2', medal: 'images/medal-2026.webp' },
    { year: '2025', score: '90.8', medal: 'images/medal-2025.webp' },
  ],
  scoreLabel: { zh: '總分', ja: '総合評価', en: 'Total score' },
  quote: {
    zh: '口感出色，酥脆而輕盈，焦糖化收尾恰到好處。',
    ja: '食感がすばらしい。サクッと軽い歯ざわりで、キャラメリゼの仕上がりも完璧。',
    en: 'This product has an exceptional texture, with a crispy, airy bite and a perfectly caramelised finish.',
  },
  quoteBy: {
    zh: '2025 年 iTQi 評審報告，口感項目 97.3%',
    ja: '2025年 iTQi審査員レポート（食感の評価 97.3%）',
    en: 'iTQi jury report 2025, texture scored 97.3%',
  },
  proof: [
    { src: 'images/cert-2026.webp', alt: { zh: '2026 年 iTQi 三星證書', ja: '2026年 iTQi三ツ星の認定証', en: 'iTQi three-star certificate, 2026' } },
    { src: 'images/cert-2025.webp', alt: { zh: '2025 年 iTQi 三星證書', ja: '2025年 iTQi三ツ星の認定証', en: 'iTQi three-star certificate, 2025' } },
    { src: 'images/cert-taichung.webp', alt: { zh: '台中市十大伴手禮首獎頒獎', ja: '台中市十大お土産 最優秀賞の授賞式', en: 'Top 10 Taichung Gifts first prize ceremony' } },
  ],
  groups: [
    {
      name: { zh: '國際獎項', ja: '海外での受賞', en: 'International' },
      items: [
        {
          prize: { zh: '三星', ja: '三ツ星', en: '3 stars' },
          name: { zh: 'iTQi 風味絕佳獎章', ja: 'iTQi 優秀味覚賞', en: 'iTQi Superior Taste Award' },
          info: { zh: '2025、2026｜千層捲捲酥', ja: '2025・2026年｜ミルフィーユロール', en: '2025 and 2026 | Mille-Feuille Roll' },
        },
        {
          prize: { zh: '6 面金牌', ja: '金賞6個', en: '6 golds' },
          name: { zh: '比利時觀光美食節國際大賽', ja: 'ベルギー観光美食フェスティバル国際コンクール', en: 'Belgium Tourism and Gastronomy Festival International Competition' },
          info: { zh: '2022｜獻烘焙主廚', ja: '2022年｜獻 烘焙のシェフ', en: '2022 | Iminding pastry chef' },
        },
      ],
    },
    {
      name: { zh: '台灣獎項', ja: '台湾での受賞', en: 'Taiwan' },
      items: [
        {
          prize: { zh: '首獎', ja: '最優秀賞', en: 'First prize' },
          name: { zh: '台中市十大伴手禮', ja: '台中市十大お土産', en: 'Top 10 Taichung Gifts' },
          info: { zh: '2025｜千層捲捲酥', ja: '2025年｜ミルフィーユロール', en: '2025 | Mille-Feuille Roll' },
        },
        {
          prize: { zh: '金質獎', ja: '金賞', en: 'Gold' },
          name: { zh: '台灣百大糕餅伴手禮', ja: '台湾百大菓子・お土産', en: 'Taiwan Top 100 Pastry Gifts' },
          info: { zh: '2025、2026｜千層捲捲酥', ja: '2025・2026年｜ミルフィーユロール', en: '2025 and 2026 | Mille-Feuille Roll' },
        },
        {
          prize: { zh: '好禮', ja: '好禮賞', en: 'Fine Gift' },
          name: { zh: '台中市十大伴手禮', ja: '台中市十大お土産', en: 'Top 10 Taichung Gifts' },
          info: { zh: '2026｜綜合三色蛋捲', ja: '2026年｜3種ミックスのエッグロール', en: '2026 | Assorted egg rolls' },
        },
        {
          prize: { zh: '醍醐珍饌獎', ja: '醍醐珍饌賞', en: 'Fine Delicacy' },
          name: { zh: '工商時報 台灣好禮頌', ja: '工商時報「台湾好禮頌」', en: 'Commercial Times Taiwan Gift Awards' },
          info: { zh: '綜合三色蛋捲', ja: '3種ミックスのエッグロール', en: 'Assorted egg rolls' },
        },
      ],
    },
  ],
};

/* ---------- 包餡蛋捲 ---------- */
const ROLLS = {
  title: { zh: '包餡蛋捲', ja: '餡入りエッグロール', en: 'Filled egg roll cookies' },
  intro: {
    zh: '最盈滿的內餡，最心誠的祝獻。酥脆蛋捲從頭到尾填滿內餡，共八款。',
    ja: 'サクサクに焼き上げた台湾のエッグロール（蛋捲）に、端から端まで餡をたっぷり詰めました。全8種類。',
    en: 'Taiwanese egg rolls (蛋捲) are thin, crisp rolled cookies. Ours are packed with filling from end to end, in eight varieties.',
  },
  shelf: { zh: '未拆封常溫可放 3 個月', ja: '未開封・常温で3か月', en: 'Keeps 3 months unopened at room temperature' },
};

const LOVO = { zh: '蛋奶素', ja: '卵乳ベジタリアン対応', en: 'Vegetarian (contains egg and dairy)' };
const STORE3M = {
  zh: '未拆封放陰涼處，常溫可保存 3 個月。開封後請儘速食用完畢。',
  ja: '未開封の場合、涼しい場所で常温3か月。開封後はお早めにお召し上がりください。',
  en: 'Keeps 3 months unopened in a cool place at room temperature. Once opened, eat soon.',
};
const PACK23 = { zh: '23 支（345 公克 ±10%）', ja: '23本（345g ±10%）', en: '23 pieces (345 g ±10%)' };
const PURE = { zh: '0 添加物、0 防腐劑', ja: '添加物・保存料不使用', en: 'No additives, no preservatives' };

// 含肉商品的入境提醒：short 放在商品卡，full 放在商品詳情與禮盒組合
const MEAT = {
  short: { zh: '不可帶入日本', ja: '日本への持ち帰り不可', en: 'Cannot be taken into Japan' },
  full: {
    zh: '含豬肉。日本等許多國家禁止旅客攜帶肉製品入境，請在台灣享用。',
    ja: '豚肉を使用しているため、日本へはお持ち帰りいただけません。台湾でお召し上がりください。',
    en: 'Contains pork. Japan and many other countries do not let travellers bring in meat products, so please enjoy this in Taiwan.',
  },
};

const PRODUCTS = [
  {
    id: 'mix',
    price: 470,
    count: { zh: '23 支', ja: '23本', en: '23 pcs' },
    colors: ['#8fb4cf', '#a394b8', '#dd9a6c'],
    images: 3,
    name: { zh: '人氣經典綜合', ja: '人気の3種ミックス', en: 'Classic Assortment' },
    sub: { zh: '牛奶、芝麻、花生', ja: 'ミルク・黒ごま・ピーナッツ', en: 'Milk, sesame, peanut' },
    award: { zh: '得獎款', ja: '受賞商品', en: 'Award winner' },
    desc: {
      zh: '三味綜合款，一盒裡享受三種滿足。牛奶最「順口」，清爽不停口；芝麻最「耐品」，恰好不甜膩；花生最「濃郁」，嚼感有層次。',
      ja: '1箱で3つの味わいを楽しめます。ミルクはすっきりとして、つい手が伸びる軽さ。黒ごまは甘さ控えめで奥深い味。ピーナッツは濃厚で、食感に変化があります。',
      en: 'Three flavours in one box. Milk is the lightest and easiest to keep eating, sesame is gently sweet and never cloying, and peanut is the richest, with a layered crunch.',
    },
    tip: {
      zh: '建議食用順序：牛奶、芝麻、花生',
      ja: 'おすすめの順番：ミルク → 黒ごま → ピーナッツ',
      en: 'Best eaten in this order: milk, sesame, peanut',
    },
    contents: PACK23, pure: PURE, diet: LOVO, storage: STORE3M,
    ingredients: {
      zh: '黑芝麻、花生、砂糖、蛋、奶油、麵粉、海藻糖、奶粉',
      ja: '黒ごま、ピーナッツ、砂糖、卵、バター、小麦粉、トレハロース、粉乳',
      en: 'Black sesame, peanut, sugar, egg, butter, wheat flour, trehalose, milk powder',
    },
    allergens: { zh: '蛋、奶、麩質（小麥）、花生、芝麻', ja: '卵、乳、小麦、落花生、ごま', en: 'Egg, milk, gluten (wheat), peanut, sesame' },
    url: 'https://www.i-minding.com.tw/products/包餡蛋捲人氣經典綜合_牛奶芝麻花生',
  },
  {
    id: 'milk',
    price: 470,
    count: { zh: '23 支', ja: '23本', en: '23 pcs' },
    colors: ['#8fc0c6'],
    images: 4,
    name: { zh: '牛奶原味', ja: 'ミルク', en: 'Original Milk' },
    sub: { zh: '清爽最順口', ja: 'すっきり軽い後味', en: 'Light and mellow' },
    desc: {
      zh: '主打「順口」的原味牛奶，以五分輕乳比例，將輕奢奶味與鮮蛋色香融於一體，尋常奶蛋的滋味極致昇華，一支一口不膩味！',
      ja: '軽やかな口当たりのミルク味。ミルクの割合をほどよく抑え、上品な乳の風味と新鮮な卵の香りをひとつにしました。なじみのあるミルクと卵の味を、一段上のおいしさに。何本食べても飽きません。',
      en: 'Our smoothest flavour. A light proportion of milk brings a refined dairy note together with the colour and aroma of fresh egg. Familiar milk and egg, taken as far as they will go, and never heavy.',
    },
    contents: PACK23, pure: PURE, diet: LOVO, storage: STORE3M,
    ingredients: {
      zh: '砂糖、蛋、奶油、麵粉、海藻糖、奶粉',
      ja: '砂糖、卵、バター、小麦粉、トレハロース、粉乳',
      en: 'Sugar, egg, butter, wheat flour, trehalose, milk powder',
    },
    allergens: { zh: '蛋、奶、麩質（小麥）', ja: '卵、乳、小麦', en: 'Egg, milk, gluten (wheat)' },
    url: 'https://www.i-minding.com.tw/products/包餡蛋捲牛奶原味',
  },
  {
    id: 'sesame',
    price: 470,
    count: { zh: '23 支', ja: '23本', en: '23 pcs' },
    colors: ['#9a8fb5'],
    images: 4,
    name: { zh: '研磨芝麻', ja: '挽きたて黒ごま', en: 'Ground Black Sesame' },
    sub: { zh: '恰好不甜膩', ja: '甘さ控えめ', en: 'Just sweet enough' },
    desc: {
      zh: '主打「耐品」的研磨芝麻，以兩分細砂糖的微甜烘托芝麻清香，將蛋與芝麻結合的效果提萃成嘴裡湧動的雙濃奢享，半是蛋甜，半是芝麻香！',
      ja: 'じっくり味わいたい黒ごま味。グラニュー糖のほのかな甘さが、ごまの香りを引き立てます。半分は卵の甘み、半分はごまの香り。二つの濃厚さが口いっぱいに広がります。',
      en: 'One to eat slowly. A touch of fine sugar lifts the clean scent of ground sesame, and egg and sesame deepen each other: half egg sweetness, half sesame aroma.',
    },
    contents: PACK23, pure: PURE, diet: LOVO, storage: STORE3M,
    ingredients: {
      zh: '黑芝麻、砂糖、蛋、奶油、麵粉、海藻糖、奶粉',
      ja: '黒ごま、砂糖、卵、バター、小麦粉、トレハロース、粉乳',
      en: 'Black sesame, sugar, egg, butter, wheat flour, trehalose, milk powder',
    },
    allergens: { zh: '蛋、奶、麩質（小麥）、芝麻', ja: '卵、乳、小麦、ごま', en: 'Egg, milk, gluten (wheat), sesame' },
    url: 'https://www.i-minding.com.tw/products/包餡蛋捲研磨芝麻',
  },
  {
    id: 'peanut',
    price: 470,
    count: { zh: '23 支', ja: '23本', en: '23 pcs' },
    colors: ['#dd9a78'],
    images: 4,
    name: { zh: '顆粒花生', ja: '粒入りピーナッツ', en: 'Crunchy Peanut' },
    sub: { zh: '濃香有層次', ja: '濃厚な香りと食感', en: 'Rich and textured' },
    desc: {
      zh: '主打「濃郁」的顆粒花生，滿滿溢出的濃醬香，包覆外層蛋捲酥脆的口感，不時點綴的細顆粒，食韻濃烈直衝舌尖，嚼感極富層次！',
      ja: '濃厚さが主役のピーナッツ味。あふれるほどのピーナッツペーストを、サクサクの生地で包みました。ところどころに細かい粒が混ざり、力強い香りと食感の変化を楽しめます。',
      en: 'The richest of the range. Generous peanut paste inside a crisp shell, dotted with fine peanut pieces, for a bold flavour and plenty of texture.',
    },
    contents: PACK23, pure: PURE, diet: LOVO, storage: STORE3M,
    ingredients: {
      zh: '花生、砂糖、蛋、奶油、麵粉、海藻糖、奶粉',
      ja: 'ピーナッツ、砂糖、卵、バター、小麦粉、トレハロース、粉乳',
      en: 'Peanut, sugar, egg, butter, wheat flour, trehalose, milk powder',
    },
    allergens: { zh: '蛋、奶、麩質（小麥）、花生', ja: '卵、乳、小麦、落花生', en: 'Egg, milk, gluten (wheat), peanut' },
    url: 'https://www.i-minding.com.tw/products/包餡蛋捲顆粒花生',
  },
  {
    id: 'earl',
    price: 490,
    count: { zh: '23 支', ja: '23本', en: '23 pcs' },
    colors: ['#c0605c'],
    images: 4,
    name: { zh: '唐寧伯爵茶', ja: 'トワイニング アールグレイ', en: 'Twinings Earl Grey' },
    sub: { zh: '優雅英倫風味', ja: '優雅な英国の香り', en: 'Elegant and fragrant' },
    desc: {
      zh: '優雅英倫風味，茶香醇而誘人。獻烘焙攜手唐寧茶（TWININGS）共同推出獨家茶蛋捲，選用榮獲英國皇室認證的茶中精品。',
      ja: '優雅な英国の味わい、豊かに広がる紅茶の香り。英国王室御用達の紅茶ブランド、トワイニング（TWININGS）と共同で作った、獻 烘焙だけのエッグロールです。',
      en: 'Elegant English character with a deep, inviting tea aroma. An exclusive egg roll made together with Twinings, holder of a British Royal Warrant.',
    },
    contents: PACK23, pure: PURE, diet: LOVO, storage: STORE3M,
    ingredients: {
      zh: '蛋、奶油、麵粉、砂糖、海藻糖、奶粉、伯爵紅茶',
      ja: '卵、バター、小麦粉、砂糖、トレハロース、粉乳、アールグレイ紅茶',
      en: 'Egg, butter, wheat flour, sugar, trehalose, milk powder, Earl Grey tea',
    },
    allergens: { zh: '蛋、奶、麩質（小麥）', ja: '卵、乳、小麦', en: 'Egg, milk, gluten (wheat)' },
    url: 'https://www.i-minding.com.tw/products/20240617h11',
  },
  {
    id: 'matcha',
    price: 490,
    count: { zh: '23 支', ja: '23本', en: '23 pcs' },
    colors: ['#8f9f45'],
    images: 4,
    name: { zh: '靜岡抹茶', ja: '静岡抹茶', en: 'Shizuoka Matcha' },
    sub: { zh: '蔓延苦甜香', ja: 'ほろ苦く、甘い', en: 'Bittersweet and deep' },
    desc: {
      zh: '蔓延苦甜香，抹茶控認證。',
      ja: '口いっぱいに広がる、ほろ苦さと甘い香り。抹茶好きも納得の味です。',
      en: 'A bittersweet aroma that spreads slowly across the palate. Approved by matcha lovers.',
    },
    contents: PACK23, pure: PURE, diet: LOVO, storage: STORE3M,
    ingredients: {
      zh: '砂糖、蛋、奶油、麵粉、海藻糖、奶粉、抹茶粉',
      ja: '砂糖、卵、バター、小麦粉、トレハロース、粉乳、抹茶',
      en: 'Sugar, egg, butter, wheat flour, trehalose, milk powder, matcha',
    },
    allergens: { zh: '蛋、奶、麩質（小麥）', ja: '卵、乳、小麦', en: 'Egg, milk, gluten (wheat)' },
    url: 'https://www.i-minding.com.tw/products/20240617h10',
  },
  {
    id: 'floss',
    price: 495,
    count: { zh: '23 支', ja: '23本', en: '23 pcs' },
    colors: ['#d98a48'],
    images: 4,
    name: { zh: '經典肉鬆', ja: '豚肉のでんぶ（肉鬆）', en: 'Classic Pork Floss' },
    sub: { zh: '鹹甜交織', ja: '甘じょっぱい味わい', en: 'Savoury and sweet' },
    pork: { zh: '含豬肉', ja: '豚肉使用', en: 'Contains pork' },
    meat: MEAT,
    desc: {
      zh: '鹹甜交織，蛋香昇華。',
      ja: '甘さと塩気が重なり合い、卵の香りがいっそう引き立ちます。',
      en: 'Savoury meets sweet, and the egg aroma comes through all the more.',
    },
    contents: PACK23, pure: PURE, storage: STORE3M,
    diet: { zh: '葷食（豬肉）', ja: '豚肉を使用しています', en: 'Not vegetarian (contains pork)' },
    ingredients: {
      zh: '蛋、奶油、麵粉、砂糖、海藻糖、奶粉、肉鬆（豬肉）',
      ja: '卵、バター、小麦粉、砂糖、トレハロース、粉乳、肉鬆（豚肉のでんぶ）',
      en: 'Egg, butter, wheat flour, sugar, trehalose, milk powder, pork floss',
    },
    allergens: { zh: '蛋、奶、麩質（小麥）', ja: '卵、乳、小麦', en: 'Egg, milk, gluten (wheat)' },
    url: 'https://www.i-minding.com.tw/products/20240617h09',
  },
  {
    id: 'salt',
    price: 490,
    count: { zh: '20 支', ja: '20本', en: '20 pcs' },
    colors: ['#d8c98c', '#7a4a35'],
    images: 4,
    name: { zh: '鹽之花奶酥＋榛果巧克力', ja: '塩ミルクそぼろ＋ヘーゼルナッツショコラ', en: 'Fleur de Sel Milk + Hazelnut Chocolate' },
    sub: { zh: '一盒雙享', ja: '1箱で2つの味', en: 'Two flavours, one box' },
    desc: {
      zh: '鹽之花奶酥，以海鹽點綴後，奶香濃郁甜鹹交織，一口鹹一口甜，是不甜膩剛剛好的味。\n榛果巧克力，濃郁可可帶有堅果香氣，苦甜的味道，有人說這是大人味，我想也是，不小心成為了不要太甜的大人。',
      ja: '塩ミルクそぼろは、海塩をひとつまみ。濃厚なミルクの香りに甘さと塩気が交わる、ちょうどよい味わいです。\nヘーゼルナッツショコラは、濃いカカオにナッツの香ばしさ。ほろ苦い、大人のための味です。',
      en: 'Fleur de Sel Milk: sea salt over rich milk crumble, salty one bite and sweet the next, never cloying.\nHazelnut Chocolate: deep cocoa with a nutty aroma. Bittersweet, a flavour for grown-ups who like things less sweet.',
    },
    contents: {
      zh: '鹽之花奶酥 10 支＋榛果巧克力 10 支（各 180 公克 ±10%）',
      ja: '塩ミルクそぼろ 10本＋ヘーゼルナッツショコラ 10本（各180g ±10%）',
      en: '10 Fleur de Sel Milk + 10 Hazelnut Chocolate (180 g ±10% each)',
    },
    diet: LOVO, storage: STORE3M,
    ingredients: {
      zh: '【鹽之花奶酥】奶油、奶粉、糖粉、雞蛋、植物油（大豆油、芥花油、棕櫚油）、二砂糖、麵粉、玉米粉（非基因改造）、鹽之花（海鹽）、食鹽、蛋黃粉\n【榛果巧克力】白軟質巧克力（乳糖、大豆沙拉油、脫脂奶粉、完全氫化棕櫚仁油、特級砂糖、可可脂、大豆卵磷脂、乳化劑（脂肪酸甘油酯）、乳化劑（脂肪酸蔗糖酯）、香莢蘭醛）、深黑苦甜巧克力（可可粉、大豆沙拉油、特級砂糖、完全氫化棕櫚仁油、奶粉、可可脂、大豆卵磷脂、乳化劑（脂肪酸甘油酯）、乳化劑（脂肪酸蔗糖酯）、香莢蘭醛、香料）、雞蛋、糖粉、棕櫚白油（精製分餾棕櫚油、脂肪酸聚合甘油酯、脂肪酸丙二醇酯、抗氧化劑（混合濃縮生育醇））、榛果粉、二砂糖、植物油（大豆油、芥花油、棕櫚油）、麵粉、奶粉、可可粉、玉米粉（非基因改造）、蛋黃粉、食鹽',
      ja: '【塩ミルクそぼろ】バター、粉乳、粉糖、卵、植物油（大豆油、なたね油、パーム油）、粗糖、小麦粉、コーンスターチ（非遺伝子組換え）、フルール・ド・セル（海塩）、食塩、卵黄粉\n【ヘーゼルナッツショコラ】ホワイトソフトチョコレート（乳糖、大豆油、脱脂粉乳、完全水素添加パーム核油、砂糖、ココアバター、大豆レシチン、乳化剤（グリセリン脂肪酸エステル、ショ糖脂肪酸エステル）、バニリン）、ダークチョコレート（ココアパウダー、大豆油、砂糖、完全水素添加パーム核油、粉乳、ココアバター、大豆レシチン、乳化剤（グリセリン脂肪酸エステル、ショ糖脂肪酸エステル）、バニリン、香料）、卵、粉糖、パームショートニング（精製分別パーム油、ポリグリセリン脂肪酸エステル、プロピレングリコール脂肪酸エステル、酸化防止剤（ミックストコフェロール））、ヘーゼルナッツパウダー、粗糖、植物油（大豆油、なたね油、パーム油）、小麦粉、粉乳、ココアパウダー、コーンスターチ（非遺伝子組換え）、卵黄粉、食塩',
      en: 'Fleur de Sel Milk: butter, milk powder, powdered sugar, egg, vegetable oil (soybean, canola, palm), raw sugar, wheat flour, corn starch (non-GMO), fleur de sel (sea salt), salt, egg yolk powder\nHazelnut Chocolate: soft white chocolate (lactose, soybean oil, skimmed milk powder, fully hydrogenated palm kernel oil, sugar, cocoa butter, soy lecithin, emulsifiers (glycerol esters of fatty acids, sucrose esters of fatty acids), vanillin), dark bittersweet chocolate (cocoa powder, soybean oil, sugar, fully hydrogenated palm kernel oil, milk powder, cocoa butter, soy lecithin, emulsifiers (glycerol esters of fatty acids, sucrose esters of fatty acids), vanillin, flavouring), egg, powdered sugar, palm shortening (refined fractionated palm oil, polyglycerol esters of fatty acids, propylene glycol esters of fatty acids, antioxidant (mixed tocopherol concentrate)), hazelnut powder, raw sugar, vegetable oil (soybean, canola, palm), wheat flour, milk powder, cocoa powder, corn starch (non-GMO), egg yolk powder, salt',
    },
    allergens: {
      zh: '蛋、奶、麩質（小麥）、大豆、榛果。同一產線也加工堅果種子類與芝麻製品。',
      ja: '卵、乳、小麦、大豆、ヘーゼルナッツ。同じ製造ラインでナッツ類・ごまを含む製品も扱っています。',
      en: 'Egg, milk, gluten (wheat), soy, hazelnut. Made on a line that also handles nuts, seeds and sesame.',
    },
    url: 'https://www.i-minding.com.tw/products/包餡蛋捲系列-20250529164142',
  },
];

/* ---------- 千層捲捲酥禮盒（20 入） ---------- */
const MILLE = {
  id: 'roll',
  price: 540,
  images: 6,
  name: { zh: '千層捲捲酥禮盒', ja: 'ミルフィーユロール ギフト缶', en: 'Mille-Feuille Roll Gift Tin' },
  sub: { zh: '20 入', ja: '20本入り', en: '20 pieces' },
  lead: {
    zh: '一口咬下，就像一次吃掉 10 幾片洋芋片一樣酥脆可口！',
    ja: 'ひと口かじれば、ポテトチップスを10枚以上重ねて食べたようなサクサク感。',
    en: 'One bite is as crisp as a dozen potato chips at once.',
  },
  desc: {
    zh: '使用法國 AOP 認證奶油，反覆折疊、手工捲製，最後以焦糖化收尾，甜度克制不膩口。日式簡約的外盒，感受低調中的奢華。接單才做，不囤貨。',
    ja: 'フランスAOP認定バターを使い、生地を何度も折り重ねて手で巻き上げ、最後にキャラメリゼ。甘さは控えめです。和のシンプルさを取り入れた缶に、さりげない高級感を込めました。ご注文を受けてから作ります。',
    en: 'Made with French AOP-certified butter, folded again and again, rolled by hand and finished with a clean caramelised glaze that is never too sweet. It comes in a pared-back, Japanese-inspired tin and is baked to order.',
  },
  contents: { zh: '千層捲捲酥 20 條（220 公克 ±10%）', ja: 'ミルフィーユロール 20本（220g ±10%）', en: '20 Mille-Feuille Rolls (220 g ±10%)' },
  size: '18 × 18 × 5.5 cm',
  diet: LOVO,
  ingredients: {
    zh: '麵粉、牛奶、砂糖、蛋、奶油、動物鮮奶油、鹽、新鮮酵母',
    ja: '小麦粉、牛乳、砂糖、卵、バター、動物性生クリーム、塩、生イースト',
    en: 'Wheat flour, milk, sugar, egg, butter, dairy cream, salt, fresh yeast',
  },
  allergens: { zh: '蛋、奶、麩質（小麥）', ja: '卵、乳、小麦', en: 'Egg, milk, gluten (wheat)' },
  storage: {
    zh: '未拆封常溫可保存 28 天。開封後請儘速食用完畢。內有乾燥劑，請勿食用。',
    ja: '未開封・常温で28日間。開封後はお早めにお召し上がりください。乾燥剤が入っています。食べられません。',
    en: 'Keeps 28 days unopened at room temperature. Once opened, eat soon. Contains a desiccant sachet: do not eat.',
  },
  shelf: { zh: '常溫 28 天', ja: '常温で28日間', en: '28 days at room temperature' },
  url: 'https://www.i-minding.com.tw/products/千層捲捲酥新年禮盒-20240524142451',
};

/* ---------- 經典獻禮盒：內容相同，只有提袋不同 ---------- */
const GIFT = {
  name: { zh: '經典獻禮盒', ja: 'クラシックギフトボックス（經典獻禮盒）', en: 'Classic Gift Box' },
  title: {
    zh: '同一款禮盒，兩種提袋',
    ja: '中身は同じ。選べる2種類の手提げ袋',
    en: 'One gift box, two bags to choose from',
  },
  intro: {
    zh: '內容物、外盒、價格完全一樣，只差在提袋。點一下，換個提袋看看。',
    ja: '中身も箱も価格もまったく同じで、違うのは手提げ袋だけ。タップして見比べてください。',
    en: 'The contents, the box and the price are identical. Only the bag changes. Tap to compare.',
  },
  bags: [
    {
      id: 'brown', image: 'images/bag-brown.webp', swatch: '#4b322c',
      name: { zh: '典藏棕', ja: 'ブラウン', en: 'Heritage Brown' },
      note: { zh: '深棕底、燙金「獻」字，沉穩不挑場合', ja: '深いブラウンに金色の「獻」。場面を選ばない落ち着いた一袋', en: 'Deep brown with a gold 獻 character, right for any occasion' },
      url: 'https://www.i-minding.com.tw/products/經典獻禮盒',
    },
    {
      id: 'red', image: 'images/bag-red.webp', swatch: '#cf2420',
      name: { zh: '囍紅', ja: 'レッド', en: 'Festive Red' },
      note: { zh: '大紅底、花形圖樣，新年與喜事送禮款', ja: '鮮やかな赤に花の模様。お正月やお祝いごとに', en: 'Bright red with a floral pattern, for New Year and celebrations' },
      url: 'https://www.i-minding.com.tw/products/經典獻禮盒-20261106174902',
    },
  ],
  bagLabel: { zh: '提袋', ja: '手提げ袋', en: 'Bag' },
  sameLabel: { zh: '兩款都一樣', ja: '2種類とも共通', en: 'The same for both' },
  size: '34 × 23.6 × 7.8 cm',
  setsTitle: { zh: '盒內組合，八選一', ja: '中身は8通りから', en: 'Choose one of eight sets' },
  sets: [
    { code: 'A', price: 965, image: 'images/set-a.webp',
      a: { zh: '千層捲捲酥 12 條', ja: 'ミルフィーユロール 12本', en: '12 Mille-Feuille Rolls' },
      b: { zh: '綜合三拼蛋捲 23 支（牛奶、芝麻、花生）', ja: '3種ミックスのエッグロール 23本（ミルク・黒ごま・ピーナッツ）', en: '23 assorted egg rolls (milk, sesame, peanut)' } },
    { code: 'B', price: 965, image: 'images/set-b.webp',
      a: { zh: '千層捲捲酥 12 條', ja: 'ミルフィーユロール 12本', en: '12 Mille-Feuille Rolls' },
      b: { zh: '雙享包餡蛋捲 20 支（鹽之花奶酥、榛果巧克力）', ja: '2種の餡入りエッグロール 20本（塩ミルクそぼろ・ヘーゼルナッツショコラ）', en: '20 filled egg rolls (fleur de sel milk, hazelnut chocolate)' } },
    { code: 'C', price: 740, image: 'images/set-c.webp',
      a: { zh: '千層捲捲酥 12 條', ja: 'ミルフィーユロール 12本', en: '12 Mille-Feuille Rolls' },
      b: { zh: '雙享空心蛋捲 20 支（原味、巧克力）', ja: '2種の空洞エッグロール 20本（プレーン・チョコレート）', en: '20 hollow egg rolls (original, chocolate)' } },
    { code: 'I', price: 965, image: 'images/set-i.webp',
      a: { zh: '千層捲捲酥 12 條', ja: 'ミルフィーユロール 12本', en: '12 Mille-Feuille Rolls' },
      b: { zh: '布列塔尼鳳梨酥 6 入（鹽之花金鳳）', ja: 'ブルターニュ風パイナップルケーキ 6個（塩の花）', en: '6 Breton-style pineapple cakes with fleur de sel' } },
    { code: 'D', price: 790,
      a: { zh: '雙享包餡蛋捲 20 支', ja: '2種の餡入りエッグロール 20本', en: '20 filled egg rolls (two flavours)' },
      b: { zh: '雙享空心蛋捲 20 支', ja: '2種の空洞エッグロール 20本', en: '20 hollow egg rolls (two flavours)' } },
    { code: 'E', price: 1030, meat: MEAT,
      a: { zh: '經典肉鬆蛋捲 23 支（含豬肉）', ja: '豚肉でんぶのエッグロール 23本（豚肉使用）', en: '23 pork floss egg rolls (contains pork)' },
      b: { zh: '綜合三拼蛋捲 23 支', ja: '3種ミックスのエッグロール 23本', en: '23 assorted egg rolls' } },
    { code: 'G', price: 790,
      a: { zh: '綜合三拼蛋捲 23 支', ja: '3種ミックスのエッグロール 23本', en: '23 assorted egg rolls' },
      b: { zh: '雙享空心蛋捲 20 支', ja: '2種の空洞エッグロール 20本', en: '20 hollow egg rolls (two flavours)' } },
    { code: 'H', price: 560,
      a: { zh: '鐵觀音空心蛋捲 20 支', ja: '鉄観音の空洞エッグロール 20本', en: '20 Tieguanyin tea hollow egg rolls' },
      b: { zh: '雙享空心蛋捲 20 支', ja: '2種の空洞エッグロール 20本', en: '20 hollow egg rolls (two flavours)' } },
  ],
  shelf: {
    zh: '未拆封常溫保存：千層捲捲酥 28 天、布列塔尼鳳梨酥 45 天、包餡蛋捲 3 個月、空心蛋捲 8 個月。送禮前請留意日期。',
    ja: '未開封・常温での保存期間：ミルフィーユロール28日、パイナップルケーキ45日、餡入りエッグロール3か月、空洞エッグロール8か月。',
    en: 'Unopened, at room temperature: Mille-Feuille Rolls 28 days, pineapple cakes 45 days, filled egg rolls 3 months, hollow egg rolls 8 months.',
  },
};

/* ---------- 門市（依此順序顯示） ---------- */
const STORES = {
  title: { zh: '門市', ja: '店舗のご案内', en: 'Where to find us' },
  list: [
    {
      id: 'taichung', main: true, image: 'images/store-taichung.webp',
      name: { zh: '台中本店', ja: '台中本店', en: 'Taichung Flagship' },
      address: { zh: '台中市西區五權一街 57 號', ja: '台中市西区五権一街57号（台中市西區五權一街57號）', en: 'No. 57, Wuquan 1st St., West Dist., Taichung City' },
      hours: '10:30–18:00', phone: '04-2378-3202',
      map: 'https://maps.app.goo.gl/VawsiiBTtH2BBYb9A',
    },
    {
      id: 'tainan', image: 'images/store-tainan.webp',
      name: { zh: '台南店', ja: '台南店', en: 'Tainan' },
      address: { zh: '台南市中西區慶中街 114 號', ja: '台南市中西区慶中街114号（台南市中西區慶中街114號）', en: 'No. 114, Qingzhong St., West Central Dist., Tainan City' },
      hours: '11:00–19:00', phone: '06-214-7200',
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('獻烘焙 iminding 台南市中西區慶中街114號'),
    },
    {
      id: 'hsr-taichung', image: 'images/store-hsr-taichung.webp',
      tag: { zh: '高鐵站內', ja: '高鉄駅構内', en: 'Inside HSR station' },
      name: { zh: '高鐵台中站店（新烏日）', ja: '高鉄台中駅店（新烏日駅）', en: 'HSR Taichung Station (Xinwuri)' },
      address: { zh: '台中市烏日區站區二路 8 號 2 樓，摩斯漢堡前', ja: '台中市烏日区站区二路8号 2階、モスバーガー前（台中市烏日區站區二路8號2F）', en: '2F, No. 8, Zhanqu 2nd Rd., Wuri Dist., Taichung City, in front of MOS Burger' },
      hours: '09:00–21:00', phone: '0984-009-798',
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('獻烘焙 iminding 高鐵台中站 台中市烏日區站區二路8號'),
    },
    {
      id: 'hsr-zuoying', image: 'images/store-hsr-zuoying.webp',
      tag: { zh: '高鐵站內', ja: '高鉄駅構内', en: 'Inside HSR station' },
      name: { zh: '高鐵左營站店（高雄）', ja: '高鉄左営駅店（高雄）', en: 'HSR Zuoying Station (Kaohsiung)' },
      address: { zh: '高雄市左營區高鐵路 105 號 2 樓', ja: '高雄市左営区高鉄路105号 2階（高雄市左營區高鐵路105號2F）', en: '2F, No. 105, Gaotie Rd., Zuoying Dist., Kaohsiung City' },
      hours: '08:30–22:00', phone: '0908-109-798',
      map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('獻烘焙 iminding 高鐵左營站 高雄市左營區高鐵路105號'),
    },
  ],
};

const LINKS = [
  { name: UI.officialShop, url: 'https://www.i-minding.com.tw' },
  { name: { zh: 'LINE', ja: 'LINE', en: 'LINE' }, url: 'https://lin.ee/VVNKGE9' },
  { name: { zh: 'Instagram', ja: 'Instagram', en: 'Instagram' }, url: 'https://www.instagram.com/iminding_story/' },
  { name: { zh: 'Facebook', ja: 'Facebook', en: 'Facebook' }, url: 'https://www.facebook.com/profile.php?id=100084366963007' },
];
