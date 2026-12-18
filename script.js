javascript
"use strict";

/* ======================================================
   MSBUILDERS — APPLICATION
   ====================================================== */

const IP = "play.msbuilders.ru";

const $ = selector => document.querySelector(selector);

const $$ = selector => [
  ...document.querySelectorAll(selector)
];

const app = $("#app");
const modal = $("#modal");
const modalContent = $("#modalContent");

const money = value =>
  Number(value).toLocaleString("ru-RU") + " ₽";

const escapeHTML = value =>
  String(value ?? "").replace(
    /[&<>"']/g,
    char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]
  );

const esc = escapeHTML;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function currentTime() {
  return new Date().toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function uniqueId() {
  return Date.now().toString(36) +
    Math.random().toString(36).slice(2, 6);
}

/* ======================================================
   DATA
   ====================================================== */

const pages = [
  ["home", "Главная"],
  ["builders", "Строители"],
  ["shop", "Магазин"],
  ["portfolio", "Портфолио"],
  ["server", "Сервер"],
  ["chats", "Чаты"],
  ["about", "О нас"]
];

const categories = [
  ["all", "Все"],
  ["lobby", "Лобби"],
  ["spawn", "Спавны"],
  ["dungeon", "Данжи"],
  ["terra", "Терраформинг"],
  ["models", "Модели"]
];

const categoryName = key =>
  categories.find(item => item[0] === key)?.[1] || key;

const builders = [
  {
    id: 1,
    name: "Max_Arch",
    role: "Архитектор",
    price: 4500,
    free: true,
    skills: ["lobby", "spawn"],
    about:
      "Проектирую лобби, городские спавны и игровые пространства с понятной навигацией.",
    tools: "Axiom, WorldEdit",
    works: 24
  },
  {
    id: 2,
    name: "Delta_Ter",
    role: "Терраформер",
    price: 8000,
    free: true,
    skills: ["terra"],
    about:
      "Создаю рельеф, горные массивы, острова и большие миры для серверов выживания.",
    tools: "WorldPainter, WorldEdit",
    works: 18
  },
  {
    id: 3,
    name: "Poly_Vox",
    role: "3D-моделлер",
    price: 1500,
    free: false,
    skills: ["models"],
    about:
      "Делаю кастомных мобов, предметы и декор для ресурспаков Minecraft.",
    tools: "Blockbench, Blender",
    works: 32
  },
  {
    id: 4,
    name: "Lumen_R",
    role: "Художник окружения",
    price: 3500,
    free: true,
    skills: ["lobby", "dungeon"],
    about:
      "Создаю атмосферные игровые локации. Работаю со светом и интерьерами.",
    tools: "Axiom, Blender",
    works: 16
  },
  {
    id: 5,
    name: "NorthBlock",
    role: "Мини-команда",
    price: 12000,
    free: false,
    skills: ["spawn", "lobby", "terra"],
    about:
      "Строим средневековые города, деревни и природные локации.",
    tools: "WorldEdit, Axiom",
    works: 12
  },
  {
    id: 6,
    name: "StonePixel",
    role: "Билдер",
    price: 2500,
    free: true,
    skills: ["dungeon", "spawn"],
    about:
      "Специализируюсь на подземельях, небольших аренах и игровых хабах.",
    tools: "WorldEdit, FAWE",
    works: 21
  }
];

const works = [
  {
    id: 1,
    title: "Нулевой меридиан",
    category: "lobby",
    size: "1200 × 1200",
    version: "1.20.4",
    time: "210 часов",
    seed: 11,
    desc:
      "Хаб с выходами в шесть режимов, порталом-кольцом и ночным освещением."
  },
  {
    id: 2,
    title: "Горный разлом",
    category: "spawn",
    size: "600 × 600",
    version: "1.20.1",
    time: "96 часов",
    seed: 22,
    desc:
      "Двухъярусный спавн с торговой площадью и входом в шахту."
  },
  {
    id: 3,
    title: "Глубокая смена",
    category: "dungeon",
    size: "400 × 400",
    version: "1.21",
    time: "320 часов",
    seed: 33,
    desc:
      "Шахтное подземелье с пятью залами и ареной для финального босса."
  },
  {
    id: 4,
    title: "Архипелаг Стекло",
    category: "terra",
    size: "2000 × 2000",
    version: "1.20.4",
    time: "540 часов",
    seed: 44,
    desc:
      "Авторский рельеф с фьордами, атоллами и скальными арками."
  },
  {
    id: 5,
    title: "Бестиарий",
    category: "models",
    size: "48 моделей",
    version: "1.21",
    time: "180 часов",
    seed: 55,
    desc:
      "Коллекция кастомных мобов и предметов с анимациями."
  },
  {
    id: 6,
    title: "Станция Орбита",
    category: "lobby",
    size: "800 × 800",
    version: "1.20.4",
    time: "160 часов",
    seed: 66,
    desc:
      "Космическая станция со шлюзами режимов и обзорной палубой."
  },
  {
    id: 7,
    title: "Ржавый король",
    category: "dungeon",
    size: "600 × 600",
    version: "1.20.1",
    time: "260 часов",
    seed: 77,
    desc:
      "Многоуровневые катакомбы с тремя маршрутами и секретными комнатами."
  },
  {
    id: 8,
    title: "Медный каньон",
    category: "terra",
    size: "1500 × 1500",
    version: "1.21",
    time: "380 часов",
    seed: 88,
    desc:
      "Каньон с рекой, мостами и стоянками для ролевых серверов."
  }
];

const products = [
  {
    id: 1,
    title: "Каменный причал",
    category: "spawn",
    size: "160 × 160",
    version: "1.20.4",
    format: ".schem",
    price: 990,
    seed: 12,
    desc:
      "Компактный спавн с торговой площадью, пристанью и местами для NPC."
  },
  {
    id: 2,
    title: "Небесные врата",
    category: "lobby",
    size: "320 × 320",
    version: "1.21",
    format: ".litematic",
    price: 2490,
    seed: 26,
    desc:
      "Парящие острова с четырьмя порталами между игровыми режимами."
  },
  {
    id: 3,
    title: "Старые шахты",
    category: "dungeon",
    size: "240 × 180",
    version: "1.20.1",
    format: ".schem",
    price: 1790,
    seed: 38,
    desc:
      "Подземная локация с развилками, тайниками и ареной босса."
  },
  {
    id: 4,
    title: "Зелёный архипелаг",
    category: "terra",
    size: "1024 × 1024",
    version: "1.21",
    format: ".zip",
    price: 3990,
    seed: 41,
    desc:
      "Готовый мир с островами и естественными переходами между биомами."
  },
  {
    id: 5,
    title: "Песчаная крепость",
    category: "spawn",
    size: "128 × 128",
    version: "1.20.4",
    format: ".schem",
    price: 690,
    seed: 57,
    desc:
      "Небольшая крепость в пустыне с торговыми лавками и площадью."
  },
  {
    id: 6,
    title: "Лесной портал",
    category: "lobby",
    size: "96 × 96",
    version: "1.21",
    format: ".litematic",
    price: 590,
    seed: 63,
    desc:
      "Атмосферная точка входа для приватного сервера или мини-игры."
  }
];

const privileges = [
  {
    name: "VIP",
    price: 299,
    features: [
      "Цветной ник",
      "Набор /kit vip",
      "3 точки дома"
    ]
  },
  {
    name: "Builder+",
    price: 599,
    features: [
      "Все возможности VIP",
      "WorldEdit на участках",
      "Полёт в хабе",
      "6 точек дома"
    ]
  },
  {
    name: "Legend",
    price: 1499,
    features: [
      "Все возможности Builder+",
      "Кастомный питомец",
      "Приоритетный вход",
      "12 точек дома"
    ]
  }
];

const stages = [
  "Заявка",
  "Согласование",
  "Предоплата",
  "Стройка",
  "Финальная оплата",
  "Завершено"
];

const guide = [
  {
    title: "Строители",
    color: "var(--blue)",
    route: "builders",
    action: "Найти строителя",
    paragraphs: [
      "Нужен небольшой спавн или целый игровой мир? В каталоге можно выбрать отдельного мастера, мини-команду или обратиться в студию Msbuilders за проектом под ключ.",
      "Сравните портфолио, узнайте стартовую стоимость и выберите исполнителя, который работает в нужной вам стилистике."
    ],
    features: [
      "Лобби, спавны, данжи, терраформинг и модели.",
      "Специализация, прайс и статус занятости.",
      "Портфолио исполнителей и примеры работ."
    ]
  },
  {
    title: "Сервер",
    color: "var(--orange)",
    route: "server",
    action: "Узнать, как зайти",
    paragraphs: [
      "Скриншот не всегда передаёт масштаб постройки. На сервере-витрине можно пройтись по картам и увидеть работу строителей от первого лица.",
      "Откройте Minecraft Java Edition, выберите сетевую игру и добавьте play.msbuilders.ru. Перемещайтесь между локациями с помощью варпов."
    ],
    features: [
      "Постройки в игровом масштабе 1:1.",
      "Поддерживаемые версии и команды телепортации.",
      "Правила, игровые режимы и привилегии."
    ]
  },
  {
    title: "Магазин",
    color: "var(--purple)",
    route: "shop",
    action: "Посмотреть карты",
    paragraphs: [
      "Запускаете сервер и не хотите ждать индивидуальную разработку? Выберите готовую карту, спавн или отдельную постройку подходящего размера.",
      "В карточке товара указаны габариты, версия игры и формат файлов. Вы сможете заранее понять, подойдёт ли карта вашему проекту."
    ],
    features: [
      "Готовые миры Minecraft.",
      "Схематики WorldEdit и Litematica.",
      "Размеры, совместимость и форматы выдачи."
    ]
  },
  {
    title: "Профиль",
    color: "var(--green)",
    route: "profile",
    action: "Открыть кабинет",
    paragraphs: [
      "Заказчик может обсудить задачу, посмотреть отчёты и согласовать каждый этап строительства — от первого блокаута до финальных деталей.",
      "Для авторов предусмотрены настройки собственной витрины, специализации и прайса. Всё необходимое для работы с проектами собрано в одном месте."
    ],
    features: [
      "Блокаут → рельеф → детали → передача.",
      "Переписка и история заказов.",
      "Витрина автора, стоимость и примеры работ."
    ]
  }
];

/* ======================================================
   STATE
   ====================================================== */

let user = readStorage("msb-user", null);

let route = "home";
let dashboardTab = "orders";

let selectedCategory = "all";
let selectedFormat = "all";
let selectedPrice = "all";
let onlyFree = false;
let searchQuery = "";

let selectedBuilder = "";

let selectedChat = "general";

let serverData = null;
let serverUpdated = 0;

let uploads = [];

function defaultAccount() {
  return {
    balance: 250,
    privilege: "Игрок",
    promo: [],
    purchases: [],
    orders: [
      {
        id: "MS-4217",
        type: "Лобби",
        builder: "Msbuilders",
        width: 1200,
        length: 1200,
        budget: 84000,
        description:
          "Хаб с выходами в шесть режимов и центральным порталом.",
        stage: 3,
        reports: 1
      }
    ],
    studio: {
      description: "",
      price: 3000,
      free: true,
      skills: []
    },
    chats: [
      {
        id: "general",
        name: "Общий чат",
        sender: "Community",
        messages: [
          {
            author: "Lumen_R",
            text: "Кто сегодня идёт смотреть новый спавн?",
            time: "12:02"
          },
          {
            author: "Delta_Ter",
            text: "Я зайду после завершения рельефа.",
            time: "12:05"
          }
        ]
      },
      {
        id: "order",
        name: "Заказ MS-4217",
        sender: "Max_Arch",
        messages: [
          {
            author: "Max_Arch",
            text: "Рельеф готов. Посмотрите отчёт в личном кабинете.",
            time: "10:42"
          }
        ]
      },
      {
        id: "support",
        name: "Поддержка сервера",
        sender: "Support",
        messages: [
          {
            author: "Support",
            text: "Здравствуйте! Опишите вашу проблему.",
            time: "09:15"
          }
        ]
      }
    ]
  };
}

function loadAccount() {
  return user
    ? readStorage("msb-account-" + user, defaultAccount())
    : defaultAccount();
}

let account = loadAccount();

function saveAccount() {
  if (!user) return;

  if (!saveStorage("msb-account-" + user, account)) {
    toast("Не удалось сохранить данные браузера.", true);
  }
}

/* ======================================================
   ICONS
   ====================================================== */

function icon(name, size = 24) {
  const paths = {
    arrow: "M4 12H20M13 5L20 12L13 19",
    diagonal: "M5 19L19 5M5 5H19V19",
    copy: "M8 8H21V21H8ZM16 8V3H3V16H8",
    close: "M5 5L19 19M19 5L5 19",
    check: "M3 12L9 18L21 6",
    cube: "M3 7L12 2L21 7L12 12ZM3 7V17L12 22L21 17V7M12 12V22",
    server: "M3 3H21V10H3ZM3 14H21V21H3ZM7 6V7M7 17V18M12 6.5H17M12 17.5H17",
    shop: "M3 9H21L19 3H5ZM5 9V21H19V9M9 21V14H15V21M3 9V11H9V9M9 9V11H15V9M15 9V11H21V9",
    profile: "M7 3H17V13H7ZM3 21V17H7V15H17V17H21V21M10 7V9M14 7V9",
    send: "M3 3L21 12L3 21L7 12ZM7 12H21",
    back: "M20 12H4M11 5L4 12L11 19",
    plus: "M12 4V20M4 12H20"
  };

  return `
    <svg
      width="${size}"
      height="${size}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="square"
      stroke-linejoin="miter"
      aria-hidden="true"
    >
      <path d="${paths[name] || paths.cube}" />
    </svg>
  `;
}

function avatar(name, size = 55) {
  const hash = [...String(name)].reduce(
    (a, c) => (a * 31 + c.charCodeAt(0)) >>> 0,
    7
  );

  const hair = [
    "#50301d",
    "#292833",
    "#b16a30",
    "#dbb44a",
    "#65418a",
    "#a04432"
  ][hash % 6];

  const skin = [
    "#d99b75",
    "#efbf99",
    "#b97e5f",
    "#e9b282"
  ][(hash >>> 3) % 4];

  const palette = {
    H: hair,
    S: skin,
    W: "#ffffff",
    E: "#4547aa",
    N: "#ab7159",
    M: "#844231"
  };

  const pattern = [
    "HHHHHHHH",
    "HHHHHHHH",
    "HSSSSSSH",
    "SWESSWES",
    "SSSSSSSS",
    "SSSN NSSS".replace(" ", ""),
    "SSMMMMSS",
    "SSSSSSSS"
  ];

  let pixels = "";

  pattern.forEach((line, y) => {
    [...line].forEach((pixel, x) => {
      pixels += `
        <rect
          x="${x}"
          y="${y}"
          width="1"
          height="1"
          fill="${palette[pixel]}"
        />
      `;
    });
  });

  return `
    <svg
      class="avatar"
      style="--size:${size}px"
      viewBox="0 0 8 8"
      shape-rendering="crispEdges"
      aria-label="${esc(name)}"
      role="img"
    >
      ${pixels}
    </svg>
  `;
}

/* ======================================================
   PIXEL ART ENGINE
   ====================================================== */

function seededRandom(seed) {
  return function () {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;

    let t = Math.imul(
      seed ^ seed >>> 15,
      1 | seed
    );

    t = t + Math.imul(
      t ^ t >>> 7,
      61 | t
    ) ^ t;

    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function drawIsland(canvas, seed = 7, type = "lobby") {
  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  canvas.width = 420;
  canvas.height = 330;

  ctx.imageSmoothingEnabled = false;

  const random = seededRandom(seed);

  const hero = canvas.dataset.hero === "true";

  const themes = {
    lobby: ["#a4dcff", "#719bdd", "#ff9359"],
    spawn: ["#ffe3a2", "#f6aa68", "#d65a38"],
    dungeon: ["#615475", "#292638", "#d06780"],
    terra: ["#b9ecde", "#6db4ae", "#4f9962"],
    models: ["#c9b8ef", "#8c74c5", "#dc81ba"]
  };

  const theme = themes[type] || themes.lobby;

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;

    ctx.fillRect(
      Math.round(x),
      Math.round(y),
      Math.round(w),
      Math.round(h)
    );
  }

  function polygon(points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();

    points.forEach(([x, y], i) => {
      if (i === 0) {
        ctx.moveTo(Math.round(x), Math.round(y));
      } else {
        ctx.lineTo(Math.round(x), Math.round(y));
      }
    });

    ctx.closePath();
    ctx.fill();
  }

  if (!hero) {
    rect(0, 0, 420, 330, theme[0]);

    for (let i = 0; i < 9; i++) {
      rect(
        0,
        195 + i * 16,
        420,
        16,
        theme[1]
      );
    }
  }

  function cloud(x, y, scale) {
    rect(x, y, 44 * scale, 8 * scale, "#c7e6f4");

    rect(
      x + 8 * scale,
      y - 5 * scale,
      28 * scale,
      8 * scale,
      "#fff9ed"
    );

    rect(
      x + 15 * scale,
      y - 11 * scale,
      14 * scale,
      7 * scale,
      "#fff9ed"
    );

    rect(x, y, 44 * scale, 5 * scale, "#fff9ed");
  }

  cloud(29, 70, 1.4);
  cloud(293, 48, 1.6);
  cloud(345, 120, .85);
  cloud(33, 210, .8);

  const cx = 210;
  const cy = 117;

  function project(x, z, h) {
    return [
      cx + (x - z) * 9,
      cy + (x + z) * 4.5 - h * 8
    ];
  }

  const palettes = {
    grass: ["#a9da5e", "#679b3e", "#497535"],
    grass2: ["#c1e975", "#7aaa47", "#579039"],
    dirt: ["#ac7146", "#965a36", "#69432d"],
    rock: ["#99949e", "#726e7e", "#504c5b"],
    stone: ["#eee4cc", "#b5aa92", "#817767"],
    stone2: ["#ddd5c1", "#a49b8d", "#756d64"],
    window: ["#68749b", "#3c4967", "#25324e"],
    roof: [theme[2], "#c45139", "#8c382e"],
    roof2: ["#f27047", "#ac412f", "#732c28"],
    leaves: ["#8ac04c", "#64983d", "#427038"],
    leaves2: ["#a4d957", "#76a943", "#4c8537"],
    wood: ["#ad7448", "#805137", "#57382d"]
  };

  if (type === "dungeon") {
    palettes.grass = palettes.rock;
    palettes.grass2 = palettes.stone2;
  }

  const blocks = [];

  function put(x, z, h, palette, height = 1) {
    blocks.push({ x, z, h, palette, height });
  }

  function block(item) {
    const { x, z, h, palette, height } = item;

    const [top, left, right] = palette;

    const a = project(x, z, h);
    const b = project(x + 1, z, h);
    const c = project(x + 1, z + 1, h);
    const d = project(x, z + 1, h);

    const b2 = project(x + 1, z, h - height);
    const c2 = project(x + 1, z + 1, h - height);
    const d2 = project(x, z + 1, h - height);

    polygon([d, c, c2, d2], left);
    polygon([b, c, c2, b2], right);
    polygon([a, b, c, d], top);
  }

  // Парящий остров

  for (let x = 0; x < 17; x++) {
    for (let z = 0; z < 17; z++) {
      const distance = Math.hypot(x - 8, z - 8);

      if (distance > 8.7 + random() * 1.1) {
        continue;
      }

      const depth = Math.max(
        2,
        Math.floor(10 - distance * .8 + random() * 2)
      );

      const terrainHeight = type === "terra"
        ? Math.floor(
            Math.max(
              0,
              Math.sin(x * .5 + seed) * 2 +
              Math.cos(z * .7) * 2 + 2
            )
          )
        : 0;

      put(x, z, -2, palettes.rock, depth);

      put(
        x,
        z,
        terrainHeight - 1,
        palettes.dirt,
        terrainHeight + 1
      );

      put(
        x,
        z,
        terrainHeight,
        random() > .5
          ? palettes.grass
          : palettes.grass2
      );

      if (
        type !== "terra" &&
        (x === 8 || x === 9) &&
        z > 9
      ) {
        put(x, z, .14, palettes.stone2, .16);
      }
    }
  }

  function tower(x, z, height) {
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        for (let y = 1; y <= height; y++) {
          let palette = random() > .65
            ? palettes.stone2
            : palettes.stone;

          if (
            y === height - 2 &&
            (
              (dx === 0 && dz === 1) ||
              (dx === 1 && dz === 0)
            )
          ) {
            palette = palettes.window;
          }

          put(x + dx, z + dz, y, palette);
        }

        put(x + dx, z + dz, height + 1, palettes.rock);
        put(x + dx, z + dz, height + 2, palettes.roof);
      }
    }

    put(x, z, height + 3, palettes.roof);
    put(x, z, height + 4, palettes.roof2);
  }

  function tree(x, z, height) {
    for (let y = 1; y <= height; y++) {
      put(x, z, y, palettes.wood);
    }

    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        put(
          x + dx,
          z + dz,
          height + 1,
          random() > .5
            ? palettes.leaves
            : palettes.leaves2
        );
      }
    }

    put(x, z, height + 2, palettes.leaves2);
  }

  if (type !== "terra") {
    for (let i = 4; i <= 12; i++) {
      for (let y = 1; y <= 5; y++) {
        const stone = random() > .7
          ? palettes.stone2
          : palettes.stone;

        put(i, 4, y, stone);
        put(4, i, y, stone);
        put(12, i, y, stone);

        if ((i !== 8 && i !== 9) || y > 3) {
          put(i, 12, y, stone);
        }
      }

      if (i % 2 === 0) {
        put(i, 4, 6, palettes.stone);
        put(4, i, 6, palettes.stone);
        put(12, i, 6, palettes.stone);

        if (i !== 8) {
          put(i, 12, 6, palettes.stone);
        }
      }
    }

    tower(4, 4, 8);
    tower(12, 4, 8 + seed % 3);
    tower(4, 12, 7);
    tower(12, 12, 7);

    for (let x = 6; x <= 10; x++) {
      for (let z = 6; z <= 10; z++) {
        for (let y = 1; y <= 11; y++) {
          const windowBlock =
            y >= 7 &&
            y <= 9 &&
            (
              (x === 8 && z === 10) ||
              (x === 10 && z === 8)
            );

          put(
            x,
            z,
            y,
            windowBlock
              ? palettes.window
              : random() > .7
                ? palettes.stone2
                : palettes.stone
          );
        }

        put(x, z, 12, palettes.roof2);

        if (x >= 7 && x <= 9 && z >= 7 && z <= 9) {
          put(x, z, 13, palettes.roof);
        }
      }
    }

    put(8, 8, 14, palettes.roof);
    put(8, 8, 15, palettes.roof2);

    tree(2, 8, 3);
    tree(14, 8, 3);
    tree(7, 2, 3);
    tree(13, 13, 2);
  } else {
    for (let i = 0; i < 14; i++) {
      const x = 3 + Math.floor(random() * 11);
      const z = 3 + Math.floor(random() * 11);

      tree(x, z, 4 + Math.floor(random() * 4));
    }
  }

  blocks.sort((a, b) =>
    (a.x + a.z) - (b.x + b.z) ||
    a.h - b.h
  );

  blocks.forEach(block);

  if (type !== "terra") {
    const [x, y] = project(8, 8, 15);

    rect(x, y - 30, 2, 31, "#33323c");
    rect(x + 2, y - 29, 19, 5, "#ffdc58");
    rect(x + 2, y - 24, 15, 5, "#ffb739");
    rect(x + 2, y - 19, 11, 4, "#ff7849");
  }

  if (hero || type === "terra") {
    const [x, y] = project(11, 16, 0);

    rect(x, y, 8, 42, "#38a8d6");
    rect(x + 2, y, 3, 38, "#8ce4fb");

    rect(x + 2, y + 45, 2, 5, "#b5f1ff");
    rect(x + 6, y + 53, 2, 3, "#b5f1ff");
  }
}

