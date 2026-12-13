import { useEffect, useState } from "react";

export const sydneyHour = () =>
  Number(
    new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Sydney",
      hour: "numeric",
      hour12: false,
    }),
  ) % 24;

export const HOURLY = [
  "awake for no reason. pushing to prod.",
  "“one more commit” (it's been six)",
  "fighting a bug that only exists at 2am",
  "asleep. dreaming in typescript.",
  "asleep. please do not ping.",
  "asleep, or reading docs in bed. same thing.",
  "alarm went off. ignored it. twice.",
  "awake, technically. not legally.",
  "coffee first. personality later.",
  "clocked in at work, pretending to be a morning person",
  "at work. answering “quick questions” that aren't quick",
  "at work, mentally refactoring something",
  "lunch. eating at my desk like a gremlin.",
  "at uni or at work. sometimes both, somehow.",
  "in a lecture, writing side project ideas in the margins",
  "at work, watching the clock pretend to move",
  "commuting home with 37 tabs still open in my head",
  "free at last. opening vs code immediately.",
  "dinner, then “just a quick fix”",
  "building something i'll show nobody until it's perfect",
  "deep in a side project. send snacks.",
  "watching anime “for one episode”",
  "episode four. this is fine.",
  "should be asleep. opening the laptop instead.",
];

export function useSydneyHour() {
  const [h, setH] = useState(sydneyHour);
  useEffect(() => {
    const id = setInterval(() => setH(sydneyHour()), 60_000);
    return () => clearInterval(id);
  }, []);
  return h;
}
