/* Til Bog'chasi — bog'cha yoshidagi bolalar uchun ingliz tili platformasi */
'use strict';

/* ================= LUG'AT: [o'zbekcha, inglizcha, rasm] ================= */
const DEFAULT_TOPICS = [
  {
    "id": "alphabet",
    "uz": "Ingliz alifbosi",
    "en": "English alphabet",
    "icon": "🔤",
    "color": "#8b5cf6",
    "words": [
      [
        "ey",
        "A",
        "🍎"
      ],
      [
        "bi",
        "B",
        "⚽"
      ],
      [
        "si",
        "C",
        "🐱"
      ],
      [
        "di",
        "D",
        "🐶"
      ],
      [
        "i",
        "E",
        "🐘"
      ],
      [
        "ef",
        "F",
        "🐟"
      ],
      [
        "ji",
        "G",
        "🍇"
      ],
      [
        "eych",
        "H",
        "🏠"
      ],
      [
        "ay",
        "I",
        "🍦"
      ],
      [
        "jey",
        "J",
        "🧃"
      ],
      [
        "key",
        "K",
        "🪁"
      ],
      [
        "el",
        "L",
        "🦁"
      ],
      [
        "em",
        "M",
        "🌙"
      ],
      [
        "en",
        "N",
        "🪺"
      ],
      [
        "ou",
        "O",
        "🍊"
      ],
      [
        "pi",
        "P",
        "🐧"
      ],
      [
        "kyu",
        "Q",
        "👑"
      ],
      [
        "ar",
        "R",
        "🌈"
      ],
      [
        "es",
        "S",
        "☀️"
      ],
      [
        "ti",
        "T",
        "🐯"
      ],
      [
        "yu",
        "U",
        "☂️"
      ],
      [
        "vi",
        "V",
        "🎻"
      ],
      [
        "dablyu",
        "W",
        "🐋"
      ],
      [
        "eks",
        "X",
        "🎼"
      ],
      [
        "uay",
        "Y",
        "🪀"
      ],
      [
        "zi",
        "Z",
        "🦓"
      ]
    ]
  },
  {
    "id": "animals",
    "uz": "Hayvonlar",
    "en": "Animals",
    "icon": "🐶",
    "color": "#ff9f43",
    "words": [
      [
        "mushuk",
        "cat",
        "🐱"
      ],
      [
        "it",
        "dog",
        "🐶"
      ],
      [
        "sigir",
        "cow",
        "🐮"
      ],
      [
        "ot",
        "horse",
        "🐴"
      ],
      [
        "qo'y",
        "sheep",
        "🐑"
      ],
      [
        "tovuq",
        "chicken",
        "🐔"
      ],
      [
        "baliq",
        "fish",
        "🐟"
      ],
      [
        "quyon",
        "rabbit",
        "🐰"
      ],
      [
        "sher",
        "lion",
        "🦁"
      ],
      [
        "fil",
        "elephant",
        "🐘"
      ],
      [
        "maymun",
        "monkey",
        "🐒"
      ],
      [
        "ayiq",
        "bear",
        "🐻"
      ],
      [
        "yo‘lbars",
        "tiger",
        "🐯"
      ],
      [
        "tulki",
        "fox",
        "🦊"
      ],
      [
        "jirafa",
        "giraffe",
        "🦒"
      ],
      [
        "zebra",
        "zebra",
        "🦓"
      ],
      [
        "echki",
        "goat",
        "🐐"
      ],
      [
        "eshak",
        "donkey",
        "🫏"
      ],
      [
        "cho‘chqa",
        "pig",
        "🐷"
      ],
      [
        "bo‘ri",
        "wolf",
        "🐺"
      ]
    ]
  },
  {
    "id": "fruits",
    "uz": "Mevalar",
    "en": "Fruits",
    "icon": "🍎",
    "color": "#ff6b6b",
    "words": [
      [
        "olma",
        "apple",
        "🍎"
      ],
      [
        "banan",
        "banana",
        "🍌"
      ],
      [
        "uzum",
        "grapes",
        "🍇"
      ],
      [
        "tarvuz",
        "watermelon",
        "🍉"
      ],
      [
        "nok",
        "pear",
        "🍐"
      ],
      [
        "limon",
        "lemon",
        "🍋"
      ],
      [
        "qulupnay",
        "strawberry",
        "🍓"
      ],
      [
        "shaftoli",
        "peach",
        "🍑"
      ],
      [
        "apelsin",
        "orange",
        "🍊"
      ],
      [
        "ananas",
        "pineapple",
        "🍍"
      ],
      [
        "gilos",
        "cherry",
        "🍒"
      ],
      [
        "kivi",
        "kiwi",
        "🥝"
      ],
      [
        "mango",
        "mango",
        "🥭"
      ],
      [
        "qovun",
        "melon",
        "🍈"
      ],
      [
        "kokos",
        "coconut",
        "🥥"
      ],
      [
        "ko‘k rezavor",
        "blueberry",
        "🫐"
      ],
      [
        "malina",
        "raspberry",
        "🫐"
      ],
      [
        "anor",
        "pomegranate",
        "🍎"
      ],
      [
        "o‘rik",
        "apricot",
        "🍑"
      ],
      [
        "olxo‘ri",
        "plum",
        "🍑"
      ]
    ]
  },
  {
    "id": "veggies",
    "uz": "Sabzavotlar",
    "en": "Vegetables",
    "icon": "🥕",
    "color": "#38c172",
    "words": [
      [
        "sabzi",
        "carrot",
        "🥕"
      ],
      [
        "pomidor",
        "tomato",
        "🍅"
      ],
      [
        "kartoshka",
        "potato",
        "🥔"
      ],
      [
        "bodring",
        "cucumber",
        "🥒"
      ],
      [
        "makkajo'xori",
        "corn",
        "🌽"
      ],
      [
        "piyoz",
        "onion",
        "🧅"
      ],
      [
        "baqlajon",
        "eggplant",
        "🍆"
      ],
      [
        "qalampir",
        "pepper",
        "🌶️"
      ],
      [
        "brokkoli",
        "broccoli",
        "🥦"
      ],
      [
        "sarimsoq",
        "garlic",
        "🧄"
      ],
      [
        "salat bargi",
        "lettuce",
        "🥬"
      ],
      [
        "yashil no‘xat",
        "peas",
        "🫛"
      ],
      [
        "karam",
        "cabbage",
        "🥬"
      ],
      [
        "qovoq",
        "pumpkin",
        "🎃"
      ],
      [
        "lavlagi",
        "beetroot",
        "🫜"
      ],
      [
        "turp",
        "radish",
        "🫜"
      ],
      [
        "ismaloq",
        "spinach",
        "🥬"
      ],
      [
        "gulkaram",
        "cauliflower",
        "🥦"
      ],
      [
        "sholg‘om",
        "turnip",
        "🫜"
      ],
      [
        "loviya",
        "beans",
        "🫘"
      ]
    ]
  },
  {
    "id": "colors",
    "uz": "Ranglar",
    "en": "Colors",
    "icon": "🎨",
    "color": "#9b6dff",
    "words": [
      [
        "qizil",
        "red",
        "🔴"
      ],
      [
        "sariq",
        "yellow",
        "🟡"
      ],
      [
        "ko'k",
        "blue",
        "🔵"
      ],
      [
        "yashil",
        "green",
        "🟢"
      ],
      [
        "to'q sariq",
        "orange",
        "🟠"
      ],
      [
        "binafsha",
        "purple",
        "🟣"
      ],
      [
        "jigarrang",
        "brown",
        "🟤"
      ],
      [
        "oq",
        "white",
        "⚪"
      ],
      [
        "qora",
        "black",
        "⚫"
      ],
      [
        "pushti",
        "pink",
        "🩷"
      ],
      [
        "kulrang",
        "gray",
        "🩶"
      ],
      [
        "och ko‘k",
        "light blue",
        "🩵"
      ],
      [
        "to‘q ko‘k",
        "dark blue",
        "🔵"
      ],
      [
        "och yashil",
        "light green",
        "🟢"
      ],
      [
        "to‘q yashil",
        "dark green",
        "🟢"
      ],
      [
        "oltinrang",
        "gold",
        "🟡"
      ],
      [
        "kumushrang",
        "silver",
        "⚪"
      ],
      [
        "bej",
        "beige",
        "🟤"
      ],
      [
        "feruza",
        "turquoise",
        "🩵"
      ],
      [
        "och pushti",
        "light pink",
        "🩷"
      ]
    ]
  },
  {
    "id": "numbers",
    "uz": "Sonlar",
    "en": "Numbers",
    "icon": "🔢",
    "color": "#4dabf7",
    "words": [
      [
        "bir",
        "one",
        "1️⃣"
      ],
      [
        "ikki",
        "two",
        "2️⃣"
      ],
      [
        "uch",
        "three",
        "3️⃣"
      ],
      [
        "to'rt",
        "four",
        "4️⃣"
      ],
      [
        "besh",
        "five",
        "5️⃣"
      ],
      [
        "olti",
        "six",
        "6️⃣"
      ],
      [
        "yetti",
        "seven",
        "7️⃣"
      ],
      [
        "sakkiz",
        "eight",
        "8️⃣"
      ],
      [
        "nol",
        "zero",
        "0️⃣"
      ],
      [
        "to‘qqiz",
        "nine",
        "9️⃣"
      ],
      [
        "o‘n",
        "ten",
        "🔟"
      ],
      [
        "o‘n bir",
        "eleven",
        "11"
      ],
      [
        "o‘n ikki",
        "twelve",
        "12"
      ],
      [
        "o‘n uch",
        "thirteen",
        "13"
      ],
      [
        "o‘n to‘rt",
        "fourteen",
        "14"
      ],
      [
        "o‘n besh",
        "fifteen",
        "15"
      ],
      [
        "o‘n olti",
        "sixteen",
        "16"
      ],
      [
        "o‘n yetti",
        "seventeen",
        "17"
      ],
      [
        "o‘n sakkiz",
        "eighteen",
        "18"
      ],
      [
        "o‘n to‘qqiz",
        "nineteen",
        "19"
      ],
      [
        "yigirma",
        "twenty",
        "20"
      ]
    ]
  },
  {
    "id": "family",
    "uz": "Oila",
    "en": "Family",
    "icon": "👨‍👩‍👧",
    "color": "#ff6fa5",
    "words": [
      [
        "ona",
        "mother",
        "👩"
      ],
      [
        "ota",
        "father",
        "👨"
      ],
      [
        "buvi",
        "grandmother",
        "👵"
      ],
      [
        "bobo",
        "grandfather",
        "👴"
      ],
      [
        "o'g'il bola",
        "boy",
        "👦"
      ],
      [
        "qiz bola",
        "girl",
        "👧"
      ],
      [
        "chaqaloq",
        "baby",
        "👶"
      ],
      [
        "oila",
        "family",
        "👨‍👩‍👧"
      ],
      [
        "aka yoki uka",
        "brother",
        "👦"
      ],
      [
        "opa yoki singil",
        "sister",
        "👧"
      ],
      [
        "amaki yoki tog‘a",
        "uncle",
        "👨"
      ],
      [
        "amma yoki xola",
        "aunt",
        "👩"
      ],
      [
        "o‘g‘il",
        "son",
        "👦"
      ],
      [
        "qiz farzand",
        "daughter",
        "👧"
      ],
      [
        "ota-ona",
        "parents",
        "👫"
      ],
      [
        "bola",
        "child",
        "🧒"
      ],
      [
        "egizaklar",
        "twins",
        "👯"
      ],
      [
        "amakivachcha",
        "cousin",
        "🧒"
      ],
      [
        "nabira",
        "grandchild",
        "🧒"
      ],
      [
        "bobo va buvi",
        "grandparents",
        "👴👵"
      ]
    ]
  },
  {
    "id": "transport",
    "uz": "Transport",
    "en": "Transport",
    "icon": "🚗",
    "color": "#20c4cb",
    "words": [
      [
        "mashina",
        "car",
        "🚗"
      ],
      [
        "avtobus",
        "bus",
        "🚌"
      ],
      [
        "samolyot",
        "plane",
        "✈️"
      ],
      [
        "poyezd",
        "train",
        "🚆"
      ],
      [
        "velosiped",
        "bicycle",
        "🚲"
      ],
      [
        "kema",
        "ship",
        "🚢"
      ],
      [
        "vertolyot",
        "helicopter",
        "🚁"
      ],
      [
        "raketa",
        "rocket",
        "🚀"
      ],
      [
        "taksi",
        "taxi",
        "🚕"
      ],
      [
        "yuk mashinasi",
        "truck",
        "🚚"
      ],
      [
        "mototsikl",
        "motorcycle",
        "🏍️"
      ],
      [
        "tez yordam mashinasi",
        "ambulance",
        "🚑"
      ],
      [
        "metro",
        "subway",
        "🚇"
      ],
      [
        "tramvay",
        "tram",
        "🚊"
      ],
      [
        "traktor",
        "tractor",
        "🚜"
      ],
      [
        "skuter",
        "scooter",
        "🛴"
      ],
      [
        "qayiq",
        "boat",
        "🛶"
      ],
      [
        "yelkanli qayiq",
        "sailboat",
        "⛵"
      ],
      [
        "politsiya mashinasi",
        "police car",
        "🚓"
      ],
      [
        "o‘t o‘chirish mashinasi",
        "fire engine",
        "🚒"
      ]
    ]
  },
  {
    "id": "body",
    "uz": "Tana a'zolari",
    "en": "Body",
    "icon": "🖐️",
    "color": "#f59f00",
    "words": [
      [
        "ko'z",
        "eye",
        "👁️"
      ],
      [
        "quloq",
        "ear",
        "👂"
      ],
      [
        "burun",
        "nose",
        "👃"
      ],
      [
        "og'iz",
        "mouth",
        "👄"
      ],
      [
        "qo'l",
        "hand",
        "✋"
      ],
      [
        "oyoq",
        "foot",
        "🦶"
      ],
      [
        "tish",
        "tooth",
        "🦷"
      ],
      [
        "til",
        "tongue",
        "👅"
      ],
      [
        "bosh",
        "head",
        "🙂"
      ],
      [
        "soch",
        "hair",
        "💇"
      ],
      [
        "barmoq",
        "finger",
        "☝️"
      ],
      [
        "tizza",
        "knee",
        "🦵"
      ],
      [
        "yelka",
        "shoulder",
        "🧍"
      ],
      [
        "yurak",
        "heart",
        "❤️"
      ],
      [
        "lab",
        "lip",
        "👄"
      ],
      [
        "yuz",
        "face",
        "🙂"
      ],
      [
        "bo‘yin",
        "neck",
        "🧍"
      ],
      [
        "qo‘lning yelka va kaft oralig‘i",
        "arm",
        "💪"
      ],
      [
        "oyoqning son va panja oralig‘i",
        "leg",
        "🦵"
      ],
      [
        "tirsak",
        "elbow",
        "💪"
      ]
    ]
  },
  {
    "id": "clothes",
    "uz": "Kiyimlar",
    "en": "Clothes",
    "icon": "👕",
    "color": "#e64980",
    "words": [
      [
        "ko'ylak",
        "dress",
        "👗"
      ],
      [
        "shim",
        "pants",
        "👖"
      ],
      [
        "futbolka",
        "t-shirt",
        "👕"
      ],
      [
        "poyabzal",
        "shoes",
        "👟"
      ],
      [
        "kepka",
        "cap",
        "🧢"
      ],
      [
        "paypoq",
        "socks",
        "🧦"
      ],
      [
        "ko'zoynak",
        "glasses",
        "👓"
      ],
      [
        "palto",
        "coat",
        "🧥"
      ],
      [
        "sharf",
        "scarf",
        "🧣"
      ],
      [
        "qo‘lqop",
        "gloves",
        "🧤"
      ],
      [
        "kalta shim",
        "shorts",
        "🩳"
      ],
      [
        "etik",
        "boots",
        "🥾"
      ],
      [
        "shlyapa",
        "hat",
        "👒"
      ],
      [
        "kurtka",
        "jacket",
        "🧥"
      ],
      [
        "sviter",
        "sweater",
        "🧶"
      ],
      [
        "yubka",
        "skirt",
        "👗"
      ],
      [
        "galstuk",
        "tie",
        "👔"
      ],
      [
        "kamar",
        "belt",
        "👖"
      ],
      [
        "sandal",
        "sandals",
        "🩴"
      ],
      [
        "yomg‘irpo‘sh",
        "raincoat",
        "🧥"
      ]
    ]
  },
  {
    "id": "food",
    "uz": "Ovqatlar",
    "en": "Food",
    "icon": "🍞",
    "color": "#d9822b",
    "words": [
      [
        "non",
        "bread",
        "🍞"
      ],
      [
        "sut",
        "milk",
        "🥛"
      ],
      [
        "pishloq",
        "cheese",
        "🧀"
      ],
      [
        "tuxum",
        "egg",
        "🥚"
      ],
      [
        "guruch",
        "rice",
        "🍚"
      ],
      [
        "go'sht",
        "meat",
        "🥩"
      ],
      [
        "tort",
        "cake",
        "🍰"
      ],
      [
        "muzqaymoq",
        "ice cream",
        "🍦"
      ],
      [
        "sho‘rva",
        "soup",
        "🍲"
      ],
      [
        "makaron",
        "pasta",
        "🍝"
      ],
      [
        "pizza",
        "pizza",
        "🍕"
      ],
      [
        "asal",
        "honey",
        "🍯"
      ],
      [
        "sendvich",
        "sandwich",
        "🥪"
      ],
      [
        "salat",
        "salad",
        "🥗"
      ],
      [
        "pechenye",
        "cookie",
        "🍪"
      ],
      [
        "shokolad",
        "chocolate",
        "🍫"
      ],
      [
        "yogurt",
        "yogurt",
        "🥣"
      ],
      [
        "sariyog‘",
        "butter",
        "🧈"
      ],
      [
        "tovuq go‘shti",
        "chicken meat",
        "🍗"
      ],
      [
        "bulochka",
        "bun",
        "🥯"
      ]
    ]
  },
  {
    "id": "weather",
    "uz": "Ob-havo",
    "en": "Weather",
    "icon": "🌦️",
    "color": "#3b9ae1",
    "words": [
      [
        "quyosh",
        "sun",
        "☀️"
      ],
      [
        "yomg'ir",
        "rain",
        "🌧️"
      ],
      [
        "qor",
        "snow",
        "❄️"
      ],
      [
        "bulut",
        "cloud",
        "☁️"
      ],
      [
        "shamol",
        "wind",
        "💨"
      ],
      [
        "kamalak",
        "rainbow",
        "🌈"
      ],
      [
        "chaqmoq",
        "lightning",
        "⚡"
      ],
      [
        "oy",
        "moon",
        "🌙"
      ],
      [
        "issiq",
        "hot",
        "🥵"
      ],
      [
        "sovuq",
        "cold",
        "🥶"
      ],
      [
        "tuman",
        "fog",
        "🌫️"
      ],
      [
        "momaqaldiroq",
        "thunder",
        "⛈️"
      ],
      [
        "do‘l",
        "hail",
        "🧊"
      ],
      [
        "bo‘ron",
        "storm",
        "🌩️"
      ],
      [
        "quyoshli",
        "sunny",
        "☀️"
      ],
      [
        "bulutli",
        "cloudy",
        "☁️"
      ],
      [
        "yomg‘irli",
        "rainy",
        "🌧️"
      ],
      [
        "shamolli",
        "windy",
        "🌬️"
      ],
      [
        "qorli",
        "snowy",
        "❄️"
      ],
      [
        "iliq",
        "warm",
        "🌤️"
      ]
    ]
  },
  {
    "id": "school",
    "uz": "Maktab",
    "en": "School",
    "icon": "🎒",
    "color": "#7950f2",
    "words": [
      [
        "kitob",
        "book",
        "📚"
      ],
      [
        "qalam",
        "pencil",
        "✏️"
      ],
      [
        "qaychi",
        "scissors",
        "✂️"
      ],
      [
        "sumka",
        "bag",
        "🎒"
      ],
      [
        "soat",
        "clock",
        "⏰"
      ],
      [
        "maktab",
        "school",
        "🏫"
      ],
      [
        "chizg'ich",
        "ruler",
        "📏"
      ],
      [
        "globus",
        "globe",
        "🌍"
      ],
      [
        "ruchka",
        "pen",
        "🖊️"
      ],
      [
        "daftar",
        "notebook",
        "📓"
      ],
      [
        "o‘chirg‘ich",
        "eraser",
        "✏️"
      ],
      [
        "doska",
        "board",
        "🧑‍🏫"
      ],
      [
        "yelim",
        "glue",
        "🧴"
      ],
      [
        "qog‘oz",
        "paper",
        "📄"
      ],
      [
        "bo‘yoq",
        "paint",
        "🎨"
      ],
      [
        "mo‘yqalam",
        "paintbrush",
        "🖌️"
      ],
      [
        "qalamdon",
        "pencil case",
        "✏️"
      ],
      [
        "xarita",
        "map",
        "🗺️"
      ],
      [
        "qalam ochgich",
        "sharpener",
        "✏️"
      ],
      [
        "marker",
        "marker",
        "🖊️"
      ]
    ]
  },
  {
    "id": "toys",
    "uz": "O'yinchoqlar",
    "en": "Toys",
    "icon": "🧸",
    "color": "#f06595",
    "words": [
      [
        "to'p",
        "ball",
        "⚽"
      ],
      [
        "ayiqcha",
        "teddy bear",
        "🧸"
      ],
      [
        "robot",
        "robot",
        "🤖"
      ],
      [
        "masxaraboz",
        "clown",
        "🤡"
      ],
      [
        "baraban",
        "drum",
        "🥁"
      ],
      [
        "gitara",
        "guitar",
        "🎸"
      ],
      [
        "pazl",
        "puzzle",
        "🧩"
      ],
      [
        "shar",
        "balloon",
        "🎈"
      ],
      [
        "qo‘g‘irchoq",
        "doll",
        "🪆"
      ],
      [
        "varrak",
        "kite",
        "🪁"
      ],
      [
        "o‘yinchoq mashina",
        "toy car",
        "🚗"
      ],
      [
        "kubiklar",
        "blocks",
        "🧱"
      ],
      [
        "o‘yinchoq poyezd",
        "toy train",
        "🚂"
      ],
      [
        "aylanma pirildoq",
        "spinning top",
        "🌀"
      ],
      [
        "sakrash arqoni",
        "jump rope",
        "🪢"
      ],
      [
        "pufakchalar",
        "bubbles",
        "🫧"
      ],
      [
        "o‘yinchoq samolyot",
        "toy plane",
        "✈️"
      ],
      [
        "o‘yinchoq qayiq",
        "toy boat",
        "⛵"
      ],
      [
        "niqob",
        "mask",
        "🎭"
      ],
      [
        "qo‘g‘irchoq teatri qo‘g‘irchog‘i",
        "puppet",
        "🧸"
      ]
    ]
  },
  {
    "id": "home",
    "uz": "Uy",
    "en": "Home",
    "icon": "🏠",
    "color": "#2f9e8f",
    "words": [
      [
        "uy",
        "house",
        "🏠"
      ],
      [
        "eshik",
        "door",
        "🚪"
      ],
      [
        "vanna",
        "bath",
        "🛁"
      ],
      [
        "karavot",
        "bed",
        "🛏️"
      ],
      [
        "stul",
        "chair",
        "🪑"
      ],
      [
        "televizor",
        "TV",
        "📺"
      ],
      [
        "kalit",
        "key",
        "🔑"
      ],
      [
        "chiroq",
        "lamp",
        "💡"
      ],
      [
        "deraza",
        "window",
        "🪟"
      ],
      [
        "divan",
        "sofa",
        "🛋️"
      ],
      [
        "ko‘zgu",
        "mirror",
        "🪞"
      ],
      [
        "stol",
        "table",
        "🪑"
      ],
      [
        "gilam",
        "carpet",
        "🧶"
      ],
      [
        "yostiq",
        "pillow",
        "🛏️"
      ],
      [
        "adyol",
        "blanket",
        "🛏️"
      ],
      [
        "shkaf",
        "wardrobe",
        "🚪"
      ],
      [
        "muzlatkich",
        "fridge",
        "🧊"
      ],
      [
        "javon",
        "shelf",
        "📚"
      ],
      [
        "parda",
        "curtain",
        "🪟"
      ],
      [
        "ventilyator",
        "fan",
        "🪭"
      ]
    ]
  },
  {
    "id": "jobs",
    "uz": "Kasblar",
    "en": "Jobs",
    "icon": "👩‍⚕️",
    "color": "#e8590c",
    "words": [
      [
        "shifokor",
        "doctor",
        "🧑‍⚕️"
      ],
      [
        "o'qituvchi",
        "teacher",
        "🧑‍🏫"
      ],
      [
        "oshpaz",
        "cook",
        "🧑‍🍳"
      ],
      [
        "uchuvchi",
        "pilot",
        "🧑‍✈️"
      ],
      [
        "o't o'chiruvchi",
        "firefighter",
        "🧑‍🚒"
      ],
      [
        "politsiyachi",
        "police officer",
        "👮"
      ],
      [
        "dehqon",
        "farmer",
        "🧑‍🌾"
      ],
      [
        "rassom",
        "artist",
        "🧑‍🎨"
      ],
      [
        "hamshira",
        "nurse",
        "🧑‍⚕️"
      ],
      [
        "quruvchi",
        "builder",
        "👷"
      ],
      [
        "mexanik",
        "mechanic",
        "🧑‍🔧"
      ],
      [
        "fotograf",
        "photographer",
        "📷"
      ],
      [
        "novvoy",
        "baker",
        "🥖"
      ],
      [
        "haydovchi",
        "driver",
        "🚕"
      ],
      [
        "bog‘bon",
        "gardener",
        "🧑‍🌾"
      ],
      [
        "sartarosh",
        "hairdresser",
        "💇"
      ],
      [
        "qo‘shiqchi",
        "singer",
        "🎤"
      ],
      [
        "raqqos",
        "dancer",
        "💃"
      ],
      [
        "tikuvchi",
        "tailor",
        "🧵"
      ],
      [
        "olim",
        "scientist",
        "🧑‍🔬"
      ]
    ]
  },
  {
    "id": "nature",
    "uz": "Tabiat",
    "en": "Nature",
    "icon": "🌳",
    "color": "#37b24d",
    "words": [
      [
        "daraxt",
        "tree",
        "🌳"
      ],
      [
        "gul",
        "flower",
        "🌸"
      ],
      [
        "tog'",
        "mountain",
        "⛰️"
      ],
      [
        "dengiz",
        "sea",
        "🌊"
      ],
      [
        "yulduz",
        "star",
        "⭐"
      ],
      [
        "olov",
        "fire",
        "🔥"
      ],
      [
        "barg",
        "leaf",
        "🍃"
      ],
      [
        "qum",
        "sand",
        "🏖️"
      ],
      [
        "daryo",
        "river",
        "🏞️"
      ],
      [
        "ko‘l",
        "lake",
        "🌊"
      ],
      [
        "tosh",
        "stone",
        "🪨"
      ],
      [
        "o‘t",
        "grass",
        "🌱"
      ],
      [
        "o‘rmon",
        "forest",
        "🌳"
      ],
      [
        "orol",
        "island",
        "🏝️"
      ],
      [
        "cho‘l",
        "desert",
        "🏜️"
      ],
      [
        "sharshara",
        "waterfall",
        "🏞️"
      ],
      [
        "g‘or",
        "cave",
        "⛰️"
      ],
      [
        "tepalik",
        "hill",
        "⛰️"
      ],
      [
        "vulqon",
        "volcano",
        "🌋"
      ],
      [
        "tuproq",
        "soil",
        "🪴"
      ]
    ]
  },
  {
    "id": "birds",
    "uz": "Qushlar",
    "en": "Birds",
    "icon": "🐦",
    "color": "#4dabf7",
    "words": [
      [
        "chumchuq",
        "sparrow",
        "🐦"
      ],
      [
        "kabutar",
        "pigeon",
        "🕊️"
      ],
      [
        "burgut",
        "eagle",
        "🦅"
      ],
      [
        "boyqush",
        "owl",
        "🦉"
      ],
      [
        "o‘rdak",
        "duck",
        "🦆"
      ],
      [
        "g‘oz",
        "goose",
        "🪿"
      ],
      [
        "to‘tiqush",
        "parrot",
        "🦜"
      ],
      [
        "pingvin",
        "penguin",
        "🐧"
      ],
      [
        "tovus",
        "peacock",
        "🦚"
      ],
      [
        "flamingo",
        "flamingo",
        "🦩"
      ],
      [
        "oqqush",
        "swan",
        "🦢"
      ],
      [
        "kurka",
        "turkey",
        "🦃"
      ],
      [
        "xo‘roz",
        "rooster",
        "🐓"
      ],
      [
        "jo‘ja",
        "chick",
        "🐤"
      ],
      [
        "qarg‘a",
        "crow",
        "🐦‍⬛"
      ],
      [
        "laylak",
        "stork",
        "🐦"
      ],
      [
        "qaldirg‘och",
        "swallow",
        "🐦"
      ],
      [
        "lochin",
        "falcon",
        "🦅"
      ],
      [
        "tuyaqush",
        "ostrich",
        "🐦"
      ],
      [
        "dengiz chaykasi",
        "seagull",
        "🐦"
      ]
    ]
  },
  {
    "id": "sea",
    "uz": "Dengiz jonivorlari",
    "en": "Sea animals",
    "icon": "🐬",
    "color": "#38c172",
    "words": [
      [
        "delfin",
        "dolphin",
        "🐬"
      ],
      [
        "kit",
        "whale",
        "🐋"
      ],
      [
        "akula",
        "shark",
        "🦈"
      ],
      [
        "sakkizoyoq",
        "octopus",
        "🐙"
      ],
      [
        "qisqichbaqa",
        "crab",
        "🦀"
      ],
      [
        "meduza",
        "jellyfish",
        "🪼"
      ],
      [
        "dengiz yulduzi",
        "starfish",
        "⭐"
      ],
      [
        "dengiz toshbaqasi",
        "sea turtle",
        "🐢"
      ],
      [
        "tyulen",
        "seal",
        "🦭"
      ],
      [
        "morj",
        "walrus",
        "🦭"
      ],
      [
        "krevetka",
        "shrimp",
        "🦐"
      ],
      [
        "omar",
        "lobster",
        "🦞"
      ],
      [
        "kalmar",
        "squid",
        "🦑"
      ],
      [
        "midiyalar",
        "mussels",
        "🦪"
      ],
      [
        "ustritsa",
        "oyster",
        "🦪"
      ],
      [
        "marjon",
        "coral",
        "🪸"
      ],
      [
        "dengiz oti",
        "seahorse",
        "🐠"
      ],
      [
        "tunets",
        "tuna",
        "🐟"
      ],
      [
        "losos",
        "salmon",
        "🐟"
      ],
      [
        "skat",
        "stingray",
        "🐟"
      ]
    ]
  },
  {
    "id": "smallanimals",
    "uz": "Hasharotlar va mayda jonivorlar",
    "en": "Small creatures",
    "icon": "🦋",
    "color": "#ff9f43",
    "words": [
      [
        "kapalak",
        "butterfly",
        "🦋"
      ],
      [
        "ari",
        "bee",
        "🐝"
      ],
      [
        "chumoli",
        "ant",
        "🐜"
      ],
      [
        "pashsha",
        "fly",
        "🪰"
      ],
      [
        "chivin",
        "mosquito",
        "🦟"
      ],
      [
        "xonqizi",
        "ladybug",
        "🐞"
      ],
      [
        "chigirtka",
        "grasshopper",
        "🦗"
      ],
      [
        "qo‘ng‘iz",
        "beetle",
        "🪲"
      ],
      [
        "ninachi",
        "dragonfly",
        "🦋"
      ],
      [
        "kuya",
        "moth",
        "🦋"
      ],
      [
        "suvarak",
        "cockroach",
        "🪳"
      ],
      [
        "termit",
        "termite",
        "🐜"
      ],
      [
        "burga",
        "flea",
        "🪲"
      ],
      [
        "o‘rgimchak",
        "spider",
        "🕷️"
      ],
      [
        "chayon",
        "scorpion",
        "🦂"
      ],
      [
        "shilliqqurt",
        "snail",
        "🐌"
      ],
      [
        "chuvalchang",
        "worm",
        "🪱"
      ],
      [
        "kapalak qurti",
        "caterpillar",
        "🐛"
      ],
      [
        "qirqoyoq",
        "centipede",
        "🐛"
      ],
      [
        "kana",
        "tick",
        "🕷️"
      ]
    ]
  },
  {
    "id": "actions",
    "uz": "Harakatlar",
    "en": "Actions",
    "icon": "🏃",
    "color": "#9b6dff",
    "words": [
      [
        "yugurmoq",
        "run",
        "🏃"
      ],
      [
        "yurmoq",
        "walk",
        "🚶"
      ],
      [
        "sakramoq",
        "jump",
        "🤸"
      ],
      [
        "o‘tirmoq",
        "sit",
        "🪑"
      ],
      [
        "turmoq",
        "stand",
        "🧍"
      ],
      [
        "uxlamoq",
        "sleep",
        "😴"
      ],
      [
        "yemoq",
        "eat",
        "🍽️"
      ],
      [
        "ichmoq",
        "drink",
        "🥤"
      ],
      [
        "o‘qimoq",
        "read",
        "📖"
      ],
      [
        "yozmoq",
        "write",
        "✍️"
      ],
      [
        "suzmoq",
        "swim",
        "🏊"
      ],
      [
        "raqsga tushmoq",
        "dance",
        "💃"
      ],
      [
        "kuylamoq",
        "sing",
        "🎤"
      ],
      [
        "kulmoq",
        "laugh",
        "😆"
      ],
      [
        "yig‘lamoq",
        "cry",
        "😢"
      ],
      [
        "chizmoq",
        "draw",
        "🎨"
      ],
      [
        "eshitmoq",
        "hear",
        "👂"
      ],
      [
        "ko‘rmoq",
        "see",
        "👀"
      ],
      [
        "gapirmoq",
        "speak",
        "🗣️"
      ],
      [
        "o‘ynamoq",
        "play",
        "🧸"
      ]
    ]
  },
  {
    "id": "feelings",
    "uz": "His-tuyg‘ular va holatlar",
    "en": "Feelings",
    "icon": "😊",
    "color": "#ff6fa5",
    "words": [
      [
        "xursand",
        "happy",
        "😊"
      ],
      [
        "xafa",
        "sad",
        "😢"
      ],
      [
        "jahldor",
        "angry",
        "😠"
      ],
      [
        "qo‘rqqan",
        "scared",
        "😨"
      ],
      [
        "hayron",
        "surprised",
        "😲"
      ],
      [
        "charchagan",
        "tired",
        "😩"
      ],
      [
        "uyqusi kelgan",
        "sleepy",
        "😴"
      ],
      [
        "hayajonlangan",
        "excited",
        "🤩"
      ],
      [
        "uyalgan",
        "shy",
        "☺️"
      ],
      [
        "xotirjam",
        "calm",
        "😌"
      ],
      [
        "och",
        "hungry",
        "😋"
      ],
      [
        "chanqagan",
        "thirsty",
        "🥤"
      ],
      [
        "zerikkan",
        "bored",
        "😑"
      ],
      [
        "faxrlangan",
        "proud",
        "😎"
      ],
      [
        "xavotirlangan",
        "worried",
        "😟"
      ],
      [
        "yolg‘iz",
        "lonely",
        "😔"
      ],
      [
        "kasal",
        "sick",
        "🤒"
      ],
      [
        "sog‘lom",
        "healthy",
        "💪"
      ],
      [
        "jasur",
        "brave",
        "🦸"
      ],
      [
        "mehribon",
        "kind",
        "🥰"
      ]
    ]
  },
  {
    "id": "shapes",
    "uz": "Shakllar va o‘lchamlar",
    "en": "Shapes and sizes",
    "icon": "🔺",
    "color": "#4dabf7",
    "words": [
      [
        "doira",
        "circle",
        "🔴"
      ],
      [
        "kvadrat",
        "square",
        "🟦"
      ],
      [
        "uchburchak",
        "triangle",
        "🔺"
      ],
      [
        "to‘g‘ri to‘rtburchak",
        "rectangle",
        "▭"
      ],
      [
        "oval",
        "oval",
        "⬭"
      ],
      [
        "romb",
        "diamond",
        "🔶"
      ],
      [
        "yulduz shakli",
        "star shape",
        "⭐"
      ],
      [
        "yurak shakli",
        "heart shape",
        "❤️"
      ],
      [
        "kub",
        "cube",
        "🧊"
      ],
      [
        "shar",
        "sphere",
        "⚽"
      ],
      [
        "konus",
        "cone",
        "🍦"
      ],
      [
        "silindr",
        "cylinder",
        "🥫"
      ],
      [
        "chiziq",
        "line",
        "➖"
      ],
      [
        "nuqta",
        "dot",
        "⚫"
      ],
      [
        "katta",
        "big",
        "🐘"
      ],
      [
        "kichik",
        "small",
        "🐜"
      ],
      [
        "uzun",
        "long",
        "📏"
      ],
      [
        "kalta",
        "short",
        "📏"
      ],
      [
        "keng",
        "wide",
        "↔️"
      ],
      [
        "tor",
        "narrow",
        "↕️"
      ]
    ]
  },
  {
    "id": "calendar",
    "uz": "Kalendar va vaqt",
    "en": "Calendar and time",
    "icon": "📅",
    "color": "#38c172",
    "words": [
      [
        "dushanba",
        "Monday",
        "📅"
      ],
      [
        "seshanba",
        "Tuesday",
        "📅"
      ],
      [
        "chorshanba",
        "Wednesday",
        "📅"
      ],
      [
        "payshanba",
        "Thursday",
        "📅"
      ],
      [
        "juma",
        "Friday",
        "📅"
      ],
      [
        "shanba",
        "Saturday",
        "📅"
      ],
      [
        "yakshanba",
        "Sunday",
        "📅"
      ],
      [
        "yanvar",
        "January",
        "❄️"
      ],
      [
        "fevral",
        "February",
        "❄️"
      ],
      [
        "mart",
        "March",
        "🌱"
      ],
      [
        "aprel",
        "April",
        "🌷"
      ],
      [
        "may",
        "May",
        "🌸"
      ],
      [
        "iyun",
        "June",
        "☀️"
      ],
      [
        "iyul",
        "July",
        "🏖️"
      ],
      [
        "avgust",
        "August",
        "🌻"
      ],
      [
        "sentabr",
        "September",
        "🍂"
      ],
      [
        "oktabr",
        "October",
        "🍁"
      ],
      [
        "noyabr",
        "November",
        "🌧️"
      ],
      [
        "dekabr",
        "December",
        "⛄"
      ],
      [
        "bugun",
        "today",
        "📅"
      ],
      [
        "ertaga",
        "tomorrow",
        "📅"
      ],
      [
        "kecha",
        "yesterday",
        "📅"
      ],
      [
        "ertalab",
        "morning",
        "🌅"
      ],
      [
        "kechqurun",
        "evening",
        "🌆"
      ],
      [
        "tun",
        "night",
        "🌙"
      ]
    ]
  },
  {
    "id": "hygiene",
    "uz": "Tozalik va salomatlik",
    "en": "Hygiene and health",
    "icon": "🪥",
    "color": "#ff9f43",
    "words": [
      [
        "sovun",
        "soap",
        "🧼"
      ],
      [
        "tish cho‘tkasi",
        "toothbrush",
        "🪥"
      ],
      [
        "tish pastasi",
        "toothpaste",
        "🪥"
      ],
      [
        "sochiq",
        "towel",
        "🧺"
      ],
      [
        "taroq",
        "comb",
        "💇"
      ],
      [
        "shampun",
        "shampoo",
        "🧴"
      ],
      [
        "dush",
        "shower",
        "🚿"
      ],
      [
        "qo‘l yuvmoq",
        "wash hands",
        "🧼"
      ],
      [
        "tish yuvmoq",
        "brush teeth",
        "🪥"
      ],
      [
        "yuz yuvmoq",
        "wash face",
        "💧"
      ],
      [
        "toza",
        "clean",
        "✨"
      ],
      [
        "kir",
        "dirty",
        "🦠"
      ],
      [
        "salfetka",
        "tissue",
        "🧻"
      ],
      [
        "hojatxona",
        "toilet",
        "🚽"
      ],
      [
        "rakovina",
        "sink",
        "🚰"
      ],
      [
        "termometr",
        "thermometer",
        "🌡️"
      ],
      [
        "bint",
        "bandage",
        "🩹"
      ],
      [
        "niqob",
        "face mask",
        "😷"
      ],
      [
        "tibbiyot qutisi",
        "first aid kit",
        "🩹"
      ],
      [
        "dam olmoq",
        "rest",
        "🛌"
      ]
    ]
  },
  {
    "id": "sports",
    "uz": "Sport",
    "en": "Sports",
    "icon": "⚽",
    "color": "#9b6dff",
    "words": [
      [
        "futbol",
        "football",
        "⚽"
      ],
      [
        "basketbol",
        "basketball",
        "🏀"
      ],
      [
        "tennis",
        "tennis",
        "🎾"
      ],
      [
        "voleybol",
        "volleyball",
        "🏐"
      ],
      [
        "badminton",
        "badminton",
        "🏸"
      ],
      [
        "suzish",
        "swimming",
        "🏊"
      ],
      [
        "yugurish",
        "running",
        "🏃"
      ],
      [
        "velosport",
        "cycling",
        "🚴"
      ],
      [
        "gimnastika",
        "gymnastics",
        "🤸"
      ],
      [
        "chang‘i sporti",
        "skiing",
        "⛷️"
      ],
      [
        "konkida uchish",
        "skating",
        "⛸️"
      ],
      [
        "boks",
        "boxing",
        "🥊"
      ],
      [
        "kurash",
        "wrestling",
        "🤼"
      ],
      [
        "shaxmat",
        "chess",
        "♟️"
      ],
      [
        "stol tennisi",
        "table tennis",
        "🏓"
      ],
      [
        "golf",
        "golf",
        "⛳"
      ],
      [
        "xokkey",
        "hockey",
        "🏒"
      ],
      [
        "beysbol",
        "baseball",
        "⚾"
      ],
      [
        "kamondan otish",
        "archery",
        "🏹"
      ],
      [
        "bouling",
        "bowling",
        "🎳"
      ]
    ]
  },
  {
    "id": "places",
    "uz": "Shahardagi joylar",
    "en": "Places",
    "icon": "🏙️",
    "color": "#ff6fa5",
    "words": [
      [
        "bog‘",
        "park",
        "🌳"
      ],
      [
        "do‘kon",
        "shop",
        "🏪"
      ],
      [
        "kasalxona",
        "hospital",
        "🏥"
      ],
      [
        "kutubxona",
        "library",
        "📚"
      ],
      [
        "hayvonot bog‘i",
        "zoo",
        "🦁"
      ],
      [
        "muzey",
        "museum",
        "🏛️"
      ],
      [
        "aeroport",
        "airport",
        "✈️"
      ],
      [
        "vokzal",
        "train station",
        "🚉"
      ],
      [
        "avtobus bekati",
        "bus stop",
        "🚏"
      ],
      [
        "restoran",
        "restaurant",
        "🍽️"
      ],
      [
        "kafe",
        "cafe",
        "☕"
      ],
      [
        "bozor",
        "market",
        "🛍️"
      ],
      [
        "dorixona",
        "pharmacy",
        "💊"
      ],
      [
        "pochta",
        "post office",
        "🏤"
      ],
      [
        "bank",
        "bank",
        "🏦"
      ],
      [
        "ko‘prik",
        "bridge",
        "🌉"
      ],
      [
        "ko‘cha",
        "street",
        "🛣️"
      ],
      [
        "stadion",
        "stadium",
        "🏟️"
      ],
      [
        "kinoteatr",
        "cinema",
        "🎬"
      ],
      [
        "bolalar maydonchasi",
        "playground",
        "🛝"
      ]
    ]
  },
  {
    "id": "kitchen",
    "uz": "Oshxona",
    "en": "Kitchen",
    "icon": "🍽️",
    "color": "#4dabf7",
    "words": [
      [
        "qoshiq",
        "spoon",
        "🥄"
      ],
      [
        "sanchqi",
        "fork",
        "🍴"
      ],
      [
        "pichoq",
        "knife",
        "🔪"
      ],
      [
        "likopcha",
        "plate",
        "🍽️"
      ],
      [
        "piyola",
        "cup",
        "☕"
      ],
      [
        "stakan",
        "glass",
        "🥛"
      ],
      [
        "kosa",
        "bowl",
        "🥣"
      ],
      [
        "choynak",
        "teapot",
        "🫖"
      ],
      [
        "qozon",
        "pot",
        "🍲"
      ],
      [
        "tova",
        "pan",
        "🍳"
      ],
      [
        "pech",
        "oven",
        "🍞"
      ],
      [
        "mikroto‘lqinli pech",
        "microwave",
        "🍲"
      ],
      [
        "chovli",
        "strainer",
        "🥣"
      ],
      [
        "taxtakach",
        "cutting board",
        "🪵"
      ],
      [
        "kapgir",
        "spatula",
        "🍳"
      ],
      [
        "patnis",
        "tray",
        "🍽️"
      ],
      [
        "banka",
        "jar",
        "🫙"
      ],
      [
        "butilka",
        "bottle",
        "🍼"
      ],
      [
        "fartuk",
        "apron",
        "👕"
      ],
      [
        "oshxona tarozisi",
        "kitchen scale",
        "⚖️"
      ]
    ]
  },
  {
    "id": "music",
    "uz": "Musiqa va san’at",
    "en": "Music and art",
    "icon": "🎵",
    "color": "#38c172",
    "words": [
      [
        "pianino",
        "piano",
        "🎹"
      ],
      [
        "skripka",
        "violin",
        "🎻"
      ],
      [
        "nay",
        "flute",
        "🪈"
      ],
      [
        "karnay",
        "trumpet",
        "🎺"
      ],
      [
        "saksofon",
        "saxophone",
        "🎷"
      ],
      [
        "akkordeon",
        "accordion",
        "🪗"
      ],
      [
        "mikrofon",
        "microphone",
        "🎤"
      ],
      [
        "quloqchin",
        "headphones",
        "🎧"
      ],
      [
        "qo‘shiq",
        "song",
        "🎵"
      ],
      [
        "musiqa",
        "music",
        "🎶"
      ],
      [
        "raqs",
        "dance",
        "💃"
      ],
      [
        "ritm",
        "rhythm",
        "🥁"
      ],
      [
        "nota",
        "note",
        "🎵"
      ],
      [
        "konsert",
        "concert",
        "🎤"
      ],
      [
        "sahna",
        "stage",
        "🎭"
      ],
      [
        "rasm",
        "picture",
        "🖼️"
      ],
      [
        "haykal",
        "statue",
        "🗿"
      ],
      [
        "palitra",
        "palette",
        "🎨"
      ],
      [
        "rangli qalam",
        "crayon",
        "🖍️"
      ],
      [
        "san’at",
        "art",
        "🎨"
      ]
    ]
  },
  {
    "id": "garden",
    "uz": "Bog‘ va o‘simliklar",
    "en": "Garden and plants",
    "icon": "🌱",
    "color": "#ff9f43",
    "words": [
      [
        "urug‘",
        "seed",
        "🌱"
      ],
      [
        "ildiz",
        "root",
        "🌱"
      ],
      [
        "poya",
        "stem",
        "🌿"
      ],
      [
        "g‘uncha",
        "bud",
        "🌷"
      ],
      [
        "atirgul",
        "rose",
        "🌹"
      ],
      [
        "lola",
        "tulip",
        "🌷"
      ],
      [
        "kungaboqar",
        "sunflower",
        "🌻"
      ],
      [
        "moychechak",
        "daisy",
        "🌼"
      ],
      [
        "kaktus",
        "cactus",
        "🌵"
      ],
      [
        "bambuk",
        "bamboo",
        "🎍"
      ],
      [
        "palma",
        "palm tree",
        "🌴"
      ],
      [
        "archa",
        "fir tree",
        "🌲"
      ],
      [
        "eman",
        "oak",
        "🌳"
      ],
      [
        "butazor",
        "bush",
        "🌿"
      ],
      [
        "qo‘ziqorin",
        "mushroom",
        "🍄"
      ],
      [
        "gul tuvagi",
        "flowerpot",
        "🪴"
      ],
      [
        "suv sepgich",
        "watering can",
        "🚿"
      ],
      [
        "belkurak",
        "shovel",
        "🪏"
      ],
      [
        "bog‘ qaychisi",
        "pruning shears",
        "✂️"
      ],
      [
        "nihol",
        "seedling",
        "🌱"
      ]
    ]
  },
  {
    "id": "phrases",
    "uz": "Kundalik iboralar",
    "en": "Daily phrases",
    "icon": "💬",
    "color": "#9b6dff",
    "words": [
      [
        "salom",
        "hello",
        "👋"
      ],
      [
        "xayr",
        "goodbye",
        "👋"
      ],
      [
        "rahmat",
        "thank you",
        "🙏"
      ],
      [
        "iltimos",
        "please",
        "🙏"
      ],
      [
        "kechirasiz",
        "sorry",
        "🙇"
      ],
      [
        "ha",
        "yes",
        "✅"
      ],
      [
        "yo‘q",
        "no",
        "❌"
      ],
      [
        "xayrli tong",
        "good morning",
        "🌅"
      ],
      [
        "xayrli tun",
        "good night",
        "🌙"
      ],
      [
        "qalaysiz?",
        "how are you?",
        "😊"
      ],
      [
        "men yaxshiman",
        "I am fine",
        "😊"
      ],
      [
        "ismingiz nima?",
        "what is your name?",
        "💬"
      ],
      [
        "mening ismim...",
        "my name is...",
        "🧒"
      ],
      [
        "marhamat",
        "you are welcome",
        "🤝"
      ],
      [
        "ko‘rishguncha",
        "see you",
        "👋"
      ],
      [
        "yordam bering",
        "help me",
        "🙋"
      ],
      [
        "tushundim",
        "I understand",
        "👍"
      ],
      [
        "bilmayman",
        "I do not know",
        "🤷"
      ],
      [
        "yana bir marta",
        "one more time",
        "🔁"
      ],
      [
        "barakalla",
        "well done",
        "👏"
      ]
    ]
  },
  {
    "id": "wild",
    "uz": "Yovvoyi hayvonlar",
    "en": "Wild animals",
    "icon": "🦒",
    "color": "#ff9f43",
    "words": [
      [
        "karkidon",
        "rhinoceros",
        "🦏"
      ],
      [
        "begemot",
        "hippopotamus",
        "🦛"
      ],
      [
        "kenguru",
        "kangaroo",
        "🦘"
      ],
      [
        "koala",
        "koala",
        "🐨"
      ],
      [
        "panda",
        "panda",
        "🐼"
      ],
      [
        "gorilla",
        "gorilla",
        "🦍"
      ],
      [
        "orangutan",
        "orangutan",
        "🦧"
      ],
      [
        "timsoh",
        "crocodile",
        "🐊"
      ],
      [
        "ilon",
        "snake",
        "🐍"
      ],
      [
        "kaltakesak",
        "lizard",
        "🦎"
      ],
      [
        "toshbaqa",
        "turtle",
        "🐢"
      ],
      [
        "qoplon",
        "leopard",
        "🐆"
      ],
      [
        "kiyik",
        "deer",
        "🦌"
      ],
      [
        "tuya",
        "camel",
        "🐪"
      ],
      [
        "lama",
        "llama",
        "🦙"
      ],
      [
        "tipratikan",
        "hedgehog",
        "🦔"
      ],
      [
        "olmaxon",
        "squirrel",
        "🐿️"
      ],
      [
        "yenot",
        "raccoon",
        "🦝"
      ],
      [
        "qunduz",
        "beaver",
        "🦫"
      ],
      [
        "suvsar",
        "otter",
        "🦦"
      ]
    ]
  },
  {
    "id": "farm",
    "uz": "Ferma va qishloq",
    "en": "Farm",
    "icon": "🚜",
    "color": "#38c172",
    "words": [
      [
        "ferma",
        "farm",
        "🚜"
      ],
      [
        "molxona",
        "barn",
        "🏚️"
      ],
      [
        "dala",
        "field",
        "🌾"
      ],
      [
        "pichan",
        "hay",
        "🌾"
      ],
      [
        "bug‘doy",
        "wheat",
        "🌾"
      ],
      [
        "don",
        "grain",
        "🌾"
      ],
      [
        "hosil",
        "harvest",
        "🧺"
      ],
      [
        "savat",
        "basket",
        "🧺"
      ],
      [
        "chelak",
        "bucket",
        "🪣"
      ],
      [
        "panjara",
        "fence",
        "🪵"
      ],
      [
        "darvoza",
        "gate",
        "🚪"
      ],
      [
        "buzoq",
        "calf",
        "🐄"
      ],
      [
        "qo‘zichoq",
        "lamb",
        "🐑"
      ],
      [
        "toychoq",
        "foal",
        "🐴"
      ],
      [
        "uloq",
        "kid goat",
        "🐐"
      ],
      [
        "o‘rdakcha",
        "duckling",
        "🦆"
      ],
      [
        "asalarilar uyasi",
        "beehive",
        "🐝"
      ],
      [
        "arava",
        "cart",
        "🛒"
      ],
      [
        "quduq",
        "well",
        "💧"
      ],
      [
        "somon",
        "straw",
        "🌾"
      ]
    ]
  },
  {
    "id": "routine",
    "uz": "Kun tartibi",
    "en": "Daily routine",
    "icon": "⏰",
    "color": "#4dabf7",
    "words": [
      [
        "uyg‘onmoq",
        "wake up",
        "⏰"
      ],
      [
        "o‘rindan turmoq",
        "get up",
        "🛏️"
      ],
      [
        "kiyinmoq",
        "get dressed",
        "👕"
      ],
      [
        "nonushta qilmoq",
        "have breakfast",
        "🍳"
      ],
      [
        "maktabga bormoq",
        "go to school",
        "🏫"
      ],
      [
        "tushlik qilmoq",
        "have lunch",
        "🍲"
      ],
      [
        "uyga qaytmoq",
        "go home",
        "🏠"
      ],
      [
        "kitob o‘qimoq",
        "read a book",
        "📚"
      ],
      [
        "rasm chizmoq",
        "draw a picture",
        "🎨"
      ],
      [
        "uy vazifasi",
        "homework",
        "📓"
      ],
      [
        "sayr qilmoq",
        "take a walk",
        "🚶"
      ],
      [
        "o‘yin o‘ynamoq",
        "play a game",
        "🎮"
      ],
      [
        "musiqa tinglamoq",
        "listen to music",
        "🎧"
      ],
      [
        "kechki ovqat",
        "dinner",
        "🍽️"
      ],
      [
        "cho‘milmoq",
        "take a bath",
        "🛁"
      ],
      [
        "tish tozalamoq",
        "brush your teeth",
        "🪥"
      ],
      [
        "pijama kiymoq",
        "put on pajamas",
        "👕"
      ],
      [
        "uxlashga yotmoq",
        "go to bed",
        "🛌"
      ],
      [
        "dam olmoq",
        "relax",
        "😌"
      ],
      [
        "xonani yig‘ishtirmoq",
        "tidy up",
        "🧹"
      ]
    ]
  },
  {
    "id": "seasons",
    "uz": "Fasllar va tabiat hodisalari",
    "en": "Seasons",
    "icon": "🍂",
    "color": "#e64980",
    "words": [
      [
        "bahor",
        "spring",
        "🌷"
      ],
      [
        "yoz",
        "summer",
        "☀️"
      ],
      [
        "kuz",
        "autumn",
        "🍂"
      ],
      [
        "qish",
        "winter",
        "⛄"
      ],
      [
        "qor parchasi",
        "snowflake",
        "❄️"
      ],
      [
        "muz",
        "ice",
        "🧊"
      ],
      [
        "qor odam",
        "snowman",
        "⛄"
      ],
      [
        "muzlagan",
        "frozen",
        "🥶"
      ],
      [
        "quyosh nuri",
        "sunshine",
        "☀️"
      ],
      [
        "soyabon",
        "umbrella",
        "☂️"
      ],
      [
        "ko‘lmak",
        "puddle",
        "💧"
      ],
      [
        "yomg‘ir tomchisi",
        "raindrop",
        "💧"
      ],
      [
        "gullash",
        "bloom",
        "🌸"
      ],
      [
        "kurtak",
        "sprout",
        "🌱"
      ],
      [
        "quruq",
        "dry",
        "🏜️"
      ],
      [
        "nam",
        "wet",
        "💦"
      ],
      [
        "soyali joy",
        "shade",
        "🌳"
      ],
      [
        "shabada",
        "breeze",
        "🍃"
      ],
      [
        "sovuq qirov",
        "frost",
        "❄️"
      ],
      [
        "to‘kilgan barglar",
        "fallen leaves",
        "🍂"
      ]
    ]
  },
  {
    "id": "opposites",
    "uz": "Qarama-qarshi so‘zlar",
    "en": "Opposites",
    "icon": "↔️",
    "color": "#ff9f43",
    "words": [
      [
        "baland",
        "tall",
        "🦒"
      ],
      [
        "past bo‘yli",
        "short",
        "🐁"
      ],
      [
        "tez",
        "fast",
        "🐆"
      ],
      [
        "sekin",
        "slow",
        "🐢"
      ],
      [
        "og‘ir",
        "heavy",
        "🏋️"
      ],
      [
        "yengil",
        "light",
        "🪶"
      ],
      [
        "ochiq",
        "open",
        "🚪"
      ],
      [
        "yopiq",
        "closed",
        "🔒"
      ],
      [
        "yangi",
        "new",
        "✨"
      ],
      [
        "eski",
        "old",
        "📜"
      ],
      [
        "to‘la",
        "full",
        "🥛"
      ],
      [
        "bo‘sh",
        "empty",
        "🫙"
      ],
      [
        "qattiq",
        "hard",
        "🪨"
      ],
      [
        "yumshoq",
        "soft",
        "🧸"
      ],
      [
        "yuqori",
        "up",
        "⬆️"
      ],
      [
        "pastga",
        "down",
        "⬇️"
      ],
      [
        "yaqin",
        "near",
        "📍"
      ],
      [
        "uzoq",
        "far",
        "🔭"
      ],
      [
        "yorug‘",
        "bright",
        "💡"
      ],
      [
        "qorong‘i",
        "dark",
        "🌑"
      ]
    ]
  },
  {
    "id": "accessories",
    "uz": "Aksessuarlar",
    "en": "Accessories",
    "icon": "🎒",
    "color": "#38c172",
    "words": [
      [
        "ryukzak",
        "backpack",
        "🎒"
      ],
      [
        "sumkacha",
        "handbag",
        "👜"
      ],
      [
        "hamyon",
        "wallet",
        "👛"
      ],
      [
        "uzuk",
        "ring",
        "💍"
      ],
      [
        "bilaguzuk",
        "bracelet",
        "📿"
      ],
      [
        "marjon",
        "necklace",
        "📿"
      ],
      [
        "sirg‘a",
        "earring",
        "💎"
      ],
      [
        "soat",
        "watch",
        "⌚"
      ],
      [
        "soch bog‘ichi",
        "hair tie",
        "🎀"
      ],
      [
        "soch qisqichi",
        "hair clip",
        "🎀"
      ],
      [
        "bant",
        "bow",
        "🎀"
      ],
      [
        "quyosh ko‘zoynagi",
        "sunglasses",
        "🕶️"
      ],
      [
        "ro‘mol",
        "headscarf",
        "🧣"
      ],
      [
        "nishon",
        "badge",
        "🏅"
      ],
      [
        "kalit osma",
        "keychain",
        "🔑"
      ],
      [
        "qo‘l sumkasi",
        "purse",
        "👛"
      ],
      [
        "yomg‘ir soyaboni",
        "umbrella",
        "☂️"
      ],
      [
        "sport sumkasi",
        "sports bag",
        "🎒"
      ],
      [
        "soch tasmasi",
        "headband",
        "🎀"
      ],
      [
        "quloqchin",
        "earmuffs",
        "🎧"
      ]
    ]
  },
  {
    "id": "sweets",
    "uz": "Shirinliklar va ichimliklar",
    "en": "Sweets and drinks",
    "icon": "🍭",
    "color": "#4dabf7",
    "words": [
      [
        "konfet",
        "candy",
        "🍬"
      ],
      [
        "lolipop",
        "lollipop",
        "🍭"
      ],
      [
        "ponchik",
        "doughnut",
        "🍩"
      ],
      [
        "keks",
        "cupcake",
        "🧁"
      ],
      [
        "pirog",
        "pie",
        "🥧"
      ],
      [
        "vafli",
        "waffle",
        "🧇"
      ],
      [
        "quymoq",
        "pancake",
        "🥞"
      ],
      [
        "puding",
        "pudding",
        "🍮"
      ],
      [
        "murabbo",
        "jam",
        "🫙"
      ],
      [
        "shakar",
        "sugar",
        "🧂"
      ],
      [
        "shirinlik",
        "dessert",
        "🍨"
      ],
      [
        "meva sharbati",
        "juice",
        "🧃"
      ],
      [
        "suv",
        "water",
        "💧"
      ],
      [
        "choy",
        "tea",
        "🍵"
      ],
      [
        "kakao",
        "cocoa",
        "☕"
      ],
      [
        "limonad",
        "lemonade",
        "🍋"
      ],
      [
        "sutli kokteyl",
        "milkshake",
        "🥤"
      ],
      [
        "smuzi",
        "smoothie",
        "🥤"
      ],
      [
        "kompot",
        "fruit drink",
        "🧃"
      ],
      [
        "marmelad",
        "fruit jelly",
        "🍬"
      ]
    ]
  },
  {
    "id": "technology",
    "uz": "Texnologiya",
    "en": "Technology",
    "icon": "💻",
    "color": "#e64980",
    "words": [
      [
        "kompyuter",
        "computer",
        "💻"
      ],
      [
        "noutbuk",
        "laptop",
        "💻"
      ],
      [
        "telefon",
        "phone",
        "📱"
      ],
      [
        "planshet",
        "tablet",
        "📱"
      ],
      [
        "klaviatura",
        "keyboard",
        "⌨️"
      ],
      [
        "sichqoncha",
        "mouse",
        "🖱️"
      ],
      [
        "ekran",
        "screen",
        "🖥️"
      ],
      [
        "printer",
        "printer",
        "🖨️"
      ],
      [
        "kamera",
        "camera",
        "📷"
      ],
      [
        "batareya",
        "battery",
        "🔋"
      ],
      [
        "zaryadlagich",
        "charger",
        "🔌"
      ],
      [
        "dinamik",
        "speaker",
        "🔊"
      ],
      [
        "pult",
        "remote control",
        "🎮"
      ],
      [
        "robot",
        "robot",
        "🤖"
      ],
      [
        "internet",
        "internet",
        "🌐"
      ],
      [
        "xabar",
        "message",
        "💬"
      ],
      [
        "video",
        "video",
        "📹"
      ],
      [
        "fayl",
        "file",
        "📄"
      ],
      [
        "papka",
        "folder",
        "📁"
      ],
      [
        "parol",
        "password",
        "🔐"
      ]
    ]
  },
  {
    "id": "celebrations",
    "uz": "Bayramlar",
    "en": "Celebrations",
    "icon": "🎉",
    "color": "#ff9f43",
    "words": [
      [
        "bayram",
        "holiday",
        "🎉"
      ],
      [
        "tug‘ilgan kun",
        "birthday",
        "🎂"
      ],
      [
        "sovg‘a",
        "gift",
        "🎁"
      ],
      [
        "sham",
        "candle",
        "🕯️"
      ],
      [
        "bayram shari",
        "party balloon",
        "🎈"
      ],
      [
        "tabriknoma",
        "greeting card",
        "💌"
      ],
      [
        "taklifnoma",
        "invitation",
        "✉️"
      ],
      [
        "bezatish",
        "decoration",
        "🎊"
      ],
      [
        "mehmon",
        "guest",
        "👋"
      ],
      [
        "ziyofat",
        "party",
        "🎉"
      ],
      [
        "tort",
        "cake",
        "🎂"
      ],
      [
        "musiqa",
        "music",
        "🎵"
      ],
      [
        "raqs",
        "dance",
        "💃"
      ],
      [
        "konfetti",
        "confetti",
        "🎊"
      ],
      [
        "mushakbozlik",
        "fireworks",
        "🎆"
      ],
      [
        "yangi yil",
        "New Year",
        "🎄"
      ],
      [
        "niyat",
        "wish",
        "🌟"
      ],
      [
        "gul dastasi",
        "bouquet",
        "💐"
      ],
      [
        "surat",
        "photo",
        "📸"
      ],
      [
        "xotira",
        "memory",
        "💝"
      ]
    ]
  }
];
let TOPICS = JSON.parse(JSON.stringify(DEFAULT_TOPICS));
const COLORS = ['#ff6fa5','#ff9f43','#4dabf7','#9b6dff','#38c172','#f59f00'];

