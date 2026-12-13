import type { Season } from "../types";

export const HANG: Partial<Record<Season, string[]>> = {
  halloween: ["🕷️", "🦇", "🕸️", "🕷️", "🦇"],
  lunar: ["🏮", "🧧", "🏮", "🧧", "🏮"],
  nye: ["🎈", "🪩", "⭐", "🪩", "🎈"],
  valentine: ["💗", "💌", "💖", "💌", "💗"],
  spring: ["🌸", "🦋", "🌷", "🦋", "🌸"],
  summer: ["🐚", "🌴", "🍉", "⭐", "🐚"],
  autumn: ["🍁", "🍂", "🌰", "🍂", "🍁"],
  space: ["🪐", "🌙", "⭐", "🛸", "🌍"],
  rain: ["☂️", "💧", "🌧", "💧", "☂️"],
  feli: ["🎀", "💗", "🍓", "💗", "🎀"],
  aera: ["💜", "🎤", "🦋", "🎸", "💜"],
};

export const EMOJI_HATS: Partial<Record<Season, string>> = {
  lunar: "🏮",
  valentine: "💘",
  spring: "🌸🌼🌸",
  space: "🪐",
  rain: "☂️",
  feli: "🎀",
  aera: "👑",
};