function drawCanvases(root = document) {
  root.querySelectorAll("canvas[data-seed]").forEach(canvas => {
    if (canvas.dataset.drawn) return;

    canvas.dataset.drawn = "1";

    drawIsland(
      canvas,
      Number(canvas.dataset.seed),
      canvas.dataset.type || "lobby"
    );
  });
}

/* ======================================================
   GENERAL UI
   ====================================================== */

function toast(message, error = false) {
  if (modal.open) {
    let notice = modal.querySelector(".modal-feedback");

    if (!notice) {
      notice = document.createElement("p");
      notice.className = "modal-feedback demo-notice";
      notice.setAttribute("role", "status");

      modal.querySelector(".modal-body")?.prepend(notice);
    }

    notice.textContent = message;
    return;
  }

  const element = document.createElement("div");

  element.className = "toast" + (error ? " error" : "");
  element.textContent = message;

  $("#toasts").append(element);

  setTimeout(() => element.remove(), 3000);
}

function openModal(title, content) {
  modalContent.innerHTML = `
    <div class="modal-top">

      <h2 id="modalTitle">
        ${esc(title)}
      </h2>

      <button
        class="modal-close"
        data-action="close-modal"
        aria-label="Закрыть"
      >
        ${icon("close", 20)}
      </button>

    </div>

    <div class="modal-body">
      ${content}
    </div>
  `;

  if (!modal.open) {
    modal.showModal();
  }

  modal.scrollTop = 0;

  drawCanvases(modal);
}