/* ================= HOLAT (brauzerda saqlanadi) ================= */
const $ = s => document.querySelector(s);
const app = $('#app');
let S = {};
try { S = JSON.parse(localStorage.getItem('tilbola') || '{}'); } catch (e) { S = {}; }
S.learned = S.learned || {}; S.stars = S.stars || 0;
if (/[?&]demo/.test(location.search)) { TOPICS.slice(0,5).forEach(t => S.learned[t.id] = true); S.stars = Math.max(S.stars, 27); }
function save() { try { localStorage.setItem('tilbola', JSON.stringify(S)); } catch (e) {} showStars(); }
function showStars(pop) { const el = $('#stars'); el.textContent = S.stars; if (pop) { const b = el.parentElement; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } }
function addStars(n) { S.stars += n; save(); showStars(true); }
const topic = id => TOPICS.find(t => t.id === id);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Ovoz: voice.js ichida (kompyuter ovozi) */

/* ================= KONFETTI ================= */
function confetti(n = 30) {
  const box = $('#confetti'); const em = ['⭐','🎉','🎈','✨','💖','🌟','🍭'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.textContent = em[Math.random() * em.length | 0];
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDuration = 1.8 + Math.random() * 1.8 + 's';
    s.style.fontSize = 22 + Math.random() * 26 + 'px';
    box.appendChild(s); setTimeout(() => s.remove(), 4000);
  }
}

