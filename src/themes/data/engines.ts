import type { Season } from "../types";
import type { Engine } from "../engine/types";

export const ENGINES: Record<Season, Engine> = {
  winter: { kind: "snow", density: 1 },
  halloween: { kind: "embers", density: 0.45, bats: true },
  lunar: {
    kind: "lanterns",
    density: 0.22,
    fireworks: ["#ff4d4d", "#ffd36b", "#ffb03a", "#fff1c1"],
  },
  nye: {
    kind: "confetti",
    density: 0.55,
    fireworks: ["#ffd36b", "#ffffff", "#7fd6ff", "#ff7ac8", "#b18cff"],
  },
  valentine: { kind: "hearts", density: 0.35 },
  spring: { kind: "petals", density: 0.55 },
  summer: { kind: "motes", density: 0.4 },
  autumn: { kind: "leaves", density: 0.3 },
  space: { kind: "stars", density: 1.4, shooting: true },
  rain: { kind: "rain", density: 1.1 },
  feli: {
    kind: "hearts",
    density: 0.5,
    glyphs: ["🎀", "💗", "💕", "🩷", "✨", "🍵", "💖", "💗"],
  },
  aera: {
    kind: "hearts",
    density: 0.45,
    glyphs: ["💜", "✨", "🎶", "🫧", "🦋", "🎵", "💜", "🎤"],
    fireworks: ["#b18cff", "#e0c3ff", "#ffffff", "#8a5cff", "#ff9ee6"],
  },
};