function closeModal() {
  if (modal.open) {
    modal.close();
  }
}

async function copyText(text) {
  let success = false;

  try {
    await navigator.clipboard.writeText(text);
    success = true;
  } catch {
    const area = document.createElement("textarea");

    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";

    document.body.append(area);

    try {
      area.select();
      success = document.execCommand("copy");
    } catch {
      success = false;
    } finally {
      area.remove();
    }
  }

  toast(
    success
      ? "Скопировано: " + text
      : "Скопируйте вручную: " + text,
    !success
  );
}

function list(items) {
  return `
    <ul class="feature-list">
      ${items.map(item => `<li>${esc(item)}</li>`).join("")}
    </ul>
  `;
}

function pageIntro(label, title, description, color = "yellow") {
  return `
    <span class="badge ${color}">
      ${esc(label)}
    </span>

    <h1 class="page-title">
      ${esc(title)}
    </h1>

    <p class="page-intro">
      ${esc(description)}
    </p>
  `;
}

function chips(items = categories) {
  return items.map(([key, name]) => `
    <button
      class="chip"
      data-action="filter"
      data-value="${key}"
      aria-pressed="${selectedCategory === key}"
    >
      ${esc(name)}
    </button>
  `).join("");
}

function options(items, value) {
  return items.map(([key, label]) => `
    <option
      value="${esc(key)}"
      ${String(key) === String(value) ? "selected" : ""}
    >
      ${esc(label)}
    </option>
  `).join("");
}

/* ======================================================
   NAVIGATION
   ====================================================== */

function renderHeader() {
  $("#navigation").innerHTML = pages.map(([key, title]) => `
    <a
      href="#${key}"
      class="nav-link ${route === key ? "active" : ""}"
      ${route === key ? 'aria-current="page"' : ""}
    >
      ${title}
    </a>
  `).join("");

  $("#accountButton").innerHTML = user
    ? `${avatar(user, 23)} <span>${esc(user)}</span>`
    : "Войти";
}

function go(next) {
  closeModal();

  if (location.hash === "#" + next) {
    render();
  } else {
    location.hash = next;
  }
}

function getRoute() {
  const value = location.hash
    .replace(/^#/, "")
    .split("?")[0];

  const available = [
    ...pages.map(page => page[0]),
    "profile",
    "cab"
  ];

  if (value === "cab") return "profile";

  return available.includes(value)
    ? value
    : "home";
}

function render() {
  const next = getRoute();

  if (route !== next) {
    selectedCategory = "all";
    selectedFormat = "all";
    selectedPrice = "all";
    onlyFree = false;
    searchQuery = "";
  }

  route = next;

  closeModal();

  $("#navigation").classList.remove("open");
  $("#menuButton").setAttribute("aria-expanded", "false");

  renderHeader();

  const renderers = {
    home: homePage,
    builders: buildersPage,
    shop: shopPage,
    portfolio: portfolioPage,
    server: serverPage,
    chats: chatsPage,
    about: aboutPage,
    profile: profilePage
  };

  const title =
    pages.find(page => page[0] === route)?.[1] ||
    "Личный кабинет";

  document.title = route === "home"
    ? "Msbuilders — платформа Minecraft-строителей"
    : title + " — Msbuilders";

  app.innerHTML = `
    <div class="container page">
      ${renderers[route]()}
    </div>
  `;

  drawCanvases(app);

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });

  if (route === "home" || route === "server") {
    updateServerStatus();
  }

  if (route === "home") {
    const hero = $(".hero");

    hero.addEventListener("mousemove", event => {
      const rect = hero.getBoundingClientRect();

      const x = Math.floor((event.clientX - rect.left) / 16);
      const z = Math.floor((event.clientY - rect.top) / 16);

      $("#coordinates").textContent =
        `X: ${x} / Y: 64 / Z: ${z}`;
    });
  }

  if (route === "chats") {
    scrollChat();
  }
}

/* ======================================================
   HOME
   ====================================================== */

