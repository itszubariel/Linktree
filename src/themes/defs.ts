import type { Season, ThemeDef } from "./types";
import { DAY, LUNAR, daysUntil, greeting, plural, startOfToday } from "./dates";

export const THEME_DEFS: ThemeDef[] = [
  {
    id: "lunar",
    label: "lunar new year",
    icon: "fa-solid fa-dragon",
    group: "holidays",
    star: "✹",
    hello: () => "新年快乐! I'm",
    drink: "jasmine tea & dumplings 🥟",
    fact: () => {
      const now = startOfToday();
      const next = LUNAR.find((l) => l.d.getTime() >= now);
      if (!next) return { k: "lunar new year", v: "gong hei fat choi 🧧" };
      const n = Math.round((next.d.getTime() - now) / DAY);
      return {
        k: "lunar new year",
        v:
          n === 0
            ? `year of the ${next.animal} starts today ${next.e}`
            : `${plural(n, "day")} to the year of the ${next.animal} ${next.e}`,
      };
    },
  },
  {
    id: "valentine",
    label: "valentine's",
    icon: "fa-solid fa-heart",
    group: "holidays",
    star: "♥",
    hello: () => "Be mine? I'm",
    drink: "hot chocolate & roses 🌹",
    fact: () => {
      const n = daysUntil(1, 14);
      return {
        k: "valentine's",
        v:
          n === 0
            ? "it's today. be nice to someone 💌"
            : `${plural(n, "day")} to find a date`,
      };
    },
  },
  {
    id: "spring",
    label: "spring",
    icon: "fa-solid fa-seedling",
    group: "seasons",
    star: "✿",
    hello: () => "Spring has sprung, I'm",
    drink: "iced matcha 🍵",
    fact: () => ({ k: "forecast", v: "100% chance of cherry blossoms 🌸" }),
  },
  {
    id: "summer",
    label: "summer",
    icon: "fa-solid fa-sun",
    group: "seasons",
    star: "☀",
    hello: () => "G'day, I'm",
    drink: "iced coffee & sunscreen 🕶",
    fact: () => ({ k: "uv index", v: "extreme. slip slop slap ☀" }),
  },
  {
    id: "rain",
    label: "monsoon",
    icon: "fa-solid fa-cloud-rain",
    group: "seasons",
    star: "☂",
    hello: () => "Monsoon season, I'm",
    drink: "tea & lofi beats ☕",
    fact: () => ({ k: "forecast", v: "monsoon. bring a boat ☔" }),
  },
  {
    id: "autumn",
    label: "autumn",
    icon: "fa-brands fa-pagelines",
    group: "seasons",
    star: "❦",
    hello: () => "Cosy season, I'm",
    drink: "chai latte & a blanket 🍂",
    fact: () => ({ k: "leaves fallen", v: "too many to count 🍁" }),
  },
  {
    id: "halloween",
    label: "halloween",
    icon: "fa-solid fa-ghost",
    group: "holidays",
    star: "☾",
    hello: () => "Boo! I'm",
    drink: "pumpkin spice & bad decisions 🎃",
    fact: () => {
      const n = daysUntil(9, 31);
      return {
        k: "halloween",
        v:
          n === 0
            ? "it's tonight. lock your doors 👻"
            : `${plural(n, "night")} until the haunting`,
      };
    },
  },
  {
    id: "winter",
    label: "christmas",
    icon: "fa-solid fa-snowflake",
    group: "holidays",
    star: "❄",
    hello: () => `${greeting()}, I'm`,
    drink: "hot cocoa ☃",
    fact: () => {
      const n = daysUntil(11, 25);
      return {
        k: "christmas",
        v:
          n === 0
            ? "it's today!! merry christmas ☃"
            : `${plural(n, "sleep")} to go`,
      };
    },
  },
  {
    id: "nye",
    label: "new year's eve",
    icon: "fa-solid fa-champagne-glasses",
    group: "holidays",
    star: "✺",
    hello: () => "Happy new year, I'm",
    drink: "champagne (it's apple juice) 🥂",
    fact: () => {
      const now = new Date();
      const ny = new Date(now.getFullYear() + 1, 0, 1).getTime();
      const h = Math.floor((ny - now.getTime()) / 36e5);
      return {
        k: "midnight",
        v:
          h < 48
            ? `${plural(h, "hour")} till ${now.getFullYear() + 1} 🎆`
            : `${plural(Math.floor(h / 24), "day")} till ${now.getFullYear() + 1} 🎆`,
      };
    },
  },
  {
    id: "space",
    label: "space",
    icon: "fa-solid fa-user-astronaut",
    group: "vibes",
    star: "✧",
    hello: () => "Hi earthling, I'm",
    drink: "astronaut ice cream 🚀",
    fact: () => ({ k: "distance to moon", v: "384,400 km (roughly) 🌙" }),
  },
];

const once = <T>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

const FELI_HI = once([
  "Hiii cutiee pie, it's",
  "Hiii Feli, it's ur sweetie",
  "Hi my Feli, it's",
  "Love u cutiee pie, it's",
]);

const AERA_HI = once([
  "Hiii Aera, it's",
  "Love u Aera, it's",
  "Hi my Aera, it's",
  "Love u superstar, it's",
]);

THEME_DEFS.push(
  {
    id: "feli",
    label: "feli",
    icon: "fa-solid fa-heart",
    group: "hidden",
    star: "♡",
    hello: () => FELI_HI,
    drink: "matcha (our fav) 🍵",
    fact: () => ({ k: "feli's favs", v: "me, then the opera house 💗" }),
    marquee: [
      "MY CUTIEE PIE",
      "SHE'S MINE",
      "MATCHA RUN?",
      "LOVE U FELI",
      "HER SWEETIE",
      "OPERA HOUSE GIRLIE",
    ],
  },
  {
    id: "aera",
    label: "aera",
    icon: "fa-solid fa-heart",
    group: "hidden",
    star: "💜",
    hello: () => AERA_HI,
    drink: "lavender haze latte 💜",
    fact: () => ({ k: "aera's favs", v: "bts, taylor & me ofc 💜" }),
    marquee: [
      "LOVE U AERA",
      "I LOVE HER",
      "MY SUPERSTAR",
      "BORAHAE",
      "SUPERRR CUTE",
      "SING ME SOMETHING",
    ],
  },
);

export const THEMES: {
  id: Season | null;
  label: string;
  icon: string;
  group?: string;
}[] = [
  { id: null, label: "default", icon: "fa-solid fa-circle-half-stroke" },
  ...THEME_DEFS.filter((t) => t.group !== "hidden"),
];

export function themeDef(id: Season | null): ThemeDef | null {
  return THEME_DEFS.find((t) => t.id === id) ?? null;
}
