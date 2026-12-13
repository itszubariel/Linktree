export const DAY = 864e5;

export function startOfToday() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime();
}

export function daysUntil(month: number, day: number) {
  const now = new Date();
  let t = new Date(now.getFullYear(), month, day).getTime();
  if (t < startOfToday())
    t = new Date(now.getFullYear() + 1, month, day).getTime();
  return Math.round((t - startOfToday()) / DAY);
}

export const plural = (n: number, w: string) =>
  `${n} ${w}${n === 1 ? "" : "s"}`;

export const LUNAR = [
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