function homePage() {
  return `
    <a
      class="hero"
      href="#builders"
      aria-label="Строители — открыть каталог"
    >

      <div class="hero-grid"></div>

      <div class="hero-top">

        <span class="badge dark">
          ${icon("cube", 17)}
          MSBUILDERS / 01
        </span>

        <span class="hero-coords" id="coordinates">
          X: 0 / Y: 64 / Z: 0
        </span>

      </div>

      <div class="hero-content">

        <div class="eyebrow">
          Minecraft Build Directory
        </div>

        <h1 class="hero-title">
          Строители
        </h1>

        <p class="hero-subtitle">
          Каталог мастеров и студий
        </p>

        <span class="hero-action">
          Открыть каталог
          ${icon("diagonal", 23)}
        </span>

      </div>

      <div class="hero-art" aria-hidden="true">

        <canvas
          data-seed="7"
          data-type="lobby"
          data-hero="true"
        ></canvas>

      </div>

      <span class="hero-cross a">+</span>
      <span class="hero-cross b">+</span>
      <span class="hero-cross c">+</span>

      <div class="hero-bottom">

        <div class="row">

          ${categories.slice(1).map(([, name]) =>
            `<span class="tag">${name}</span>`
          ).join("")}

        </div>

        <span class="hero-coords">
          GRID 16 × 16
        </span>

      </div>

    </a>

    <section class="entry-grid">

      ${entryCard(
        "server",
        "Сервер",
        "Живой шоурум · " + IP,
        `
          <div class="server-status full" data-server-status>
            Проверяем доступность…
          </div>

          <button
            class="button small"
            data-action="copy-ip"
          >
            ${icon("copy", 17)}
            Скопировать IP
          </button>
        `
      )}

      ${entryCard(
        "shop",
        "Магазин",
        "Готовые постройки и схемы",
        `
          <span class="tag">.schem</span>
          <span class="tag">.litematic</span>
          <span class="tag">Миры</span>
        `
      )}

      ${entryCard(
        "profile",
        "Профиль",
        "Кабинет автора и заказчика",
        `
          <span class="badge">
            ${user
              ? avatar(user, 23) + esc(user)
              : "Войти в кабинет →"}
          </span>
        `
      )}

    </section>

    <section class="guide">

      <div class="section-heading">

        <div class="stack">

          <span class="eyebrow gold-text">
            04 раздела / 01 платформа
          </span>

          <h2 class="section-title">
            Как всё<br>устроено
          </h2>

        </div>

        <p class="section-description">
          От поиска исполнителя до готового мира.
          Выберите, с чего хотите начать.
        </p>

      </div>

      <div class="grid-2">

        ${guide.map((item, index) => `
          <article
            class="card guide-card"
            style="--accent:${item.color}"
          >

            <span class="number">
              / 0${index + 1}
            </span>

            <h3 class="pixel">
              ${item.title}
            </h3>

            ${item.paragraphs.map(text =>
              `<p>${text}</p>`
            ).join("")}

            ${list(item.features)}

            <a href="#${item.route}" class="text-link">
              ${item.action}
              ${icon("diagonal", 18)}
            </a>

          </article>
        `).join("")}

      </div>

    </section>
  `;
}

function entryCard(key, title, subtitle, footer) {
  return `
    <article class="entry ${key} interactive">

      <a
        href="#${key}"
        class="entry-link"
        aria-label="Открыть ${title}"
      ></a>

      <div class="entry-top">

        <span class="entry-icon">
          ${icon(key, 38)}
        </span>

        <span class="entry-arrow">
          ${icon("diagonal", 35)}
        </span>

      </div>

      <h2 class="entry-title">
        ${title}
      </h2>

      <p class="entry-subtitle">
        ${subtitle}
      </p>

      <div class="entry-footer">
        ${footer}
      </div>

    </article>
  `;
}

/* ======================================================
   BUILDERS
   ====================================================== */

function buildersPage() {
  return `
    ${pageIntro(
      "01 / DIRECTORY",
      "Строители",
      "Выберите исполнителя для небольшой задачи или доверьте целый игровой мир команде.",
      "blue"
    )}

    <section class="card studio-banner">

      <div>

        <span class="badge dark">
          Закреплённая студия
        </span>

        <h2 class="section-title">
          Msbuilders
        </h2>

        <p>
          Берём проекты под ключ: от чертежа и рельефа
          до кастомных моделей, оформления и передачи
          готового мира.
        </p>

        <div class="row mt">

          ${categories.slice(1).map(([, name]) =>
            `<span class="tag">${name}</span>`
          ).join("")}

        </div>

      </div>

      <div class="stack">

        <button
          class="button dark"
          data-action="new-order"
          data-builder="Msbuilders"
        >
          Заказать проект
          ${icon("arrow", 19)}
        </button>

        <a href="#portfolio" class="button">
          Портфолио студии
        </a>

      </div>

    </section>

    <section class="section">

      <div class="section-heading">

        <h2 class="section-title">
          Найти мастера
        </h2>

        <span class="badge yellow" id="resultCount"></span>

      </div>

      <div class="filters">

        ${chips()}

        <button
          class="chip"
          data-action="only-free"
          aria-pressed="${onlyFree}"
        >
          Только свободные
        </button>

        <select id="priceFilter" aria-label="Бюджет">

          ${options([
            ["all", "Любой бюджет"],
            ["3000", "До 3 000 ₽"],
            ["5000", "До 5 000 ₽"],
            ["10000", "До 10 000 ₽"]
          ], selectedPrice)}

        </select>

        ${searchInput("Поиск по нику...")}

      </div>

      <div class="grid-3" id="catalogResults">
        ${builderResults()}
      </div>

      <p class="muted small-text mt">
        Демонстрационные профили и цены.
      </p>

    </section>
  `;
}

function searchInput(placeholder) {
  return `
    <input
      class="search"
      id="catalogSearch"
      type="search"
      value="${esc(searchQuery)}"
      placeholder="${esc(placeholder)}"
      aria-label="${esc(placeholder)}"
    >
  `;
}

