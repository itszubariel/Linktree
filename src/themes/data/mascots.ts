import type { Season } from "../types";

export const MASCOT: Record<Season, { e: string; lines: string[] }> = {
  winter: {
    e: "⛄",
    lines: [
      "brrr, stay warm out there",
      "i've been very good this year",
      "carrot nose, no regrets",
    ],
  },
  halloween: {
    e: "👻",
    lines: [
      "boo! did i scare u?",
      "trick or treat?? 🍬",
      "i live in the dom now",
    ],
  },
  lunar: {
    e: "🐉",
    lines: [
      "新年快乐! 🧧",
      "red packets are mandatory",
      "year of the dragon energy",
    ],
  },
  nye: {
    e: "🥳",
    lines: [
      "3… 2… 1… 🎆",
      "new year, same bugs",
      "resolution: fewer tabs open",
    ],
  },
  valentine: {
    e: "💌",
    lines: ["u've got mail 💕", "roses are #ff0000", "be my valentine? 🥺"],
  },
  spring: {
    e: "🐝",
    lines: [
      "bzzz… smelling flowers",
      "pollen count: yes",
      "spring cleaning my repos 🌸",
    ],
  },
  summer: {
    e: "🦀",
    lines: ["slip slop slap!", "too hot to code ☀️", "beach > debugging"],
  },
  autumn: {
    e: "🦔",
    lines: [
      "crunchy leaf season 🍂",
      "pumpkin spice everything",
      "cosy mode: on",
    ],
  },
  space: {
    e: "👽",
    lines: [
      "take me to ur leader",
      "beep boop, nice site 🛸",
      "i come in peace ✌",
    ],
  },
  rain: {
    e: "🐸",
    lines: [
      "ribbit. perfect weather",
      "don't forget ur umbrella ☂️",
      "rain + lofi = peak",
    ],
  },
  feli: {
    e: "🐰",
    lines: [
      "hiii cutiee pie 🎀",
      "she's mine 💗",
      "love u feli 💗",
      "ur sweetie made this whole site pink",
      "heytea matcha yochi run? 🍵",
      "opera house trip soon?? 🎭",
      "my fav person in the whole world",
      "cutiee pie detected 🚨💗",
    ],
  },
  aera: {
    e: "🫰",
    lines: [
      "love u aera 💜",
      "borahae = i purple you 💜",
      "superrr cute alert 🚨",
      "sing me something 🎤🎶",
      "army + swiftie = aera",
      "trade friendship bracelets? 📿",
      "best singer i know 🎶",
    ],
  },
};