/* ================= MARSHRUT ================= */
let cleanup = () => {}; let routeId = 0;
const later = (fn, ms) => { const r = routeId; setTimeout(() => { if (r === routeId) fn(); }, ms); };
window.addEventListener('hashchange', route);
function go(h) { location.hash = h; }
function route() {
  routeId++; cleanup(); cleanup = () => {};
  stopSpeech();
  const [, view, id, id2] = (location.hash || '#/').split('/');
  window.scrollTo(0, 0);
  const t = id && topic(id);
  switch (view) {
    case 'learn':  return t ? learnView(t) : topicList('learn');
    case 'song':   return t ? songView(t) : go('#/');
    case 'write':  return t ? writeView(t) : topicList('write');
    case 'game':   return !id ? gameHub() : !id2 ? gameTopics(id) : runGame(id, id2);
    case 'lessons': return lessonsView();
    case 'books':   return booksView();
    case 'teacher': return teacherView();
    default:       return homeView();
  }
}

/* ================= BOSH SAHIFA ================= */
const MENU = [
  { id:'learn',   n:1, href:'#/learn',   bg:'bg1', ic:'📚', t:'Yodlaymiz',    s:'Rasm ko\x27r, so\x27zni eshit<br>va qo\x27shiq ayt' },
  { id:'write',   n:2, href:'#/write',   bg:'bg2', ic:'✏️', t:'Yozamiz',      s:'Inglizcha so\x27zning<br>o\x27zbekchasini yoz' },
  { id:'game',    n:3, href:'#/game',    bg:'bg3', ic:'🎮', t:'O\x27ynaymiz',   s:'5 xil qiziqarli o\x27yin' },
  { id:'lessons', n:4, href:'#/lessons', bg:'bg4', ic:'🎬', t:'Video darslar', s:'Qiziqarli videolarni<br>tomosha qil' },
  { id:'books',   n:5, href:'#/books',   bg:'bg5', ic:'📖', t:'Darsliklar',   s:'Kitob va mashqlarni<br>och' },
];
function homeView() {
  app.innerHTML = `
  <section class="hero">
    <div class="mascot-row">
      <div class="mascot" id="mascot" title="Bos meni!">🦉</div>
      <div class="speech" id="speech">Salom, do'stim! 👋</div>
    </div>
    <h1 class="title"><span>Ingliz</span> <span>tilini</span> <span>o'ynab</span> <span>o'rganamiz!</span></h1>
    <p class="sub">Rasmlarni ko'r, so'zlarni eshit, qo'shiq ayt va o'yna! 🎶</p>
    <div class="menu">${MENU.filter(m => !(S.hidden||{})[m.id]).map(m => `<a class="big-btn ${m.bg}" href="${m.href}"><span class="num">${m.n}</span><span class="ic">${m.ic}</span><b>${m.t}</b><small>${m.s}</small></a>`).join('')}
    </div>
    <a class="teacher-link" href="#/teacher">👩‍🏫 O'qituvchi / ota-ona</a>
  </section>`;
  const phrases = ['Salom, do\'stim! 👋', 'Hello! 👋', 'Keling, o\'ynaymiz! 🎈', "Let's learn! ⭐", 'Barakalla! 🌟'];
  let i = 0; const sp = $('#speech');
  const tm = setInterval(() => { i = (i + 1) % phrases.length; sp.textContent = phrases[i]; }, 3000);
  cleanup = () => clearInterval(tm);
  $('#mascot').onclick = () => { say('Hello! Let us learn English!'); confetti(14); };
}

