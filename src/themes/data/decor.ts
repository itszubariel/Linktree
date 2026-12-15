import type { Season } from "../types";

export const HANG: Partial<Record<Season, string[]>> = {
  lunar: ["🏮", "🧧", "🏮", "🧧", "🏮"],
  valentine: ["💗", "💌", "💖", "💌", "💗"],
  spring: ["🌸", "🦋", "🌷", "🦋", "🌸"],
  summer: ["🐚", "🌴", "🍉", "⭐", "🐚"],
  rain: ["☂️", "💧", "🌧", "💧", "☂️"],
  autumn: ["🍁", "🍂", "🌰", "🍂", "🍁"],
  halloween: ["🕷️", "🦇", "🕸️", "🕷️", "🦇"],
  nye: ["🎈", "🪩", "⭐", "🪩", "🎈"],
  space: ["🪐", "🌙", "⭐", "🛸", "🌍"],
  feli: ["🎀", "💗", "🍓", "💗", "🎀"],
  aera: ["💜", "🎤", "🦋", "🎸", "💜"],
};

export const EMOJI_HATS: Partial<Record<Season, string>> = {
  lunar: "🏮",
  valentine: "💘",
  spring: "🌸🌼🌸",
  rain: "☂️",
  space: "🪐",
  feli: "🎀",
  aera: "👑",
};
