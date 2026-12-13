import { useSyncExternalStore } from "react";
import { HOST_THEME, IS_MOM_HOST } from "./host";

export type Season =
  | "winter"
  | "halloween"
  | "lunar"
  | "nye"
  | "valentine"
  | "spring"
  | "summer"
  | "autumn"
  | "space"
  | "rain"
  | "feli"
  | "aera";

export interface ThemeDef {
  id: Season;
  label: string;
  icon: string;
  group: "holidays" | "seasons" | "vibes" | "hidden";
  star: string;
  hello: () => string;
  drink: string;
  fact: () => { k: string; v: string } | null;
  marquee?: string[];
}

const DAY = 864e5;

function startOfToday() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
}

function daysUntil(month: number, day: number) {
  const now = new Date();
  let t = new Date(now.getFullYear(), month, day).getTime();
  if (t < startOfToday())
    t = new Date(now.getFullYear() + 1, month, day).getTime();
  return Math.round((t - startOfToday()) / DAY);
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

const LUNAR = [
  { d: new Date(2027, 1, 6), animal: "goat", e: "🐐" },
  { d: new Date(2028, 0, 26), animal: "monkey", e: "🐒" },
  { d: new Date(2029, 1, 13), animal: "rooster", e: "🐓" },
  { d: new Date(2030, 1, 3), animal: "dog", e: "🐕" },
];

export function greeting(d = new Date()): string {
  const m = d.getMonth();
  const day = d.getDate();
  if (m === 11 && day <= 26) return "Merry Xmas";
  if (m === 11 || (m === 0 && day <= 10)) return "Happy new year";
  return "Stay warm";
}

export function xmasLeft(d = new Date()): number | null {
  if (d.getMonth() !== 11 || d.getDate() > 25) return null;
  return 25 - d.getDate();
}

export const THEME_DEFS: ThemeDef[] = [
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
  "Hi Aera, it's",
  "Love u Aera, it's",
  "Hiii superstar, it's",
]);

THEME_DEFS.push(
  {
    id: "feli",
    label: "feli",
    icon: "fa-solid fa-heart",
    group: "hidden",
    star: "♡",
    hello: () => FELI_HI,
    drink: "heytea matcha yochi (our fav) 🍵",
    fact: () => ({ k: "feli's favs", v: "me, then the opera house 💗" }),
    marquee: [
      "MY CUTIEE PIE",
      "SHE'S MINE",
      "HEYTEA RUN?",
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
    fact: () => ({ k: "aera", v: "superrr cute · always singing 🎤" }),
    marquee: [
      "LOVE U AERA",
      "BORAHAE",
      "SUPERRR CUTE",
      "SING ME SOMETHING",
      "ARMY × SWIFTIE",
      "I PURPLE YOU",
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

const KEY = "zub-theme";
const IDS = THEME_DEFS.map((t) => t.id);

function compute(): Season | null {
  if (typeof window === "undefined" || IS_MOM_HOST) return null;
  try {
    const url = new URL(window.location.href);
    const q = url.searchParams.get("theme");
    if (q) {
      localStorage.setItem(KEY, q);
      url.searchParams.delete("theme");
      history.replaceState(
        history.state,
        "",
        url.pathname + url.search + url.hash,
      );
    }
    const v = localStorage.getItem(KEY) as Season | null;
    return v && IDS.includes(v) ? v : HOST_THEME;
  } catch {
    return null;
  }
}

let current = compute();
const listeners = new Set<() => void>();

export function setSeason(id: Season | null) {
  try {
    if (id) localStorage.setItem(KEY, id);
    else localStorage.removeItem(KEY);
  } catch {
    return;
  }
  current = compute();
  listeners.forEach((l) => l());
}

export function getSeason(): Season | null {
  return current;
}

export function useSeason(): Season | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => null,
  );
}