/* ================= MAVZULAR RO'YXATI ================= */
function topicList(mode) {
  const meta = {
    learn: { h: "📚 Yodlaymiz", s: "Mavzuni tanla va yangi so'zlarni o'rgan" },
    write: { h: "✏️ Yozamiz", s: "Mavzuni tanla va tarjimasini yoz" },
    game:  { h: "🎮 O'ynaymiz", s: "Mavzuni tanla va o'yna" },
  }[mode];
  const learnedCount = TOPICS.filter(t => S.learned[t.id]).length;
  let html = `<a class="back" href="#/">⬅ Bosh sahifa</a><h2>${meta.h}</h2><p class="sub">${meta.s}</p>`;
  if (mode !== 'learn' && !learnedCount)
    html += `<div class="notice">Avval <a href="#/learn">“Yodlaymiz”</a> bo'limida so'zlarni o'rgansang, o'yin osonroq bo'ladi 😊</div>`;
  html += '<div class="topics">' + TOPICS.filter(t => t.words.length).map((t, i) => {
    const ok = !!S.learned[t.id];
    const locked = false;
    const href = locked ? '#/learn/' + t.id : `#/${mode}/${t.id}`;
    return `<a class="topic ${locked ? 'locked' : ''}" style="--c:${t.color};--i:${i}" href="${href}">
      <span class="badge">${locked ? '🔒' : ok ? '✅' : ''}</span>
      <span class="ic">${t.icon}</span><b>${t.uz}</b><small>${t.en} · ${t.words.length} ta so'z</small></a>`;
  }).join('') + '</div>';
  app.innerHTML = html;
}

