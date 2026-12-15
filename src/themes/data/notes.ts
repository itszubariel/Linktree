export interface LoveNote {
  kicker: string;
  title: string;
  body: string;
  prompt: string;
  placeholder: string;
  big: string;
}

export const NOTES: Record<"feli" | "aera", LoveNote> = {
  feli: {
    kicker: "// for feli only",
    title: "hiii cutie pie 💗",
    body: "just wanted to say i love u. ur mine and that's that, no take backs.",
    prompt: "say it back? 🥺",
    placeholder: "type something cute...",
    big: "love u moree",
  },
  aera: {
    kicker: "// for aera only",
    title: "hiii aera 💜",
    body: "just wanted to say i love u sm. ur superrr cute and ur voice is unreal 💜",
    prompt: "say it back? 🥺",
    placeholder: "type something cute...",
    big: "love u moree",
  },
};