function builderResults() {
  const result = builders.filter(builder => {
    return (
      (
        selectedCategory === "all" ||
        builder.skills.includes(selectedCategory)
      ) &&
      (
        !onlyFree ||
        builder.free
      ) &&
      (
        selectedPrice === "all" ||
        builder.price <= Number(selectedPrice)
      ) &&
      (
        builder.name + " " + builder.role
      ).toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  requestAnimationFrame(() => {
    const counter = $("#resultCount");

    if (counter) {
      counter.textContent =
        `${result.length} из ${builders.length}`;
    }
  });

  if (!result.length) return emptyResults();

  return result.map(builder => `
    <article class="card card-pad builder-card">

      <div class="builder-head">

        ${avatar(builder.name, 75)}

        <span class="badge ${builder.free ? "green" : "orange"}">
          ${builder.free ? "Свободен" : "Занят"}
        </span>

      </div>

      <h3 class="card-title">
        ${builder.name}
      </h3>

      <span class="mono gold-text small-text">
        ${builder.role}
      </span>

      <p class="card-copy">
        ${builder.about}
      </p>

      <div class="row">

        ${builder.skills.map(skill =>
          `<span class="badge">${categoryName(skill)}</span>`
        ).join("")}

      </div>

      <p class="builder-price">
        от ${money(builder.price)}
      </p>

      <button
        class="button yellow"
        data-action="builder"
        data-id="${builder.id}"
      >
        Смотреть профиль
        ${icon("arrow", 18)}
      </button>

    </article>
  `).join("");
}

function openBuilder(id) {
  const builder = builders.find(item => item.id === id);

  if (!builder) return;

  openModal(builder.name, `
    <div class="stack">

      <div class="row">
        ${avatar(builder.name, 80)}

        <div class="stack">
          <strong>${builder.role}</strong>

          <span class="badge ${builder.free ? "green" : "orange"}">
            ${builder.free ? "Свободен" : "Занят"}
          </span>
        </div>
      </div>

      <p>${builder.about}</p>

      <div class="row">

        ${builder.skills.map(skill =>
          `<span class="badge">${categoryName(skill)}</span>`
        ).join("")}

      </div>

      <p class="mono small-text muted">
        Инструменты: ${builder.tools}<br>
        Работ в демопрофиле: ${builder.works}
      </p>

      <h3 class="card-title">Примеры стилистики</h3>

      <div class="product-preview">

        <canvas
          data-seed="${builder.id * 12}"
          data-type="${builder.skills[0]}"
        ></canvas>

      </div>

      <p class="builder-price">
        от ${money(builder.price)}
      </p>

      <button
        class="button yellow"
        data-action="new-order"
        data-builder="${builder.name}"
      >
        Оставить заявку
      </button>

    </div>
  `);
}

/* ======================================================
   SHOP / PORTFOLIO
   ====================================================== */

function shopPage() {
  return `
    ${pageIntro(
      "03 / MARKETPLACE",
      "Магазин",
      "Готовые постройки для вашего сервера. Выберите подходящий размер, формат и версию игры.",
      "purple"
    )}

    <div class="filters">

      ${chips(categories.filter(item => item[0] !== "models"))}

      <select id="formatFilter" aria-label="Формат файла">

        ${options([
          ["all", "Все форматы"],
          [".schem", "WorldEdit"],
          [".litematic", "Litematica"],
          [".zip", "Готовый мир"]
        ], selectedFormat)}

      </select>

      ${searchInput("Найти постройку...")}

    </div>

    <div id="catalogResults" class="grid-3">
      ${productResults()}
    </div>

    <p class="muted small-text mt">
      Демонстрационная витрина. Реальные платежи и выдача файлов
      пока не подключены.
    </p>
  `;
}

function portfolioPage() {
  return `
    ${pageIntro(
      "ARCHIVE / MSBUILDERS",
      "Портфолио",
      "Проекты студии: от небольших спавнов до масштабных игровых миров."
    )}

    <div class="filters">
      ${chips()}
      ${searchInput("Поиск по архиву...")}
    </div>

    <div id="catalogResults" class="portfolio-grid">
      ${productResults()}
    </div>

    <p class="muted small-text mt">
      Вместо фотографий проектов используются процедурные
      пиксельные иллюстрации.
    </p>
  `;
}

function productResults() {
  const shop = route === "shop";

  const items = shop ? products : works;

  const result = items.filter(item => {
    return (
      (
        selectedCategory === "all" ||
        selectedCategory === item.category
      ) &&
      (
        !shop ||
        selectedFormat === "all" ||
        item.format === selectedFormat
      ) &&
      (
        item.title + " " + item.desc
      ).toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  if (!result.length) return emptyResults();

  return result.map(item => `
    <article class="card product">

      <div class="product-preview">

        <canvas
          data-seed="${item.seed}"
          data-type="${item.category}"
        ></canvas>

        <span class="badge yellow">
          ${item.size}
        </span>

      </div>

      <div class="product-content">

        <div class="product-data">

          <span class="badge">
            ${categoryName(item.category)}
          </span>

          <span class="badge blue">
            Java ${item.version}
          </span>

          ${shop
            ? `<span class="badge purple">${item.format}</span>`
            : ""}

        </div>

        <h2 class="card-title">${item.title}</h2>

        <p class="card-copy">
          ${item.desc}
        </p>

        <p class="product-price">
          ${shop ? money(item.price) : item.time}
        </p>

        <button
          class="button ${shop ? "purple" : "yellow"}"
          data-action="${shop ? "product" : "work"}"
          data-id="${item.id}"
        >
          ${shop ? "Подробнее" : "Смотреть проект"}
          ${icon("arrow", 18)}
        </button>

      </div>

    </article>
  `).join("");
}

function emptyResults() {
  return `
    <div class="empty stack">

      <strong>Ничего не найдено</strong>

      <p>Попробуйте изменить параметры поиска.</p>

      <div>
        <button
          class="button yellow"
          data-action="reset-filters"
        >
          Сбросить фильтры
        </button>
      </div>

    </div>
  `;
}

function refreshCatalog() {
  const container = $("#catalogResults");

  if (!container) return;

  container.innerHTML = route === "builders"
    ? builderResults()
    : productResults();

  drawCanvases(container);

  $$('[data-action="filter"]').forEach(button => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.value === selectedCategory)
    );
  });

  const freeButton = $('[data-action="only-free"]');

  if (freeButton) {
    freeButton.setAttribute("aria-pressed", String(onlyFree));
  }
}

function openProduct(id, shop) {
  const item = (shop ? products : works)
    .find(item => item.id === id);

  if (!item) return;

  openModal(item.title, `
    <div class="stack">

      <div class="product-preview">

        <canvas
          data-seed="${item.seed}"
          data-type="${item.category}"
        ></canvas>

      </div>

      <div class="row">
        <span class="badge yellow">${item.size}</span>
        <span class="badge blue">Java ${item.version}</span>

        <span class="badge">
          ${categoryName(item.category)}
        </span>
      </div>

      <p>${item.desc}</p>

      ${shop ? `
        <p class="mono small-text">
          Формат файла: ${item.format}
        </p>

        <p class="product-price">
          ${money(item.price)}
        </p>

        <div class="demo-notice">
          Демо-покупка добавляет товар в историю кабинета.
          Деньги не списываются, реальные файлы не выдаются.
        </div>

        <button
          class="button purple"
          data-action="demo-buy"
          data-id="${item.id}"
        >
          Добавить демо-покупку
        </button>
      ` : `
        <p class="mono gold-text">
          Время разработки: ${item.time}
        </p>

        <button
          class="button yellow"
          data-action="new-order"
          data-builder="Msbuilders"
        >
          Заказать похожую карту
        </button>
      `}

    </div>
  `);
}

/* ======================================================
   SERVER
   ====================================================== */

async function updateServerStatus() {
  if (
    serverData &&
    Date.now() - serverUpdated < 120000
  ) {
    displayServerStatus();
    return;
  }

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 8000);

  try {
    const response = await fetch(
      "https://api.mcsrvstat.us/3/" + encodeURIComponent(IP),
      {
        signal: controller.signal
      }
    );

    if (!response.ok) {
      throw new Error("Server status unavailable");
    }

    const data = await response.json();

    serverData = {
      available: true,
      online: Boolean(data.online),
      players: Number(data.players?.online || 0),
      max: Number(data.players?.max || 0),
      version: data.version || ""
    };
  } catch {
    serverData = {
      available: false,
      online: false
    };
  } finally {
    clearTimeout(timeout);
    serverUpdated = Date.now();
    displayServerStatus();
  }
}

function displayServerStatus() {
  $$("[data-server-status]").forEach(element => {
    if (!serverData?.available) {
      element.textContent = "Статус временно недоступен";
      return;
    }

    if (!serverData.online) {
      element.innerHTML = `
        <span class="status-dot offline"></span>
        Сервер недоступен
      `;

      return;
    }

    element.innerHTML = `
      <span class="status-dot"></span>
      Онлайн: ${serverData.players} / ${serverData.max}
    `;
  });

  $$("[data-server-version]").forEach(element => {
    if (serverData?.version) {
      element.textContent = serverData.version;
    }
  });
}

function serverPage() {
  const modes = [
    {
      title: "Лобби",
      command: "/warp lobby",
      text: "Центральная площадь, навигация и витрина построек."
    },
    {
      title: "Выживание+",
      command: "/warp world",
      text: "Мир с авторским рельефом, экономикой и кастомными мобами."
    },
    {
      title: "Данжи",
      command: "/warp dungeons",
      text: "Подземелья, кооперативные испытания и сражения с боссами."
    },
    {
      title: "Творчество",
      command: "/warp plots",
      text: "Участки для самостоятельного строительства и экспериментов."
    }
  ];

  return `
    <section class="server-hero">

      <div class="row">

        <span class="badge dark" data-server-status>
          Проверяем доступность…
        </span>

        <span class="badge">
          Java Edition
        </span>

        <span class="badge" data-server-version>
          1.20.4–1.21.x
        </span>

      </div>

      <h1 class="page-title">
        Заходи<br>и строй
      </h1>

      <button
        class="server-address"
        data-action="copy-ip"
      >

        <span>
          <small>Нажмите, чтобы скопировать адрес</small>
          <strong>${IP}</strong>
        </span>

        ${icon("copy", 38)}

      </button>

    </section>

    <section class="section">

      <div class="section-heading">
        <h2 class="section-title">Как зайти</h2>
      </div>

      <div class="grid-3">

        ${[
          ["01", "Запусти игру", "Открой Minecraft Java Edition совместимой версии."],
          ["02", "Добавь сервер", "Выбери «Сетевая игра» и нажми «Добавить сервер»."],
          ["03", "Подключись", "Вставь адрес play.msbuilders.ru и нажми «Подключиться»."]
        ].map(([index, title, text]) => `
          <article class="card card-pad stack">

            <span class="pixel gold-text">${index}</span>

            <h3 class="card-title">${title}</h3>

            <p class="card-copy">${text}</p>

          </article>
        `).join("")}

      </div>

    </section>

    <section class="section">

      <div class="section-heading">
        <h2 class="section-title">Режимы сервера</h2>
      </div>

      <div class="grid-4">

        ${modes.map(mode => `
          <article class="card card-pad mode-card">

            <h3 class="card-title">${mode.title}</h3>

            <p class="card-copy">${mode.text}</p>

            <button
              class="button orange small"
              data-action="copy-command"
              data-value="${mode.command}"
            >
              ${icon("copy", 16)}
              ${mode.command}
            </button>

          </article>
        `).join("")}

      </div>

    </section>

    <section class="section">

      <div class="section-heading">
        <h2 class="section-title">Привилегии</h2>
      </div>

      ${privilegeCards()}

    </section>

    <section class="section">

      <div class="grid-2">

        <div class="stack">

          <h2 class="section-title">Правила</h2>

          <p class="section-description">
            Не нашли ответ? Создайте обращение в поддержку.
          </p>

          <div>
            <a class="button yellow" href="#chats">
              Открыть чаты
            </a>
          </div>

        </div>

        ${faq([
          [
            "Не ломаем чужое",
            "Гриферство, кражи и обход защиты чужих участков запрещены."
          ],
          [
            "Играем честно",
            "Запрещены читы, X-ray и использование ошибок игры для получения преимущества."
          ],
          [
            "Уважаем друг друга",
            "Не допускаются оскорбления, спам и навязчивая реклама."
          ],
          [
            "Следим за нагрузкой",
            "Крупные фермы и сложные механизмы согласуйте с администрацией."
          ],
          [
            "Возникла проблема",
            "Опишите ситуацию в тикете и приложите координаты, время и скриншот."
          ]
        ])}

      </div>

    </section>
  `;
}

function privilegeCards() {
  return `
    <div class="grid-3">

      ${privileges.map((item, index) => `
        <article
          class="card card-pad privilege ${index === 1 ? "featured" : ""}"
        >

          ${index === 1
            ? '<span class="badge yellow">Для строителей</span>'
            : ""}

          <h3 class="card-title">${item.name}</h3>

          <p class="privilege-price">
            ${money(item.price)}
          </p>

          ${list(item.features)}

          <button
            class="button ${index === 1 ? "yellow" : "orange"}"
            data-action="privilege"
            data-id="${index}"
            ${account.privilege === item.name ? "disabled" : ""}
          >
            ${account.privilege === item.name
              ? "Активна"
              : "Демо-покупка"}
          </button>

        </article>
      `).join("")}

    </div>
  `;
}

/* ======================================================
   AUTH — LOCAL DEMO
   ====================================================== */

let afterLogin = null;

function requireUser(callback) {
  if (user) {
    callback();
    return;
  }

  afterLogin = callback;
  openLogin();
}

function openLogin() {
  openModal("Личный кабинет", `
    <form id="loginForm" class="stack">

      <div class="demo-notice">
        Демонстрационный вход. Данные сохраняются только
        в этом браузере. Настоящая авторизация ещё не подключена.
      </div>

      <div class="row">
        ${avatar("Builder", 70)}

        <div>
          <strong>Добро пожаловать!</strong>
          <p class="muted small-text">Введите игровой никнейм.</p>
        </div>
      </div>

      <label class="field">

        <span>Никнейм Minecraft</span>

        <input
          name="nick"
          type="text"
          required
          minlength="3"
          maxlength="16"
          pattern="[A-Za-z0-9_]{3,16}"
          placeholder="Steve_Builder"
          autocomplete="off"
        >

      </label>

      <p class="muted small-text">
        Используйте латинские буквы, цифры и нижнее подчёркивание.
      </p>

      <button class="button yellow" type="submit">
        Войти в демо-кабинет
        ${icon("arrow", 18)}
      </button>

    </form>
  `);
}

function login(nick) {
  user = nick;

  saveStorage("msb-user", user);

  account = loadAccount();

  saveAccount();

  closeModal();
  renderHeader();

  const callback = afterLogin;
  afterLogin = null;

  if (callback) {
    callback();
  } else {
    dashboardTab = "orders";
    go("profile");
  }

  toast("Добро пожаловать, " + nick + "!");
}

function logout() {
  user = null;
  account = defaultAccount();
  dashboardTab = "orders";
  selectedChat = "general";

  try {
    localStorage.removeItem("msb-user");
  } catch {}

  uploads.forEach(item => URL.revokeObjectURL(item.url));
  uploads = [];

  go("home");
  toast("Вы вышли из кабинета");
}

/* ======================================================
   PROFILE
   ====================================================== */

function profilePage() {
  if (!user) {
    return `
      ${pageIntro(
        "04 / PROFILE",
        "Профиль",
        "Управляйте заказами, общайтесь с исполнителями и оформляйте собственную витрину.",
        "green"
      )}

      <div class="grid-2">

        <article class="card card-pad stack">

          ${avatar("Steve_Builder", 85)}

          <h2 class="card-title">Кабинет заказчика</h2>

          ${list([
            "Создание заявок",
            "Контроль этапов строительства",
            "История покупок и переписка"
          ])}

          <button class="button yellow" data-action="login">
            Войти в демо-кабинет
          </button>

        </article>

        <article class="card card-pad stack">

          ${icon("cube", 78)}

          <h2 class="card-title">Кабинет строителя</h2>

          ${list([
            "Настройка собственной витрины",
            "Редактирование прайса и специализации",
            "Предварительный просмотр работ"
          ])}

          <button
            class="button green"
            data-action="open-studio"
          >
            Настроить витрину
          </button>

        </article>

      </div>
    `;
  }

  const tabs = [
    ["orders", "Мои заказы"],
    ["new", "Новый заказ"],
    ["purchases", "Мои покупки"],
    ["player", "Игровой профиль"],
    ["studio", "Моя витрина"]
  ];

  const content = {
    orders: ordersPanel,
    new: orderForm,
    purchases: purchasesPanel,
    player: playerPanel,
    studio: studioPanel
  };

  return `
    <div class="dashboard">

      <aside class="dashboard-aside stack">

        <div class="card card-pad stack">

          <div class="account-info">

            ${avatar(user, 55)}

            <div>

              <strong class="account-nick">
                ${esc(user)}
              </strong>

              <p class="mono gold-text small-text">
                ${money(account.balance)}
              </p>

            </div>

          </div>

          <span class="badge green">
            ${esc(account.privilege)}
          </span>

          <button
            class="button yellow small"
            data-action="new-order"
          >
            ${icon("plus", 17)}
            Новый заказ
          </button>

        </div>

        <nav class="dashboard-nav">

          ${tabs.map(([key, label]) => `
            <button
              class="chip ${dashboardTab === key ? "active" : ""}"
              data-action="dashboard-tab"
              data-value="${key}"
            >
              ${label}
            </button>
          `).join("")}

          <a class="button dark small" href="#chats">
            Чаты
          </a>

        </nav>

        <button
          class="button dark small"
          data-action="logout"
        >
          Выйти из аккаунта
        </button>

      </aside>

      <div class="dashboard-main stack">

        <div class="demo-notice">
          Демо-режим: заказы, баланс и настройки сохраняются
          в этом браузере. Реальные платежи не выполняются.
        </div>

        ${content[dashboardTab]()}

      </div>

    </div>
  `;
}

function ordersPanel() {
  return `
    <div class="section-heading">

      <h1 class="section-title">Мои заказы</h1>

      <span class="badge yellow">
        ${account.orders.length} заказов
      </span>

    </div>

    ${account.orders.map(order => `
      <article class="card card-pad stack">

        <div class="order-header">

          <div class="stack">

            <span class="badge ghost">
              ${esc(order.id)}
            </span>

            <h2 class="card-title">
              ${esc(order.type)}
              ${order.width} × ${order.length}
            </h2>

            <p class="muted small-text">
              Исполнитель: ${esc(order.builder)}
            </p>

          </div>

          <p class="product-price">
            ${money(order.budget)}
          </p>

        </div>

        <p>${esc(order.description)}</p>

        ${order.refs
          ? `<p class="muted small-text">Референсы: ${esc(order.refs)}</p>`
          : ""}

        <div>

          <div class="row between">

            <span class="mono small-text">
              Этап ${order.stage + 1} / 6
            </span>

            <span class="badge yellow">
              ${stages[order.stage]}
            </span>

          </div>

          <div class="progress-track">

            ${stages.map((_, i) => `
              <span
                class="progress-step ${
                  i < order.stage || order.stage === 5
                    ? "done"
                    : i === order.stage
                      ? "current"
                      : ""
                }"
              ></span>
            `).join("")}

          </div>

        </div>

        <div class="grid-2">

          <div class="report">
            <p class="muted small-text">Предоплата 50%</p>

            <strong>
              ${money(order.budget / 2)}
            </strong>

            <p class="small-text">
              ${order.stage >= 3 ? "Оплачено в демо" : "Ожидает"}
            </p>
          </div>

          <div class="report">
            <p class="muted small-text">Финал 50%</p>

            <strong>
              ${money(order.budget / 2)}
            </strong>

            <p class="small-text">
              ${order.stage === 5 ? "Оплачено в демо" : "Ожидает"}
            </p>
          </div>

        </div>

        ${order.stage === 3 ? `
          <h3 class="card-title">
            Отчёты строителей
          </h3>

          <div class="grid-3">

            ${["Блокаут", "Рельеф", "Детали"].map((name, i) => `
              <div class="report ${order.reports === i ? "active" : ""} stack">

                <strong>${name}</strong>

                <div class="product-preview">
                  <canvas
                    data-seed="${i * 15 + 7}"
                    data-type="${i === 1 ? "terra" : "lobby"}"
                  ></canvas>
                </div>

                <span class="small-text muted">
                  ${i < order.reports
                    ? "Утверждено"
                    : i === order.reports
                      ? "Ожидает решения"
                      : "Закрыто"}
                </span>

                ${i === order.reports ? `
                  <button
                    class="button small green"
                    data-action="approve"
                    data-order="${esc(order.id)}"
                  >
                    Утвердить
                  </button>
                ` : ""}

              </div>
            `).join("")}

          </div>
        ` : ""}

        <div class="row">

          ${order.stage < 5 && order.stage !== 3 ? `
            <button
              class="button yellow"
              data-action="next-order"
              data-order="${esc(order.id)}"
            >
              ${[
                "Принять заявку (демо)",
                "Согласовать смету",
                "Внести 50% (демо)",
                "",
                "Оплатить финал (демо)"
              ][order.stage]}
            </button>
          ` : ""}

          ${order.stage === 5 ? `
            <span class="badge green">
              Заказ завершён · Демо
            </span>
          ` : ""}

          <button
            class="button dark"
            data-action="order-chat"
            data-order="${esc(order.id)}"
          >
            Чат с билдером
          </button>

        </div>

      </article>
    `).join("")}
  `;
}

function orderForm() {
  return `
    <h1 class="section-title">Новая заявка</h1>

    <form id="orderForm" class="card card-pad stack">

      <label class="field">

        <span>Исполнитель</span>

        <select name="builder">

          ${options(
            [
              ["Msbuilders", "Msbuilders"],
              ...builders.map(builder => [
                builder.name,
                builder.name
              ])
            ],
            selectedBuilder || "Msbuilders"
          )}

        </select>

      </label>

      <label class="field">

        <span>Тип постройки</span>

        <select name="type">
          ${options(
            [
              ["Лобби", "Лобби"],
              ["Спавн", "Спавн"],
              ["Данж", "Данж"],
              ["Терраформинг", "Терраформинг"],
              ["Модели", "Модели"]
            ],
            "Лобби"
          )}
        </select>

      </label>

      <div class="grid-2">

        <label class="field">

          <span>Ширина в блоках</span>

          <input
            type="number"
            name="width"
            min="1"
            max="100000"
            value="500"
            required
          >

        </label>

        <label class="field">

          <span>Длина в блоках</span>

          <input
            type="number"
            name="length"
            min="1"
            max="100000"
            value="500"
            required
          >

        </label>

      </div>

      <label class="field">

        <span>Бюджет, ₽</span>

        <input
          type="number"
          name="budget"
          min="1000"
          max="100000000"
          placeholder="Например 25000"
          required
        >

      </label>

      <label class="field">

        <span>Описание задачи</span>

        <textarea
          name="description"
          minlength="10"
          maxlength="5000"
          placeholder="Расскажите, какой должна быть ваша карта..."
          required
        ></textarea>

      </label>

      <label class="field">

        <span>Ссылки на референсы</span>

        <textarea
          name="refs"
          maxlength="2000"
          placeholder="Ссылки на примеры работ"
        ></textarea>

      </label>

      <label class="file-drop">

        Добавить изображения

        <input
          type="file"
          name="images"
          multiple
          accept="image/png,image/jpeg,image/webp"
        >

      </label>

      <p class="muted small-text">
        В демонстрационной версии сохраняются названия
        вложений, но не сами файлы.
      </p>

      <button class="button yellow" type="submit">
        Создать заявку
        ${icon("arrow", 18)}
      </button>

    </form>
  `;
}

function purchasesPanel() {
  return `
    <h1 class="section-title">
      Мои покупки
    </h1>

    ${account.purchases.length
      ? account.purchases.map(item => `
          <article class="card card-pad stack">

            <span class="badge purple">
              Демо-покупка
            </span>

            <h2 class="card-title">
              ${esc(item.title)}
            </h2>

            <div class="row">
              <span class="badge">${esc(item.format)}</span>
              <span class="badge">${esc(item.size)}</span>
            </div>

            <p class="product-price">
              ${money(item.price)}
            </p>

            <p class="muted small-text">
              Реальный архив не загружен.
            </p>

          </article>
        `).join("")
      : `
        <div class="empty stack">

          <p>У вас пока нет покупок.</p>

          <div>
            <a href="#shop" class="button purple">
              Перейти в магазин
            </a>
          </div>

        </div>
      `}
  `;
}

function playerPanel() {
  return `
    <h1 class="section-title">
      Игровой профиль
    </h1>

    <div class="grid-3">

      <div class="card card-pad stat">
        <span>Баланс</span>
        <strong>${money(account.balance)}</strong>
      </div>

      <div class="card card-pad stat">
        <span>Привилегия</span>
        <strong>${esc(account.privilege)}</strong>
      </div>

      <div class="card card-pad stat">
        <span>Покупок</span>
        <strong>${account.purchases.length}</strong>
      </div>

    </div>

    <div class="card card-pad stack">

      <h2 class="card-title">
        Пополнить демо-баланс
      </h2>

      <div class="row">

        ${[100, 300, 500, 1000].map(amount => `
          <button
            class="button green small"
            data-action="topup"
            data-id="${amount}"
          >
            + ${money(amount)}
          </button>
        `).join("")}

      </div>

      <form id="promoForm" class="stack">

        <label class="field">

          <span>Промокод</span>

          <input
            type="text"
            name="promo"
            placeholder="Попробуйте BUILD50"
            required
          >

        </label>

        <div>
          <button class="button yellow" type="submit">
            Применить
          </button>
        </div>

      </form>

    </div>

    <h2 class="card-title">
      Привилегии сервера
    </h2>

    ${privilegeCards()}
  `;
}

function studioPanel() {
  const studio = account.studio;

  return `
    <h1 class="section-title">
      Моя витрина
    </h1>

    <form id="studioForm" class="card card-pad stack">

      <div class="row">

        ${avatar(user, 85)}

        <div>

          <h2 class="card-title">${esc(user)}</h2>

          <p class="muted small-text">
            Профиль строителя
          </p>

        </div>

      </div>

      <label class="field">

        <span>Описание профиля</span>

        <textarea
          name="description"
          maxlength="1500"
          placeholder="Расскажите о своём опыте..."
        >${esc(studio.description)}</textarea>

      </label>

      <label class="field">

        <span>Минимальная стоимость заказа</span>

        <input
          name="price"
          type="number"
          min="0"
          max="100000000"
          value="${Number(studio.price)}"
          required
        >

      </label>

      <label class="field">

        <span>Статус</span>

        <select name="free">

          ${options([
            ["yes", "Свободен"],
            ["no", "Занят"]
          ], studio.free ? "yes" : "no")}

        </select>

      </label>

      <div class="stack">

        <span class="field-label">
          Специализация
        </span>

        <div class="row">

          ${categories.slice(1).map(([key, title]) => `
            <label class="badge">

              <input
                type="checkbox"
                name="skills"
                value="${key}"
                ${studio.skills.includes(key) ? "checked" : ""}
              >

              ${title}

            </label>
          `).join("")}

        </div>

      </div>

      <button type="submit" class="button green">
        Сохранить настройки
      </button>

    </form>

    <div class="card card-pad stack">

      <h2 class="card-title">Портфолио автора</h2>

      <label class="file-drop">

        + Добавить работы

        <input
          id="studioUpload"
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
        >

      </label>

      <div class="grid-2" id="uploadResults">
        ${uploadResults()}
      </div>

      <p class="muted small-text">
        Изображения доступны для предпросмотра до перезагрузки
        страницы. Публикация в общем каталоге требует backend.
      </p>

    </div>
  `;
}

function uploadResults() {
  return uploads.map((item, index) => `
    <div class="upload-preview">

      <img src="${item.url}" alt="${esc(item.name)}">

      <button
        class="button small red"
        data-action="remove-upload"
        data-id="${index}"
        aria-label="Убрать изображение"
      >
        ${icon("close", 16)}
      </button>

    </div>
  `).join("");
}

/* ======================================================
   CHAT
   ====================================================== */

function chatsPage() {
  return `
    ${pageIntro(
      "MSB / MESSENGER",
      "Центр связи",
      "Обсуждение заказов, поддержка сервера и общий чат.",
      "orange"
    )}

    <div class="demo-notice mb">
      Локальная демонстрация мессенджера.
      Сообщения не отправляются другим пользователям.
    </div>

    <div class="card chat-layout" id="chatLayout">
      ${chatLayout()}
    </div>
  `;
}

function chatLayout() {
  const chat = account.chats.find(
    item => item.id === selectedChat
  ) || account.chats[0];

  selectedChat = chat.id;

  return `
    <aside class="chat-sidebar">

      <div class="chat-sidebar-title stack">

        <strong class="mono">Диалоги</strong>

        <button
          class="button yellow small"
          data-action="new-ticket"
        >
          + Новый тикет
        </button>

      </div>

      ${account.chats.map(item => `
        <button
          class="chat-contact ${item.id === chat.id ? "active" : ""}"
          data-action="open-chat"
          data-value="${esc(item.id)}"
        >

          ${avatar(item.sender, 42)}

          <div>

            <strong>${esc(item.name)}</strong>

            <small>
              ${esc(item.messages.at(-1)?.text || "Нет сообщений")}
            </small>

          </div>

        </button>
      `).join("")}

    </aside>

    <section class="chat-window">

      <div class="chat-top">

        <button
          class="chat-back"
          data-action="chat-back"
          aria-label="К списку диалогов"
        >
          ${icon("back")}
        </button>

        ${avatar(chat.sender, 43)}

        <div>

          <strong>${esc(chat.name)}</strong>

          <p class="mono small-text muted">
            ${esc(chat.sender)}
          </p>

        </div>

      </div>

      <div class="chat-messages" id="chatMessages">

        ${chat.messages.map(message => `
          <div class="message ${message.mine ? "mine" : ""}">

            <span class="message-meta">
              ${esc(message.author)} · ${esc(message.time)}
            </span>

            <div class="message-body">${esc(message.text)}</div>

          </div>
        `).join("")}

      </div>

      <form class="chat-form" id="chatForm">

        <input
          type="text"
          name="text"
          maxlength="2000"
          placeholder="Сообщение..."
          aria-label="Сообщение"
          autocomplete="off"
          required
        >

        <button
          type="submit"
          class="button yellow"
          aria-label="Отправить сообщение"
        >
          ${icon("send", 21)}
        </button>

      </form>

    </section>
  `;
}

function scrollChat() {
  const messages = $("#chatMessages");

  if (messages) {
    messages.scrollTop = messages.scrollHeight;
  }
}

function refreshChat(open = true) {
  const layout = $("#chatLayout");

  if (!layout) return;

  layout.innerHTML = chatLayout();

  layout.classList.toggle("open", open);

  scrollChat();
}

function newTicket() {
  openModal("Новый тикет", `
    <form class="stack" id="ticketForm">

      <label class="field">

        <span>Тема обращения</span>

        <input
          type="text"
          name="title"
          minlength="4"
          maxlength="60"
          required
          placeholder="Например, не работает портал"
        >

      </label>

      <label class="field">

        <span>Описание</span>

        <textarea
          name="message"
          minlength="5"
          maxlength="2000"
          required
        ></textarea>

      </label>

      <button class="button yellow" type="submit">
        Создать демо-тикет
      </button>

    </form>
  `);
}

/* ======================================================
   ABOUT
   ====================================================== */

function faq(items) {
  return `
    <div class="stack">

      ${items.map(([question, answer]) => `
        <details>

          <summary>
            ${esc(question)}
          </summary>

          <p>${esc(answer)}</p>

        </details>
      `).join("")}

    </div>
  `;
}

function aboutPage() {
  return `
    <section class="about-hero">

      <span class="badge dark">
        MSBUILDERS / ABOUT
      </span>

      <h1 class="page-title">
        Строим<br>
        для игроков
      </h1>

      <p>
        Msbuilders — команда архитекторов, терраформеров,
        моделлеров и художников окружения. Мы создаём
        игровые пространства, которые интересно исследовать,
        а не только рассматривать на скриншотах.
      </p>

    </section>

    <section class="section">

      <div class="grid-4">

        ${[
          ["8", "Проектов в демоархиве"],
          ["5", "Направлений строительства"],
          ["4", "Специалиста студии"],
          ["3", "Этапа проверки карты"]
        ].map(([value, text]) => `
          <article class="card card-pad stat">
            <strong>${value}</strong>
            <span>${text}</span>
          </article>
        `).join("")}

      </div>

    </section>

    <section class="section">

      <div class="section-heading">
        <h2 class="section-title">
          Кто строит ваш мир
        </h2>
      </div>

      <div class="grid-4">

        ${builders.slice(0, 4).map(builder => `
          <article class="card card-pad team-card">

            ${avatar(builder.name, 90)}

            <h3 class="card-title">
              ${builder.name}
            </h3>

            <span class="badge yellow">
              ${builder.role}
            </span>

            <p class="card-copy">
              ${builder.about}
            </p>

          </article>
        `).join("")}

      </div>

    </section>

    <section class="section">

      <div class="section-heading">
        <h2 class="section-title">
          Как проходит заказ
        </h2>
      </div>

      <div class="grid-2">

        ${[
          [
            "01",
            "Заявка",
            "Вы описываете задачу, размеры, стиль постройки и прикладываете референсы."
          ],
          [
            "02",
            "Согласование",
            "Определяем сроки и фиксируем стоимость. После согласования вносится предоплата 50%."
          ],
          [
            "03",
            "Строительство",
            "Показываем блокаут, рельеф и детализацию. Каждый этап можно обсудить до перехода к следующему."
          ],
          [
            "04",
            "Передача",
            "После финального согласования и оплаты остатка передаём мир или схематику."
          ]
        ].map(([index, name, text]) => `
          <article class="card card-pad stack">

            <span class="pixel orange-text">
              ${index}
            </span>

            <h3 class="card-title">
              ${name}
            </h3>

            <p class="card-copy">
              ${text}
            </p>

          </article>
        `).join("")}

      </div>

    </section>

    <section class="section grid-2">

      <h2 class="section-title">
        Частые вопросы
      </h2>

      ${faq([
        [
          "Сколько стоит карта?",
          "Стоимость зависит от размеров, стилистики и уровня детализации. Итоговую сумму определяем после обсуждения проекта."
        ],
        [
          "Какие форматы вы поддерживаете?",
          "Готовые миры Minecraft, схематики WorldEdit, Litematica и ресурспаки."
        ],
        [
          "Можно ли вносить правки?",
          "Да. Для этого предусмотрено согласование отдельных этапов строительства."
        ],
        [
          "С какими версиями вы работаете?",
          "Основное направление — Minecraft Java Edition. Совместимость уточняется перед началом проекта."
        ]
      ])}

    </section>
  `;
}

/* ======================================================
   EVENT HANDLERS
   ====================================================== */

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const action = button.dataset.action;
  const id = Number(button.dataset.id);
  const value = button.dataset.value;

  switch (action) {
    case "copy-ip":
      event.preventDefault();
      event.stopPropagation();
      copyText(IP);
      break;

    case "copy-command":
      copyText(value);
      break;

    case "close-modal":
      closeModal();
      afterLogin = null;
      break;

    case "login":
      afterLogin = null;
      openLogin();
      break;

    case "profile":
      requireUser(() => {
        dashboardTab = "orders";
        go("profile");
      });
      break;

    case "logout":
      logout();
      break;

    case "filter":
      selectedCategory = value;
      refreshCatalog();
      break;

    case "only-free":
      onlyFree = !onlyFree;
      refreshCatalog();
      break;

    case "reset-filters":
      selectedCategory = "all";
      selectedFormat = "all";
      selectedPrice = "all";
      onlyFree = false;
      searchQuery = "";
      render();
      break;

    case "builder":
      openBuilder(id);
      break;

    case "product":
      openProduct(id, true);
      break;

    case "work":
      openProduct(id, false);
      break;

    case "new-order":
      selectedBuilder = button.dataset.builder || "Msbuilders";

      requireUser(() => {
        dashboardTab = "new";
        go("profile");
      });
      break;

    case "open-studio":
      requireUser(() => {
        dashboardTab = "studio";
        go("profile");
      });
      break;

    case "dashboard-tab":
      dashboardTab = value;
      render();
      break;

    case "next-order": {
      const order = account.orders.find(
        item => item.id === button.dataset.order
      );

      if (!order || order.stage === 3 || order.stage >= 5) {
        return;
      }

      order.stage++;

      saveAccount();
      render();

      toast("Этап заказа обновлён");
      break;
    }

    case "approve": {
      const order = account.orders.find(
        item => item.id === button.dataset.order
      );

      if (!order || order.stage !== 3) return;

      order.reports++;

      if (order.reports >= 3) {
        order.stage = 4;
      }

      saveAccount();
      render();

      toast("Этап утверждён");
      break;
    }

    case "order-chat": {
      const orderId = button.dataset.order;

      selectedChat = orderId === "MS-4217"
        ? "order"
        : "chat-" + orderId;

      if (!account.chats.some(item => item.id === selectedChat)) {
        account.chats.push({
          id: selectedChat,
          name: "Заказ " + orderId,
          sender: "Msbuilders",
          messages: []
        });

        saveAccount();
      }

      go("chats");

      setTimeout(() => {
        $("#chatLayout")?.classList.add("open");
        scrollChat();
      }, 50);

      break;
    }

    case "demo-buy": {
      const product = products.find(item => item.id === id);

      if (!product) return;

      requireUser(() => {
        if (
          !account.purchases.some(item => item.id === product.id)
        ) {
          account.purchases.push(product);
          saveAccount();
        }

        dashboardTab = "purchases";
        go("profile");

        toast("Товар добавлен в демо-покупки");
      });

      break;
    }

    case "topup":
      if (![100, 300, 500, 1000].includes(id)) return;

      account.balance += id;

      saveAccount();
      render();

      toast("Демо-баланс пополнен на " + money(id));
      break;

    case "privilege": {
      const privilege = privileges[id];

      if (!privilege) return;

      requireUser(() => {
        dashboardTab = "player";

        if (account.balance < privilege.price) {
          go("profile");
          toast("Недостаточно демо-средств", true);
          return;
        }

        if (account.privilege === privilege.name) {
          toast("Привилегия уже активна");
          return;
        }

        account.balance -= privilege.price;
        account.privilege = privilege.name;

        saveAccount();
        go("profile");

        toast("Демо-привилегия активирована");
      });

      break;
    }

    case "remove-upload": {
      const item = uploads[id];

      if (!item) return;

      URL.revokeObjectURL(item.url);

      uploads.splice(id, 1);

      $("#uploadResults").innerHTML = uploadResults();
      break;
    }

    case "open-chat":
      selectedChat = value;
      refreshChat();
      break;

    case "chat-back":
      $("#chatLayout").classList.remove("open");
      break;

    case "new-ticket":
      newTicket();
      break;
  }
});