/* ================= 1) YODLASH ================= */
function learnView(t) {
  let i = 0; const seen = new Set();
  const draw = () => {
    const w = t.words[i]; seen.add(i);
    app.innerHTML = `
    <a class="back" href="#/learn">⬅ Mavzular</a>
    <h2>${t.icon} ${t.uz}</h2>
    <p class="sub">So‘z ${i+1} / ${t.words.length} · ${seen.size} ta ko‘rildi</p><div class="progress"><i style="width:${seen.size/t.words.length*100}%"></i></div><div class="dots">${t.words.map((_, k) => `<i class="${k === i ? 'cur' : seen.has(k) ? 'on' : ''}"></i>`).join('')}</div>
    <div class="card">
      <div class="pic" id="pic">${t.id === "alphabet" ? `<span class="alphabet-letter">${w[1]} ${w[1].toLowerCase()}</span>` : pic(w)}</div>
      <div class="en">${w[1]}</div>${t.id === "alphabet" ? `<div class="alphabet-example">${pic(w)} ${["Apple","Ball","Cat","Dog","Elephant","Fish","Grapes","House","Ice cream","Juice","Kite","Lion","Moon","Nest","Orange","Penguin","Queen","Rainbow","Sun","Tiger","Umbrella","Violin","Whale","Xylophone","Yo-yo","Zebra"][i]}</div>` : ""}
      <div class="uz">${w[0]}</div>
      <div class="row">
        <button class="btn ghost" id="prev" ${i === 0 ? 'disabled' : ''}>⬅</button>
        <button class="btn speaker" id="spk" title="Eshitish">🔊</button>
        <button class="btn" id="next">${i === t.words.length - 1 ? 'Tayyor! 🎉' : 'Keyingi ➡'}</button>
      </div>
    </div>`;
    const example = ["Apple","Ball","Cat","Dog","Elephant","Fish","Grapes","House","Ice cream","Juice","Kite","Lion","Moon","Nest","Orange","Penguin","Queen","Rainbow","Sun","Tiger","Umbrella","Violin","Whale","Xylophone","Yo-yo","Zebra"][i];
    const talk = () => say(t.id === "alphabet" && example ? w[1] + ". " + example : w[1]);
    $('#spk').onclick = talk; $('#pic').onclick = talk;
    $('#prev').onclick = () => { stopSpeech(); i--; draw(); };
    $('#next').onclick = () => {
      if (i < t.words.length - 1) { stopSpeech(); i++; draw(); }
      else { const first = !S.learned[t.id]; S.learned[t.id] = true; if (first) S.stars += 5; save(); showStars(true); confetti(40); go('#/song/' + t.id); }
    };
    const card = $('#pic'); setTimeout(() => { if (card.isConnected) talk(); }, 250);
  };
  draw();
}

