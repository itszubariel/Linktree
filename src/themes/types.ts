export type Season =
  | "lunar"
  | "valentine"
  | "spring"
  | "summer"
  | "rain"
  | "autumn"
  | "halloween"
  | "winter"
  | "nye"
  | "space"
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