document.addEventListener("input", event => {
  if (event.target.id === "catalogSearch") {
    searchQuery = event.target.value;
    refreshCatalog();
  }
});

document.addEventListener("change", event => {
  const target = event.target;

  if (target.id === "formatFilter") {
    selectedFormat = target.value;
    refreshCatalog();
  }

  if (target.id === "priceFilter") {
    selectedPrice = target.value;
    refreshCatalog();
  }

  if (target.id === "studioUpload") {
    const files = [...target.files]
      .filter(file =>
        ["image/png", "image/jpeg", "image/webp"].includes(file.type)
      )
      .filter(file => file.size <= 8 * 1024 * 1024)
      .slice(0, Math.max(0, 8 - uploads.length));

    files.forEach(file => {
      uploads.push({
        name: file.name,
        url: URL.createObjectURL(file)
      });
    });

    $("#uploadResults").innerHTML = uploadResults();

    target.value = "";
  }
});

/* ======================================================
   FORM SUBMISSION
   ====================================================== */

document.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.target;
  const data = new FormData(form);

  if (form.id === "loginForm") {
    const nick = String(data.get("nick")).trim();

    if (!/^[A-Za-z0-9_]{3,16}$/.test(nick)) {
      toast("Некорректный никнейм", true);
      return;
    }

    login(nick);
    return;
  }

  if (form.id === "orderForm") {
    const description = String(data.get("description")).trim();

    if (description.length < 10) {
      toast("Опишите задачу подробнее", true);
      return;
    }

    const order = {
      id: "MS-" + uniqueId().slice(-6).toUpperCase(),
      builder: String(data.get("builder")),
      type: String(data.get("type")),
      width: Number(data.get("width")),
      length: Number(data.get("length")),
      budget: Number(data.get("budget")),
      description,
      refs: String(data.get("refs")).trim(),
      files: data.getAll("images")
        .map(file => file.name)
        .filter(Boolean)
        .slice(0, 10),
      stage: 0,
      reports: 0
    };

    account.orders.unshift(order);

    account.chats.push({
      id: "chat-" + order.id,
      sender: order.builder,
      name: "Заказ " + order.id,
      messages: [
        {
          author: "Система",
          text: "Демонстрационная заявка создана.",
          time: currentTime()
        }
      ]
    });

    saveAccount();

    dashboardTab = "orders";
    selectedBuilder = "";

    render();

    toast("Заявка " + order.id + " создана");
    return;
  }

  if (form.id === "studioForm") {
    account.studio = {
      description: String(data.get("description")).trim(),
      price: Number(data.get("price")),
      free: data.get("free") === "yes",
      skills: data.getAll("skills")
    };

    saveAccount();

    toast("Настройки витрины сохранены");
    return;
  }

  if (form.id === "promoForm") {
    const code = String(data.get("promo"))
      .trim()
      .toUpperCase();

    const promos = {
      BUILD50: 50,
      MSB2026: 150
    };

    if (!Object.hasOwn(promos, code)) {
      toast("Промокод не найден", true);
      return;
    }

    if (account.promo.includes(code)) {
      toast("Промокод уже использован", true);
      return;
    }

    account.promo.push(code);
    account.balance += promos[code];

    saveAccount();
    render();

    toast("Начислено " + money(promos[code]));
    return;
  }

  if (form.id === "chatForm") {
    const text = String(data.get("text")).trim();

    if (!text) return;

    const chat = account.chats.find(
      item => item.id === selectedChat
    );

    if (!chat) return;

    chat.messages.push({
      author: user || "Гость",
      text,
      mine: true,
      time: currentTime()
    });

    saveAccount();
    refreshChat();

    $("#chatForm input")?.focus();
    return;
  }

  if (form.id === "ticketForm") {
    const id = "ticket-" + uniqueId();

    const title = String(data.get("title")).trim();
    const message = String(data.get("message")).trim();

    if (title.length < 4 || message.length < 5) {
      toast("Заполните тему и описание", true);
      return;
    }

    account.chats.unshift({
      id,
      name: title,
      sender: "Support",
      messages: [
        {
          author: user || "Гость",
          text: message,
          mine: true,
          time: currentTime()
        }
      ]
    });

    selectedChat = id;

    saveAccount();
    closeModal();
    refreshChat();

    toast("Демо-тикет создан");
  }
});

