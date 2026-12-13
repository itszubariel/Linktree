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