/* ================= QO'SHIQ-VIDEO ================= */
function songView(t) {
  app.innerHTML = `
  <a class="back" href="#/learn">⬅ Mavzular</a>
  <h2>🎶 ${t.uz} qo'shig'i</h2>
  <p class="sub">🎤 Tingla, ritmga qo‘shil va birga takrorla!</p><div class="concert-lights" aria-hidden="true">✦ ★ ✧ ★ ✦</div>
  <div class="stage" id="stage"><div class="rays"></div>
    <div class="stage-in" id="stage-in"><div class="pic">🎤</div><div class="lyric">Tayyormisan?</div><div class="lyric-uz">▶ tugmasini bos</div></div>
  </div>
  <div class="concert-meter"><span id="song-count">0 / ${t.words.length}</span><div class="progress"><i id="bar"></i></div></div>
  <div class="chips">${t.words.map((w, k) => `<span class="chip" id="chip${k}">${pic(w)} ${w[1]}</span>`).join('')}</div>
  <div class="row"><button class="btn" id="play">▶ Konsertni boshlash</button><button class="btn ghost" id="song-stop" disabled>⏹ To‘xtatish</button><a class="btn blue" href="#/write/${t.id}">✏️ Yozamiz</a><a class="btn pink" href="#/game">🎮 O'ynaymiz</a></div>`;

  const stage = $('#stage'), inner = $('#stage-in'), bar = $('#bar');
  let token = 0, ac = null, melody = null;
  const notes = [261.63,329.63,392,523.25,440,349.23,293.66,392];
  const startMusic = () => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); let n = 0; ac.resume().catch(() => {});
      melody = setInterval(() => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'triangle'; o.frequency.value = notes[n++ % notes.length];
        g.gain.setValueAtTime(.035, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .35);
        o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + .4);
      }, 360);
    } catch (e) {}
  };
  const stopMusic = () => { clearInterval(melody); };
  const notesFx = setInterval(() => {
    const n = document.createElement('div'); n.className = 'note'; n.textContent = ['🎵', '🎶', '⭐'][Math.random() * 3 | 0];
    n.style.left = Math.random() * 90 + '%'; n.style.bottom = '0'; stage.appendChild(n); setTimeout(() => n.remove(), 4000);
  }, 500);
  cleanup = () => { token++; stopMusic(); clearInterval(notesFx); if (ac) { try { ac.close(); } catch (e) {} } };

  $('#song-stop').onclick = () => { token++; stopMusic(); stopSpeech(); $('#play').disabled=false; $('#play').textContent='▶ Qayta boshlash'; $('#song-stop').disabled=true; inner.innerHTML='<div class="lyric">🎵 Yana boshlaymizmi?</div>'; };
  $('#play').onclick = async () => {
    const my = ++token; const btn = $('#play'); btn.disabled = true; $('#song-stop').disabled=false; btn.textContent = '🎵 Qo\'shiq aytilmoqda…';
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
    stopMusic(); startMusic();
    const total = t.words.length + 1;
    for (let k = 0; k < t.words.length; k++) {
      if (my !== token) return;
      const w = t.words[k];
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); $('#chip' + k).classList.add('on');
      inner.innerHTML = `<div class="pic">${pic(w)}</div><div class="lyric">${w[1]}, ${w[1]}, ${w[1]}!</div><div class="lyric-uz">${w[0]}</div>`;
      bar.style.width = ((k+1) / total * 100) + '%'; $('#song-count').textContent = (k+1) + ' / ' + t.words.length;
      await speak(w[1], .75); if (my !== token) return;
      inner.querySelector('.lyric-uz').textContent = 'Endi sen takrorla! · ' + w[0];
      await sleep(900); if (my !== token) return;
      await speak(w[1], .9); if (my !== token) return; await sleep(250);
    }
    // yakuniy xor: hamma so'zlar birga
    inner.innerHTML = `<div class="lyric">Hammasini birga! 🎉</div><div class="pic" style="font-size:min(10vw,60px);animation:none">${t.words.map(w => pic(w)).join(' ')}</div>`;
    for (let k = 0; k < t.words.length; k++) {
      if (my !== token) return;
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); $('#chip' + k).classList.add('on');
      await speak(t.words[k][1], .9);
    }
    if (my !== token) return;
    stopMusic(); bar.style.width = '100%';
    inner.innerHTML = `<div class="pic">🏆</div><div class="lyric">Barakalla!</div><div class="lyric-uz">Qo'shiq tugadi · +3 ⭐</div>`;
    addStars(3); confetti(50);
    btn.disabled = false; $('#song-stop').disabled=true; btn.textContent = '🔁 Yana bir marta';
  };
}