/* ======================================================
   MOBILE MENU
   ====================================================== */

$("#menuButton").addEventListener("click", () => {
  const nav = $("#navigation");

  const open = nav.classList.toggle("open");

  $("#menuButton").setAttribute(
    "aria-expanded",
    String(open)
  );
});

$("#navigation").addEventListener("click", event => {
  if (event.target.closest("a")) {
    $("#navigation").classList.remove("open");

    $("#menuButton").setAttribute(
      "aria-expanded",
      "false"
    );
  }
});

document.addEventListener("click", event => {
  if (!event.target.closest(".site-header")) {
    $("#navigation").classList.remove("open");

    $("#menuButton").setAttribute(
      "aria-expanded",
      "false"
    );
  }
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    const rect = modal.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) {
      closeModal();
      afterLogin = null;
    }
  }
});

modal.addEventListener("cancel", () => {
  afterLogin = null;
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    $("#navigation").classList.remove("open");

    $("#menuButton").setAttribute(
      "aria-expanded",
      "false"
    );
  }
});

/* ======================================================
   INITIALIZATION
   ====================================================== */

$("#year").textContent = new Date().getFullYear();

window.addEventListener("hashchange", render);

setInterval(() => {
  if (
    !document.hidden &&
    (route === "home" || route === "server")
  ) {
    updateServerStatus();
  }
}, 125000);

render();