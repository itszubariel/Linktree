export interface Secret {
  id: string;
  name: string;
  hint: string;
  done: string;
}

export const SECRETS: Secret[] = [
  {
    id: "zub",
    name: "Negative",
    hint: "type  z u b  on your keyboard (anywhere on the site)",
    done: "typed “zub” and flipped the colours",
  },
  {
    id: "spin",
    name: "Barrel roll",
    hint: "type the word  spin",
    done: "typed “spin”",
  },
  {
    id: "sudo",
    name: "Nice try",
    hint: "type  sudo  (like you're hacking in)",
    done: "typed “sudo”",
  },
  { id: "mom", name: "Missing", hint: "type  mom", done: "typed “mom”" },
  {
    id: "konami",
    name: "Gravity",
    hint: "press ↑ ↑ ↓ ↓ ← → ← → B A  (or type konami below)",
    done: "entered the konami code",
  },
  {
    id: "poke",
    name: "Ow",
    hint: "click my little profile pic in the top-left 5 times, fast",
    done: "poked the nav avatar 5 times",
  },
  {
    id: "shatter",
    name: "Fragile",
    hint: "on the home page, triple-click the giant “Zubariel”",
    done: "triple-clicked the big name",
  },
  {
    id: "idle",
    name: "Patient",
    hint: "on the home page, don't touch anything for 30 seconds",
    done: "waited 30s and the name fell asleep",
  },
];

export const STORE = "zub-secrets";

export const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

export function loadFound(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORE) || "[]");
  } catch {
    return [];
  }
}