/* ================= 2) YOZAMIZ: inglizcha -> o'zbekcha ================= */
const norm = s => s.toLowerCase().replace(/[ʻʼ’‘`´']/g, "'").replace(/\s+/g, ' ').trim();
function writeView(t) {
  const words = shuffle(t.words); let i = 0, tries = 0, score = 0;
  const draw = () => {
    if (i >= words.length) return finish();
    const w = words[i]; tries = 0;
    app.innerHTML = `
    <a class="back" href="#/write">⬅ Mavzular</a>
    <h2>${t.icon} ${t.uz}</h2>
    <p class="sub">Savol ${i + 1} / ${words.length}</p>
    <div class="card">
      <div class="q-en">${w[1]} <button class="btn speaker" id="spk" style="width:54px;height:54px;font-size:26px;vertical-align:middle">🔊</button></div>
      <div class="slots" id="slots">${[...w[0]].map(ch => ch === ' ' ? '<span class="gap"></span>' : ch === "'" ? '<span style="width:14px;border-color:transparent">\'</span>' : '<span></span>').join('')}</div>
      <input class="answer" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="O'zbekchasini yoz…">
      <div class="feedback" id="fb"></div>
      <div class="row"><button class="btn" id="chk">Tekshir ✔</button></div>
    </div>`;
    const inp = $('#ans'), fb = $('#fb'); inp.focus();
    $('#spk').onclick = () => say(w[1]); setTimeout(() => say(w[1]), 200);
    const check = () => {
      const v = norm(inp.value); if (!v) return;
      if (v === norm(w[0])) {
        inp.classList.add('right'); fb.className = 'feedback ok'; fb.textContent = 'Barakalla! 🌟';
        if (tries === 0) { score++; addStars(1); } confetti(18); say(w[1]);
        $('#chk').disabled = true; inp.disabled = true; later(() => { i++; draw(); }, 1400);
      } else {
        tries++; inp.classList.remove('wrong'); void inp.offsetWidth; inp.classList.add('wrong');
        fb.className = 'feedback no';
        if (tries >= 3) { fb.textContent = `To'g'ri javob: ${w[0]}`; inp.value = ''; $('#chk').disabled = true; inp.disabled = true; later(() => { i++; draw(); }, 2200); }
        else fb.textContent = tries === 1 ? 'Yana urinib ko\'r! 💪' : `Maslahat: “${w[0][0]}” harfidan boshlanadi 😉`;
      }
    };
    $('#chk').onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
  };
  const finish = () => {
    confetti(60);
    app.innerHTML = `<div class="card finish"><div class="big">🏆</div><h2>Zo'r! ${score} / ${words.length}</h2><p class="sub">Birinchi urinishda to'g'ri yozganing uchun ⭐ oldin!</p>
      <div class="row"><button class="btn" id="again">🔁 Yana</button><a class="btn blue" href="#/write">Mavzular</a><a class="btn pink" href="#/game">🎮 O'ynaymiz</a></div></div>`;
    $('#again').onclick = () => writeView(t);
  };
  draw();
}

/* ================= BOSHLASH ================= */
loadData().then(() => { showStars(); route(); });
