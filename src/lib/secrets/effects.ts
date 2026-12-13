export const motionOk = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function fall(els: HTMLElement[], hold = 2600) {
  els.forEach((el, i) => {
    const r = (Math.random() - 0.5) * 70;
    const dx = (Math.random() - 0.5) * 30;
    el.style.transition = `transform 1s cubic-bezier(0.55, 0, 1, 0.45) ${i * 0.04}s`;
    el.style.transform = `translate(${dx}vw, 115vh) rotate(${r}deg)`;
  });
  setTimeout(() => {
    els.forEach((el, i) => {
      el.style.transition = `transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.04}s`;
      el.style.transform = "";
    });
    setTimeout(() => els.forEach((el) => (el.style.transition = "")), 1400);
  }, hold);
}

export function shake(el: Element | null, px = 12) {
  el?.animate(
    [0, -px, px, -px * 0.8, px * 0.6, -px * 0.3, 0].map((x) => ({
      transform: `translateX(${x}px)`,
    })),
    { duration: 500, easing: "ease-out" },
  );
}

export function sudoTerm() {
  if (document.querySelector(".sx-sudo")) return;
  const box = document.createElement("div");
  box.className = "sx-sudo";
  box.innerHTML = `<div class="sx-sudo-bar"><i></i><i></i><i></i><span>visitor@zubs.me: ~</span></div><pre></pre>`;
  const pre = box.querySelector("pre")!;
  document.body.appendChild(box);
  const timers: number[] = [];
  const at = (ms: number, fn: () => void) =>
    timers.push(window.setTimeout(fn, ms));
  const close = () => {
    timers.forEach(clearTimeout);
    box.classList.add("out");
    setTimeout(() => box.remove(), 400);
  };
  box.addEventListener("click", close);

  let t = 0;
  const line = (text: string, gap = 350) => {
    t += gap;
    at(t, () => (pre.textContent += text));
  };
  const typeStars = (n: number) => {
    for (let i = 0; i < n; i++) {
      t += 70;
      at(t, () => (pre.textContent += "*"));
    }
  };
  line("$ sudo make me admin\n", 200);
  line("[sudo] password for visitor: ");
  typeStars(8);
  line("\nSorry, try again.\n", 450);
  line("[sudo] password for visitor: ");
  typeStars(14);
  line("\nSorry, try again.\n", 450);
  line("[sudo] password for visitor: ");
  typeStars(3);
  line(
    "\n\nvisitor is not in the sudoers file.\nThis incident will be reported.\n",
    500,
  );
  t += 400;
  at(t, () => shake(box, 16));
  for (let i = 1; i <= 10; i++) {
    t += 110;
    at(t, () => {
      const bar = "█".repeat(i) + "░".repeat(10 - i);
      pre.textContent =
        pre.textContent!.replace(/\nreporting to zub.*$/s, "") +
        `\nreporting to zub ${bar} ${i * 10}%`;
    });
  }
  line("\n\nreported. he's very disappointed in you.", 300);
  t += 2600;
  at(t, close);
}

export const OUCH = ["ow", "hey", "stop", "OW!!", ""];

export function bubble(el: HTMLElement, text: string) {
  document.querySelectorAll(".sx-bubble").forEach((old) => old.remove());
  const r = el.getBoundingClientRect();
  const b = document.createElement("span");
  b.className = "sx-bubble";
  b.textContent = text;
  b.style.left = `${r.right + 6}px`;
  b.style.top = `${r.top - 6}px`;
  document.body.appendChild(b);
  b.animate(
    [
      { opacity: 0, transform: "translateY(6px) scale(0.6)" },
      { opacity: 1, transform: "none", offset: 0.15 },
      { opacity: 1, transform: "none", offset: 0.75 },
      { opacity: 0, transform: "translateY(-10px)" },
    ],
    { duration: 1100, easing: "ease-out" },
  ).finished.then(() => b.remove());
}

export function doze(): () => void {
  const name = document.querySelector<HTMLElement>(".hx-name");
  if (!name || !motionOk()) return () => {};
  const chars = Array.from(name.querySelectorAll<HTMLElement>(".fx-char"));
  const anims = chars.map((c, i) =>
    c.animate(
      [
        { transform: "none" },
        {
          transform: `translateY(${10 + (i % 3) * 6}px) rotate(${(i % 2 ? 1 : -1) * (6 + i)}deg)`,
        },
      ],
      {
        duration: 1400,
        delay: i * 90,
        easing: "cubic-bezier(0.5, 0, 0.3, 1)",
        fill: "forwards",
      },
    ),
  );
  const zs = document.createElement("span");
  zs.className = "sx-zzz";
  zs.innerHTML = "<i>z</i><i>z</i><i>Z</i>";
  name.appendChild(zs);
  return () => {
    zs.remove();
    chars.forEach((c, i) => {
      anims[i].cancel();
      c.animate(
        [
          {
            transform: `translateY(-30px) rotate(${(i % 2 ? -1 : 1) * 12}deg)`,
          },
          { transform: "none" },
        ],
        {
          duration: 700,
          delay: i * 25,
          easing: "cubic-bezier(0.34, 1.6, 0.64, 1)",
          fill: "backwards",
        },
      );
    });
  };
}
