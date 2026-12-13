import { IS_MOM_HOST } from "../host";
import { SCRAMBLE_CHARS } from "./constants";

export const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () => window.matchMedia("(pointer: fine)").matches;

export function scramble(el: HTMLElement) {
  if (el.dataset.scrambling) return;
  const original = el.dataset.text ?? el.textContent ?? "";
  el.dataset.text = original;
  el.dataset.scrambling = "1";
  let frame = 0;
  const total = 16;
  const tick = () => {
    frame++;
    const done = Math.floor((frame / total) * original.length);
    el.textContent = original
      .split("")
      .map((ch, i) =>
        i < done || ch === " "
          ? ch
          : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
      )
      .join("");
    if (frame < total) requestAnimationFrame(tick);
    else {
      el.textContent = original;
      delete el.dataset.scrambling;
    }
  };
  requestAnimationFrame(tick);
}

export function pathLabel(pathname: string) {
  if (IS_MOM_HOST) return "~/mom";
  return pathname === "/" ? "~/home" : `~${pathname}`;
}

export function burst(x: number, y: number) {
  const wrap = document.createElement("div");
  wrap.className = "fx-burst";
  wrap.style.left = `${x}px`;
  wrap.style.top = `${y}px`;
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("i");
    s.style.setProperty("--a", `${i * 36 + Math.random() * 14}deg`);
    s.style.setProperty("--d", `${26 + Math.random() * 22}px`);
    wrap.appendChild(s);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 700);
}
